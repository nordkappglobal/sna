import { courses, coursePath } from "./courses.mjs";
import { activities } from "./scripts/activity-content.mjs";

document.documentElement.classList.add("js");

const content = {
  vi: {
    practicePreview: "Con sẽ thực hành", galleryTitle: "Xem học cụ Robotics STEM", galleryWeDo: "LEGO WeDo · Lập trình bằng khối lệnh", galleryAikiro: "AIKIRO · Dùng bút và thẻ lệnh", galleryRogic: "Robo Kit · Lập trình với Rogic", galleryPython: "AI Robo Kit · Điều khiển bằng Python", galleryCredit: "Ảnh trích từ catalogue giảng dạy.",
    privacyTitle: "Chính sách bảo mật", privacyText: "Thông tin trong form dùng để tiếp nhận đăng ký, liên hệ tư vấn và quản lý việc xếp lớp. Phụ huynh có thể yêu cầu chỉnh sửa thông tin hoặc rút lại sự đồng ý qua hotline của chương trình.",
    stemFeatureTitle: "Từ bộ linh kiện đến robot biết di chuyển", stemFeatureText: "Con bắt đầu bằng việc ghép các bộ phận, đặt lệnh và quan sát robot hoạt động. Ở cấp độ cao hơn, con dùng cảm biến và thử các bài toán lập trình.",
    skip: "Bỏ qua đến nội dung chính", demoBadge: "THÔNG TIN ĐANG CẬP NHẬT", demoNote: "Lịch học, học phí và một số thông tin chương trình sẽ được cập nhật sau khi có xác nhận chính thức.", openMenu: "Mở menu", partnerLabel: "Phối hợp triển khai",
    navProgram: "Chương trình", navActivities: "Môn học", navFees: "Học phí", navInstructors: "Giảng viên", navFaq: "Câu hỏi thường gặp", navRegister: "Đăng ký trải nghiệm",
    heroEyebrow: "MÔN MỚI", heroTitle: "Robotics STEM<br><span>Tự tay làm robot</span>", heroDescription: "Con tự lắp ráp, lập trình và thử nghiệm robot. Khám phá Robotics STEM cùng các lớp thể thao, võ thuật và nhảy hiện đại tại SNA.",
    primaryCta: "Đăng ký trải nghiệm", secondaryCta: "Khám phá Robotics STEM",
    proofKicker: "ROBOTICS STEM", proofTitle: "Con sẽ làm gì với robot?", proof1: "Lắp ráp mô hình từ các bộ kit", proof2: "Lập trình để robot thực hiện nhiệm vụ", proof3: "Chạy thử và điều chỉnh khi robot chưa làm đúng",


    benefitKicker: "Mỗi buổi học, thêm một trải nghiệm mới", benefitTitle: "Tạo nền tảng để con phát triển lâu dài",
    benefit1Title: "Đa dạng lựa chọn", benefit1Text: "7 môn thuộc 4 nhóm: thể thao, võ thuật, nghệ thuật và STEM.", benefit2Title: "Đội ngũ chuyên môn", benefit2Text: "Giảng viên và huấn luyện viên có chuyên môn phù hợp với từng bộ môn.", benefit3Title: "Thuận tiện đăng ký", benefit3Text: "Phụ huynh chọn môn và để lại thông tin. Đội tư vấn sẽ liên hệ xác nhận.", benefit4Title: "Học phí minh bạch", benefit4Text: "Phụ huynh có thể xem học phí các môn hiện có và hỏi đội tư vấn về Robotics STEM.",
    insightSeal: "trụ cột phát triển", insightKicker: "Điều phụ huynh mong muốn", insightTitle: "Hoạt động ngoại khóa là thời gian để con khám phá và trưởng thành", insightLead: "Qua vận động, nghệ thuật và công nghệ, con có cơ hội khám phá sở thích, rèn kỹ năng và tự tin hơn khi làm việc cùng bạn bè.", pillar1Title: "Khỏe hơn", pillar1Text: "Hình thành thói quen vận động và nâng cao thể lực.", pillar2Title: "Tự tin hơn", pillar2Text: "Tự tin thể hiện bản thân và phối hợp cùng bạn bè.", pillar3Title: "Trưởng thành hơn", pillar3Text: "Rèn tính kỷ luật, sự kiên trì và tinh thần chủ động.", insightCta: "Khám phá môn học phù hợp với con",
    activitiesKicker: "Khám phá chương trình", activitiesTitle: "7 môn ngoại khóa tại SNA", activitiesIntro: "Xem nội dung học, độ tuổi và đầu ra của từng môn trước khi đăng ký cho con.", filterAll: "Tất cả", filterSports: "Thể thao", filterMartial: "Võ thuật", filterArts: "Nghệ thuật biểu diễn",
    feesKicker: "Thông tin học phí", feesTitle: "Lựa chọn hình thức đăng ký phù hợp", feesIntro: "Bảng dưới đây là học phí niêm yết của các môn hiện có. Đội tư vấn sẽ xác nhận học phí Robotics STEM và chi phí trải nghiệm khi liên hệ.", monthlyFeeCaption: "Học phí theo tháng · 8 buổi/tháng", feeGroup: "Nhóm môn", feeMonthlyBase: "Học phí gốc/tháng", feeStandardGroup: "Các môn tiêu chuẩn", courseFeeCaption: "Học phí niêm yết trọn khóa", feeSubjects: "Bộ môn", feeDuration: "Thời lượng", feeOriginal: "Học phí gốc", feeTwoMonthSubjects: "Karate, Bóng đá, Bóng rổ, Nhảy hiện đại", feeThreeMonthMartial: "Vovinam, Taekwondo", twoMonths: "2 tháng", threeMonths: "3 tháng",
    instructorKicker: "Đội ngũ giảng dạy", instructorTitle: "Chuyên nghiệp – Đầy cảm hứng", instructorIntro: "Các giảng viên và huấn luyện viên tiêu biểu có chuyên môn vững vàng, nhiều năm kinh nghiệm và phương pháp hướng dẫn phù hợp với học sinh.", instructorFootball: "Bóng đá", instructorDance: "Nhảy hiện đại", instructorKarate: "Karate", instructorBasketball: "Bóng rổ", instructorTaekwondo: "Taekwondo", instructorVovinam: "Vovinam", coach1Role: "Huấn luyện viên · 6 năm kinh nghiệm", coach1Credential: "Chứng chỉ Huấn luyện viên AFC", coach2Role: "Giảng viên · 9 năm kinh nghiệm", coach2Credential: "Cử nhân Huấn luyện Múa", coach3Role: "Huấn luyện viên · 10 năm kinh nghiệm", coach3Credential: "Đai đen Tứ đẳng Karate", coach4Role: "Huấn luyện viên · 10 năm kinh nghiệm", coach4Credential: "Cử nhân Huấn luyện Thể thao", coach5Role: "Giảng viên · 15 năm kinh nghiệm", coach5Credential: "Thạc sĩ Giáo dục học", coach6Role: "Huấn luyện viên · 20 năm kinh nghiệm", coach6Credential: "Võ sư Cao đẳng Hồng đai Nhị",
    operationsKicker: "An toàn và vận hành", operationsTitle: "An tâm trong suốt thời gian con tham gia chương trình", operationsIntro: "Học sinh được điểm danh, hướng dẫn và bàn giao theo quy trình thống nhất giữa các đơn vị tổ chức.", process1Title: "Điểm danh đầu buổi", process1Text: "Điểm danh học sinh theo danh sách của từng lớp.", process2Title: "Đón và bàn giao học sinh", process2Text: "Học sinh được bàn giao đúng người phụ trách theo quy trình đã thống nhất.", process3Title: "Hỗ trợ phụ huynh", process3Text: "Các thắc mắc của phụ huynh được tiếp nhận và phản hồi qua kênh liên hệ của chương trình.",
    facilityKicker: "Cơ sở vật chất tại SNA", facilityTitle: "Không gian học tập hiện đại, an toàn và truyền cảm hứng", facilityNote: "Hình ảnh thực tế tại SNA Marianapolis International School – Biên Hòa Campus.", facility1: "Sân thể thao ngoài trời", facility2: "Hồ bơi có mái che", facility3: "Khuôn viên SNA",
    faqTitle: "Phụ huynh thường hỏi", registerKicker: "Đăng ký trải nghiệm", registerTitle: "Đăng ký trải nghiệm", registerIntro: "Chọn môn con quan tâm và để lại thông tin. Đội tư vấn sẽ liên hệ để xác nhận lịch, lớp phù hợp và chi phí trải nghiệm.", demoHotline: "Hotline & Zalo", contactMrVuong: "Mr Vương", zaloContact: "Nhắn Zalo", formNotice: "THÔNG TIN", formDemoAlert: "Vui lòng điền đầy đủ thông tin để bộ phận tư vấn liên hệ hỗ trợ.",
    labelParent: "Họ và tên phụ huynh *", placeholderParent: "Nguyễn Văn A", labelPhone: "Số điện thoại/Zalo *", labelStudent: "Họ và tên học sinh *", placeholderStudent: "Nguyễn Bé B", labelGrade: "Lớp con đang học *", placeholderGrade: "Ví dụ: Lớp 3.2, Lớp 5S1", labelProgram: "Chương trình con đang học: *", programSbs: "Khối SBS", programSmint: "Khối SMINT", labelActivities: "Môn học đăng ký trải nghiệm * (chọn 1 môn)", errorCourse: "Vui lòng chọn một môn trải nghiệm.", consent: "Tôi đồng ý để Ban tổ chức sử dụng thông tin đã cung cấp để liên hệ và tư vấn trải nghiệm. *", submit: "Đăng ký trải nghiệm", submitting: "Đang gửi thông tin...", formRequired: "Vui lòng điền đầy đủ các thông tin bắt buộc.", formValidationError: "Vui lòng kiểm tra lại họ tên, chương trình, lớp, môn trải nghiệm và số điện thoại. Số điện thoại có thể nhập dạng 0901234567 hoặc +84 901 234 567.", formError: "Chưa thể gửi thông tin. Vui lòng thử lại hoặc liên hệ hotline để được hỗ trợ.", successTitle: "Đăng ký thành công", successText: "Mã đăng ký của phụ huynh là {ref}. Đội tư vấn sẽ liên hệ để xác nhận lịch và chi phí trải nghiệm.", submitAnother: "Gửi đăng ký khác",
    footerEyebrow: "SNA CCA · 2026-2027", footerCta: "Tìm môn ngoại khóa phù hợp với con", footerCtaButton: "Đăng ký trải nghiệm", footerDemo: "Không gian để học sinh khám phá sở thích, rèn luyện kỹ năng và trưởng thành trong môi trường an toàn, chuyên nghiệp.", footerNav: "Khám phá chương trình", footerContact: "Tư vấn phụ huynh", footerCampus: "Địa điểm chương trình", footerAddress: "397 Đường 30/4, Phường Trấn Biên, Đồng Nai", footerOfficial: "Trang chủ SNA", footerPartners: "Phối hợp triển khai chương trình", footerRights: "SNA CCA. All rights reserved.", backTop: "Về đầu trang ↑",
    courseAge: "Độ tuổi", courseDuration: "Thời lượng khóa", courseOutcome: "Đầu ra trọng điểm", coursePrice: "Học phí/HS/buổi", courseInterest: "Đăng ký trải nghiệm", categorySports: "Thể thao", categoryMartial: "Võ thuật", categoryArts: "Nghệ thuật biểu diễn"
  },
  en: {
    practicePreview: "What students practise", galleryTitle: "Explore the STEM Robotics kits", galleryWeDo: "LEGO WeDo · Coding blocks", galleryAikiro: "AIKIRO · Coding pen and command cards", galleryRogic: "Robo Kit · Programming with Rogic", galleryPython: "AI Robo Kit · Robot control with Python", galleryCredit: "Images from the teaching catalogue.",
    privacyTitle: "Privacy notice", privacyText: "We use the information in this form to process your request, contact you and organise class placement. To correct your information or withdraw consent, please contact the program hotline.",
    stemFeatureTitle: "From a kit of parts to a moving robot", stemFeatureText: "Students start by assembling parts, writing commands and watching the robot respond. At higher levels they use sensors and tackle coding challenges.",
    skip: "Skip to main content", demoBadge: "INFORMATION BEING UPDATED", demoNote: "Schedules, fees and selected program details will be updated after official confirmation.", openMenu: "Open menu", partnerLabel: "In collaboration with",
    navProgram: "Program", navActivities: "Activities", navFees: "Fees", navInstructors: "Instructors", navFaq: "FAQ", navRegister: "Request a trial",
    heroEyebrow: "NEW ACTIVITY", heroTitle: "STEM Robotics<br><span>Build a robot from scratch</span>", heroDescription: "Build, code and test a robot at SNA. Explore STEM Robotics alongside sports, martial arts and modern dance.",
    primaryCta: "Request a trial", secondaryCta: "Explore STEM Robotics",
    proofKicker: "STEM ROBOTICS", proofTitle: "What will students do?", proof1: "Build models with robotics kits", proof2: "Program a robot to complete a task", proof3: "Test it and refine their code or design",


    benefitKicker: "A new experience in every session", benefitTitle: "A strong foundation for long-term growth",
    benefit1Title: "Diverse choices", benefit1Text: "Seven activities across sports, martial arts, performing arts and STEM.", benefit2Title: "Qualified team", benefit2Text: "Instructor and coach profiles selected for each activity.", benefit3Title: "Easy registration", benefit3Text: "Choose an activity and leave your details. Our team will contact you to confirm the arrangements.", benefit4Title: "Transparent fees", benefit4Text: "See published fees for existing courses and ask our team about STEM Robotics.",
    insightSeal: "development pillars", insightKicker: "What parents want", insightTitle: "CCA is a time to explore and grow", insightLead: "Through movement, the arts and technology, children can explore their interests and gain confidence working with others.", pillar1Title: "Healthier", pillar1Text: "Build active habits and improve physical fitness.", pillar2Title: "More confident", pillar2Text: "Express themselves and work confidently with friends.", pillar3Title: "More resilient", pillar3Text: "Develop discipline, perseverance and initiative.", insightCta: "Explore the right activity for your child",
    activitiesKicker: "Explore the program", activitiesTitle: "Seven co-curricular activities at SNA", activitiesIntro: "Explore what students learn, recommended ages and the skills they build before choosing an activity.", filterAll: "All", filterSports: "Sports", filterMartial: "Martial arts", filterArts: "Performing arts",
    feesKicker: "Fee information", feesTitle: "Choose the registration plan that suits your family", feesIntro: "The tables show standard tuition for existing courses. Our team will confirm STEM Robotics tuition and trial costs when they contact you.", monthlyFeeCaption: "Monthly tuition · 8 sessions per month", feeGroup: "Activity group", feeMonthlyBase: "Standard monthly fee", feeStandardGroup: "Standard activities", courseFeeCaption: "Standard full-course tuition", feeSubjects: "Activities", feeDuration: "Duration", feeOriginal: "Standard tuition", feeTwoMonthSubjects: "Karate, Football, Basketball, Modern Dance", feeThreeMonthMartial: "Vovinam, Taekwondo", twoMonths: "2 months", threeMonths: "3 months",
    instructorKicker: "Teaching team", instructorTitle: "Professional – Inspiring", instructorIntro: "Our featured instructors and coaches bring strong professional expertise, years of experience and student-appropriate teaching methods.", instructorFootball: "Football", instructorDance: "Modern dance", instructorKarate: "Karate", instructorBasketball: "Basketball", instructorTaekwondo: "Taekwondo", instructorVovinam: "Vovinam", coach1Role: "Coach · 6 years of experience", coach1Credential: "AFC Coaching Certificate", coach2Role: "Instructor · 9 years of experience", coach2Credential: "Bachelor of Dance Coaching", coach3Role: "Coach · 10 years of experience", coach3Credential: "Karate 4th Dan black belt", coach4Role: "Coach · 10 years of experience", coach4Credential: "Bachelor of Sports Coaching", coach5Role: "Instructor · 15 years of experience", coach5Credential: "Master of Education", coach6Role: "Coach · 20 years of experience", coach6Credential: "Vovinam Master · Second-degree Red Belt",
    operationsKicker: "Safety and operations", operationsTitle: "Peace of mind throughout your child's time in the program", operationsIntro: "Students are checked in, guided and handed over under procedures agreed by the organizing partners.", process1Title: "Session check-in", process1Text: "Attendance is recorded for each class.", process2Title: "Student pickup and handover", process2Text: "Students are handed over to the designated person under the agreed procedure.", process3Title: "Parent support", process3Text: "Parent questions are received and answered through the program's contact channels.",
    facilityKicker: "Facilities at SNA", facilityTitle: "Modern, safe and inspiring learning spaces", facilityNote: "Actual facilities at SNA Marianapolis International School – Bien Hoa Campus.", facility1: "Outdoor sports field", facility2: "Covered swimming pool", facility3: "SNA campus",
    faqTitle: "Frequently asked questions", registerKicker: "Free trial registration", registerTitle: "Request a trial", registerIntro: "Choose an activity and leave your details. Our team will contact you to confirm the schedule, suitable class and trial cost.", demoHotline: "Hotline & Zalo", contactMrVuong: "Mr Vuong", zaloContact: "Message on Zalo", formNotice: "INFORMATION", formDemoAlert: "Please provide the required details so our consultation team can assist you.",
    labelParent: "Parent/guardian full name *", placeholderParent: "John Doe", labelPhone: "Phone/Zalo *", labelStudent: "Student full name *", placeholderStudent: "Jane Doe", labelGrade: "Child's current class *", placeholderGrade: "For example: Class 3.2 or Class 5S1", labelProgram: "Child's current program: *", programSbs: "SBS Program", programSmint: "SMINT Program", labelActivities: "Trial activity * (select one)", errorCourse: "Please select one trial activity.", consent: "I agree to the use of the information I provide so the program team can contact me about the trial. *", submit: "Request a trial", submitting: "Sending information...", formRequired: "Please complete all required fields.", formValidationError: "Please check the names, program, class, trial activity and phone number. You can enter a Vietnamese number as 0901234567 or +84 901 234 567.", formError: "We could not send the information. Please try again or contact the hotlines for assistance.", successTitle: "Registration successful", successText: "Your registration code is {ref}. Our team will contact you to confirm the schedule and trial cost.", submitAnother: "Submit another registration",
    footerEyebrow: "SNA CCA · 2026-2027", footerCta: "Find a co-curricular activity your child will enjoy", footerCtaButton: "Request a trial", footerDemo: "A safe, professional environment where students can discover their interests, build skills and grow with confidence.", footerNav: "Explore the program", footerContact: "Parent consultation", footerCampus: "Program location", footerAddress: "397 30/4 Street, Tran Bien Ward, Dong Nai", footerOfficial: "Visit the SNA website", footerPartners: "Program delivery partners", footerRights: "SNA CCA. All rights reserved.", backTop: "Back to top ↑",
    courseAge: "Age range", courseDuration: "Course duration", courseOutcome: "Key outcome", coursePrice: "Fee/student/session", courseInterest: "Register for a trial", categorySports: "Sports", categoryMartial: "Martial arts", categoryArts: "Performing arts"
  }
};

