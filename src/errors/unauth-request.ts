export interface IUnauthRequestError extends Error {
  statusCode: number;
}

class UnauthRequestError extends Error implements IUnauthRequestError {
  public statusCode;

  constructor(message: string) {
    super(message);
    this.name = 'UnauthorizedRequestError';
    this.statusCode = 401;
  }
}

export default UnauthRequestError;
