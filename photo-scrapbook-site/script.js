const starterPhotos = [
  { title: "The Smile That Stopped Time", date: "August 24, 2024", place: "Our Cozy Weekend Hideout", note: "Looking at you across the table and realizing I never want to be anywhere else.", category: "dates", src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1000&q=85" },
  { title: "Golden Hour Sunset Walk", date: "September 12, 2024", place: "Pacific Coast Beach", note: "Warm breeze, cold ocean waves touching our toes, and your hand in mine.", category: "adventures", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85" },
  { title: "Unstoppable Laughs & Ice Cream", date: "October 05, 2024", place: "Corner Gelato Shop", note: "A silly little afternoon that turned into one of my favorite memories.", category: "candid", src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=85" },
  { title: "Candlelight & Slow Conversations", date: "November 18, 2024", place: "Little Italian Bistro", note: "Hours felt like seconds, and I wished the evening would never end.", category: "dates", src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85" },
  { title: "Cozy Rainy Sunday Morning", date: "December 08, 2024", place: "A slow Sunday at home", note: "Hot tea, soft blankets, rain against the window, and nowhere else to be.", category: "sweet", src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85" },
  { title: "Starry Night Stroll", date: "January 14, 2025", place: "Hilltop Scenic Overlook", note: "City lights below us and a million stars above.", category: "adventures", src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85" }
];
const letters = [
  ["From my heart", "Open when you need a reminder", "Never forget how much light you bring into this world. You make ordinary days feel special just by being you."],
  ["Peace & comfort", "Open when you are tired", "Let your shoulders drop, close your eyes, and take a slow breath. You deserve rest and gentleness, too."],
  ["Always near", "Open when you miss me", "Close your eyes for five seconds and imagine a warm hug. I am cheering for you, wherever you are."],
  ["Reasons why", "Open when you need a smile", "Your laugh, your kindness, the way you notice little things—there are so many reasons I am glad you are you."]
];
const reasons = [
  ["Your infectious smile", "Even on a hard day, your smile makes the world feel a little lighter."],
  ["The way you listen", "You make people feel seen, heard, and safe to be themselves."],
  ["Your comforting warmth", "Being around you feels like finding a cozy place to land."],
  ["How you love kindly", "You bring patience and care to the little things that matter."],
  ["Our spontaneous adventures", "The unplanned detours always become stories we tell again."],
  ["You are wonderfully you", "Your mix of courage, humor, and heart is one of a kind."]
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const photoInput = $("#photo-file");
const photoGrid = $("#photo-grid");
const toast = $("#toast");
let photos = [...starterPhotos];
let currentFilter = "all";
let slideIndex = 0;
let toastTimer;

function say(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function renderPhotos() {
  const visible = photos.filter(photo => currentFilter === "all" || (currentFilter === "favorite" ? photo.favorite : photo.category === currentFilter));
  photoGrid.replaceChildren();
  visible.forEach(photo => {
    const card = document.createElement("article");
    card.className = "photo-card";
    const imageWrap = document.createElement("div");
    imageWrap.className = "photo-image-wrap";
    const image = document.createElement("img");
    image.className = "photo-image";
    image.src = photo.src;
    image.alt = photo.title;
    image.loading = "lazy";
    image.onerror = () => {
      image.remove();
      const fallback = document.createElement("div");
      fallback.className = "photo-fallback";
      fallback.textContent = "♥";
      imageWrap.prepend(fallback);
    };
    const favorite = document.createElement("button");
    favorite.className = `favorite-button${photo.favorite ? " is-favorite" : ""}`;
    favorite.type = "button";
    favorite.textContent = photo.favorite ? "♥" : "♡";
    favorite.setAttribute("aria-label", photo.favorite ? "Remove from favorites" : "Add to favorites");
    favorite.addEventListener("click", () => { photo.favorite = !photo.favorite; renderPhotos(); });
    imageWrap.append(image, favorite);
    const copy = document.createElement("div");
    copy.className = "photo-copy";
    const meta = document.createElement("div");
    meta.className = "photo-meta";
    meta.textContent = `${photo.date || "A favorite day"}  ·  ${photo.place || "Together"}`;
    const title = document.createElement("h3");
    title.textContent = photo.title;
    const note = document.createElement("p");
    note.textContent = `“${photo.note || "A moment I want to remember."}”`;
    const story = document.createElement("button");
    story.className = "view-story";
    story.type = "button";
    story.textContent = "View memory →";
    story.addEventListener("click", () => openStory(photo));
    copy.append(meta, title, note, story);
    card.append(imageWrap, copy);
    photoGrid.append(card);
  });
  $("#memory-count").textContent = `${photos.length} Captured Memories`;
}

function openStory(photo) {
  const content = $("#story-content");
  content.replaceChildren();
  const image = document.createElement("img"); image.src = photo.src; image.alt = photo.title;
  const title = document.createElement("h2"); title.textContent = photo.title;
  const meta = document.createElement("p"); meta.textContent = `${photo.date || "A favorite day"} · ${photo.place || "Together"}`;
  const note = document.createElement("p"); note.textContent = photo.note || "A moment I want to remember.";
  content.append(image, title, meta, note);
  $("#story-dialog").showModal();
}

function renderLetters() {
  const grid = $("#letter-grid");
  letters.forEach(([label, prompt, message]) => {
    const card = document.createElement("article"); card.className = "letter-card"; card.tabIndex = 0; card.setAttribute("role", "button");
    const kicker = document.createElement("p"); kicker.className = "section-kicker"; kicker.textContent = label;
    const title = document.createElement("h3"); title.textContent = prompt;
    const preview = document.createElement("p"); preview.textContent = `“${message.slice(0, 45)}...”`;
    const instruction = document.createElement("small"); instruction.textContent = "Click to open this letter →";
    const open = () => { const name = $("#brand-name").textContent.replace("For ", ""); say(`A little note for ${name}: ${message}`); };
    card.addEventListener("click", open); card.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); } });
    card.append(kicker, title, preview, instruction); grid.append(card);
  });
}

function renderReasons() {
  const grid = $("#reason-grid");
  reasons.forEach(([titleText, message], index) => {
    const card = document.createElement("article"); card.className = `reason-card${index === 0 ? " revealed" : ""}`; card.tabIndex = 0; card.setAttribute("role", "button");
    const number = document.createElement("span"); number.className = "number"; number.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("h3"); title.textContent = titleText;
    const text = document.createElement("p"); text.textContent = index === 0 ? message : "Tap to reveal this sweet reason...";
    const reveal = () => { card.classList.add("revealed"); text.textContent = message; };
    card.addEventListener("click", reveal); card.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); reveal(); } });
    card.append(number, title, text); grid.append(card);
  });
}

