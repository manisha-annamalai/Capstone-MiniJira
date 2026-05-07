declare global {
  namespace Express {
    interface Request {
      user: string;
      role: string;
    }
  }
}

export {};