import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const recalcTotal = async (orderId) => {
  const rows = await prisma.orderService.findMany({ where: { orderId } });
  const total = rows.reduce((s, r) => s + Number(r.price) * r.quantity, 0);
  await prisma.order.update({ where: { id: orderId }, data: { total_price: total } });
  return total;
};

export const listOrders = async (_req, res, next) => {
  try {
    const data = await prisma.order.findMany({
      include: { client: true, car: true, mechanic: true, orderServices: { include: { service: true } } },
      orderBy: { id: "asc" }
    });
    res.json(data);
  } catch (e) { next(e); }
};

export const getOrder = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const item = await prisma.order.findUnique({
      where: { id },
      include: { client: true, car: true, mechanic: true, orderServices: { include: { service: true } } }
    });
    if (!item) return res.status(404).json({ message: "Order not found" });
    res.json(item);
  } catch (e) { next(e); }
};

export const createOrder = async (req, res, next) => {
  try {
    const created = await prisma.order.create({
      data: { ...req.body, total_price: 0 }
    });
    res.status(201).json(created);
  } catch (e) { next(e); }
};

export const addServiceToOrder = async (req, res, next) => {
  try {
    const orderId = Number(req.params.id);
    const { serviceId, quantity, price } = req.body;

    const service = await prisma.service.findUnique({ where: { id: serviceId } });
    if (!service) return res.status(404).json({ message: "Service not found" });

    const unitPrice = price ?? Number(service.price);

    await prisma.$transaction(async (tx) => {
      await tx.orderService.create({
        data: { orderId, serviceId, quantity, price: unitPrice }
      });
      const rows = await tx.orderService.findMany({ where: { orderId } });
      const total = rows.reduce((s, r) => s + Number(r.price) * r.quantity, 0);
      await tx.order.update({ where: { id: orderId }, data: { total_price: total } });
    });

    const updated = await prisma.order.findUnique({
      where: { id: orderId },
      include: { orderServices: { include: { service: true } } }
    });
    res.json(updated);
  } catch (e) { next(e); }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;
    const updated = await prisma.order.update({ where: { id }, data: { status } });
    res.json(updated);
  } catch (e) { next(e); }
};

export const deleteOrder = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    await prisma.order.delete({ where: { id } });
    res.status(204).send();
  } catch (e) { next(e); }
};
