/* ================= EASY-TO-EDIT CONFIG ================= */
const CONFIG = {
  brand: "RH Nursing & Home Care",
  shortBrand: "RH Nursing",
  tagline: "Govt. Registered & Certified Home Nursing Service in BD",
  phoneText: "+880 1718-130453",
  phoneTel: "+880 1718-130453",
  whatsapp: "+880 1718-130453", // without +
  email: "mohammadakashahmed130@gmail.com",
  address: "House 184, Road 5, Kadamtali, Dhaka-1200, Bangladesh",
  singleVisitFrom: "৳800",
};

const AREAS = ["Gulshan", "Banani", "Dhanmondi", "Uttara", "Mirpur", "Mohammadpur", "Bashundhara", "Badda", "Other"];
const SHIFTS = ["On-Call / Single Visit", "12-Hr Day", "12-Hr Night", "24-Hr Live-In"];
const CATEGORIES = ["All Services", "Clinical Nursing", "Patient & Elderly Care", "Therapy & Equipment"];

const SERVICES = [
  { cat: "Clinical Nursing", icon: "🩺", title: "Home Nursing Care (Diploma / BSc Nurse)",
    tasks: ["IV cannulation", "IM / IV injection", "NG tube feeding", "Catheter care", "Surgical wound dressing", "Vital signs monitoring"] },
  { cat: "Clinical Nursing", icon: "🫀", title: "ICU / CCU & Critical Care Setup at Home",
    tasks: ["Ventilator / BiPAP support", "Oxygen therapy", "Cardiac monitor handling", "24/7 critical care nursing"] },
  { cat: "Patient & Elderly Care", icon: "👵", title: "Elderly & Dementia Care",
    tasks: ["Daily hygiene", "Mobility support", "Companionship", "Alzheimer's / Parkinson's care", "Medication management"] },
  { cat: "Clinical Nursing", icon: "🏥", title: "Post-Surgery & Stroke Recovery Care",
    tasks: ["Bedsores prevention", "Post-op monitoring", "Assisted mobility", "Vitals charting"] },
  { cat: "Patient & Elderly Care", icon: "🤝", title: "Patient Attendant / Ward Boy & Ayah",
    tasks: ["12-hour bedside assistance", "24-hour bedside assistance", "Hospital & home support", "Male & female attendants"] },
  { cat: "Patient & Elderly Care", icon: "👶", title: "Mother & Newborn Baby Care",
    tasks: ["Post-natal mother care", "Certified nanny support", "Infant feeding care", "Infant hygiene care"] },
  { cat: "Therapy & Equipment", icon: "🏋️", title: "Physiotherapy at Home",
    tasks: ["Paralysis & stroke rehab", "Arthritis management", "Frozen shoulder", "Orthopedic recovery sessions"] },
  { cat: "Therapy & Equipment", icon: "🛏️", title: "Medical Equipment Rental & Sale",
    tasks: ["Oxygen concentrator & cylinder", "Hospital bed", "Suction machine", "Nebulizer", "Wheelchair"] },
];

const PLANS = [
  { name: "On-Call / Single Visit Nursing", best: "Best for injections, dressing, catheter / NG tube change",
    price: "Starting from " + CONFIG.singleVisitFrom, unit: "per visit", shift: "On-Call / Single Visit", popular: false,
    features: ["Nurse arrives within hours", "Injection & IV administration", "Wound dressing", "Catheter / NG tube change"] },
  { name: "12-Hour Day or Night Shift", best: "Dedicated nurse / attendant for day or night monitoring",
    price: "Custom rates", unit: "daily / monthly packages", shift: "12-Hr Day", popular: true,
    features: ["Dedicated verified nurse or attendant", "Regular vitals charting", "Medication schedule support", "Free replacement guarantee"] },
  { name: "24-Hour Full-Time Live-In Care", best: "Complete round-the-clock nursing & patient care",
    price: "Custom rates", unit: "monthly packages", shift: "24-Hr Live-In", popular: false,
    features: ["Shift rotation of verified staff", "Continuous patient monitoring", "Doctor-supervised care plan", "Daily family updates"] },
];

