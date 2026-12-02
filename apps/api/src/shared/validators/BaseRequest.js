export class BaseRequest {
  constructor(message = "Request validation failed.") {
    this.message = message;
  }

  validate() {
    return [];
  }
}

export function requiredString(input, key, label = key) {
  return String(input[key] || "").trim() ? null : `${label} is required.`;
}

export function validEnum(input, key, values, label = key, { required = true } = {}) {
  if (!required && input[key] === undefined) {
    return null;
  }
  return values.includes(input[key]) ? null : `${label} is invalid.`;
}
