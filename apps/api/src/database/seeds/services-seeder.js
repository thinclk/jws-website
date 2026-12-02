import { fileURLToPath } from "node:url";
import { closeDatabase, initializeDatabase } from "../../db.js";
import { ServicesRepository } from "../../modules/services/services.repository.js";

const defaultServices = [
  {
    id: 1,
    slug: "lawn-yard-cleaning",
    title: "Lawn & Yard Cleaning",
    description: "Mowing, edging, leaf and debris removal to keep your front and back yard tidy year-round.",
    icon: "Trees",
    sortOrder: 1,
    isActive: 1,
  },
  {
    id: 2,
    slug: "roof-cleaning",
    title: "Roof Cleaning",
    description: "Safe soft-wash treatment that removes moss, algae, and grime without damaging shingles.",
    icon: "Home",
    sortOrder: 2,
    isActive: 1,
  },
  {
    id: 3,
    slug: "pressure-washing",
    title: "Pressure Washing",
    description: "Driveways, patios, decks, and siding blasted clean with commercial-grade equipment.",
    icon: "Droplets",
    sortOrder: 3,
    isActive: 1,
  },
  {
    id: 4,
    slug: "window-cleaning",
    title: "Window Cleaning",
    description: "Streak-free interior and exterior window washing for a brighter, clearer view.",
    icon: "AppWindow",
    sortOrder: 4,
    isActive: 1,
  },
  {
    id: 5,
    slug: "gutter-cleaning",
    title: "Gutter Cleaning",
    description: "Clear leaves and debris to keep water flowing and protect your roof and foundation.",
    icon: "CloudRain",
    sortOrder: 5,
    isActive: 1,
  },
  {
    id: 6,
    slug: "driveway-exterior-cleaning",
    title: "Driveway & Exterior Cleaning",
    description: "Concrete, pavers, and exterior walls restored to a like-new finish.",
    icon: "Building2",
    sortOrder: 6,
    isActive: 1,
  },
];

export async function seedServices() {
  await initializeDatabase();
  const repository = new ServicesRepository();
  for (const service of defaultServices) {
    await repository.upsertSeed(service);
  }
  console.log(`Seeded ${defaultServices.length} services.`);
}

export default seedServices;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  seedServices()
    .catch((error) => {
      console.error(error);
      process.exit(1);
    })
    .finally(async () => {
      await closeDatabase();
    });
}
