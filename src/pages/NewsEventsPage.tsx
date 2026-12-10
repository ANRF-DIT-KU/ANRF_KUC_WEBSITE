import React from "react";
import { useQuery } from "@tanstack/react-query";
import { PageContainer } from "../components/common/PageContainer";
import { PageHeader } from "../components/common/PageHeader";
import { BackLink } from "../components/common/BackLink";
import { Calendar, ExternalLink, MapPin, Newspaper } from "lucide-react";
import { fetchEventsApi, fetchNewsApi } from "../api";

const isSafeHttpUrl = (url?: string | null) =>
  !!url && /^https?:\/\//i.test(url.trim());

export const NewsEventsPage: React.FC = () => {
  const { data: news = [] } = useQuery({
    queryKey: ["news"],
    queryFn: () => fetchNewsApi(),
  });

  const { data: events = [] } = useQuery({
    queryKey: ["events"],
    queryFn: () => fetchEventsApi(),
  });

  return (
    <PageContainer>
      <BackLink to="/" label="Back to Home" />

      <PageHeader title="News & Events" />

      {/* News Section */}
      <section id="news" className="mb-14">
        <h2 className="text-2xl font-bold text-[#0b2344] font-display mb-6 flex items-center gap-2">
          <Newspaper size={22} className="text-[#0f766e]" />
          <span>Latest News &amp; Announcements</span>
        </h2>

        {news.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-sm text-slate-500">
            No news items have been published yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-48 object-cover border-b border-slate-100"
                      loading="lazy"
                    />
                  )}
                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wider uppercase bg-teal-50 text-[#0f766e] border border-teal-200">
                        {item.category}
                      </span>
                      <span className="text-xs text-slate-400">
                        {item.publishDate}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 font-display mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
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
        )}
      </section>

      {/* Events Section */}
      <section id="events">
        <h2 className="text-2xl font-bold text-[#0b2344] font-display mb-6 flex items-center gap-2">
          <Calendar size={22} className="text-[#0f766e]" />
          <span>Conferences, Workshops &amp; Events</span>
        </h2>

        {events.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-sm text-slate-500">
            No events have been scheduled yet.
          </div>
        ) : (
          <div className="space-y-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xs hover:shadow-md transition flex flex-col md:flex-row"
              >
                {event.imageUrl && (
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full md:w-64 h-52 md:h-auto object-cover border-b md:border-b-0 md:border-r border-slate-200 shrink-0"
                    loading="lazy"
                  />
                )}

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wider uppercase bg-amber-50 text-amber-900 border border-amber-200">
                        {event.type}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 font-display mb-3">
                      {event.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {event.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-[#0f766e]" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-[#0f766e]" />
                      <span>{event.location}</span>
                    </div>
                    {isSafeHttpUrl(event.registrationUrl) && (
                      <a
                        href={event.registrationUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#0f766e] hover:text-[#0b2344] ml-auto"
                      >
                        <span>Register / Details</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </PageContainer>
  );
};
