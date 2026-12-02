import { BaseApiController } from "../../shared/utils/BaseApiController.js";
import { ServiceManager } from "./services.service.js";

export class ServicesController extends BaseApiController {
  constructor() {
    super();
    this.manager = new ServiceManager();
  }

  async index(context, response) {
    this.managerResponse(response, await this.manager.index({ activeOnly: true }), { list: true });
  }

  async adminIndex(context, response) {
    this.managerResponse(response, await this.manager.index({ activeOnly: false }), { list: true });
  }

  async show(context, response) {
    this.managerResponse(response, await this.manager.show(context.params.id));
  }

  async store(context, response) {
    this.managerResponse(response, await this.manager.store(context.body), { created: true });
  }

  async update(context, response) {
    this.managerResponse(response, await this.manager.update(context.params.id, context.body));
  }

  async destroy(context, response) {
    this.managerResponse(response, await this.manager.destroy(context.params.id));
  }
}
