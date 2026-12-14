import { Quote, Star } from "lucide-react";
import { testimonials } from "@/data/portfolio";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-4 py-16">
      <p className="font-mono text-xs font-bold uppercase text-ink/60">
        {"// testimoni"}
      </p>
      <h2 className="mt-1 font-display text-3xl font-bold uppercase italic tracking-tight sm:text-4xl">
        Kata Mereka
      </h2>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((item) => (
          <figure
            key={item.name}
            className="press flex flex-col rounded-2xl border-2 border-ink bg-white p-5 shadow-hard hover:shadow-hard-lg"
          >
            <Quote className="h-6 w-6 text-coral" strokeWidth={2.5} />
            <blockquote className="mt-3 flex-1 text-sm font-medium leading-relaxed text-ink/80">
              {item.quote}
            </blockquote>
            <div className="mt-3 flex gap-0.5">
              {Array.from({ length: item.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-sun text-ink"
                  strokeWidth={2}
                />
              ))}
            </div>
            <figcaption className="mt-3 border-t-2 border-dashed border-ink/20 pt-3">
              <p className="font-display text-sm font-bold uppercase tracking-tight">
                {item.name}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-ink/60">
                {item.role}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
