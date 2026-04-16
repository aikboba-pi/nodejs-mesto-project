export interface IConflictRequestError extends Error {
  statusCode: number;
}

class ConflictError extends Error implements IConflictRequestError {
  public statusCode;

  constructor(message: string) {
    super(message);
    this.name = 'ConflictRequestError';
    this.statusCode = 409;
  }
}

export default ConflictError;
