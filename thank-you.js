import { courses } from "./courses.mjs";

function showReceipt() {
  let data;
  try { data = JSON.parse(sessionStorage.getItem("sna_lead_data")); } catch { /* Return to the program. */ }
  if (!data) {
    window.location.replace("/");
    return;
  }
  const lang = data.locale === "en" ? "en" : "vi";
  document.documentElement.lang = lang;
  const english = lang === "en";
  const heading = english ? "Trial request received" : "Đã nhận đăng ký trải nghiệm";
  document.title = heading + " | SNA CCA";
  document.querySelector("h1").textContent = heading;
  document.querySelector(".thankyou-header p").textContent = english
    ? "Our team will contact you to confirm the schedule, class and trial cost."
    : "Đội tư vấn sẽ liên hệ để xác nhận lịch, lớp phù hợp và chi phí trải nghiệm.";
  const labels = ["Registration code", "Parent or guardian", "Student", "Selected activity"];
  if (english) document.querySelectorAll(".receipt-label").forEach((label, index) => { label.textContent = labels[index]; });
  document.getElementById("res-ref").textContent = data.reference || "—";
  document.getElementById("res-parent").textContent = data.parentName || "—";
  document.getElementById("res-student").textContent = data.studentName || "—";
  document.getElementById("res-activities").textContent = Array.isArray(data.activities)
    ? data.activities.map(id => courses.find(course => course.id === id)?.[lang] || id).join(", ")
    : "—";
  const back = document.getElementById("btn-return");
  back.href = "/?lang=" + lang;
  back.textContent = english ? "Back to the program" : "Về trang chương trình";
}

showReceipt();
