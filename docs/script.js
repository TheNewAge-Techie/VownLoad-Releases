// VownLoad website — shared behaviour
document.addEventListener("DOMContentLoaded", () => {
  // Scroll reveal (matches the app's soft fade-in feel). Without an
  // observer (or with reduced motion) everything is shown immediately.
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if (!("IntersectionObserver" in window) || reduced) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  // Mobile menu (hamburger under the top bar)
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuToggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
    };
    menuToggle.addEventListener("click", () =>
      setOpen(menuToggle.getAttribute("aria-expanded") !== "true"),
    );
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => setOpen(false)),
    );
    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  // Mark the current page in the top bar
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a[data-page]").forEach((a) => {
    if (a.dataset.page === page) a.classList.add("active");
  });

  // Download buttons: resolve the newest release asset per platform, so the
  // links keep working when the version number in file names changes.
  const releasesApi =
    "https://api.github.com/repos/TheNewAge-Techie/VownLoad-Releases/releases/latest";
  const matchesPlatform = (name, platform) => {
    const lower = name.toLowerCase();
    if (platform === "android")
      return lower.startsWith("vowndload-android-") && lower.endsWith(".apk");
    if (platform === "windows")
      return lower.startsWith("vowndload-windows-") && lower.endsWith(".zip");
    if (platform === "linux")
      return (
        lower.startsWith("vowndload-linux-") &&
        (lower.endsWith(".tar.gz") || lower.endsWith(".tgz"))
      );
    return false;
  };
  const buttons = document.querySelectorAll("[data-dl]");
  if (buttons.length) {
    fetch(releasesApi, { headers: { Accept: "application/vnd.github+json" } })
      .then((res) => (res.ok ? res.json() : null))
      .then((release) => {
        const assets = Array.isArray(release?.assets) ? release.assets : [];
        buttons.forEach((el) => {
          const asset = assets.find((a) =>
            matchesPlatform(a.name || "", el.dataset.dl),
          );
          // Falls back to the releases page link already in the HTML.
          if (asset?.browser_download_url)
            el.setAttribute("href", asset.browser_download_url);
        });
      })
      .catch(() => {});
  }
});
