import { createServer } from 'http';
import { Request } from './Request';
import { Response } from './Response';
import { Router } from '../routing/Router';
import { Handler } from '../types/Handler';
import { MiddlewareStack } from '../middleware/MiddlewareStack';
import { Middleware } from '../middleware/Middleware';

export class HttpServer {
  private router = new Router();
  private middleware = new MiddlewareStack();

  // Add all REST HTTP methods
  get(path: string, handler: Handler) { this.router.add('GET', path, handler); }
  post(path: string, handler: Handler) { this.router.add('POST', path, handler); }
  put(path: string, handler: Handler) { this.router.add('PUT', path, handler); }
  patch(path: string, handler: Handler) { this.router.add('PATCH', path, handler); }
  delete(path: string, handler: Handler) { this.router.add('DELETE', path, handler); }
  options(path: string, handler: Handler) { this.router.add('OPTIONS', path, handler); }

  // Middleware
  use(mw: Middleware) { this.middleware.use(mw); }

  listen(port: number) {
    const server = createServer((req, res) => {
      const request = new Request(req);
      const response = new Response(res);

      // Run middleware first
      this.middleware.run(request, response, () => {
        // Then route handler
        this.router.handle(request, response);
      });
    });

    server.listen(port, () => {
      console.log(`Neo server running at http://localhost:${port}`);
    });
  }
}
