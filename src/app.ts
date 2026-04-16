import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { errors } from 'celebrate';
import userRoute from '@routes/user';
import cardRoute from '@routes/card';
import authRoute from '@routes/auth';
import notFoundRote from '@routes/404';
import { ICustomError } from '@/types/errors';
import helmet from 'helmet';
import sanitizeMiddleware from '@middleware/sanitize';
import loggerMiddleware from '@middleware/logger';

const cookieParser = require('cookie-parser');

const { requestLogger, errorLogger } = loggerMiddleware;
const { PORT = 3000, DB_URL = '' } = process.env;

const app = express();

/** Хелперы и утилиты */
app
  .use(requestLogger)
  .use(express.json())
  .use(express.urlencoded({ extended: false }))
  .use(sanitizeMiddleware)
  .use(helmet())
  .use(cookieParser());

/** Роуты */
app
  .use('/users', userRoute)
  .use('/cards', cardRoute)
  .use('/', authRoute)
  /** Обработка несуществующих путей (404) */
  .use('*', notFoundRote);

/** обработчик ошибок celebrate */
app
  .use(errorLogger)
  .use(errors());

/** Глобальный обработчик ошибок */
app.use((err: ICustomError, req: Request, res: Response, next: NextFunction) => {
  const { statusCode = 500, message } = err;

  res
    .status(statusCode)
    .send({
      message: statusCode === 500
        ? 'На сервере произошла ошибка'
        : message,
    });
  next();
});

// подключаемся к серверу MongoDB
mongoose.connect(DB_URL, {
  autoIndex: false,
});

app.listen(PORT, () => {});
