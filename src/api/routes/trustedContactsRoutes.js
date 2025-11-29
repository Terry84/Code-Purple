import express from 'express';
import supabase from '../config/supabaseClient.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);

const MAX_CONTACTS = 5;

/**
 * GET /contacts/:userid
 * Fetch trusted contacts for user
 */
router.get('/contacts/:userid', async (req, res) => {
  const { userid } = req.params;
  if (userid !== req.user.uid) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  try {
    const { data, error } = await supabase
      .from('trusted_contacts')
      .select('*')
      .eq('user_id', userid)
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(500).json({ message: 'Failed to fetch contacts', error: error.message });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

/**
 * POST /contacts
 * Add trusted contact
 * Body: { userId, name, phone, relation }
 */
router.post('/contacts', async (req, res) => {
  const { userId, name, phone, relation } = req.body;
  if (userId !== req.user.uid) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  if (!name || !phone || !relation) {
    return res.status(400).json({ message: 'Missing required contact fields' });
  }
  try {
    const { count } = await supabase
      .from('trusted_contacts')
      .select('*', { count: 'exact' })
      .eq('user_id', userId);

    if (count >= MAX_CONTACTS) {
      return res.status(400).json({ message: `Maximum of ${MAX_CONTACTS} trusted contacts allowed` });
    }

    const { data, error } = await supabase.from('trusted_contacts').insert([
      { user_id: userId, name, phone, relation, created_at: new Date().toISOString() },
    ]).single();

    if (error) {
      return res.status(500).json({ message: 'Failed to add contact', error: error.message });
    }
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

/**
 * PUT /contacts/:id
 * Update trusted contact
 */
router.put('/contacts/:id', async (req, res) => {
  const { id } = req.params;
  const { name, phone, relation } = req.body;

  if (!name || !phone || !relation) {
    return res.status(400).json({ message: 'Missing required contact fields' });
  }

  try {
    const { data: contact, error: fetchError } = await supabase
      .from('trusted_contacts')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchError || !contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }
    if (contact.user_id !== req.user.uid) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const { data, error } = await supabase
      .from('trusted_contacts')
      .update({ name, phone, relation })
      .eq('id', id)
      .single();

    if (error) {
      return res.status(500).json({ message: 'Failed to update contact', error: error.message });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

/**
 * DELETE /contacts/:id
 * Delete trusted contact
 */
router.delete('/contacts/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { data: contact, error: fetchError } = await supabase
      .from('trusted_contacts')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchError || !contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }
    if (contact.user_id !== req.user.uid) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const { error } = await supabase.from('trusted_contacts').delete().eq('id', id);
    if (error) {
      return res.status(500).json({ message: 'Failed to delete contact', error: error.message });
    }
    res.json({ message: 'Contact deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
