import express from "express";
import { getAllUsers, getUserById } from "../controllers/userController.js";

const router = express.Router();

// Endpoint dasar
router.get("/", (req, res) => {
  res.send("Vokasi API is running 🚀");
});

// Endpoint dummy users
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);

export default router;
