import { JobsController } from "./jobs.controller.js";
import { JobRequest } from "../../shared/validators/JobRequest.js";

export function registerJobsRoutes(router, prefix = "/api") {
  const controller = new JobsController();
  router.get(`${prefix}/jobs`, controller.index.bind(controller));
  router.get(`${prefix}/jobs/:id`, controller.show.bind(controller));
  router.post(`${prefix}/jobs`, controller.store.bind(controller), { auth: true, validator: new JobRequest({ isCreate: true }) });
  router.patch(`${prefix}/jobs/:id`, controller.update.bind(controller), { auth: true, validator: new JobRequest() });
  router.put(`${prefix}/jobs/:id`, controller.update.bind(controller), { auth: true, validator: new JobRequest() });
  router.delete(`${prefix}/jobs/:id`, controller.destroy.bind(controller), { auth: true });
}
