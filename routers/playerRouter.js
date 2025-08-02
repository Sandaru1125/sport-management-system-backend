import express from "express";
import {
  getAllPlayers,
  getPlayerById,
} from "../controller/playerController.js";

const router = express.Router();

router.get("/", getAllPlayers); // Get all players
router.get("/:id", getPlayerById); // Get player by ID

export default router;
