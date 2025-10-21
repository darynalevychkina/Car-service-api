import { z } from "zod";
const serviceSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  price: z.coerce.number().positive()
});
export const validateService = (req, res, next) => {
  const r = serviceSchema.safeParse(req.body);
  if (!r.success) return res.status(400).json({ message: "Validation error", errors: r.error.issues });
  next();
};
