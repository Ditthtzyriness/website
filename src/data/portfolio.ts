import {
  Bot,
  Braces,
  Cloud,
  Database,
  FolderKanban,
  Globe,
  PackageCheck,
  Palette,
  ServerCog,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/* ============================================================
   DATA PORTFOLIO
   Semua konten website dibaca dari file ini — cukup edit di sini.
   ============================================================ */

export const site = {
  brand: "Radit.dev",
  owner: "Radit Putra",
  role: "Full-Stack Developer & Bot Creator",
  location: "Jakarta, Indonesia",
  status: "Open for commission",
  avatar:
    "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Radit&backgroundColor=FFD644",
  // Ganti dengan akun aslimu:
  telegram: "raditdev", // username Telegram (tanpa @)
  whatsapp: "6281234567890", // nomor WhatsApp (format internasional, tanpa +)
  github: "raditdev", // username GitHub
  email: "hello@radit.dev",
};

export const telegramUrl = `https://t.me/${site.telegram}`;
export const githubUrl = `https://github.com/${site.github}`;
export const waUrl = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/* ---------------- Showcase / Proyek ---------------- */

export type ModalMode = "detail" | "order";

export const categories = [
  "Semua",
  "Telegram Bot",
  "Web App",
  "REST API",
] as const;
export type Category = (typeof categories)[number];

export interface Project {
  id: string;
  title: string;
  category: Exclude<Category, "Semua">;
  tagline: string;
  description: string;
  tech: string[];
  price: string;
  image: string;
  caseStudy: string[];
  demoUrl: string;
  repoUrl: string;
}

export const projects: Project[] = [
  {
    id: "tg-shop-bot",
    title: "Telegram Shop Bot",
    category: "Telegram Bot",
    tagline: "Bot toko digital dengan checkout & pembayaran QRIS otomatis.",
    description:
      "Bot jualan all-in-one untuk toko digital: katalog produk, keranjang, invoice, hingga pengiriman produk otomatis setelah pembayaran terkonfirmasi.",
    tech: ["Node.js", "Telegraf", "MongoDB", "Midtrans"],
    price: "Rp 750.000",
    image: "https://picsum.photos/seed/shopbot/800/500",
    caseStudy: [
      "Memproses 2.500+ transaksi per bulan tanpa input manual.",
      "Konfirmasi pembayaran real-time lewat webhook payment gateway.",
      "Produk digital terkirim otomatis ke pembeli dalam hitungan detik.",
      "Dashboard rekap penjualan harian dikirim langsung ke chat owner.",
    ],
    demoUrl: "https://t.me/raditdev",
    repoUrl: "https://github.com/raditdev",
  },
  {
    id: "guardian-bot",
    title: "Guardian Group Bot",
    category: "Telegram Bot",
    tagline: "Moderasi grup: anti-spam, anti-link, dan welcome kustom.",
    description:
      "Bot moderasi untuk grup besar: filter spam cerdas, auto-ban link/phishing, sistem warn, dan pesan welcome yang bisa diatur per grup.",
    tech: ["TypeScript", "Telegraf", "Redis"],
    price: "Rp 450.000",
    image: "https://picsum.photos/seed/guardianbot/800/500",
    caseStudy: [
      "Menjaga 40+ grup komunitas dengan total 150.000+ member.",
      "Filter spam berbasis skor, bukan sekadar keyword blocklist.",
      "Auto-ban tautan phishing dengan sinkronisasi database global.",
    ],
    demoUrl: "https://t.me/raditdev",
    repoUrl: "https://github.com/raditdev",
  },
  {
    id: "kasirpro",
    title: "KasirPro POS",
    category: "Web App",
    tagline: "Aplikasi kasir multi-outlet dengan laporan penjualan real-time.",
    description:
      "Point of sale modern untuk UMKM: manajemen produk & stok, struk digital, shift kasir, serta dashboard laporan penjualan per outlet.",
    tech: ["Next.js", "Tailwind CSS", "PostgreSQL", "Prisma"],
    price: "Rp 2.500.000",
    image: "https://picsum.photos/seed/kasirpro/800/500",
    caseStudy: [
      "Dipakai 12 outlet retail dengan 1.000+ transaksi harian.",
      "Mode offline-first: transaksi tetap jalan saat internet mati.",
      "Laporan penjualan & stok opname otomatis diekspor ke Excel.",
    ],
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/raditdev",
  },
  {
    id: "kelasin",
    title: "Kelasin LMS",
    category: "Web App",
    tagline: "Platform kelas online dengan video, kuis, dan sertifikat.",
    description:
      "Learning management system untuk kreator kursus: upload video, kuis interaktif, progres belajar, dan generator sertifikat otomatis.",
    tech: ["Next.js", "Supabase", "Framer Motion"],
    price: "Rp 3.500.000",
    image: "https://picsum.photos/seed/kelasin/800/500",
    caseStudy: [
      "Melayani 3.000+ siswa aktif dengan video streaming hemat bandwidth.",
      "Kuis interaktif dengan auto-grading dan analitik per soal.",
      "Sertifikat PDF otomatis ter-generate saat kursus tuntas.",
    ],
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/raditdev",
  },
  {
    id: "paylink-api",
    title: "PayLink REST API",
    category: "REST API",
    tagline: "API pembayaran & invoice untuk kebutuhan bisnismu.",
    description:
      "Backend pembayaran siap pakai: buat invoice, cek status, terima callback, dan kelola refund lewat REST API yang terdokumentasi rapi.",
    tech: ["Node.js", "Express", "PostgreSQL", "JWT"],
    price: "Rp 1.500.000",
    image: "https://picsum.photos/seed/paylink/800/500",
    caseStudy: [
      "Latensi p95 di bawah 120 ms dengan connection pooling.",
      "Idempotency key mencegah duplikasi transaksi saat retry.",
      "Webhook bertanda tangan (HMAC) agar callback sulit dipalsukan.",
    ],
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/raditdev",
  },
  {
    id: "notify-gw",
    title: "Notify Gateway API",
    category: "REST API",
    tagline: "Gateway notifikasi multi-channel: WhatsApp, Telegram, email.",
    description:
      "Satu API untuk semua notifikasi: antrean pesan, retry otomatis, template dinamis, dan rate limit per klien.",
    tech: ["Node.js", "BullMQ", "Redis", "SMTP"],
    price: "Rp 1.250.000",
    image: "https://picsum.photos/seed/notifygw/800/500",
    caseStudy: [
      "Mengirim 50.000+ notifikasi per hari dengan retry cerdas.",
      "Antrean berbasis Redis agar pesan tidak hilang saat spike trafik.",
      "Template pesan dinamis dengan variable per penerima.",
    ],
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/raditdev",
  },

];

/* ---------------- Statistik ---------------- */

export interface QuickStat {
  label: string;
  value: string;
  color: string;
  icon: LucideIcon;
}

export const heroStats: QuickStat[] = [
  { label: "Total Proyek", value: "48+", color: "bg-sun", icon: FolderKanban },
  {
    label: "Klien / Order Selesai",
    value: "120+",
    color: "bg-coral",
    icon: PackageCheck,
  },
];

export const statCards = [
  { value: "48+", label: "Proyek Selesai", color: "bg-sun" },
  { value: "120+", label: "Klien Puas", color: "bg-coral" },
  { value: "5", label: "Tahun Pengalaman", color: "bg-mint" },
  { value: "4.9", label: "Rating Rata-rata", color: "bg-sun" },
];

export const timeline = [
  {
    year: "2022",
    title: "Mulai Freelance",
    desc: "Membuat bot Telegram pertama untuk toko pulsa; order terus datang dari mulut ke mulut.",
  },
  {
    year: "2023",
    title: "100+ Order Selesai",
    desc: "Fokus ke automation bot dan integrasi pembayaran untuk UMKM digital.",
  },
  {
    year: "2024",
    title: "Full-Stack Expansion",
    desc: "Mulai menerima proyek web app dan REST API dengan Next.js & Node.js.",
  },
  {
    year: "2026",
    title: "Digital Store",
    desc: "Membuka layanan harga transparan: timeline jelas, garansi bug fix 30 hari.",
  },
];

/* ---------------- Tech Stack ---------------- */

export interface TechItem {
  name: string;
  icon: LucideIcon;
  color: string;
}

export const techStack: TechItem[] = [
  { name: "Node.js", icon: ServerCog, color: "bg-mint" },
  { name: "TypeScript", icon: Braces, color: "bg-sun" },
  { name: "Next.js", icon: Globe, color: "bg-coral" },
  { name: "Tailwind CSS", icon: Palette, color: "bg-sun" },
  { name: "PostgreSQL", icon: Database, color: "bg-mint" },
  { name: "Telegram API", icon: Bot, color: "bg-coral" },
  { name: "Docker / VPS", icon: Cloud, color: "bg-sun" },
  { name: "Security First", icon: ShieldCheck, color: "bg-mint" },
];

/* ---------------- Testimoni ---------------- */

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Andi Pratama",
    role: "Owner, Toko Pulsa Kilat",
    quote:
      "Bot toko dari Radit mengotomatiskan 90% pekerjaan saya. Pembayaran masuk, barang langsung terkirim, saya tinggal rebahan. Worth it banget!",
    rating: 5,
  },
  {
    name: "Sinta Maharani",
    role: "Founder, KelasSkill",
    quote:
      "Web LMS-nya jauh melebihi ekspektasi. Desainnya rapi, siswa bilang enak dipakai, dan serah terima kodenya super terstruktur.",
    rating: 5,
  },
  {
    name: "Budi Santoso",
    role: "Manajer Operasional, GudangKu",
    quote:
      "API notifikasinya stabil meski trafik sedang tinggi. Dokumentasinya jelas, tim kami bisa integrasi tanpa banyak tanya-tanya.",
    rating: 5,
  },
  {
    name: "Dewi Lestari",
    role: "Owner, ThriftHaus",
    quote:
      "Dari desain sampai deploy cuma 2 minggu. Update progres tiap hari via Telegram, jadi tidak pernah bikin panik. Recommended!",
    rating: 5,
  },
];

