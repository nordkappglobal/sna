const kits = [
  {
    name: "LEGO WeDo", image: "wedo",
    vi: ["4–8 tuổi · Nhập môn", "Con ghép các mảnh thành mô hình, gắn động cơ rồi kéo thả các khối lệnh để robot chuyển động.", "Đổi thứ tự lệnh hoặc thử cảm biến nghiêng và cảm biến chuyển động, rồi quan sát robot phản ứng khác đi thế nào.", "Học sinh lắp mô hình và điều khiển robot bằng khối lệnh"],
    en: ["Ages 4–8 · Beginner", "Students build a model, attach a motor and drag coding blocks into place to make the robot move.", "Change the order of commands or try a tilt or motion sensor, then see how the robot responds.", "Students assemble models and control a robot with coding blocks"]
  },
  {
    name: "AIKIRO", image: "aikiro",
    vi: ["4–8 tuổi · Nhập môn", "Con lắp khung và bánh xe, rồi dùng bút lập trình chạm vào các thẻ mã. Hoạt động này có thể thực hiện không cần máy tính.", "Thử cho robot tiến hoặc lùi theo thứ tự đã chọn. Nếu robot chạy sai, con sắp xếp lại các lệnh và thử lần nữa.", "Học sinh cùng các mô hình robot lắp ráp AIKIRO"],
    en: ["Ages 4–8 · Beginner", "Students assemble the frame and wheels, then use a coding pen to tap command cards. This activity can be done without a computer.", "Make the robot move forward or backward in sequence. If it takes the wrong path, rearrange the commands and try again.", "Students with assembled AIKIRO robot models"]
  },
  {
    name: "Robo Kit", image: "robo-kit",
    vi: ["9–14 tuổi", "Con lắp khung, động cơ và cảm biến, sau đó dùng phần mềm Rogic để điều khiển mô hình.", "Thực hành lệnh tuần tự, điều kiện và vòng lặp. Chẳng hạn, dùng tín hiệu từ cảm biến để robot đổi cách di chuyển.", "Học sinh xem hướng dẫn và lắp các bộ phận của Robo Kit"],
    en: ["Ages 9–14", "Students assemble a frame, motors and sensors, then use Rogic software to control the model.", "Practise sequences, conditions and loops. For example, use a sensor reading to change how a robot moves.", "Students follow instructions while assembling Robo Kit parts"]
  },
  {
    name: "AI Robo Kit", image: "ai-robo-kit",
    vi: ["Từ 15 tuổi · Đã có nền tảng", "Học sinh đã từng lập trình robot có thể thử thiết kế mô hình với cảm biến và động cơ servo.", "Khám phá lập trình khối, nhận dạng hình ảnh hoặc dùng thư viện Python để điều khiển robot, tùy theo lộ trình.", "Học sinh lắp ráp mô hình robot bên cạnh máy tính"],
    en: ["Ages 15+ · Prior experience", "Students who have programmed robots before can explore designs that use sensors and servo motors.", "Explore block coding, image recognition or Python libraries for robot control, depending on the pathway.", "A student assembles a robot model next to a laptop"]
  }
];

