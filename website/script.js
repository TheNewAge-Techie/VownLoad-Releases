// Vidlora website — shared behaviour
document.addEventListener("DOMContentLoaded", () => {
  // Scroll reveal (matches the app's soft fade-in feel)
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Mark the current page in the top bar
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a[data-page]").forEach((a) => {
    if (a.dataset.page === page) a.classList.add("active");
  });

  // Download buttons: always point at the latest release assets
  const downloads = {
    android: "https://github.com/TheNewAge-Techie/Vidlora-Releases/releases/latest/download/vidlora-android-0.0.1.apk",
    windows: "https://github.com/TheNewAge-Techie/Vidlora-Releases/releases/latest/download/vidlora-windows-0.0.1.zip",
    linux: "https://github.com/TheNewAge-Techie/Vidlora-Releases/releases/latest/download/vidlora-linux-0.0.1.tar.gz",
  };
  document.querySelectorAll("[data-dl]").forEach((el) => {
    const url = downloads[el.dataset.dl];
    if (url) el.setAttribute("href", url);
  });
});
