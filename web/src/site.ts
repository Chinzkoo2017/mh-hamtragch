import products from "./products.json";
import rawSocial from "./social.json";
import type { MarkdownInstance } from "astro";

export const season: "default" | "winter" = "winter";
export const ui = {
  mn: {
    festive: "2027 оны шинэ жилийн мэнд хүргэе!",
    holidayWish:
      "Шинэ 2027 ондоо эрүүл энх, аз жаргалтай байхыг хүсэн ерөөе.",
    reels: "Рийлс",
    recent: "Сүүлийн рийлүүд",
    posts: "Зурагт постууд",
    allReels: "Бүх рийл",
    watch: "Рийл үзэх",
    language: "Монгол хэлээр",
    couple: "Хамтдаа оройн хоолоо идэж буй хос",
    kitchen: "Эмээ гал тогоонд шөл аягалж байна",
    evening: "Эмээ, өвөө хоёр гэрийнхэнтэйгээ цай ууж байна",
    play: "Хөдөлгөөн тоглуулах",
    pause: "Хөдөлгөөн зогсоох",
    filter: "Дүрээр шүүх",
    all: "Бүгд",
    wife: "Эхнэр",
    husband: "Нөхөр",
    grandmaName: "Эмээ",
    grandpaName: "Өвөө",
    oma: "Эмээтэйгээ гал тогоонд орж, хамтдаа шөл хийцгээе.",
    opa: "Ээж, аавынхаа гэрт очихдоо юуг анзаарах вэ?",
    read: "Шөлний жор",
    family: "Манай гэр бүл",
    journal: "Гэр бүлийн тэмдэглэл",
    run: "Гүйлт",
    hike: "Явган аялал",
    signoff:
      "Манай гэр бүл гал тогоондоо туршсан жор, аялал болон хийх дуртай зүйлсийнхээ тухай монгол, герман хэлээр хуваалцдаг.",
    note: "Пост, рийлүүдийг YouTube, Facebook эсвэл Instagram дээр монгол хэлээр үзээрэй.",
    playShort: "YouTube дээр энд шууд тоглуулах",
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
      "Манай гэрийн аав гүйх дуртай. Бид сар бүр гэр бүлээрээ явган аялалд гардаг. Эмээ, өвөө хоёр ч заримдаа манай рийлд зочилдог.",
    minute: "мин",
    portions: "порц",
    menu: "Цэс",
    skip: "Агуулга руу очих",
    clear: "Цэвэрлэх",
    placeholder: "Нэр, орц, сэдвээр хайх",
    empty: "Илэрц олдсонгүй. Өөр үгээр хайгаарай.",
    results: "Илэрц",
    missing: "Хуудас олдсонгүй",
    pack: "Савлагаа",
    source: "Эх сурвалж",
    label: "Marine Health-ийн савлагааны зураг (англи шошго)",
    checked: "Шалгасан огноо",
    warning:
      "Савлагааны загвар өөрчлөгдөж болно. Найрлага, хэрэглэх заавар, анхааруулгыг өөрийн савлагааны шошгоос уншаарай.",
    more: "Бусад",
    habits: "Өдөр тутмын дадал",
    recipesLead: "Цөөн орцтой, гэртээ амархан хийх жорууд.",
    keepOn: "Дэлгэц унтраахгүй",
    print: "Хэвлэх",
    copy: "Холбоос хуулах",
    copied: "Холбоос хууллаа",
    copyFail: "Хуулж чадсангүй. Хаягийн мөрөөс хуулна уу.",
    tick: "Бэлдсэн орц, дууссан алхам дээрээ дарж тэмдэглээрэй.",
    moreRecipes: "Өөр жор",
    readNext: "Дараа нь унших",
    related: "Энэ жортой холбоотой рийл",
    lost: "Энэ хаягт хуудас алга. Доорхоос сонгож үргэлжлүүлээрэй.",
    personReels: "Рийлүүдийг үзэх",
    directory: "Marine Health бүтээгдэхүүний лавлах",
    back: "Буцах",
  },
  de: {
    festive: "Frohe Weihnachten und ein gutes neues Jahr 2027!",
    holidayWish:
      "Wir wünschen dir eine frohe Weihnachtszeit und ein gesundes neues Jahr 2027.",
    reels: "Reels",
    recent: "Neue Reels",
    posts: "Fotobeiträge",
    allReels: "Alle Reels",
    watch: "Reels ansehen",
    language: "Auf Mongolisch",
    couple: "Ein Paar beim gemeinsamen Abendessen",
    kitchen: "Oma füllt in der Küche Suppe in eine Schüssel",
    evening: "Oma und Opa trinken mit der Familie Tee",
    play: "Animation abspielen",
    pause: "Animation anhalten",
    filter: "Nach Person filtern",
    all: "Alle",
    wife: "Ehefrau",
    husband: "Ehemann",
    grandmaName: "Oma",
    grandpaName: "Opa",
    oma: "Komm mit in Omas Küche und koch mit uns eine Suppe.",
    opa: "Worauf kannst du beim Besuch deiner Eltern achten?",
    read: "Zum Suppenrezept",
    family: "Unsere Familie",
    journal: "Unser Familientagebuch",
    run: "Laufen",
    hike: "Wandern",
    signoff:
      "Wir teilen unsere Familienrezepte und erzählen auf Mongolisch und Deutsch von unseren Wanderungen und Hobbys.",
    note: "Auf YouTube, Facebook und Instagram findest du die Beiträge und Reels auf Mongolisch.",
    playShort: "YouTube-Short hier abspielen",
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
      "Papa geht gerne laufen. Einmal im Monat gehen wir als Familie wandern. Auch Oma und Opa sind manchmal in unseren Reels dabei.",
    minute: "Min.",
    portions: "Portionen",
    menu: "Menü",
    skip: "Zum Inhalt",
    clear: "Löschen",
    placeholder: "Nach Titel, Zutaten oder Thema suchen",
    empty: "Keine Treffer. Versuch es mit einem anderen Begriff.",
    results: "Treffer",
    missing: "Seite nicht gefunden",
    pack: "Verpackung",
    source: "Quelle",
    label: "Verpackungsbilder von Marine Health (englisches Etikett)",
    checked: "Geprüft am",
    warning:
      "Die Verpackung kann sich ändern. Lies die Inhaltsstoffe, Hinweise zur Anwendung und Warnhinweise auf deiner Packung.",
    more: "Mehr",
    habits: "Kleine Gewohnheiten",
    recipesLead: "Wenige Zutaten, leicht zu Hause nachzukochen.",
    keepOn: "Bildschirm anlassen",
    print: "Drucken",
    copy: "Link kopieren",
    copied: "Link kopiert",
    copyFail: "Kopieren nicht möglich. Kopiere die Adresse aus der Adresszeile.",
    tick: "Tippe Zutaten und Schritte an, sobald sie erledigt sind.",
    moreRecipes: "Weitere Rezepte",
    readNext: "Weiterlesen",
    related: "Passendes Reel zum Rezept",
    lost: "Unter dieser Adresse gibt es keine Seite. Wähle unten, wie es weitergeht.",
    personReels: "Reels ansehen",
    directory: "Marine Health im Überblick",
    back: "Zurück",
  },
};
export type Lang = keyof typeof ui;
export const languages: Lang[] = ["mn", "de"];
export const brand = "Эрүүл амьдралын хөтөч";
export const nav = [
  "recipes",
  "reels",
  "articles",
  "about",
  "products",
  "search",
] as const;
export const url = (lang: Lang, id: string) =>
  id ? "/" + lang + "/" + id + "/" : lang === "mn" ? "/" : "/de/";
