import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, ExternalLink, MapPin } from "lucide-react";
import { EventItem } from "../../types";

interface EventsSectionProps {
  events: EventItem[];
}

const isSafeHttpUrl = (url?: string | null) =>
  !!url && /^https?:\/\//i.test(url.trim());

export const EventsSection: React.FC<EventsSectionProps> = ({ events }) => {
  const recentEvents = events.slice(0, 3);
  if (recentEvents.length === 0) return null;

  return (
    <section
      className="py-16 px-4 sm:px-8 bg-[#f4f7fb] border-t border-slate-200"
      id="events"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0b2344] font-display">
              Upcoming &amp; Recent Events
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1.5">
              Symposia, workshops, and distinguished lectures hosted under
              ANRF-PAIR.
            </p>
          </div>

          <Link
            to="/news-events"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f766e] hover:text-[#0b2344] transition shrink-0"
          >
            <span>View all events</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentEvents.map((event) => (
            <article
              key={event.id}
              className="flex flex-col justify-between bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="h-1.5 w-full bg-linear-to-r from-[#0b2344] to-[#0f766e]" />
              {event.imageUrl && (
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className="w-full h-44 object-cover border-b border-slate-100"
                  loading="lazy"
                />
              )}
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="mb-3">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wider uppercase bg-amber-50 text-amber-900 border border-amber-200">
                      {event.type}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0b2344] font-display mb-2 leading-snug">
                    {event.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-100 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-[#0f766e] shrink-0" />
                    <span className="font-medium text-slate-700">
                      {event.date}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <MapPin size={14} className="text-[#0f766e] shrink-0 mt-0.5" />
                    <span>{event.location}</span>
                  </div>
                  {isSafeHttpUrl(event.registrationUrl) && (
                    <a
                      href={event.registrationUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0f766e] hover:text-[#0b2344] pt-1 transition"
                    >
                      <span>Register / Details</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
