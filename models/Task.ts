import mongoose from 'mongoose';

export interface ITask {
  assignedTo: mongoose.Types.ObjectId,
  teamId: mongoose.Types.ObjectId,
  title: string;
  description: string,
  status: string,
}

const taskSchema = new mongoose.Schema<ITask>(
  {
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      required: true,
      enum: ['To do', 'In Progress', 'Done'],
      default: 'To Do',
    }
  },
  { timestamps: true },
);

const Task = mongoose.model<ITask>('Task', taskSchema);
export default Task;
