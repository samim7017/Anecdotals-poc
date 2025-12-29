import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Anecdotal } from '../anecdotals/anecdotal.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 3306,
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_DATABASE || 'anecdotals_db',
  entities: [Anecdotal],
  synchronize: true, // Only for development! Set to false in production
  logging: false,
};
