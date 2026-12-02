import { SettingsController } from "./settings.controller.js";
import { SettingsRequest } from "../../shared/validators/SettingsRequest.js";

export function registerSettingsRoutes(router, prefix = "/api") {
  const controller = new SettingsController();
  router.get(`${prefix}/settings/public`, controller.publicSettings.bind(controller));
  router.get(`${prefix}/settings`, controller.index.bind(controller), { auth: true });
  router.post(`${prefix}/settings/logo`, controller.uploadLogo.bind(controller), { auth: true });
  router.post(`${prefix}/settings`, controller.save.bind(controller), { auth: true, validator: new SettingsRequest() });
  router.put(`${prefix}/settings`, controller.save.bind(controller), { auth: true, validator: new SettingsRequest() });
}
