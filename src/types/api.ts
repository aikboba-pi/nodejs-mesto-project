import { Request } from 'express';
import { IUser } from '@models/user';

export interface IJwtPayload {
  _id: IUser['_id']
}

export interface IRequestWithUser extends Request {
  user?: IJwtPayload
}
