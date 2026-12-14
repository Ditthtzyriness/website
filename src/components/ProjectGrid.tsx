"use client";

import { useMemo, useState } from "react";
import { Eye, ShoppingCart } from "lucide-react";
import {
  categories,
  projects,
  type Category,
  type ModalMode,
  type Project,
} from "@/data/portfolio";
import ContactModal from "./ContactModal";

export interface ModalSelection {
  project: Project;
  mode: ModalMode;
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (selection: ModalSelection) => void;
}) {
  return (
    <article className="press flex flex-col overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-hard hover:shadow-hard-lg">
      <div className="relative border-b-2 border-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="h-40 w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-cream px-3 py-1 font-mono text-[10px] font-bold uppercase">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-bold uppercase tracking-tight">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-ink/70">
          {project.tagline}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-lg border-2 border-ink bg-cream px-2 py-0.5 font-mono text-[10px] font-semibold"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-ink/20 pt-3">
          <p className="font-mono text-sm font-bold">{project.price}</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onSelect({ project, mode: "detail" })}
              aria-label={`Detail ${project.title}`}
              className="press flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-mint shadow-hard-sm hover:shadow-hard"
            >
              <Eye className="h-4 w-4" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={() => onSelect({ project, mode: "order" })}
              className="press flex h-9 items-center gap-1.5 rounded-xl border-2 border-ink bg-sun px-3 font-display text-xs font-bold uppercase shadow-hard-sm hover:shadow-hard"
            >
              <ShoppingCart className="h-4 w-4" strokeWidth={2.5} />
              Order
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectGrid() {
  const [filter, setFilter] = useState<Category>("Semua");
  const [selection, setSelection] = useState<ModalSelection | null>(null);

  const filtered = useMemo(
    () =>
      filter === "Semua"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter],
  );

  return (
    <section id="showcase" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-bold uppercase text-ink/60">
            {"// showcase"}
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold uppercase italic tracking-tight sm:text-4xl">
            Proyek & Layanan
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              className={`press rounded-2xl border-2 border-ink px-4 py-2 font-display text-xs font-bold uppercase ${
                filter === c
                  ? "bg-sun shadow-hard"
                  : "bg-white hover:shadow-hard-sm"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={setSelection}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-8 rounded-2xl border-2 border-dashed border-ink/40 p-8 text-center font-mono text-sm text-ink/60">
          Belum ada proyek di kategori ini.
        </p>
      )}

      <ContactModal
        open={selection !== null}
        selection={selection}
        onClose={() => setSelection(null)}
      />
    </section>
  );
}
