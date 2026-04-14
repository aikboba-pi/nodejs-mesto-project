import mongoose from 'mongoose';

export interface IUser {
  _id: mongoose.Types.ObjectId;
  email: string;
  password: string;
  name: string;
  about: string;
  avatar: string;
}

/** Схема пользователя */
const userSchema = new mongoose.Schema({
  /**  email пользователя */
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 6,
  },
  /**  email пользователя */
  password: {
    type: String,
    required: true,
    select: false,
    trim: true,
    minlength: 8,
  },
  /**  имя пользователя */
  name: {
    type: String,
    minlength: 2,
    maxlength: 30,
    trim: true,
    default: 'Жак-Ив Кусто',
  },
  /** информация о пользователе */
  about: {
    type: String,
    minlength: 2,
    maxlength: 200,
    trim: true,
    default: 'Исследователь',
  },
  /** ссылка на аватарку */
  avatar: {
    type: String,
    default: 'https://pictures.s3.yandex.net/resources/jacques-cousteau_1604399756.png',
  },
});

export default mongoose.model<IUser>('user', userSchema);
