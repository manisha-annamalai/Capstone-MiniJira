import 'dotenv/config';
import jwt from 'jsonwebtoken';

const generateToken = (userId:object, role: string = ''): string => {
  const JWT_SECRET = process.env.JWT_STRING as string;
  const token = jwt.sign({ id: userId, role }, JWT_SECRET, { 'expiresIn': '1d'});
  return token;
};

export default generateToken;