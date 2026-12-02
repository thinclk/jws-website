export class AppError extends Error {
  constructor(message, statusCode = 500, data = []) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.data = data;
  }
}
