import express from 'express';
import supabase from '../config/supabaseClient.js';
import { africasTalkingSms, twilio } from '../config/smsClient.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);

/**
 * POST /alerts
 * Receives SOS alert payload, stores in Supabase, sends SMS notifications.
 * Body: { message, shareLocation, recordAudio, location?, audioData? }
 */
router.post('/alerts', async (req, res) => {
  const { message, shareLocation, recordAudio, location, audioData } = req.body;
  const userId = req.user.uid;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ message: 'Invalid message' });
  }

  try {
    // Store alert in Supabase
    const { data, error } = await supabase.from('sos_alerts').insert([
      {
        user_id: userId,
        message,
        share_location: shareLocation,
        record_audio: recordAudio,
        location: location ? JSON.stringify(location) : null,
        audio_data: audioData || null,
        created_at: new Date().toISOString(),
      },
    ]);

    if (error) {
      return res.status(500).json({ message: 'Failed to store alert', error: error.message });
    }

    // Fetch trusted contacts phone numbers from Supabase
    const { data: contacts, error: contactsError } = await supabase
      .from('trusted_contacts')
      .select('phone')
      .eq('user_id', userId);

    if (contactsError) {
      return res.status(500).json({ message: 'Failed to fetch trusted contacts', error: contactsError.message });
    }

    const phoneNumbers = contacts.map(c => c.phone).filter(Boolean);

    // Compose SMS
    const smsMessage = `${message}${shareLocation && location ? ` Location: https://maps.google.com/?q=${location.latitude},${location.longitude}` : ''}`;

    // Send SMS via Africa's Talking (fallback to Twilio if needed)
    const smsPromises = phoneNumbers.map(async (phone) => {
      try {
        await africasTalkingSms.send({
          to: phone,
          message: smsMessage,
          from: 'CodePurple',
        });
      } catch {
        try {
          await twilio.messages.create({
            to: phone,
            from: process.env.TWILIO_PHONE_NUMBER,
            body: smsMessage,
          });
        } catch {
          // Ignore failure for individual numbers
        }
      }
    });

    await Promise.all(smsPromises);

    res.status(201).json({ message: 'SOS alert sent to trusted contacts' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send SOS alert', error: error.message });
  }
});

/**
 * GET /alerts/:userid
 * Retrieve SOS alert history for user
 */
router.get('/alerts/:userid', async (req, res) => {
  const { userid } = req.params;
  if (userid !== req.user.uid) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  try {
    const { data, error } = await supabase
      .from('sos_alerts')
      .select('*')
      .eq('user_id', userid)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      return res.status(500).json({ message: 'Failed to fetch alerts', error: error.message });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
