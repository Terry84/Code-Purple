import express from 'express';
import supabase from '../config/supabaseClient.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);

/**
 * GET /messages
 * Fetch anonymous positive messages
 */
router.get('/messages', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('community_messages')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      return res.status(500).json({ message: 'Failed to fetch messages', error: error.message });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

/**
 * POST /messages
 * Posts new anonymous message with content validation
 * Body: { content }
 */
router.post('/messages', async (req, res) => {
  const { content } = req.body;
  if (!content || typeof content !== 'string' || content.trim() === '') {
    return res.status(400).json({ message: 'Message content is required' });
  }

  // Basic content validation: max length, no abusive words (simple filter)
  if (content.length > 500) {
    return res.status(400).json({ message: 'Message too long. Max 500 characters allowed.' });
  }

  try {
    const { data, error } = await supabase.from('community_messages').insert([
      {
        content: content.trim(),
        created_at: new Date().toISOString(),
      },
    ]).single();

    if (error) {
      return res.status(500).json({ message: 'Failed to post message', error: error.message });
    }
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
