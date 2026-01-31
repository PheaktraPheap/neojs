import { Middleware } from './Middleware';

export class MiddlewareStack {
  private middlewares: Middleware[] = [];

  use(mw: Middleware) {
    this.middlewares.push(mw);
  }

  run(req: any, res: any, final: () => void) {
    let index = 0;

    const next = () => {
      const mw = this.middlewares[index++];
      if (!mw) return final();
      mw(req, res, next);
    };

    next();
  }
}