export function renderRoboticsContent(lang, t) {
  return `
    <h2>${t("Từ linh kiện đến robot biết thực hiện nhiệm vụ", "From a kit of parts to a robot that can do a task")}</h2>
    <p class="robotics-intro">${t("Con lắp mô hình, viết lệnh rồi chạy thử. Khi robot chưa làm được điều con muốn, con có thể kiểm tra từng bộ phận hoặc từng câu lệnh để tìm nguyên nhân.", "Students assemble a model, write commands and test it. If the robot does something unexpected, they can check the parts or trace the commands to find out why.")}</p>
    <div class="detail-lessons robotics-process">
      <article><h3>${t("Lắp ráp", "Build")}</h3><p>${t("Tìm hiểu vai trò của bánh xe, động cơ và cảm biến ngay trên mô hình.", "See what wheels, motors and sensors do on a working model.")}</p></article>
      <article><h3>${t("Lập trình", "Program")}</h3><p>${t("Dùng thẻ mã, khối lệnh hoặc Python để chỉ cho robot phải làm gì.", "Use command cards, coding blocks or Python to tell the robot what to do.")}</p></article>
      <article><h3>${t("Chạy thử và chỉnh sửa", "Test and refine")}</h3><p>${t("Quan sát kết quả, thay một chi tiết hoặc câu lệnh rồi chạy lại để so sánh.", "Observe the result, change one part or command and run the robot again to compare.")}</p></article>
    </div>
    <h2>${t("Lộ trình theo độ tuổi và kinh nghiệm", "Pathways by age and experience")}</h2>
    <p class="robotics-intro">${t("Độ tuổi là mức khuyến nghị trong catalogue. Đội tư vấn sẽ xác nhận bộ kit, lớp và nội dung trải nghiệm phù hợp khi liên hệ.", "Ages are recommendations from the catalogue. Our team will confirm which kit, class and trial activities are suitable when they contact you.")}</p>
    <div class="robotics-kits">${kits.map(kit => {
      const [age, intro, exercise, alt] = kit[lang];
      return `<article class="robotics-kit">
        <img src="/assets/courses/robotics/${kit.image}.webp" alt="${t(alt, alt)}" loading="lazy" decoding="async" width="900" height="540">
        <div><p class="robotics-age">${t(age, age)}</p><h3>${kit.name}</h3><p>${t(intro, intro)}</p>
        <p class="robotics-exercise"><strong>${t("Ví dụ thực hành", "Example activity")}</strong><br>${t(exercise, exercise)}</p></div>
      </article>`;
    }).join("")}</div>
    <section class="robotics-demos" id="robotics-equipment">
      <h2>${t("Nhìn gần cách con lập trình robot", "A closer look at how students program robots")}</h2>
      <div class="robotics-kits">
        ${[
          ["wedo-coding", "LEGO WeDo: dùng khối lệnh trên máy tính bảng để điều khiển mô hình.", "LEGO WeDo: control a model with coding blocks on a tablet."],
          ["aikiro-cards", "AIKIRO: dùng bút lập trình và thẻ lệnh.", "AIKIRO: use a coding pen and command cards."],
          ["rogic-demo", "Robo Kit: dùng giao diện Rogic để lập trình mô hình có động cơ và cảm biến.", "Robo Kit: use Rogic to program a model with motors and sensors."],
          ["python-demo", "AI Robo Kit: viết mã Python để điều khiển phần cứng.", "AI Robo Kit: write Python code to control the hardware."]
        ].map(([image, vi, en]) => `<figure>
          <img src="/assets/courses/robotics/${image}.webp" alt="" loading="lazy" decoding="async" width="840" height="420">
          <figcaption>${t(vi, en)}</figcaption>
        </figure>`).join("")}
      </div>
    </section>
    <p class="robotics-source">${t("Hình ảnh thực hành và học cụ trích từ catalogue giảng dạy Robotics STEM.", "Activity and equipment images are from the STEM Robotics teaching catalogue.")}</p>
    <section class="robotics-faq" aria-labelledby="robotics-faq-title">
      <h2 id="robotics-faq-title">${t("Phụ huynh thường hỏi", "Frequently asked questions")}</h2>
      <details><summary>${t("Con chưa từng lập trình có học được không?", "Can my child start without coding experience?")}</summary><p>${t("Có lộ trình nhập môn bằng khối lệnh hoặc bút và thẻ mã. Khi tư vấn, phụ huynh có thể cho biết độ tuổi và những gì con đã học để chọn lớp phù hợp.", "Beginner pathways use coding blocks or a pen and command cards. Tell our team your child’s age and what they have tried so far, and we can help find a suitable class.")}</p></details>
      <details><summary>${t("Phụ huynh cần chuẩn bị thiết bị gì?", "What equipment should families prepare?")}</summary><p>${t("Mỗi lộ trình dùng học cụ khác nhau. Đội tư vấn sẽ xác nhận bộ kit và những gì con cần mang theo trước buổi trải nghiệm.", "Equipment varies by pathway. Our team will confirm the kit and what your child needs to bring before the trial.")}</p></details>
    </section>`;
}
