const episodes = [
  {
    number: "PREVIEW • LIVE",
    date: "Now Streaming",
    duration: "Official Preview",
    title: "Living Strength Ministries Podcast Preview",
    summary:
      "Real strength isn't just physical, and it isn't just spiritual—it's all of it, working together. Join host John E. Peterson as he introduces Series 1: Life, Faith & Fitness, anchored in Luke 2:52 (KJV) and Philippians 4:13.",
    status: "Live on YouTube",
    youtubeUrl: "https://www.youtube.com/watch?v=B2ZhPdeDxHE",
  },
  {
    number: "SERIES 1 • EP 01",
    date: "Upcoming",
    duration: "12–14 min",
    title: "Strength Starts Here",
    summary:
      "The three pillars of Life, Faith, and Fitness, and why they belong together—plus one small weekly challenge to start building lasting strength.",
    status: "Launch kit ready",
  },
  {
    number: "SERIES 1 • EP 02",
    date: "Upcoming",
    duration: "12–14 min",
    title: "Ordering Your Days",
    summary:
      "Guarding your first hour, choosing your 'big three,' and building in intentional rest.",
    status: "Series 1 planned",
  },
  {
    number: "SERIES 1 • EP 03",
    date: "Upcoming",
    duration: "12–14 min",
    title: "Faith for Monday Through Saturday",
    summary:
      "Living out your faith at work, at home, and in the middle of everyday worries.",
    status: "Series 1 planned",
  },
  {
    number: "SERIES 1 • EP 04",
    date: "Upcoming",
    duration: "12–14 min",
    title: "Honoring the Temple",
    summary:
      "Caring for the body God gave you through movement, rest, and nourishment, with grace instead of guilt.",
    status: "Series 1 planned",
  },
  {
    number: "SERIES 1 • EP 05",
    date: "Upcoming",
    duration: "12–14 min",
    title: "Strength for the Long Haul",
    summary:
      "How to keep going when the excitement fades, and how to start again after setbacks.",
    status: "Series 1 planned",
  },
];

const listEl = document.getElementById("episode-list");
if (listEl) {
  listEl.innerHTML = episodes
    .map(
      (ep) => `
      <article class="episode-card">
        <div>
          <div class="episode-meta">
            <span>${ep.number}</span>
            <span>•</span>
            <span>${ep.duration}</span>
            <span>•</span>
            <span>${ep.date}</span>
          </div>
          <h3>${ep.title}</h3>
          <p>${ep.summary}</p>
        </div>
        <div class="episode-actions">
          ${
            ep.youtubeUrl
              ? `<a class="btn btn-primary btn-sm" href="${ep.youtubeUrl}" target="_blank" rel="noopener">▶ Watch on YouTube</a>`
              : `<span class="badge" style="margin:0;">${ep.status}</span>`
          }
        </div>
      </article>
    `
    )
    .join("");
}

const form = document.getElementById("notify-form");
const emailInput = document.getElementById("notify-email");
const statusEl = document.getElementById("notify-status");

if (form && emailInput && statusEl) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email) return;
    statusEl.textContent = `Thanks! ${email} has been added for Series 1 launch updates.`;
    emailInput.value = "";
  });
}
