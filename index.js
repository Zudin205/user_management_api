import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './src/routes/authRoutes.js';
import userRoutes from './src/routes/userRoutes.js';

dotenv.config();
const app = express();
app.use(express.json());

app.use(cors({
  origin: [process.env.CORS_ORIGIN || 'http://localhost:3000'],
  methods: ['GET','POST','PUT','DELETE']
}));
app.use(helmet());

// routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// error handling (simple)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
