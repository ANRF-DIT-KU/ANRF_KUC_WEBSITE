import React from "react";
import { HeroSection } from "../components/home/HeroSection";
import { LatestUpdatesTicker } from "../components/home/LatestUpdatesTicker";
import { DepartmentsSection } from "../components/home/DepartmentsSection";
import { BulletinsSection } from "../components/home/BulletinsSection";
import { PresentationsSection } from "../components/home/PresentationsSection";
import { NewsSection } from "../components/home/NewsSection";
import { EventsSection } from "../components/home/EventsSection";
import { SocialUpdatesSection } from "../components/home/SocialUpdatesSection";
import {
  Bulletin,
  Department,
  EventItem,
  NewsItem,
  Presentation,
} from "../types";

interface HomePageProps {
  departments: Department[];
  bulletins: Bulletin[];
  presentations: Presentation[];
  news: NewsItem[];
  events: EventItem[];
}

export const HomePage: React.FC<HomePageProps> = ({
  departments,
  bulletins,
  presentations,
  news,
  events,
}) => {
  const scrollToBulletins = () => {
    const el = document.getElementById("bulletins");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen flex flex-col">
      <HeroSection onScrollToBulletins={scrollToBulletins} />
      <LatestUpdatesTicker
        bulletins={bulletins}
        presentations={presentations}
        news={news}
        events={events}
      />
      <DepartmentsSection departments={departments} />
      <BulletinsSection bulletins={bulletins} />
      <PresentationsSection presentations={presentations} />
      <NewsSection news={news} />
      <EventsSection events={events} />
      <SocialUpdatesSection />
    </main>
  );
};
