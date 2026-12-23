// The labels below come from the supplied December 2026 calendar image.
const posts = [
  { date: "2026-12-06", platform: "Instagram", title: "Group introduction!", type: "Campaign post", url: "https://www.instagram.com/p/Dgn_BDNkXco/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", thumbnail: "/assets/team-cover.webp" },
  { date: "2026-12-06", platform: "TikTok", title: "Group introduction!", type: "Campaign post", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7716338699872521490?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-06", platform: "YouTube", title: "Group introduction!", type: "Community post", url: "https://youtube.com/post/Ugkx7_lZN9is19AnPt3rshF8lxJAfKxeQkY_?si=e91ELvYe1cdwlOK1" },
  { date: "2026-12-07", platform: "Instagram", title: "Kiana introduction", type: "Team introduction", url: "https://www.instagram.com/p/DgqhyIkh57w/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", thumbnail: "/assets/kiana.webp" },
  { date: "2026-12-07", platform: "TikTok", title: "Kiana introduction", type: "Team introduction", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7716736665447943442?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-07", platform: "YouTube", title: "Kiana introduction", type: "Community post", url: "https://youtube.com/post/UgkxklIrN0p_3mnobsJYHa9t6R_6hythBm3e?si=UpCynMuTeHtw3yJ_" },
  { date: "2026-12-08", platform: "Instagram", title: "Alyssa introduction", type: "Team introduction", url: "https://www.instagram.com/p/Dgs2-aPhyao/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", thumbnail: "/assets/alyssa.webp" },
  { date: "2026-12-08", platform: "TikTok", title: "Alyssa introduction", type: "Team introduction", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7717110964260293896?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-08", platform: "YouTube", title: "Alyssa introduction", type: "Community post", url: "https://youtube.com/post/UgkxPApc3ZmCPkNYn9OonHDH1mbSBKJjaFsO?si=k2SLoTuGq4BRgU3k" },
  { date: "2026-12-09", platform: "Instagram", title: "Zachary introduction", type: "Team introduction", url: "https://www.instagram.com/p/DgvgHbMSdsR/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", thumbnail: "/assets/zachary.webp" },
  { date: "2026-12-09", platform: "TikTok", title: "Zachary introduction", type: "Team introduction", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7717488404262325512?is_from_webapp=1&sender_device=pc" },
  { date: "2026-12-09", platform: "YouTube", title: "Zachary introduction", type: "Community post", url: "https://youtube.com/post/UgkxGoungiVjBYmzLdlGszEYmX9CTgvb8NSz?si=j7Ug_lx-xhxEYLei" },
  { date: "2026-12-10", platform: "Instagram", title: "Deldar introduction", type: "Team introduction", url: "https://www.instagram.com/p/Dgyrv9yB1gu/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", thumbnail: "/assets/deldar.webp" },
  { date: "2026-12-10", platform: "TikTok", title: "Deldar introduction", type: "Team introduction", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7717870416085159176?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-10", platform: "YouTube", title: "Deldar introduction", type: "Community post", url: "https://youtube.com/post/UgkxiLs7Q70S-X_FL0iq_OZfAcsZcRvQdip3?si=hyeoZnV6b5GY5Zpj" },
  { date: "2026-12-11", platform: "Instagram", title: "Diana introduction", type: "Team introduction", url: "https://www.instagram.com/p/Dg1PH6PhKbq/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", thumbnail: "/assets/diana.webp" },
  { date: "2026-12-11", platform: "TikTok", title: "Diana introduction", type: "Team introduction", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7718214008678993159?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-11", platform: "YouTube", title: "Diana introduction", type: "Community post", url: "https://youtube.com/post/UgkxZ5aGQZAJw7c2NpKtnKUcnkrgtbCOyr7E?si=I8jY5Bj1vkB-olzm" },
  { date: "2026-12-12", platform: "Instagram", title: "Claire introduction", type: "Team introduction", url: "https://www.instagram.com/p/Dg21elDyU4f/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", thumbnail: "/assets/claire.webp" },
  { date: "2026-12-12", platform: "TikTok", title: "Claire introduction", type: "Team introduction", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7718474247978372370?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-12", platform: "YouTube", title: "Claire introduction", type: "Community post", url: "https://youtube.com/post/UgkxDjhHRELY04Ipx6ZV-O28WTzmP23E4Ro6?si=611CLIWsYJb4rp3a" },
  { date: "2026-12-13", platform: "Instagram", title: "What is Academic Burnout?", type: "Campaign post", url: "https://www.instagram.com/p/Dg5b3chEvsH/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", thumbnail: "/assets/research-cover.webp" },
  { date: "2026-12-13", platform: "TikTok", title: "What is Academic Burnout?", type: "Campaign post", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7718844753806150920?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-13", platform: "YouTube", title: "What is Academic Burnout?", type: "Community post", url: "https://youtube.com/post/Ugkx8ZcXpq6zaVCFbH9w__1kyBrn_ioVZT7F?si=62769EIiI4xHpVcx" },
  { date: "2026-12-14", platform: "Instagram", title: "What is our posting schedule?", type: "Campaign post", url: "https://www.instagram.com/p/Dg88_S0EbY_/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", thumbnail: "/assets/calendar-cover.webp" },
  { date: "2026-12-14", platform: "TikTok", title: "What is our posting schedule?", type: "Campaign post", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7719344956812348680?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-14", platform: "YouTube", title: "What is our posting schedule?", type: "Community post", url: "https://youtube.com/post/Ugkxvx4UYxR2WIYZvV9BCD-FQhpuphvuV9f1?si=Bd4gsL2YnOafvsJD" },
  { date: "2026-12-15", title: "Preparation day + Daily Affirmation", type: "Campaign activity", description: "We were preparing, editing, and making videos and posts, and we posted our daily affirmation!" },
  { date: "2026-12-16", platform: "Instagram", title: "Life with them", type: "Video", url: "https://www.instagram.com/reel/DhF97yRBjr9/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==" },
  { date: "2026-12-16", platform: "TikTok", title: "Life with them", type: "Video", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/video/7720083438379879698?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-16", platform: "YouTube", title: "Life with them", type: "Short", url: "https://youtube.com/shorts/O0QyZ_bI-P0?si=gNpsVzjCc2uxht-h" },
  { date: "2026-12-17", title: "Preparation day + Daily Affirmation", type: "Campaign activity", description: "We were preparing, editing, and making videos and posts, and we posted our daily affirmation!" },
  { date: "2026-12-18", title: "Rest day + Daily Affirmation", type: "Campaign activity", description: "We took a mental health break, and we posted our daily affirmation!" },
  { date: "2026-12-19", title: "Preparation day + Daily Affirmation", type: "Campaign activity", description: "We were preparing, editing, and making videos and posts, and we posted our daily affirmation!" },
  { date: "2026-12-20", platform: "Instagram", title: "Risk and Protective Factors", type: "Campaign slideshow", url: "https://www.instagram.com/p/DhLLIugkfqM/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", thumbnail: "/assets/research-cover.webp" },
  { date: "2026-12-20", platform: "TikTok", title: "Risk and Protective Factors", type: "Campaign slideshow", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7721408320543690002?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-20", platform: "YouTube", title: "Risk and Protective Factors", type: "Community post", url: "https://youtube.com/post/UgkxAysDWQ4_b6fCzwgzIfngtNUqNoCQ-KYy?si=28W9y_zYDygsC4-u" },
  { date: "2026-12-21", platform: "Instagram", title: "Low battery study method", type: "Campaign slideshow", url: "https://www.instagram.com/p/DhOkbtGkhWu/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==" },
  { date: "2026-12-21", platform: "TikTok", title: "Low battery study method", type: "Campaign slideshow", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7721889441455049992?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-21", platform: "YouTube", title: "Low battery study method", type: "Community post", url: "https://youtube.com/post/UgkxPFC0U9uYXGilyX2aWQtbpchOYm8w0E54?si=HhDLGZcYX350KhM3" },
  { date: "2026-12-22", platform: "Instagram", title: "Protect Sleep, Food, Water, and Cleanliness", type: "Campaign slideshow", url: "https://www.instagram.com/p/DhRaO6dGu-J/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==" },
  { date: "2026-12-22", platform: "TikTok", title: "Protect Sleep, Food, Water, and Cleanliness", type: "Campaign slideshow", url: "https://www.tiktok.com/@realtalkunfiltered_hosa/photo/7722299864574397748?is_from_webapp=1&sender_device=pc&web_id=7710412975547418118" },
  { date: "2026-12-22", platform: "YouTube", title: "Protect Sleep, Food, Water, and Cleanliness", type: "Community post", url: "https://youtube.com/post/UgkxNLMeQEr-v0ng98YWCsc5ozXp-cIc0MKB?si=Fs74URpg5RcTI89H" },
  { date: "2026-12-23", title: "Meeting", type: "Campaign activity" },
  { date: "2026-12-25", title: "Details coming soon", type: "Campaign post" },
  { date: "2026-12-31", title: "Details coming soon", type: "Campaign post" },
];

const calendarIcons = new Map([
  ["2026-12-06", "/assets/calendar-icons/dec-06.png"],
  ["2026-12-07", "/assets/calendar-icons/dec-07.png"],
  ["2026-12-08", "/assets/calendar-icons/dec-08.png"],
  ["2026-12-09", "/assets/calendar-icons/dec-09.png"],
  ["2026-12-10", "/assets/calendar-icons/dec-10.png"],
  ["2026-12-11", "/assets/calendar-icons/dec-11.png"],
  ["2026-12-12", "/assets/calendar-icons/dec-12.png"],
  ["2026-12-13", "/assets/calendar-icons/dec-13.png"],
  ["2026-12-14", "/assets/calendar-icons/dec-14.png"],
  ["2026-12-15", "/assets/calendar-icons/dec-15.png"],
  ["2026-12-16", "/assets/calendar-icons/dec-16.png"],
  ["2026-12-17", "/assets/calendar-icons/dec-17.png"],
  ["2026-12-18", "/assets/calendar-icons/dec-18.png"],
  ["2026-12-19", "/assets/calendar-icons/dec-19.png"],
  ["2026-12-20", "/assets/calendar-icons/dec-20.png"],
  ["2026-12-21", "/assets/calendar-icons/dec-21.png"],
  ["2026-12-23", "/assets/calendar-icons/dec-23.png"],
  ["2026-12-25", "/assets/calendar-icons/dec-25.png"],
  ["2026-12-31", "/assets/calendar-icons/dec-31.png"],
]);

const monthLabel = document.querySelector("#calendar-month");
const daysContainer = document.querySelector("#calendar-days");
const selectedDateLabel = document.querySelector("#selected-date");
const dayPostsContainer = document.querySelector("#day-posts");
const previousMonthButton = document.querySelector("#previous-month");
const nextMonthButton = document.querySelector("#next-month");

const today = new Date();
let displayedMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

const monthFormatter = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" });
const dateFormatter = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function postsForDate(date) {
  return posts.filter((post) => post.date === dateKey(date));
}

function platformIcon(platform) {
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("focusable", "false");

  const shapes = {
    instagram: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "5", fill: "none", stroke: "currentColor", "stroke-width": "2" }],
      ["circle", { cx: "12", cy: "12", r: "4", fill: "none", stroke: "currentColor", "stroke-width": "2" }],
      ["circle", { cx: "17.5", cy: "6.5", r: "1.25", fill: "currentColor" }],
    ],
    tiktok: [
      ["path", { d: "M19.6 6.7a4.8 4.8 0 0 1-3.8-4.1V2h-3.5v13.7a2.9 2.9 0 1 1-2.9-2.9c.2 0 .4 0 .6.1v-3.6a6.5 6.5 0 1 0 5.9 6.4V9.5a8.3 8.3 0 0 0 4.9 1.6V7.5c-.4 0-.8-.1-1.2-.2z", fill: "currentColor" }],
    ],
    youtube: [
      ["rect", { x: "2", y: "5", width: "20", height: "14", rx: "4", fill: "currentColor" }],
      ["path", { d: "m10 9 5 3-5 3z", fill: "var(--paper)" }],
    ],
  };
  const platformShapes = shapes[platform.toLowerCase()];
  if (!platformShapes) return null;

  platformShapes.forEach(([tagName, attributes]) => {
    const shape = document.createElementNS("http://www.w3.org/2000/svg", tagName);
    Object.entries(attributes).forEach(([name, value]) => shape.setAttribute(name, value));
    icon.append(shape);
  });
  return icon;
}

function renderPosts(date) {
  selectedDateLabel.textContent = dateFormatter.format(date);
  dayPostsContainer.replaceChildren();

  const matchingPosts = postsForDate(date);
  if (matchingPosts.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "schedule-empty";
    const message = document.createElement("p");
    message.textContent = "No posts are listed for this day.";
    const hint = document.createElement("p");
    hint.textContent = "Choose another day to browse the schedule.";
    emptyState.append(message, hint);
    dayPostsContainer.append(emptyState);
    return;
  }

  const postList = document.createElement("div");
  postList.className = "post-list";
  matchingPosts.forEach((post) => {
    const card = document.createElement("article");
    card.className = "post-card";
    const header = document.createElement("div");
    header.className = "post-card-header";
    const platform = document.createElement("span");
    platform.className = "platform-tag";
    if (post.platform) {
      const icon = platformIcon(post.platform);
      if (icon) platform.append(icon);
    }
    const platformName = document.createElement("span");
    platformName.textContent = post.platform || "Platform not listed";
    platform.append(platformName);
    header.append(platform);
    if (post.type) {
      const type = document.createElement("span");
      type.className = "post-type";
      type.textContent = post.type;
      header.append(type);
    }

    const title = document.createElement("h4");
    title.textContent = post.title;
    card.append(header, title);
    if (post.description) {
      const description = document.createElement("p");
      description.className = "post-description";
      description.textContent = post.description;
      card.append(description);
    }
    if (post.url) {
      const link = document.createElement("a");
      link.className = "post-link";
      link.href = post.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.append(document.createTextNode("View original post "));
      const arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      link.append(arrow);
      card.append(link);
    } else if (post.type !== "Campaign activity") {
      const pending = document.createElement("p");
      pending.className = "post-pending";
      pending.textContent = post.platform ? "Direct post link not added yet." : "Platform and direct post link not listed yet.";
      card.append(pending);
    }
    postList.append(card);
  });
  dayPostsContainer.append(postList);
}

function renderCalendar() {
  monthLabel.textContent = monthFormatter.format(displayedMonth);
  daysContainer.replaceChildren();

  const year = displayedMonth.getFullYear();
  const month = displayedMonth.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;

  for (let cell = 0; cell < cellCount; cell += 1) {
    const dayNumber = cell - firstWeekday + 1;
    if (dayNumber < 1 || dayNumber > daysInMonth) {
      const blank = document.createElement("span");
      blank.className = `calendar-empty-day calendar-tone-${(Math.floor(cell / 7) + cell % 7) % 2 ? "b" : "a"}`;
      blank.setAttribute("aria-hidden", "true");
      daysContainer.append(blank);
      continue;
    }

    const date = new Date(year, month, dayNumber);
    const datePosts = postsForDate(date);
    const calendarIcon = calendarIcons.get(dateKey(date));
    const publishedPosts = datePosts.filter((post) => post.type !== "Campaign activity");
    const dayButton = document.createElement("button");
    dayButton.className = `calendar-day calendar-tone-${(Math.floor(cell / 7) + cell % 7) % 2 ? "b" : "a"}`;
    dayButton.type = "button";
    const number = document.createElement("span");
    number.className = "day-number";
    number.textContent = String(dayNumber).padStart(2, "0");
    dayButton.append(number);
    if (datePosts.length) {
      const preview = document.createElement("span");
      preview.className = "day-post-preview";
      preview.textContent = datePosts[0].title;
      dayButton.append(preview);
      if (datePosts.length > 1) {
        const count = document.createElement("span");
        count.className = "day-post-count";
        count.textContent = `+${datePosts.length - 1} more`;
        dayButton.append(count);
      }
    }
    if (calendarIcon) {
      const icon = document.createElement("img");
      icon.className = "calendar-day-icon";
      icon.src = calendarIcon;
      icon.alt = "";
      icon.loading = "lazy";
      dayButton.append(icon);
    }
    dayButton.setAttribute("aria-label", `${dateFormatter.format(date)}${publishedPosts.length ? `, ${publishedPosts.length} ${publishedPosts.length === 1 ? "post" : "posts"}` : ""}`);
    dayButton.setAttribute("aria-pressed", String(dateKey(date) === dateKey(selectedDate)));
    if (publishedPosts.length) dayButton.classList.add("has-posts");
    if (dateKey(date) === dateKey(today)) dayButton.classList.add("is-today");
    dayButton.addEventListener("click", () => {
      selectedDate = date;
      renderCalendar();
      renderPosts(selectedDate);
    });
    daysContainer.append(dayButton);
  }
}

function changeMonth(offset) {
  displayedMonth = new Date(displayedMonth.getFullYear(), displayedMonth.getMonth() + offset, 1);
  selectedDate = new Date(displayedMonth.getFullYear(), displayedMonth.getMonth(), 1);
  renderCalendar();
  renderPosts(selectedDate);
}

async function renderLastUpdated() {
  const updatedLabel = document.querySelector("#calendar-last-updated");
  try {
    const response = await fetch(
      "https://api.github.com/repos/realtalkunfilteredhosa-crypto/realtalkunfilteredhosa-crypto.github.io/commits?path=assets%2Fcontent-calendar.js&per_page=1",
      { headers: { Accept: "application/vnd.github+json" }, cache: "no-store" },
    );
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);

    const commits = await response.json();
    const updatedAt = commits[0]?.commit?.committer?.date ?? commits[0]?.commit?.author?.date;
    if (!updatedAt) throw new Error("No calendar data update date was found");

    const updatedDate = new Date(updatedAt);
    updatedLabel.dateTime = updatedDate.toISOString();
    updatedLabel.textContent = new Intl.DateTimeFormat("en", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(updatedDate);
  } catch (error) {
    console.error("Could not load the content calendar's last-updated date.", error);
    updatedLabel.textContent = "Date unavailable";
  }
}

previousMonthButton.addEventListener("click", () => changeMonth(-1));
nextMonthButton.addEventListener("click", () => changeMonth(1));
renderCalendar();
renderPosts(selectedDate);
renderLastUpdated();
