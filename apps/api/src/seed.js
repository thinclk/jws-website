import path from "node:path";
import { closeDatabase } from "./db.js";
import { getCliPath, resolveServerPath, serverDir, toFileUrl } from "./database/paths.js";

const defaultSeeders = [
  "admin-seeder.js",
  "settings-seeder.js",
  "services-seeder.js",
  "jobs-seeder.js",
];

async function seederFiles() {
  const selectedPath = getCliPath();
  if (selectedPath) {
    return [resolveServerPath(selectedPath)];
  }
  return defaultSeeders.map((file) => path.join(serverDir, "database", "seeds", file));
}

async function seed() {
  const files = await seederFiles();
  for (const file of files) {
    const seeder = await import(toFileUrl(file));
    const run = seeder.default || seeder.seed;
    if (typeof run !== "function") {
      throw new Error(`Seeder ${file} must export a default function or seed().`);
    }
    console.log(`Seeding ${path.basename(file)}`);
    await run();
  }
}

seed()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await closeDatabase();
  });
