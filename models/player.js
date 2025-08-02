import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
  name: { 
    type: String,
     required: true 
    },
  team: {
     type: mongoose.Schema.Types.ObjectId, 
     ref: 'Team' 
    },
  type: {
     type: String, 
     enum: ['batsman', 'bowler', 'all-rounder'],
      required: true },

  // Batting Stats
  totalRuns: { 
    type: Number,
     default: 0 
    },
  ballsFaced: {
     type: Number, 
     default: 0 },
  outs: {
     type: Number,
      default: 0 },
  battingAverage: { 
    type: Number,
     default: 0 },

  // Bowling Stats
  totalWickets: { type: Number, default: 0 },
  oversBowled: { type: Number, default: 0 },
  runsGiven: { type: Number, default: 0 },
  economyRate: { type: Number, default: 0 }
}, { timestamps: true });

const Player = mongoose.model("Player", playerSchema);
export default Player;
