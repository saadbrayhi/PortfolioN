import type { APIRoute } from "astro";
import { studies } from "../data";
export const GET: APIRoute = ({ site }) => {
  const paths = ["/", ...studies.map((s) => "/work/" + s.slug + "/")];
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths
        .map((path) => "<url><loc>" + new URL(path, site) + "</loc></url>")
        .join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};
