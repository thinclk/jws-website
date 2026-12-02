import { InquiriesController } from "./inquiries.controller.js";
import { InquiryRequest, InquiryStatusRequest } from "../../shared/validators/InquiryRequest.js";

export function registerInquiriesRoutes(router, prefix = "/api") {
  const controller = new InquiriesController();
  router.post(`${prefix}/inquiries`, controller.store.bind(controller), { validator: new InquiryRequest() });
  router.get(`${prefix}/inquiries`, controller.index.bind(controller), { auth: true });
  router.patch(`${prefix}/inquiries/:id`, controller.updateStatus.bind(controller), { auth: true, validator: new InquiryStatusRequest() });
  router.delete(`${prefix}/inquiries/:id`, controller.destroy.bind(controller), { auth: true });
}
