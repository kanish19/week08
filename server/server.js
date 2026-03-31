require('dotenv').config();
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const cors = require('cors');
const path = require('path'); // Added for file paths
const connectDB = require('./config/db');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Database Connection
connectDB();

// Middleware
app.use(express.json());
app.use(cors());

// ==========================================
// 🏠 SERVE THE UI (HTML FILE - FALLBACK)
// ==========================================
// Point to the root directory for the static index.html
app.use(express.static(path.join(__dirname, '..')));

// ==========================================
// 📑 SWAGGER SETUP
// ==========================================
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Task Manager API',
      version: '1.0.0',
      description: 'Professional Task Management API with JWT Auth',
    },
    servers: [{ url: 'http://localhost:5000' }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
    },
  },
  apis: ['./routes/*.js'], 
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ==========================================
// 🚀 API ROUTES
// ==========================================
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Main Route: Show the UI
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`\n✅ Full Stack App is Live!`);
    console.log(`🏠 UI Home: http://localhost:${PORT}`);
    console.log(`📖 Swagger: http://localhost:${PORT}/api-docs\n`);
});
