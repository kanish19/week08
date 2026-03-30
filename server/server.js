const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const swaggerUi = require('swagger-ui-express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const JWT_SECRET = 'shiva_secret_123';

// ==========================================
// 📑 MANUAL SWAGGER DEFINITION (Cannot Fail)
// ==========================================
const swaggerDocument = {
  openapi: '3.0.0',
  info: { title: 'Task Manager API', version: '1.0.0' },
  paths: {
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        requestBody: {
          content: { 'application/json': { schema: { type: 'object', properties: { username: { type: 'string' }, password: { type: 'string' } } } } }
        },
        responses: { 201: { description: 'Created' } }
      }
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        requestBody: {
          content: { 'application/json': { schema: { type: 'object', properties: { username: { type: 'string' }, password: { type: 'string' } } } } }
        },
        responses: { 200: { description: 'Returns Token' } }
      }
    }
  }
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// ==========================================
// 🚀 DB & ROUTES
// ==========================================
mongoose.connect('mongodb://localhost:27017/taskManager').then(() => console.log("✅ DB Connected"));

const User = mongoose.model('User', new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}));

app.post('/api/auth/register', async (req, res) => {
  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  const user = new User({ username: req.body.username, password: hashedPassword });
  await user.save();
  res.status(201).json({ message: "User created!" });
});

app.post('/api/auth/login', async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) return res.status(400).send("Fail");
  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

app.get('/', (req, res) => res.redirect('/api-docs'));

app.listen(5000, () => {
    console.log(`\n🚀 API is Live! Check it here: http://localhost:5000/api-docs\n`);
});
