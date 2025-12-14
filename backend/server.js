import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import aiRoutes from './routes/aiRoutes.js';



///import taskRoutes from "./routes/taskRoutes.js";
//import aiRoutes from "./routes/aiRoutes.js";



dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// aiRoutes
app.use('/ai', aiRoutes);
//app.use("/api/tasks", taskRoutes);


// Routes
//app.use(aiRoutes);
//app.use('/devices', deviceRoutes);
//app.use('/jobs', jobRoutes);



app.get("/", (req, res) => {
  res.json({ message: "Ryku RMM Backend Running!" });
});

// MongoDB connection

mongoose.connect(process.env.MONGO_URI, { autoIndex: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error', err));

// Start server
app.listen(5000),
console.logServer; 'running on http://localhost:(5000)'