const toggle = document.querySelector<HTMLButtonElement>(".toggle")!;
function menu(open: boolean) {
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.onclick = () => menu(toggle.getAttribute("aria-expanded") !== "true");
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    menu(false);
    toggle.focus();
  }
});
const q = document.querySelector<HTMLInputElement>("#q");
if (q) {
  const status = document.querySelector<HTMLElement>("[role=status]")!;
  const update = () => {
    const value = q.value.trim().toLowerCase();
    let count = 0;
    for (const section of document.querySelectorAll<HTMLElement>(".block")) {
      const before = count;
      for (const a of section.querySelectorAll<HTMLElement>("[data-title]")) {
        const hay = (a.dataset.search || a.dataset.title || "").toLowerCase();
        a.hidden = !hay.includes(value);
        if (!a.hidden) count++;
      }
      section.hidden = count === before;
    }
    status.textContent = count
      ? status.dataset.count + " · " + count
      : status.dataset.none!;
    const query = q.value ? "?" + new URLSearchParams({ q: q.value }) : "";
    history.replaceState(null, "", location.pathname + query);
    document
      .querySelectorAll<HTMLAnchorElement>(".langs a")
      .forEach((a) => (a.search = query));
  };
  q.value = new URLSearchParams(location.search).get("q") || "";
  q.oninput = update;
  q.form!.onsubmit = (e) => {
    e.preventDefault();
    update();
  };
  q.form!.onreset = (e) => {
    e.preventDefault();
    q.value = "";
    update();
    q.focus();
  };
  update();
}

// Keep offscreen scenes idle. A manual pause persists when scrolling.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
for (const box of document.querySelectorAll<HTMLElement>(".scene")) {
  const video = box.querySelector("video")!;
  const button = box.querySelector("button")!;
  let enabled = !reduced.matches,
    visible = false;
  function reflect() {
    const playing = !video.paused;
    box.classList.toggle("playing", playing);
    button.setAttribute(
      "aria-label",
      playing ? button.dataset.pause! : button.dataset.play!,
    );
  }
  function sync() {
    if (!enabled || !visible || document.hidden) {
      video.pause();
      return;
    }
    if (!video.src) video.src = video.dataset.src!;
    video.muted = true;
    video.play().catch(reflect);
  }
  video.onplaying = video.onpause = reflect;
  video.onerror = () => {
    button.hidden = true;
  };
  button.hidden = false;
  button.onclick = () => {
    enabled = video.paused;
    box.classList.toggle("paused", !enabled);
    sync();
  };
  reduced.addEventListener("change", () => {
    enabled = !reduced.matches;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(box);
}
const filters = document.querySelectorAll<HTMLButtonElement>("[data-person]");
function filter(person: string) {
  for (const b of filters)
    b.setAttribute("aria-pressed", String(b.dataset.person === person));
  for (const section of document.querySelectorAll<HTMLElement>(".feed")) {
    for (const item of section.querySelectorAll<HTMLElement>(".tile")) {
      item.hidden =
        person !== "all" && !item.dataset.people!.split(" ").includes(person);
    }
    section.hidden = !section.querySelector(".tile:not([hidden])");
  }
  const query = person === "all" ? "" : "?person=" + person;
  const target =
    location.hash && document.getElementById(location.hash.slice(1));
  history.replaceState(
    null,
    "",
    location.pathname + query + (target && !target.hidden ? location.hash : ""),
  );
  document.querySelectorAll<HTMLAnchorElement>(".langs a").forEach((a) => {
    a.search = query;
    a.hash = location.hash;
  });
}
if (filters.length) {
  const selected = new URLSearchParams(location.search).get("person");
  filter(
    Array.from(filters).find((b) => b.dataset.person === selected)?.dataset
      .person || "all",
  );
  filters.forEach((b) => (b.onclick = () => filter(b.dataset.person!)));
}
// Click-to-play privacy-enhanced YouTube Shorts embed (no cookies until clicked).
for (const link of document.querySelectorAll<HTMLAnchorElement>(
  "a.cover[data-yt]",
)) {
  link.onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
      return;
    const id = link.dataset.yt;
    if (!id) return;
    e.preventDefault();
    const box = document.createElement("div");
    box.className = "cover player";
    const frame = document.createElement("iframe");
    frame.src =
      "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(id) +
      "?autoplay=1&rel=0&playsinline=1";
    frame.title = link.dataset.ytLabel || "YouTube Short";
    frame.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    frame.allowFullscreen = true;
    box.append(frame);
    link.replaceWith(box);
  };
}
