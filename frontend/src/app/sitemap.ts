import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog";
import { absolute } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"], ["/image-metadata-cleaner", 0.95, "weekly"], ["/video-metadata-cleaner", 0.95, "weekly"],
    ["/features", 0.8, "monthly"],
    ["/how-it-works", 0.8, "monthly"], ["/privacy-security", 0.7, "monthly"], ["/faq", 0.7, "monthly"],
    ["/blog", 0.7, "weekly"], ["/about", 0.5, "yearly"], ["/contact", 0.5, "yearly"],
    ["/privacy-policy", 0.3, "yearly"], ["/terms", 0.3, "yearly"],
    ["/guides/remove-exif-iphone", 0.8, "yearly"],
    ["/guides/remove-exif-android", 0.8, "yearly"],
    ["/guides/remove-exif-windows", 0.8, "yearly"],
    ["/guides/remove-exif-mac", 0.8, "yearly"],
    ["/guides/remove-gps-from-photo", 0.8, "yearly"],
    ["/guides/remove-c2pa-content-credentials", 0.8, "yearly"],
    ["/guides/remove-gopro-drone-telemetry", 0.8, "yearly"],
    ["/guides/how-to-check-photo-metadata", 0.8, "yearly"],
    ["/guides/remove-metadata-from-screenshots", 0.8, "yearly"],
    ["/guides/photo-metadata-safety-marketplace-selling", 0.8, "yearly"],
    ["/guides/remove-metadata-from-screen-recordings", 0.8, "yearly"],
    ["/guides/remove-metadata-from-whatsapp-photos", 0.8, "yearly"],
    ["/guides/remove-location-before-posting-social-media", 0.8, "yearly"],
    ["/guides/remove-metadata-from-iphone-videos", 0.8, "yearly"],
    ["/guides/remove-metadata-from-android-videos", 0.8, "yearly"],
  ];
  return [
    ...pages.map(([p, priority, changeFrequency]) => ({ url: absolute(p), lastModified: now, priority, changeFrequency })),
    ...posts.map((p) => ({ url: absolute(`/blog/${p.slug}`), lastModified: new Date(p.updated ?? p.date), priority: 0.6, changeFrequency: "monthly" as const })),
  ];
}
