import express from 'express';
import supabase from '../config/supabaseClient.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);

/**
 * GET /safezones
 * Returns geojson polygons of safe zones
 */
router.get('/safezones', async (req, res) => {
  try {
    const { data, error } = await supabase.from('safe_zones').select('*');
    if (error) {
      return res.status(500).json({ message: 'Failed to fetch safe zones', error: error.message });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

/**
 * POST /route
 * Accepts start and end coordinates, returns safe route path with navigation hints.
 * Body: { start: { latitude, longitude }, end: { latitude, longitude } }
 */
router.post('/route', async (req, res) => {
  const { start, end } = req.body;
  if (!start || !end) {
    return res.status(400).json({ message: 'Start and end coordinates are required' });
  }

  try {
    // TODO: Implement actual routing logic, e.g., Google Maps Directions API here.
    // For now, mock a route response with polyline and navigation hints.

    const routePath = [
      start,
      { latitude: (start.latitude + end.latitude) / 2, longitude: (start.longitude + end.longitude) / 2 },
      end,
    ];

    const navigationHints = [
      { index: 0, instruction: 'Head north' },
      { index: 1, instruction: 'Turn right' },
      { index: 2, instruction: 'You have arrived' },
    ];

    res.json({ routePath, navigationHints });
  } catch (error) {
    res.status(500).json({ message: 'Failed to calculate route', error: error.message });
  }
});

export default router;
