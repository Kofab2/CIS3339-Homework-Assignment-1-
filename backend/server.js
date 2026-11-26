const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const models = require('./models');
const routes = require('./routes');

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
const DIST = path.join(__dirname, '..', 'frontend', 'dist');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', routes);
app.use('/api', (req, res) => res.status(404).json({ error: 'Endpoint not found' }));

app.use(express.static(DIST));
// SPA fallback so refreshing /courses etc. returns the Vue app, not a 404
app.use((req, res, next) => {
  if (req.method !== 'GET') return next();
  res.sendFile(path.join(DIST, 'index.html'), (err) => err && res.status(404).send('Frontend not built. Run "npm run build".'));
});

app.use((err, req, res, next) => {
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {});
    const msg = field.includes('student') ? 'That student is already enrolled in this course'
      : field.includes('studentId') ? 'A student with that ID already exists'
      : field.includes('courseId') ? 'A course with that ID already exists' : 'Duplicate record';
    return res.status(409).json({ error: msg });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: Object.values(err.errors).map((e) => e.message).join('. ') });
  }
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body' });
  if (err.status) return res.status(err.status).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

async function start() {
  if (!MONGODB_URI) throw new Error('MONGODB_URI is not set in .env');
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  // Creates collections and unique indexes automatically on an empty database
  await Promise.all(Object.values(models).map((m) => m.init()));
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}
start().catch((err) => {
  console.error(`Could not start: ${err.message}\nIs MongoDB running and is MONGODB_URI correct?`);
  process.exit(1);
});
