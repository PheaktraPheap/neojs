import { Request } from '../core/Request';
import { Response } from '../core/Response';

export type Handler = (req: Request, res: Response) => void;
