import { Request, Response, NextFunction } from 'express';
import userModel from '@models/user';
import { IRequestWithUser } from '@/types/api';

/** возвращает всех пользователей  */
const getAllUsers = (req: Request, res: Response, next: NextFunction) => userModel.find({})
  .then((users) => res.send({ data: users }))
  .catch(next);

/** создаёт пользователя  */
const createUser = (req: Request, res: Response, next: NextFunction) => {
  const { name, about, avatar } = req.body;

  return userModel.create({ name, about, avatar })
    .then((user) => res.send({ data: user }))
    .catch(next);
};

/** возвращает пользователя по _id  */
const getUser = (req: Request, res: Response, next: NextFunction) => {
  const { userId } = req.params;

  return userModel.findById(userId)
    .then((user) => res.send({ data: user }))
    .catch(next);
};

/** обновляет данные пользователя  */
const updateUser = (
  req: IRequestWithUser,
  res: Response,
  next: NextFunction,
) => userModel.findByIdAndUpdate(
  req.user!._id,
  { $set: req.body },
  { new: true, runValidators: true },
)
  .then((user) => res.send({ data: user }))
  .catch(next);

export default {
  getAllUsers,
  createUser,
  getUser,
  updateUser,
};
