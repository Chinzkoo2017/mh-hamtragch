import products from "./products.json";
import type { MarkdownInstance } from "astro";

export const ui = {
  mn: {
    home: "Нүүр",
    recipes: "Жор",
    articles: "Нийтлэл",
    products: "MH бүтээгдэхүүн",
    about: "Бидний тухай",
    search: "Хайлт",
    slogan: ["Өдөр бүр", "эрүүл амьдралд", "нэг алхам."],
    discover: "Жор үзэх",
    grandma: "Эмээгийн булан",
    grandpa: "Өвөөгийн булан",
    allRecipes: "Бүх жор",
    allArticles: "Бүх нийтлэл",
    altMa: "Буурал үстэй, бордо цамцтай эмээ инээмсэглэж байна",
    altPa: "Саарал цамцтай, цагаан үстэй өвөө",
    partner:
      "Эрүүл амьдралын хөтөч нь Marine Health-ийн бизнес хамтрагчийн бэлтгэсэн бие даасан мэдээллийн сайт. Marine Health-ийн албан ёсны сайт биш.",
    intro:
      "Гэр бүлээрээ хийж болох энгийн хоолны жор, өдөр тутмын дадлын тухай богино нийтлэлүүдийг эндээс уншаарай.",
    story:
      "Эмээгийн буланд гал тогоондоо турших жор, өвөөгийн буланд хамтдаа өнгөрүүлэх цагийн тухай санаа хуваалцдаг. Жорын орц, алхам бүрийг монгол, герман хэлээр унших боломжтой.",
    minute: "мин",
    portions: "порц",
    menu: "Цэс",
    skip: "Агуулга руу очих",
    clear: "Цэвэрлэх",
    placeholder: "Нэрээр хайх",
    empty: "Илэрц олдсонгүй. Өөр үгээр хайгаарай.",
    results: "Илэрц",
    missing: "Хуудас олдсонгүй",
    pack: "Савлагаа",
    source: "Эх сурвалж",
    label: "Marine Health-ийн савлагааны зураг (англи шошго)",
    checked: "Шалгасан огноо",
    warning:
      "Савлагааны загвар өөрчлөгдөж болно. Найрлага, хэрэглэх заавар, анхааруулгыг өөрийн савлагааны шошгоос уншаарай.",
    directory: "Marine Health бүтээгдэхүүний лавлах",
    back: "Буцах",
  },
  de: {
    home: "Startseite",
    recipes: "Rezepte",
    articles: "Beiträge",
    products: "MH-Produkte",
    about: "Über uns",
    search: "Suche",
    slogan: ["Jeden Tag", "ein Schritt zu einem", "gesünderen Leben."],
    discover: "Rezepte entdecken",
    grandma: "Omas Küche",
    grandpa: "Opas Ecke",
    allRecipes: "Alle Rezepte",
    allArticles: "Alle Beiträge",
    altMa: "Lächelnde Oma mit grauen Locken und weinroter Strickjacke",
    altPa: "Opa mit weißem Haar und grauem Pullover",
    partner:
      "Diese unabhängige Informationsseite wird von einem Geschäftspartner von Marine Health betrieben. Sie ist keine offizielle Website von Marine Health.",
    intro:
      "Hier findest du einfache Rezepte für die ganze Familie und kurze Beiträge über Gewohnheiten im Alltag.",
    story:
      "In Omas Küche findest du Rezepte zum Ausprobieren. In Opas Ecke sammeln wir Ideen für gemeinsame Zeit. Alle Zutaten und Schritte kannst du auf Mongolisch und Deutsch lesen.",
    minute: "Min.",
    portions: "Portionen",
    menu: "Menü",
    skip: "Zum Inhalt",
    clear: "Löschen",
    placeholder: "Nach Namen suchen",
    empty: "Keine Treffer. Versuch es mit einem anderen Begriff.",
    results: "Treffer",
    missing: "Seite nicht gefunden",
    pack: "Verpackung",
    source: "Quelle",
    label: "Verpackungsbilder von Marine Health (englisches Etikett)",
    checked: "Geprüft am",
    warning:
      "Die Verpackung kann sich ändern. Lies die Inhaltsstoffe, Hinweise zur Anwendung und Warnhinweise auf deiner Packung.",
    directory: "Marine Health im Überblick",
    back: "Zurück",
  },
};
export type Lang = keyof typeof ui;
export const languages: Lang[] = ["mn", "de"];
export const brand = "Эрүүл амьдралын хөтөч";
export const nav = [
  "articles",
  "recipes",
  "products",
  "about",
  "search",
] as const;
export const url = (lang: Lang, id: string) =>
  id ? "/" + lang + "/" + id + "/" : lang === "mn" ? "/" : "/de/";
type Meta = {
  title: string;
  group: "articles" | "recipes";
  time?: number;
  portions?: number;
};
const files = import.meta.glob<MarkdownInstance<Meta>>("../content/*/*.md", {
  eager: true,
});
export function entries(lang: Lang) {
  const posts = Object.entries(files)
    .filter(([path]) => path.includes("/" + lang + "/"))
    .map(([path, mod]) => {
      const slug = path.split("/").pop()!.slice(0, -3);
      const { title, group, time, portions } = mod.frontmatter;
      if (
        !title ||
        !mod.rawContent().trim() ||
        (group === "recipes" && (!time || !portions))
      )
        throw Error(path);
      return {
        id: group + "/" + slug,
        title,
        group,
        time,
        portions,
        Content: mod.Content,
        photo: time ? "/" + slug + ".webp" : "",
        product: null,
      };
    })
    .sort((a, b) => (b.time || 0) - (a.time || 0));
  return [
    ...posts,
    ...products.map((product) => {
      if (!product[lang].pack || !product.source.length)
        throw Error(product.id);
      return {
        id: "products/" + product.id,
        title: product.name + product[lang].suffix,
        group: "products" as const,
        product,
        photo: "",
        Content: null,
        time: 0,
        portions: 0,
      };
    }),
  ];
}
export const ids = (lang: Lang) => [
  "",
  ...nav,
  ...entries(lang).map((e) => e.id),
];
for (const lang of languages) {
  const keys = Object.keys(ui[lang]) as (keyof typeof ui.mn)[];
  if (
    keys.some((k) => !ui.mn[k] || !ui.de[k]) ||
    new Set(ids(lang)).size !== ids(lang).length ||
    ids(lang).sort().join() !== ids("mn").sort().join()
  )
    throw Error("Translation mismatch " + lang);
}
