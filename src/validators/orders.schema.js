import { z } from "zod";
export const orderCreateSchema = z.object({
  clientId: z.coerce.number().int().positive(),
  carId: z.coerce.number().int().positive(),
  mechanicId: z.coerce.number().int().positive(),
  status: z.string().optional().default("pending")
});
export const orderServiceAddSchema = z.object({
  serviceId: z.coerce.number().int().positive(),
  quantity: z.coerce.number().int().positive().default(1),
  price: z.coerce.number().positive().optional() // можна задати вручну, або візьмемо з Service.price
});
export const validateOrderCreate = (req, res, next) => {
  const r = orderCreateSchema.safeParse(req.body);
  if (!r.success) return res.status(400).json({ message: "Validation error", errors: r.error.issues });
  req.body = r.data; next();
};
export const validateOrderServiceAdd = (req, res, next) => {
  const r = orderServiceAddSchema.safeParse(req.body);
  if (!r.success) return res.status(400).json({ message: "Validation error", errors: r.error.issues });
  req.body = r.data; next();
};
