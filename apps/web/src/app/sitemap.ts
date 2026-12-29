import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://lowkee.com", lastModified: new Date() },
    { url: "https://lowkee.com/privacy", lastModified: new Date() },
    { url: "https://lowkee.com/terms", lastModified: new Date() },
  ];
}
