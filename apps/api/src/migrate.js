import { closeDatabase, createDatabaseIfMissing, initializeDatabase } from "./db.js";

async function migrate() {
  await createDatabaseIfMissing();
  await initializeDatabase();
  console.log("Database migration complete.");
}

migrate()
  .catch((error) => {
    console.error("Migration failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await closeDatabase();
  });
