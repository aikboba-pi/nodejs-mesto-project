import {
  NextFunction,
  Request,
  Response,
  Router,
} from 'express';
import NotFoundError from '@errors/not-found';
import { ICustomError } from '@/types/errors';

const router = Router();

router.get('/', (req: Request, res: Response, next: NextFunction) => {
  const error: ICustomError = new NotFoundError('Запрашиваемый ресурс не найден');
  error.statusCode = 404;
  next(error);
});

export default router;
