import { SITE_URL } from "@/lib/site";

export default function sitemap() {
  return ["/", "/about", "/menu", "/reservation"].map((path) => ({
    url: new URL(path, SITE_URL).href,
  }));
}
