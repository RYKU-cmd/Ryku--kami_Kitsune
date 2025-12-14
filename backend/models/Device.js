import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ip: { type: String, required: true },
  status: { type: String, default: 'offline' },
  cpu: { type: Number, default: 0 },
  ram: { type: Number, default: 0 },
  disk: { type: Number, default: 0 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

export default mongoose.model('Device', deviceSchema);
