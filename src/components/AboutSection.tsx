import { MapPin, Sparkles } from "lucide-react";
import { site, techStack } from "@/data/portfolio";

const reasons = [
  "Kode bersih, terstruktur, dan gampang di-maintain.",
  "Komunikasi cepat via Telegram — update progres harian.",
  "Garansi bug fix 30 hari setelah serah terima.",
  "Deploy otomatis ke Vercel / VPS sesuai kebutuhan.",
];

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16">
      <p className="font-mono text-xs font-bold uppercase text-ink/60">
        {"// about me"}
      </p>
      <h2 className="mt-1 font-display text-3xl font-bold uppercase italic tracking-tight sm:text-4xl">
        About Me & Tech Stack
      </h2>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Bio */}
        <div className="rounded-2xl border-2 border-ink bg-white p-6 shadow-hard">
          <h3 className="font-display text-xl font-bold uppercase tracking-tight">
            Kenapa harus saya?
          </h3>
          <p className="mt-3 text-sm font-medium leading-relaxed text-ink/70">
            Halo! Saya {site.owner}, developer dari {site.location}. Sudah 5
            tahun lebih saya membantu UMKM, kreator, dan startup membangun
            otomasi serta produk digital — mulai dari bot Telegram sederhana
            sampai platform web dengan ribuan pengguna aktif. Prinsip saya
            sederhana: hasil kerja harus bisa dipertanggungjawabkan, deadline
            itu janji, dan komunikasi jangan sampai bikin klien nebak-nebak.
          </p>

          <ul className="mt-4 space-y-2">
            {reasons.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm font-medium"
              >
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-coral"
                  strokeWidth={2.5}
                />
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-cream px-3 py-1.5 font-mono text-xs font-semibold">
            <MapPin className="h-3.5 w-3.5" strokeWidth={2.5} />
            {site.location}
          </p>
        </div>

        {/* Tech stack */}
        <div className="grid grid-cols-2 gap-3">
          {techStack.map(({ name, icon: Icon, color }) => (
            <div
              key={name}
              className="press flex items-center gap-3 rounded-2xl border-2 border-ink bg-white p-3 shadow-hard-sm hover:shadow-hard"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink ${color}`}
              >
                <Icon className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="font-display text-sm font-bold uppercase tracking-tight">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
