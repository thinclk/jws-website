import { BaseRequest, requiredString } from "./BaseRequest.js";

export class JobRequest extends BaseRequest {
  constructor({ isCreate = false } = {}) {
    super(isCreate ? "Job could not be created." : "Job could not be updated.");
    this.isCreate = isCreate;
  }

  validate(input) {
    const errors = [];
    if (this.isCreate || input.title !== undefined) {
      const error = requiredString(input, "title", "Title");
      if (error) errors.push(error);
    }
    if (this.isCreate) {
      if (!input.beforeImage && !input.beforeImageData) errors.push("Before photo is required.");
      if (!input.afterImage && !input.afterImageData) errors.push("After photo is required.");
    }
    return errors;
  }
}
