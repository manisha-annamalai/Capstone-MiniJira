import bcrypt from 'bcrypt';

const verifyPassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  const passwordMatch = await bcrypt.compare(password, hashedPassword);
  return passwordMatch;
};

export default verifyPassword;
