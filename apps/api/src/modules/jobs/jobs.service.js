import { JobsRepository } from "./jobs.repository.js";
import { saveBase64Image } from "../../shared/utils/imageStorage.js";

export class JobManager {
  constructor(repository = new JobsRepository()) {
    this.repository = repository;
  }

  async index({ featuredOnly = false } = {}) {
    const jobs = await this.repository.all({ featuredOnly });
    return { status: true, message: "Jobs retrieved successfully.", data: jobs };
  }

  async show(id) {
    const job = await this.repository.find(Number(id));
    if (!job) return { status: false, message: "Job not found.", code: 404 };
    return { status: true, message: "Job retrieved successfully.", data: job };
  }

  async store(input) {
    let beforeImage = input.beforeImage || null;
    if (input.beforeImageData) {
      const result = await saveBase64Image(input.beforeImageData, "jobs", "before");
      if (result.error) return { status: false, message: "Job could not be created.", errors: [result.error], code: 400 };
      beforeImage = result.location;
    }

    let afterImage = input.afterImage || null;
    if (input.afterImageData) {
      const result = await saveBase64Image(input.afterImageData, "jobs", "after");
      if (result.error) return { status: false, message: "Job could not be created.", errors: [result.error], code: 400 };
      afterImage = result.location;
    }

    if (!beforeImage || !afterImage) {
      return { status: false, message: "Job could not be created.", errors: ["Before and after photos are required."], code: 400 };
    }

    const job = await this.repository.create({
      title: String(input.title).trim(),
      serviceId: input.serviceId ? Number(input.serviceId) : null,
      location: input.location ? String(input.location).trim() : null,
      description: input.description ? String(input.description).trim() : null,
      beforeImage,
      afterImage,
      isFeatured: input.isFeatured !== undefined ? Boolean(input.isFeatured) : false,
      sortOrder: Number(input.sortOrder ?? 0),
    });
    return { status: true, message: "Job created successfully.", data: job };
  }

  async update(id, input) {
    const jobId = Number(id);
    const existing = await this.repository.find(jobId);
    if (!existing) return { status: false, message: "Job not found.", code: 404 };

    const updates = {};
    if (input.title !== undefined) updates.title = String(input.title).trim();
    if (input.serviceId !== undefined) updates.serviceId = input.serviceId ? Number(input.serviceId) : null;
    if (input.location !== undefined) updates.location = input.location ? String(input.location).trim() : null;
    if (input.description !== undefined) updates.description = input.description ? String(input.description).trim() : null;
    if (input.isFeatured !== undefined) updates.isFeatured = Boolean(input.isFeatured);
    if (input.sortOrder !== undefined) updates.sortOrder = Number(input.sortOrder);

    if (input.beforeImageData) {
      const result = await saveBase64Image(input.beforeImageData, "jobs", "before");
      if (result.error) return { status: false, message: "Job could not be updated.", errors: [result.error], code: 400 };
      updates.beforeImage = result.location;
    }
    if (input.afterImageData) {
      const result = await saveBase64Image(input.afterImageData, "jobs", "after");
      if (result.error) return { status: false, message: "Job could not be updated.", errors: [result.error], code: 400 };
      updates.afterImage = result.location;
    }

    const job = await this.repository.update(jobId, updates);
    return { status: true, message: "Job updated successfully.", data: job };
  }

  async destroy(id) {
    const deleted = await this.repository.delete(Number(id));
    if (!deleted) return { status: false, message: "Job not found.", code: 404 };
    return { status: true, message: "Job deleted.", data: {} };
  }
}
