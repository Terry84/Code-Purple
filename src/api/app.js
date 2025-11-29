import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js';
import sosRoutes from './routes/sosRoutes.js';
import trustedContactsRoutes from './routes/trustedContactsRoutes.js';
import safeRouteRoutes from './routes/safeRouteRoutes.js';
import aiCheckRoutes from './routes/aiCheckRoutes.js';
import communityWallRoutes from './routes/communityWallRoutes.js';
import evidenceLockerRoutes from './routes/evidenceLockerRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

// Routes
app.use('/auth', authRoutes);
app.use('/alerts', sosRoutes);
app.use('/contacts', trustedContactsRoutes);
app.use('/safezones', safeRouteRoutes);
app.use('/check-text', aiCheckRoutes);
app.use('/messages', communityWallRoutes);
app.use('/notes', evidenceLockerRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Server error', error: err.message });
});

export default app;
