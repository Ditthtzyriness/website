import { Github, Mail, Send } from "lucide-react";
import { githubUrl, site, telegramUrl, waUrl } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-sun">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase italic tracking-tight sm:text-3xl">
              Punya ide proyek?
            </h2>
            <p className="mt-1 text-sm font-semibold text-ink/70">
              Ceritakan sekarang — konsultasi gratis tanpa komitmen.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-ink px-4 py-2.5 font-display text-xs font-bold uppercase text-cream shadow-hard-sm"
            >
              <Send className="h-3.5 w-3.5" strokeWidth={2.5} />
              Telegram
            </a>
            <a
              href={waUrl("Halo! Saya mau konsultasi proyek.")}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-white px-4 py-2.5 font-display text-xs font-bold uppercase shadow-hard-sm"
            >
              WhatsApp
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-white px-4 py-2.5 font-display text-xs font-bold uppercase shadow-hard-sm"
            >
              <Github className="h-3.5 w-3.5" strokeWidth={2.5} />
              GitHub
            </a>
            <a
              href={`mailto:${site.email}`}
              className="press inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-white px-4 py-2.5 font-display text-xs font-bold uppercase shadow-hard-sm"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={2.5} />
              Email
            </a>
          </div>
        </div>

        <p className="mt-8 border-t-2 border-dashed border-ink/30 pt-4 text-center font-mono text-[11px] text-ink/60">
          © {new Date().getFullYear()} {site.brand} — Dibuat dengan Next.js,
          Tailwind CSS & Framer Motion.
        </p>
      </div>
    </footer>
  );
}
