const dotenv = require('dotenv');
dotenv.config();
console.log('JWT Config Loaded:', {
  secret: process.env.JWT_SECRET,
  expiresIn: process.env.JWT_EXPIRES_IN,
});
export default () => ({
  jwt: {
    secret: process.env.JWT_SECRET as string,
    expiresIn: (process.env.JWT_EXPIRES_IN || '1d') as string,
  },
});
