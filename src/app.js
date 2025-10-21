import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import clientsRoutes from "./routes/clients.routes.js";
import servicesRoutes from "./routes/services.routes.js";
import carsRoutes from "./routes/cars.routes.js";
import mechanicsRoutes from "./routes/mechanics.routes.js";
import ordersRoutes from "./routes/orders.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.use("/api/clients", clientsRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/cars", carsRoutes);
app.use("/api/mechanics", mechanicsRoutes);
app.use("/api/orders", ordersRoutes);

// must be last
app.use(errorHandler);
export default app;
