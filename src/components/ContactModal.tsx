"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Github, Send, X } from "lucide-react";
import {
  projects,
  site,
  telegramUrl,
  waUrl,
  type ModalMode,
  type Project,
} from "@/data/portfolio";
import type { ModalSelection } from "./ProjectGrid";

const budgetOptions = ["< Rp 500rb", "Rp 500rb - 1jt", "Rp 1jt - 5jt", "> Rp 5jt"];

interface ContactModalProps {
  open: boolean;
  selection: ModalSelection | null;
  onClose: () => void;
}

export default function ContactModal({
  open,
  selection,
  onClose,
}: ContactModalProps) {
  const [name, setName] = useState("");
  const [pkg, setPkg] = useState(projects[0].title);
  const [budget, setBudget] = useState(budgetOptions[1]);
  const [message, setMessage] = useState("");

  const project: Project | null = selection?.project ?? null;
  const mode: ModalMode | null = selection?.mode ?? null;

  // Reset & isi form setiap modal dibuka
  useEffect(() => {
    if (open && selection) {
      setPkg(selection.project.title);
      setName("");
      setBudget(budgetOptions[1]);
      setMessage("");
    }
  }, [open, selection]);

  // Kunci scroll body & tutup dengan tombol Escape
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const composeOrderMessage = () =>
    `Halo ${site.owner}! Saya ${name || "-"} ingin order paket "${pkg}" dengan budget ${budget}.\n\nDetail kebutuhan:\n${
      message || "-"
    }\n\nDikirim dari website portfolio.`;

  const sendToWhatsApp = () => {
    window.open(waUrl(composeOrderMessage()), "_blank", "noopener");
  };

  const sendToTelegram = async () => {
    try {
      await navigator.clipboard.writeText(composeOrderMessage());
    } catch {
      // Clipboard bisa gagal di browser tertentu — tetap buka chat.
    }
    window.open(telegramUrl, "_blank", "noopener");
  };

  return (
    <AnimatePresence>
      {open && selection && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center">
          {/* Backdrop blur */}
          <motion.div
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border-2 border-ink bg-cream p-5 shadow-hard-lg"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal"
              className="press absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-white shadow-hard-sm"
            >
              <X className="h-4 w-4" strokeWidth={2.5} />
            </button>

            {mode === "detail" && project && (
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-44 w-full rounded-xl border-2 border-ink object-cover"
                />
                <p className="mt-4 font-mono text-[11px] font-bold uppercase text-ink/60">
                  {project.category} · studi kasus
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-ink/70">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {project.caseStudy.map((point) => (
                    <li key={point} className="flex gap-2 text-sm font-medium">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        strokeWidth={2.5}
                      />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border-2 border-ink bg-white px-2 py-0.5 font-mono text-[10px] font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t-2 border-dashed border-ink/20 pt-4">
                  <p className="w-full font-mono text-lg font-bold">
                    {project.price}
                  </p>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-mint px-3 py-2 font-display text-xs font-bold uppercase shadow-hard-sm"
                  >
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.5} />
                    Live Demo
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-white px-3 py-2 font-display text-xs font-bold uppercase shadow-hard-sm"
                  >
                    <Github className="h-3.5 w-3.5" strokeWidth={2.5} />
                    Kode
                  </a>
                  <a
                    href={waUrl(
                      `Halo ${site.owner}! Saya tertarik dengan paket "${project.title}". Bisa info lebih lanjut?`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-coral px-3 py-2 font-display text-xs font-bold uppercase shadow-hard-sm"
                  >
                    <Send className="h-3.5 w-3.5" strokeWidth={2.5} />
                    Order via WhatsApp
                  </a>
                </div>

              </div>
            )}

            {mode === "order" && project && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendToWhatsApp();
                }}
                className="flex flex-col gap-3"
              >
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase text-ink/60">
                    form pemesanan cepat
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight">
                    Order {project.title}
                  </h3>
                </div>

                <label className="flex flex-col gap-1 text-xs font-bold uppercase tracking-wide">
                  Nama / Brand
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama kamu atau brand"
                    className="rounded-xl border-2 border-ink bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal focus:outline-none focus:ring-2 focus:ring-sun"
                  />
                </label>

                <label className="flex flex-col gap-1 text-xs font-bold uppercase tracking-wide">
                  Paket Layanan
                  <select
                    value={pkg}
                    onChange={(e) => setPkg(e.target.value)}
                    className="rounded-xl border-2 border-ink bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal focus:outline-none focus:ring-2 focus:ring-sun"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} — {p.price}
                      </option>
                    ))}
                    <option value="Lainnya">Lainnya / Custom</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1 text-xs font-bold uppercase tracking-wide">
                  Estimasi Budget
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="rounded-xl border-2 border-ink bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal focus:outline-none focus:ring-2 focus:ring-sun"
                  >
                    {budgetOptions.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1 text-xs font-bold uppercase tracking-wide">
                  Detail Kebutuhan
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ceritakan singkat ide atau fitur yang kamu butuhkan..."
                    className="rounded-xl border-2 border-ink bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal focus:outline-none focus:ring-2 focus:ring-sun"
                  />
                </label>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="submit"
                    className="press inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-sun px-4 py-2.5 font-display text-xs font-bold uppercase shadow-hard-sm"
                  >
                    <Send className="h-3.5 w-3.5" strokeWidth={2.5} />
                    Kirim via WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => void sendToTelegram()}
                    className="press inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-mint px-4 py-2.5 font-display text-xs font-bold uppercase shadow-hard-sm"
                  >
                    <Send className="h-3.5 w-3.5" strokeWidth={2.5} />
                    Kirim via Telegram
                  </button>
                </div>

                <p className="font-mono text-[10px] text-ink/50">
                  Pesan diformat otomatis — tinggal tekan kirim di aplikasi.
                  Mode Telegram: pesan otomatis tersalin ke clipboard.
                </p>
              </form>
            )}
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
