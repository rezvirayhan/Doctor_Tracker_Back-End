import app from './app';
import { connectDB } from './config/db';
import { env } from './config/env';

const initDB = async () => {
  try {
    await connectDB();
  } catch (error) {
    console.error('Database connection failed:', error);
  }
};

initDB();

if (!process.env.VERCEL) {
  app.listen(env.port, () => {
    console.log(`Server running on http://localhost:${env.port}`);
  });
}

export default app;
