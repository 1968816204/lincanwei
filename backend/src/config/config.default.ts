import { MidwayConfig } from '@midwayjs/core';

export default {
  keys: 'wudong-secret-key-2026',
  koa: {
    port: 3000,
  },
  typeorm: {
    dataSource: {
      default: {
        type: 'mysql',
        host: 'localhost',
        port: 3306,
        username: 'root',
        password: '',
        database: 'wudong',
        synchronize: true,
        logging: false,
        entities: ['**/entity/*.ts'],
      },
    },
  },
  jwt: {
    secret: 'wudong-jwt-secret',
    expiresIn: '24h',
  },
} as MidwayConfig;
