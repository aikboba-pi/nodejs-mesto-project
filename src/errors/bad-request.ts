export interface IBadRequestError extends Error {
  statusCode: number;
}

class BadRequestError extends Error implements IBadRequestError {
  public statusCode;

  constructor(message: string) {
    super(message);
    this.name = 'BadRequestError';
    this.statusCode = 400;
  }
}

export default BadRequestError;
