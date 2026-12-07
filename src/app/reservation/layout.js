import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Reservations | Dootsie's Greenville",
  description:
    "Reserve a table at Dootsie's in West Greenville, SC, or contact us about larger parties.",
  path: "/reservation",
  image: "/home/home-1.jpg",
});

export default function ReservationLayout({ children }) {
  return children;
}
