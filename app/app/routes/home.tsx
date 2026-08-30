import type { Route } from "./+types/home";
import { Home } from "../home/home";
import "../home/home.css";
import "../home/mock.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "FundGraph — source-backed fund-market intelligence" },
    {
      name: "description",
      content:
        "Source-backed fund-market intelligence for the teams that win fund-services mandates. Know which account changed, what the evidence says, and which one deserves investigation now."
    }
  ];
}

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@400;500&display=swap"
  }
];

export default function HomeRoute() {
  return <Home />;
}
