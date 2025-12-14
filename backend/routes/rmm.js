import express from 'express';
import { analyzeDevice } from '../ai/rmmAI.js';

const router = express.Router();

router.post('/scan', async (req, res) => {
  const { host } = req.body;
  if (!host) return res.status(400).json({ error: 'Host is required' });

  try {
    const result = await analyzeDevice(host);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Scan failed' });
  }
});

export default router;
