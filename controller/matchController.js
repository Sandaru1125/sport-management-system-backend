import Match from "../models/match.js";
import Player from "../models/player.js";

// Create a new match
export const createMatch = async (req, res) => {
  try {
    const { teamA, teamB, matchDate } = req.body;
    const match = new Match({ teamA, teamB, matchDate });
    await match.save();
    res.status(201).json(match);
  } catch (error) {
    res.status(500).json({ message: "Failed to create match", error });
  }
};

// Add batsman score to a match
export const addBatsmanScore = async (req, res) => {
  try {
    const { matchId } = req.params;
    const { inningIndex, playerId, runs, balls, isOut } = req.body;

    const match = await Match.findById(matchId);
    if (!match) return res.status(404).json({ message: "Match not found" });

    const inning = match.innings[inningIndex];
    inning.batsmanScores.push({ player: playerId, runs, balls, isOut });
    inning.totalScore += runs;

    await match.save();

    // Update player's stats
    const player = await Player.findById(playerId);
    player.totalRuns += runs;
    player.ballsFaced += balls;
    if (isOut) player.outs += 1;
    player.battingAverage = player.outs > 0 ? (player.totalRuns / player.outs).toFixed(2) : player.totalRuns;
    await player.save();

    res.status(200).json({ message: "Batsman score added", match });
  } catch (error) {
    res.status(500).json({ message: "Failed to add score", error });
  }
};

// Add bowler performance
export const addBowlerStats = async (req, res) => {
  try {
    const { matchId } = req.params;
    const { inningIndex, playerId, overs, runsGiven, wickets } = req.body;

    const match = await Match.findById(matchId);
    const inning = match.innings[inningIndex];
    inning.bowlerStats.push({ player: playerId, overs, runsGiven, wickets });
    await match.save();

    // Update player stats
    const player = await Player.findById(playerId);
    player.totalWickets += wickets;
    player.runsGiven += runsGiven;
    player.oversBowled += overs;
    player.economyRate = player.oversBowled > 0 ? (player.runsGiven / player.oversBowled).toFixed(2) : 0;
    await player.save();

    res.status(200).json({ message: "Bowler stats added", match });
  } catch (error) {
    res.status(500).json({ message: "Failed to add bowler stats", error });
  }
};

// Get match summary
export const getMatchSummary = async (req, res) => {
  try {
    const match = await Match.findById(req.params.id)
      .populate("teamA teamB winner")
      .populate("innings.batsmanScores.player")
      .populate("innings.bowlerStats.player");

    if (!match) return res.status(404).json({ message: "Match not found" });
    res.json(match);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch match summary", error });
  }
};
