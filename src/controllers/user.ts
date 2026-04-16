import { Request, Response, NextFunction } from 'express';
import userModel from '@models/user';
import { IRequestWithUser } from '@/types/api';
import bcrypt from 'bcryptjs';
import UnauthRequestError from '@errors/unauth-request';
import jwt from 'jsonwebtoken';
import ConflictError from '@errors/conflict-request';
import Config from '@config/config';

/** возвращает всех пользователей  */
const getAllUsers = (req: Request, res: Response, next: NextFunction) => userModel.find({})
  .then((users) => res.send({ data: users }))
  .catch(next);

/** создаёт пользователя  */
const createUser = (req: Request, res: Response, next: NextFunction) => {
  const {
    email,
    password,
    name,
    about,
    avatar,
  } = req.body;

  return userModel.findOne({ email })
    .then((user) => {
      if (user) {
        return Promise.reject(new ConflictError('Такой пользователь уже существует!'));
      }

      return bcrypt.hash(password, 10);
    })
    .then((hashedPassword) => userModel.create({
      email,
      password: hashedPassword,
      name,
      about,
      avatar,
    }))
    .then((user) => {
      res.send({
        data: {
          _id: user._id,
          email: user.email,
          name: user.name,
          about: user.about,
          avatar: user.avatar,
        },
      });
    })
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

/** аутентификация пользователя */
const login = (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;

  return userModel.findOne({ email }).select('+password')
    .then((user) => {
      if (!user) {
        return Promise.reject(new UnauthRequestError('Неправильные почта или пароль'));
      }

      return bcrypt.compare(password, user.password)
        .then((matched) => {
          if (!matched) {
            return Promise.reject(new UnauthRequestError('Неправильные почта или пароль'));
          }

          // TODO: Вынести секретный ключ токена в переменные окружения
          const token = jwt.sign({ _id: user._id }, Config.JWT_SECRET, { expiresIn: '7d' });

          return res
            .cookie('jwt', token, {
              maxAge: 3600000 * 24 * 7,
              httpOnly: true,
            })
            .end();
        });
    })
    .catch(next);
};

export default {
  getAllUsers,
  createUser,
  getUser,
  updateUser,
  login,
};
