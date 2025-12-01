import express from 'express';
import projectRoutes from './routes/projectRoutes.js';
import path from 'path';

const app = express();
app.use(express.json());
app.use("/uploads", express.static(path.join(path.resolve(), 'uploads')));

app.use('/api/projects', projectRoutes);

export default app;