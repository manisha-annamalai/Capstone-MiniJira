import type { Request, NextFunction, Response } from 'express';
import User from '../models/User.ts';

const isAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await User.findById(req.user);
    if (!user) {
      res.status(404).json({ error: 'Not Found' });
      return;
    }
    if (user.role !== 'admin') {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }
    next()
  } catch(err) {
    res.status(401).json({ error: 'Not authorized' });
  }
}

export default isAdmin;
