import { fileURLToPath } from "node:url";
import { closeDatabase, initializeDatabase } from "../../db.js";
import { SettingsRepository } from "../../modules/settings/settings.repository.js";

const defaultSettings = [
  { name: "company-name", value: "JWS Cleaning Services" },
  { name: "company-phone", value: "(555) 013-4820" },
  { name: "company-email", value: "hello@jwscleaning.com" },
  { name: "company-address", value: "128 Maple Grove Ave, Riverside, CA" },
  { name: "company-logo", value: "/logo.png" },
  { name: "hero-headline", value: "Cleaning that shows, results that last." },
  { name: "hero-subheadline", value: "From front lawns to rooftops, JWS Cleaning Services brings your property back to life — book a free quote today." },
  { name: "business-hours", value: "Mon - Sat: 8:00 AM - 6:00 PM" },
];

export async function seedSettings() {
  await initializeDatabase();
  const repository = new SettingsRepository();
  for (const setting of defaultSettings) {
    await repository.upsertSeed(setting);
  }
  console.log(`Seeded ${defaultSettings.length} settings.`);
}

export default seedSettings;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  seedSettings()
    .catch((error) => {
      console.error(error);
      process.exit(1);
    })
    .finally(async () => {
      await closeDatabase();
    });
}
