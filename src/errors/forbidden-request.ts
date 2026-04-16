export interface IForbiddenRequestError extends Error {
  statusCode: number;
}

class ForbiddenError extends Error implements IForbiddenRequestError {
  public statusCode;

  constructor(message: string) {
    super(message);
    this.name = 'ForbiddenRequestError';
    this.statusCode = 403;
  }
}

export default ForbiddenError;
