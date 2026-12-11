import { courses, coursePath } from "../courses.mjs";

const site = "https://snamarianapolis.nvhthanhthieunhidongnai.com";
const lessons = {
  robotics: [
    ["LEGO WeDo và AIKIRO · 4–8 tuổi", "Ghép mô hình, sắp xếp các khối lệnh hoặc dùng bút và thẻ mã để điều khiển robot.", "LEGO WeDo and AIKIRO · Ages 4–8", "Build a model and guide the robot with coding blocks or a coding pen and cards."],
    ["Robo Kit · 9–14 tuổi", "Lắp động cơ và cảm biến, dùng Rogic để thử các lệnh tuần tự, điều kiện và vòng lặp.", "Robo Kit · Ages 9–14", "Assemble motors and sensors, then use Rogic to try sequences, conditions and loops."],
    ["AI Robo Kit · Từ 15 tuổi", "Dành cho học sinh đã có nền tảng. Các em thử điều khiển robot bằng Python hoặc khám phá nhận dạng hình ảnh.", "AI Robo Kit · Ages 15+", "For students with prior experience. Explore controlling robots with Python or try image recognition."]
  ],
  football: [
    ["Làm quen với bóng", "Tập dẫn, dừng và sút bóng ở cự ly phù hợp.", "Build ball control", "Practise dribbling, stopping and shooting at a manageable distance."],
    ["Phối hợp với đồng đội", "Tập chuyền bóng, di chuyển hỗ trợ và áp dụng luật qua trận đấu nhỏ.", "Play as a team", "Practise passing, moving into space and applying the rules in small-sided games."]
  ],
  basketball: [
    ["Kiểm soát bóng", "Tập dẫn bóng, chuyền và bắt bóng khi đứng yên rồi khi di chuyển.", "Handle the ball", "Practise dribbling, passing and catching, first in place and then on the move."],
    ["Tập lên rổ và phòng thủ", "Rèn bước chân lên rổ, tư thế phòng thủ và áp dụng trong các tình huống thi đấu.", "Try layups and defence", "Work on layup footwork and defensive stance, then apply them in game situations."]
  ],
  dance: [
    ["Bắt nhịp với âm nhạc", "Làm quen với nhịp, động tác cơ bản và cách nối từng đoạn nhảy.", "Find the beat", "Explore rhythm, basic moves and how to link them into a short sequence."],
    ["Hoàn thành bài nhảy nhóm", "Tập giữ đội hình, phối hợp động tác và biểu diễn bài nhảy cuối khóa.", "Perform as a group", "Practise formations and timing before sharing a group performance at the end of the course."]
  ],
  vovinam: [
    ["Làm quen với võ Việt", "Tập chào, tư thế và các động tác cơ bản theo hướng dẫn của huấn luyện viên.", "Get to know Vietnamese martial arts", "Learn class etiquette, basic stances and movements with a coach."],
    ["Tự vệ và té ngã an toàn", "Tập phản xạ, giữ thăng bằng và những kỹ thuật tự vệ phù hợp với trình độ.", "Practise self-defence and safe falling", "Develop balance and reactions through level-appropriate self-defence drills."]
  ],
  taekwondo: [
    ["Tư thế và đòn chân", "Rèn thăng bằng, cách di chuyển và các đòn chân cơ bản.", "Stances and kicks", "Develop balance and footwork while practising basic kicks."],
    ["Quyền và đối kháng có hướng dẫn", "Tập bài quyền và làm quen với các bài đối kháng phù hợp với cấp độ.", "Forms and guided sparring", "Practise poomsae and try sparring drills suited to the student’s level."]
  ],
  karate: [
    ["Kỹ thuật nền tảng", "Tập tư thế, đòn tay và đòn chân trong các bài Kihon.", "Build the foundations", "Practise stances, hand techniques and kicks through Kihon drills."],
    ["Hiểu cách vận dụng động tác", "Tìm hiểu Bunkai để biết từng động tác trong bài quyền dùng trong tình huống nào.", "Apply the movements", "Explore Bunkai to understand how movements from kata can be applied."]
  ]
};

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
<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/course-page.css">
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
    <h2>${course.id === "robotics" ? t("Lộ trình Robotics STEM", "STEM Robotics pathways") : t("Con sẽ học gì?", "What will students learn?")}</h2>
    ${course.id === "robotics" ? `<p>${t("Độ tuổi dưới đây là khuyến nghị theo catalogue Tech Focused Academy. Đội tư vấn sẽ xác nhận lộ trình và lớp phù hợp với con.", "These ages are recommendations from the Tech Focused Academy catalogue. Our team will help confirm a suitable pathway and class.")}</p>` : ""}
    <div class="detail-lessons">${lessons[course.id].map(([titleVi, descVi, titleEn, descEn]) => `<article><h3>${t(titleVi, titleEn)}</h3><p>${t(descVi, descEn)}</p></article>`).join("")}</div>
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
