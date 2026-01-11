import 'dotenv/config';
import { Sequelize } from 'sequelize';

import logger from '@/utils/logger';

// Create Sequelize instance
export const sequelize = process.env.DATABASE_URL
    ? new Sequelize(process.env.DATABASE_URL, {
          dialect: 'postgres',
          logging: process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'local' ? (msg: string) => logger.info(msg) : false,
          pool: {
              max: 5,
              min: 0,
              acquire: 30000,
              idle: 10000,
          },
      })
    : new Sequelize(process.env.DB_NAME || '', process.env.DB_USER || '', process.env.DB_PASSWORD || '', {
          host: process.env.DB_HOST || 'localhost',
          dialect: 'postgres',
          logging: process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'local' ? (msg: string) => logger.info(msg) : false,
          pool: {
              max: 5,
              min: 0,
              acquire: 30000,
              idle: 10000,
          },
      });

(async () => {
    try {
        await sequelize.authenticate();
        logger.info('✅ Connected to PostgreSQL database successfully!');
    } catch (error) {
        logger.error('❌ Failed to connect to PostgreSQL:', error);
    }
})();

export default sequelize;
