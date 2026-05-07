import type { Request, Response, NextFunction } from 'express';

const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  // \x1b[31m - logs in red color
  console.error(`\x1b[31m[Server Error]\x1b[0m ${err.message}`)
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'Something Went Wrong'
  });
};

export default errorHandler;
