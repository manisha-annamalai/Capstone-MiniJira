import mongoose from 'mongoose'

export interface IUser {
  name: string;
  email: string;
  hashedPassword: string;
  role: string;
  status: string;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    hashedPassword: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['admin', 'member'],
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'active'],
      required: true,
    },
  },
  { timestamps: true },
);

const User = mongoose.model<IUser>('User', userSchema);
export default User;
