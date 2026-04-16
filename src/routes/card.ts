import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import cardController from '@controllers/card';
import authTest from '@middleware/auth-test';

const router = Router();
const {
  getAllCards,
  createCard,
  deleteCard,
  likeCard,
  dislikeCard,
} = cardController;

router.get('/', authTest, getAllCards);

router.delete('/:cardId', authTest, deleteCard);

router.post('/', authTest, celebrate({
  body: Joi.object().keys({
    name: Joi.string().required().min(2).max(30),
    link: Joi.string().required(),
  }),
}), createCard);

router.put('/:cardId/likes', authTest, likeCard);
router.delete('/:cardId/likes', authTest, dislikeCard);

export default router;
