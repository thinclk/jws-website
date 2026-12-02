import { BaseApiController } from "../../shared/utils/BaseApiController.js";
import { SettingsManager } from "./settings.service.js";

export class SettingsController extends BaseApiController {
  constructor() {
    super();
    this.manager = new SettingsManager();
  }

  async index(context, response) {
    this.managerResponse(response, await this.manager.index(), { list: true });
  }

  async publicSettings(context, response) {
    this.managerResponse(response, await this.manager.publicSettings());
  }

  async save(context, response) {
    this.managerResponse(response, await this.manager.save(context.body));
  }

  async uploadLogo(context, response) {
    this.managerResponse(response, await this.manager.uploadLogo(context.body));
  }
}