function openPhotoPicker() { photoInput.click(); }
$("#upload-top").addEventListener("click", openPhotoPicker);
$("#upload-hero").addEventListener("click", openPhotoPicker);
$("#add-memory").addEventListener("click", openPhotoPicker);
$("#add-card").addEventListener("click", openPhotoPicker);
photoInput.addEventListener("change", event => {
  [...event.target.files].forEach(file => {
    if (!file.type.startsWith("image/")) return;
    photos.unshift({ title: file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "), date: new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }), place: "A new memory", note: "Add a little caption by customizing this card in the code.", category: "sweet", src: URL.createObjectURL(file) });
  });
  if (event.target.files.length) { currentFilter = "all"; $$(".filter-chip").forEach(button => button.classList.toggle("active", button.dataset.filter === "all")); renderPhotos(); say("Your new memories are on the page!"); }
  event.target.value = "";
});

$$('.filter-chip').forEach(button => button.addEventListener("click", () => {
  currentFilter = button.dataset.filter;
  $$('.filter-chip').forEach(chip => chip.classList.toggle("active", chip === button));
  renderPhotos();
}));
$$('.view-switch button').forEach(button => button.addEventListener("click", () => {
  $$('.view-switch button').forEach(item => item.classList.toggle("selected", item === button));
  photoGrid.classList.toggle("grid-view", button.dataset.view === "grid");
  photoGrid.classList.toggle("polaroid-view", button.dataset.view === "polaroid");
}));

const customizeDialog = $("#customize-dialog");
$("#customize-open").addEventListener("click", () => customizeDialog.showModal());
$("#anniversary-open").addEventListener("click", () => customizeDialog.showModal());
$$('[data-close]').forEach(button => button.addEventListener("click", () => button.closest("dialog").close()));
$("#customize-form").addEventListener("submit", event => {
  event.preventDefault();
  const name = $("#name-input").value.trim() || "My Beautiful Girl";
  const date = $("#date-input").value;
  const note = $("#note-input").value.trim();
  localStorage.setItem("scrapbookSettings", JSON.stringify({ name, date, note }));
  applySettings({ name, date, note });
  customizeDialog.close();
  say("Your dedication has been updated.");
});

function applySettings(settings) {
  const name = settings.name || "My Beautiful Girl";
  const date = settings.date || "2025-12-05";
  $("#brand-name").textContent = `For ${name}`;
  $("#eyebrow-name").textContent = name;
  $$(".person-name").forEach(element => element.textContent = name);
  if (settings.note) $(".letter-note").textContent = settings.note;
  $("#name-input").value = name;
  $("#date-input").value = date;
  $("#note-input").value = settings.note || "";
  updateTimer(date);
}

let anniversaryDate = "";
function updateTimer(dateString) {
  anniversaryDate = dateString;
  if (!dateString) { ["days", "hours", "minutes", "seconds"].forEach(id => $("#" + id).textContent = "—"); return; }
  const start = new Date(`${dateString}T00:00:00`);
  const tick = () => {
    let seconds = Math.max(0, Math.floor((Date.now() - start.getTime()) / 1000));
    const days = Math.floor(seconds / 86400); seconds %= 86400;
    const hours = Math.floor(seconds / 3600); seconds %= 3600;
    const minutes = Math.floor(seconds / 60); seconds %= 60;
    $("#days").textContent = days.toLocaleString(); $("#hours").textContent = String(hours).padStart(2, "0");
    $("#minutes").textContent = String(minutes).padStart(2, "0"); $("#seconds").textContent = String(seconds).padStart(2, "0");
  };
  tick();
}
setInterval(() => { if (anniversaryDate) updateTimer(anniversaryDate); }, 1000);

$("#reveal-all").addEventListener("click", () => { $$(".reason-card").forEach((card, index) => { card.classList.add("revealed"); card.querySelector("p").textContent = reasons[index][1]; }); });

function showSlide(index) {
  if (!photos.length) return;
  slideIndex = (index + photos.length) % photos.length;
  const photo = photos[slideIndex];
  $("#slide-image").src = photo.src; $("#slide-image").alt = photo.title; $("#slide-caption").textContent = photo.title;
}
$("#slideshow-open").addEventListener("click", () => { showSlide(0); $("#slideshow-dialog").showModal(); });
$("#slide-prev").addEventListener("click", () => showSlide(slideIndex - 1));
$("#slide-next").addEventListener("click", () => showSlide(slideIndex + 1));
$("#burst-button").addEventListener("click", () => {
  for (let i = 0; i < 18; i++) setTimeout(() => {
    const heart = document.createElement("span"); heart.className = "floating-heart"; heart.textContent = Math.random() > .5 ? "♥" : "♡";
    heart.style.left = `${Math.random() * 100}vw`; heart.style.fontSize = `${14 + Math.random() * 20}px`; document.body.append(heart); setTimeout(() => heart.remove(), 4200);
  }, i * 55);
});
$("#heart-toggle").addEventListener("click", event => {
  const paused = document.body.classList.toggle("hearts-paused");
  event.currentTarget.setAttribute("aria-label", paused ? "Resume floating hearts" : "Pause floating hearts");
  say(paused ? "Floating hearts paused." : "Floating hearts resumed.");
});

const audio = $("#audio-player");
$("#song-file").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;
  audio.src = URL.createObjectURL(file);
  $("#track-title").textContent = file.name.replace(/\.[^.]+$/, "");
  $("#track-subtitle").textContent = "Your song · playing from this device";
  audio.play().then(() => $("#play-button").textContent = "❚❚").catch(() => say("Press play when your song is ready."));
});
$("#play-button").addEventListener("click", async () => {
  if (!audio.src) { $("#song-file").click(); return; }
  if (audio.paused) { await audio.play(); $("#play-button").textContent = "❚❚"; }
  else { audio.pause(); $("#play-button").textContent = "▶"; }
});
audio.addEventListener("ended", () => $("#play-button").textContent = "▶");

try { applySettings(JSON.parse(localStorage.getItem("scrapbookSettings") || "{}")); }
catch { applySettings({}); }
renderPhotos(); renderLetters(); renderReasons();
