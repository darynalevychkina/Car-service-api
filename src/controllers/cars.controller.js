import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const listCars = async (_req, res, next) => {
  try {
    const data = await prisma.car.findMany({ include: { client: true }, orderBy: { id: "asc" } });
    res.json(data);
  } catch (e) { next(e); }
};
export const getCar = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const item = await prisma.car.findUnique({ where: { id }, include: { client: true } });
    if (!item) return res.status(404).json({ message: "Car not found" });
    res.json(item);
  } catch (e) { next(e); }
};
export const createCar = async (req, res, next) => {
  try { res.status(201).json(await prisma.car.create({ data: req.body })); }
  catch (e) { next(e); }
};
export const updateCar = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    res.json(await prisma.car.update({ where: { id }, data: req.body }));
  } catch (e) { next(e); }
};
export const deleteCar = async (req, res, next) => {
  try { await prisma.car.delete({ where: { id: Number(req.params.id) } }); res.status(204).send(); }
  catch (e) { next(e); }
};
