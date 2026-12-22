// Shows how many visitors a page has had, at the bottom of the page.
// Each browser counts once per page. The totals are kept by Abacus (abacus.jasoncameron.dev);
// only the page's name is sent. If the service can't be reached, nothing is shown.
(async () => {
  const LIVE = "raminsafaeian.github.io";
  const API = "https://abacus.jasoncameron.dev";
  const path = location.pathname.replace(/index\.html$/, "").replace(/\.html$/, "");

  // Counter names allow 64 characters, so long paths keep their end plus a short hash of the whole.
  let hash = 5381;
  for (const c of path) hash = (hash * 33 + c.charCodeAt(0)) >>> 0;
  const slug = path.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "home";
  const url = (action) => `${API}/${action}/${LIVE}/${slug.slice(-50)}-${hash.toString(36)}`;

  const flag = `visited:${path}`;
  let seen = false;
  try { seen = localStorage.getItem(flag) !== null; } catch {}

  try {
    // Copies of the site, such as a local preview, read the count without adding to it.
    const readOnly = seen || location.hostname !== LIVE;
    let res = await fetch(url(readOnly ? "get" : "hit"), { referrerPolicy: "no-referrer" });
    if (res.status === 404 && location.hostname === LIVE) res = await fetch(url("hit"), { referrerPolicy: "no-referrer" });
    if (!res.ok) return;
    const { value } = await res.json();
    if (!Number.isFinite(value)) return;
    if (location.hostname === LIVE) try { localStorage.setItem(flag, "1"); } catch {}

    const footer = document.createElement("footer");
    footer.textContent = `${value.toLocaleString("en")} ${value === 1 ? "visitor" : "visitors"}`;
    footer.style.cssText = "margin:0 5vw;padding:18px 0;border-top:1px solid rgba(128,128,128,.35);font:13px/20px Arial,Helvetica,sans-serif;text-align:center;opacity:.75";
    document.body.append(footer);
  } catch {}
})();
