import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Menu | Dootsie's Greenville",
  description:
    "Explore the menu at Dootsie's in Greenville, SC, including appetizers, pasta, and sweets.",
  path: "/menu",
  image: "/dining-menu/dining-menu-1.jpg",
});

export default function MenuLayout({ children }) {
  return children;
}
