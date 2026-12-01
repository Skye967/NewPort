import type { StaticImageData } from "next/image";
import holsterChatResults from "@/public/projects/holster-chat-results.webp";
import holsterConnections from "@/public/projects/holster-connections.webp";
import holsterWatchlist from "@/public/projects/holster-watchlist.webp";
import robosousCount from "@/public/projects/robosous-count.webp";
import robosousPrepList from "@/public/projects/robosous-prep-list.webp";
import robosousRecipes from "@/public/projects/robosous-recipes.webp";
import robosousToday from "@/public/projects/robosous-today.webp";

export type Screenshot = { src: StaticImageData; alt: string };

export type Project = {
  name: string;
  description: string;
  nextStep: string;
  stack: { group: string; items: string[] }[];
  liveUrl: string;
  repoUrl?: string;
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
      "RoboSous is an MVP that answers the question every chef asks before morning prep: how many guests are coming tonight, and what needs to be ready for them? It forecasts covers from tonight's reservations, the usual walk-ins and the weather, then works out how many of each dish will sell from that dish's share of covers in the restaurant's past POS sales. It subtracts what's already on the shelf, counted on a phone in the kitchen's own containers, and turns the rest into a prep list in half batches, longest job first, that the chef can override line by line and print. Each forecast is then checked against the night's real covers.",
    nextStep:
      "an ordering tool: snap a photo of the nightly inventory sheet, and it builds the order from your pars, split by vendor.",
    stack: [
      {
        group: "Frontend",
        items: ["TypeScript", "Next.js", "React", "Tailwind CSS", "shadcn/ui"],
      },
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
    phoneScreenshots: true,
    screenshots: [
      {
        src: robosousToday,
        alt: "RoboSous's Today screen: tonight's anticipated covers, 92 reserved plus 58 walk-ins for 150, 49° and cloudy for the dinner hours, and the morning checklist of reservations, count and prep list all done",
      },
      {
        src: robosousCount,
        alt: "RoboSous's On-hand count: braised short rib counted in portions, caramelized onions in 4 qt Cambros and polenta in third pans, each with plus and minus buttons and quarter, half and three-quarter partials",
      },
      {
        src: robosousPrepList,
        alt: "RoboSous's Prep list for 150 covers: braised short rib at one and a half batches, caramelized onions at one batch and chicken jus at a half batch, longest job first, each with an Edit button, above a Print prep sheet button",
      },
      {
        src: robosousRecipes,
        alt: "RoboSous's recipe editor for braised short rib: prepped by forecast rather than par, and the hotel pan sizes it's stored and counted in",
      },
    ],
  },
];
