import { Response, NextFunction } from 'express';
import { IRequestWithUser } from '@/types/api';
import UnauthRequest from '@errors/unauth-request';

const authTest = (req: IRequestWithUser, res: Response, next: NextFunction) => {
  if (!req.user?._id) {
    throw new UnauthRequest('Вы не авторизованы!');
  }

  next();
};

export default authTest;
