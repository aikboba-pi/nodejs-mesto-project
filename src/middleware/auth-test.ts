import { Response, NextFunction } from 'express';
import UnauthRequest from '@errors/unauth-request';
import jwt from 'jsonwebtoken';
import { IJwtPayload, IRequestWithUser } from '@/types/api';
import Config from '@config/config';

const authTest = (req: IRequestWithUser, res: Response, next: NextFunction) => {
  if (!req.cookies.jwt) {
    throw new UnauthRequest('Вы не авторизованы!');
  }

  try {
    req.user = jwt.verify(req.cookies.jwt, Config.JWT_SECRET) as IJwtPayload;
  } catch (_e) {
    throw new UnauthRequest('Вы не авторизованы!');
  }

  next();
};

export default authTest;
