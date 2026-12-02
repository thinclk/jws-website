import { BaseRequest } from "./BaseRequest.js";

export class SettingsRequest extends BaseRequest {
  constructor() {
    super("Settings could not be saved.");
  }

  validate(input) {
    if (!Array.isArray(input.settings)) {
      return ["settings must be an array of { name, value }."];
    }
    return [];
  }
}
