import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import userController from '@controllers/user';
import authTest from '@middleware/auth-test';

const router = Router();
const {
  getAllUsers,
  createUser,
  getUser,
  updateUser,
} = userController;

router.get('/', getAllUsers);

router.get('/:userId', getUser);

router.post('/', celebrate({
  body: Joi.object().keys({
    name: Joi.string().required().min(2).max(30),
    about: Joi.string().required().min(2).max(200),
    avatar: Joi.string().required(),
  }),
}), createUser);

router.patch('/me', authTest, celebrate({
  body: Joi.object().keys({
    name: Joi.string().min(2).max(30),
    about: Joi.string().min(2).max(200),
  }).min(1),
}), updateUser);

router.patch('/me/avatar', authTest, celebrate({
  body: Joi.object().keys({
    avatar: Joi.string().required(),
  }),
}), updateUser);

export default router;
