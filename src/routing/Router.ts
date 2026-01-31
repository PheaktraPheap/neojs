import { Request } from '../core/Request';
import { Response } from '../core/Response';
import { Handler } from '../types/Handler';

interface Route {
  method: string;
  path: string;
  handler: Handler;
  regex: RegExp;
  keys: string[];
}

export class Router {
  private routes: Route[] = [];

  add(method: string, path: string, handler: Handler) {
    const keys: string[] = [];
    const regexPath = path.replace(/:([^/]+)/g, (_, key) => {
      keys.push(key);
      return '([^/]+)';
    });
    if (this.routes.some(r => r.method === method && r.path === path)) {
      throw new Error(`Route ${method} ${path} already exists`);
    }
    const regex = new RegExp(`^${regexPath}/?$`);
    this.routes.push({ method: method.toUpperCase(), path, handler, regex, keys });
  }

  handle(req: Request, res: Response) {
    let pathMatched = false;

    for (const route of this.routes) {
      const match = req.path.match(route.regex);
      if (!match) continue;

      pathMatched = true;

      if (route.method !== req.method) {
        continue; // try other routes with same path
      }

      // Extract params
      req.params = {};
      route.keys.forEach((key, i) => {
        req.params[key] = decodeURIComponent(match[i + 1]);
      });

      return route.handler(req, res);
    }

    if (pathMatched) {
      return res.status(405).json({ message: 'Method Not Allowed' });
    }

    return res.status(404).json({ message: 'Not Found' });
  }
}
