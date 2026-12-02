import { config } from "../../config.js";

export class BaseApiController {
  sendJson(response, statusCode, payload) {
    response.writeHead(statusCode, {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": config.frontendUrl,
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    });
    response.end(JSON.stringify(payload));
  }

  listResponse(response, data = [], message = "Success") {
    this.sendJson(response, 200, { success: true, message, data });
  }

  objectResponse(response, data = {}, message = "Success") {
    this.sendJson(response, 200, { success: true, message, data: data || {} });
  }

  createdResponse(response, data = {}, message = "Resource created successfully.") {
    this.sendJson(response, 201, { success: true, message, data });
  }

  updatedResponse(response, data = {}, message = "Resource updated successfully.") {
    this.sendJson(response, 200, { success: true, message, data });
  }

  validationResponse(response, message, data = []) {
    this.sendJson(response, 422, { success: false, message, data });
  }

  badRequestResponse(response, message = "Bad request.", data = []) {
    this.sendJson(response, 400, { success: false, message, data });
  }

  unauthResponse(response, message = "Authentication is required.") {
    this.sendJson(response, 401, { success: false, message, data: [] });
  }

  unauthorizedResponse(response, message = "Unauthorized action.") {
    this.sendJson(response, 403, { success: false, message, data: [] });
  }

  notFoundResponse(response, message = "Not Found") {
    this.sendJson(response, 404, { success: false, message, data: [] });
  }

  errorResponse(response, error) {
    if (error instanceof Error) {
      console.error(error);
    }
    this.sendJson(response, 500, {
      success: false,
      message: error instanceof Error ? "Something went wrong." : error,
      data: [],
    });
  }

  managerResponse(response, result, { list = false, created = false } = {}) {
    if (result.status) {
      if (created) {
        this.createdResponse(response, result.data, result.message);
        return;
      }
      if (list) {
        this.listResponse(response, result.data, result.message);
        return;
      }
      this.objectResponse(response, result.data, result.message);
      return;
    }

    if (result.code === 404) {
      this.notFoundResponse(response, result.message);
      return;
    }
    if (result.code === 400) {
      this.badRequestResponse(response, result.message, result.errors || []);
      return;
    }
    if (result.code === 422) {
      this.validationResponse(response, result.message, result.errors || []);
      return;
    }
    if (result.code === 403) {
      this.unauthorizedResponse(response, result.message);
      return;
    }
    this.errorResponse(response, result.message || "Something went wrong.");
  }
}
