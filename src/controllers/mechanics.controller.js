import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const listMechanics = async (_req, res, next) => {
  try { res.json(await prisma.mechanic.findMany({ orderBy: { id: "asc" } })); }
  catch (e) { next(e); }
};
export const getMechanic = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const item = await prisma.mechanic.findUnique({ where: { id } });
    if (!item) return res.status(404).json({ message: "Mechanic not found" });
    res.json(item);
  } catch (e) { next(e); }
};
export const createMechanic = async (req, res, next) => {
  try { res.status(201).json(await prisma.mechanic.create({ data: req.body })); }
  catch (e) { next(e); }
};
export const updateMechanic = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    res.json(await prisma.mechanic.update({ where: { id }, data: req.body }));
  } catch (e) { next(e); }
};
export const deleteMechanic = async (req, res, next) => {
  try { await prisma.mechanic.delete({ where: { id: Number(req.params.id) } }); res.status(204).send(); }
  catch (e) { next(e); }
};
