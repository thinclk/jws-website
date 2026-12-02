import { InquiriesRepository } from "./inquiries.repository.js";

export class InquiryManager {
  constructor(repository = new InquiriesRepository()) {
    this.repository = repository;
  }

  async index() {
    const inquiries = await this.repository.all();
    return { status: true, message: "Inquiries retrieved successfully.", data: inquiries };
  }

  async store(input) {
    const inquiry = await this.repository.create({
      name: String(input.name).trim(),
      phone: String(input.phone).trim(),
      email: input.email ? String(input.email).trim() : null,
      serviceId: input.serviceId ? Number(input.serviceId) : null,
      message: input.message ? String(input.message).trim() : null,
    });
    return { status: true, message: "Thanks! We'll be in touch shortly.", data: inquiry };
  }

  async updateStatus(id, status) {
    const inquiry = await this.repository.updateStatus(Number(id), status);
    if (!inquiry) return { status: false, message: "Inquiry not found.", code: 404 };
    return { status: true, message: "Inquiry updated successfully.", data: inquiry };
  }

  async destroy(id) {
    const deleted = await this.repository.delete(Number(id));
    if (!deleted) return { status: false, message: "Inquiry not found.", code: 404 };
    return { status: true, message: "Inquiry deleted.", data: {} };
  }
}
