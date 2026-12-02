import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Melissa R.",
    location: "Riverside, CA",
    quote:
      "JWS showed up on time and transformed our front lawn in a single afternoon. It looks better than when we first moved in!",
  },
  {
    name: "David T.",
    location: "Corona, CA",
    quote:
      "The roof cleaning was incredible — years of moss gone, and they were careful with the landscaping the whole time.",
  },
  {
    name: "Angela M.",
    location: "Moreno Valley, CA",
    quote:
      "Professional, friendly, and the driveway looks brand new. Booking was easy and the quote was fair. Highly recommend.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What our customers say</h2>
        <p className="mt-3 text-muted-foreground">Real feedback from homeowners we've helped around the area.</p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <figure key={testimonial.name} className="rounded-2xl border bg-card p-6">
            <div className="flex gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-4 text-sm text-foreground/90">“{testimonial.quote}”</blockquote>
            <figcaption className="mt-4 text-sm font-medium">
              {testimonial.name}
              <span className="block font-normal text-muted-foreground">{testimonial.location}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
