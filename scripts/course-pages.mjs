import { courses, coursePath } from "../courses.mjs";
import { renderRoboticsContent } from "./robotics-content.mjs";
import { renderActivityContent } from "./activity-content.mjs";

const site = "https://snamarianapolis.nvhthanhthieunhidongnai.com";

function escape(value) {
  return String(value).replace(/[&<>"']/g, token => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[token]);
}

export function renderCoursePage(course, lang) {
  const vi = lang === "vi";
  const t = (v, e) => escape(vi ? v : e);
  const name = t(course.vi, course.en);
  const path = coursePath(course.id, lang);
  const home = "/?lang=" + lang;
  const register = home + "&amp;activity=" + course.id + "#register";
  const action = t("Đăng ký trải nghiệm", "Request a trial");
  const note = t("Đội tư vấn sẽ liên hệ để xác nhận lịch, lớp phù hợp và chi phí trải nghiệm.", "Our team will contact you to confirm the schedule, class and trial cost.");
  const outcome = t(course.outcomeVi, course.outcomeEn);
  const title = name + " | SNA CCA";
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${outcome}">
<link rel="canonical" href="${site + path}">
<link rel="alternate" hreflang="vi" href="${site + coursePath(course.id, "vi")}">
<link rel="alternate" hreflang="en" href="${site + coursePath(course.id, "en")}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${outcome}">
<meta property="og:url" content="${site + path}"><meta property="og:image" content="${site + course.image}">
<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/course-page.css?v=20261211c">
</head>
<body class="detail-page">
<header class="detail-nav"><div class="detail-shell">
  <a href="${home}#activities"><img src="/assets/logos/sna-official.png" alt="SNA Marianapolis" width="235" height="39"></a>
  <nav aria-label="${t("Điều hướng", "Navigation")}">
    <a href="${home}#activities">${t("Tất cả môn học", "All activities")}</a>
    <a class="detail-language" href="${coursePath(course.id, vi ? "en" : "vi")}" hreflang="${vi ? "en" : "vi"}" lang="${vi ? "en" : "vi"}">${vi ? "English" : "Tiếng Việt"}</a>
  </nav>
</div></header>
<main>
  <section class="detail-hero"><div class="detail-shell detail-split">
    <div><p class="detail-kicker">SNA CCA</p><h1>${name}</h1><p class="detail-lead">${outcome}</p>
    <a class="detail-cta" href="${register}">${action} <span aria-hidden="true">→</span></a></div>
    <img class="detail-image" src="${course.image}" alt="${name}" width="900" height="600" fetchpriority="high">
  </div></section>
  <section class="detail-shell detail-section">
    <div class="detail-facts">
      <div><span>${t("Độ tuổi", "Age range")}</span><strong>${t(course.ageVi, course.ageEn)}</strong></div>
      <div><span>${t("Thời lượng khóa", "Course duration")}</span><strong>${t(course.durationVi, course.durationEn)}</strong></div>
      <div><span>${t("Học phí khóa học", "Course tuition")}</span><strong>${course.price ? course.price + t(" / buổi", " / session") : t("Tư vấn xác nhận", "Confirm with our team")}</strong></div>
    </div>
    ${course.id === "robotics" ? renderRoboticsContent(lang, t) : renderActivityContent(course.id, lang, t)}
  </section>
  <section class="detail-shell detail-final"><div><h2>${action}</h2><p>${note}</p></div><a class="detail-cta" href="${register}">${action} <span aria-hidden="true">→</span></a></section>
</main>
<footer class="detail-shell detail-footer"><span>SNA Marianapolis · Biên Hòa Campus</span><a href="tel:+84779077508">+84 77 907 7508</a></footer>
</body></html>`;
}

export function findCoursePage(pathname) {
  for (const course of courses) {
    for (const lang of ["vi", "en"]) {
      const path = coursePath(course.id, lang);
      if (pathname === path || pathname === path.slice(0, -1)) return { path, course, lang };
    }
  }
  return null;
}
