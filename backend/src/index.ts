import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import regionRoutes from "./routes/regionRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Backend API with Express + Prisma 🚀" });
});

app.use("/api/regions", regionRoutes);

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
