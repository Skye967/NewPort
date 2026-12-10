import type { StaticImageData } from "next/image";
import holsterChatResults from "@/public/projects/holster-chat-results.webp";
import holsterConnections from "@/public/projects/holster-connections.webp";
import holsterWatchlist from "@/public/projects/holster-watchlist.webp";
import robosousOrderCount from "@/public/projects/robosous-order-count.webp";
import robosousOrderList from "@/public/projects/robosous-order-list.webp";
import robosousPrepList from "@/public/projects/robosous-prep-list.webp";
import robosousToday from "@/public/projects/robosous-today.webp";

export type Screenshot = { src: StaticImageData; alt: string };

export type Project = {
  name: string;
  description: string;
  nextStep: string;
  stack: { group: string; items: string[] }[];
  liveUrl: string;
  repoUrl: string;
  screenshots: Screenshot[];
  // Portrait phone captures: Projects lays them out two across in the
  // screenshot column instead of one per cell.
  phoneScreenshots?: boolean;
};

export const projects: Project[] = [
  {
    name: "Holster",
    description:
      "Holster is one search across every streaming service you already pay for. Say what you're in the mood for and it comes back with something you can watch tonight, on a service you have, with the poster, rating, cast, and where it's streaming.",
    nextStep:
      "multiple watchlists, so you can sort what you want to watch into your own lists.",
    stack: [
      {
        group: "Frontend",
        items: ["TypeScript", "Next.js", "React", "Tailwind CSS", "shadcn/ui"],
      },
      { group: "Backend", items: ["Go", "Python", "FastAPI"] },
      { group: "AI", items: ["LangChain", "Gemini"] },
      {
        group: "Data & auth",
        items: ["PostgreSQL (Supabase)", "Clerk", "TMDB API"],
      },
      { group: "Infra", items: ["Docker", "Railway", "GitHub Actions"] },
    ],
    liveUrl: "https://holster.up.railway.app",
    repoUrl: "https://github.com/Skye967/holster",
    screenshots: [
      {
        src: holsterChatResults,
        alt: "Holster's chat: a request for a movie about the sea, the agent's reply listing the services it searched, and result cards for Life of Pi, Dead Sea and Blue Crush showing rating, cast and where each is streaming",
      },
      {
        src: holsterConnections,
        alt: "Holster's Connections page: a list of streaming services, from Netflix to Crunchyroll, each with a toggle for whether you subscribe",
      },
      {
        src: holsterWatchlist,
        alt: "Holster's Watchlist page: saved titles such as The Drama and Predator: Badlands, each with where to watch it",
      },
    ],
  },
  {
    name: "RoboSous",
    description:
      "RoboSous is two tools for restaurant kitchens. Prep answers the question every chef asks in the morning: how many guests are coming tonight, and what needs to be ready for them? It forecasts covers from reservations, the usual walk-ins and the weather, works out how many of each dish will sell from past POS sales, subtracts what's on the shelf, and builds a prep list, longest job first. Order replaces the clipboard at the end of the night: photograph the handwritten count sheet, and Claude reads it into a list the chef checks. From that and the kitchen's pars it builds the order, grouped by vendor, and keeps every day's count and order as history.",
    nextStep:
      "bring photo counts to Prep: snap a picture of the on-hand count sheet, and it fills in what's on the shelf, the way Order already does.",
    stack: [
      {
        group: "Frontend",
        items: ["TypeScript", "Next.js", "React", "Tailwind CSS", "shadcn/ui"],
      },
      { group: "AI", items: ["Claude API"] },
      {
        group: "Data",
        items: [
          "PostgreSQL (Neon)",
          "Drizzle ORM",
          "Vercel Blob",
          "Zod",
          "Open-Meteo API",
        ],
      },
      {
        group: "Testing & infra",
        items: ["Vitest", "GitHub Actions", "Vercel"],
      },
    ],
    liveUrl: "https://robo-sous.vercel.app",
    repoUrl: "https://github.com/Skye967/RoboSous",
    phoneScreenshots: true,
    screenshots: [
      {
        src: robosousToday,
        alt: "RoboSous's Today screen: tonight's anticipated covers, 92 reserved plus 58 walk-ins for 150, 49° and cloudy for the dinner hours, and the morning checklist of reservations, count and prep list all done",
      },
      {
        src: robosousPrepList,
        alt: "RoboSous's Prep list for 150 covers: braised short rib at one and a half batches, caramelized onions at one batch and chicken jus at a half batch, longest job first, each with an Edit button, above a Print prep sheet button",
      },
      {
        src: robosousOrderCount,
        alt: "RoboSous's Review inventory screen: 83 items counted from the photographed sheet, the Walk-in section listing heavy cream at 2 cases, butter at 2 cases and parmesan at 1 lb, above a Submit inventory button",
      },
      {
        src: robosousOrderList,
        alt: "RoboSous's Order list: 64 items from 4 vendors, starting with Broadline Foods, each item with its par, its count, plus and minus buttons around the amount to order, and a Change vendor link",
      },
    ],
  },
];
