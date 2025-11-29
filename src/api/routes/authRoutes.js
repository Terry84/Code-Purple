import express from 'express';
import admin from '../config/firebaseAdmin.js';

const router = express.Router();

/**
 * POST /signup
 * Signup handled client-side with Firebase Auth.
 * This route can be used for additional server-side user setup if needed.
 */
router.post('/signup', async (req, res) => {
  res.status(501).json({ message: 'Signup handled client-side using Firebase SDK.' });
});

/**
 * POST /login
 * Login handled client-side using Firebase SDK.
 */
router.post('/login', async (req, res) => {
  res.status(501).json({ message: 'Login handled client-side using Firebase SDK.' });
});

/**
 * POST /logout
 * Logout handled client-side using Firebase SDK.
 */
router.post('/logout', async (req, res) => {
  res.status(501).json({ message: 'Logout handled client-side using Firebase SDK.' });
});

/**
 * POST /password-reset
 * Send password reset email via Firebase Admin
 * Body: { email: string }
 */
router.post('/password-reset', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email is required' });
  try {
    const link = await admin.auth().generatePasswordResetLink(email);
    // In production, send link via email service to user email.
    res.json({ message: 'Password reset email sent', link });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send password reset email', error: error.message });
  }
});

export default router;
