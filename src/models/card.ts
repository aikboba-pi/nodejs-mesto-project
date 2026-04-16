import mongoose from 'mongoose';
import { IUser } from './user';

export interface ICard {
  _id: mongoose.Types.ObjectId;
  name: string;
  link: string;
  owner: IUser;
  likes: IUser[];
  createdAt: Date;
}

/** Схема карточки */
const cardSchema = new mongoose.Schema({
  /** имя карточки */
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
    trim: true,
  },
  /** ссылка на картинку */
  link: {
    type: String,
    required: true,
    trim: true,
  },
  /** МОДЕЛЬ пользователя: автор карточки */
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true,
  },
  /** МОДЕЛЬ пользователя: список лайкнувших пост пользователей */
  likes: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: 'user',
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model<ICard>('card', cardSchema);
