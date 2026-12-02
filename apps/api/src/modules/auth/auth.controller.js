import { BaseApiController } from "../../shared/utils/BaseApiController.js";
import { AuthManager } from "./auth.service.js";

export class AuthController extends BaseApiController {
  constructor() {
    super();
    this.authManager = new AuthManager();
  }

  async login(context, response) {
    const result = await this.authManager.authenticate(context.body);
    this.managerResponse(response, result);
  }

  async logout(context, response) {
    const result = await this.authManager.logout(context.authUser);
    this.managerResponse(response, result);
  }

  async me(context, response) {
    const result = await this.authManager.me(context.authUser);
    this.managerResponse(response, result);
  }
}
