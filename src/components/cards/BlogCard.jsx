import React from "react";

function BlogCard({
  category,
  title,
  snippet,
  date,
  readTime,
  slug,
  shadowColor = "#ccd5ae",
  hoverShadowColor = "#d4a373",
}) {
  // Mapping warna badge teks berdasarkan kategori artikel agar dinamis
  const categoryStyles = {
    Backend: "bg-gsf-sand/40 text-slate-800 border-gsf-bronze/20",
    AI: "bg-gsf-cream/50 text-gsf-bronze border-gsf-bronze/30",
    "System Design": "bg-gsf-sage/40 text-slate-700 border-slate-900/10",
  };

  return (
    <div
      style={{
        "--card-shadow": shadowColor,
        "--card-hover-shadow": hoverShadowColor,
      }}
      className="border-2 border-slate-900 bg-white rounded-2xl p-6 shadow-[6px_6px_0px_0px_var(--card-shadow)] hover:shadow-[10px_10px_0px_0px_var(--card-hover-shadow)] transition-all duration-300 flex flex-col justify-between gap-4 group"
    >
      <div className="space-y-3">
        {/* Top Meta: Kategori & Informasi Waktu */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <span
            className={`text-[10px] font-mono font-bold uppercase tracking-widest border px-2 py-0.5 rounded ${categoryStyles[category] || "bg-slate-100 text-slate-700"}`}
          >
            {category}
          </span>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
            <span>{date}</span>
            <span>•</span>
            <span>{readTime}</span>
          </div>
        </div>

        {/* Judul & Cuplikan Konten */}
        <div className="space-y-2">
          <h3 className="text-xl font-black text-slate-900 tracking-tight leading-snug group-hover:text-gsf-bronze transition-colors">
            <a href={`/blog/${slug}`}>{title}</a>
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed line-clamp-3">
            {snippet}
          </p>
        </div>
      </div>

      {/* Tautan Baca Artikel */}
      <div className="pt-2">
        <a
          href={`/blog/${slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-900 group-hover:text-gsf-bronze transition-colors"
        >
          Read Article{" "}
          <span className="transform group-hover:translate-x-1 transition-transform">
            →
          </span>
        </a>
      </div>
    </div>
  );
}

export default BlogCard;
