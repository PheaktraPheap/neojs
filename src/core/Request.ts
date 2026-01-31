import { IncomingMessage } from 'http';
import { URL } from 'url';

export class Request {
  public raw: IncomingMessage;
  public method: string;
  public path: string;
  public headers: Record<string, any>;
  public query: URLSearchParams;
  public params: Record<string, string> = {};
  public body: any = null;

  constructor(req: IncomingMessage) {
    this.raw = req;
    this.method = (req.method || 'GET').toUpperCase();

    const url = new URL(req.url || '/', 'http://localhost');
    this.path = url.pathname;
    this.query = url.searchParams;

    this.headers = req.headers;
  }

  getQuery<T extends Record<string, string>>() {
    return Object.fromEntries(this.query.entries()) as Partial<T>;
  }
}
