import Player from "../models/player.js";

// Get all players
export const getAllPlayers = async (req, res) => {
  try {
    const players = await Player.find().populate("team");
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch players", error });
  }
};

// Get single player stats
export const getPlayerById = async (req, res) => {
  try {
    const player = await Player.findById(req.params.id).populate("team");
    if (!player) return res.status(404).json({ message: "Player not found" });
    res.json(player);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch player", error });
  }
};
