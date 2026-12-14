"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Github,
  Send,
} from "lucide-react";
import { githubUrl, heroStats, site, telegramUrl } from "@/data/portfolio";

export default function HeroSection() {
  // Jam real-time — dirender setelah mount agar aman dari hydration mismatch
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateLabel = now
    ? now.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Memuat...";

  const timeLabel = now
    ? now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "--:--:--";

  return (
    <section id="overview" className="mx-auto max-w-6xl px-4 pb-16 pt-10">
      <div className="grid items-start gap-6 lg:grid-cols-5">
        {/* Kiri: headline + CTA */}
        <div className="lg:col-span-3">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-mint px-4 py-1.5 font-mono text-xs font-bold shadow-hard-sm">
            <span className="h-2 w-2 rounded-full bg-ink" />
            {site.status}
          </span>

          <h1 className="mt-5 font-display text-4xl font-bold uppercase italic leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Bangun produk digital yang{" "}
            <span className="inline-block -rotate-1 rounded-2xl bg-sun px-3 shadow-hard-sm">
              berkarakter
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base font-medium text-ink/70 sm:text-lg">
            Saya membantu UMKM dan kreator mengubah ide menjadi Telegram bot,
            web app, dan REST API yang cepat, rapi, dan siap produksi — dari
            desain sampai deploy.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#showcase"
              className="press inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-sun px-6 py-3 font-display text-sm font-bold uppercase shadow-hard hover:shadow-hard-lg"
            >
              Lihat Showcase
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </a>
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-coral px-6 py-3 font-display text-sm font-bold uppercase shadow-hard hover:shadow-hard-lg"
            >
              <Send className="h-4 w-4" strokeWidth={2.5} />
              Chat Telegram
            </a>
          </div>
        </div>

        {/* Kanan: banner + live stats card */}
        <div className="flex flex-col gap-5 lg:col-span-2">
          {/* Banner bergaya cyberpunk dengan efek shine */}
          <div className="shine relative overflow-hidden rounded-2xl border-2 border-ink shadow-hard-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80"
              alt="Banner bergaya cyberpunk"
              className="h-56 w-full object-cover sm:h-64"
            />
            <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-ink px-3 py-1 font-mono text-[10px] font-bold uppercase text-cream">
              est. 2022 · {site.location}
            </span>
          </div>

          {/* Kartu statistik gaya dashboard */}
          <div className="rounded-2xl border-2 border-ink bg-white p-4 shadow-hard">
            <div className="flex items-center justify-between">
              <p className="font-display text-xs font-bold uppercase tracking-wide text-ink/60">
                Live Stats
              </p>
              <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-ink/60">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                real-time
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              {heroStats.map(({ label, value, color, icon: Icon }) => (
                <div
                  key={label}
                  className={`press rounded-xl border-2 border-ink p-3 ${color}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.5} />
                  <p className="mt-1 font-mono text-2xl font-bold">{value}</p>
                  <p className="text-[11px] font-bold text-ink/70">{label}</p>
                </div>
              ))}

              <div className="col-span-2 rounded-xl border-2 border-ink bg-mint p-3">
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" strokeWidth={2.5} />
                  <p className="text-[11px] font-bold text-ink/70">
                    Tanggal Real-Time
                  </p>
                </div>
                <p className="mt-1 font-mono text-sm font-bold">{dateLabel}</p>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-sm font-bold text-ink/70">
                  <Clock3 className="h-3.5 w-3.5" strokeWidth={2.5} />
                  {timeLabel} WIB
                </p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press flex items-center justify-center gap-2 rounded-xl border-2 border-ink bg-cream px-3 py-2 font-display text-xs font-bold uppercase shadow-hard-sm hover:shadow-hard"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={2.5} />
                Telegram
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press flex items-center justify-center gap-2 rounded-xl border-2 border-ink bg-cream px-3 py-2 font-display text-xs font-bold uppercase shadow-hard-sm hover:shadow-hard"
              >
                <Github className="h-3.5 w-3.5" strokeWidth={2.5} />
                GitHub
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
