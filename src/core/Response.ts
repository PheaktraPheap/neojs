// src/core/Response.ts
import { ServerResponse } from 'http';

export class Response {
  constructor(private res: ServerResponse) {}

  status(code: number) {
    this.res.statusCode = code;
    return this;
  }

  json(data: any) {
    this.res.setHeader('Content-Type', 'application/json');
    this.res.end(JSON.stringify(data));
  }

  send(data: string) {
    this.res.end(data);
  }
}