const faqs = {
  vi: [
    ["Sau khi gửi đăng ký, phụ huynh cần làm gì?", "Đội tư vấn sẽ liên hệ để xác nhận lớp phù hợp, lịch và chi phí trải nghiệm."],
    ["Một học sinh có thể đăng ký nhiều môn không?", "Mỗi lượt đăng ký chọn một môn. Phụ huynh có thể gửi lượt khác nếu con muốn trải nghiệm thêm."],
    ["Robotics STEM có phù hợp với người mới bắt đầu không?", "Catalogue có lộ trình nhập môn. Đội tư vấn sẽ trao đổi về độ tuổi và kinh nghiệm của con để gợi ý lớp phù hợp."]
  ],
  en: [
    ["What happens after I request a trial?", "Our team will contact you to confirm the class, schedule and trial cost."],
    ["Can my child try more than one activity?", "Choose one activity per request. You can send a separate request for another activity."],
    ["Is STEM Robotics suitable for beginners?", "The catalogue includes beginner pathways. Our team will help you choose a class based on your child’s age and experience."]
  ]
};

const query = new URLSearchParams(location.search);
let currentLang = ["vi", "en"].includes(query.get("lang"))
  ? query.get("lang") : localStorage.getItem("sna_demo_lang") === "en" ? "en" : "vi";
