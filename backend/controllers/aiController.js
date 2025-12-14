
// ryku/backend/controllers/aiController.js
import AiPrediction from '../models/AiPrediction.js';
import { predictRiskExternal, alertsForecastExternal } from '../services/aiClient.js';

export const predictRisk = async (req, res) => {
  const { org_id, device_id, features, model } = req.body;
  if (!org_id || !device_id || !features) {
    return res.status(400).json({ code: 400, message: 'org_id, device_id and features are required' });
  }

  const result = await predictRiskExternal({ org_id, device_id, features, model });

  const doc = await AiPrediction.create({
    orgId: result.org_id,
    deviceId: result.device_id,
    model: result.model,
    score: result.score,
    riskLevel: result.risk_level,
    explanation: result.explanation,
  });

  res.json({ ...result, created_at: doc.createdAt.toISOString() });
};

export const alertsForecast = async (req, res) => {
  const { org_id, horizon_hours = 48 } = req.body;
  if (!org_id) return res.status(400).json({ code: 400, message: 'org_id is required' });
  const data = await alertsForecastExternal({ org_id, horizon_hours });
  res.json(data);
};
