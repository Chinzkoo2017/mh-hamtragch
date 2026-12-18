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
        a.hidden = !a.dataset.title!.toLowerCase().includes(value);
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
