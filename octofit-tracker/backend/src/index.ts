import express from 'express';
import db from './config/database';

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());

// Base URL for Codespaces or local
const codespaceName = process.env.CODESPACE_NAME;
export const baseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : `http://localhost:${PORT}`;

app.get('/api/', (_req, res) => {
  res.json({ message: 'OctoFit Tracker API is running', baseUrl });
});

db.once('open', () => {
  app.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT}`);
    console.log(`Base URL: ${baseUrl}`);
  });
});
