const express = require('express');
const OpenAI = require('openai');

const router = express.Router();

function buildClient() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

function buildUserContent(text, imageDataUrl) {
  if (!imageDataUrl) {
    return text;
  }

  const content = [{ type: 'text', text: text || 'Describe this image.' }];
  content.push({ type: 'image_url', image_url: { url: imageDataUrl } });

  return content;
}

router.post('/', async (req, res) => {
  try {
    const { messages, text, imageDataUrl } = req.body;

    if (!text && !imageDataUrl) {
      return res.status(400).json({ error: 'text or imageDataUrl is required' });
    }

    const client = buildClient();
    const history = Array.isArray(messages) ? messages : [];

    const model = imageDataUrl ? 'gpt-4-vision-preview' : 'gpt-3.5-turbo';

    const completion = await client.chat.completions.create({
      model,
      max_tokens: 500,
      messages: [
        ...history,
        { role: 'user', content: buildUserContent(text, imageDataUrl) }
      ]
    });

    const reply = completion.choices[0].message.content;

    res.json({ reply });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Chat request failed' });
  }
});

module.exports = router;

// TODO: revisit
