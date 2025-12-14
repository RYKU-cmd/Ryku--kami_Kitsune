
// ryku/backend/models/AiPrediction.js
import mongoose from 'mongoose';

export default mongoose.model('AiPrediction', new mongoose.Schema({
  orgId: { type: String, index: true, required: true },
  deviceId: { type: String, index: true, required: true },
  model: { type: String, default: 'zero-day-autoencoder-v1' },
  score: { type: Number, min: 0, max: 1, required: true },
  riskLevel: { type: String, enum: ['low','moderate','high'], required: true },
  explanation: { type: String },
}, { timestamps: true }));