let activeFilter = "all";

function text(key) { return content[currentLang][key] || key; }

function updatePageMetadata(lang) {
  document.title = lang === "vi" ? "SNA CCA | Khám phá môn ngoại khóa" : "SNA CCA | Explore co-curricular activities";
  const description = lang === "vi"
    ? "Khám phá Robotics STEM và các môn ngoại khóa tại SNA. Đăng ký trải nghiệm để đội tư vấn liên hệ xác nhận."
    : "Explore STEM Robotics and other co-curricular activities at SNA. Request a trial and our team will get in touch.";
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    document.querySelector(selector)?.setAttribute("content", description);
  }
  for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
    document.querySelector(selector)?.setAttribute("content", document.title);
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("sna_demo_lang", lang);
  document.documentElement.lang = lang;
  updatePageMetadata(lang);
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = content[lang][element.dataset.i18n];
    if (value !== undefined) element.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const value = content[lang][element.dataset.i18nPlaceholder];
    if (value !== undefined) element.placeholder = value;
  });
  document.querySelectorAll("[data-label-i18n]").forEach((element) => {
    const value = content[lang][element.dataset.labelI18n];
    if (value !== undefined) element.dataset.label = value;
  });
  document.querySelectorAll(".lang-button").forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-i18n='heroTitle']").forEach((element) => { element.innerHTML = content[lang].heroTitle; });
  document.querySelectorAll("[data-stem-link]").forEach(link => { link.href = coursePath("robotics", lang) + (link.closest(".stem-gallery") ? "#robotics-equipment" : ""); });
  renderCourses();
  renderCourseOptions();
  renderFaqs();
}

