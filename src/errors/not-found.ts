export interface INotFoundError extends Error {
  statusCode: number;
}

class NotFoundError extends Error implements INotFoundError {
  public statusCode: number;

  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
    this.statusCode = 404;
  }
}

export default NotFoundError;
