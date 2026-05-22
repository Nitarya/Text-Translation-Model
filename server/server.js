import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { connectDB } from './db.js';
import Translation from './models/Translation.js';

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

    try {
      const entry = await Translation.create({
        sourceText: text,
        translatedText,
        sourceLang: source,
        targetLang: target,
      });
      res.json({ translatedText, historyId: entry._id });
    } catch (dbError) {
      console.error('Failed to save history:', dbError);
      res.json({ translatedText });
    }
  } catch (error) {
    console.error('Translation error:', error);
    res.status(500).json({ error: 'Translation failed' });
  }
});

app.get('/api/history', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit, 10) || 50, 100);
    const history = await Translation.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    res.json({ history });
  } catch (error) {
    console.error('History fetch error:', error);
    res.status(500).json({ error: 'Failed to load history' });
  }
});

app.delete('/api/history/:id', async (req, res) => {
  try {
    const deleted = await Translation.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Entry not found' });
    }
    res.json({ success: true });
  } catch (error) {
    console.error('History delete error:', error);
    res.status(500).json({ error: 'Failed to delete entry' });
  }
});

app.delete('/api/history', async (req, res) => {
  try {
    await Translation.deleteMany({});
    res.json({ success: true });
  } catch (error) {
    console.error('History clear error:', error);
    res.status(500).json({ error: 'Failed to clear history' });
  }
});

app.get('/health', async (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.json({
    status: 'API is running!',
    database: dbConnected ? 'connected' : 'disconnected',
  });
});

const PORT = 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Translation API running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
