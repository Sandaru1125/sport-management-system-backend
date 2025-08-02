import express from "express";
import {
  createMatch,
  addBatsmanScore,
  addBowlerStats,
  getMatchSummary,
} from "../controller/matchController.js";

const router = express.Router();

router.post("/", createMatch); // Create a match
router.post("/:matchId/batsman", addBatsmanScore); // Add batsman score
router.post("/:matchId/bowler", addBowlerStats); // Add bowler stats
router.get("/:id", getMatchSummary); // Get match summary

export default router;
