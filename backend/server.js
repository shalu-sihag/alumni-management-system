require('dotenv').config();

const app = require('./app');
const config = require('./src/config');
const { testConnection } = require('./src/config/database');

const startServer = async () => {
  try {
    await testConnection();
    console.log('MySQL database connected successfully');

    app.listen(config.port, () => {
      console.log(
        `Server running in ${config.env} mode on port ${config.port}`
      );
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();