// CoreEnglish · 12 Thì: Nhóm Quá khứ (4 thì)
window.TC_TENSES = window.TC_TENSES || [];
window.TC_TENSES.push(...[
  {
    "id": "past-simple",
    "group": "past",
    "groupLabel": "Quá khứ",
    "core": true,
    "vi": "Quá khứ đơn",
    "en": "Past Simple",
    "tagline": "Diễn tả hành động đã xảy ra và chấm dứt hoàn toàn tại một mốc thời gian trong quá khứ.",
    "timeline": {
      "type": "past-point",
      "label": "Một điểm đã chốt và khép lại ở quá khứ"
    },
    "usages": [
      "Hành động đã xảy ra và kết thúc hẳn trong quá khứ (hôm qua, tuần trước).",
      "Chuỗi các hành động xảy ra nối tiếp nhau trong một câu chuyện kể."
    ],
    "compare": {
      "title": "Phân biệt Quá khứ đơn vs Quá khứ tiếp diễn",
      "colA": "Quá khứ đơn",
      "colB": "Quá khứ tiếp diễn",
      "rows": [
        [
          "Vai trò",
          "Hành động ngắn, cắt ngang, đã xong",
          "Hành động dài, đang diễn ra làm nền"
        ],
        [
          "Ví dụ",
          "The phone rang (đổ chuông).",
          "I was sleeping (đang ngủ)."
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
              "V2 / V-ed",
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
              "got",
              "verb"
            ],
            [
              "enough sleep",
              "obj"
            ],
            [
              "last night.",
              "time"
            ]
          ],
          "ipa": "/aɪ ɡɑːt ɪˈnʌf sliːp læst naɪt/",
          "vi": "Tối qua tôi đã ngủ đủ giấc.",
          "note": "Quá khứ đơn dùng chung V2/ed cho mọi chủ ngữ. Get -> got."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "did not (didn't)",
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
              "didn't",
              "aux"
            ],
            [
              "get",
              "verb"
            ],
            [
              "enough sleep",
              "obj"
            ],
            [
              "last night.",
              "time"
            ]
          ],
          "ipa": "/aɪ ˈdɪdnt ɡet ɪˈnʌf sliːp læst naɪt/",
          "vi": "Tối qua tôi đã không ngủ đủ giấc.",
          "note": "Đã có didn't thì động từ trả về nguyên mẫu V0 (get, không dùng got)."
        },
        "q": {
          "formula": [
            [
              "Did",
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
              "Did",
              "aux"
            ],
            [
              "you",
              "subj"
            ],
            [
              "sleep",
              "verb"
            ],
            [
              "well",
              "obj"
            ],
            [
              "last night?",
              "time"
            ]
          ],
          "ipa": "/dɪd juː sliːp wel læst naɪt/",
          "vi": "Tối qua bạn có ngủ ngon không?",
          "note": "Mượn Did đầu câu + V0."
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
              "V2 / V-ed",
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
              "bought",
              "verb"
            ],
            [
              "a laptop",
              "obj"
            ],
            [
              "yesterday.",
              "time"
            ]
          ],
          "ipa": "/ʃiː bɔːt ə ˈlæptɑːp ˈjestərdeɪ/",
          "vi": "Hôm qua cô ấy đã mua một chiếc laptop.",
          "note": "Buy -> bought (bất quy tắc)."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "didn't",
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
              "didn't",
              "aux"
            ],
            [
              "buy",
              "verb"
            ],
            [
              "that shirt",
              "obj"
            ],
            [
              "yesterday.",
              "time"
            ]
          ],
          "ipa": "/ʃiː ˈdɪdnt baɪ ðæt ʃɜːrt ˈjestərdeɪ/",
          "vi": "Hôm qua cô ấy đã không mua chiếc áo đó.",
          "note": "Sau didn't dùng buy (V0)."
        },
        "q": {
          "formula": [
            [
              "Did",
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
              "Did",
              "aux"
            ],
            [
              "he",
              "subj"
            ],
            [
              "go",
              "verb"
            ],
            [
              "to work",
              "obj"
            ],
            [
              "yesterday?",
              "time"
            ]
          ],
          "ipa": "/dɪd hiː ɡoʊ tuː wɜːrk ˈjestərdeɪ/",
          "vi": "Hôm qua anh ấy có đi làm không?",
          "note": "Sau Did dùng go (V0), không dùng went."
        }
      }
    },
    "signals": [
      {
        "pos": "Đứng cuối câu (hoặc đầu câu)",
        "words": "yesterday, last night, last week, 2 days ago, in 2020",
        "example": "We met two years ago."
      }
    ],
    "clinic": [
      {
        "wrong": "Yesterday I enough sleep last night.",
        "right": "I got enough sleep last night.",
        "why": "Thiếu động từ (got) và bị lặp 2 mốc thời gian (yesterday + last night)."
      },
      {
        "wrong": "I didn't went to school.",
        "right": "I didn't go to school.",
        "why": "Đã có trợ động từ didn't thì động từ phải trả về nguyên mẫu V0 (go)."
      }
    ],
    "buildExercises": [
      {
        "vi": "Tối qua tôi đã không ngủ đủ giấc.",
        "words": [
          "I",
          "didn't",
          "get",
          "enough sleep",
          "last night."
        ],
        "answer": "I didn't get enough sleep last night."
      },
      {
        "vi": "Hôm qua cô ấy đã đi đến siêu thị.",
        "words": [
          "She",
          "went",
          "to the supermarket",
          "yesterday."
        ],
        "answer": "She went to the supermarket yesterday."
      }
    ],
    "fixExercises": [
      {
        "vi": "Hôm qua anh ấy không đi làm.",
        "wrong": "He didn't went to work yesterday.",
        "options": [
          "He didn't go to work yesterday.",
          "He wasn't go to work yesterday.",
          "He not went to work yesterday."
        ],
        "correct": 0,
        "why": "Sau didn't bắt buộc dùng V0 (go)."
      },
      {
        "vi": "Tuần trước bạn có gặp Nam không?",
        "wrong": "Did you met Nam last week?",
        "options": [
          "Did you meet Nam last week?",
          "Were you meet Nam last week?",
          "Do you met Nam last week?"
        ],
        "correct": 0,
        "why": "Đã có Did thì meet giữ nguyên mẫu V0."
      }
    ]
  },
  {
    "id": "past-continuous",
    "group": "past",
    "groupLabel": "Quá khứ",
    "core": true,
    "vi": "Quá khứ tiếp diễn",
    "en": "Past Continuous",
    "tagline": "Diễn tả hành động đang diễn ra tại một giờ cụ thể trong quá khứ hoặc đang làm nền thì bị cắt ngang.",
    "timeline": {
      "type": "past-span",
      "label": "Đang diễn ra tại một thời điểm quá khứ"
    },
    "usages": [
      "Hành động đang xảy ra tại một giờ chính xác trong quá khứ (at 8 PM yesterday).",
      "Hành động đang diễn ra (was/were + V-ing) thì hành động khác xen vào (V2/ed)."
    ],
    "compare": {
      "title": "Phân biệt Quá khứ tiếp diễn vs Quá khứ đơn",
      "colA": "Quá khứ tiếp diễn",
      "colB": "Quá khứ đơn",
      "rows": [
        [
          "Dấu hiệu giờ",
          "at 8 PM yesterday (đúng lúc 8 giờ)",
          "yesterday (cả ngày hôm qua)"
        ],
        [
          "Trong câu ghép",
          "Hành động dài làm nền (while)",
          "Hành động ngắn xen vào (when)"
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
              "were",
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
              "were",
              "aux"
            ],
            [
              "having dinner",
              "verb"
            ],
            [
              "at 7 PM yesterday.",
              "time"
            ]
          ],
          "ipa": "/wiː wɜːr ˈhævɪŋ ˈdɪnər æt ˈsevən piː em ˈjestərdeɪ/",
          "vi": "Lúc 7 giờ tối hôm qua chúng tôi đang ăn tối.",
          "note": "You/We/They đi với were + V-ing."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "weren't",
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
              "weren't",
              "aux"
            ],
            [
              "watching TV",
              "verb"
            ],
            [
              "at that time.",
              "time"
            ]
          ],
          "ipa": "/ðeɪ wɜːrnt ˈwɑːtʃɪŋ ˌtiːˈviː æt ðæt taɪm/",
          "vi": "Vào lúc đó họ không đang xem TV.",
          "note": "Were not -> weren't."
        },
        "q": {
          "formula": [
            [
              "Were",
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
              "Time?",
              "time"
            ]
          ],
          "tokens": [
            [
              "Were",
              "aux"
            ],
            [
              "you",
              "subj"
            ],
            [
              "sleeping",
              "verb"
            ],
            [
              "when I called?",
              "time"
            ]
          ],
          "ipa": "/wɜːr juː ˈsliːpɪŋ wen aɪ kɔːld/",
          "vi": "Lúc tôi gọi bạn có đang ngủ không?",
          "note": "Đảo Were lên đầu câu."
        }
      },
      "singular": {
        "pos": {
          "formula": [
            [
              "S (I/He/She/It)",
              "subj"
            ],
            [
              "was",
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
              "was",
              "aux"
            ],
            [
              "driving",
              "verb"
            ],
            [
              "when it rained.",
              "time"
            ]
          ],
          "ipa": "/aɪ wʌz ˈdraɪvɪŋ wen ɪt reɪnd/",
          "vi": "Tôi đang lái xe thì trời đổ mưa.",
          "note": "Lưu ý: I đi với was (không đi với were)."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "wasn't",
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
              "wasn't",
              "aux"
            ],
            [
              "listening",
              "verb"
            ],
            [
              "at that moment.",
              "time"
            ]
          ],
          "ipa": "/hiː ˈwʌznt ˈlɪsnɪŋ æt ðæt ˈmoʊmənt/",
          "vi": "Lúc đó anh ấy không đang lắng nghe.",
          "note": "Was not -> wasn't."
        },
        "q": {
          "formula": [
            [
              "Was",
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
              "Time?",
              "time"
            ]
          ],
          "tokens": [
            [
              "Was",
              "aux"
            ],
            [
              "she",
              "subj"
            ],
            [
              "studying",
              "verb"
            ],
            [
              "at 9 PM last night?",
              "time"
            ]
          ],
          "ipa": "/wʌz ʃiː ˈstʌdiɪŋ æt naɪn piː em læst naɪt/",
          "vi": "Lúc 9 giờ tối qua cô ấy có đang học không?",
          "note": "Đảo Was lên đầu câu."
        }
      }
    },
    "signals": [
      {
        "pos": "Giờ cụ thể ở quá khứ",
        "words": "at 8 PM yesterday, at this time last week, at that moment",
        "example": "I was working at 10 AM yesterday."
      },
      {
        "pos": "Liên từ nối 2 mệnh đề",
        "words": "while (trong khi), when (khi)",
        "example": "While I was cooking, he arrived."
      }
    ],
    "clinic": [
      {
        "wrong": "I were sleeping at 10 PM.",
        "right": "I was sleeping at 10 PM.",
        "why": "Chủ ngữ I đi với was, không đi với were."
      },
      {
        "wrong": "When I was walking, I was seeing him.",
        "right": "When I was walking, I saw him.",
        "why": "Hành động xen vào (nhìn thấy) phải chia Quá khứ đơn (saw)."
      }
    ],
    "buildExercises": [
      {
        "vi": "Lúc 8 giờ tối qua tôi đang học tiếng Anh.",
        "words": [
          "I",
          "was",
          "studying",
          "English",
          "at 8 PM yesterday."
        ],
        "answer": "I was studying English at 8 PM yesterday."
      },
      {
        "vi": "Khi tôi đang nấu ăn thì điện thoại reo.",
        "words": [
          "While",
          "I",
          "was",
          "cooking,",
          "the phone rang."
        ],
        "answer": "While I was cooking, the phone rang."
      }
    ],
    "fixExercises": [
      {
        "vi": "Lúc tôi gọi bạn đang làm gì thế?",
        "wrong": "What did you doing when I called?",
        "options": [
          "What were you doing when I called?",
          "What was you doing when I called?",
          "What are you doing when I called?"
        ],
        "correct": 0,
        "why": "You đi với were + V-ing, không dùng did + V-ing."
      },
      {
        "vi": "Lúc đó trời đang mưa to.",
        "wrong": "It raining heavily at that time.",
        "options": [
          "It was raining heavily at that time.",
          "It were raining heavily at that time.",
          "It is raining heavily at that time."
        ],
        "correct": 0,
        "why": "Thiếu was trước V-ing ở quá khứ."
      }
    ]
  },
  {
    "id": "past-perfect",
    "group": "past",
    "groupLabel": "Quá khứ",
    "core": false,
    "vi": "Quá khứ hoàn thành",
    "en": "Past Perfect",
    "tagline": "Quá khứ của quá khứ: hành động xảy ra và hoàn tất TRƯỚC một hành động quá khứ khác.",
    "timeline": {
      "type": "past-before-past",
      "label": "Xảy ra trước một mốc quá khứ khác"
    },
    "usages": [
      "Trong 2 hành động ở quá khứ, hành động xảy ra trước dùng had + V3, hành động sau dùng V2/ed.",
      "Hành động đã xong trước một mốc giờ trong quá khứ (by 9 PM yesterday)."
    ],
    "compare": {
      "title": "Phân biệt Quá khứ hoàn thành vs Quá khứ đơn",
      "colA": "Quá khứ hoàn thành",
      "colB": "Quá khứ đơn",
      "rows": [
        [
          "Thứ tự",
          "Xảy ra TRƯỚC",
          "Xảy ra SAU"
        ],
        [
          "Ví dụ",
          "The train had left (tàu đã chạy rồi)",
          "when I arrived (khi tôi tới ga)."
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
              "had",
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
              "had",
              "aux"
            ],
            [
              "finished",
              "verb"
            ],
            [
              "dinner",
              "obj"
            ],
            [
              "before he arrived.",
              "time"
            ]
          ],
          "ipa": "/wiː hæd ˈfɪnɪʃt ˈdɪnər bɪˈfɔːr hiː əˈraɪvd/",
          "vi": "Chúng tôi đã ăn tối xong trước khi anh ấy tới.",
          "note": "Mọi chủ ngữ đều dùng chung had + V3/ed."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "hadn't",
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
              "They",
              "subj"
            ],
            [
              "hadn't",
              "aux"
            ],
            [
              "met",
              "verb"
            ],
            [
              "each other",
              "obj"
            ],
            [
              "before 2020.",
              "time"
            ]
          ],
          "ipa": "/ðeɪ ˈhædnt met iːtʃ ˈʌðər bɪˈfɔːr ˌtwenti ˈtwenti/",
          "vi": "Trước năm 2020 họ chưa từng gặp nhau.",
          "note": "Had not -> hadn't."
        },
        "q": {
          "formula": [
            [
              "Had",
              "aux"
            ],
            [
              "S",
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
              "Had",
              "aux"
            ],
            [
              "you",
              "subj"
            ],
            [
              "left",
              "verb"
            ],
            [
              "the office",
              "obj"
            ],
            [
              "before 6 PM?",
              "time"
            ]
          ],
          "ipa": "/hæd juː left ði ˈɔːfɪs bɪˈfɔːr sɪks piː em/",
          "vi": "Bạn đã rời văn phòng trước 6 giờ tối chưa?",
          "note": "Đảo Had lên đầu câu."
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
              "had",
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
              "The train",
              "subj"
            ],
            [
              "had",
              "aux"
            ],
            [
              "left",
              "verb"
            ],
            [
              "when I arrived.",
              "time"
            ]
          ],
          "ipa": "/ðə treɪn hæd left wen aɪ əˈraɪvd/",
          "vi": "Khi tôi tới thì tàu đã chạy mất rồi.",
          "note": "Leave -> left (V2) -> left (V3)."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "hadn't",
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
              "hadn't",
              "aux"
            ],
            [
              "eaten",
              "verb"
            ],
            [
              "anything",
              "obj"
            ],
            [
              "before the meeting.",
              "time"
            ]
          ],
          "ipa": "/ʃiː ˈhædnt ˈiːtn ˈeniθɪŋ bɪˈfɔːr ðə ˈmiːtɪŋ/",
          "vi": "Cô ấy chưa ăn gì trước cuộc họp.",
          "note": "Sau hadn't dùng V3 (eaten)."
        },
        "q": {
          "formula": [
            [
              "Had",
              "aux"
            ],
            [
              "S",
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
              "Had",
              "aux"
            ],
            [
              "he",
              "subj"
            ],
            [
              "done",
              "verb"
            ],
            [
              "his work",
              "obj"
            ],
            [
              "by 5 PM?",
              "time"
            ]
          ],
          "ipa": "/hæd hiː dʌn hɪz wɜːrk baɪ faɪv piː em/",
          "vi": "Trước 5 giờ chiều anh ấy đã làm xong việc chưa?",
          "note": "Do -> did -> done (V3)."
        }
      }
    },
    "signals": [
      {
        "pos": "Nối 2 mốc quá khứ",
        "words": "before, after, by the time, by + mốc quá khứ",
        "example": "By the time we got there, the shop had closed."
      }
    ],
    "clinic": [
      {
        "wrong": "Before I went to bed, I brushed my teeth.",
        "right": "Before I went to bed, I had brushed my teeth.",
        "why": "Nếu muốn nhấn mạnh rõ hành động xảy ra trước một mốc quá khứ khác, dùng had + V3."
      },
      {
        "wrong": "The bus had went.",
        "right": "The bus had gone.",
        "why": "Sau had phải là V3 (gone), không phải V2 (went)."
      }
    ],
    "buildExercises": [
      {
        "vi": "Khi tôi tới ga thì tàu đã rời đi rồi.",
        "words": [
          "The train",
          "had",
          "left",
          "when",
          "I arrived."
        ],
        "answer": "The train had left when I arrived."
      },
      {
        "vi": "Cô ấy đã làm xong việc trước 5 giờ chiều.",
        "words": [
          "She",
          "had",
          "finished",
          "her work",
          "before 5 PM."
        ],
        "answer": "She had finished her work before 5 PM."
      }
    ],
    "fixExercises": [
      {
        "vi": "Trước khi anh ấy đến, chúng tôi đã ăn tối rồi.",
        "wrong": "We have eaten dinner before he came.",
        "options": [
          "We had eaten dinner before he came.",
          "We ate dinner before he had came.",
          "We had ate dinner before he came."
        ],
        "correct": 0,
        "why": "Trước mốc quá khứ (came) phải dùng had + V3 (had eaten)."
      },
      {
        "vi": "Họ chưa từng thấy tuyết trước năm 2022.",
        "wrong": "They hadn't saw snow before 2022.",
        "options": [
          "They hadn't seen snow before 2022.",
          "They didn't seen snow before 2022.",
          "They haven't seen snow before 2022."
        ],
        "correct": 0,
        "why": "Sau hadn't phải dùng V3 (seen)."
      }
    ]
  },
  {
    "id": "past-perfect-continuous",
    "group": "past",
    "groupLabel": "Quá khứ",
    "core": false,
    "vi": "Quá khứ hoàn thành tiếp diễn",
    "en": "Past Perfect Continuous",
    "tagline": "Nhấn mạnh hành động đã diễn ra liên tục bao lâu TRƯỚC một mốc thời gian trong quá khứ.",
    "timeline": {
      "type": "past-before-past-wave",
      "label": "Liên tục kéo dài trước 1 mốc quá khứ"
    },
    "usages": [
      "Nhấn mạnh thời lượng liên tục của hành động trước khi một việc quá khứ khác xảy ra.",
      "Giải thích nguyên nhân của một trạng thái trong quá khứ (mệt vì đã chạy suốt 2 tiếng)."
    ],
    "compare": {
      "title": "Phân biệt QK hoàn thành tiếp diễn vs QK hoàn thành",
      "colA": "QK hoàn thành tiếp diễn",
      "colB": "QK hoàn thành",
      "rows": [
        [
          "Trọng tâm",
          "Độ dài liên tục (for 2 hours)",
          "Kết quả hoàn tất (3 chapters)"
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
              "had been",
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
              "had been",
              "aux"
            ],
            [
              "waiting",
              "verb"
            ],
            [
              "for an hour before he came.",
              "time"
            ]
          ],
          "ipa": "/wiː hæd bɪn ˈweɪtɪŋ fɔːr æn ˈaʊər bɪˈfɔːr hiː keɪm/",
          "vi": "Chúng tôi đã đợi suốt 1 tiếng trước khi anh ấy tới.",
          "note": "Mọi chủ ngữ dùng chung had been + V-ing."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "hadn't been",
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
              "hadn't been",
              "aux"
            ],
            [
              "working",
              "verb"
            ],
            [
              "long when it rained.",
              "time"
            ]
          ],
          "ipa": "/ðeɪ ˈhædnt bɪn ˈwɜːrkɪŋ lɔːŋ wen ɪt reɪnd/",
          "vi": "Họ chưa làm việc được lâu thì trời mưa.",
          "note": "Had not -> hadn't."
        },
        "q": {
          "formula": [
            [
              "How long",
              "time"
            ],
            [
              "had",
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
              "had",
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
              "driving?",
              "verb"
            ]
          ],
          "ipa": "/haʊ lɔːŋ hæd juː bɪn ˈdraɪvɪŋ/",
          "vi": "Lúc đó bạn đã lái xe liên tục bao lâu rồi?",
          "note": "Đảo had lên trước chủ ngữ."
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
              "had been",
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
              "had been",
              "aux"
            ],
            [
              "studying",
              "verb"
            ],
            [
              "for 3 hours before the exam.",
              "time"
            ]
          ],
          "ipa": "/ʃiː hæd bɪn ˈstʌdiɪŋ fɔːr θriː ˈaʊərz bɪˈfɔːr ði ɪɡˈzæm/",
          "vi": "Cô ấy đã học liên tục 3 tiếng trước kỳ thi.",
          "note": "Nhấn mạnh khoảng thời gian for 3 hours."
        },
        "neg": {
          "formula": [
            [
              "S",
              "subj"
            ],
            [
              "hadn't been",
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
              "hadn't been",
              "aux"
            ],
            [
              "sleeping",
              "verb"
            ],
            [
              "well before the trip.",
              "time"
            ]
          ],
          "ipa": "/hiː ˈhædnt bɪn ˈsliːpɪŋ wel bɪˈfɔːr ðə trɪp/",
          "vi": "Trước chuyến đi anh ấy đã không ngủ ngon.",
          "note": "Hadn't been + V-ing."
        },
        "q": {
          "formula": [
            [
              "Had",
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
              "Had",
              "aux"
            ],
            [
              "it",
              "subj"
            ],
            [
              "been",
              "aux"
            ],
            [
              "raining",
              "verb"
            ],
            [
              "before you woke up?",
              "time"
            ]
          ],
          "ipa": "/hæd ɪt bɪn ˈreɪnɪŋ bɪˈfɔːr juː woʊk ʌp/",
          "vi": "Trước khi bạn thức dậy trời đã mưa suốt à?",
          "note": "Đảo Had lên đầu."
        }
      }
    },
    "signals": [
      {
        "pos": "Khoảng thời gian + mốc quá khứ",
        "words": "for ... before, until then, all day before",
        "example": "He was tired because he had been running for 2 hours."
      }
    ],
    "clinic": [
      {
        "wrong": "I was waiting for 2 hours before the bus came.",
        "right": "I had been waiting for 2 hours before the bus came.",
        "why": "Có độ dài thời gian kéo dài đến trước một mốc quá khứ phải dùng had been + V-ing."
      }
    ],
    "buildExercises": [
      {
        "vi": "Cô ấy đã đợi suốt 1 tiếng trước khi anh ấy tới.",
        "words": [
          "She",
          "had",
          "been",
          "waiting",
          "for an hour."
        ],
        "answer": "She had been waiting for an hour."
      }
    ],
    "fixExercises": [
      {
        "vi": "Anh ấy mệt vì đã chạy suốt 2 tiếng.",
        "wrong": "He was tired because he has been running.",
        "options": [
          "He was tired because he had been running.",
          "He was tired because he is running.",
          "He was tired because he was run."
        ],
        "correct": 0,
        "why": "Bối cảnh ở quá khứ (was tired) nên phải lùi về had been running."
      }
    ]
  }
]);
