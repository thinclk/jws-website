import { BaseRepository } from "../BaseRepository.js";

function sanitizeAdmin(admin) {
  if (!admin) return admin;
  const { passwordHash, ...safeAdmin } = admin;
  return safeAdmin;
}

function mapAdmin(row) {
  return {
    id: row.id,
    username: row.username,
    name: row.name,
    email: row.email,
    status: row.status,
    lastLogin: row.last_login,
    passwordHash: row.password_hash,
  };
}

export class AuthRepository extends BaseRepository {
  constructor() {
    super("admin_users");
  }

  async findByUsernameOrEmail(usernameOrEmail) {
    const connection = await this.getConnection();
    const [rows] = await connection.execute(
      `SELECT * FROM admin_users
        WHERE LOWER(username) = LOWER(:usernameOrEmail)
          OR LOWER(email) = LOWER(:usernameOrEmail)
        LIMIT 1`,
      { usernameOrEmail },
    );
    return rows[0] ? mapAdmin(rows[0]) : null;
  }

  async findById(id) {
    const connection = await this.getConnection();
    const [rows] = await connection.execute("SELECT * FROM admin_users WHERE id = :id LIMIT 1", { id });
    return rows[0] ? mapAdmin(rows[0]) : null;
  }

  async updateLastLogin(id) {
    const connection = await this.getConnection();
    await connection.execute("UPDATE admin_users SET last_login = NOW() WHERE id = :id", { id });
    return this.findById(id);
  }

  async upsertSession(adminId, token) {
    const connection = await this.getConnection();
    await connection.execute(
      `INSERT INTO admin_sessions (admin_id, token)
       VALUES (:adminId, :token)
       ON DUPLICATE KEY UPDATE token = VALUES(token), updated_at = NOW()`,
      { adminId, token },
    );
  }

  async deleteSession(adminId) {
    const connection = await this.getConnection();
    await connection.execute("DELETE FROM admin_sessions WHERE admin_id = :adminId", { adminId });
  }

  async validateSession(adminId, token) {
    const connection = await this.getConnection();
    const [rows] = await connection.execute(
      "SELECT admin_id FROM admin_sessions WHERE admin_id = :adminId AND token = :token LIMIT 1",
      { adminId, token },
    );
    return rows.length > 0;
  }

  sanitize(admin) {
    return sanitizeAdmin(admin);
  }

  async upsertSeedAdmin(admin) {
    const connection = await this.getConnection();
    await connection.execute(
      `INSERT INTO admin_users (id, username, name, email, status, password_hash)
       VALUES (:id, :username, :name, :email, :status, :passwordHash)
       ON DUPLICATE KEY UPDATE
         username = VALUES(username),
         name = VALUES(name),
         email = VALUES(email),
         status = VALUES(status),
         password_hash = VALUES(password_hash)`,
      admin,
    );
    return this.findById(admin.id);
  }
}

export async function validateAdminSession(adminId, token) {
  return new AuthRepository().validateSession(adminId, token);
}
