import { Request, Response, NextFunction } from 'express';
import { escapeHTML } from 'es-escape-html';

const sanitizeBody = (req: Request, res: Response, next: NextFunction) => {
  if (req.body && typeof req.body === 'object') {
    Object.keys(req.body).forEach((key) => {
      if (typeof req.body[key] === 'string') {
        req.body[key] = escapeHTML(req.body[key]);
      }
    });
  }
  next();
};

export default sanitizeBody;