export type SocialItem = {
  id: string;
  date: string;
  kind: "reel" | "post";
  fb?: string;
  ig?: string;
  yt?: string;
  /** Slug of the recipe this reel belongs to. */
  recipe?: string;
  people: string[];
  mn: { title: string; summary: string };
  de: { title: string; summary: string };
};
export const social = rawSocial as SocialItem[];
export function platforms(item: SocialItem) {
  const reel = item.kind === "reel";
  return [
    item.yt && {
      key: "yt",
      icon: "youtube" as const,
      label: "YouTube",
      href: "https://www.youtube.com/shorts/" + item.yt,
    },
    item.fb && {
      key: "fb",
      icon: "facebook" as const,
      label: "Facebook",
      href:
        "https://www.facebook.com/" +
        (reel ? "reel/" + item.fb + "/" : "photo.php?fbid=" + item.fb),
    },
    item.ig && {
      key: "ig",
      icon: "instagram" as const,
      label: "Instagram",
      href:
        "https://www.instagram.com/eruul.amidral.khutuch/" +
        (reel ? "reel/" : "p/") +
        item.ig +
        "/",
    },
  ].filter((p) => !!p);
}
export const topics = ["run", "hike"] as const;
type Meta = {
  topic?: (typeof topics)[number];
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
      const { title, group, time, portions, topic } = mod.frontmatter;
      if (
        !title ||
        (topic !== undefined &&
          (group !== "articles" || !topics.includes(topic))) ||
        !mod.rawContent().trim() ||
        (group === "recipes" && (!time || !portions))
      )
        throw Error(path);
      const plain = mod
        .rawContent()
        .replace(/[#*_`>\-\r\n]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      return {
        id: group + "/" + slug,
        title,
        group,
        topic,
        time,
        portions,
        Content: mod.Content,
        photo: time ? "/" + slug + ".webp" : "",
        product: null,
        search: [title, topic ? ui[lang][topic] : "", plain]
          .filter(Boolean)
          .join(" "),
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
        topic: undefined,
        product,
        photo: "",
        Content: null,
        time: 0,
        portions: 0,
        search: product.name + product[lang].suffix + " " + product[lang].pack,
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
