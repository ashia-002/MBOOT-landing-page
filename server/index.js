import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.API_PORT || 5000;
app.use(cors());
app.use(express.json());
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'mboot-api', message: 'MBOOT Node.js API is running.' });
});
app.listen(PORT, () => console.log(`MBOOT API listening on http://localhost:${PORT}`));
