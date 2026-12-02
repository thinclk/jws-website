import { ServicesController } from "./services.controller.js";
import { ServiceRequest } from "../../shared/validators/ServiceRequest.js";

export function registerServicesRoutes(router, prefix = "/api") {
  const controller = new ServicesController();
  router.get(`${prefix}/services`, controller.index.bind(controller));
  router.get(`${prefix}/admin/services`, controller.adminIndex.bind(controller), { auth: true });
  router.get(`${prefix}/services/:id`, controller.show.bind(controller));
  router.post(`${prefix}/services`, controller.store.bind(controller), { auth: true, validator: new ServiceRequest({ isCreate: true }) });
  router.patch(`${prefix}/services/:id`, controller.update.bind(controller), { auth: true, validator: new ServiceRequest() });
  router.put(`${prefix}/services/:id`, controller.update.bind(controller), { auth: true, validator: new ServiceRequest() });
  router.delete(`${prefix}/services/:id`, controller.destroy.bind(controller), { auth: true });
}
