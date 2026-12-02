import { AuthController } from "./auth.controller.js";

export function registerAuthRoutes(router, prefix = "/api") {
  const controller = new AuthController();
  router.post(`${prefix}/auth/login`, controller.login.bind(controller));
  router.post(`${prefix}/auth/logout`, controller.logout.bind(controller), { auth: true });
  router.get(`${prefix}/auth/me`, controller.me.bind(controller), { auth: true });
}
