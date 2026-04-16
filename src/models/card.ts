import mongoose, { ValidatorProps } from 'mongoose';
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
    validate: {
      validator: (v: string) => {
        const urlRegex = /^https?:\/\/(www\.)?((?!.*www)[a-z0-9-]+\.)+(?!\/)([a-z0-9]+)+(\/[./a-z0-9_-]+)*(\?[a-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+)?#?$/;
        return urlRegex.test(v);
      },
      message: (props: ValidatorProps) => `${props.value} не является корректным URL!`,
    },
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
