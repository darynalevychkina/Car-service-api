import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const listClients = async (_req, res, next) => {
  try { res.json(await prisma.client.findMany({ orderBy: { id: "asc" } })); }
  catch (e) { next(e); }
};
export const getClient = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const item = await prisma.client.findUnique({ where: { id } });
    if (!item) return res.status(404).json({ message: "Client not found" });
    res.json(item);
  } catch (e) { next(e); }
};
export const createClient = async (req, res, next) => {
  try { res.status(201).json(await prisma.client.create({ data: req.body })); }
  catch (e) { next(e); }
};
export const updateClient = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    res.json(await prisma.client.update({ where: { id }, data: req.body }));
  } catch (e) { next(e); }
};
export const deleteClient = async (req, res, next) => {
  try { await prisma.client.delete({ where: { id: Number(req.params.id) } }); res.status(204).send(); }
  catch (e) { next(e); }
};
