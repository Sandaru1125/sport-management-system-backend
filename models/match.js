import mongoose from "mongoose";

const matchSchema = new mongoose.Schema({
  teamA: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
  teamB: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
  winner: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
  matchDate: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ['scheduled', 'in_progress', 'completed'],
    default: 'scheduled'
  },
  innings: [
    {
      battingTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
      bowlingTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
      batsmanScores: [
        {
          player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
          runs: { type: Number, default: 0 },
          balls: { type: Number, default: 0 },
          isOut: { type: Boolean, default: false }
        }
      ],
      bowlerStats: [
        {
          player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
          overs: { type: Number, default: 0 },
          runsGiven: { type: Number, default: 0 },
          wickets: { type: Number, default: 0 }
        }
      ],
      totalScore: { type: Number, default: 0 },
      totalOvers: { type: Number, default: 0 }
    }
  ]
}, { timestamps: true });

const Match = mongoose.model("Match", matchSchema);
export default Match;
