export const SITE_URL = "https://dootsies.com";

export const RESTAURANT = {
  name: "Dootsie's",
  telephone: "+1-864-329-4762",
  address: {
    streetAddress: "1233 Pendleton St",
    addressLocality: "Greenville",
    addressRegion: "SC",
    postalCode: "29611",
    addressCountry: "US",
  },
  hours: [
    {
      label: "Tues–Thurs: 4–9 PM",
      days: ["Tuesday", "Wednesday", "Thursday"],
      opens: "16:00",
      closes: "21:00",
    },
    {
      label: "Fri–Sat: 4–10 PM",
      days: ["Friday", "Saturday"],
      opens: "16:00",
      closes: "22:00",
    },
  ],
};

export function pageMetadata({ title, description, path, image }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: RESTAURANT.name,
      title,
      description,
      url: path,
      images: [{ url: image, alt: RESTAURANT.name }],
    },
  };
}
