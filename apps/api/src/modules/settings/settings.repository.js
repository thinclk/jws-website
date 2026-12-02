import { BaseRepository } from "../BaseRepository.js";

function mapSetting(row) {
  return { id: row.id, name: row.name, value: row.value };
}

export class SettingsRepository extends BaseRepository {
  constructor() {
    super("settings");
  }

  async all() {
    const connection = await this.getConnection();
    const [rows] = await connection.execute("SELECT id, name, `value` FROM settings ORDER BY name ASC");
    return rows.map(mapSetting);
  }

  async findByName(name) {
    const connection = await this.getConnection();
    const [rows] = await connection.execute("SELECT id, name, `value` FROM settings WHERE name = :name LIMIT 1", { name });
    return rows[0] ? mapSetting(rows[0]) : null;
  }

  async save(settings) {
    const connection = await this.getConnection();
    for (const setting of settings) {
      await connection.execute(
        `INSERT INTO settings (name, \`value\`)
         VALUES (:name, :value)
         ON DUPLICATE KEY UPDATE \`value\` = VALUES(\`value\`)`,
        setting,
      );
    }
    return this.all();
  }

  async upsertSeed(setting) {
    const connection = await this.getConnection();
    await connection.execute(
      `INSERT IGNORE INTO settings (name, \`value\`) VALUES (:name, :value)`,
      setting,
    );
    return this.findByName(setting.name);
  }
}
