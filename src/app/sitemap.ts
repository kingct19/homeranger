import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { cities } from "@/content/cities";
import { services, locationServices } from "@/content/services";
import { canonicalUrl } from "@/lib/seo";
import { cityPath, locationPath, postPath, servicePath } from "@/lib/paths";

export default function sitemap(): MetadataRoute.Sitemap {
  const builtAt = new Date();
  const staticPaths = [
    "/",
    "/services",
    "/service-areas",
    "/about",
    "/contact",
    "/faq",
    "/specials",
    "/financing",
    "/careers",
    "/blog",
    "/commercial-plans",
    "/hvac-terminology",
    "/privacy",
    "/terms",
  ];

  const entries: MetadataRoute.Sitemap = [
    ...staticPaths.map((path) => ({
      url: canonicalUrl(path),
      lastModified: builtAt,
    })),
    ...services.map((service) => ({
      url: canonicalUrl(servicePath(service.slug)),
      lastModified: builtAt,
    })),
    ...cities.map((city) => ({
      url: canonicalUrl(cityPath(city.slug)),
      lastModified: builtAt,
    })),
    ...cities.flatMap((city) =>
      locationServices().map((service) => ({
        url: canonicalUrl(locationPath(city.slug, service.slug)),
        lastModified: builtAt,
      })),
    ),
    ...posts.map((post) => ({
      url: canonicalUrl(postPath(post.slug)),
      lastModified: new Date(`${post.date}T00:00:00.000Z`),
    })),
  ];

  return entries;
}
