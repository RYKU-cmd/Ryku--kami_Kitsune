// ryku/backend/services/aiClient.js
import axios from 'axios';
const ML_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

export async function predictRiskExternal({ org_id, device_id, features, model }) {
  const res = await axios.post(`${ML_URL}/infer`, { org_id, device_id, features, model });
  return res.data;
}

export async function alertsForecastExternal({ org_id, horizon_hours }) {
  const res = await axios.post(`${ML_URL}/forecast`, { org_id, horizon_hours });
  return res.data;
}