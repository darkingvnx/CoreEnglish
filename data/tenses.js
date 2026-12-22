window.TC_TENSES = [
  // ==================== NHÓM HIỆN TẠI ====================
  {
    id: "present-simple",
    group: "present",
    groupLabel: "Hiện tại",
    core: true,
    vi: "Hiện tại đơn",
    en: "Present Simple",
    tagline: "Diễn tả thói quen lặp đi lặp lại, sự thật hiển nhiên và lịch trình cố định.",
    timeline: { type: "repeat", label: "Lặp lại đều đặn quanh hiện tại" },
    usages: [
      "Thói quen, sinh hoạt hằng ngày (uống cà phê, đi làm, đi học).",
      "Sự thật hiển nhiên, chân lý khoa học (nước sôi ở 100°C).",
      "Lịch trình tàu xe, giờ mở cửa, thời khóa biểu cố định."
    ],
    compare: {
      title: "Phân biệt Hiện tại đơn vs Hiện tại tiếp diễn",
      colA: "Hiện tại đơn",
      colB: "Hiện tại tiếp diễn",
      rows: [
        ["Bản chất", "Thói quen lặp lại, sự thật lâu dài", "Đang diễn ra ngay lúc nói, tạm thời"],
        ["Động từ", "V0 hoặc V-s/es", "am / is / are + V-ing"],
        ["Ví dụ", "I drink coffee every morning.", "I am drinking coffee right now."]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S (số nhiều)", "subj"], ["V0", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["They", "subj"], ["boil", "verb"], ["water", "obj"], ["every morning.", "time"]],
          ipa: "/ðeɪ bɔɪl ˈwɔːtər ˈevri ˈmɔːrnɪŋ/",
          vi: "Họ đun nước mỗi sáng.",
          note: "Chủ ngữ I/You/We/They giữ nguyên động từ V0, không thêm s/es."
        },
        neg: {
          formula: [["S", "subj"], ["do not (don't)", "aux"], ["V0", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["They", "subj"], ["don't", "aux"], ["boil", "verb"], ["water", "obj"], ["at night.", "time"]],
          ipa: "/ðeɪ doʊnt bɔɪl ˈwɔːtər æt naɪt/",
          vi: "Họ không đun nước vào ban đêm.",
          note: "Mượn trợ động từ don't + động từ nguyên mẫu V0."
        },
        q: {
          formula: [["Do", "aux"], ["S", "subj"], ["V0", "verb"], ["O", "obj"], ["Time?", "time"]],
          tokens: [["Do", "aux"], ["they", "subj"], ["boil", "verb"], ["water", "obj"], ["every morning?", "time"]],
          ipa: "/duː ðeɪ bɔɪl ˈwɔːtər ˈevri ˈmɔːrnɪŋ/",
          vi: "Họ có đun nước mỗi sáng không?",
          note: "Đưa trợ động từ Do lên đầu câu hỏi."
        }
      },
      singular: {
        pos: {
          formula: [["S (số ít)", "subj"], ["V-s/es", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["She", "subj"], ["boils", "verb"], ["water", "obj"], ["every morning.", "time"]],
          ipa: "/ʃiː bɔɪlz ˈwɔːtər ˈevri ˈmɔːrnɪŋ/",
          vi: "Cô ấy đun nước mỗi sáng.",
          note: "He/She/It phải chia V-s/es. Boil không kết thúc bằng o,s,ch,x,sh,z nên chỉ thêm -s."
        },
        neg: {
          formula: [["S", "subj"], ["does not (doesn't)", "aux"], ["V0", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["She", "subj"], ["doesn't", "aux"], ["boil", "verb"], ["water", "obj"], ["at night.", "time"]],
          ipa: "/ʃiː ˈdʌznt bɔɪl ˈwɔːtər æt naɪt/",
          vi: "Cô ấy không đun nước vào ban đêm.",
          note: "Đã có doesn't thì động từ boil trả về nguyên mẫu V0 (bỏ s)."
        },
        q: {
          formula: [["Does", "aux"], ["S", "subj"], ["V0", "verb"], ["O", "obj"], ["Time?", "time"]],
          tokens: [["Does", "aux"], ["she", "subj"], ["boil", "verb"], ["water", "obj"], ["every morning?", "time"]],
          ipa: "/dʌz ʃiː bɔɪl ˈwɔːtər ˈevri ˈmɔːrnɪŋ/",
          vi: "Cô ấy có đun nước mỗi sáng không?",
          note: "Đưa Does lên đầu câu và giữ boil ở dạng V0."
        }
      }
    },
    signals: [
      { pos: "Đứng trước động từ thường / sau To Be", words: "always, usually, often, sometimes, rarely, never", example: "I always drink water in the morning." },
      { pos: "Đứng cuối câu (hoặc đầu câu)", words: "every day, every week, once a week, on Mondays", example: "She studies English every day." }
    ],
    clinic: [
      { wrong: "I very tired today.", right: "I am very tired today.", why: "Tired là tính từ, không phải động từ. Câu tiếng Anh bắt buộc phải có động từ 'am'." },
      { wrong: "She doesn't likes coffee.", right: "She doesn't like coffee.", why: "Đã mượn trợ động từ doesn't thì động từ chính phải trả về nguyên mẫu V0." }
    ],
    buildExercises: [
      { vi: "Cô ấy luôn uống cà phê vào buổi sáng.", words: ["She", "always", "drinks", "coffee", "in the morning."], answer: "She always drinks coffee in the morning." },
      { vi: "Họ không làm việc vào Chủ nhật.", words: ["They", "don't", "work", "on Sundays."], answer: "They don't work on Sundays." }
    ],
    fixExercises: [
      { vi: "Anh ấy xem TV mỗi tối.", wrong: "He watch TV every evening.", options: ["He watches TV every evening.", "He watching TV every evening.", "He is watch TV every evening."], correct: 0, why: "Chủ ngữ He số ít, động từ watch tận cùng bằng -ch nên thêm -es." },
      { vi: "Bạn có thích âm nhạc không?", wrong: "Are you like music?", options: ["Do you like music?", "Does you like music?", "You like music?"], correct: 0, why: "Like là động từ thường, câu hỏi phải mượn trợ động từ Do, không dùng Are." }
    ]
  },

  {
    id: "present-continuous",
    group: "present",
    groupLabel: "Hiện tại",
    core: true,
    vi: "Hiện tại tiếp diễn",
    en: "Present Continuous",
    tagline: "Diễn tả hành động đang diễn ra ngay tại thời điểm nói hoặc kế hoạch đã chốt gần.",
    timeline: { type: "now-span", label: "Đang diễn ra ngay lúc này" },
    usages: [
      "Hành động đang xảy ra ngay trước mắt lúc đang nói.",
      "Hành động mang tính tạm thời trong giai đoạn hiện tại (tuần này, tháng này).",
      "Kế hoạch tương lai gần đã sắp xếp chắc chắn (có giờ/địa điểm)."
    ],
    compare: {
      title: "Phân biệt Hiện tại tiếp diễn vs Hiện tại đơn",
      colA: "Hiện tại tiếp diễn",
      colB: "Hiện tại đơn",
      rows: [
        ["Tính chất", "Đang diễn ra lúc nói / Tạm thời", "Thói quen lặp lại / Lâu dài"],
        ["Dấu hiệu", "now, right now, at the moment, Look!", "every day, always, usually"],
        ["Lưu ý", "Không dùng với động từ trạng thái (know, want, like)", "Dùng bình thường với mọi động từ"]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S", "subj"], ["am / are", "aux"], ["V-ing", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["We", "subj"], ["are", "aux"], ["learning", "verb"], ["English", "obj"], ["right now.", "time"]],
          ipa: "/wiː ɑːr ˈlɜːrnɪŋ ˈɪŋɡlɪʃ raɪt naʊ/",
          vi: "Chúng tôi đang học tiếng Anh ngay lúc này.",
          note: "Bắt buộc có đủ 2 phần: to be (am/is/are) + V-ing."
        },
        neg: {
          formula: [["S", "subj"], ["are not (aren't)", "aux"], ["V-ing", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["We", "subj"], ["aren't", "aux"], ["watching", "verb"], ["TV", "obj"], ["at the moment.", "time"]],
          ipa: "/wiː ɑːrnt ˈwɑːtʃɪŋ ˌtiːˈviː æt ðə ˈmoʊmənt/",
          vi: "Lúc này chúng tôi không đang xem TV.",
          note: "Thêm not ngay sau am / is / are."
        },
        q: {
          formula: [["Are", "aux"], ["S", "subj"], ["V-ing", "verb"], ["O", "obj"], ["Time?", "time"]],
          tokens: [["Are", "aux"], ["you", "subj"], ["working", "verb"], ["from home", "obj"], ["today?", "time"]],
          ipa: "/ɑːr juː ˈwɜːrkɪŋ frʌm hoʊm təˈdeɪ/",
          vi: "Hôm nay bạn đang làm việc ở nhà à?",
          note: "Đảo am / is / are lên trước chủ ngữ."
        }
      },
      singular: {
        pos: {
          formula: [["S (số ít)", "subj"], ["is", "aux"], ["V-ing", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["He", "subj"], ["is", "aux"], ["cooking", "verb"], ["dinner", "obj"], ["now.", "time"]],
          ipa: "/hiː ɪz ˈkʊkɪŋ ˈdɪnər naʊ/",
          vi: "Anh ấy đang nấu bữa tối bây giờ.",
          note: "He/She/It đi với is + V-ing."
        },
        neg: {
          formula: [["S (số ít)", "subj"], ["is not (isn't)", "aux"], ["V-ing", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["He", "subj"], ["isn't", "aux"], ["sleeping", "verb"], ["in his room", "obj"], ["right now.", "time"]],
          ipa: "/hiː ˈɪznt ˈsliːpɪŋ ɪn hɪz ruːm raɪt naʊ/",
          vi: "Bây giờ anh ấy không đang ngủ trong phòng.",
          note: "Viết tắt is not thành isn't."
        },
        q: {
          formula: [["Is", "aux"], ["S (số ít)", "subj"], ["V-ing", "verb"], ["O", "obj"], ["Time?", "time"]],
          tokens: [["Is", "aux"], ["she", "subj"], ["coming", "verb"], ["to the party", "obj"], ["tonight?", "time"]],
          ipa: "/ɪz ʃiː ˈkʌmɪŋ tuː ðə ˈpɑːrti təˈnaɪt/",
          vi: "Tối nay cô ấy có đến bữa tiệc không?",
          note: "Come tận cùng bằng -e câm nên bỏ e trước khi thêm -ing."
        }
      }
    },
    signals: [
      { pos: "Đứng cuối câu", words: "now, right now, at the moment, at present, today", example: "It is raining right now." },
      { pos: "Đứng đầu câu (câu mệnh lệnh)", words: "Look!, Listen!, Be quiet!", example: "Look! The bus is coming." }
    ],
    clinic: [
      { wrong: "I working right now.", right: "I am working right now.", why: "Không bao giờ được bỏ động từ to be (am/is/are) trước V-ing." },
      { wrong: "I am knowing the answer.", right: "I know the answer.", why: "Know là động từ chỉ nhận thức/trạng thái, không chia ở thì tiếp diễn." }
    ],
    buildExercises: [
      { vi: "Nhìn kìa! Trời đang mưa bên ngoài.", words: ["Look!", "It", "is", "raining", "outside."], answer: "Look! It is raining outside." },
      { vi: "Bây giờ bạn đang làm gì thế?", words: ["What", "are", "you", "doing", "now?"], answer: "What are you doing now?" }
    ],
    fixExercises: [
      { vi: "Cô ấy đang viết một bức thư.", wrong: "She is writeing a letter.", options: ["She is writing a letter.", "She writing a letter.", "She writes a letter now."], correct: 0, why: "Write tận cùng bằng -e câm nên phải bỏ e trước khi thêm -ing." },
      { vi: "Họ đang không nghe tôi nói.", wrong: "They don't listening to me.", options: ["They aren't listening to me.", "They not listening to me.", "They isn't listening to me."], correct: 0, why: "Phủ định của tiếp diễn dùng aren't, không dùng don't." }
    ]
  },

  {
    id: "present-perfect",
    group: "present",
    groupLabel: "Hiện tại",
    core: true,
    vi: "Hiện tại hoàn thành",
    en: "Present Perfect",
    tagline: "Cầu nối giữa quá khứ và hiện tại: đã xảy ra (không rõ lúc nào) hoặc kéo dài đến tận bây giờ.",
    timeline: { type: "past-to-now", label: "Bắt đầu ở quá khứ, nối thẳng tới hiện tại" },
    usages: [
      "Hành động bắt đầu trong quá khứ và vẫn tiếp tục ở hiện tại (dùng since / for).",
      "Trải nghiệm trong đời tính đến hiện tại (đã từng / chưa từng).",
      "Hành động vừa mới xảy ra hoặc để lại kết quả rõ rệt ngay lúc này."
    ],
    compare: {
      title: "Phân biệt Hiện tại hoàn thành vs Quá khứ đơn",
      colA: "Hiện tại hoàn thành",
      colB: "Quá khứ đơn",
      rows: [
        ["Thời gian", "Không rõ thời điểm / Chưa kết thúc", "Có mốc thời gian cụ thể đã chấm dứt"],
        ["Dấu hiệu", "since, for, already, yet, ever, just", "yesterday, last week, ago, in 2020"],
        ["Ví dụ", "I have lost my key. (Bây giờ vẫn chưa tìm thấy)", "I lost my key yesterday. (Kể lại chuyện hôm qua)"]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S", "subj"], ["have", "aux"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["I", "subj"], ["have", "aux"], ["lived", "verb"], ["in this city", "obj"], ["for 5 years.", "time"]],
          ipa: "/aɪ hæv lɪvd ɪn ðɪs ˈsɪti fɔːr faɪv jɪrz/",
          vi: "Tôi đã sống ở thành phố này được 5 năm rồi.",
          note: "I/You/We/They dùng have + V3/ed."
        },
        neg: {
          formula: [["S", "subj"], ["haven't", "aux"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["I", "subj"], ["haven't", "aux"], ["finished", "verb"], ["my homework", "obj"], ["yet.", "time"]],
          ipa: "/aɪ ˈhævnt ˈfɪnɪʃt maɪ ˈhoʊmwɜːrk jet/",
          vi: "Tôi vẫn chưa làm xong bài tập về nhà.",
          note: "Yet đứng cuối câu phủ định và câu hỏi."
        },
        q: {
          formula: [["Have", "aux"], ["S", "subj"], ["(ever)", "time"], ["V3 / V-ed", "verb"], ["O?", "obj"]],
          tokens: [["Have", "aux"], ["you", "subj"], ["ever", "time"], ["eaten", "verb"], ["sushi?", "obj"]],
          ipa: "/hæv juː ˈevər ˈiːtn ˈsuːʃi/",
          vi: "Bạn đã bao giờ ăn sushi chưa?",
          note: "Eat -> ate (V2) -> eaten (V3). Ever chen giữa S và V3."
        }
      },
      singular: {
        pos: {
          formula: [["S (số ít)", "subj"], ["has", "aux"], ["V3 / V-ed", "verb"], ["O", "obj"]],
          tokens: [["She", "subj"], ["has", "aux"], ["already", "time"], ["bought", "verb"], ["a new phone.", "obj"]],
          ipa: "/ʃiː hæz ɔːlˈredi bɔːt ə nuː foʊn/",
          vi: "Cô ấy đã mua một chiếc điện thoại mới rồi.",
          note: "He/She/It dùng has + V3/ed. Already chen giữa has và V3."
        },
        neg: {
          formula: [["S (số ít)", "subj"], ["hasn't", "aux"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["He", "subj"], ["hasn't", "aux"], ["called", "verb"], ["me", "obj"], ["since Monday.", "time"]],
          ipa: "/hiː ˈhæznt kɔːld miː sɪns ˈmʌndeɪ/",
          vi: "Anh ấy chưa gọi cho tôi kể từ thứ Hai.",
          note: "Since + mốc thời gian (Monday, 2020)."
        },
        q: {
          formula: [["Has", "aux"], ["S (số ít)", "subj"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time?", "time"]],
          tokens: [["Has", "aux"], ["she", "subj"], ["arrived", "verb"], ["at the airport", "obj"], ["yet?", "time"]],
          ipa: "/hæz ʃiː əˈraɪvd æt ði ˈerpɔːrt jet/",
          vi: "Cô ấy đã tới sân bay chưa?",
          note: "Đảo Has lên đầu câu."
        }
      }
    },
    signals: [
      { pos: "Chen giữa have/has và V3", words: "just, already, ever, never", example: "I have just finished lunch." },
      { pos: "Đứng cuối câu", words: "yet, recently, lately, so far, since + mốc, for + khoảng", example: "We have known each other for 3 years." }
    ],
    clinic: [
      { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", why: "Yesterday là mốc quá khứ đã chấm dứt, bắt buộc dùng Quá khứ đơn." },
      { wrong: "She has went home.", right: "She has gone home.", why: "Sau has phải dùng V3 (gone), không dùng V2 (went)." }
    ],
    buildExercises: [
      { vi: "Tôi vừa mới ăn xong bữa trưa.", words: ["I", "have", "just", "eaten", "lunch."], answer: "I have just eaten lunch." },
      { vi: "Cô ấy chưa hoàn thành báo cáo.", words: ["She", "hasn't", "finished", "the report", "yet."], answer: "She hasn't finished the report yet." }
    ],
    fixExercises: [
      { vi: "Tôi đã sống ở đây từ năm 2020.", wrong: "I have lived here for 2020.", options: ["I have lived here since 2020.", "I lived here since 2020.", "I am living here since 2020."], correct: 0, why: "2020 là mốc thời gian cụ thể nên phải dùng since, không dùng for." },
      { vi: "Bạn đã từng đi Nhật chưa?", wrong: "Have you ever go to Japan?", options: ["Have you ever been to Japan?", "Did you ever been to Japan?", "Have you ever went to Japan?"], correct: 0, why: "Sau Have phải dùng V3 (been/gone), không dùng V0 (go) hay V2 (went)." }
    ]
  },

  {
    id: "present-perfect-continuous",
    group: "present",
    groupLabel: "Hiện tại",
    core: false,
    vi: "Hiện tại hoàn thành tiếp diễn",
    en: "Present Perfect Continuous",
    tagline: "Nhấn mạnh tính liên tục và độ dài của hành động kéo dài từ quá khứ tới hiện tại.",
    timeline: { type: "past-to-now-wave", label: "Liên tục không nghỉ từ quá khứ tới nay" },
    usages: [
      "Nhấn mạnh hành động đã diễn ra liên tục bao lâu (trả lời cho How long?).",
      "Giải thích dấu hiệu mệt mỏi/kết quả thấy ngay trước mắt (vd: mắt đỏ vì đã khóc)."
    ],
    compare: {
      title: "Phân biệt HT hoàn thành tiếp diễn vs HT hoàn thành",
      colA: "HT hoàn thành tiếp diễn",
      colB: "HT hoàn thành",
      rows: [
        ["Trọng tâm", "Nhấn mạnh quá trình liên tục (bao lâu)", "Nhấn mạnh kết quả / số lượng (bao nhiêu)"],
        ["Ví dụ", "I have been reading for 2 hours.", "I have read 30 pages."]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S", "subj"], ["have been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["We", "subj"], ["have been", "aux"], ["waiting", "verb"], ["for an hour.", "time"]],
          ipa: "/wiː hæv bɪn ˈweɪtɪŋ fɔːr æn ˈaʊər/",
          vi: "Chúng tôi đã đợi suốt một tiếng đồng hồ rồi.",
          note: "Cấu trúc cố định: have/has + been + V-ing."
        },
        neg: {
          formula: [["S", "subj"], ["haven't been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["I", "subj"], ["haven't been", "aux"], ["sleeping", "verb"], ["well lately.", "time"]],
          ipa: "/aɪ ˈhævnt bɪn ˈsliːpɪŋ wel ˈleɪtli/",
          vi: "Dạo gần đây tôi ngủ không ngon.",
          note: "Thêm not sau have -> haven't been + V-ing."
        },
        q: {
          formula: [["How long", "time"], ["have", "aux"], ["S", "subj"], ["been", "aux"], ["V-ing?", "verb"]],
          tokens: [["How long", "time"], ["have", "aux"], ["you", "subj"], ["been", "aux"], ["studying?", "verb"]],
          ipa: "/haʊ lɔːŋ hæv juː bɪn ˈstʌdiɪŋ/",
          vi: "Bạn đã học liên tục bao lâu rồi?",
          note: "Đảo have lên trước S, giữ been ở sau S."
        }
      },
      singular: {
        pos: {
          formula: [["S (số ít)", "subj"], ["has been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["It", "subj"], ["has been", "aux"], ["raining", "verb"], ["all morning.", "time"]],
          ipa: "/ɪt hæz bɪn ˈreɪnɪŋ ɔːl ˈmɔːrnɪŋ/",
          vi: "Trời đã mưa suốt cả buổi sáng.",
          note: "Chủ ngữ số ít dùng has been + V-ing."
        },
        neg: {
          formula: [["S (số ít)", "subj"], ["hasn't been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["She", "subj"], ["hasn't been", "aux"], ["working", "verb"], ["here long.", "time"]],
          ipa: "/ʃiː ˈhæznt bɪn ˈwɜːrkɪŋ hɪr lɔːŋ/",
          vi: "Cô ấy chưa làm việc ở đây lâu.",
          note: "Has not -> hasn't."
        },
        q: {
          formula: [["Has", "aux"], ["S (số ít)", "subj"], ["been", "aux"], ["V-ing", "verb"], ["Time?", "time"]],
          tokens: [["Has", "aux"], ["he", "subj"], ["been", "aux"], ["running", "verb"], ["all day?", "time"]],
          ipa: "/hæz hiː bɪn ˈrʌnɪŋ ɔːl deɪ/",
          vi: "Anh ấy đã chạy suốt cả ngày à?",
          note: "Run gấp đôi chữ n thành running."
        }
      }
    },
    signals: [
      { pos: "Đứng cuối câu", words: "all day, all morning, for hours, since morning, lately", example: "She has been studying all afternoon." }
    ],
    clinic: [
      { wrong: "I am waiting for you for 2 hours.", right: "I have been waiting for you for 2 hours.", why: "Có khoảng thời gian kéo dài tới hiện tại (for 2 hours) không dùng Hiện tại tiếp diễn." },
      { wrong: "He has been knowing me for years.", right: "He has known me for years.", why: "Know là động từ trạng thái, không chia tiếp diễn." }
    ],
    buildExercises: [
      { vi: "Trời đã mưa suốt cả ngày.", words: ["It", "has", "been", "raining", "all day."], answer: "It has been raining all day." },
      { vi: "Tôi đã đợi xe buýt được 30 phút rồi.", words: ["I", "have", "been", "waiting", "for 30 minutes."], answer: "I have been waiting for 30 minutes." }
    ],
    fixExercises: [
      { vi: "Cô ấy đã làm việc ở đây từ 8 giờ sáng.", wrong: "She has working here since 8 AM.", options: ["She has been working here since 8 AM.", "She is working here since 8 AM.", "She worked here since 8 AM."], correct: 0, why: "Thiếu 'been' giữa has và V-ing." },
      { vi: "Bạn đã học tiếng Anh bao lâu rồi?", wrong: "How long are you learning English?", options: ["How long have you been learning English?", "How long do you learn English?", "How long did you learning English?"], correct: 0, why: "Hỏi độ dài từ quá khứ đến hiện tại dùng How long have you been + V-ing." }
    ]
  },

  // ==================== NHÓM QUÁ KHỨ ====================
  {
    id: "past-simple",
    group: "past",
    groupLabel: "Quá khứ",
    core: true,
    vi: "Quá khứ đơn",
    en: "Past Simple",
    tagline: "Diễn tả hành động đã xảy ra và chấm dứt hoàn toàn tại một mốc thời gian trong quá khứ.",
    timeline: { type: "past-point", label: "Một điểm đã chốt và khép lại ở quá khứ" },
    usages: [
      "Hành động đã xảy ra và kết thúc hẳn trong quá khứ (hôm qua, tuần trước).",
      "Chuỗi các hành động xảy ra nối tiếp nhau trong một câu chuyện kể."
    ],
    compare: {
      title: "Phân biệt Quá khứ đơn vs Quá khứ tiếp diễn",
      colA: "Quá khứ đơn",
      colB: "Quá khứ tiếp diễn",
      rows: [
        ["Vai trò", "Hành động ngắn, cắt ngang, đã xong", "Hành động dài, đang diễn ra làm nền"],
        ["Ví dụ", "The phone rang (đổ chuông).", "I was sleeping (đang ngủ)."]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S", "subj"], ["V2 / V-ed", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["I", "subj"], ["got", "verb"], ["enough sleep", "obj"], ["last night.", "time"]],
          ipa: "/aɪ ɡɑːt ɪˈnʌf sliːp læst naɪt/",
          vi: "Tối qua tôi đã ngủ đủ giấc.",
          note: "Quá khứ đơn dùng chung V2/ed cho mọi chủ ngữ. Get -> got."
        },
        neg: {
          formula: [["S", "subj"], ["did not (didn't)", "aux"], ["V0", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["I", "subj"], ["didn't", "aux"], ["get", "verb"], ["enough sleep", "obj"], ["last night.", "time"]],
          ipa: "/aɪ ˈdɪdnt ɡet ɪˈnʌf sliːp læst naɪt/",
          vi: "Tối qua tôi đã không ngủ đủ giấc.",
          note: "Đã có didn't thì động từ trả về nguyên mẫu V0 (get, không dùng got)."
        },
        q: {
          formula: [["Did", "aux"], ["S", "subj"], ["V0", "verb"], ["O", "obj"], ["Time?", "time"]],
          tokens: [["Did", "aux"], ["you", "subj"], ["sleep", "verb"], ["well", "obj"], ["last night?", "time"]],
          ipa: "/dɪd juː sliːp wel læst naɪt/",
          vi: "Tối qua bạn có ngủ ngon không?",
          note: "Mượn Did đầu câu + V0."
        }
      },
      singular: {
        pos: {
          formula: [["S", "subj"], ["V2 / V-ed", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["She", "subj"], ["bought", "verb"], ["a laptop", "obj"], ["yesterday.", "time"]],
          ipa: "/ʃiː bɔːt ə ˈlæptɑːp ˈjestərdeɪ/",
          vi: "Hôm qua cô ấy đã mua một chiếc laptop.",
          note: "Buy -> bought (bất quy tắc)."
        },
        neg: {
          formula: [["S", "subj"], ["didn't", "aux"], ["V0", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["She", "subj"], ["didn't", "aux"], ["buy", "verb"], ["that shirt", "obj"], ["yesterday.", "time"]],
          ipa: "/ʃiː ˈdɪdnt baɪ ðæt ʃɜːrt ˈjestərdeɪ/",
          vi: "Hôm qua cô ấy đã không mua chiếc áo đó.",
          note: "Sau didn't dùng buy (V0)."
        },
        q: {
          formula: [["Did", "aux"], ["S", "subj"], ["V0", "verb"], ["O", "obj"], ["Time?", "time"]],
          tokens: [["Did", "aux"], ["he", "subj"], ["go", "verb"], ["to work", "obj"], ["yesterday?", "time"]],
          ipa: "/dɪd hiː ɡoʊ tuː wɜːrk ˈjestərdeɪ/",
          vi: "Hôm qua anh ấy có đi làm không?",
          note: "Sau Did dùng go (V0), không dùng went."
        }
      }
    },
    signals: [
      { pos: "Đứng cuối câu (hoặc đầu câu)", words: "yesterday, last night, last week, 2 days ago, in 2020", example: "We met two years ago." }
    ],
    clinic: [
      { wrong: "Yesterday I enough sleep last night.", right: "I got enough sleep last night.", why: "Thiếu động từ (got) và bị lặp 2 mốc thời gian (yesterday + last night)." },
      { wrong: "I didn't went to school.", right: "I didn't go to school.", why: "Đã có trợ động từ didn't thì động từ phải trả về nguyên mẫu V0 (go)." }
    ],
    buildExercises: [
      { vi: "Tối qua tôi đã không ngủ đủ giấc.", words: ["I", "didn't", "get", "enough sleep", "last night."], answer: "I didn't get enough sleep last night." },
      { vi: "Hôm qua cô ấy đã đi đến siêu thị.", words: ["She", "went", "to the supermarket", "yesterday."], answer: "She went to the supermarket yesterday." }
    ],
    fixExercises: [
      { vi: "Hôm qua anh ấy không đi làm.", wrong: "He didn't went to work yesterday.", options: ["He didn't go to work yesterday.", "He wasn't go to work yesterday.", "He not went to work yesterday."], correct: 0, why: "Sau didn't bắt buộc dùng V0 (go)." },
      { vi: "Tuần trước bạn có gặp Nam không?", wrong: "Did you met Nam last week?", options: ["Did you meet Nam last week?", "Were you meet Nam last week?", "Do you met Nam last week?"], correct: 0, why: "Đã có Did thì meet giữ nguyên mẫu V0." }
    ]
  },

  {
    id: "past-continuous",
    group: "past",
    groupLabel: "Quá khứ",
    core: true,
    vi: "Quá khứ tiếp diễn",
    en: "Past Continuous",
    tagline: "Diễn tả hành động đang diễn ra tại một giờ cụ thể trong quá khứ hoặc đang làm nền thì bị cắt ngang.",
    timeline: { type: "past-span", label: "Đang diễn ra tại một thời điểm quá khứ" },
    usages: [
      "Hành động đang xảy ra tại một giờ chính xác trong quá khứ (at 8 PM yesterday).",
      "Hành động đang diễn ra (was/were + V-ing) thì hành động khác xen vào (V2/ed)."
    ],
    compare: {
      title: "Phân biệt Quá khứ tiếp diễn vs Quá khứ đơn",
      colA: "Quá khứ tiếp diễn",
      colB: "Quá khứ đơn",
      rows: [
        ["Dấu hiệu giờ", "at 8 PM yesterday (đúng lúc 8 giờ)", "yesterday (cả ngày hôm qua)"],
        ["Trong câu ghép", "Hành động dài làm nền (while)", "Hành động ngắn xen vào (when)"]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S (số nhiều)", "subj"], ["were", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["We", "subj"], ["were", "aux"], ["having dinner", "verb"], ["at 7 PM yesterday.", "time"]],
          ipa: "/wiː wɜːr ˈhævɪŋ ˈdɪnər æt ˈsevən piː em ˈjestərdeɪ/",
          vi: "Lúc 7 giờ tối hôm qua chúng tôi đang ăn tối.",
          note: "You/We/They đi với were + V-ing."
        },
        neg: {
          formula: [["S", "subj"], ["weren't", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["They", "subj"], ["weren't", "aux"], ["watching TV", "verb"], ["at that time.", "time"]],
          ipa: "/ðeɪ wɜːrnt ˈwɑːtʃɪŋ ˌtiːˈviː æt ðæt taɪm/",
          vi: "Vào lúc đó họ không đang xem TV.",
          note: "Were not -> weren't."
        },
        q: {
          formula: [["Were", "aux"], ["S", "subj"], ["V-ing", "verb"], ["Time?", "time"]],
          tokens: [["Were", "aux"], ["you", "subj"], ["sleeping", "verb"], ["when I called?", "time"]],
          ipa: "/wɜːr juː ˈsliːpɪŋ wen aɪ kɔːld/",
          vi: "Lúc tôi gọi bạn có đang ngủ không?",
          note: "Đảo Were lên đầu câu."
        }
      },
      singular: {
        pos: {
          formula: [["S (I/He/She/It)", "subj"], ["was", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["I", "subj"], ["was", "aux"], ["driving", "verb"], ["when it rained.", "time"]],
          ipa: "/aɪ wʌz ˈdraɪvɪŋ wen ɪt reɪnd/",
          vi: "Tôi đang lái xe thì trời đổ mưa.",
          note: "Lưu ý: I đi với was (không đi với were)."
        },
        neg: {
          formula: [["S", "subj"], ["wasn't", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["He", "subj"], ["wasn't", "aux"], ["listening", "verb"], ["at that moment.", "time"]],
          ipa: "/hiː ˈwʌznt ˈlɪsnɪŋ æt ðæt ˈmoʊmənt/",
          vi: "Lúc đó anh ấy không đang lắng nghe.",
          note: "Was not -> wasn't."
        },
        q: {
          formula: [["Was", "aux"], ["S", "subj"], ["V-ing", "verb"], ["Time?", "time"]],
          tokens: [["Was", "aux"], ["she", "subj"], ["studying", "verb"], ["at 9 PM last night?", "time"]],
          ipa: "/wʌz ʃiː ˈstʌdiɪŋ æt naɪn piː em læst naɪt/",
          vi: "Lúc 9 giờ tối qua cô ấy có đang học không?",
          note: "Đảo Was lên đầu câu."
        }
      }
    },
    signals: [
      { pos: "Giờ cụ thể ở quá khứ", words: "at 8 PM yesterday, at this time last week, at that moment", example: "I was working at 10 AM yesterday." },
      { pos: "Liên từ nối 2 mệnh đề", words: "while (trong khi), when (khi)", example: "While I was cooking, he arrived." }
    ],
    clinic: [
      { wrong: "I were sleeping at 10 PM.", right: "I was sleeping at 10 PM.", why: "Chủ ngữ I đi với was, không đi với were." },
      { wrong: "When I was walking, I was seeing him.", right: "When I was walking, I saw him.", why: "Hành động xen vào (nhìn thấy) phải chia Quá khứ đơn (saw)." }
    ],
    buildExercises: [
      { vi: "Lúc 8 giờ tối qua tôi đang học tiếng Anh.", words: ["I", "was", "studying", "English", "at 8 PM yesterday."], answer: "I was studying English at 8 PM yesterday." },
      { vi: "Khi tôi đang nấu ăn thì điện thoại reo.", words: ["While", "I", "was", "cooking,", "the phone rang."], answer: "While I was cooking, the phone rang." }
    ],
    fixExercises: [
      { vi: "Lúc tôi gọi bạn đang làm gì thế?", wrong: "What did you doing when I called?", options: ["What were you doing when I called?", "What was you doing when I called?", "What are you doing when I called?"], correct: 0, why: "You đi với were + V-ing, không dùng did + V-ing." },
      { vi: "Lúc đó trời đang mưa to.", wrong: "It raining heavily at that time.", options: ["It was raining heavily at that time.", "It were raining heavily at that time.", "It is raining heavily at that time."], correct: 0, why: "Thiếu was trước V-ing ở quá khứ." }
    ]
  },

  {
    id: "past-perfect",
    group: "past",
    groupLabel: "Quá khứ",
    core: false,
    vi: "Quá khứ hoàn thành",
    en: "Past Perfect",
    tagline: "Quá khứ của quá khứ: hành động xảy ra và hoàn tất TRƯỚC một hành động quá khứ khác.",
    timeline: { type: "past-before-past", label: "Xảy ra trước một mốc quá khứ khác" },
    usages: [
      "Trong 2 hành động ở quá khứ, hành động xảy ra trước dùng had + V3, hành động sau dùng V2/ed.",
      "Hành động đã xong trước một mốc giờ trong quá khứ (by 9 PM yesterday)."
    ],
    compare: {
      title: "Phân biệt Quá khứ hoàn thành vs Quá khứ đơn",
      colA: "Quá khứ hoàn thành",
      colB: "Quá khứ đơn",
      rows: [
        ["Thứ tự", "Xảy ra TRƯỚC", "Xảy ra SAU"],
        ["Ví dụ", "The train had left (tàu đã chạy rồi)", "when I arrived (khi tôi tới ga)."]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S", "subj"], ["had", "aux"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["We", "subj"], ["had", "aux"], ["finished", "verb"], ["dinner", "obj"], ["before he arrived.", "time"]],
          ipa: "/wiː hæd ˈfɪnɪʃt ˈdɪnər bɪˈfɔːr hiː əˈraɪvd/",
          vi: "Chúng tôi đã ăn tối xong trước khi anh ấy tới.",
          note: "Mọi chủ ngữ đều dùng chung had + V3/ed."
        },
        neg: {
          formula: [["S", "subj"], ["hadn't", "aux"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["They", "subj"], ["hadn't", "aux"], ["met", "verb"], ["each other", "obj"], ["before 2020.", "time"]],
          ipa: "/ðeɪ ˈhædnt met iːtʃ ˈʌðər bɪˈfɔːr ˌtwenti ˈtwenti/",
          vi: "Trước năm 2020 họ chưa từng gặp nhau.",
          note: "Had not -> hadn't."
        },
        q: {
          formula: [["Had", "aux"], ["S", "subj"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time?", "time"]],
          tokens: [["Had", "aux"], ["you", "subj"], ["left", "verb"], ["the office", "obj"], ["before 6 PM?", "time"]],
          ipa: "/hæd juː left ði ˈɔːfɪs bɪˈfɔːr sɪks piː em/",
          vi: "Bạn đã rời văn phòng trước 6 giờ tối chưa?",
          note: "Đảo Had lên đầu câu."
        }
      },
      singular: {
        pos: {
          formula: [["S", "subj"], ["had", "aux"], ["V3 / V-ed", "verb"], ["Time", "time"]],
          tokens: [["The train", "subj"], ["had", "aux"], ["left", "verb"], ["when I arrived.", "time"]],
          ipa: "/ðə treɪn hæd left wen aɪ əˈraɪvd/",
          vi: "Khi tôi tới thì tàu đã chạy mất rồi.",
          note: "Leave -> left (V2) -> left (V3)."
        },
        neg: {
          formula: [["S", "subj"], ["hadn't", "aux"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["She", "subj"], ["hadn't", "aux"], ["eaten", "verb"], ["anything", "obj"], ["before the meeting.", "time"]],
          ipa: "/ʃiː ˈhædnt ˈiːtn ˈeniθɪŋ bɪˈfɔːr ðə ˈmiːtɪŋ/",
          vi: "Cô ấy chưa ăn gì trước cuộc họp.",
          note: "Sau hadn't dùng V3 (eaten)."
        },
        q: {
          formula: [["Had", "aux"], ["S", "subj"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time?", "time"]],
          tokens: [["Had", "aux"], ["he", "subj"], ["done", "verb"], ["his work", "obj"], ["by 5 PM?", "time"]],
          ipa: "/hæd hiː dʌn hɪz wɜːrk baɪ faɪv piː em/",
          vi: "Trước 5 giờ chiều anh ấy đã làm xong việc chưa?",
          note: "Do -> did -> done (V3)."
        }
      }
    },
    signals: [
      { pos: "Nối 2 mốc quá khứ", words: "before, after, by the time, by + mốc quá khứ", example: "By the time we got there, the shop had closed." }
    ],
    clinic: [
      { wrong: "Before I went to bed, I brushed my teeth.", right: "Before I went to bed, I had brushed my teeth.", why: "Nếu muốn nhấn mạnh rõ hành động xảy ra trước một mốc quá khứ khác, dùng had + V3." },
      { wrong: "The bus had went.", right: "The bus had gone.", why: "Sau had phải là V3 (gone), không phải V2 (went)." }
    ],
    buildExercises: [
      { vi: "Khi tôi tới ga thì tàu đã rời đi rồi.", words: ["The train", "had", "left", "when", "I arrived."], answer: "The train had left when I arrived." },
      { vi: "Cô ấy đã làm xong việc trước 5 giờ chiều.", words: ["She", "had", "finished", "her work", "before 5 PM."], answer: "She had finished her work before 5 PM." }
    ],
    fixExercises: [
      { vi: "Trước khi anh ấy đến, chúng tôi đã ăn tối rồi.", wrong: "We have eaten dinner before he came.", options: ["We had eaten dinner before he came.", "We ate dinner before he had came.", "We had ate dinner before he came."], correct: 0, why: "Trước mốc quá khứ (came) phải dùng had + V3 (had eaten)." },
      { vi: "Họ chưa từng thấy tuyết trước năm 2022.", wrong: "They hadn't saw snow before 2022.", options: ["They hadn't seen snow before 2022.", "They didn't seen snow before 2022.", "They haven't seen snow before 2022."], correct: 0, why: "Sau hadn't phải dùng V3 (seen)." }
    ]
  },

  {
    id: "past-perfect-continuous",
    group: "past",
    groupLabel: "Quá khứ",
    core: false,
    vi: "Quá khứ hoàn thành tiếp diễn",
    en: "Past Perfect Continuous",
    tagline: "Nhấn mạnh hành động đã diễn ra liên tục bao lâu TRƯỚC một mốc thời gian trong quá khứ.",
    timeline: { type: "past-before-past-wave", label: "Liên tục kéo dài trước 1 mốc quá khứ" },
    usages: [
      "Nhấn mạnh thời lượng liên tục của hành động trước khi một việc quá khứ khác xảy ra.",
      "Giải thích nguyên nhân của một trạng thái trong quá khứ (mệt vì đã chạy suốt 2 tiếng)."
    ],
    compare: {
      title: "Phân biệt QK hoàn thành tiếp diễn vs QK hoàn thành",
      colA: "QK hoàn thành tiếp diễn",
      colB: "QK hoàn thành",
      rows: [
        ["Trọng tâm", "Độ dài liên tục (for 2 hours)", "Kết quả hoàn tất (3 chapters)"]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S", "subj"], ["had been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["We", "subj"], ["had been", "aux"], ["waiting", "verb"], ["for an hour before he came.", "time"]],
          ipa: "/wiː hæd bɪn ˈweɪtɪŋ fɔːr æn ˈaʊər bɪˈfɔːr hiː keɪm/",
          vi: "Chúng tôi đã đợi suốt 1 tiếng trước khi anh ấy tới.",
          note: "Mọi chủ ngữ dùng chung had been + V-ing."
        },
        neg: {
          formula: [["S", "subj"], ["hadn't been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["They", "subj"], ["hadn't been", "aux"], ["working", "verb"], ["long when it rained.", "time"]],
          ipa: "/ðeɪ ˈhædnt bɪn ˈwɜːrkɪŋ lɔːŋ wen ɪt reɪnd/",
          vi: "Họ chưa làm việc được lâu thì trời mưa.",
          note: "Had not -> hadn't."
        },
        q: {
          formula: [["How long", "time"], ["had", "aux"], ["S", "subj"], ["been", "aux"], ["V-ing?", "verb"]],
          tokens: [["How long", "time"], ["had", "aux"], ["you", "subj"], ["been", "aux"], ["driving?", "verb"]],
          ipa: "/haʊ lɔːŋ hæd juː bɪn ˈdraɪvɪŋ/",
          vi: "Lúc đó bạn đã lái xe liên tục bao lâu rồi?",
          note: "Đảo had lên trước chủ ngữ."
        }
      },
      singular: {
        pos: {
          formula: [["S", "subj"], ["had been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["She", "subj"], ["had been", "aux"], ["studying", "verb"], ["for 3 hours before the exam.", "time"]],
          ipa: "/ʃiː hæd bɪn ˈstʌdiɪŋ fɔːr θriː ˈaʊərz bɪˈfɔːr ði ɪɡˈzæm/",
          vi: "Cô ấy đã học liên tục 3 tiếng trước kỳ thi.",
          note: "Nhấn mạnh khoảng thời gian for 3 hours."
        },
        neg: {
          formula: [["S", "subj"], ["hadn't been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["He", "subj"], ["hadn't been", "aux"], ["sleeping", "verb"], ["well before the trip.", "time"]],
          ipa: "/hiː ˈhædnt bɪn ˈsliːpɪŋ wel bɪˈfɔːr ðə trɪp/",
          vi: "Trước chuyến đi anh ấy đã không ngủ ngon.",
          note: "Hadn't been + V-ing."
        },
        q: {
          formula: [["Had", "aux"], ["S", "subj"], ["been", "aux"], ["V-ing", "verb"], ["Time?", "time"]],
          tokens: [["Had", "aux"], ["it", "subj"], ["been", "aux"], ["raining", "verb"], ["before you woke up?", "time"]],
          ipa: "/hæd ɪt bɪn ˈreɪnɪŋ bɪˈfɔːr juː woʊk ʌp/",
          vi: "Trước khi bạn thức dậy trời đã mưa suốt à?",
          note: "Đảo Had lên đầu."
        }
      }
    },
    signals: [
      { pos: "Khoảng thời gian + mốc quá khứ", words: "for ... before, until then, all day before", example: "He was tired because he had been running for 2 hours." }
    ],
    clinic: [
      { wrong: "I was waiting for 2 hours before the bus came.", right: "I had been waiting for 2 hours before the bus came.", why: "Có độ dài thời gian kéo dài đến trước một mốc quá khứ phải dùng had been + V-ing." }
    ],
    buildExercises: [
      { vi: "Cô ấy đã đợi suốt 1 tiếng trước khi anh ấy tới.", words: ["She", "had", "been", "waiting", "for an hour."], answer: "She had been waiting for an hour." }
    ],
    fixExercises: [
      { vi: "Anh ấy mệt vì đã chạy suốt 2 tiếng.", wrong: "He was tired because he has been running.", options: ["He was tired because he had been running.", "He was tired because he is running.", "He was tired because he was run."], correct: 0, why: "Bối cảnh ở quá khứ (was tired) nên phải lùi về had been running." }
    ]
  },

  // ==================== NHÓM TƯƠNG LAI ====================
  {
    id: "future-simple",
    group: "future",
    groupLabel: "Tương lai",
    core: true,
    vi: "Tương lai đơn",
    en: "Future Simple",
    tagline: "Diễn tả quyết định nảy ra ngay lúc nói, lời hứa, lời đề nghị giúp đỡ hoặc dự đoán.",
    timeline: { type: "future-point", label: "Một điểm ở tương lai" },
    usages: [
      "Quyết định tức thì ngay lúc nói (Trời nóng quá, tôi sẽ bật quạt).",
      "Lời hứa, lời đề nghị giúp đỡ (I will help you).",
      "Dự đoán theo cảm tính (I think it will rain)."
    ],
    compare: {
      title: "Phân biệt Will vs Be going to",
      colA: "Will + V0",
      colB: "Be going to + V0",
      rows: [
        ["Quyết định", "Nảy ra ngay lúc nói", "Đã lên kế hoạch từ trước"],
        ["Dự đoán", "Theo cảm tính (I think...)", "Có bằng chứng rõ rệt (mây đen kéo tới)"]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S", "subj"], ["will", "aux"], ["V0", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["I", "subj"], ["will", "aux"], ["call", "verb"], ["you", "obj"], ["tomorrow.", "time"]],
          ipa: "/aɪ wɪl kɔːl juː təˈmɑːroʊ/",
          vi: "Ngày mai tôi sẽ gọi cho bạn.",
          note: "Sau will luôn là động từ nguyên mẫu V0 cho mọi chủ ngữ."
        },
        neg: {
          formula: [["S", "subj"], ["will not (won't)", "aux"], ["V0", "verb"], ["O", "obj"]],
          tokens: [["I", "subj"], ["won't", "aux"], ["forget", "verb"], ["your birthday.", "obj"]],
          ipa: "/aɪ woʊnt fərˈɡet jʊr ˈbɜːrθdeɪ/",
          vi: "Tôi sẽ không quên sinh nhật bạn đâu.",
          note: "Will not viết tắt là won't."
        },
        q: {
          formula: [["Will", "aux"], ["S", "subj"], ["V0", "verb"], ["O", "obj"], ["Time?", "time"]],
          tokens: [["Will", "aux"], ["you", "subj"], ["help", "verb"], ["me", "obj"], ["tonight?", "time"]],
          ipa: "/wɪl juː help miː təˈnaɪt/",
          vi: "Tối nay bạn sẽ giúp tôi chứ?",
          note: "Đảo Will lên đầu câu."
        }
      },
      singular: {
        pos: {
          formula: [["S", "subj"], ["will", "aux"], ["V0", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["She", "subj"], ["will", "aux"], ["finish", "verb"], ["the project", "obj"], ["next week.", "time"]],
          ipa: "/ʃiː wɪl ˈfɪnɪʃ ðə ˈprɑːdʒekt nekst wiːk/",
          vi: "Tuần tới cô ấy sẽ hoàn thành dự án.",
          note: "Không thêm s/es sau will (dù chủ ngữ là She)."
        },
        neg: {
          formula: [["S", "subj"], ["won't", "aux"], ["V0", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["He", "subj"], ["won't", "aux"], ["be", "verb"], ["late", "obj"], ["tomorrow.", "time"]],
          ipa: "/hiː woʊnt biː leɪt təˈmɑːroʊ/",
          vi: "Ngày mai anh ấy sẽ không đi trễ.",
          note: "Late là tính từ nên cần động từ nguyên mẫu 'be' sau won't."
        },
        q: {
          formula: [["Will", "aux"], ["S", "subj"], ["V0", "verb"], ["Time?", "time"]],
          tokens: [["Will", "aux"], ["it", "subj"], ["rain", "verb"], ["tomorrow?", "time"]],
          ipa: "/wɪl ɪt reɪn təˈmɑːroʊ/",
          vi: "Ngày mai trời có mưa không?",
          note: "Will + S + V0."
        }
      }
    },
    signals: [
      { pos: "Đứng cuối câu", words: "tomorrow, next week, next month, soon, in 2 days", example: "I will see you tomorrow." },
      { pos: "Đứng đầu câu (dự đoán)", words: "I think, I promise, I hope, maybe, probably", example: "I think she will pass the test." }
    ],
    clinic: [
      { wrong: "I will to go home.", right: "I will go home.", why: "Sau will dùng thẳng V0, không thêm 'to'." },
      { wrong: "She will happy.", right: "She will be happy.", why: "Happy là tính từ, bắt buộc phải có động từ 'be' sau will." }
    ],
    buildExercises: [
      { vi: "Ngày mai tôi sẽ gọi cho bạn.", words: ["I", "will", "call", "you", "tomorrow."], answer: "I will call you tomorrow." },
      { vi: "Tôi hứa tôi sẽ không đi trễ.", words: ["I", "promise", "I", "won't", "be late."], answer: "I promise I won't be late." }
    ],
    fixExercises: [
      { vi: "Cô ấy sẽ mua một chiếc xe mới.", wrong: "She will buys a new car.", options: ["She will buy a new car.", "She will to buy a new car.", "She will buying a new car."], correct: 0, why: "Sau will động từ luôn ở dạng nguyên mẫu V0 (buy)." },
      { vi: "Anh ấy sẽ rất vui.", wrong: "He will very happy.", options: ["He will be very happy.", "He will is very happy.", "He is will happy."], correct: 0, why: "Thiếu động từ nguyên mẫu 'be' trước tính từ happy." }
    ]
  },

  {
    id: "future-continuous",
    group: "future",
    groupLabel: "Tương lai",
    core: false,
    vi: "Tương lai tiếp diễn",
    en: "Future Continuous",
    tagline: "Diễn tả hành động sẽ ĐANG diễn ra tại một thời điểm cụ thể trong tương lai.",
    timeline: { type: "future-span", label: "Sẽ đang diễn ra tại 1 giờ cụ thể ở tương lai" },
    usages: [
      "Hành động sẽ đang xảy ra vào một giờ xác định trong tương lai (at 9 AM tomorrow)."
    ],
    compare: {
      title: "Phân biệt Tương lai tiếp diễn vs Tương lai đơn",
      colA: "Tương lai tiếp diễn",
      colB: "Tương lai đơn",
      rows: [
        ["Thời điểm", "Tại đúng một giờ cụ thể (at 8 PM tomorrow)", "Nói chung ở tương lai (tomorrow)"]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S", "subj"], ["will be", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["We", "subj"], ["will be", "aux"], ["flying", "verb"], ["at 10 AM tomorrow.", "time"]],
          ipa: "/wiː wɪl biː ˈflaɪɪŋ æt ten eɪ em təˈmɑːroʊ/",
          vi: "Lúc 10 giờ sáng mai chúng tôi sẽ đang bay.",
          note: "Cố định will be + V-ing."
        },
        neg: {
          formula: [["S", "subj"], ["won't be", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["I", "subj"], ["won't be", "aux"], ["working", "verb"], ["at this time next week.", "time"]],
          ipa: "/aɪ woʊnt biː ˈwɜːrkɪŋ æt ðɪs taɪm nekst wiːk/",
          vi: "Giờ này tuần sau tôi sẽ không đang làm việc đâu.",
          note: "Won't be + V-ing."
        },
        q: {
          formula: [["Will", "aux"], ["S", "subj"], ["be", "aux"], ["V-ing", "verb"], ["Time?", "time"]],
          tokens: [["Will", "aux"], ["you", "subj"], ["be", "aux"], ["using", "verb"], ["the car tonight?", "time"]],
          ipa: "/wɪl juː biː ˈjuːzɪŋ ðə kɑːr təˈnaɪt/",
          vi: "Tối nay bạn có sẽ đang dùng xe không?",
          note: "Đảo Will lên đầu."
        }
      },
      singular: {
        pos: {
          formula: [["S", "subj"], ["will be", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["She", "subj"], ["will be", "aux"], ["studying", "verb"], ["at 8 PM tonight.", "time"]],
          ipa: "/ʃiː wɪl biː ˈstʌdiɪŋ æt eɪt piː em təˈnaɪt/",
          vi: "Lúc 8 giờ tối nay cô ấy sẽ đang học bài.",
          note: "Will be + V-ing cho mọi chủ ngữ."
        },
        neg: {
          formula: [["S", "subj"], ["won't be", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["He", "subj"], ["won't be", "aux"], ["sleeping", "verb"], ["at 7 AM tomorrow.", "time"]],
          ipa: "/hiː woʊnt biː ˈsliːpɪŋ æt ˈsevən eɪ em təˈmɑːroʊ/",
          vi: "Lúc 7 giờ sáng mai anh ấy sẽ không đang ngủ.",
          note: "Won't be + V-ing."
        },
        q: {
          formula: [["Will", "aux"], ["S", "subj"], ["be", "aux"], ["V-ing", "verb"], ["Time?", "time"]],
          tokens: [["Will", "aux"], ["she", "subj"], ["be", "aux"], ["waiting", "verb"], ["at the station?", "time"]],
          ipa: "/wɪl ʃiː biː ˈweɪtɪŋ æt ðə ˈsteɪʃn/",
          vi: "Cô ấy sẽ đang đợi ở nhà ga chứ?",
          note: "Will + S + be + V-ing."
        }
      }
    },
    signals: [
      { pos: "Giờ cụ thể ở tương lai", words: "at 8 PM tomorrow, at this time next week", example: "At this time tomorrow, I will be relaxing on the beach." }
    ],
    clinic: [
      { wrong: "I will working at 9 AM tomorrow.", right: "I will be working at 9 AM tomorrow.", why: "Thiếu 'be' giữa will và V-ing." }
    ],
    buildExercises: [
      { vi: "Lúc 9 giờ sáng mai tôi sẽ đang làm việc.", words: ["I", "will", "be", "working", "at 9 AM tomorrow."], answer: "I will be working at 9 AM tomorrow." }
    ],
    fixExercises: [
      { vi: "Giờ này tuần sau họ sẽ đang du lịch.", wrong: "They will traveling at this time next week.", options: ["They will be traveling at this time next week.", "They are will traveling at this time next week.", "They will been traveling at this time next week."], correct: 0, why: "Cấu trúc chuẩn là will be + V-ing." }
    ]
  },

  {
    id: "future-perfect",
    group: "future",
    groupLabel: "Tương lai",
    core: false,
    vi: "Tương lai hoàn thành",
    en: "Future Perfect",
    tagline: "Diễn tả hành động sẽ HOÀN TẤT TRƯỚC một mốc thời gian trong tương lai.",
    timeline: { type: "future-by", label: "Hoàn tất trước 1 deadline tương lai" },
    usages: [
      "Cam kết hoặc dự đoán một việc sẽ xong xuôi trước một deadline tương lai (by Friday, by 2028)."
    ],
    compare: {
      title: "Phân biệt Tương lai hoàn thành vs Tương lai đơn",
      colA: "Tương lai hoàn thành",
      colB: "Tương lai đơn",
      rows: [
        ["Dấu hiệu", "by + mốc tương lai (trước hạn chót)", "tomorrow, next week (không nhấn hạn chót)"]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S", "subj"], ["will have", "aux"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["We", "subj"], ["will have", "aux"], ["finished", "verb"], ["the report", "obj"], ["by Friday.", "time"]],
          ipa: "/wiː wɪl hæv ˈfɪnɪʃt ðə rɪˈpɔːrt baɪ ˈfraɪdeɪ/",
          vi: "Trước thứ Sáu chúng tôi sẽ hoàn thành xong báo cáo.",
          note: "Luôn dùng will have (không bao giờ dùng will has)."
        },
        neg: {
          formula: [["S", "subj"], ["won't have", "aux"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["I", "subj"], ["won't have", "aux"], ["saved", "verb"], ["enough money", "obj"], ["by June.", "time"]],
          ipa: "/aɪ woʊnt hæv seɪvd ɪˈnʌf ˈmʌni baɪ dʒuːn/",
          vi: "Trước tháng 6 tôi sẽ chưa tiết kiệm đủ tiền.",
          note: "Won't have + V3/ed."
        },
        q: {
          formula: [["Will", "aux"], ["S", "subj"], ["have", "aux"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time?", "time"]],
          tokens: [["Will", "aux"], ["you", "subj"], ["have", "aux"], ["completed", "verb"], ["the task", "obj"], ["by 5 PM?", "time"]],
          ipa: "/wɪl juː hæv kəmˈpliːtɪd ðə tæsk baɪ faɪv piː em/",
          vi: "Trước 5 giờ chiều bạn sẽ xong nhiệm vụ chứ?",
          note: "Đảo Will lên đầu."
        }
      },
      singular: {
        pos: {
          formula: [["S", "subj"], ["will have", "aux"], ["V3 / V-ed", "verb"], ["O", "obj"], ["Time", "time"]],
          tokens: [["She", "subj"], ["will have", "aux"], ["graduated", "verb"], ["from college", "obj"], ["by 2028.", "time"]],
          ipa: "/ʃiː wɪl hæv ˈɡrædʒueɪtɪd frʌm ˈkɑːlɪdʒ baɪ ˌtwenti twentiˈeɪt/",
          vi: "Trước năm 2028 cô ấy sẽ tốt nghiệp đại học.",
          note: "Dù chủ ngữ là She vẫn dùng will have."
        },
        neg: {
          formula: [["S", "subj"], ["won't have", "aux"], ["V3 / V-ed", "verb"], ["Time", "time"]],
          tokens: [["He", "subj"], ["won't have", "aux"], ["arrived", "verb"], ["by noon.", "time"]],
          ipa: "/hiː woʊnt hæv əˈraɪvd baɪ nuːn/",
          vi: "Trước trưa anh ấy sẽ chưa tới nơi đâu.",
          note: "Won't have + V3."
        },
        q: {
          formula: [["Will", "aux"], ["S", "subj"], ["have", "aux"], ["V3 / V-ed", "verb"], ["Time?", "time"]],
          tokens: [["Will", "aux"], ["she", "subj"], ["have", "aux"], ["left", "verb"], ["by the time we arrive?", "time"]],
          ipa: "/wɪl ʃiː hæv left baɪ ðə taɪm wiː əˈraɪv/",
          vi: "Lúc chúng ta tới thì cô ấy đã rời đi rồi chứ?",
          note: "Will + S + have + V3."
        }
      }
    },
    signals: [
      { pos: "Hạn chót tương lai", words: "by tomorrow, by next month, by the time + Hiện tại đơn", example: "I will have finished this book by Sunday." }
    ],
    clinic: [
      { wrong: "She will has finished by 5 PM.", right: "She will have finished by 5 PM.", why: "Sau will phải là nguyên mẫu 'have', không bao giờ dùng 'has'." }
    ],
    buildExercises: [
      { vi: "Trước thứ Sáu tôi sẽ làm xong báo cáo.", words: ["I", "will", "have", "finished", "the report", "by Friday."], answer: "I will have finished the report by Friday." }
    ],
    fixExercises: [
      { vi: "Trước tháng sau cô ấy sẽ xong khóa học.", wrong: "She will has completed the course by next month.", options: ["She will have completed the course by next month.", "She will have complete the course by next month.", "She will completed the course by next month."], correct: 0, why: "Chuẩn là will have + V3/ed." }
    ]
  },

  {
    id: "future-perfect-continuous",
    group: "future",
    groupLabel: "Tương lai",
    core: false,
    vi: "Tương lai hoàn thành tiếp diễn",
    en: "Future Perfect Continuous",
    tagline: "Nhấn mạnh tính liên tục và thời lượng của hành động tính đến một mốc thời gian trong tương lai.",
    timeline: { type: "future-by-wave", label: "Liên tục tính tới 1 mốc tương lai" },
    usages: [
      "Tính tổng thời gian một hành động đã diễn ra liên tục tính đến một mốc trong tương lai."
    ],
    compare: {
      title: "Phân biệt TL hoàn thành tiếp diễn vs TL hoàn thành",
      colA: "TL hoàn thành tiếp diễn",
      colB: "TL hoàn thành",
      rows: [
        ["Trọng tâm", "Thời lượng liên tục (for 5 years)", "Sự hoàn tất công việc (finish 5 projects)"]
      ]
    },
    builder: {
      plural: {
        pos: {
          formula: [["S", "subj"], ["will have been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["We", "subj"], ["will have been", "aux"], ["living", "verb"], ["here for 10 years by 2030.", "time"]],
          ipa: "/wiː wɪl hæv bɪn ˈlɪvɪŋ hɪr fɔːr ten jɪrz baɪ ˌtwenti ˈθɜːrti/",
          vi: "Tính đến năm 2030 chúng tôi sẽ sống ở đây được tròn 10 năm.",
          note: "Cố định will have been + V-ing."
        },
        neg: {
          formula: [["S", "subj"], ["won't have been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["They", "subj"], ["won't have been", "aux"], ["working", "verb"], ["long by then.", "time"]],
          ipa: "/ðeɪ woʊnt hæv bɪn ˈwɜːrkɪŋ lɔːŋ baɪ ðen/",
          vi: "Tính đến lúc đó họ sẽ chưa làm việc được lâu.",
          note: "Won't have been + V-ing."
        },
        q: {
          formula: [["How long", "time"], ["will", "aux"], ["S", "subj"], ["have been", "aux"], ["V-ing?", "verb"]],
          tokens: [["How long", "time"], ["will", "aux"], ["you", "subj"], ["have been", "aux"], ["studying?", "verb"]],
          ipa: "/haʊ lɔːŋ wɪl juː hæv bɪn ˈstʌdiɪŋ/",
          vi: "Tính tới lúc đó bạn sẽ học được bao lâu rồi?",
          note: "Đảo will lên trước chủ ngữ."
        }
      },
      singular: {
        pos: {
          formula: [["S", "subj"], ["will have been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["She", "subj"], ["will have been", "aux"], ["teaching", "verb"], ["for 5 years by May.", "time"]],
          ipa: "/ʃiː wɪl hæv bɪn ˈtiːtʃɪŋ fɔːr faɪv jɪrz baɪ meɪ/",
          vi: "Tính đến tháng 5 cô ấy sẽ dạy học được 5 năm.",
          note: "Luôn dùng will have been + V-ing."
        },
        neg: {
          formula: [["S", "subj"], ["won't have been", "aux"], ["V-ing", "verb"], ["Time", "time"]],
          tokens: [["He", "subj"], ["won't have been", "aux"], ["waiting", "verb"], ["long by 8 PM.", "time"]],
          ipa: "/hiː woʊnt hæv bɪn ˈweɪtɪŋ lɔːŋ baɪ eɪt piː em/",
          vi: "Tính tới 8 giờ tối anh ấy sẽ chưa đợi lâu đâu.",
          note: "Won't have been + V-ing."
        },
        q: {
          formula: [["Will", "aux"], ["S", "subj"], ["have been", "aux"], ["V-ing", "verb"], ["Time?", "time"]],
          tokens: [["Will", "aux"], ["she", "subj"], ["have been", "aux"], ["working", "verb"], ["here for 2 years?", "time"]],
          ipa: "/wɪl ʃiː hæv bɪn ˈwɜːrkɪŋ hɪr fɔːr tuː jɪrz/",
          vi: "Cô ấy sẽ làm việc ở đây được 2 năm rồi chứ?",
          note: "Will + S + have been + V-ing."
        }
      }
    },
    signals: [
      { pos: "By + mốc tương lai + for + khoảng thời gian", words: "by next year ... for 5 years", example: "By 8 PM, I will have been studying for 3 hours." }
    ],
    clinic: [
      { wrong: "By June, I will been working here for a year.", right: "By June, I will have been working here for a year.", why: "Thiếu 'have' trong cấu trúc will have been + V-ing." }
    ],
    buildExercises: [
      { vi: "Tính đến tháng 5 tôi sẽ làm ở đây được 2 năm.", words: ["By May,", "I", "will", "have been", "working here", "for 2 years."], answer: "By May, I will have been working here for 2 years." }
    ],
    fixExercises: [
      { vi: "Tính đến 8 giờ tối tôi sẽ học được 3 tiếng.", wrong: "By 8 PM, I will have studying for 3 hours.", options: ["By 8 PM, I will have been studying for 3 hours.", "By 8 PM, I will has been studying for 3 hours.", "By 8 PM, I have been studying for 3 hours."], correct: 0, why: "Thiếu 'been' giữa have và V-ing." }
    ]
  }
];