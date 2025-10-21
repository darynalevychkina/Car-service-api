import { z } from "zod";
const vinRegex = /^[A-HJ-NPR-Z0-9]{17}$/i;
const plateRegex = /^[A-ZА-ЯІЇЄ]{2}\d{4}[A-ZА-ЯІЇЄ]{2}$/i; // спрощено
const carSchema = z.object({
  clientId: z.coerce.number().int().positive(),
  brand: z.string().min(2),
  model: z.string().min(1),
  vin: z.string().regex(vinRegex, "VIN must be 17 chars (no I,O,Q)"),
  year: z.coerce.number().int().min(1900).max(new Date().getFullYear()+1),
  plate_number: z.string().regex(plateRegex, "Plate format like AA1234BB")
});
export const validateCar = (req, res, next) => {
  const r = carSchema.safeParse(req.body);
  if (!r.success) return res.status(400).json({ message: "Validation error", errors: r.error.issues });
  next();
};
