import { fileURLToPath } from "node:url";
import { closeDatabase, initializeDatabase } from "../../db.js";
import { JobsRepository } from "../../modules/jobs/jobs.repository.js";

function placeholder(seed) {
  return `https://picsum.photos/seed/${seed}/900/650`;
}

const defaultJobs = [
  {
    id: 1,
    title: "Overgrown Front Lawn Restoration",
    serviceId: 1,
    location: "Riverside, CA",
    description: "Weekly mowing and edging brought this front yard back to a crisp, healthy green.",
    beforeImage: placeholder("jws-lawn-before"),
    afterImage: placeholder("jws-lawn-after"),
    isFeatured: 1,
    sortOrder: 1,
  },
  {
    id: 2,
    title: "Moss-Covered Roof Soft Wash",
    serviceId: 2,
    location: "Corona, CA",
    description: "Removed years of moss and algae buildup with a safe, low-pressure soft wash.",
    beforeImage: placeholder("jws-roof-before"),
    afterImage: placeholder("jws-roof-after"),
    isFeatured: 1,
    sortOrder: 2,
  },
  {
    id: 3,
    title: "Oil-Stained Driveway Pressure Wash",
    serviceId: 3,
    location: "Corona, CA",
    description: "Deep-cleaned a concrete driveway, lifting years of oil stains and grime.",
    beforeImage: placeholder("jws-drive-before"),
    afterImage: placeholder("jws-drive-after"),
    isFeatured: 1,
    sortOrder: 3,
  },
  {
    id: 4,
    title: "Streak-Free Storefront Windows",
    serviceId: 4,
    location: "Riverside, CA",
    description: "Full interior and exterior window cleaning for a small retail storefront.",
    beforeImage: placeholder("jws-window-before"),
    afterImage: placeholder("jws-window-after"),
    isFeatured: 0,
    sortOrder: 4,
  },
  {
    id: 5,
    title: "Clogged Gutter Clear-Out",
    serviceId: 5,
    location: "Moreno Valley, CA",
    description: "Cleared leaves and debris ahead of the rainy season to prevent overflow.",
    beforeImage: placeholder("jws-gutter-before"),
    afterImage: placeholder("jws-gutter-after"),
    isFeatured: 0,
    sortOrder: 5,
  },
];

export async function seedJobs() {
  await initializeDatabase();
  const repository = new JobsRepository();
  for (const job of defaultJobs) {
    await repository.upsertSeed(job);
  }
  console.log(`Seeded ${defaultJobs.length} jobs.`);
}

export default seedJobs;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  seedJobs()
    .catch((error) => {
      console.error(error);
      process.exit(1);
    })
    .finally(async () => {
      await closeDatabase();
    });
}
