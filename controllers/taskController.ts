import type { Request, Response } from 'express';
import type { createTaskBody, updateTaskBody } from '../interfaces/interfaces.ts';
import Team from '../models/Team.ts';
import Task from '../models/Task.ts';

export const createTask = async (req: Request, res: Response) => {
  try {
    const { title, description, teamId, assignedTo } = req.body as createTaskBody;
    if (!title || !teamId || !assignedTo) {
      res.status(400).json({ error: 'Fields that are mandatory: title, teamId, assignedTo' });
      return;
    }

    const team = await Team.findOne({ _id: teamId });
    if (!team) {
      res.status(404).json({ error: 'Team not found' });
      return;
    }

    const task = new Task({
      title,
      description,
      teamId,
      assignedTo,
      status: "To Do"
    });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: 'Error occured while creating task' });
  }
};

export const getTasksByTeam = async (req: Request, res: Response) => {
  try {
    const teamId = req.params.teamId;
    if (!teamId) {
      res.status(400).json({ error: 'Team Id is required' });
      return;
    }

    const task = await Task.find({ teamId }).populate('assignedTo', 'name email');

    res.status(200).json(task);
  } catch (err) {
    res.status(500).json({ error: 'Error retrieving task' });
  }
};

export const getTaskById = async (req: Request, res: Response) => {
  try {
    const taskId = req.params.taskId;
    if (!taskId) {
      res.status(400).json({ error: 'Task Id is required' });
      return;
    }

    const task = await Task.findById(taskId).populate('assignedTo', 'name email').populate('teamId', 'teamname');
    if (!task) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    res.status(200).json(task);
  } catch (err) {
    res.status(500).json({ error: 'Error retrieving task' });
  }
};

export const getTaskByUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;
    if (!userId) {
      res.status(400).json({ error: 'User Id is required' });
      return;
    }

    const tasks = await Task.find({ assignedTo: userId }).populate('teamId', 'teamname');

    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Error retrieving task' });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const { status, assignedTo } = req.body as updateTaskBody;

    const dataToUpdate: updateTaskBody = {};
    if (status) dataToUpdate.status = status;
    if (assignedTo) dataToUpdate.assignedTo = assignedTo;

    const task = await Task.findById(id);
    if (!task) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }
    if (req.role !== 'admin' && task.assignedTo.toString() !== req.user) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }

    Object.assign(task, dataToUpdate)
    await task.save();
    res.status(200).json(task);
  } catch (err) {
    res.status(500).json({ error: 'Error updating task' });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (!id) {
      res.status(400).json({ error: 'Id is required' });
      return;
    }

    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    res.status(200).json(task);
  } catch (err) {
    res.status(500).json({ error: 'Error deleting task' });
  }
};
