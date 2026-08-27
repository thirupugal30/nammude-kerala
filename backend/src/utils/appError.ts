export class AppError extends Error {
  status: number;
  code: string;

  constructor(message: string, status = 400, code = "BAD_REQUEST") {
    super(message);
    this.status = status;
    this.code = code;
  }

  static badRequest(message: string) {
    return new AppError(message, 400, "BAD_REQUEST");
  }
  static unauthorized(message = "Authentication required.") {
    return new AppError(message, 401, "UNAUTHORIZED");
  }
  static forbidden(message = "You do not have permission to do this.") {
    return new AppError(message, 403, "FORBIDDEN");
  }
  static notFound(message = "Resource not found.") {
    return new AppError(message, 404, "NOT_FOUND");
  }
  static conflict(message: string) {
    return new AppError(message, 409, "CONFLICT");
  }
}
