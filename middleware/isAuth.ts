import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface Token {
  id: string;
};

const JWT_SECRET = process.env.JWT_STRING;

const isAuthorized = (req: Request, res: Response, next: NextFunction) => {
  const authToken = req.headers.authorization;

  if (!authToken) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  const bearerToken = authToken?.split(' ')[1] || '';
  const token = jwt.verify(bearerToken, JWT_SECRET!) as Token;
  if (!token || !token.id) {
    res.status(400).json({ error: 'User not found!!'});
    return;
  }

  req.user = token.id;
  next();
}

export default isAuthorized;