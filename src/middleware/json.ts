import { Request } from '../core/Request';
import { Response } from '../core/Response';

export const json = () => {
  return async (req: Request, res: Response, next: Function) => {
    const contentType = req.headers['content-type'] || '';

    if (!contentType.includes('application/json')) {
      return next();
    }

    let raw = '';

    req.raw.on('data', chunk => {
      raw += chunk;
    });

    req.raw.on('end', () => {
      try {
        req.body = raw ? JSON.parse(raw) : {};
        next();
      } catch {
        res.status(400).json({ message: 'Invalid JSON' });
      }
    });
  };
};
