import Team from "../models/team.js";
import Player from "../models/player.js";

// Create new team
export const createTeam = async (req, res) => {
  try {
    const { name } = req.body;
    const newTeam = new Team({ name });
    await newTeam.save();
    res.status(201).json(newTeam);
  } catch (error) {
    res.status(500).json({ message: "Team creation failed", error });
  }
};

// Get all teams
export const getAllTeams = async (req, res) => {
  try {
    const teams = await Team.find().populate("players");
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch teams", error });
  }
};

// Add a player to a team
export const addPlayerToTeam = async (req, res) => {
  const { name, type } = req.body;
  const { teamId } = req.params;

  try {
    // Check if team exists
    const team = await Team.findById(teamId);
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Check current player count
    const currentPlayerCount = await Player.countDocuments({ team: teamId });

    if (currentPlayerCount >= 11) {
      return res
        .status(400)
        .json({ message: "Cannot add more than 11 players to a team" });
    }

    // Add new player
    const newPlayer = new Player({
      name,
      type,
      team: teamId,
    });

    await newPlayer.save();

    return res.status(201).json({ message: "Player added", player: newPlayer });
  } catch (error) {
    return res.status(500).json({ message: "Failed to add player", error });
  }
};
