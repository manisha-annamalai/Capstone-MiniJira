import type { Response, Request } from 'express';
import User from '../models/User.ts';
import type { LoginBody, SignupBody, UpdateProfileBody } from '../interfaces/interfaces.ts';
import hashPassword from '../utils/hashPassword.ts';
import verifyPassword from '../utils/verifyPassword.ts';
import generateToken from '../utils/generateToken.ts';

const SALT_ROUNDS = 10;

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    res.status(200).json({ users });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users'});
  }
};

export const userSignup = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body as SignupBody;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(409).json({ error: 'Conflict! User already exists with this email.'});
      return;
    }
    const hashedPassword = await hashPassword(password);

    const isFirstAccount = (await User.countDocuments({}) === 0);
    const assignedRole = isFirstAccount ? 'admin' : 'member';
    const assignedStatus = isFirstAccount ? 'active' : 'pending';

    const user = new User({ 
      name,
      email,
      hashedPassword,
      role: assignedRole,
      status: assignedStatus,
    });
    
    await user.save();
    res.status(201).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    });
  } catch (err) {
    res.status(500).json({ error: 'Error while signing up' });
  }
}

export const userLogin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as LoginBody;
    const user = await User.findOne({ email });
    if (!user) {
      res.status(404).json({ error: 'User Details not found' });
      return;
    }
    if (user.status === 'pending') {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }

    const hashedPassword = user?.hashedPassword;
    const passMatch = await verifyPassword(password, hashedPassword);
    if (passMatch) {
      const mockToken = generateToken(user._id, user.role);
      res.status(200).json({
        token: mockToken,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          status: user.status
        },
      })
    } else {
      res.status(401).json({ error: 'Unauthorized' });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Error while logging in' });
  }
}

export const getUserProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user;
    if (!userId) {
      res.status(400).json({ error: 'Data not received' });
      return;
    }

    const user = await User.findById(userId);
    if(!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    });
  } catch (err) {
    res.status(401).json({ error: 'Not Authorized' });
  }
}

export const updateUserProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user;
    if (!userId) {
      res.status(400).json({ error: 'Data not received' });
      return;
    }

    const { name, email } = req.body as UpdateProfileBody;
    const dataToUpdate: UpdateProfileBody = {};
    if (name) dataToUpdate.name = name;
    if (email) dataToUpdate.email = email;
    const user = await User.findByIdAndUpdate(userId, dataToUpdate, { new: true });
    if(!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    });
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: 'Bad Request' });
  }
};

export const approveUserProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    if (!userId) {
      res.status(400).json({ error: 'User id not received' });
      return;
    }
    
    const user = await User.findByIdAndUpdate(userId, {status: 'active'}, { new: true });
    if (!user) {
      res.status(404).json({ error: 'User not found!!' });
      return;
    }

    res.status(200).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    });
  } catch(err) {
    console.log(err)
    res.status(500).json({ error: 'Failed to update user' });
  }
};

export const removeUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    if (!userId) {
      res.status(400).json({ error: 'Data not received' });
      return;
    }

    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      res.status(404).json({ error: 'User not found!!' });
      return;
    }

    res.status(200).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to remove user'})
  }
};
