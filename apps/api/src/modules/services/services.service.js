import { ServicesRepository } from "./services.repository.js";
import { saveBase64Image } from "../../shared/utils/imageStorage.js";

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export class ServiceManager {
  constructor(repository = new ServicesRepository()) {
    this.repository = repository;
  }

  async index({ activeOnly = false } = {}) {
    const services = await this.repository.all({ activeOnly });
    return { status: true, message: "Services retrieved successfully.", data: services };
  }

  async show(id) {
    const service = await this.repository.find(Number(id));
    if (!service) return { status: false, message: "Service not found.", code: 404 };
    return { status: true, message: "Service retrieved successfully.", data: service };
  }

  async store(input) {
    const title = String(input.title).trim();
    let slug = slugify(input.slug || title);
    if (await this.repository.slugExists(slug)) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    let image = null;
    if (input.imageData) {
      const result = await saveBase64Image(input.imageData, "services", slug);
      if (result.error) {
        return { status: false, message: "Service could not be created.", errors: [result.error], code: 400 };
      }
      image = result.location;
    }

    const service = await this.repository.create({
      slug,
      title,
      description: input.description ? String(input.description).trim() : null,
      icon: input.icon ? String(input.icon).trim() : "Sparkles",
      image,
      sortOrder: Number(input.sortOrder ?? 0),
      isActive: input.isActive !== undefined ? Boolean(input.isActive) : true,
    });
    return { status: true, message: "Service created successfully.", data: service };
  }

  async update(id, input) {
    const serviceId = Number(id);
    const existing = await this.repository.find(serviceId);
    if (!existing) return { status: false, message: "Service not found.", code: 404 };

    const updates = {};
    if (input.title !== undefined) updates.title = String(input.title).trim();
    if (input.slug !== undefined) {
      const slug = slugify(input.slug);
      if (await this.repository.slugExists(slug, serviceId)) {
        return { status: false, message: "Service could not be updated.", errors: ["Slug already exists."], code: 400 };
      }
      updates.slug = slug;
    }
    if (input.description !== undefined) updates.description = input.description ? String(input.description).trim() : null;
    if (input.icon !== undefined) updates.icon = String(input.icon).trim();
    if (input.sortOrder !== undefined) updates.sortOrder = Number(input.sortOrder);
    if (input.isActive !== undefined) updates.isActive = Boolean(input.isActive);

    if (input.imageData) {
      const result = await saveBase64Image(input.imageData, "services", updates.slug || existing.slug);
      if (result.error) {
        return { status: false, message: "Service could not be updated.", errors: [result.error], code: 400 };
      }
      updates.image = result.location;
    }

    const service = await this.repository.update(serviceId, updates);
    return { status: true, message: "Service updated successfully.", data: service };
  }

  async destroy(id) {
    const deleted = await this.repository.delete(Number(id));
    if (!deleted) return { status: false, message: "Service not found.", code: 404 };
    return { status: true, message: "Service deleted.", data: {} };
  }
}
