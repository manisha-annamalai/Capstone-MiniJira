import type { Request, Response, NextFunction } from 'express';

const logger = (req: Request, _res: Response, next: NextFunction) => {
  console.log(
    `[${new Date().toISOString()}] \x1b[36m${req.method}\x1b[0m ${req.url}`
  );
  next();
};

export default logger;