function categoryLabel(group) {
  return group === "stem" ? "STEM" : group === "sports" ? text("categorySports") : group === "martial" ? text("categoryMartial") : text("categoryArts");
}

function renderCourses() {
  const grid = document.getElementById("course-grid");
  grid.innerHTML = courses.map((course) => {
    const name = currentLang === "vi" ? course.vi : course.en;
    const age = currentLang === "vi" ? course.ageVi : course.ageEn;
    const duration = currentLang === "vi" ? course.durationVi : course.durationEn;
    const outcome = currentLang === "vi" ? course.outcomeVi : course.outcomeEn;
    const practice = course.id === "robotics"
      ? currentLang === "vi" ? ["Lắp ráp mô hình robot", "Lập trình bằng thẻ hoặc khối lệnh", "Chạy thử và chỉnh sửa"] : ["Build a robot model", "Program with cards or coding blocks", "Test and refine"]
      : activities[course.id][currentLang].practice.map(([title]) => title);
    const imageAlt = currentLang === "vi"
      ? `${name} – hoạt động dành cho học sinh`
      : `${name} – student activity`;
    const visual = course.image
      ? `<div class="course-visual"><img src="${course.image}" alt="${imageAlt}" loading="lazy" width="600" height="400"></div>`
      : `<div class="course-visual placeholder"><span class="placeholder-mark">${course.icon}</span></div>`;
    return `<article class="course-card" data-group="${course.group}" ${activeFilter !== "all" && activeFilter !== course.group ? "hidden" : ""}>${visual}<div class="course-body"><span class="course-category">${categoryLabel(course.group)}</span><h3><a href="${coursePath(course.id, currentLang)}">${name}</a></h3><div class="course-meta"><span><b>${text("courseAge")}</b>${age}</span><span><b>${text("courseDuration")}</b>${duration}</span></div><div class="course-outcome"><small>${text("courseOutcome")}</small><p>${outcome}</p></div><div class="course-practice"><h4>${text("practicePreview")}</h4><ul>${practice.map(item => `<li>${item}</li>`).join("")}</ul></div><div class="course-price"><a class="button button-ghost course-detail-link" href="${coursePath(course.id, currentLang)}">${currentLang === "vi" ? "Xem chi tiết" : "View details"}</a><button type="button" class="select-course" data-course="${course.id}">${text("courseInterest")}</button></div></div></article>`;
  }).join("");
  grid.querySelectorAll(".select-course").forEach((button) => button.addEventListener("click", () => preselectCourse(button.dataset.course)));
  queueMicrotask(initReveals);
}

