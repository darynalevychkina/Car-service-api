import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const listServices = async (_req, res, next) => {
  try { res.json(await prisma.service.findMany({ orderBy: { id: "asc" } })); }
  catch (e) { next(e); }
};
export const getService = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const item = await prisma.service.findUnique({ where: { id } });
    if (!item) return res.status(404).json({ message: "Service not found" });
    res.json(item);
  } catch (e) { next(e); }
};
export const createService = async (req, res, next) => {
  try { res.status(201).json(await prisma.service.create({ data: req.body })); }
  catch (e) { next(e); }
};
export const updateService = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    res.json(await prisma.service.update({ where: { id }, data: req.body }));
  } catch (e) { next(e); }
};
export const deleteService = async (req, res, next) => {
  try { await prisma.service.delete({ where: { id: Number(req.params.id) } }); res.status(204).send(); }
  catch (e) { next(e); }
};
