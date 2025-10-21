import { z } from "zod";
const mechSchema = z.object({
  full_name: z.string().min(3),
  specialization: z.string().min(2),
  phone: z.string().min(7),
  email: z.string().email().optional().or(z.literal("").transform(() => undefined))
});
export const validateMechanic = (req, res, next) => {
  const r = mechSchema.safeParse(req.body);
  if (!r.success) return res.status(400).json({ message: "Validation error", errors: r.error.issues });
  next();
};
