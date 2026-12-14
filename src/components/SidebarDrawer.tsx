"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  LayoutDashboard,
  Package,
  Star,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import MusicWidget from "./MusicWidget";
import { site } from "@/data/portfolio";

const navItems: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Ringkasan", icon: LayoutDashboard },
  { id: "showcase", label: "Showcase Proyek", icon: Package },
  { id: "about", label: "About Me & Tech Stack", icon: User },
  { id: "stats", label: "Riwayat & Statistik", icon: BarChart3 },
  { id: "testimonials", label: "Testimoni", icon: Star },
];

interface SidebarDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function SidebarDrawer({ open, onClose }: SidebarDrawerProps) {
  const [active, setActive] = useState("overview");

  // Scroll-spy: tandai menu aktif berdasarkan posisi scroll
  useEffect(() => {
    if (!open) return;
    const onScroll = () => {
      const pos = window.scrollY + 180;
      let current = "overview";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= pos) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  const go = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop blur */}
          <motion.div
            key="drawer-backdrop"
            className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Slide-over panel dari kanan */}
          <motion.aside
            key="drawer-panel"
            className="fixed right-0 top-0 z-50 flex h-full w-[88%] max-w-sm flex-col gap-4 overflow-y-auto border-l-2 border-ink bg-cream p-4"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            {/* Header kartu coral */}
            <div className="relative rounded-2xl border-2 border-ink bg-coral p-4 shadow-hard">
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup menu"
                className="press absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-cream shadow-hard-sm"
              >
                <X className="h-4 w-4" strokeWidth={2.5} />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site.avatar}
                alt={site.owner}
                className="h-16 w-16 rounded-full border-2 border-ink bg-sun object-cover"
              />
              <h2 className="mt-3 font-display text-xl font-bold uppercase tracking-tight">
                {site.owner}
              </h2>
              <p className="mt-1 text-sm font-semibold text-ink/80">
                {site.role}
              </p>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-3 py-1 font-mono text-[11px] font-bold">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {site.status}
              </span>
            </div>

            {/* Menu navigasi */}
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className={`press flex items-center gap-3 rounded-2xl border-2 border-ink px-4 py-3 text-left font-display text-sm font-bold uppercase tracking-tight ${
                      isActive
                        ? "bg-sun shadow-hard"
                        : "bg-white hover:shadow-hard-sm"
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" strokeWidth={2.5} />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Mini music player */}
            <MusicWidget />

            <p className="pb-2 text-center font-mono text-[10px] text-ink/50">
              © {new Date().getFullYear()} {site.brand} — all rights reserved
            </p>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
