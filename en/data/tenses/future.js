// CoreEnglish · 12 Thì: Nhóm Tương lai (4 thì)
window.TC_TENSES = window.TC_TENSES || [];
window.TC_TENSES.push(...[
  {
    "id": "future-simple",
    "group": "future",
    "groupLabel": "Tương lai",
    "core": true,
    "vi": "Tương lai đơn",
    "en": "Future Simple",
    "tagline": "Diễn tả quyết định nảy ra ngay lúc nói, lời hứa, lời đề nghị giúp đỡ hoặc dự đoán.",
    "timeline": {
      "type": "future-point",
      "label": "Một điểm ở tương lai"
    },
    "usages": [
      "Quyết định tức thì ngay lúc nói (Trời nóng quá, tôi sẽ bật quạt).",
      "Lời hứa, lời đề nghị giúp đỡ (I will help you).",
      "Dự đoán theo cảm tính (I think it will rain)."
    ],
    "compare": {
      "title": "Phân biệt Will vs Be going to",
      "colA": "Will + V0",
      "colB": "Be going to + V0",
      "rows": [
        [
          "Quyết định",
          "Nảy ra ngay lúc nói",
          "Đã lên kế hoạch từ trước"
        ],
        [
          "Dự đoán",
          "Theo cảm tính (I think...)",
          "Có bằng chứng rõ rệt (mây đen kéo tới)"
        ]
      ]
    },
    "builder": {
      "plural": {
        "pos": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "will",
              "aux"
            ],
            [
              "V0",
              "verb"
            ],
            [
              "O",
              "obj"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "I",
              "subj"
            ],
            [
              "will",
              "aux"
            ],
            [
              "call",
              "verb"
            ],
            [
              "you",
              "obj"
            ],
            [
              "tomorrow.",
              "time"
            ]
          ],
          "ipa": "/aɪ wɪl kɔːl juː təˈmɑːroʊ/",
          "vi": "Ngày mai tôi sẽ gọi cho bạn.",
          "note": "Sau will luôn là động từ nguyên mẫu V0 cho mọi chủ ngữ."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "will not (won't)",
              "aux"
            ],
            [
              "V0",
              "verb"
            ],
            [
              "O",
              "obj"
            ]
          ],
          "tokens": [
            [
              "I",
              "subj"
            ],
            [
              "won't",
              "aux"
            ],
            [
              "forget",
              "verb"
            ],
            [
              "your birthday.",
              "obj"
            ]
          ],
          "ipa": "/aɪ woʊnt fərˈɡet jʊr ˈbɜːrθdeɪ/",
          "vi": "Tôi sẽ không quên sinh nhật bạn đâu.",
          "note": "Will not viết tắt là won't."
        },
        "q": {
          "formula": [
            [
              "Will",
              "aux"
            ],
            [
              "S",
              "subj"
            ],
            [
              "V0",
              "verb"
            ],
            [
              "O",
              "obj"
            ],
            [
              "Time?",
              "time"
            ]
          ],
          "tokens": [
            [
              "Will",
              "aux"
            ],
            [
              "you",
              "subj"
            ],
            [
              "help",
              "verb"
            ],
            [
              "me",
              "obj"
            ],
            [
              "tonight?",
              "time"
            ]
          ],
          "ipa": "/wɪl juː help miː təˈnaɪt/",
          "vi": "Tối nay bạn sẽ giúp tôi chứ?",
          "note": "Đảo Will lên đầu câu."
        }
      },
      "singular": {
        "pos": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "will",
              "aux"
            ],
            [
              "V0",
              "verb"
            ],
            [
              "O",
              "obj"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "She",
              "subj"
            ],
            [
              "will",
              "aux"
            ],
            [
              "finish",
              "verb"
            ],
            [
              "the project",
              "obj"
            ],
            [
              "next week.",
              "time"
            ]
          ],
          "ipa": "/ʃiː wɪl ˈfɪnɪʃ ðə ˈprɑːdʒekt nekst wiːk/",
          "vi": "Tuần tới cô ấy sẽ hoàn thành dự án.",
          "note": "Không thêm s/es sau will (dù chủ ngữ là She)."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "won't",
              "aux"
            ],
            [
              "V0",
              "verb"
            ],
            [
              "O",
              "obj"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "He",
              "subj"
            ],
            [
              "won't",
              "aux"
            ],
            [
              "be",
              "verb"
            ],
            [
              "late",
              "obj"
            ],
            [
              "tomorrow.",
              "time"
            ]
          ],
          "ipa": "/hiː woʊnt biː leɪt təˈmɑːroʊ/",
          "vi": "Ngày mai anh ấy sẽ không đi trễ.",
          "note": "Late là tính từ nên cần động từ nguyên mẫu 'be' sau won't."
        },
        "q": {
          "formula": [
            [
              "Will",
              "aux"
            ],
            [
              "S",
              "subj"
            ],
            [
              "V0",
              "verb"
            ],
            [
              "Time?",
              "time"
            ]
          ],
          "tokens": [
            [
              "Will",
              "aux"
            ],
            [
              "it",
              "subj"
            ],
            [
              "rain",
              "verb"
            ],
            [
              "tomorrow?",
              "time"
            ]
          ],
          "ipa": "/wɪl ɪt reɪn təˈmɑːroʊ/",
          "vi": "Ngày mai trời có mưa không?",
          "note": "Will + S + V0."
        }
      }
    },
    "signals": [
      {
        "pos": "Đứng cuối câu",
        "words": "tomorrow, next week, next month, soon, in 2 days",
        "example": "I will see you tomorrow."
      },
      {
        "pos": "Đứng đầu câu (dự đoán)",
        "words": "I think, I promise, I hope, maybe, probably",
        "example": "I think she will pass the test."
      }
    ],
    "clinic": [
      {
        "wrong": "I will to go home.",
        "right": "I will go home.",
        "why": "Sau will dùng thẳng V0, không thêm 'to'."
      },
      {
        "wrong": "She will happy.",
        "right": "She will be happy.",
        "why": "Happy là tính từ, bắt buộc phải có động từ 'be' sau will."
      }
    ],
    "buildExercises": [
      {
        "vi": "Ngày mai tôi sẽ gọi cho bạn.",
        "words": [
          "I",
          "will",
          "call",
          "you",
          "tomorrow."
        ],
        "answer": "I will call you tomorrow."
      },
      {
        "vi": "Tôi hứa tôi sẽ không đi trễ.",
        "words": [
          "I",
          "promise",
          "I",
          "won't",
          "be late."
        ],
        "answer": "I promise I won't be late."
      }
    ],
    "fixExercises": [
      {
        "vi": "Cô ấy sẽ mua một chiếc xe mới.",
        "wrong": "She will buys a new car.",
        "options": [
          "She will buy a new car.",
          "She will to buy a new car.",
          "She will buying a new car."
        ],
        "correct": 0,
        "why": "Sau will động từ luôn ở dạng nguyên mẫu V0 (buy)."
      },
      {
        "vi": "Anh ấy sẽ rất vui.",
        "wrong": "He will very happy.",
        "options": [
          "He will be very happy.",
          "He will is very happy.",
          "He is will happy."
        ],
        "correct": 0,
        "why": "Thiếu động từ nguyên mẫu 'be' trước tính từ happy."
      }
    ]
  },
  {
    "id": "future-continuous",
    "group": "future",
    "groupLabel": "Tương lai",
    "core": false,
    "vi": "Tương lai tiếp diễn",
    "en": "Future Continuous",
    "tagline": "Diễn tả hành động sẽ ĐANG diễn ra tại một thời điểm cụ thể trong tương lai.",
    "timeline": {
      "type": "future-span",
      "label": "Sẽ đang diễn ra tại 1 giờ cụ thể ở tương lai"
    },
    "usages": [
      "Hành động sẽ đang xảy ra vào một giờ xác định trong tương lai (at 9 AM tomorrow)."
    ],
    "compare": {
      "title": "Phân biệt Tương lai tiếp diễn vs Tương lai đơn",
      "colA": "Tương lai tiếp diễn",
      "colB": "Tương lai đơn",
      "rows": [
        [
          "Thời điểm",
          "Tại đúng một giờ cụ thể (at 8 PM tomorrow)",
          "Nói chung ở tương lai (tomorrow)"
        ]
      ]
    },
    "builder": {
      "plural": {
        "pos": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "will be",
              "aux"
            ],
            [
              "V-ing",
              "verb"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "We",
              "subj"
            ],
            [
              "will be",
              "aux"
            ],
            [
              "flying",
              "verb"
            ],
            [
              "at 10 AM tomorrow.",
              "time"
            ]
          ],
          "ipa": "/wiː wɪl biː ˈflaɪɪŋ æt ten eɪ em təˈmɑːroʊ/",
          "vi": "Lúc 10 giờ sáng mai chúng tôi sẽ đang bay.",
          "note": "Cố định will be + V-ing."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "won't be",
              "aux"
            ],
            [
              "V-ing",
              "verb"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "I",
              "subj"
            ],
            [
              "won't be",
              "aux"
            ],
            [
              "working",
              "verb"
            ],
            [
              "at this time next week.",
              "time"
            ]
          ],
          "ipa": "/aɪ woʊnt biː ˈwɜːrkɪŋ æt ðɪs taɪm nekst wiːk/",
          "vi": "Giờ này tuần sau tôi sẽ không đang làm việc đâu.",
          "note": "Won't be + V-ing."
        },
        "q": {
          "formula": [
            [
              "Will",
              "aux"
            ],
            [
              "S",
              "subj"
            ],
            [
              "be",
              "aux"
            ],
            [
              "V-ing",
              "verb"
            ],
            [
              "Time?",
              "time"
            ]
          ],
          "tokens": [
            [
              "Will",
              "aux"
            ],
            [
              "you",
              "subj"
            ],
            [
              "be",
              "aux"
            ],
            [
              "using",
              "verb"
            ],
            [
              "the car tonight?",
              "time"
            ]
          ],
          "ipa": "/wɪl juː biː ˈjuːzɪŋ ðə kɑːr təˈnaɪt/",
          "vi": "Tối nay bạn có sẽ đang dùng xe không?",
          "note": "Đảo Will lên đầu."
        }
      },
      "singular": {
        "pos": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "will be",
              "aux"
            ],
            [
              "V-ing",
              "verb"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "She",
              "subj"
            ],
            [
              "will be",
              "aux"
            ],
            [
              "studying",
              "verb"
            ],
            [
              "at 8 PM tonight.",
              "time"
            ]
          ],
          "ipa": "/ʃiː wɪl biː ˈstʌdiɪŋ æt eɪt piː em təˈnaɪt/",
          "vi": "Lúc 8 giờ tối nay cô ấy sẽ đang học bài.",
          "note": "Will be + V-ing cho mọi chủ ngữ."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "won't be",
              "aux"
            ],
            [
              "V-ing",
              "verb"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "He",
              "subj"
            ],
            [
              "won't be",
              "aux"
            ],
            [
              "sleeping",
              "verb"
            ],
            [
              "at 7 AM tomorrow.",
              "time"
            ]
          ],
          "ipa": "/hiː woʊnt biː ˈsliːpɪŋ æt ˈsevən eɪ em təˈmɑːroʊ/",
          "vi": "Lúc 7 giờ sáng mai anh ấy sẽ không đang ngủ.",
          "note": "Won't be + V-ing."
        },
        "q": {
          "formula": [
            [
              "Will",
              "aux"
            ],
            [
              "S",
              "subj"
            ],
            [
              "be",
              "aux"
            ],
            [
              "V-ing",
              "verb"
            ],
            [
              "Time?",
              "time"
            ]
          ],
          "tokens": [
            [
              "Will",
              "aux"
            ],
            [
              "she",
              "subj"
            ],
            [
              "be",
              "aux"
            ],
            [
              "waiting",
              "verb"
            ],
            [
              "at the station?",
              "time"
            ]
          ],
          "ipa": "/wɪl ʃiː biː ˈweɪtɪŋ æt ðə ˈsteɪʃn/",
          "vi": "Cô ấy sẽ đang đợi ở nhà ga chứ?",
          "note": "Will + S + be + V-ing."
        }
      }
    },
    "signals": [
      {
        "pos": "Giờ cụ thể ở tương lai",
        "words": "at 8 PM tomorrow, at this time next week",
        "example": "At this time tomorrow, I will be relaxing on the beach."
      }
    ],
    "clinic": [
      {
        "wrong": "I will working at 9 AM tomorrow.",
        "right": "I will be working at 9 AM tomorrow.",
        "why": "Thiếu 'be' giữa will và V-ing."
      }
    ],
    "buildExercises": [
      {
        "vi": "Lúc 9 giờ sáng mai tôi sẽ đang làm việc.",
        "words": [
          "I",
          "will",
          "be",
          "working",
          "at 9 AM tomorrow."
        ],
        "answer": "I will be working at 9 AM tomorrow."
      }
    ],
    "fixExercises": [
      {
        "vi": "Giờ này tuần sau họ sẽ đang du lịch.",
        "wrong": "They will traveling at this time next week.",
        "options": [
          "They will be traveling at this time next week.",
          "They are will traveling at this time next week.",
          "They will been traveling at this time next week."
        ],
        "correct": 0,
        "why": "Cấu trúc chuẩn là will be + V-ing."
      }
    ]
  },
  {
    "id": "future-perfect",
    "group": "future",
    "groupLabel": "Tương lai",
    "core": false,
    "vi": "Tương lai hoàn thành",
    "en": "Future Perfect",
    "tagline": "Diễn tả hành động sẽ HOÀN TẤT TRƯỚC một mốc thời gian trong tương lai.",
    "timeline": {
      "type": "future-by",
      "label": "Hoàn tất trước 1 deadline tương lai"
    },
    "usages": [
      "Cam kết hoặc dự đoán một việc sẽ xong xuôi trước một deadline tương lai (by Friday, by 2028)."
    ],
    "compare": {
      "title": "Phân biệt Tương lai hoàn thành vs Tương lai đơn",
      "colA": "Tương lai hoàn thành",
      "colB": "Tương lai đơn",
      "rows": [
        [
          "Dấu hiệu",
          "by + mốc tương lai (trước hạn chót)",
          "tomorrow, next week (không nhấn hạn chót)"
        ]
      ]
    },
    "builder": {
      "plural": {
        "pos": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "will have",
              "aux"
            ],
            [
              "V3 / V-ed",
              "verb"
            ],
            [
              "O",
              "obj"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "We",
              "subj"
            ],
            [
              "will have",
              "aux"
            ],
            [
              "finished",
              "verb"
            ],
            [
              "the report",
              "obj"
            ],
            [
              "by Friday.",
              "time"
            ]
          ],
          "ipa": "/wiː wɪl hæv ˈfɪnɪʃt ðə rɪˈpɔːrt baɪ ˈfraɪdeɪ/",
          "vi": "Trước thứ Sáu chúng tôi sẽ hoàn thành xong báo cáo.",
          "note": "Luôn dùng will have (không bao giờ dùng will has)."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "won't have",
              "aux"
            ],
            [
              "V3 / V-ed",
              "verb"
            ],
            [
              "O",
              "obj"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "I",
              "subj"
            ],
            [
              "won't have",
              "aux"
            ],
            [
              "saved",
              "verb"
            ],
            [
              "enough money",
              "obj"
            ],
            [
              "by June.",
              "time"
            ]
          ],
          "ipa": "/aɪ woʊnt hæv seɪvd ɪˈnʌf ˈmʌni baɪ dʒuːn/",
          "vi": "Trước tháng 6 tôi sẽ chưa tiết kiệm đủ tiền.",
          "note": "Won't have + V3/ed."
        },
        "q": {
          "formula": [
            [
              "Will",
              "aux"
            ],
            [
              "S",
              "subj"
            ],
            [
              "have",
              "aux"
            ],
            [
              "V3 / V-ed",
              "verb"
            ],
            [
              "O",
              "obj"
            ],
            [
              "Time?",
              "time"
            ]
          ],
          "tokens": [
            [
              "Will",
              "aux"
            ],
            [
              "you",
              "subj"
            ],
            [
              "have",
              "aux"
            ],
            [
              "completed",
              "verb"
            ],
            [
              "the task",
              "obj"
            ],
            [
              "by 5 PM?",
              "time"
            ]
          ],
          "ipa": "/wɪl juː hæv kəmˈpliːtɪd ðə tæsk baɪ faɪv piː em/",
          "vi": "Trước 5 giờ chiều bạn sẽ xong nhiệm vụ chứ?",
          "note": "Đảo Will lên đầu."
        }
      },
      "singular": {
        "pos": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "will have",
              "aux"
            ],
            [
              "V3 / V-ed",
              "verb"
            ],
            [
              "O",
              "obj"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "She",
              "subj"
            ],
            [
              "will have",
              "aux"
            ],
            [
              "graduated",
              "verb"
            ],
            [
              "from college",
              "obj"
            ],
            [
              "by 2028.",
              "time"
            ]
          ],
          "ipa": "/ʃiː wɪl hæv ˈɡrædʒueɪtɪd frʌm ˈkɑːlɪdʒ baɪ ˌtwenti twentiˈeɪt/",
          "vi": "Trước năm 2028 cô ấy sẽ tốt nghiệp đại học.",
          "note": "Dù chủ ngữ là She vẫn dùng will have."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "won't have",
              "aux"
            ],
            [
              "V3 / V-ed",
              "verb"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "He",
              "subj"
            ],
            [
              "won't have",
              "aux"
            ],
            [
              "arrived",
              "verb"
            ],
            [
              "by noon.",
              "time"
            ]
          ],
          "ipa": "/hiː woʊnt hæv əˈraɪvd baɪ nuːn/",
          "vi": "Trước trưa anh ấy sẽ chưa tới nơi đâu.",
          "note": "Won't have + V3."
        },
        "q": {
          "formula": [
            [
              "Will",
              "aux"
            ],
            [
              "S",
              "subj"
            ],
            [
              "have",
              "aux"
            ],
            [
              "V3 / V-ed",
              "verb"
            ],
            [
              "Time?",
              "time"
            ]
          ],
          "tokens": [
            [
              "Will",
              "aux"
            ],
            [
              "she",
              "subj"
            ],
            [
              "have",
              "aux"
            ],
            [
              "left",
              "verb"
            ],
            [
              "by the time we arrive?",
              "time"
            ]
          ],
          "ipa": "/wɪl ʃiː hæv left baɪ ðə taɪm wiː əˈraɪv/",
          "vi": "Lúc chúng ta tới thì cô ấy đã rời đi rồi chứ?",
          "note": "Will + S + have + V3."
        }
      }
    },
    "signals": [
      {
        "pos": "Hạn chót tương lai",
        "words": "by tomorrow, by next month, by the time + Hiện tại đơn",
        "example": "I will have finished this book by Sunday."
      }
    ],
    "clinic": [
      {
        "wrong": "She will has finished by 5 PM.",
        "right": "She will have finished by 5 PM.",
        "why": "Sau will phải là nguyên mẫu 'have', không bao giờ dùng 'has'."
      }
    ],
    "buildExercises": [
      {
        "vi": "Trước thứ Sáu tôi sẽ làm xong báo cáo.",
        "words": [
          "I",
          "will",
          "have",
          "finished",
          "the report",
          "by Friday."
        ],
        "answer": "I will have finished the report by Friday."
      }
    ],
    "fixExercises": [
      {
        "vi": "Trước tháng sau cô ấy sẽ xong khóa học.",
        "wrong": "She will has completed the course by next month.",
        "options": [
          "She will have completed the course by next month.",
          "She will have complete the course by next month.",
          "She will completed the course by next month."
        ],
        "correct": 0,
        "why": "Chuẩn là will have + V3/ed."
      }
    ]
  },
  {
    "id": "future-perfect-continuous",
    "group": "future",
    "groupLabel": "Tương lai",
    "core": false,
    "vi": "Tương lai hoàn thành tiếp diễn",
    "en": "Future Perfect Continuous",
    "tagline": "Nhấn mạnh tính liên tục và thời lượng của hành động tính đến một mốc thời gian trong tương lai.",
    "timeline": {
      "type": "future-by-wave",
      "label": "Liên tục tính tới 1 mốc tương lai"
    },
    "usages": [
      "Tính tổng thời gian một hành động đã diễn ra liên tục tính đến một mốc trong tương lai."
    ],
    "compare": {
      "title": "Phân biệt TL hoàn thành tiếp diễn vs TL hoàn thành",
      "colA": "TL hoàn thành tiếp diễn",
      "colB": "TL hoàn thành",
      "rows": [
        [
          "Trọng tâm",
          "Thời lượng liên tục (for 5 years)",
          "Sự hoàn tất công việc (finish 5 projects)"
        ]
      ]
    },
    "builder": {
      "plural": {
        "pos": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "will have been",
              "aux"
            ],
            [
              "V-ing",
              "verb"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "We",
              "subj"
            ],
            [
              "will have been",
              "aux"
            ],
            [
              "living",
              "verb"
            ],
            [
              "here for 10 years by 2030.",
              "time"
            ]
          ],
          "ipa": "/wiː wɪl hæv bɪn ˈlɪvɪŋ hɪr fɔːr ten jɪrz baɪ ˌtwenti ˈθɜːrti/",
          "vi": "Tính đến năm 2030 chúng tôi sẽ sống ở đây được tròn 10 năm.",
          "note": "Cố định will have been + V-ing."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "won't have been",
              "aux"
            ],
            [
              "V-ing",
              "verb"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "They",
              "subj"
            ],
            [
              "won't have been",
              "aux"
            ],
            [
              "working",
              "verb"
            ],
            [
              "long by then.",
              "time"
            ]
          ],
          "ipa": "/ðeɪ woʊnt hæv bɪn ˈwɜːrkɪŋ lɔːŋ baɪ ðen/",
          "vi": "Tính đến lúc đó họ sẽ chưa làm việc được lâu.",
          "note": "Won't have been + V-ing."
        },
        "q": {
          "formula": [
            [
              "How long",
              "time"
            ],
            [
              "will",
              "aux"
            ],
            [
              "S",
              "subj"
            ],
            [
              "have been",
              "aux"
            ],
            [
              "V-ing?",
              "verb"
            ]
          ],
          "tokens": [
            [
              "How long",
              "time"
            ],
            [
              "will",
              "aux"
            ],
            [
              "you",
              "subj"
            ],
            [
              "have been",
              "aux"
            ],
            [
              "studying?",
              "verb"
            ]
          ],
          "ipa": "/haʊ lɔːŋ wɪl juː hæv bɪn ˈstʌdiɪŋ/",
          "vi": "Tính tới lúc đó bạn sẽ học được bao lâu rồi?",
          "note": "Đảo will lên trước chủ ngữ."
        }
      },
      "singular": {
        "pos": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "will have been",
              "aux"
            ],
            [
              "V-ing",
              "verb"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "She",
              "subj"
            ],
            [
              "will have been",
              "aux"
            ],
            [
              "teaching",
              "verb"
            ],
            [
              "for 5 years by May.",
              "time"
            ]
          ],
          "ipa": "/ʃiː wɪl hæv bɪn ˈtiːtʃɪŋ fɔːr faɪv jɪrz baɪ meɪ/",
          "vi": "Tính đến tháng 5 cô ấy sẽ dạy học được 5 năm.",
          "note": "Luôn dùng will have been + V-ing."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "won't have been",
              "aux"
            ],
            [
              "V-ing",
              "verb"
            ],
            [
              "Time",
              "time"
            ]
          ],
          "tokens": [
            [
              "He",
              "subj"
            ],
            [
              "won't have been",
              "aux"
            ],
            [
              "waiting",
              "verb"
            ],
            [
              "long by 8 PM.",
              "time"
            ]
          ],
          "ipa": "/hiː woʊnt hæv bɪn ˈweɪtɪŋ lɔːŋ baɪ eɪt piː em/",
          "vi": "Tính tới 8 giờ tối anh ấy sẽ chưa đợi lâu đâu.",
          "note": "Won't have been + V-ing."
        },
        "q": {
          "formula": [
            [
              "Will",
              "aux"
            ],
            [
              "S",
              "subj"
            ],
            [
              "have been",
              "aux"
            ],
            [
              "V-ing",
              "verb"
            ],
            [
              "Time?",
              "time"
            ]
          ],
          "tokens": [
            [
              "Will",
              "aux"
            ],
            [
              "she",
              "subj"
            ],
            [
              "have been",
              "aux"
            ],
            [
              "working",
              "verb"
            ],
            [
              "here for 2 years?",
              "time"
            ]
          ],
          "ipa": "/wɪl ʃiː hæv bɪn ˈwɜːrkɪŋ hɪr fɔːr tuː jɪrz/",
          "vi": "Cô ấy sẽ làm việc ở đây được 2 năm rồi chứ?",
          "note": "Will + S + have been + V-ing."
        }
      }
    },
    "signals": [
      {
        "pos": "By + mốc tương lai + for + khoảng thời gian",
        "words": "by next year ... for 5 years",
        "example": "By 8 PM, I will have been studying for 3 hours."
      }
    ],
    "clinic": [
      {
        "wrong": "By June, I will been working here for a year.",
        "right": "By June, I will have been working here for a year.",
        "why": "Thiếu 'have' trong cấu trúc will have been + V-ing."
      }
    ],
    "buildExercises": [
      {
        "vi": "Tính đến tháng 5 tôi sẽ làm ở đây được 2 năm.",
        "words": [
          "By May,",
          "I",
          "will",
          "have been",
          "working here",
          "for 2 years."
        ],
        "answer": "By May, I will have been working here for 2 years."
      }
    ],
    "fixExercises": [
      {
        "vi": "Tính đến 8 giờ tối tôi sẽ học được 3 tiếng.",
        "wrong": "By 8 PM, I will have studying for 3 hours.",
        "options": [
          "By 8 PM, I will have been studying for 3 hours.",
          "By 8 PM, I will has been studying for 3 hours.",
          "By 8 PM, I have been studying for 3 hours."
        ],
        "correct": 0,
        "why": "Thiếu 'been' giữa have và V-ing."
      }
    ]
  }
]);
