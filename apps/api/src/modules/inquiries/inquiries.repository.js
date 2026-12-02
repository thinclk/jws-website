import { BaseRepository } from "../BaseRepository.js";

function mapInquiry(row) {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email,
    serviceId: row.service_id,
    serviceTitle: row.service_title ?? null,
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
  };
}

const inquirySelect = `
  SELECT i.*, s.title AS service_title
  FROM inquiries i
  LEFT JOIN services s ON s.id = i.service_id
`;

export class InquiriesRepository extends BaseRepository {
  constructor() {
    super("inquiries");
  }

  async all() {
    const connection = await this.getConnection();
    const [rows] = await connection.execute(`${inquirySelect} ORDER BY i.created_at DESC`);
    return rows.map(mapInquiry);
  }

  async find(id) {
    const connection = await this.getConnection();
    const [rows] = await connection.execute(`${inquirySelect} WHERE i.id = :id LIMIT 1`, { id });
    return rows[0] ? mapInquiry(rows[0]) : null;
  }

  async countByStatus(status) {
    const connection = await this.getConnection();
    const [rows] = await connection.execute("SELECT COUNT(*) AS total FROM inquiries WHERE status = :status", { status });
    return Number(rows[0]?.total ?? 0);
  }

  async create(inquiry) {
    const connection = await this.getConnection();
    const [result] = await connection.execute(
      `INSERT INTO inquiries (name, phone, email, service_id, message)
       VALUES (:name, :phone, :email, :serviceId, :message)`,
      inquiry,
    );
    return this.find(result.insertId);
  }

  async updateStatus(id, status) {
    const connection = await this.getConnection();
    const [result] = await connection.execute("UPDATE inquiries SET status = :status WHERE id = :id", { id, status });
    if (result.affectedRows === 0) return null;
    return this.find(id);
  }

  async delete(id) {
    const connection = await this.getConnection();
    const [result] = await connection.execute("DELETE FROM inquiries WHERE id = :id", { id });
    return result.affectedRows > 0;
  }
}
