import mongoose from 'mongoose';

export interface ITeam {
  teamname: string;
  owner: mongoose.Types.ObjectId;
  members: mongoose.Types.ObjectId[];
}

const teamSchema = new mongoose.Schema<ITeam>(
  {
    teamname: {
      type: String,
      required: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    members: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    }]
  },
  { timestamps: true },
);

const Team = mongoose.model<ITeam>('Team', teamSchema);
export default Team;
