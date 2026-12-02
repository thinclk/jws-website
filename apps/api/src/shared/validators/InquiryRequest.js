import { BaseRequest, requiredString, validEnum } from "./BaseRequest.js";

export class InquiryRequest extends BaseRequest {
  constructor() {
    super("We couldn't send your request.");
  }

  validate(input) {
    const errors = [];
    const nameError = requiredString(input, "name", "Name");
    if (nameError) errors.push(nameError);
    const phoneError = requiredString(input, "phone", "Phone number");
    if (phoneError) errors.push(phoneError);
    return errors;
  }
}

export class InquiryStatusRequest extends BaseRequest {
  constructor() {
    super("Inquiry could not be updated.");
  }

  validate(input) {
    const error = validEnum(input, "status", ["New", "Contacted", "Closed"], "Status");
    return error ? [error] : [];
  }
}
