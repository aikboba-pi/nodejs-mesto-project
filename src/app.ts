import express, { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { errors } from 'celebrate';
import userRoute from '@routes/user';
import cardRoute from '@routes/card';
import notFoundRote from '@routes/404';
import { ICustomError } from '@/types/errors';
import helmet from 'helmet';
import { IRequestWithUser } from '@/types/api';
import sanitizeBody from '@middleware/sanitize';

const { PORT = 3000 } = process.env;

const app = express();

/** Хелперы и утилиты */
app
  .use(express.json())
  .use(express.urlencoded({ extended: false }))
  .use(sanitizeBody)
  .use(helmet());

// TODO: временное решение авторизации
app.use((req: IRequestWithUser, res: Response, next: NextFunction) => {
  req.user = {
    _id: new mongoose.Types.ObjectId('69d89881b56f0d820590aa8e'),
  };

  next();
});

/** Роуты */
app
  .use('/users', userRoute)
  .use('/cards', cardRoute)
  /** Обработка несуществующих путей (404) */
  .use('*', notFoundRote);

/** обработчик ошибок celebrate */
app.use(errors());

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
mongoose.connect('mongodb://localhost:27017/mestodb', {
  autoIndex: false,
});

app.listen(PORT, () => {});
