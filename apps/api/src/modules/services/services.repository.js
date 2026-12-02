import { BaseRepository } from "../BaseRepository.js";

function mapService(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    icon: row.icon,
    image: row.image,
    sortOrder: row.sort_order,
    isActive: Boolean(row.is_active),
    createdAt: row.created_at,
  };
}

export class ServicesRepository extends BaseRepository {
  constructor() {
    super("services");
  }

  async all({ activeOnly = false } = {}) {
    const connection = await this.getConnection();
    const query = activeOnly
      ? "SELECT * FROM services WHERE is_active = 1 ORDER BY sort_order ASC, title ASC"
      : "SELECT * FROM services ORDER BY sort_order ASC, title ASC";
    const [rows] = await connection.execute(query);
    return rows.map(mapService);
  }

  async find(id) {
    const connection = await this.getConnection();
    const [rows] = await connection.execute("SELECT * FROM services WHERE id = :id LIMIT 1", { id });
    return rows[0] ? mapService(rows[0]) : null;
  }

  async findBySlug(slug) {
    const connection = await this.getConnection();
    const [rows] = await connection.execute("SELECT * FROM services WHERE slug = :slug LIMIT 1", { slug });
    return rows[0] ? mapService(rows[0]) : null;
  }

  async slugExists(slug, excludedId = null) {
    const connection = await this.getConnection();
    const [rows] = await connection.execute(
      "SELECT id FROM services WHERE slug = :slug AND (:excludedId IS NULL OR id <> :excludedId) LIMIT 1",
      { slug, excludedId },
    );
    return rows.length > 0;
  }

  async create(service) {
    const connection = await this.getConnection();
    const [result] = await connection.execute(
      `INSERT INTO services (slug, title, description, icon, image, sort_order, is_active)
       VALUES (:slug, :title, :description, :icon, :image, :sortOrder, :isActive)`,
      service,
    );
    return this.find(result.insertId);
  }

  async update(id, updates) {
    const existing = await this.find(id);
    if (!existing) return null;
    const next = {
      slug: updates.slug ?? existing.slug,
      title: updates.title ?? existing.title,
      description: updates.description !== undefined ? updates.description : existing.description,
      icon: updates.icon ?? existing.icon,
      image: updates.image !== undefined ? updates.image : existing.image,
      sortOrder: updates.sortOrder ?? existing.sortOrder,
      isActive: updates.isActive !== undefined ? updates.isActive : existing.isActive,
    };
    const connection = await this.getConnection();
    await connection.execute(
      `UPDATE services SET
        slug = :slug, title = :title, description = :description, icon = :icon,
        image = :image, sort_order = :sortOrder, is_active = :isActive
       WHERE id = :id`,
      { id, ...next },
    );
    return this.find(id);
  }

  async delete(id) {
    const connection = await this.getConnection();
    const [result] = await connection.execute("DELETE FROM services WHERE id = :id", { id });
    return result.affectedRows > 0;
  }

  async upsertSeed(service) {
    const connection = await this.getConnection();
    await connection.execute(
      `INSERT INTO services (id, slug, title, description, icon, sort_order, is_active)
       VALUES (:id, :slug, :title, :description, :icon, :sortOrder, :isActive)
       ON DUPLICATE KEY UPDATE
         title = VALUES(title), description = VALUES(description),
         icon = VALUES(icon), sort_order = VALUES(sort_order), is_active = VALUES(is_active)`,
      service,
    );
    return this.find(service.id);
  }
}
