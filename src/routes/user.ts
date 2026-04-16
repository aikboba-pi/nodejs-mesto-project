import { Router, Response } from 'express';
import { celebrate, Joi } from 'celebrate';
import userController from '@controllers/user';
import authTest from '@middleware/auth-test';
import joiValidate from '@validators/joi-validate';
import { IRequestWithUser } from '@/types/api';

const router = Router();
const {
  getAllUsers,
  createUser,
  getUser,
  updateUser,
} = userController;
const { joiCreateUser } = joiValidate;

router.get('/', authTest, getAllUsers);

router.get('/me', authTest, (req: IRequestWithUser, res: Response) => req.user && res.redirect(`/users/${req.user._id}`));

router.get('/:userId', authTest, celebrate({
  params: Joi.object().keys({
    userId: Joi.string().hex().length(24).required(),
  }),
}), getUser);

router.post('/', authTest, celebrate(joiCreateUser), createUser);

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
