import { Router } from "./Router.js";
import { registerAuthRoutes } from "../modules/auth/auth.routes.js";
import { registerServicesRoutes } from "../modules/services/services.routes.js";
import { registerJobsRoutes } from "../modules/jobs/jobs.routes.js";
import { registerInquiriesRoutes } from "../modules/inquiries/inquiries.routes.js";
import { registerSettingsRoutes } from "../modules/settings/settings.routes.js";

const router = new Router();

registerAuthRoutes(router);
registerServicesRoutes(router);
registerJobsRoutes(router);
registerInquiriesRoutes(router);
registerSettingsRoutes(router);

export async function routeApiRequest(request, response) {
  return router.dispatch(request, response);
}
