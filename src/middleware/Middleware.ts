import { Request } from '../core/Request';
import { Response } from '../core/Response';

export type Middleware = (
  req: Request,
  res: Response,
  next: () => void
) => void;
