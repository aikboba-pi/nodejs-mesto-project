import winston from 'winston';
import expressWinston from 'express-winston';
import path from 'node:path';

import 'winston-daily-rotate-file';

const requestTransport = new winston.transports.DailyRotateFile({
  filename: path.resolve(__dirname, '../../logs/request-%DATE%.log'),
  datePattern: 'YYYY-MM-DD-HH-mm',
});

const errorTransport = new winston.transports.DailyRotateFile({
  filename: path.resolve(__dirname, '../../logs/error-%DATE%.log'),
  datePattern: 'YYYY-MM-DD-HH-mm',
});

const requestLogger = expressWinston.logger({
  transports: [
    requestTransport,
  ],
  format: winston.format.json(),
});

// логер ошибок
const errorLogger = expressWinston.errorLogger({
  transports: [
    errorTransport,
  ],
  format: winston.format.json(),
});

export default {
  requestLogger,
  errorLogger,
};
