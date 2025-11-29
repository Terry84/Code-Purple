import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import supabase from './config/supabaseClient.js';
import { africasTalkingSms, twilio } from './config/smsClient.js';
import logger from './utils/logger.js';

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    // Test Supabase connection
    const { error } = await supabase.from('users').select('*').limit(1);
    if (error) {
      logger.error(`Supabase connection error: ${error.message}`);
      process.exit(1);
    }
    logger.info('Connected to Supabase successfully');

    // Test SMS clients (optional)
    logger.info('SMS clients initialized');

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    logger.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

startServer();
