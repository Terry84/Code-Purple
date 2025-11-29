import express from 'express';
import supabase from '../config/supabaseClient.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);

/**
 * Evidence Locker stores only encrypted metadata references (not content)
 * Tables: notes_metadata, reminders_metadata, screenshots_metadata
 */

/**
 * GET /notes/:userid
 */
router.get('/notes/:userid', async (req, res) => {
  const { userid } = req.params;
  if (userid !== req.user.uid) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  try {
    const { data, error } = await supabase.from('notes_metadata').select('*').eq('user_id', userid);
    if (error) return res.status(500).json({ message: 'Failed to fetch notes', error: error.message });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

/**
 * POST /notes
 * Body: { user_id, note_id, title, timestamp }
 */
router.post('/notes', async (req, res) => {
  const { user_id, note_id, title, timestamp } = req.body;
  if (user_id !== req.user.uid) return res.status(403).json({ message: 'Forbidden' });
  if (!note_id || !title || !timestamp) return res.status(400).json({ message: 'Missing note metadata' });
  try {
    const { data, error } = await supabase.from('notes_metadata').insert([{ user_id, note_id, title, timestamp }]).single();
    if (error) return res.status(500).json({ message: 'Failed to save note metadata', error: error.message });
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

/**
 * PUT /notes/:id
 * Update note metadata
 */
router.put('/notes/:id', async (req, res) => {
  const { id } = req.params;
  const { title, timestamp } = req.body;
  try {
    const { data: note, error: fetchError } = await supabase.from('notes_metadata').select('*').eq('id', id).single();
    if (fetchError || !note) return res.status(404).json({ message: 'Note metadata not found' });
    if (note.user_id !== req.user.uid) return res.status(403).json({ message: 'Forbidden' });

    const { data, error } = await supabase.from('notes_metadata').update({ title, timestamp }).eq('id', id).single();
    if (error) return res.status(500).json({ message: 'Failed to update note metadata', error: error.message });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

/**
 * DELETE /notes/:id
 */
router.delete('/notes/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { data: note, error: fetchError } = await supabase.from('notes_metadata').select('*').eq('id', id).single();
    if (fetchError || !note) return res.status(404).json({ message: 'Note metadata not found' });
    if (note.user_id !== req.user.uid) return res.status(403).json({ message: 'Forbidden' });

    const { error } = await supabase.from('notes_metadata').delete().eq('id', id);
    if (error) return res.status(500).json({ message: 'Failed to delete note metadata', error: error.message });
    res.json({ message: 'Note metadata deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Similar routes for reminders_metadata and screenshots_metadata would be implemented here...

export default router;
