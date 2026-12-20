import dayjs from "dayjs";
import type { MetadataRoute } from "next";

import { SITE_INFO } from "@/config/site";
import { PROJECTS } from "@/features/profile/data/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = PROJECTS.map((project) => ({
    url: `${SITE_INFO.url}/projects/${project.slug}`,
    lastModified: dayjs().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const routes = ["", "/projects", "/tech-stack", "/certificates", "/resume"].map(
    (route) => ({
      url: `${SITE_INFO.url}${route}`,
      lastModified: dayjs().toISOString(),
      changeFrequency:
        route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1.0 : route === "/projects" ? 0.8 : 0.6,
    })
  );

  // Static guide in public/, the only Delivery Risk page written for search.
  const guides = [
    {
      url: `${SITE_INFO.url}/delivery-risk/off-track-dependencies.html`,
      lastModified: dayjs("2026-10-30").toISOString(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
  ];

  return [...routes, ...projects, ...guides];
}
