import express from "express";
import {
  createTeam,
  getAllTeams,
  addPlayerToTeam,
} from "../controller/teamController.js";

const router = express.Router();

router.post("/", createTeam); // Create team
router.get("/", getAllTeams); // Get all teams
router.post("/:teamId/player", addPlayerToTeam); // Add player to a team

export default router;
