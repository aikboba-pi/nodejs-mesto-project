import mongoose from 'mongoose';

export interface IUser {
  _id: mongoose.Types.ObjectId;
  name: string;
  about: string;
  avatar: string;
}

/** Схема пользователя */
const userSchema = new mongoose.Schema({
  /**  имя пользователя */
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  /** информация о пользователе */
  about: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 200,
  },
  /** ссылка на аватарку */
  avatar: {
    type: String,
    required: true,
  },
});

export default mongoose.model<IUser>('user', userSchema);
