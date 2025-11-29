import express from 'express';
import { callOpenAI } from '../utils/openaiClient.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);

/**
 * POST /check-text
 * Accepts text input, calls OpenAI API or NLP model, returns red-flag highlights and suggested actions.
 * Body: { text: string }
 */
router.post('/check-text', async (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ message: 'Text input is required' });
  }

  try {
    const prompt = `
Analyze the following text for safety red flags such as threats, abusive language, or signs of danger. 
Return a JSON object with an array of flags, each containing:
- startOffset: start character index
- endOffset: end character index
- flagType: type of red flag (e.g., threat, abuse)
- suggestedAction: recommended safety step.

Text:
${text}

Respond only with JSON.
`;

    const aiResponse = await callOpenAI(prompt);

    let parsed;
    try {
      parsed = JSON.parse(aiResponse);
    } catch {
      return res.status(500).json({ message: 'Failed to parse AI response' });
    }

    res.json(parsed);
  } catch (error) {
    res.status(500).json({ message: 'AI analysis failed', error: error.message });
  }
});

export default router;
