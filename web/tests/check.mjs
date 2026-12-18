import { readFileSync, readdirSync, existsSync } from "node:fs";
import { load } from "cheerio";
import assert from "node:assert/strict";
const origin = "https://eruul-amidral.com";
const social = "https://www.instagram.com/eruul.amidral.khutuch/";
const files = readdirSync("dist", { recursive: true }).map((f) =>
  f.replaceAll("\\", "/"),
);
const read = (f) => readFileSync("dist/" + f, "utf8");
const blocked =
  /[₮€$£¥₽]|800[ ,.]?000|MNT|EUR\b|\bref=|chinzoo|qpay|m\.me|eruul\.amidral\.hutuch|schema\.org\/(?:Product|Offer|Order)|"(?:Product|Offer|Order)"|checkout|countdown|sponsorcode|referral|үнэ|хямдрал|захиал|худалд|сагс|урамшуул|эдгээнэ|эмчилнэ|тоолуур|Preis|Rabatt|jetzt kaufen|kaufen|bestell|heilt|Warenkorb|versand|Gutschein/iu;
const allowed = [
  "leaf.svg",
  "grandma.webp",
  "grandpa.webp",
  "soup.webp",
  "oats.webp",
  "tea.webp",
];
const pages = new Map();
for (const file of files) {
  if (!file.includes(".") || file.endsWith(".woff2")) continue;
  if (allowed.includes(file)) continue;
  assert.match(file, /\.(?:html|css|js|json|xml)$/);
  const raw = read(file);
  // Dollar signs in JavaScript identifiers are valid.
  const code = raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (s) =>
    s.replaceAll("$", ""),
  );
  const match = blocked.exec(
    file.endsWith(".js") ? code.replaceAll("$", "") : code,
  );
  assert(!match, file + " " + match?.[0]);
  if (!file.endsWith(".html")) continue;
  const $ = load(raw);
  const path = "/" + file.replace(/index\.html$/, "");
  const lang = path.startsWith("/de/") ? "de" : "mn";
  assert.equal($("html").attr("lang"), lang);
  assert.equal($("h1").length, 1);
  assert.equal($("[name=robots]").attr("content"), file === "404.html" || path.endsWith("/404/") ? "noindex,nofollow" : "index,follow");
  assert.doesNotMatch(
    $("body").clone().find("script").remove().end().text(),
    blocked,
  );
  for (const node of $("a[href],link[href],img,script[src]").toArray()) {
    const href = $(node).attr("href") || $(node).attr("src");
    if (href === social) continue;
    const u = new URL(href, origin + path);
    assert.equal(u.origin, origin);
    assert(!u.search);
    if (u.hash) assert($(u.hash).length);
    assert(
      existsSync(
        "dist" + u.pathname + (u.pathname.endsWith("/") ? "index.html" : ""),
      ),
      href,
    );
    if (node.name === "a" && !$(node).attr("lang") && file !== "404.html")
      assert(
        lang === "de"
          ? u.pathname.startsWith("/de/")
          : !u.pathname.startsWith("/de/"),
        href,
      );
  }
  if (file === "404.html") continue;
  assert.equal($("[rel=canonical]").attr("href"), origin + path);
  const suffix = path.replace(/^\/(de|mn)\//, "/");
  for (const l of ["mn", "de", "x-default"]) {
    const expected =
      l === "de" ? "/de" + suffix : suffix === "/" ? "/" : "/mn" + suffix;
    assert.equal(
      $('link[hreflang="' + l + '"]').attr("href"),
      origin + expected,
    );
    if (l !== "x-default")
      assert.equal($('.langs a[lang="' + l + '"]').attr("href"), expected);
  }
  if (!path.endsWith("/404/")) pages.set(path, $);
}
const map = load(read("sitemap.xml"), { xml: true });
assert.deepEqual(
  map("loc")
    .toArray()
    .map((el) => map(el).text())
    .sort(),
  [...pages.keys()].map((p) => origin + p).sort(),
);
for (const lang of ["mn", "de"]) {
  const list = pages.get("/" + lang + "/search/");
  const searchable = [...pages.keys()].filter(
    (p) => p.startsWith("/" + lang + "/") && p.split("/").length === 5,
  );
  assert.equal(list(".card").length, searchable.length);
  for (const path of searchable)
    assert.equal(
      list('a.card[href="' + path + '"]').attr("data-title"),
      pages.get(path)("h1").text(),
    );
}
console.log(
  pages.size,
  "pages, links, search, alternates, sitemap and content OK",
);
