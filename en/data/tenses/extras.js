window.TC_EXTRAS = {
  prepositions: {
    tiers: [
      {
        prep: "IN (Rộng nhất — bên trong khoảng lớn)",
        cls: "pyramid-in",
        time: "Năm (in 2026), Tháng (in May), Mùa (in summer), Buổi trong ngày (in the morning)",
        place: "Quốc gia (in Vietnam), Thành phố (in Ho Chi Minh City), Không gian kín (in the room, in a car)"
      },
      {
        prep: "ON (Trung bình — bề mặt / ngày cụ thể)",
        cls: "pyramid-on",
        time: "Thứ (on Monday), Ngày cụ thể (on May 19th), Ngày lễ có 'Day' (on New Year's Day)",
        place: "Bề mặt (on the table, on the wall), Tên đường (on Nguyen Hue Street), Phương tiện lớn (on the bus)"
      },
      {
        prep: "AT (Hẹp nhất — một điểm chính xác)",
        cls: "pyramid-at",
        time: "Giờ chính xác (at 7:30 AM), Thời điểm cụ thể (at noon, at night, at the weekend)",
        place: "Địa chỉ cụ thể, điểm hẹn (at home, at work, at school, at the airport, at the door)"
      }
    ],
    toFor: [
      {
        prep: "TO (Hướng di chuyển / Đích đến)",
        desc: "Dùng khi có sự di chuyển từ điểm A tới điểm B, hoặc đưa cho ai.",
        ex: "go to work, go to school, give this to him, talk to me"
      },
      {
        prep: "FOR (Mục đích / Khoảng thời gian / Cho ai)",
        desc: "Dùng cho lợi ích, mục đích sử dụng hoặc độ dài thời gian (bao lâu).",
        ex: "for 2 hours, good for health, buy a gift for you, wait for the bus"
      }
    ],
    quiz: [
      {
        prompt: "I usually wake up ___ 6:30 AM.",
        options: ["in", "on", "at", "to"],
        correct: 2,
        answerText: "I usually wake up at 6:30 AM.",
        why: "Giờ chính xác luôn dùng AT."
      },
      {
        prompt: "We don't have English class ___ Sundays.",
        options: ["in", "on", "at", "for"],
        correct: 1,
        answerText: "We don't have English class on Sundays.",
        why: "Các thứ trong tuần luôn dùng ON."
      },
      {
        prompt: "She was born ___ October.",
        options: ["in", "on", "at", "to"],
        correct: 0,
        answerText: "She was born in October.",
        why: "Tháng không kèm ngày cụ thể dùng IN."
      },
      {
        prompt: "I have lived in this city ___ 5 years.",
        options: ["to", "at", "on", "for"],
        correct: 3,
        answerText: "I have lived in this city for 5 years.",
        why: "Khoảng thời gian (5 years) dùng FOR."
      },
      {
        prompt: "He goes ___ work by motorbike every day.",
        options: ["at", "in", "to", "for"],
        correct: 2,
        answerText: "He goes to work by motorbike every day.",
        why: "Chỉ hướng di chuyển đến nơi làm việc dùng GO TO WORK."
      },
      {
        prompt: "There are two cups of coffee ___ the table.",
        options: ["in", "on", "at", "to"],
        correct: 1,
        answerText: "There are two cups of coffee on the table.",
        why: "Nằm trên bề mặt bàn dùng ON."
      }
    ]
  }
};