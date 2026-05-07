import type { Request, Response } from 'express';
import Team from '../models/Team.ts';
import type { addMemberBody, CreateTeamBody } from '../interfaces/interfaces.ts';
import User from '../models/User.ts';

export const getAllTeams = async (req: Request, res: Response) => {
  try {
    const userId = req.user as string;
    if (!userId) {
      res.status(401).json({ error: 'User not authorized' });
      return;
    }

    const team = await Team.find({ members: userId });

    res.status(200).json(team)
  } catch (err) {
    res.status(500).json({ error: 'Error fetching teams' });
  }
};

export const getTeamById = async (req: Request, res: Response) => {
  try {
    const teamId = req.params.id;
    const userId = req.user as string;
    if (!teamId) {
      res.status(400).json({ error: 'Team Id required' });
      return;
    }

    const team = await Team.findOne({ _id: teamId, members: userId }).populate('members', 'name email role status');
    if (!team) {
      res.status(404).json({ error: 'Team not found or access denied' });
      return;
    }

    res.status(200).json(team);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching team with id' });
  }
};

export const createTeam = async (req: Request, res: Response) => {
  try {
    const { teamname } = req.body as CreateTeamBody;
    if (!teamname) {
      res.status(400).json({ error: 'Team Name is Required' });
      return;
    }
    
    const userId = req.user as string;
    if (!userId) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    const team = new Team({
      teamname,
      owner: userId,
      members : [userId]
    });
    await team.save();
    res.status(201).json({team});
  } catch (err) {
    res.status(500).json({ error: 'Error creating team' });
  }
};

export const addMember = async (req: Request, res: Response) => {
  try {
    const teamId = req.params.teamId;
    const { userIdToAdd } = req.body as addMemberBody;
    if (!teamId || !userIdToAdd) {
      res.status(400).json({ error: 'Team ID or User Id is required' });
      return;
    }

    const validUser = await User.findById(userIdToAdd);
    if (!validUser) {
      res.status(400).json({ error: 'Enter valid User' });
      return;
    }

    const team = await Team.findByIdAndUpdate(teamId, { $addToSet: { members: userIdToAdd } }, { new: true });
    res.status(200).json({team});
  } catch(err) {
    res.status(500).json({ error: 'Error adding member' });
  }
};
