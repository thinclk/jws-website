import { BeforeAfterSlider } from "./BeforeAfterSlider";
import type { Job } from "@/shared/types";

interface GallerySectionProps {
  jobs: Job[];
}

export function GallerySection({ jobs }: GallerySectionProps) {
  if (jobs.length === 0) return null;

  return (
    <section id="gallery" className="bg-secondary/50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">See the difference</h2>
          <p className="mt-3 text-muted-foreground">
            Drag the slider on any photo to see real before &amp; after results from recent jobs.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <div key={job.id} className="space-y-3">
              <BeforeAfterSlider before={job.beforeImage} after={job.afterImage} alt={job.title} />
              <div>
                <p className="font-semibold">{job.title}</p>
                <p className="text-sm text-muted-foreground">
                  {[job.serviceTitle, job.location].filter(Boolean).join(" · ") || " "}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
