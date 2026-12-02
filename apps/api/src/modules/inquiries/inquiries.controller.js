import { BaseApiController } from "../../shared/utils/BaseApiController.js";
import { InquiryManager } from "./inquiries.service.js";

export class InquiriesController extends BaseApiController {
  constructor() {
    super();
    this.manager = new InquiryManager();
  }

  async index(context, response) {
    this.managerResponse(response, await this.manager.index(), { list: true });
  }

  async store(context, response) {
    this.managerResponse(response, await this.manager.store(context.body), { created: true });
  }

  async updateStatus(context, response) {
    this.managerResponse(response, await this.manager.updateStatus(context.params.id, context.body.status));
  }

  async destroy(context, response) {
    this.managerResponse(response, await this.manager.destroy(context.params.id));
  }
}
