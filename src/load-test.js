import http from "k6/http";
import { check, sleep } from "k6";
import tempo from "https://jslib.k6.io/http-instrumentation-tempo/1.0.0/index.js";
import pyroscope from "https://jslib.k6.io/http-instrumentation-pyroscope/1.0.1/index.js";

const stagingUrl =
  __ENV.STAGING_URL || "https://dootsie-s-staging.sabolin1.workers.dev/";

if (
  !/^https:\/\/dootsie-s-staging\.sabolin1\.workers\.dev\/?$/.test(stagingUrl)
) {
  throw new Error("STAGING_URL must be the Dootsie's staging Worker URL.");
}

const baseUrl = stagingUrl.replace(/\/$/, "");

export const options = {
  scenarios: {
    visits: {
      executor: "ramping-arrival-rate",
      startRate: 3,
      timeUnit: "1m",
      preAllocatedVUs: 5,
      maxVUs: 10,
      stages: [
        { target: 5, duration: "1m" },
        { target: 8, duration: "2m" },
        { target: 10, duration: "2m" },
        { target: 10, duration: "10m" },
        { target: 0, duration: "1m" },
      ],
    },
  },
  thresholds: {
    http_req_failed: [
      { threshold: "rate<0.01", abortOnFail: true, delayAbortEval: "1m" },
    ],
    http_req_duration: [
      { threshold: "p(95)<1500", abortOnFail: true, delayAbortEval: "1m" },
    ],
    checks: [
      { threshold: "rate>0.99", abortOnFail: true, delayAbortEval: "1m" },
    ],
    dropped_iterations: [
      { threshold: "count==0", abortOnFail: true, delayAbortEval: "1m" },
    ],
  },
};

tempo.instrumentHTTP({ propagator: "w3c" });
pyroscope.instrumentHTTP();

export default function () {
  const pages = [
    { path: "/", images: ["/Dootsies.png", "/home/hero.jpg"] },
    { path: "/menu", images: ["/menu/menu-carte.jpg"] },
    {
      path: "/about",
      images: ["/about/sticky-card-3.jpg", "/about/sticky-card-1.jpg"],
    },
    { path: "/reservation", images: ["/cta/cta-img.jpg"] },
  ];

  for (const page of pages) {
    const response = http.get(`${baseUrl}${page.path}`, {
      redirects: 0,
      tags: { name: page.path },
      responseType: "text",
    });
    check(response, { [`${page.path} returns 200`]: (r) => r.status === 200 });

    if (response.status !== 200) {
      console.error(
        JSON.stringify({
          path: page.path,
          status: response.status,
          error: response.error,
          ray: response.headers["Cf-Ray"],
          body: response.body?.slice(0, 500),
          headers: response.headers,
        }),
      );
    }

    for (const image of page.images) {
      const imageResponse = http.get(`${baseUrl}${image}`, {
        redirects: 0,
        tags: { name: image },
      });
      check(imageResponse, {
        [`${image} returns 200`]: (r) => r.status === 200,
      });
    }

    sleep(3);
  }
}
