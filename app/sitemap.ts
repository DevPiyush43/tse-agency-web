import type { MetadataRoute } from "next";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { insights } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://tseagency.example.com";

  const staticRoutes = [
    "",
    "/about",
    "/solutions",
    "/industries",
    "/work",
    "/insights",
    "/contact",
    "/blueprint",
    "/diagnostic",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.85,
  }));

  const solutionRoutes = solutions.map((sol) => ({
    url: `${baseUrl}/solutions/${sol.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const industryRoutes = industries.map((sector) => ({
    url: `${baseUrl}/industries/${sector.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const insightRoutes = insights.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...solutionRoutes,
    ...industryRoutes,
    ...insightRoutes,
  ];
}
