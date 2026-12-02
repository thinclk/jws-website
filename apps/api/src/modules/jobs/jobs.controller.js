import { BaseApiController } from "../../shared/utils/BaseApiController.js";
import { JobManager } from "./jobs.service.js";

export class JobsController extends BaseApiController {
  constructor() {
    super();
    this.manager = new JobManager();
  }

  async index(context, response) {
    const featuredOnly = context.searchParams.get("featured") === "1";
    this.managerResponse(response, await this.manager.index({ featuredOnly }), { list: true });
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
