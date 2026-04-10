import { Request, Response, NextFunction } from 'express';
import cardModel from '@models/card';
import { IRequestWithUser } from '@/types/api';

/** возвращает все карточки  */
const getAllCards = (req: Request, res: Response, next: NextFunction) => cardModel.find({})
  .populate('owner')
  .then((cards) => res.send({ data: cards }))
  .catch(next);

/** создаёт карточку  */
const createCard = (req: IRequestWithUser, res: Response, next: NextFunction) => {
  const { name, link } = req.body;

  return cardModel.create({ owner: req.user!._id, name, link })
    .then((card) => res.send({ data: card }))
    .catch(next);
};

/** удаляет карточку по _id  */
const deleteCard = (req: Request, res: Response, next: NextFunction) => {
  const { cardId } = req.params;

  return cardModel.findByIdAndRemove(cardId)
    .then((card) => res.send({ data: card }))
    .catch(next);
};

/** поставить лайк карточке */
const likeCard = (
  req: IRequestWithUser,
  res: Response,
  next: NextFunction,
) => cardModel.findByIdAndUpdate(
  req.params.cardId,
  { $addToSet: { likes: req.user!._id } },
  { new: true, runValidators: true },
)
  .then((card) => res.send({ data: card }))
  .catch(next);

/** убрать лайк с карточки */
const dislikeCard = (
  req: IRequestWithUser,
  res: Response,
  next: NextFunction,
) => cardModel.findByIdAndUpdate(
  req.params.cardId,
  { $pull: { likes: req.user!._id } },
  { new: true },
)
  .then((card) => res.send({ data: card }))
  .catch(next);

export default {
  getAllCards,
  createCard,
  deleteCard,
  likeCard,
  dislikeCard,
};
