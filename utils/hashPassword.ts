import bcrypt from 'bcrypt';
const SALT_ROUNDS = 11;

const hashPassword = async (password: string): Promise<string> => {
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  return hashedPassword;
};

export default hashPassword;