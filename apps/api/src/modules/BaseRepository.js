import { getPool } from "../db.js";

export class BaseRepository {
  constructor(tableName) {
    this.tableName = tableName;
  }

  getConnection() {
    return getPool();
  }
}