const TEAM = [
  { name: "Senior Staff Nurse", qual: "BSc in Nursing", exp: "9 yrs", spec: "Post-operative & wound care", ini: "SN" },
  { name: "Certified ICU Nurse", qual: "Diploma in Nursing, ICU Certified", exp: "7 yrs", spec: "Ventilator, BiPAP & cardiac monitoring", ini: "IC" },
  { name: "Senior Physiotherapist", qual: "BSc in Physiotherapy", exp: "8 yrs", spec: "Stroke rehab & orthopedic recovery", ini: "PT" },
  { name: "Geriatric Care Nurse", qual: "Diploma in Nursing", exp: "6 yrs", spec: "Dementia, Parkinson's & elderly care", ini: "GN" },
];

const FAQS = [
  { q: "Are your caregivers background-checked?", a: "Yes. Every nurse and attendant goes through NID verification, police verification, certificate checks and reference checks before joining our team." },
  { q: "What if I am not satisfied with the assigned caregiver?", a: "We offer an instant staff replacement guarantee. Call our helpline and we arrange a replacement as quickly as possible at no extra cost." },
  { q: "How much do your services cost?", a: "Single-visit nursing starts from " + CONFIG.singleVisitFrom + " per visit. Shift and live-in rates depend on the patient's condition, so request a free quote and we will confirm the exact price upfront." },
  { q: "How fast can a nurse reach us in an emergency?", a: "Within Dhaka, we aim to deploy a verified nurse within 2-4 hours. For life-threatening emergencies, please call 999 or go to the nearest hospital first." },
  { q: "Do you provide services outside Dhaka?", a: "Yes, in selected major cities such as Chattogram, Gazipur and Narayanganj. Call us to confirm availability in your area." },
];

const TESTIMONIALS = [
  { name: "Farhana Rahman", area: "Dhanmondi, Dhaka", text: "After my father's bypass surgery, the nurse handled dressing and vitals perfectly. We felt completely safe leaving him at home." },
  { name: "Md. Kamal Hossain", area: "Uttara, Dhaka", text: "They arranged an oxygen concentrator and a night-shift nurse for my mother the same day. Very professional and caring." },
  { name: "Nusrat Jahan", area: "Mirpur, Dhaka", text: "The newborn care nanny was gentle and well trained. The replacement guarantee gave us real peace of mind." },
];

/* ================= HELPERS ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (id, cls = "ic") => `<svg class="${cls}"><use href="#i-${id}"/></svg>`;

/* ================= APPLY CONFIG ================= */
function applyConfig() {
  $$('[data-cfg="brand"]').forEach((e) => (e.textContent = CONFIG.brand));
  $$('[data-cfg="short-brand"]').forEach((e) => (e.textContent = CONFIG.shortBrand));
  $$('[data-cfg="tagline"]').forEach((e) => (e.textContent = CONFIG.tagline));
  $$('[data-cfg="phone-text"]').forEach((e) => (e.textContent = CONFIG.phoneText));
  $$('[data-cfg="email-text"]').forEach((e) => (e.textContent = CONFIG.email));
  $$('[data-cfg="address"]').forEach((e) => (e.textContent = CONFIG.address));
  $$('[data-cfg="phone-link"]').forEach((e) => (e.href = "tel:" + CONFIG.phoneTel));
  $$('[data-cfg="email-link"]').forEach((e) => (e.href = "mailto:" + CONFIG.email));
  $$('[data-cfg="wa-link"]').forEach((e) => (e.href = "https://wa.me/" + CONFIG.whatsapp));
  $("#year").textContent = new Date().getFullYear();
}

/* ================= FILL SELECTS ================= */
function fillSelects() {
  $$("[data-service-select]").forEach((s) => (s.innerHTML = SERVICES.map((x) => `<option>${esc(x.title)}</option>`).join("")));
  $$("[data-area-select]").forEach((s) => (s.innerHTML = AREAS.map((a) => `<option>${esc(a)}</option>`).join("")));
  $("#bookShift").innerHTML = SHIFTS.map((s) => `<option>${esc(s)}</option>`).join("");
  $("#bookShift").value = SHIFTS[1];
}

