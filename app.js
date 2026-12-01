const episodes = [
  {
    id: "preview",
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
    id: "ep01",
    number: "SERIES 1 • EP 01",
    date: "Upcoming",
    duration: "12–14 min",
    title: "Strength Starts Here",
    summary:
      "The three pillars of Life, Faith, and Fitness, and why they belong together—plus one small weekly challenge to start building lasting strength.",
    status: "Launch kit ready",
    outline: {
      scripture: "Luke 2:52 (KJV) & Philippians 4:13",
      points: [
        "Why Body, Mind, and Spirit rise or fall together",
        "Building real vitality at any age (25 to 75+)",
        "Why small daily consistency beats perfection"
      ],
      challenge:
        "Pair one 10-minute physical movement with 5 minutes in Scripture every morning this week."
    }
  },
  {
    id: "ep02",
    number: "SERIES 1 • EP 02",
    date: "Upcoming",
    duration: "12–14 min",
    title: "Ordering Your Days",
    summary:
      "Guarding your first hour, choosing your 'big three,' and building in intentional rest.",
    status: "Series 1 planned",
    outline: {
      scripture: "Psalm 90:12 & Mark 1:35",
      points: [
        "Guard your first hour with prayer, water, and movement before screens",
        "Focus on your 'Big Three' priorities instead of a chaotic to-do list",
        "Treat intentional rest as part of biblical discipline, not laziness"
      ],
      challenge:
        "Write down tomorrow's 'Big Three' before bed and stay off your phone for the first 30 minutes awake."
    }
  },
  {
    id: "ep03",
    number: "SERIES 1 • EP 03",
    date: "Upcoming",
    duration: "12–14 min",
    title: "Faith for Monday Through Saturday",
    summary:
      "Living out your faith at work, at home, and in the middle of everyday worries.",
    status: "Series 1 planned",
    outline: {
      scripture: "Colossians 3:23 & Philippians 4:6–7",
      points: [
        "Integrity when nobody is watching—turning everyday work into service",
        "Practical midday resets for stress, anxiety, and mental spirals",
        "Bringing your best patience and strength home to family"
      ],
      challenge:
        "Set one 1:00 PM phone reminder each day for a 60-second breath, prayer, and attitude reset."
    }
  },
  {
    id: "ep04",
    number: "SERIES 1 • EP 04",
    date: "Upcoming",
    duration: "12–14 min",
    title: "Honoring the Temple",
    summary:
      "Caring for the body God gave you through movement, rest, and nourishment, with grace instead of guilt.",
    status: "Series 1 planned",
    outline: {
      scripture: "1 Corinthians 6:19–20",
      points: [
        "Movement as gratitude—simple, joint-friendly isometrics & walking anywhere",
        "Whole-food nourishment and hydration over short-lived fad diets",
        "Grace over guilt: resetting smoothly at your very next meal"
      ],
      challenge:
        "Upgrade one meal a day to whole foods and drink a full glass of water before your morning coffee."
    }
  },
  {
    id: "ep05",
    number: "SERIES 1 • EP 05",
    date: "Upcoming",
    duration: "12–14 min",
    title: "Strength for the Long Haul",
    summary:
      "How to keep going when the excitement fades, and how to start again after setbacks.",
    status: "Series 1 planned",
    outline: {
      scripture: "Galatians 6:9 & Isaiah 40:31",
      points: [
        "Why daily rhythms carry you when motivation fades",
        "Restarting small after travel, illness, or busy seasons without shame",
        "Walking together—the power of community and an accountability partner"
      ],
      challenge:
        "Text one friend or family member today and invite them for a walk or to listen to Series 1 together."
    }
  }
];

const listEl = document.getElementById("episode-list");
if (listEl) {
  listEl.innerHTML = episodes
    .map(
      (ep) => `
      <article class="episode-card">
        <div class="episode-top">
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
                : `<button type="button" class="btn btn-ghost outline-toggle" data-target="outline-${ep.id}" aria-expanded="false">Show Outline ▾</button>`
            }
          </div>
        </div>
        ${
          ep.outline
            ? `
          <div id="outline-${ep.id}" class="episode-outline" hidden>
            <div class="outline-box">
              <div class="outline-label">Scripture Anchor</div>
              <p>${ep.outline.scripture}</p>
            </div>
            <div class="outline-box">
              <div class="outline-label">Key Talking Points</div>
              <ul>${ep.outline.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
            </div>
            <div class="outline-box">
              <div class="outline-label">Weekly Challenge</div>
              <p>${ep.outline.challenge}</p>
            </div>
          </div>
        `
            : ""
        }
      </article>
    `
    )
    .join("");

  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".outline-toggle");
    if (!btn) return;
    const panel = document.getElementById(btn.dataset.target);
    if (!panel) return;
    const isHidden = panel.hasAttribute("hidden");
    if (isHidden) {
      panel.removeAttribute("hidden");
      btn.setAttribute("aria-expanded", "true");
      btn.textContent = "Hide Outline ▴";
    } else {
      panel.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "Show Outline ▾";
    }
  });
}

// Mobile Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isHidden = mobileMenu.hasAttribute("hidden");
    if (isHidden) {
      mobileMenu.removeAttribute("hidden");
      menuToggle.setAttribute("aria-expanded", "true");
    } else {
      mobileMenu.setAttribute("hidden", "");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.setAttribute("hidden", "");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Clean Click-to-Play Studio Video Player (hides YouTube branding & chrome until clicked)
const previewPlayer = document.getElementById("preview-player");
const playPreviewBtn = document.getElementById("play-preview-btn");
if (previewPlayer && playPreviewBtn) {
  playPreviewBtn.addEventListener("click", () => {
    const videoId = previewPlayer.dataset.videoId;
    if (!videoId) return;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1`;
    iframe.title = "Living Strength Ministries Podcast Preview — John E. Peterson";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    previewPlayer.innerHTML = "";
    previewPlayer.appendChild(iframe);
  });
}

// Launch Notification Form (local save + direct mailto confirmation for John's inbox)
const form = document.getElementById("notify-form");
const emailInput = document.getElementById("notify-email");
const statusEl = document.getElementById("notify-status");

if (form && emailInput && statusEl) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email) return;

    try {
      const saved = JSON.parse(localStorage.getItem("lsm_subscribers") || "[]");
      if (!saved.includes(email)) {
        saved.push(email);
        localStorage.setItem("lsm_subscribers", JSON.stringify(saved));
      }
    } catch (_) {}

    const subject = encodeURIComponent("Living Strength Ministries Podcast — Launch List Signup");
    const body = encodeURIComponent(
      `Hi John,\n\nPlease add my email (${email}) to the Living Strength Ministries Podcast launch notification list for Series 1.\n\nThank you!`
    );
    const mailtoHref = `mailto:john.peterson@livingstrengthministries.com?subject=${subject}&body=${body}`;

    statusEl.innerHTML = `Thanks! <strong>${email}</strong> is ready — <a href="${mailtoHref}">click here to send your confirmation directly to John's inbox</a>.`;
    emailInput.value = "";
  });
}
