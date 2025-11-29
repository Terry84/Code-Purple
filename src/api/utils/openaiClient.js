import OpenAI from 'openai';

const openaiApiKey = process.env.OPENAI_API_KEY;

if (!openaiApiKey) {
  throw new Error('OpenAI API key missing in environment variables');
}

const openai = new OpenAI({
  apiKey: openaiApiKey,
});

export const callOpenAI = async (prompt) => {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You are a helpful assistant that identifies safety red flags in user text.' },
      { role: 'user', content: prompt },
    ],
    temperature: 0.3,
  });
  return completion.choices[0].message.content;
};
