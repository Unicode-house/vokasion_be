import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import newsRoutes from "./routes/newsRoutes.js"; // ⬅️ perhatikan path & .js

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => res.send("Vokasi API is running 🚀"));

app.use("/api/news", newsRoutes); // ⬅️ mount router

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
