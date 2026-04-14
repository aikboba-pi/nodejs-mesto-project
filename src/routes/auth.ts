import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import userController from '@controllers/user';
import joiValidate from '@validators/joi-validate';

const router = Router();
const {
  createUser,
  login,
} = userController;
const { joiCreateUser } = joiValidate;

router.post('/signup', celebrate(joiCreateUser), createUser);
router.post('/signin', celebrate({
  body: Joi.object().keys({
    email: Joi.string().required().min(6).email({ tlds: { allow: false } }),
    password: Joi.string().required(),
  }),
}), login);

export default router;