function renderCourseOptions() {
  const selected = document.querySelector("#activity-options input:checked")?.value || query.get("activity") || "";
  const container = document.getElementById("activity-options");
  container.innerHTML = courses.map((course) => `<label><input type="radio" name="activity" value="${course.id}" required ${selected === course.id ? "checked" : ""}><span>${currentLang === "vi" ? course.vi : course.en}</span></label>`).join("");
  container.querySelectorAll("input").forEach((input) => input.addEventListener("change", () => document.getElementById("course-error").classList.remove("is-visible")));
}

function renderFaqs() {
  const container = document.getElementById("faq-list");
  container.innerHTML = faqs[currentLang].map(([question, answer], index) => `<article class="faq-item"><h3><button type="button" class="faq-question" aria-expanded="${index === 0}" aria-controls="faq-answer-${index}"><span>${question}</span><span aria-hidden="true">+</span></button></h3><div class="faq-answer" id="faq-answer-${index}" ${index === 0 ? "" : "hidden"}>${answer}</div></article>`).join("");
  container.querySelectorAll(".faq-question").forEach((button) => button.addEventListener("click", () => {
    const wasOpen = button.getAttribute("aria-expanded") === "true";
    container.querySelectorAll(".faq-question").forEach((item) => { item.setAttribute("aria-expanded", "false"); document.getElementById(item.getAttribute("aria-controls")).hidden = true; });
    if (!wasOpen) { button.setAttribute("aria-expanded", "true"); document.getElementById(button.getAttribute("aria-controls")).hidden = false; }
  }));
  queueMicrotask(initReveals);
}

