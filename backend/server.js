import cookieParser from 'cookie-parser';
import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import dns from 'node:dns';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import attemptRoutes from './src/routes/attempts.js';
import authRoutes from './src/routes/auth.js';
import questionRoutes from './src/routes/questions.js';

// Use public DNS resolvers for Atlas SRV records when the system resolver refuses queries.
dns.setServers(['8.8.8.8', '8.8.4.4']);

const app = express();
const frontendDist = resolve(dirname(fileURLToPath(import.meta.url)), '../frontend/dist');
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '30kb' })); app.use(cookieParser());
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes); app.use('/api/questions', questionRoutes); app.use('/api/attempts', attemptRoutes);
app.use(express.static(frontendDist));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(resolve(frontendDist, 'index.html'), err => { if (err) next(err); });
});
app.use((err, _req, res, _next) => { console.error(err); const status = err.status || (err.name === 'ValidationError' || err.name === 'CastError' ? 400 : err.code === 11000 ? 409 : 500); res.status(status).json({ message: status === 500 ? 'Server error' : err.message }); });
const port = process.env.PORT || 5000;
if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) { console.error('MONGODB_URI and JWT_SECRET are required'); process.exit(1); }
mongoose.connect(process.env.MONGODB_URI).then(() => app.listen(port, () => console.log(`API listening on ${port}`))).catch(err => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
