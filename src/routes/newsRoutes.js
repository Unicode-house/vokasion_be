import express from "express";
import { getAllNews, createNews } from "../controllers/newsController.js";

const router = express.Router();
router.get("/", getAllNews);
router.post("/", createNews);

export default router;
