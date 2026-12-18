import { languages, ids, url } from "../site";
import type { APIRoute } from "astro";
export const GET: APIRoute = ({ site }) =>
  new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      languages
        .flatMap((l) =>
          ids(l).map(
            (id) => "<url><loc>" + new URL(url(l, id), site) + "</loc></url>",
          ),
        )
        .join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
