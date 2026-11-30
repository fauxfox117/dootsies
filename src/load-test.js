import http from "k6/http";
import { check, sleep } from "k6";

const stagingUrl = __ENV.STAGING_URL;

if (!/^https:\/\/dootsie-s-staging\.sabolin1\.workers\.dev\/?$/.test(stagingUrl || "")) {
  throw new Error("STAGING_URL must be the Dootsie's staging Worker URL.");
}

const baseUrl = stagingUrl.replace(/\/$/, "");

export const options = {
  scenarios: {
    visits: {
      executor: "ramping-arrival-rate",
      startRate: 3,
      timeUnit: "1m",
      preAllocatedVUs: 20,
      maxVUs: 50,
      stages: [
        { target: 17, duration: "2m" },
        { target: 17, duration: "5m" },
        { target: 0, duration: "1m" },
      ],
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<1500"],
    checks: ["rate>0.99"],
    dropped_iterations: ["count==0"],
  },
};

export default function () {
  const pages = [
    { path: "/", images: ["/Dootsies.PNG", "/home/hero.jpg"] },
    { path: "/menu", images: ["/menu/menu-carte.jpg"] },
    { path: "/about", images: ["/about/sticky-card-3.jpg", "/about/sticky-card-1.jpg"] },
    { path: "/reservation", images: ["/cta/cta-img.jpg"] },
  ];

  for (const page of pages) {
    const response = http.get(`${baseUrl}${page.path}`, {
      redirects: 0,
      tags: { name: page.path },
    });
    check(response, { "page returns 200": (r) => r.status === 200 });

    for (const image of page.images) {
      const imageResponse = http.get(`${baseUrl}${image}`, { tags: { name: image } });
      check(imageResponse, { "image returns 200": (r) => r.status === 200 });
    }

    sleep(3);
  }
}
