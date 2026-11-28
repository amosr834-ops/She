const starterPhotos = [
  { title: "My Favorite Kind of Day", date: "From our 2026 album", place: "Everywhere with you", note: "You make even the simplest moment feel like something I want to keep forever.", category: "sweet", src: "album-assets-all/photo-01.jpg" },
  { title: "Sunshine Looks Good on Us", date: "From our 2026 album", place: "A day to remember", note: "Your smile could brighten every ordinary afternoon.", category: "candid", src: "album-assets-all/photo-02.jpg" },
  { title: "A Bright Little Adventure", date: "May 05, 2026", place: "Out in the sunshine", note: "A happy little moment, bright outfit and an even brighter smile.", category: "adventures", src: "album-assets-all/photo-03.jpg" },
  { title: "Caught in My Best Light", date: "From our 2026 album", place: "A colorful little memory", note: "I love the joy in your face and the way you make every scene yours.", category: "sweet", src: "album-assets-all/photo-04.jpg" },
  { title: "The Smile I Never Get Tired Of", date: "From our 2026 album", place: "A moment with you", note: "If I could bottle one feeling, it would be the happiness this smile gives me.", category: "sweet", src: "album-assets-all/photo-05.jpg" },
  { title: "My Soft Place to Land", date: "From our 2026 album", place: "A peaceful moment", note: "You bring comfort just by being near.", category: "sweet", src: "album-assets-all/photo-06.jpg" },
  { title: "Poolside Happiness", date: "From our 2026 album", place: "A cool summer escape", note: "Every splash of fun feels sweeter when I am thinking of you.", category: "adventures", src: "album-assets-all/photo-07.jpg" },
  { title: "Poolside Summer Feeling", date: "June 07, 2026", place: "A cool afternoon by the pool", note: "The kind of carefree moment I wish we could replay forever.", category: "sweet", src: "album-assets-all/photo-08.jpg" },
  { title: "Our Very Own Message", date: "June 15, 2026", place: "A cheerful neighborhood stop", note: "You turned an ordinary street corner into a memory worth keeping.", category: "candid", src: "album-assets-all/photo-09.jpg" },
  { title: "The Way You Glow", date: "From our 2026 album", place: "One more beautiful memory", note: "The world looks warmer whenever you are in it.", category: "sweet", src: "album-assets-all/photo-10.jpg" },
  { title: "A Moment Full of Heart", date: "From our 2026 album", place: "A favorite memory", note: "This one makes me think of the small moments that mean everything.", category: "dates", src: "album-assets-all/photo-11.jpg" },
  { title: "My Favorite Adventure Partner", date: "From our 2026 album", place: "Out exploring together", note: "No matter where we go, having you beside me is my favorite part.", category: "adventures", src: "album-assets-all/photo-12.jpg" },
  { title: "Red Shirt, Golden Hearts", date: "August 08, 2026", place: "A day together", note: "Colorful, silly, and completely us.", category: "dates", src: "album-assets-all/photo-13.jpg" },
  { title: "You Make Me Laugh", date: "From our 2026 album", place: "A silly little moment", note: "Your laugh has always been my favorite sound.", category: "candid", src: "album-assets-all/photo-14.jpg" },
  { title: "Your Beautiful Energy", date: "From our 2026 album", place: "A bright day", note: "You bring so much life into everything around you.", category: "adventures", src: "album-assets-all/photo-15.jpg" },
  { title: "The Comfort of Us", date: "From our 2026 album", place: "A quiet together moment", note: "Being with you feels like finding home in another person.", category: "sweet", src: "album-assets-all/photo-16.jpg" },
  { title: "A Little Piece of Joy", date: "From our 2026 album", place: "A happy memory", note: "This picture feels like a tiny reminder of how much love there is in us.", category: "favorite", src: "album-assets-all/photo-17.jpg" },
  { title: "Forever in the Little Things", date: "From our 2026 album", place: "An ordinary moment made special", note: "It is the little things with you that become my biggest memories.", category: "dates", src: "album-assets-all/photo-18.jpg" },
  { title: "My Constant Reason to Smile", date: "From our 2026 album", place: "A favorite day", note: "You have a way of making happiness look effortless.", category: "favorite", src: "album-assets-all/photo-19.jpg" },
  { title: "A Frame Full of Love", date: "From our 2026 album", place: "A lovely captured moment", note: "Every version of us in this picture feels precious.", category: "sweet", src: "album-assets-all/photo-20.jpg" },
  { title: "Soft Light, Soft Heart", date: "From our 2026 album", place: "A calm and cozy moment", note: "A gentle memory of you that I will always hold close.", category: "sweet", src: "album-assets-all/photo-21.jpg" },
  { title: "Still My Favorite Person", date: "From our 2026 album", place: "Another day together", note: "No matter how many memories we make, you remain my favorite.", category: "favorite", src: "album-assets-all/photo-22.jpg" },
  { title: "Peaceful Moments with You", date: "From our 2026 album", place: "A quiet escape", note: "The calm in your eyes feels like the peace I find with you.", category: "adventures", src: "album-assets-all/photo-23.jpg" },
  { title: "A Beautiful Little Chapter", date: "From our 2026 album", place: "A memory worth keeping", note: "Another beautiful page in the story I never want to finish.", category: "dates", src: "album-assets-all/photo-24.jpg" },
  { title: "Nature and Your Kindness", date: "From our 2026 album", place: "Under the open sky", note: "You make the quietest places feel full of warmth.", category: "adventures", src: "album-assets-all/photo-25.jpg" },
  { title: "That Beautiful Smile", date: "October 18, 2026", place: "A quiet moment", note: "One look at this smile and even ordinary days feel special.", category: "sweet", src: "album-assets-all/photo-26.jpg" },
  { title: "One of Your Sweetest Looks", date: "From our 2026 album", place: "A candid favorite", note: "I love moments like this because they feel completely real.", category: "candid", src: "album-assets-all/photo-27.jpg" },
  { title: "Nature, Quiet, and Us", date: "October 18, 2026", place: "A peaceful outdoor escape", note: "Nothing fancy, just you, fresh air, and a moment I want to remember.", category: "adventures", src: "album-assets-all/photo-28.jpg" },
  { title: "One More Memory to Treasure", date: "From our 2026 album", place: "A moment captured from us", note: "I would keep a thousand moments like this just to remember how loved I am.", category: "dates", src: "album-assets-all/photo-29.jpg" },
  { title: "My Heart in a Photo", date: "From our 2026 album", place: "Our little world", note: "Every photo of you feels like a piece of the love I carry.", category: "favorite", src: "album-assets-all/photo-30.jpg" }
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

try { applySettings(JSON.parse(localStorage.getItem("scrapbookSettings") || "{}")); }
catch { applySettings({}); }
renderPhotos(); renderLetters(); renderReasons();
