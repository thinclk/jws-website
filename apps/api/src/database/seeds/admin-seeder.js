import { fileURLToPath } from "node:url";
import { hashPassword } from "../../auth.js";
import { closeDatabase, initializeDatabase } from "../../db.js";
import { AuthRepository } from "../../modules/auth/auth.repository.js";

const seedAdmin = {
  id: 1,
  username: "admin",
  name: "JWS Admin",
  email: "admin@jwscleaning.com",
  status: "Active",
  passwordHash: hashPassword("Welcome1"),
};

export async function seedAdminUser() {
  await initializeDatabase();
  const repository = new AuthRepository();
  const admin = await repository.upsertSeedAdmin(seedAdmin);
  console.log("Seeded admin login:");
  console.log(JSON.stringify({ username: seedAdmin.username, password: "Welcome1", ...repository.sanitize(admin) }, null, 2));
}

export default seedAdminUser;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  seedAdminUser()
    .catch((error) => {
      console.error(error);
      process.exit(1);
    })
    .finally(async () => {
      await closeDatabase();
    });
}
