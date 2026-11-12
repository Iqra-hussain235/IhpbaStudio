const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');

const enquiryRoutes = require('./routes/enquiry.routes');
const contentRoutes = require('./routes/content.routes');
const { apiLimiter } = require('./middlewares/rateLimit.middleware');
const { errorHandler, notFound } = require('./middlewares/error.middleware');

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: (process.env.CORS_ORIGINS || 'http://localhost:3000')
      .split(',')
      .map((o) => o.trim()),
    credentials: true,
  })
);
app.use(express.json({ limit: '25mb' })); // allows small base64 attachments
app.use(express.urlencoded({ extended: true, limit: '25mb' }));
app.use(mongoSanitize());
app.use('/api', apiLimiter);

app.get('/', (req, res) => {
  res.json({ service: 'IHPBA Studio API', docs: 'See /api/health' });
});

app.use('/api', enquiryRoutes);
app.use('/api', contentRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