function preselectCourse(courseId) {
  const input = document.querySelector(`#activity-options input[value="${courseId}"]`);
  if (input) input.checked = true;
  document.getElementById("register").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => input?.focus(), 650);
  track("select_course", { course_name: courseId, source_section: "course_card" });
}

function track(event, properties = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, locale: currentLang, ...properties });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12, rootMargin: "0px 0px -35px" });

function initReveals() {
  const targets = document.querySelectorAll(".trial-panel, .section-heading, .benefit-card, .course-card, .price-card, .instructor-card, .process-list article, .faq-item, .form-card, .insight-image, .insight-copy");
  targets.forEach((element, index) => {
    if (element.dataset.revealReady) return;
    element.dataset.revealReady = "true";
    element.classList.add("reveal");
    if (element.classList.contains("insight-image")) element.classList.add("reveal-left");
    if (element.classList.contains("insight-copy")) element.classList.add("reveal-right");
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
    revealObserver.observe(element);
  });
}

const heroImage = document.querySelector(".hero-media img");
let parallaxFrame = 0;
window.addEventListener("scroll", () => {
  if (parallaxFrame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  parallaxFrame = requestAnimationFrame(() => {
    const offset = Math.min(window.scrollY, 760) * .055;
    heroImage.style.transform = `translate3d(0, ${offset}px, 0) scale(1.035)`;
    parallaxFrame = 0;
  });
}, { passive: true });

document.querySelectorAll(".lang-button").forEach((button) => button.addEventListener("click", () => applyLanguage(button.dataset.lang)));
document.querySelectorAll(".filter-button").forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("is-active", item === button));
  renderCourses();
}));

