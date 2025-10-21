import { z } from "zod";
const clientSchema = z.object({
  full_name: z.string().min(3, "full_name too short"),
  phone: z.string().min(7, "phone too short"),
  email: z.string().email().optional().or(z.literal("").transform(() => undefined)),
  address: z.string().optional()
});
export const validateClient = (req, res, next) => {
  const r = clientSchema.safeParse(req.body);
  if (!r.success) return res.status(400).json({ message: "Validation error", errors: r.error.issues });
  next();
};
