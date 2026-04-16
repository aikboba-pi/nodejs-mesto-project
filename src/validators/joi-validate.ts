import { Joi } from 'celebrate';

const joiCreateUser = {
  body: Joi.object().keys({
    email: Joi.string().required().min(6).email({ tlds: { allow: false } }),
    password: Joi.string().required().min(8),
    name: Joi.string().min(2).max(30),
    about: Joi.string().min(2).max(200),
    avatar: Joi.string().uri({ allowQuerySquareBrackets: true }),
  }),
};

export default {
  joiCreateUser,
};
