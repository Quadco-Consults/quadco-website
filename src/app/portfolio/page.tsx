import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/metadata";
import { PortfolioContent } from "@/components/sections/portfolio/portfolio-content";

export const metadata: Metadata = createPageMetadata({
  title: "Portfolio",
  description:
    "Case studies of Quadco Consults projects across ERP, infrastructure, engineering, energy and information security in Nigeria.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return <PortfolioContent />;
}
