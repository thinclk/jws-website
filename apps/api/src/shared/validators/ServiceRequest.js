import { BaseRequest, requiredString } from "./BaseRequest.js";

export class ServiceRequest extends BaseRequest {
  constructor({ isCreate = false } = {}) {
    super(isCreate ? "Service could not be created." : "Service could not be updated.");
    this.isCreate = isCreate;
  }

  validate(input) {
    const errors = [];
    if (this.isCreate || input.title !== undefined) {
      const error = requiredString(input, "title", "Title");
      if (error) errors.push(error);
    }
    return errors;
  }
}
