// 手機版選單
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", false);
  })
);

// 作品篩選
const filters = document.querySelectorAll(".filter");
const cases = document.querySelectorAll(".case");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    cases.forEach((c) => {
      const tags = c.dataset.tags.split(" ");
      c.classList.toggle("is-hidden", f !== "all" && !tags.includes(f));
    });
    document.querySelectorAll(".work__sub").forEach((sub) => {
      const tags = (sub.dataset.tags || "").split(" ");
      sub.classList.toggle("is-hidden", f !== "all" && !tags.includes(f));
    });
  })
);

// 捲動進場動畫
const revealTargets = document.querySelectorAll(".section__head, .case, .stat, .timeline__item, .skill-group, .city, .offclock figure, .contact__inner");
revealTargets.forEach((el) => el.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}

document.getElementById("year").textContent = new Date().getFullYear();

// 捲動後導覽列加底線
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 獨立頁面（Resume、各個 case study）：網址是 #resume 或 #case-xxx 時只顯示該頁
const views = document.querySelectorAll(".view");
const navResume = document.querySelector('.nav__links a[href="#resume"]');
function route() {
  const id = location.hash.slice(1);
  const target = id && document.getElementById(id);
  const isView = !!(target && target.classList.contains("view"));
  const was = document.body.classList.contains("has-view");
  views.forEach((v) => v.classList.toggle("is-active", isView && v === target));
  document.body.classList.toggle("has-view", isView);
  if (navResume) navResume.classList.toggle("is-current", id === "resume");
  if (isView) {
    window.scrollTo({ top: 0, behavior: "instant" });
  } else if (was || id) {
    if (target) target.scrollIntoView({ behavior: was ? "instant" : "smooth" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }
}
window.addEventListener("hashchange", route);
route();

// 點 email：複製信箱並顯示提示（同時照常開啟郵件程式）
const emailLink = document.querySelector(".contact__email");
if (emailLink) {
  emailLink.addEventListener("click", () => {
    const email = emailLink.dataset.email;
    const done = () => {
      emailLink.textContent = "Copied ✓";
      emailLink.classList.add("is-copied");
      setTimeout(() => { emailLink.textContent = email; emailLink.classList.remove("is-copied"); }, 2000);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(done).catch(() => {});
  });
}
