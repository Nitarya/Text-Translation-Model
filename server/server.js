import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/translate', async (req, res) => {
  const { text, source, target } = req.query;

  if (!text || !source || !target) {
    return res.status(400).json({ error: 'Missing required params: text, source, target' });
  }

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;
    const response = await fetch(url);
    const data = await response.json();

    const translatedText = data.responseData?.translatedText || 'No translation found';
    res.json({ translatedText });
  } catch (error) {
    console.error('Translation error:', error);
    res.status(500).json({ error: 'Translation failed' });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'API is running!' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Translation API running on http://localhost:${PORT}`);
});