const menuToggle = document.querySelector(".menu-toggle");
const navRow = document.querySelector(".nav-row");
menuToggle.addEventListener("click", () => {
  const open = !navRow.classList.contains("is-open");
  navRow.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav-inner a").forEach((link) => link.addEventListener("click", () => { navRow.classList.remove("is-open"); menuToggle.setAttribute("aria-expanded", "false"); }));

const stickyCta = document.querySelector(".mobile-sticky-cta");
let heroPassed = false;
let registerVisible = false;
if (stickyCta) {
  const updateStickyCta = () => stickyCta.classList.toggle("is-visible", heroPassed && !registerVisible);
  new IntersectionObserver(([entry]) => { heroPassed = !entry.isIntersecting && entry.boundingClientRect.bottom < 0; updateStickyCta(); }, { threshold: 0 }).observe(document.querySelector(".hero"));
  new IntersectionObserver(([entry]) => { registerVisible = entry.isIntersecting; updateStickyCta(); }, { threshold: .05 }).observe(document.getElementById("register"));
}

const form = document.getElementById("lead-form");
const formMessage = document.getElementById("form-message");
const submitButton = document.getElementById("submit-button");

form.addEventListener("input", () => formMessage.classList.remove("is-visible"), { passive: true });
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const selectedCourses = [...form.querySelectorAll("input[name='activity']:checked")].map((input) => input.value);

  const courseError = document.getElementById("course-error");
  courseError.classList.toggle("is-visible", selectedCourses.length === 0);
  if (!form.checkValidity() || selectedCourses.length === 0) {
    formMessage.textContent = text("formRequired");
    formMessage.classList.add("is-visible");
    form.reportValidity();
    track("form_error", { error_type: "validation" });
    return;
  }
  if (form.elements.company.value) return;
  const payload = {
    parentName: form.elements.parentName.value.trim(), phone: form.elements.phone.value.trim(), studentName: form.elements.studentName.value.trim(), program: form.elements.program.value, grade: form.elements.grade.value.trim(),
    activities: selectedCourses, consent: form.elements.consent.checked, locale: currentLang
  };
  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = text("submitting");
  try {
    const response = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    const data = await response.json().catch(() => ({ ok: false, error: "invalid_response" }));
    if (!response.ok || !data.ok) throw new Error(data.error || "Submission failed");

    track("submit_form", { selected_courses_count: selectedCourses.length, demo: false });

    const leadData = {
      reference: data.reference || "N/A",
      parentName: payload.parentName,
      studentName: payload.studentName,
      locale: currentLang,
      activities: payload.activities
    };
    sessionStorage.setItem("sna_lead_data", JSON.stringify(leadData));
    window.location.href = "/thank-you.html";

  } catch (error) {
    formMessage.textContent = error.message === "validation_failed" ? text("formValidationError") : text("formError");
    formMessage.classList.add("is-visible");
    track("form_error", { error_type: "network" });
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = text("submit");
  }
});

document.getElementById("reset-form").addEventListener("click", () => {
  form.reset();
  form.hidden = false;
  document.getElementById("success-panel").hidden = true;
  form.querySelector("input").focus();
});

applyLanguage(currentLang);
initReveals();