/* ================= SERVICES ================= */
let activeCat = CATEGORIES[0];
function renderTabs() {
  $("#tabs").innerHTML = CATEGORIES.map((c) => `<button class="tab ${c === activeCat ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
}
function renderServices() {
  const list = activeCat === CATEGORIES[0] ? SERVICES : SERVICES.filter((s) => s.cat === activeCat);
  $("#servicesGrid").innerHTML = list
    .map((s, i) => `
    <article class="svc" style="animation-delay:${i * 60}ms">
      <div class="svc-ic">${s.icon}</div>
      <h3>${esc(s.title)}</h3>
      <ul>${s.tasks.map((t) => `<li>${icon("check")}<span>${esc(t)}</span></li>`).join("")}</ul>
      <button class="btn btn-primary" data-book="${esc(s.title)}">Book This Service</button>
    </article>`).join("");
}
$("#tabs").addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]");
  if (!b) return;
  activeCat = b.dataset.cat;
  renderTabs();
  renderServices();
});

/* Book this service -> preselect + scroll */
function goBooking(service, shift) {
  if (service) $("#bookService").value = service;
  if (shift) $("#bookShift").value = shift;
  resetBooking();
  $("#booking").scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => $("#bookForm input[name=patient]").focus({ preventScroll: true }), 700);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-book]");
  if (b) goBooking(b.dataset.book);
  const p = e.target.closest("[data-plan-shift]");
  if (p) goBooking(SERVICES[0].title, p.dataset.planShift);
});

/* ================= PLANS / TEAM / TESTIMONIALS / FAQ ================= */
function renderPlans() {
  $("#plans").innerHTML = PLANS.map((p) => `
    <div class="plan reveal ${p.popular ? "pop" : ""}">
      ${p.popular ? '<span class="ribbon">MOST POPULAR</span>' : ""}
      <h3>${esc(p.name)}</h3>
      <p class="best">${esc(p.best)}</p>
      <div class="price"><b>${esc(p.price)}</b><span>${esc(p.unit)}</span></div>
      <ul>${p.features.map((f) => `<li>${icon("check")}<span>${esc(f)}</span></li>`).join("")}</ul>
      <button class="btn ${p.popular ? "btn-alert" : "btn-primary"}" data-plan-shift="${esc(p.shift)}">Get Exact Quote</button>
    </div>`).join("");
}
function renderTeam() {
  $("#team-grid").innerHTML = TEAM.map((m) => `
    <div class="member reveal">
      <div class="avatar">${esc(m.ini)}</div>
      <h3>${esc(m.name)}</h3>
      <p class="q">${esc(m.qual)}</p>
      <p class="exp">🏅 ${esc(m.exp)} experience</p>
      <p class="sp">${esc(m.spec)}</p>
      <span class="verified">${icon("badge")} Verified</span>
    </div>`).join("");
}
function renderTesti() {
  $("#testi").innerHTML = TESTIMONIALS.map((t) => `
    <div class="testi reveal">
      ${icon("quote", "qm")}
      <div class="stars">${icon("star").repeat(5)}</div>
      <p>${esc(t.text)}</p>
      <div class="who">
        <div class="av">${esc(t.name[0])}</div>
        <div><b>${esc(t.name)}</b><small>${icon("pin")} ${esc(t.area)}</small></div>
      </div>
    </div>`).join("");
}
function renderFaq() {
  $("#faqList").innerHTML = FAQS.map((f, i) => `
    <div class="faq-item ${i === 0 ? "open" : ""}">
      <button class="faq-q" aria-expanded="${i === 0}">${esc(f.q)} ${icon("chev", "ic-lg")}</button>
      <div class="faq-a"><p>${esc(f.a)}</p></div>
    </div>`).join("");
  $$(".faq-item").forEach((it) => syncFaq(it));
}
function syncFaq(item) {
  const a = $(".faq-a", item);
  a.style.maxHeight = item.classList.contains("open") ? a.scrollHeight + "px" : "0px";
}
$("#faqList").addEventListener("click", (e) => {
  const q = e.target.closest(".faq-q");
  if (!q) return;
  const item = q.parentElement;
  const willOpen = !item.classList.contains("open");
  $$(".faq-item").forEach((i) => { i.classList.remove("open"); $(".faq-q", i).setAttribute("aria-expanded", "false"); syncFaq(i); });
  if (willOpen) { item.classList.add("open"); q.setAttribute("aria-expanded", "true"); syncFaq(item); }
});
window.addEventListener("resize", () => $$(".faq-item.open").forEach(syncFaq));

function renderChips() {
  $("#areaChips").innerHTML = AREAS.filter((a) => a !== "Other").concat(["Gazipur", "Narayanganj", "Chattogram"]).map((a) => `<span>${esc(a)}</span>`).join("");
}

/* ================= QUICK FORMS (hero + modal) ================= */
$$("[data-quick]").forEach((form) => {
  const wrap = form.parentElement;
  const done = $(".quick-done", wrap);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    $("[data-quick-msg]", done).textContent = `Thank you, ${d.get("name")}. Our care coordinator will call you on ${d.get("phone")} shortly.`;
    form.hidden = true;
    done.hidden = false;
    form.reset();
  });
  const reset = $("[data-quick-reset]", done);
  if (reset) reset.addEventListener("click", () => { done.hidden = true; form.hidden = false; });
});

/* ================= MAIN BOOKING FORM ================= */
const bookForm = $("#bookForm"), bookDone = $("#bookDone");
function resetBooking() { bookDone.hidden = true; bookForm.hidden = false; }
bookForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(bookForm));
  const rows = [
    ["Patient", d.patient], ["Contact", d.phone], ["Age / Condition", d.condition || "Not provided"],
    ["Service", d.service], ["Shift", d.shift], ["Area", d.area], ["Notes", d.notes || "None"],
  ];
  $("#summary").innerHTML = rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  bookForm.hidden = true;
  bookDone.hidden = false;
  $("#bookCard").scrollIntoView({ behavior: "smooth", block: "center" });
});
$("#bookAgain").addEventListener("click", () => {
  const svc = $("#bookService").value, shift = $("#bookShift").value;
  bookForm.reset();
  $("#bookService").value = svc;
  $("#bookShift").value = shift;
  resetBooking();
});

/* ================= MODAL + DRAWER ================= */
const modal = $("#modal"), drawer = $("#drawer");
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-open-modal]")) {
    const mform = $("[data-quick]", modal), mdone = $(".quick-done", modal);
    mdone.hidden = true; mform.hidden = false;
    modal.classList.add("open");
  }
  if (e.target.closest("[data-close-modal]")) modal.classList.remove("open");
  if (e.target.closest("#burger")) drawer.classList.add("open");
  if (e.target.closest("[data-close-drawer]")) drawer.classList.remove("open");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { modal.classList.remove("open"); drawer.classList.remove("open"); }
});

/* ================= HEADER, ACTIVE NAV, REVEAL, COUNTERS ================= */
const header = $("#header");
window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 10), { passive: true });

const navLinks = $$("#nav a");
const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
const navObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => navObs.observe(s));

function animateCount(el) {
  const target = +el.dataset.count, suffix = el.dataset.suffix || "", dur = 1600, t0 = performance.now();
  (function tick(t) {
    const p = Math.min((t - t0) / dur, 1), v = Math.floor(target * (1 - Math.pow(1 - p, 3)));
    el.textContent = v.toLocaleString("en-US") + (p === 1 ? suffix : "");
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}
function initObservers() {
  const rev = new IntersectionObserver((entries, o) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); o.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + "ms"; rev.observe(el); });

  const cnt = new IntersectionObserver((entries, o) => {
    entries.forEach((en) => { if (en.isIntersecting) { animateCount(en.target); o.unobserve(en.target); } });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => cnt.observe(el));
}

/* ================= INIT ================= */
applyConfig();
fillSelects();
renderTabs();
renderServices();
renderPlans();
renderTeam();
renderTesti();
renderFaq();
renderChips();
initObservers();
