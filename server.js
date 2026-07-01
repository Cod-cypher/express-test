require('dotenv').config();
const express = require('express');
const crypto = require('crypto');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY || '';
const APP_NAME = process.env.APP_NAME || 'Random API Server';

// ---- Optional API key check (skipped if API_KEY is blank) ----
app.use((req, res, next) => {
  if (!API_KEY) return next();
  const key = req.header('x-api-key');
  if (key !== API_KEY) {
    return res.status(401).json({ error: 'Invalid or missing x-api-key header' });
  }
  next();
});

// ---- Sample data ----
const jokes = [
  "Why do programmers prefer dark mode? Because light attracts bugs.",
  "There are 10 types of people: those who understand binary and those who don't.",
  "I told my computer I needed a break, and it said no problem — it froze immediately.",
  "Why do Java developers wear glasses? Because they don't C#.",
  "A SQL query walks into a bar, walks up to two tables and asks: 'Can I join you?'"
];

const quotes = [
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Programs must be written for people to read.", author: "Harold Abelson" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" }
];

const advice = [
  "Commit early, commit often.",
  "Write the test before you fix the bug.",
  "Name things so you don't need a comment to explain them.",
  "Delete the code you don't need — Git remembers it for you."
];

// ---- Helpers ----
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ---- Routes ----
app.get('/', (req, res) => {
  res.json({
    name: APP_NAME,
    message: 'Welcome! See the endpoints below.',
    endpoints: [
      'GET /api/joke',
      'GET /api/quote',
      'GET /api/advice',
      'GET /api/number?min=&max=',
      'GET /api/color',
      'GET /api/uuid',
      'GET /api/coin-flip',
      'GET /api/dice?sides=6',
      'GET /api/greeting'
    ]
  });
});

app.get('/api/joke', (req, res) => {
  res.json({ joke: pick(jokes) });
});

app.get('/api/quote', (req, res) => {
  res.json(pick(quotes));
});

app.get('/api/advice', (req, res) => {
  res.json({ advice: pick(advice) });
});

app.get('/api/number', (req, res) => {
  const min = Number(req.query.min ?? 0);
  const max = Number(req.query.max ?? 100);
  if (Number.isNaN(min) || Number.isNaN(max) || min > max) {
    return res.status(400).json({ error: 'Invalid min/max query params' });
  }
  const value = Math.floor(Math.random() * (max - min + 1)) + min;
  res.json({ min, max, value });
});

app.get('/api/color', (req, res) => {
  const hex = '#' + crypto.randomBytes(3).toString('hex');
  res.json({ hex });
});

app.get('/api/uuid', (req, res) => {
  res.json({ uuid: crypto.randomUUID() });
});

app.get('/api/coin-flip', (req, res) => {
  res.json({ result: Math.random() < 0.5 ? 'heads' : 'tails' });
});

app.get('/api/dice', (req, res) => {
  const sides = Number(req.query.sides ?? 6);
  if (!Number.isInteger(sides) || sides < 2) {
    return res.status(400).json({ error: 'sides must be an integer >= 2' });
  }
  const roll = Math.floor(Math.random() * sides) + 1;
  res.json({ sides, roll });
});

app.get('/api/greeting', (req, res) => {
  res.json({ message: `Hello from ${APP_NAME}!` });
});

// ---- 404 handler ----
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} listening on http://localhost:${PORT}`);
  if (API_KEY) console.log('API key protection is ON (send x-api-key header)');
});
