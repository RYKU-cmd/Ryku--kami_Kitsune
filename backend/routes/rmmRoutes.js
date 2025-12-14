import express from 'express';
import { scanAndReport } from '../controllers/rmmController.js';
// Use curly braces for named import
import { analyzeDevice } from '../ai/rmmAI.js';

const router = express.Router();

router.post('/scan', scanAndReport);

export default router;
