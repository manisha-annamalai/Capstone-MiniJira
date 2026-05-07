import type { NextFunction, Request, Response } from 'express';

export const validateSignUp = (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;
  if (!email || !email.trim()) {
    res.status(400).json({ error: 'Email is required' });
    return;
  }
  if (!password || !password.trim()) {
    res.status(400).json({ error: 'Password is required' });
    return;
  }
  
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) {
    res.status(400).json({ error: 'Email format is wrong' });
    return;  
  }
  if (password.length < 8) {
    res.status(400).json({ error: 'Password must be more than or equal to 8 characters' });
    return;
  }
  
  const passwordRegex = /(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[._!@#$%&*()])/; // at least one of each character type exists anywhere in the string, regardless of order.
  if (!passwordRegex.test(password)) {
    res.status(400).json({ error: 'Password must contain uppercase, lowercase, number, and special character' });
    return;
  }
  
  next();
};

export const validateTask = (req: Request, res: Response, next: NextFunction) => {
  const { title, teamId, assignedTo } = req.body;
  if (!title || !title.trim()) {
    res.status(400).json({ error: 'Title is required' });
    return;
  }
  if (!teamId || !teamId.trim()) {
    res.status(400).json({ error: 'Team Id is required' });
    return;
  }
  if (!assignedTo || !assignedTo.trim()) {
    res.status(400).json({ error: 'Assigned To is required' });
    return;
  }

  const hexRegex = /^[0-9a-fA-F]{24}$/;
  if (!hexRegex.test(teamId) || !hexRegex.test(assignedTo)) {
    res.status(400).json({ error: 'Team Id or Assigned To are not valid' });
    return;
  }

  next();
};

export const validateTeam = (req: Request, res: Response, next: NextFunction) => {
  const { teamname } = req.body;
  
  if (!teamname || !teamname.trim()) {
    res.status(400).json({ error: 'Team name is required' });
    return;
  }

  next();
};
