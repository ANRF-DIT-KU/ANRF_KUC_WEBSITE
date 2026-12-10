import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, ExternalLink, Newspaper } from "lucide-react";
import { NewsItem } from "../../types";

interface NewsSectionProps {
  news: NewsItem[];
}

const isSafeHttpUrl = (url?: string | null) =>
  !!url && /^https?:\/\//i.test(url.trim());

export const NewsSection: React.FC<NewsSectionProps> = ({ news }) => {
  const recentNews = news.slice(0, 3);
  if (recentNews.length === 0) return null;

  return (
    <section
      className="py-16 px-4 sm:px-8 bg-white border-t border-slate-200"
      id="news"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0b2344] font-display">
              Latest News
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1.5">
              Research announcements, milestones, and grant updates across the
              ANRF-PAIR network.
            </p>
          </div>

          <Link
            to="/news-events"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f766e] hover:text-[#0b2344] transition shrink-0"
          >
            <span>View all news</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentNews.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200"
            >
              <div>
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-44 object-cover border-b border-slate-100"
                    loading="lazy"
                  />
                )}
                <div className="p-6 pb-0">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-teal-50 text-[#0f766e] border border-teal-200">
                      <Newspaper size={12} />
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-400 font-medium">
                      <Calendar size={12} />
                      {item.publishDate}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0b2344] font-display mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-4">
                {isSafeHttpUrl(item.link) && (
                  <div className="pt-3 border-t border-slate-100">
                    <a
                      href={item.link!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f766e] hover:text-[#0b2344] transition"
                    >
                      <span>Read more</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
