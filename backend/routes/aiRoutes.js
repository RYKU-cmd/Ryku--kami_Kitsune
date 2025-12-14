
// ryku/backend/routes/aiRoutes.js
import { Router } from 'express';
import { predictRisk, alertsForecast } from '../controllers/aiController.js';
import { auth } from '../middleware/auth.js';

const router = Router();
router.post('/predict', auth, predictRisk);
router.post('/alerts/forecast', auth, alertsForecast);
export default router;
