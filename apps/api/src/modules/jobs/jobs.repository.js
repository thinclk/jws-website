import { BaseRepository } from "../BaseRepository.js";

function mapJob(row) {
  return {
    id: row.id,
    title: row.title,
    serviceId: row.service_id,
    serviceTitle: row.service_title ?? null,
    location: row.location,
    description: row.description,
    beforeImage: row.before_image,
    afterImage: row.after_image,
    isFeatured: Boolean(row.is_featured),
    sortOrder: row.sort_order,
    createdAt: row.created_at,
  };
}

const jobSelect = `
  SELECT j.*, s.title AS service_title
  FROM jobs j
  LEFT JOIN services s ON s.id = j.service_id
`;

export class JobsRepository extends BaseRepository {
  constructor() {
    super("jobs");
  }

  async all({ featuredOnly = false } = {}) {
    const connection = await this.getConnection();
    const query = featuredOnly
      ? `${jobSelect} WHERE j.is_featured = 1 ORDER BY j.sort_order ASC, j.created_at DESC`
      : `${jobSelect} ORDER BY j.sort_order ASC, j.created_at DESC`;
    const [rows] = await connection.execute(query);
    return rows.map(mapJob);
  }

  async find(id) {
    const connection = await this.getConnection();
    const [rows] = await connection.execute(`${jobSelect} WHERE j.id = :id LIMIT 1`, { id });
    return rows[0] ? mapJob(rows[0]) : null;
  }

  async create(job) {
    const connection = await this.getConnection();
    const [result] = await connection.execute(
      `INSERT INTO jobs (title, service_id, location, description, before_image, after_image, is_featured, sort_order)
       VALUES (:title, :serviceId, :location, :description, :beforeImage, :afterImage, :isFeatured, :sortOrder)`,
      job,
    );
    return this.find(result.insertId);
  }

  async update(id, updates) {
    const existing = await this.find(id);
    if (!existing) return null;
    const next = {
      title: updates.title ?? existing.title,
      serviceId: updates.serviceId !== undefined ? updates.serviceId : existing.serviceId,
      location: updates.location !== undefined ? updates.location : existing.location,
      description: updates.description !== undefined ? updates.description : existing.description,
      beforeImage: updates.beforeImage ?? existing.beforeImage,
      afterImage: updates.afterImage ?? existing.afterImage,
      isFeatured: updates.isFeatured !== undefined ? updates.isFeatured : existing.isFeatured,
      sortOrder: updates.sortOrder ?? existing.sortOrder,
    };
    const connection = await this.getConnection();
    await connection.execute(
      `UPDATE jobs SET
        title = :title, service_id = :serviceId, location = :location, description = :description,
        before_image = :beforeImage, after_image = :afterImage, is_featured = :isFeatured, sort_order = :sortOrder
       WHERE id = :id`,
      { id, ...next },
    );
    return this.find(id);
  }

  async delete(id) {
    const connection = await this.getConnection();
    const [result] = await connection.execute("DELETE FROM jobs WHERE id = :id", { id });
    return result.affectedRows > 0;
  }

  async upsertSeed(job) {
    const connection = await this.getConnection();
    await connection.execute(
      `INSERT INTO jobs (id, title, service_id, location, description, before_image, after_image, is_featured, sort_order)
       VALUES (:id, :title, :serviceId, :location, :description, :beforeImage, :afterImage, :isFeatured, :sortOrder)
       ON DUPLICATE KEY UPDATE
         title = VALUES(title), service_id = VALUES(service_id), location = VALUES(location),
         description = VALUES(description), before_image = VALUES(before_image), after_image = VALUES(after_image),
         is_featured = VALUES(is_featured), sort_order = VALUES(sort_order)`,
      job,
    );
    return this.find(job.id);
  }
}
