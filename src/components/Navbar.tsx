"use client";

import { useState } from "react";
import { BadgeCheck, Menu, MessageCircle } from "lucide-react";
import SidebarDrawer from "./SidebarDrawer";
import { site, telegramUrl } from "@/data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b-2 border-ink bg-cream/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="#overview" className="press flex items-center gap-3">
            <span className="relative inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site.avatar}
                alt={site.owner}
                className="h-11 w-11 rounded-full border-2 border-ink bg-sun object-cover"
              />
              <BadgeCheck
                className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-sun text-ink"
                strokeWidth={2.5}
              />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-bold uppercase tracking-tight">
                {site.brand}
              </span>
              <span className="block font-mono text-[11px] text-ink/60">
                verified developer
              </span>
            </span>
          </a>

          <div className="flex items-center gap-2">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press hidden items-center gap-2 rounded-2xl border-2 border-ink bg-sun px-4 py-2 font-display text-sm font-bold uppercase shadow-hard-sm hover:shadow-hard sm:flex"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
              Quick Chat
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Buka menu"
              className="press flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink bg-coral shadow-hard-sm hover:shadow-hard"
            >
              <Menu className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </div>
        </nav>
      </header>

      <SidebarDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
