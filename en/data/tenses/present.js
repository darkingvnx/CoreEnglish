// CoreEnglish · 12 Thì: Nhóm Hiện tại (4 thì)
window.TC_TENSES = window.TC_TENSES || [];
window.TC_TENSES.push(...[
  {
    "id": "present-simple",
    "group": "present",
    "groupLabel": "Hiện tại",
    "core": true,
    "vi": "Hiện tại đơn",
    "en": "Present Simple",
    "tagline": "Diễn tả thói quen lặp đi lặp lại, sự thật hiển nhiên và lịch trình cố định.",
    "timeline": {
      "type": "repeat",
      "label": "Lặp lại đều đặn quanh hiện tại"
    },
    "usages": [
      "Thói quen, sinh hoạt hằng ngày (uống cà phê, đi làm, đi học).",
      "Sự thật hiển nhiên, chân lý khoa học (nước sôi ở 100°C).",
      "Lịch trình tàu xe, giờ mở cửa, thời khóa biểu cố định."
    ],
    "compare": {
      "title": "Phân biệt Hiện tại đơn vs Hiện tại tiếp diễn",
      "colA": "Hiện tại đơn",
      "colB": "Hiện tại tiếp diễn",
      "rows": [
        [
          "Bản chất",
          "Thói quen lặp lại, sự thật lâu dài",
          "Đang diễn ra ngay lúc nói, tạm thời"
        ],
        [
          "Động từ",
          "V0 hoặc V-s/es",
          "am / is / are + V-ing"
        ],
        [
          "Ví dụ",
          "I drink coffee every morning.",
          "I am drinking coffee right now."
        ]
      ]
    },
    "builder": {
      "plural": {
        "pos": {
          "formula": [
            [
              "S (số nhiều)",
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
              "boil",
              "verb"
            ],
            [
              "water",
              "obj"
            ],
            [
              "every morning.",
              "time"
            ]
          ],
          "ipa": "/ðeɪ bɔɪl ˈwɔːtər ˈevri ˈmɔːrnɪŋ/",
          "vi": "Họ đun nước mỗi sáng.",
          "note": "Chủ ngữ I/You/We/They giữ nguyên động từ V0, không thêm s/es."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "do not (don't)",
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
              "They",
              "subj"
            ],
            [
              "don't",
              "aux"
            ],
            [
              "boil",
              "verb"
            ],
            [
              "water",
              "obj"
            ],
            [
              "at night.",
              "time"
            ]
          ],
          "ipa": "/ðeɪ doʊnt bɔɪl ˈwɔːtər æt naɪt/",
          "vi": "Họ không đun nước vào ban đêm.",
          "note": "Mượn trợ động từ don't + động từ nguyên mẫu V0."
        },
        "q": {
          "formula": [
            [
              "Do",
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
              "Do",
              "aux"
            ],
            [
              "they",
              "subj"
            ],
            [
              "boil",
              "verb"
            ],
            [
              "water",
              "obj"
            ],
            [
              "every morning?",
              "time"
            ]
          ],
          "ipa": "/duː ðeɪ bɔɪl ˈwɔːtər ˈevri ˈmɔːrnɪŋ/",
          "vi": "Họ có đun nước mỗi sáng không?",
          "note": "Đưa trợ động từ Do lên đầu câu hỏi."
        }
      },
      "singular": {
        "pos": {
          "formula": [
            [
              "S (số ít)",
              "subj"
            ],
            [
              "V-s/es",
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
              "boils",
              "verb"
            ],
            [
              "water",
              "obj"
            ],
            [
              "every morning.",
              "time"
            ]
          ],
          "ipa": "/ʃiː bɔɪlz ˈwɔːtər ˈevri ˈmɔːrnɪŋ/",
          "vi": "Cô ấy đun nước mỗi sáng.",
          "note": "He/She/It phải chia V-s/es. Boil không kết thúc bằng o,s,ch,x,sh,z nên chỉ thêm -s."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "does not (doesn't)",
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
              "doesn't",
              "aux"
            ],
            [
              "boil",
              "verb"
            ],
            [
              "water",
              "obj"
            ],
            [
              "at night.",
              "time"
            ]
          ],
          "ipa": "/ʃiː ˈdʌznt bɔɪl ˈwɔːtər æt naɪt/",
          "vi": "Cô ấy không đun nước vào ban đêm.",
          "note": "Đã có doesn't thì động từ boil trả về nguyên mẫu V0 (bỏ s)."
        },
        "q": {
          "formula": [
            [
              "Does",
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
              "Does",
              "aux"
            ],
            [
              "she",
              "subj"
            ],
            [
              "boil",
              "verb"
            ],
            [
              "water",
              "obj"
            ],
            [
              "every morning?",
              "time"
            ]
          ],
          "ipa": "/dʌz ʃiː bɔɪl ˈwɔːtər ˈevri ˈmɔːrnɪŋ/",
          "vi": "Cô ấy có đun nước mỗi sáng không?",
          "note": "Đưa Does lên đầu câu và giữ boil ở dạng V0."
        }
      }
    },
    "signals": [
      {
        "pos": "Đứng trước động từ thường / sau To Be",
        "words": "always, usually, often, sometimes, rarely, never",
        "example": "I always drink water in the morning."
      },
      {
        "pos": "Đứng cuối câu (hoặc đầu câu)",
        "words": "every day, every week, once a week, on Mondays",
        "example": "She studies English every day."
      }
    ],
    "clinic": [
      {
        "wrong": "I very tired today.",
        "right": "I am very tired today.",
        "why": "Tired là tính từ, không phải động từ. Câu tiếng Anh bắt buộc phải có động từ 'am'."
      },
      {
        "wrong": "She doesn't likes coffee.",
        "right": "She doesn't like coffee.",
        "why": "Đã mượn trợ động từ doesn't thì động từ chính phải trả về nguyên mẫu V0."
      }
    ],
    "buildExercises": [
      {
        "vi": "Cô ấy luôn uống cà phê vào buổi sáng.",
        "words": [
          "She",
          "always",
          "drinks",
          "coffee",
          "in the morning."
        ],
        "answer": "She always drinks coffee in the morning."
      },
      {
        "vi": "Họ không làm việc vào Chủ nhật.",
        "words": [
          "They",
          "don't",
          "work",
          "on Sundays."
        ],
        "answer": "They don't work on Sundays."
      }
    ],
    "fixExercises": [
      {
        "vi": "Anh ấy xem TV mỗi tối.",
        "wrong": "He watch TV every evening.",
        "options": [
          "He watches TV every evening.",
          "He watching TV every evening.",
          "He is watch TV every evening."
        ],
        "correct": 0,
        "why": "Chủ ngữ He số ít, động từ watch tận cùng bằng -ch nên thêm -es."
      },
      {
        "vi": "Bạn có thích âm nhạc không?",
        "wrong": "Are you like music?",
        "options": [
          "Do you like music?",
          "Does you like music?",
          "You like music?"
        ],
        "correct": 0,
        "why": "Like là động từ thường, câu hỏi phải mượn trợ động từ Do, không dùng Are."
      }
    ]
  },
  {
    "id": "present-continuous",
    "group": "present",
    "groupLabel": "Hiện tại",
    "core": true,
    "vi": "Hiện tại tiếp diễn",
    "en": "Present Continuous",
    "tagline": "Diễn tả hành động đang diễn ra ngay tại thời điểm nói hoặc kế hoạch đã chốt gần.",
    "timeline": {
      "type": "now-span",
      "label": "Đang diễn ra ngay lúc này"
    },
    "usages": [
      "Hành động đang xảy ra ngay trước mắt lúc đang nói.",
      "Hành động mang tính tạm thời trong giai đoạn hiện tại (tuần này, tháng này).",
      "Kế hoạch tương lai gần đã sắp xếp chắc chắn (có giờ/địa điểm)."
    ],
    "compare": {
      "title": "Phân biệt Hiện tại tiếp diễn vs Hiện tại đơn",
      "colA": "Hiện tại tiếp diễn",
      "colB": "Hiện tại đơn",
      "rows": [
        [
          "Tính chất",
          "Đang diễn ra lúc nói / Tạm thời",
          "Thói quen lặp lại / Lâu dài"
        ],
        [
          "Dấu hiệu",
          "now, right now, at the moment, Look!",
          "every day, always, usually"
        ],
        [
          "Lưu ý",
          "Không dùng với động từ trạng thái (know, want, like)",
          "Dùng bình thường với mọi động từ"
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
              "am / are",
              "aux"
            ],
            [
              "V-ing",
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
              "are",
              "aux"
            ],
            [
              "learning",
              "verb"
            ],
            [
              "English",
              "obj"
            ],
            [
              "right now.",
              "time"
            ]
          ],
          "ipa": "/wiː ɑːr ˈlɜːrnɪŋ ˈɪŋɡlɪʃ raɪt naʊ/",
          "vi": "Chúng tôi đang học tiếng Anh ngay lúc này.",
          "note": "Bắt buộc có đủ 2 phần: to be (am/is/are) + V-ing."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "are not (aren't)",
              "aux"
            ],
            [
              "V-ing",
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
              "aren't",
              "aux"
            ],
            [
              "watching",
              "verb"
            ],
            [
              "TV",
              "obj"
            ],
            [
              "at the moment.",
              "time"
            ]
          ],
          "ipa": "/wiː ɑːrnt ˈwɑːtʃɪŋ ˌtiːˈviː æt ðə ˈmoʊmənt/",
          "vi": "Lúc này chúng tôi không đang xem TV.",
          "note": "Thêm not ngay sau am / is / are."
        },
        "q": {
          "formula": [
            [
              "Are",
              "aux"
            ],
            [
              "S",
              "subj"
            ],
            [
              "V-ing",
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
              "Are",
              "aux"
            ],
            [
              "you",
              "subj"
            ],
            [
              "working",
              "verb"
            ],
            [
              "from home",
              "obj"
            ],
            [
              "today?",
              "time"
            ]
          ],
          "ipa": "/ɑːr juː ˈwɜːrkɪŋ frʌm hoʊm təˈdeɪ/",
          "vi": "Hôm nay bạn đang làm việc ở nhà à?",
          "note": "Đảo am / is / are lên trước chủ ngữ."
        }
      },
      "singular": {
        "pos": {
          "formula": [
            [
              "S (số ít)",
              "subj"
            ],
            [
              "is",
              "aux"
            ],
            [
              "V-ing",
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
              "is",
              "aux"
            ],
            [
              "cooking",
              "verb"
            ],
            [
              "dinner",
              "obj"
            ],
            [
              "now.",
              "time"
            ]
          ],
          "ipa": "/hiː ɪz ˈkʊkɪŋ ˈdɪnər naʊ/",
          "vi": "Anh ấy đang nấu bữa tối bây giờ.",
          "note": "He/She/It đi với is + V-ing."
        },
        "neg": {
          "formula": [
            [
              "S (số ít)",
              "subj"
            ],
            [
              "is not (isn't)",
              "aux"
            ],
            [
              "V-ing",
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
              "isn't",
              "aux"
            ],
            [
              "sleeping",
              "verb"
            ],
            [
              "in his room",
              "obj"
            ],
            [
              "right now.",
              "time"
            ]
          ],
          "ipa": "/hiː ˈɪznt ˈsliːpɪŋ ɪn hɪz ruːm raɪt naʊ/",
          "vi": "Bây giờ anh ấy không đang ngủ trong phòng.",
          "note": "Viết tắt is not thành isn't."
        },
        "q": {
          "formula": [
            [
              "Is",
              "aux"
            ],
            [
              "S (số ít)",
              "subj"
            ],
            [
              "V-ing",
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
              "Is",
              "aux"
            ],
            [
              "she",
              "subj"
            ],
            [
              "coming",
              "verb"
            ],
            [
              "to the party",
              "obj"
            ],
            [
              "tonight?",
              "time"
            ]
          ],
          "ipa": "/ɪz ʃiː ˈkʌmɪŋ tuː ðə ˈpɑːrti təˈnaɪt/",
          "vi": "Tối nay cô ấy có đến bữa tiệc không?",
          "note": "Come tận cùng bằng -e câm nên bỏ e trước khi thêm -ing."
        }
      }
    },
    "signals": [
      {
        "pos": "Đứng cuối câu",
        "words": "now, right now, at the moment, at present, today",
        "example": "It is raining right now."
      },
      {
        "pos": "Đứng đầu câu (câu mệnh lệnh)",
        "words": "Look!, Listen!, Be quiet!",
        "example": "Look! The bus is coming."
      }
    ],
    "clinic": [
      {
        "wrong": "I working right now.",
        "right": "I am working right now.",
        "why": "Không bao giờ được bỏ động từ to be (am/is/are) trước V-ing."
      },
      {
        "wrong": "I am knowing the answer.",
        "right": "I know the answer.",
        "why": "Know là động từ chỉ nhận thức/trạng thái, không chia ở thì tiếp diễn."
      }
    ],
    "buildExercises": [
      {
        "vi": "Nhìn kìa! Trời đang mưa bên ngoài.",
        "words": [
          "Look!",
          "It",
          "is",
          "raining",
          "outside."
        ],
        "answer": "Look! It is raining outside."
      },
      {
        "vi": "Bây giờ bạn đang làm gì thế?",
        "words": [
          "What",
          "are",
          "you",
          "doing",
          "now?"
        ],
        "answer": "What are you doing now?"
      }
    ],
    "fixExercises": [
      {
        "vi": "Cô ấy đang viết một bức thư.",
        "wrong": "She is writeing a letter.",
        "options": [
          "She is writing a letter.",
          "She writing a letter.",
          "She writes a letter now."
        ],
        "correct": 0,
        "why": "Write tận cùng bằng -e câm nên phải bỏ e trước khi thêm -ing."
      },
      {
        "vi": "Họ đang không nghe tôi nói.",
        "wrong": "They don't listening to me.",
        "options": [
          "They aren't listening to me.",
          "They not listening to me.",
          "They isn't listening to me."
        ],
        "correct": 0,
        "why": "Phủ định của tiếp diễn dùng aren't, không dùng don't."
      }
    ]
  },
  {
    "id": "present-perfect",
    "group": "present",
    "groupLabel": "Hiện tại",
    "core": true,
    "vi": "Hiện tại hoàn thành",
    "en": "Present Perfect",
    "tagline": "Cầu nối giữa quá khứ và hiện tại: đã xảy ra (không rõ lúc nào) hoặc kéo dài đến tận bây giờ.",
    "timeline": {
      "type": "past-to-now",
      "label": "Bắt đầu ở quá khứ, nối thẳng tới hiện tại"
    },
    "usages": [
      "Hành động bắt đầu trong quá khứ và vẫn tiếp tục ở hiện tại (dùng since / for).",
      "Trải nghiệm trong đời tính đến hiện tại (đã từng / chưa từng).",
      "Hành động vừa mới xảy ra hoặc để lại kết quả rõ rệt ngay lúc này."
    ],
    "compare": {
      "title": "Phân biệt Hiện tại hoàn thành vs Quá khứ đơn",
      "colA": "Hiện tại hoàn thành",
      "colB": "Quá khứ đơn",
      "rows": [
        [
          "Thời gian",
          "Không rõ thời điểm / Chưa kết thúc",
          "Có mốc thời gian cụ thể đã chấm dứt"
        ],
        [
          "Dấu hiệu",
          "since, for, already, yet, ever, just",
          "yesterday, last week, ago, in 2020"
        ],
        [
          "Ví dụ",
          "I have lost my key. (Bây giờ vẫn chưa tìm thấy)",
          "I lost my key yesterday. (Kể lại chuyện hôm qua)"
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
              "have",
              "aux"
            ],
            [
              "lived",
              "verb"
            ],
            [
              "in this city",
              "obj"
            ],
            [
              "for 5 years.",
              "time"
            ]
          ],
          "ipa": "/aɪ hæv lɪvd ɪn ðɪs ˈsɪti fɔːr faɪv jɪrz/",
          "vi": "Tôi đã sống ở thành phố này được 5 năm rồi.",
          "note": "I/You/We/They dùng have + V3/ed."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "haven't",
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
              "haven't",
              "aux"
            ],
            [
              "finished",
              "verb"
            ],
            [
              "my homework",
              "obj"
            ],
            [
              "yet.",
              "time"
            ]
          ],
          "ipa": "/aɪ ˈhævnt ˈfɪnɪʃt maɪ ˈhoʊmwɜːrk jet/",
          "vi": "Tôi vẫn chưa làm xong bài tập về nhà.",
          "note": "Yet đứng cuối câu phủ định và câu hỏi."
        },
        "q": {
          "formula": [
            [
              "Have",
              "aux"
            ],
            [
              "S",
              "subj"
            ],
            [
              "(ever)",
              "time"
            ],
            [
              "V3 / V-ed",
              "verb"
            ],
            [
              "O?",
              "obj"
            ]
          ],
          "tokens": [
            [
              "Have",
              "aux"
            ],
            [
              "you",
              "subj"
            ],
            [
              "ever",
              "time"
            ],
            [
              "eaten",
              "verb"
            ],
            [
              "sushi?",
              "obj"
            ]
          ],
          "ipa": "/hæv juː ˈevər ˈiːtn ˈsuːʃi/",
          "vi": "Bạn đã bao giờ ăn sushi chưa?",
          "note": "Eat -> ate (V2) -> eaten (V3). Ever chen giữa S và V3."
        }
      },
      "singular": {
        "pos": {
          "formula": [
            [
              "S (số ít)",
              "subj"
            ],
            [
              "has",
              "aux"
            ],
            [
              "V3 / V-ed",
              "verb"
            ],
            [
              "O",
              "obj"
            ]
          ],
          "tokens": [
            [
              "She",
              "subj"
            ],
            [
              "has",
              "aux"
            ],
            [
              "already",
              "time"
            ],
            [
              "bought",
              "verb"
            ],
            [
              "a new phone.",
              "obj"
            ]
          ],
          "ipa": "/ʃiː hæz ɔːlˈredi bɔːt ə nuː foʊn/",
          "vi": "Cô ấy đã mua một chiếc điện thoại mới rồi.",
          "note": "He/She/It dùng has + V3/ed. Already chen giữa has và V3."
        },
        "neg": {
          "formula": [
            [
              "S (số ít)",
              "subj"
            ],
            [
              "hasn't",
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
              "He",
              "subj"
            ],
            [
              "hasn't",
              "aux"
            ],
            [
              "called",
              "verb"
            ],
            [
              "me",
              "obj"
            ],
            [
              "since Monday.",
              "time"
            ]
          ],
          "ipa": "/hiː ˈhæznt kɔːld miː sɪns ˈmʌndeɪ/",
          "vi": "Anh ấy chưa gọi cho tôi kể từ thứ Hai.",
          "note": "Since + mốc thời gian (Monday, 2020)."
        },
        "q": {
          "formula": [
            [
              "Has",
              "aux"
            ],
            [
              "S (số ít)",
              "subj"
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
              "Has",
              "aux"
            ],
            [
              "she",
              "subj"
            ],
            [
              "arrived",
              "verb"
            ],
            [
              "at the airport",
              "obj"
            ],
            [
              "yet?",
              "time"
            ]
          ],
          "ipa": "/hæz ʃiː əˈraɪvd æt ði ˈerpɔːrt jet/",
          "vi": "Cô ấy đã tới sân bay chưa?",
          "note": "Đảo Has lên đầu câu."
        }
      }
    },
    "signals": [
      {
        "pos": "Chen giữa have/has và V3",
        "words": "just, already, ever, never",
        "example": "I have just finished lunch."
      },
      {
        "pos": "Đứng cuối câu",
        "words": "yet, recently, lately, so far, since + mốc, for + khoảng",
        "example": "We have known each other for 3 years."
      }
    ],
    "clinic": [
      {
        "wrong": "I have seen him yesterday.",
        "right": "I saw him yesterday.",
        "why": "Yesterday là mốc quá khứ đã chấm dứt, bắt buộc dùng Quá khứ đơn."
      },
      {
        "wrong": "She has went home.",
        "right": "She has gone home.",
        "why": "Sau has phải dùng V3 (gone), không dùng V2 (went)."
      }
    ],
    "buildExercises": [
      {
        "vi": "Tôi vừa mới ăn xong bữa trưa.",
        "words": [
          "I",
          "have",
          "just",
          "eaten",
          "lunch."
        ],
        "answer": "I have just eaten lunch."
      },
      {
        "vi": "Cô ấy chưa hoàn thành báo cáo.",
        "words": [
          "She",
          "hasn't",
          "finished",
          "the report",
          "yet."
        ],
        "answer": "She hasn't finished the report yet."
      }
    ],
    "fixExercises": [
      {
        "vi": "Tôi đã sống ở đây từ năm 2020.",
        "wrong": "I have lived here for 2020.",
        "options": [
          "I have lived here since 2020.",
          "I lived here since 2020.",
          "I am living here since 2020."
        ],
        "correct": 0,
        "why": "2020 là mốc thời gian cụ thể nên phải dùng since, không dùng for."
      },
      {
        "vi": "Bạn đã từng đi Nhật chưa?",
        "wrong": "Have you ever go to Japan?",
        "options": [
          "Have you ever been to Japan?",
          "Did you ever been to Japan?",
          "Have you ever went to Japan?"
        ],
        "correct": 0,
        "why": "Sau Have phải dùng V3 (been/gone), không dùng V0 (go) hay V2 (went)."
      }
    ]
  },
  {
    "id": "present-perfect-continuous",
    "group": "present",
    "groupLabel": "Hiện tại",
    "core": false,
    "vi": "Hiện tại hoàn thành tiếp diễn",
    "en": "Present Perfect Continuous",
    "tagline": "Nhấn mạnh tính liên tục và độ dài của hành động kéo dài từ quá khứ tới hiện tại.",
    "timeline": {
      "type": "past-to-now-wave",
      "label": "Liên tục không nghỉ từ quá khứ tới nay"
    },
    "usages": [
      "Nhấn mạnh hành động đã diễn ra liên tục bao lâu (trả lời cho How long?).",
      "Giải thích dấu hiệu mệt mỏi/kết quả thấy ngay trước mắt (vd: mắt đỏ vì đã khóc)."
    ],
    "compare": {
      "title": "Phân biệt HT hoàn thành tiếp diễn vs HT hoàn thành",
      "colA": "HT hoàn thành tiếp diễn",
      "colB": "HT hoàn thành",
      "rows": [
        [
          "Trọng tâm",
          "Nhấn mạnh quá trình liên tục (bao lâu)",
          "Nhấn mạnh kết quả / số lượng (bao nhiêu)"
        ],
        [
          "Ví dụ",
          "I have been reading for 2 hours.",
          "I have read 30 pages."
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
              "have been",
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
              "have been",
              "aux"
            ],
            [
              "waiting",
              "verb"
            ],
            [
              "for an hour.",
              "time"
            ]
          ],
          "ipa": "/wiː hæv bɪn ˈweɪtɪŋ fɔːr æn ˈaʊər/",
          "vi": "Chúng tôi đã đợi suốt một tiếng đồng hồ rồi.",
          "note": "Cấu trúc cố định: have/has + been + V-ing."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "haven't been",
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
              "haven't been",
              "aux"
            ],
            [
              "sleeping",
              "verb"
            ],
            [
              "well lately.",
              "time"
            ]
          ],
          "ipa": "/aɪ ˈhævnt bɪn ˈsliːpɪŋ wel ˈleɪtli/",
          "vi": "Dạo gần đây tôi ngủ không ngon.",
          "note": "Thêm not sau have -> haven't been + V-ing."
        },
        "q": {
          "formula": [
            [
              "How long",
              "time"
            ],
            [
              "have",
              "aux"
            ],
            [
              "S",
              "subj"
            ],
            [
              "been",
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
              "have",
              "aux"
            ],
            [
              "you",
              "subj"
            ],
            [
              "been",
              "aux"
            ],
            [
              "studying?",
              "verb"
            ]
          ],
          "ipa": "/haʊ lɔːŋ hæv juː bɪn ˈstʌdiɪŋ/",
          "vi": "Bạn đã học liên tục bao lâu rồi?",
          "note": "Đảo have lên trước S, giữ been ở sau S."
        }
      },
      "singular": {
        "pos": {
          "formula": [
            [
              "S (số ít)",
              "subj"
            ],
            [
              "has been",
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
              "It",
              "subj"
            ],
            [
              "has been",
              "aux"
            ],
            [
              "raining",
              "verb"
            ],
            [
              "all morning.",
              "time"
            ]
          ],
          "ipa": "/ɪt hæz bɪn ˈreɪnɪŋ ɔːl ˈmɔːrnɪŋ/",
          "vi": "Trời đã mưa suốt cả buổi sáng.",
          "note": "Chủ ngữ số ít dùng has been + V-ing."
        },
        "neg": {
          "formula": [
            [
              "S (số ít)",
              "subj"
            ],
            [
              "hasn't been",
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
              "hasn't been",
              "aux"
            ],
            [
              "working",
              "verb"
            ],
            [
              "here long.",
              "time"
            ]
          ],
          "ipa": "/ʃiː ˈhæznt bɪn ˈwɜːrkɪŋ hɪr lɔːŋ/",
          "vi": "Cô ấy chưa làm việc ở đây lâu.",
          "note": "Has not -> hasn't."
        },
        "q": {
          "formula": [
            [
              "Has",
              "aux"
            ],
            [
              "S (số ít)",
              "subj"
            ],
            [
              "been",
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
              "Has",
              "aux"
            ],
            [
              "he",
              "subj"
            ],
            [
              "been",
              "aux"
            ],
            [
              "running",
              "verb"
            ],
            [
              "all day?",
              "time"
            ]
          ],
          "ipa": "/hæz hiː bɪn ˈrʌnɪŋ ɔːl deɪ/",
          "vi": "Anh ấy đã chạy suốt cả ngày à?",
          "note": "Run gấp đôi chữ n thành running."
        }
      }
    },
    "signals": [
      {
        "pos": "Đứng cuối câu",
        "words": "all day, all morning, for hours, since morning, lately",
        "example": "She has been studying all afternoon."
      }
    ],
    "clinic": [
      {
        "wrong": "I am waiting for you for 2 hours.",
        "right": "I have been waiting for you for 2 hours.",
        "why": "Có khoảng thời gian kéo dài tới hiện tại (for 2 hours) không dùng Hiện tại tiếp diễn."
      },
      {
        "wrong": "He has been knowing me for years.",
        "right": "He has known me for years.",
        "why": "Know là động từ trạng thái, không chia tiếp diễn."
      }
    ],
    "buildExercises": [
      {
        "vi": "Trời đã mưa suốt cả ngày.",
        "words": [
          "It",
          "has",
          "been",
          "raining",
          "all day."
        ],
        "answer": "It has been raining all day."
      },
      {
        "vi": "Tôi đã đợi xe buýt được 30 phút rồi.",
        "words": [
          "I",
          "have",
          "been",
          "waiting",
          "for 30 minutes."
        ],
        "answer": "I have been waiting for 30 minutes."
      }
    ],
    "fixExercises": [
      {
        "vi": "Cô ấy đã làm việc ở đây từ 8 giờ sáng.",
        "wrong": "She has working here since 8 AM.",
        "options": [
          "She has been working here since 8 AM.",
          "She is working here since 8 AM.",
          "She worked here since 8 AM."
        ],
        "correct": 0,
        "why": "Thiếu 'been' giữa has và V-ing."
      },
      {
        "vi": "Bạn đã học tiếng Anh bao lâu rồi?",
        "wrong": "How long are you learning English?",
        "options": [
          "How long have you been learning English?",
          "How long do you learn English?",
          "How long did you learning English?"
        ],
        "correct": 0,
        "why": "Hỏi độ dài từ quá khứ đến hiện tại dùng How long have you been + V-ing."
      }
    ]
  }
]);
