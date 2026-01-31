import { Request } from '../core/Request';
import { Response } from '../core/Response';
import { Middleware } from './Middleware';
import { parse as parseQuery } from 'querystring';

export const bodyParser = (): Middleware => {
  return (req: Request, res: Response, next) => {
    const method = req.method;
    if (method === 'GET' || method === 'HEAD') {
      return next();
    }

    let raw = '';

    req.raw.on('data', chunk => {
      raw += chunk;
    });

    req.raw.on('end', () => {
      if (!raw) {
        req.body = {};
        return next();
      }

      const type = req.headers['content-type'] || '';

      try {
        if (type.includes('application/json')) {
          req.body = JSON.parse(raw);
        } else if (type.includes('application/x-www-form-urlencoded')) {
          req.body = parseQuery(raw);
        } else {
          req.body = raw; // fallback (text/plain, etc.)
        }

        next();
      } catch {
        res.status(400).json({ message: 'Invalid request body' });
      }
    });
  };
};
