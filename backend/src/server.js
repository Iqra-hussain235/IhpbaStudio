require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/database');

const PORT = process.env.PORT || 5000;

const start = async () => {
  const conn = await connectDB();
  app.locals.dbConnected = !!conn;

  app.listen(PORT, () => {
    console.log(`IHPBA Studio API running on http://localhost:${PORT}`);
  });
};

start();
