import { useState } from "react";
import { Newspaper, Calendar, ShieldCheck, ArrowUpRight, Filter, Sparkles } from "lucide-react";
import { NEWS_UPDATES } from "../data";

export default function NewsUpdates() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "WHO", "CDC", "Research", "General"];

  const getFilteredNews = () => {
    if (activeCategory === "All") return NEWS_UPDATES;
    return NEWS_UPDATES.filter((news) => news.category === activeCategory);
  };

  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case "WHO":
        return "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 border-blue-200/40";
      case "CDC":
        return "bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300 border-violet-200/40";
      case "Research":
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200/40";
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200/40";
    }
  };

  return (
    <section id="news" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-lg text-xs font-semibold uppercase tracking-wider border border-blue-100 dark:border-blue-800/30">
              <Newspaper className="h-3.5 w-3.5" />
              Intelligence Feed
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white font-sans tracking-tight">
              Latest Health Ministry Updates & Research
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl">
              Factual publications curated directly from international institutions to counter rumours and provide updated respiratory mandates.
            </p>
          </div>

          {/* Toggle Categories row */}
          <div className="flex flex-wrap items-center gap-1.5 self-center sm:self-auto bg-slate-200/60 dark:bg-slate-900 p-1 rounded-xl border border-slate-300/20">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                  activeCategory === cat
                    ? "bg-white text-slate-900 dark:bg-slate-800 dark:text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* News Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {getFilteredNews().map((news) => (
            <article 
              key={news.id}
              className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-750 hover:shadow-xs transition-colors group relative"
            >
              <div className="space-y-4">
                {/* Micro metadata row */}
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 text-[9px] font-mono tracking-wider font-extrabold uppercase rounded border ${getCategoryTheme(news.category)}`}>
                    {news.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {news.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-sm font-extrabold text-slate-955 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug font-sans tracking-tight">
                  <span className="absolute inset-0 z-0" />
                  {news.title}
                </h3>

                {/* Summary */}
                <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed font-sans line-clamp-4">
                  {news.summary}
                </p>
              </div>

              {/* Source bottom item */}
              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/60 mt-5 pt-3.5 z-10">
                <span className="text-[10px] font-bold font-mono text-slate-400 uppercase">
                  Source: {news.source}
                </span>
                
                <a 
                  href={news.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-0.5 hover:underline"
                >
                  Read Feed
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Global safety check guideline notice */}
        <div className="mt-12 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xs">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-955 text-blue-600 dark:text-blue-400 rounded-xl shrink-0">
              <ShieldCheck className="h-5.5 w-5.5" />
            </div>
            <div className="space-y-1 text-left">
              <h4 className="text-base font-extrabold text-slate-905 dark:text-white leading-tight">
                Verified Global Health Guidelines
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed max-w-2xl">
                Always follow health regulations issued by official government and world health departments. Do not trust random social media rumors. Keep yourself protected with science-first medical awareness.
              </p>
            </div>
          </div>
          <a
            href="https://www.who.int"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 border border-slate-200 hover:border-slate-350 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 rounded-xl text-xs font-bold font-sans tracking-wide active:scale-95 transition-all outline-none shrink-0 text-slate-800 dark:text-white cursor-pointer"
          >
            Visit Official WHO Site
          </a>
        </div>

      </div>
    </section>
  );
}
