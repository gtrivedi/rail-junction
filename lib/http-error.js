// An error that carries an HTTP status code, so API routes can answer properly.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
