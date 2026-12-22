// CoreEnglish · Từ lõi: Khung lắp ráp câu (42 khung)
window.NC_LESSONS = window.NC_LESSONS || { schema_version: "2.1", core_words: [], sentence_frames: [], roleplay_scenarios: [] };
window.NC_LESSONS.sentence_frames.push(...[
  {
    "id": "frame_on_habit",
    "pattern_name": "Kiểm soát & cắt giảm thói quen (ON)",
    "structure_display": "[Opener] + [Core ON Chunk] + [Target Habit]",
    "slots": [
      {
        "slot_name": "Opener",
        "role": "opener",
        "options": [
          {
            "text": "I'm trying to",
            "meaning": "Tôi đang cố gắng"
          },
          {
            "text": "I really need to",
            "meaning": "Tôi thực sự cần phải"
          },
          {
            "text": "I've decided to",
            "meaning": "Tôi đã quyết định"
          }
        ]
      },
      {
        "slot_name": "Core ON Chunk",
        "role": "core",
        "options": [
          {
            "text": "cut down on",
            "meaning": "cắt giảm bớt"
          },
          {
            "text": "keep an eye on",
            "meaning": "để mắt / kiểm soát"
          },
          {
            "text": "focus more on",
            "meaning": "tập trung hơn vào"
          }
        ]
      },
      {
        "slot_name": "Target Habit",
        "role": "variable",
        "options": [
          {
            "text": "iced coffee",
            "meaning": "cà phê đá"
          },
          {
            "text": "late-night scrolling",
            "meaning": "lướt điện thoại khuya"
          },
          {
            "text": "my daily spending",
            "meaning": "chi tiêu hàng ngày"
          }
        ]
      }
    ],
    "anti_translation_tip": "Tránh dịch từng chữ từ tiếng Việt thành 'reduce the amount of drinking coffee' — câu bị dài, cứng và mang văn phong báo cáo hơn là giao tiếp tự nhiên."
  },
  {
    "id": "frame_get_adapt",
    "pattern_name": "Diễn tả sự thích nghi & tiến bộ (GET)",
    "structure_display": "[Time/Feeling] + [GET Process] + [Activity]",
    "slots": [
      {
        "slot_name": "Time/Feeling",
        "role": "opener",
        "options": [
          {
            "text": "Lately, I'm",
            "meaning": "Dạo gần đây tôi đang"
          },
          {
            "text": "Honestly, I'm finally",
            "meaning": "Thật lòng thì cuối cùng tôi cũng"
          },
          {
            "text": "It took a while, but I'm",
            "meaning": "Mất một lúc nhưng giờ tôi đã"
          }
        ]
      },
      {
        "slot_name": "GET Process",
        "role": "core",
        "options": [
          {
            "text": "getting used to",
            "meaning": "dần quen với"
          },
          {
            "text": "getting better at",
            "meaning": "ngày càng giỏi hơn ở"
          },
          {
            "text": "getting tired of",
            "meaning": "bắt đầu thấy chán"
          }
        ]
      },
      {
        "slot_name": "Activity",
        "role": "variable",
        "options": [
          {
            "text": "waking up early",
            "meaning": "việc dậy sớm"
          },
          {
            "text": "speaking English naturally",
            "meaning": "nói tiếng Anh tự nhiên"
          },
          {
            "text": "the morning traffic",
            "meaning": "cảnh kẹt xe buổi sáng"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay dịch 'đang trở nên quen thuộc' thành 'becoming familiar with' — nghe rất sách vở. Người bản địa gần như luôn dùng cụm 'getting used to'."
  },
  {
    "id": "frame_off_1",
    "pattern_name": "Báo hủy hoặc hoãn sự kiện (OFF)",
    "structure_display": "[Mở đầu mềm] + [Hành động ngắt OFF] + [Sự kiện/Kế hoạch]",
    "slots": [
      {
        "slot_name": "Mở đầu mềm",
        "role": "opener",
        "options": [
          {
            "text": "Looks like we have to",
            "meaning": "Có vẻ mình đành phải"
          },
          {
            "text": "I'm afraid we need to",
            "meaning": "Mình e là chúng ta cần"
          },
          {
            "text": "Should we just",
            "meaning": "Hay là mình cứ"
          },
          {
            "text": "They decided to",
            "meaning": "Họ đã quyết định"
          }
        ]
      },
      {
        "slot_name": "Hành động ngắt OFF",
        "role": "core",
        "options": [
          {
            "text": "call off",
            "meaning": "hủy bỏ hẳn"
          },
          {
            "text": "hold off on",
            "meaning": "tạm hoãn lại đã"
          },
          {
            "text": "put off",
            "meaning": "dời sang lúc khác"
          },
          {
            "text": "cut off",
            "meaning": "cắt ngang / dừng gấp"
          }
        ]
      },
      {
        "slot_name": "Sự kiện/Kế hoạch",
        "role": "variable",
        "options": [
          {
            "text": "today's meeting.",
            "meaning": "cuộc họp hôm nay."
          },
          {
            "text": "the weekend trip.",
            "meaning": "chuyến đi cuối tuần."
          },
          {
            "text": "the product launch.",
            "meaning": "buổi ra mắt sản phẩm."
          },
          {
            "text": "our outdoor dinner.",
            "meaning": "bữa tối ngoài trời của tụi mình."
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay dịch cứng là 'stop the meeting' hoặc lạm dụng 'cancel' cho mọi tình huống. Dùng cụm với OFF giúp tạo cảm giác ngắt kết nối khỏi lịch trình rất tự nhiên."
  },
  {
    "id": "frame_off_2",
    "pattern_name": "Xin nghỉ hoặc xuống phương tiện (OFF)",
    "structure_display": "[Chủ ngữ & dự định] + [Cụm tách OFF] + [Mốc thời gian/Điểm dừng]",
    "slots": [
      {
        "slot_name": "Chủ ngữ & dự định",
        "role": "opener",
        "options": [
          {
            "text": "I'm planning to",
            "meaning": "Mình đang định"
          },
          {
            "text": "You should",
            "meaning": "Bạn nên"
          },
          {
            "text": "Don't forget to",
            "meaning": "Đừng quên"
          },
          {
            "text": "Can I",
            "meaning": "Mình có thể"
          }
        ]
      },
      {
        "slot_name": "Cụm tách OFF",
        "role": "core",
        "options": [
          {
            "text": "get off the bus",
            "meaning": "xuống xe buýt"
          },
          {
            "text": "take a day off",
            "meaning": "xin nghỉ một ngày"
          },
          {
            "text": "hop off the train",
            "meaning": "nhảy xuống tàu"
          },
          {
            "text": "head off early",
            "meaning": "tách ra về sớm"
          }
        ]
      },
      {
        "slot_name": "Mốc thời gian/Điểm dừng",
        "role": "variable",
        "options": [
          {
            "text": "at the next stop.",
            "meaning": "ở trạm kế tiếp."
          },
          {
            "text": "this Friday.",
            "meaning": "vào thứ Sáu này."
          },
          {
            "text": "right after lunch.",
            "meaning": "ngay sau bữa trưa."
          },
          {
            "text": "before rush hour.",
            "meaning": "trước giờ cao điểm."
          }
        ]
      }
    ],
    "anti_translation_tip": "Tránh dịch 'xuống xe' thành 'go down the bus' hay 'xin nghỉ' thành 'ask for rest'. Luôn nhớ hình ảnh bước chân tách khỏi bề mặt là GET OFF, tách khỏi guồng làm việc là TAKE ... OFF."
  },
  {
    "id": "frame_in_1",
    "pattern_name": "Hẹn trong khung thời gian đếm ngược (IN)",
    "structure_display": "[Hành động cam kết] + [Khung thời gian IN] + [Bối cảnh thêm]",
    "slots": [
      {
        "slot_name": "Hành động cam kết",
        "role": "opener",
        "options": [
          {
            "text": "I'll be there",
            "meaning": "Mình sẽ có mặt ở đó"
          },
          {
            "text": "I can send it over",
            "meaning": "Mình có thể gửi qua"
          },
          {
            "text": "The train leaves",
            "meaning": "Chuyến tàu sẽ chạy"
          },
          {
            "text": "Let's check back",
            "meaning": "Mình kiểm tra lại nhé"
          }
        ]
      },
      {
        "slot_name": "Khung thời gian IN",
        "role": "core",
        "options": [
          {
            "text": "in 10 minutes",
            "meaning": "trong 10 phút nữa"
          },
          {
            "text": "in about half an hour",
            "meaning": "tầm nửa tiếng nữa"
          },
          {
            "text": "in a couple of hours",
            "meaning": "trong vài tiếng nữa"
          },
          {
            "text": "in just a second",
            "meaning": "chỉ một giây nữa thôi"
          }
        ]
      },
      {
        "slot_name": "Bối cảnh thêm",
        "role": "variable",
        "options": [
          {
            "text": "if traffic clears up.",
            "meaning": "nếu đường bớt kẹt."
          },
          {
            "text": "once I finish this call.",
            "meaning": "sau khi mình xong cuộc gọi này."
          },
          {
            "text": "so hang tight!",
            "meaning": "nên chờ chút nhé!"
          },
          {
            "text": "without fail.",
            "meaning": "chắc chắn không trễ."
          }
        ]
      }
    ],
    "anti_translation_tip": "Lỗi kinh điển của người Việt là dịch '10 phút nữa / sau 10 phút' thành 'after 10 minutes'. Khi tính từ hiện tại về tương lai, người bản địa luôn đóng khung bằng IN."
  },
  {
    "id": "frame_in_2",
    "pattern_name": "Báo trạng thái đang mắc kẹt bên trong (IN)",
    "structure_display": "[Lời xin lỗi/Mở lời] + [Trạng thái IN] + [Đề xuất giải pháp]",
    "slots": [
      {
        "slot_name": "Lời xin lỗi/Mở lời",
        "role": "opener",
        "options": [
          {
            "text": "Sorry, I'm",
            "meaning": "Xin lỗi, mình đang"
          },
          {
            "text": "Heads up, we're",
            "meaning": "Báo trước nhé, tụi mình đang"
          },
          {
            "text": "Right now I'm",
            "meaning": "Ngay lúc này mình đang"
          },
          {
            "text": "Honestly, I'm",
            "meaning": "Thật lòng là mình đang"
          }
        ]
      },
      {
        "slot_name": "Trạng thái IN",
        "role": "core",
        "options": [
          {
            "text": "in a bit of a rush",
            "meaning": "hơi bị vội một chút"
          },
          {
            "text": "stuck in heavy traffic",
            "meaning": "kẹt cứng trong dòng xe"
          },
          {
            "text": "in the middle of a meeting",
            "meaning": "ở giữa một cuộc họp"
          },
          {
            "text": "in a tight spot",
            "meaning": "ở thế khá kẹt"
          }
        ]
      },
      {
        "slot_name": "Đề xuất giải pháp",
        "role": "variable",
        "options": [
          {
            "text": "so I'll text you soon.",
            "meaning": "nên mình sẽ nhắn bạn sớm."
          },
          {
            "text": "can I call you back?",
            "meaning": "mình gọi lại sau được không?"
          },
          {
            "text": "please bear with me.",
            "meaning": "nhờ bạn thông cảm chờ chút nhé."
          },
          {
            "text": "let's catch up later.",
            "meaning": "để tụi mình nói chuyện sau nhé."
          }
        ]
      }
    ],
    "anti_translation_tip": "Đừng dịch từng chữ 'Tôi đang rất vội' thành 'I am very hurry'. Hãy hình dung sự vội vã hay kẹt xe như một không gian bao quanh bạn: be IN a rush, stuck IN traffic."
  },
  {
    "id": "frame_at_1",
    "pattern_name": "Chốt tọa độ gặp mặt và giờ giấc (AT)",
    "structure_display": "[Lời rủ/Chốt lịch] + [Tọa độ AT] + [Mốc giờ AT]",
    "slots": [
      {
        "slot_name": "Lời rủ/Chốt lịch",
        "role": "opener",
        "options": [
          {
            "text": "Let's meet up",
            "meaning": "Tụi mình gặp nhau"
          },
          {
            "text": "I'll wait for you",
            "meaning": "Mình sẽ đợi bạn"
          },
          {
            "text": "Can you pick me up",
            "meaning": "Bạn đón mình được không"
          },
          {
            "text": "Let's grab coffee",
            "meaning": "Đi làm ly cà phê đi"
          }
        ]
      },
      {
        "slot_name": "Tọa độ AT",
        "role": "core",
        "options": [
          {
            "text": "at the corner cafe",
            "meaning": "tại quán cà phê góc đường"
          },
          {
            "text": "at the main entrance",
            "meaning": "ngay cổng chính"
          },
          {
            "text": "at the bus stop",
            "meaning": "ở trạm xe buýt"
          },
          {
            "text": "at that new ramen spot",
            "meaning": "ở quán ramen mới mở kia"
          }
        ]
      },
      {
        "slot_name": "Mốc giờ AT",
        "role": "variable",
        "options": [
          {
            "text": "at 7 PM sharp.",
            "meaning": "đúng 7 giờ tối."
          },
          {
            "text": "at around noon.",
            "meaning": "tầm khoảng trưa."
          },
          {
            "text": "at 6:30 if that works.",
            "meaning": "lúc 6 rưỡi nếu tiện cho bạn."
          },
          {
            "text": "at the end of the day.",
            "meaning": "vào cuối ngày."
          }
        ]
      }
    ],
    "anti_translation_tip": "Khi hẹn gặp tại một điểm cụ thể (cổng, góc đường, quán nhỏ xem như 1 chấm trên bản đồ) và chốt giờ cụ thể, cứ bắn trúng điểm bằng AT, đừng phân vân dùng 'in' hay 'on'."
  },
  {
    "id": "frame_at_2",
    "pattern_name": "Đánh giá kỹ năng nhắm trúng mục tiêu (AT)",
    "structure_display": "[Chủ ngữ] + [Mức độ + AT] + [Kỹ năng/Lĩnh vực]",
    "slots": [
      {
        "slot_name": "Chủ ngữ",
        "role": "opener",
        "options": [
          {
            "text": "To be honest, I'm",
            "meaning": "Nói thật là mình"
          },
          {
            "text": "My coworker is",
            "meaning": "Đồng nghiệp của mình"
          },
          {
            "text": "You're actually",
            "meaning": "Bạn thật ra"
          },
          {
            "text": "I'm getting much",
            "meaning": "Mình đang ngày càng"
          }
        ]
      },
      {
        "slot_name": "Mức độ + AT",
        "role": "core",
        "options": [
          {
            "text": "really good at",
            "meaning": "cực kỳ giỏi về"
          },
          {
            "text": "terrible at",
            "meaning": "tệ kinh khủng khoản"
          },
          {
            "text": "pretty decent at",
            "meaning": "khá ổn ở mảng"
          },
          {
            "text": "better at",
            "meaning": "khá hơn nhiều trong việc"
          }
        ]
      },
      {
        "slot_name": "Kỹ năng/Lĩnh vực",
        "role": "variable",
        "options": [
          {
            "text": "reading maps.",
            "meaning": "xem bản đồ."
          },
          {
            "text": "managing tight deadlines.",
            "meaning": "xoay xở deadline gấp."
          },
          {
            "text": "remembering names.",
            "meaning": "nhớ tên người khác."
          },
          {
            "text": "speaking under pressure.",
            "meaning": "nói chuyện dưới áp lực."
          }
        ]
      }
    ],
    "anti_translation_tip": "Rất nhiều người Việt dịch 'giỏi trong việc gì' thành 'good in'. Hãy nhớ kỹ năng là hồng tâm bạn nhắm trúng -> luôn là good/bad/terrible AT + V-ing."
  },
  {
    "id": "frame_take_1",
    "pattern_name": "Ước lượng quỹ thời gian cần tốn (TAKE)",
    "structure_display": "[Chủ ngữ giả] + [TAKES + Thời lượng] + [Mục tiêu hành động]",
    "slots": [
      {
        "slot_name": "Chủ ngữ giả",
        "role": "opener",
        "options": [
          {
            "text": "It usually",
            "meaning": "Thường thì nó"
          },
          {
            "text": "It'll probably",
            "meaning": "Chắc là sẽ"
          },
          {
            "text": "It only",
            "meaning": "Nó chỉ"
          },
          {
            "text": "It shouldn't",
            "meaning": "Chắc không đến mức"
          }
        ]
      },
      {
        "slot_name": "TAKES + Thời lượng",
        "role": "core",
        "options": [
          {
            "text": "takes about 15 minutes",
            "meaning": "mất tầm 15 phút"
          },
          {
            "text": "take an extra hour",
            "meaning": "tốn thêm một tiếng"
          },
          {
            "text": "takes 5 minutes on foot",
            "meaning": "mất 5 phút đi bộ"
          },
          {
            "text": "take more than two days",
            "meaning": "tốn hơn hai ngày"
          }
        ]
      },
      {
        "slot_name": "Mục tiêu hành động",
        "role": "variable",
        "options": [
          {
            "text": "to get to the station.",
            "meaning": "để ra tới nhà ga."
          },
          {
            "text": "to wrap up this report.",
            "meaning": "để chốt xong báo cáo này."
          },
          {
            "text": "to walk from here.",
            "meaning": "để đi bộ từ đây."
          },
          {
            "text": "to fix the issue.",
            "meaning": "để xử lý xong lỗi này."
          }
        ]
      }
    ],
    "anti_translation_tip": "Đừng bao giờ dịch 'mất 15 phút' thành 'lose 15 minutes'. Việc đó 'lấy đi' (TAKE) thời gian từ quỹ của bạn, nên luôn dùng 'It takes...'."
  },
  {
    "id": "frame_take_2",
    "pattern_name": "Chọn phương tiện hoặc nhận việc (TAKE)",
    "structure_display": "[Mở đầu đề xuất] + [Cụm TAKE] + [Chi tiết bổ sung]",
    "slots": [
      {
        "slot_name": "Mở đầu đề xuất",
        "role": "opener",
        "options": [
          {
            "text": "The fastest way is to",
            "meaning": "Cách nhanh nhất là"
          },
          {
            "text": "Don't worry, I'll",
            "meaning": "Đừng lo, để mình"
          },
          {
            "text": "Why don't we",
            "meaning": "Sao tụi mình không"
          },
          {
            "text": "You can easily",
            "meaning": "Bạn có thể dễ dàng"
          }
        ]
      },
      {
        "slot_name": "Cụm TAKE",
        "role": "core",
        "options": [
          {
            "text": "take bus number 14",
            "meaning": "đi tuyến xe buýt số 14"
          },
          {
            "text": "take a cab",
            "meaning": "bắt một chiếc taxi"
          },
          {
            "text": "take care of the slides",
            "meaning": "lo trọn phần slide"
          },
          {
            "text": "take a quick look at",
            "meaning": "liếc xem nhanh qua"
          }
        ]
      },
      {
        "slot_name": "Chi tiết bổ sung",
        "role": "variable",
        "options": [
          {
            "text": "right across the street.",
            "meaning": "ngay phía bên kia đường."
          },
          {
            "text": "before the client call.",
            "meaning": "trước cuộc gọi với khách."
          },
          {
            "text": "to save some time.",
            "meaning": "cho tiết kiệm thời gian."
          },
          {
            "text": "and let me know.",
            "meaning": "rồi báo mình biết nhé."
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay dịch 'đi xe buýt' thành 'go bus' hoặc 'xem qua' thành 'see over'. Dùng TAKE cho cả chọn phương tiện (take a bus) lẫn liếc xem nhanh (take a look) sẽ tự nhiên ngay lập tức."
  },
  {
    "id": "frame_put_1",
    "pattern_name": "Đề xuất dời lịch hoặc tạm dừng (PUT)",
    "structure_display": "[Hỏi ý kiến lịch sự] + [Cụm đẩy PUT] + [Mốc mới/Lý do]",
    "slots": [
      {
        "slot_name": "Hỏi ý kiến lịch sự",
        "role": "opener",
        "options": [
          {
            "text": "Would it be okay to",
            "meaning": "Liệu có ổn không nếu mình"
          },
          {
            "text": "I hate to ask, but can we",
            "meaning": "Ngại quá nhưng mình có thể"
          },
          {
            "text": "Let's temporarily",
            "meaning": "Mình tạm thời"
          },
          {
            "text": "We might need to",
            "meaning": "Chắc tụi mình sẽ cần"
          }
        ]
      },
      {
        "slot_name": "Cụm đẩy PUT",
        "role": "core",
        "options": [
          {
            "text": "put off the deadline",
            "meaning": "lùi hạn chót"
          },
          {
            "text": "put this task on hold",
            "meaning": "đặt việc này vào chế độ chờ"
          },
          {
            "text": "put off our chat",
            "meaning": "dời buổi nói chuyện"
          },
          {
            "text": "put the rollout on pause",
            "meaning": "tạm dừng đợt triển khai"
          }
        ]
      },
      {
        "slot_name": "Mốc mới/Lý do",
        "role": "variable",
        "options": [
          {
            "text": "until tomorrow morning?",
            "meaning": "sang sáng mai được không?"
          },
          {
            "text": "by a couple of hours?",
            "meaning": "trễ lại vài tiếng nhé?"
          },
          {
            "text": "until we get the data.",
            "meaning": "cho tới khi có đủ số liệu."
          },
          {
            "text": "so we don't rush it.",
            "meaning": "để khỏi phải làm ẩu."
          }
        ]
      }
    ],
    "anti_translation_tip": "Thay vì nói 'move the deadline later' nghe khá dịch từ tiếng Việt, dùng PUT OFF hoặc PUT ... ON HOLD thể hiện đúng tư duy nhấc việc đặt sang mốc mới."
  },
  {
    "id": "frame_put_2",
    "pattern_name": "Tổng hợp tài liệu hoặc chịu đựng (PUT)",
    "structure_display": "[Chủ ngữ & tiến độ] + [Cụm ghép PUT] + [Đối tượng cụ thể]",
    "slots": [
      {
        "slot_name": "Chủ ngữ & tiến độ",
        "role": "opener",
        "options": [
          {
            "text": "I'm currently",
            "meaning": "Mình hiện đang"
          },
          {
            "text": "Give me an hour to",
            "meaning": "Cho mình một tiếng để"
          },
          {
            "text": "I really can't",
            "meaning": "Mình thật sự không thể"
          },
          {
            "text": "Thanks for helping me",
            "meaning": "Cảm ơn bạn đã giúp mình"
          }
        ]
      },
      {
        "slot_name": "Cụm ghép PUT",
        "role": "core",
        "options": [
          {
            "text": "putting together",
            "meaning": "tổng hợp / ráp lại"
          },
          {
            "text": "put together",
            "meaning": "lên khung / gom lại"
          },
          {
            "text": "put up with",
            "meaning": "chịu đựng nổi"
          },
          {
            "text": "put down in writing",
            "meaning": "ghi rõ ra giấy tờ"
          }
        ]
      },
      {
        "slot_name": "Đối tượng cụ thể",
        "role": "variable",
        "options": [
          {
            "text": "the final deck.",
            "meaning": "bộ slide cuối cùng."
          },
          {
            "text": "a quick itinerary.",
            "meaning": "một lịch trình đi chơi nhanh."
          },
          {
            "text": "this rainy weather.",
            "meaning": "cái thời tiết mưa gió này."
          },
          {
            "text": "the client's feedback.",
            "meaning": "phản hồi của khách hàng."
          }
        ]
      }
    ],
    "anti_translation_tip": "Khi gom nhiều mảnh thông tin thành một bản báo cáo hay kế hoạch, bản địa hiếm khi nói 'make a synthesis'. Họ dùng hình ảnh đặt các mảnh lại gần nhau: PUT TOGETHER."
  },
  {
    "id": "frame_make_1",
    "pattern_name": "Xác nhận kịp giờ hoặc tham gia được (MAKE)",
    "structure_display": "[Khả năng xoay xở] + [Cụm MAKE IT] + [Đích đến/Giờ hẹn]",
    "slots": [
      {
        "slot_name": "Khả năng xoay xở",
        "role": "opener",
        "options": [
          {
            "text": "I'm not sure I can",
            "meaning": "Mình không chắc có kịp"
          },
          {
            "text": "Don't worry, I'll definitely",
            "meaning": "Đừng lo, mình chắc chắn sẽ"
          },
          {
            "text": "Sorry, I won't be able to",
            "meaning": "Xin lỗi, mình không thể xoay xở để"
          },
          {
            "text": "Do you think we'll",
            "meaning": "Bạn nghĩ tụi mình có kịp"
          }
        ]
      },
      {
        "slot_name": "Cụm MAKE IT",
        "role": "core",
        "options": [
          {
            "text": "make it",
            "meaning": "tới kịp / tham gia được"
          },
          {
            "text": "make it on time",
            "meaning": "đến đúng giờ"
          },
          {
            "text": "make it back",
            "meaning": "quay về kịp"
          },
          {
            "text": "make it to the spot",
            "meaning": "tới được điểm hẹn"
          }
        ]
      },
      {
        "slot_name": "Đích đến/Giờ hẹn",
        "role": "variable",
        "options": [
          {
            "text": "by 5 PM today.",
            "meaning": "trước 5 giờ chiều nay."
          },
          {
            "text": "to dinner tonight.",
            "meaning": "bữa tối nay."
          },
          {
            "text": "before the last bus.",
            "meaning": "trước chuyến xe buýt cuối."
          },
          {
            "text": "without rushing.",
            "meaning": "mà không cần chạy vội."
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay dịch 'tôi không tới kịp' thành 'I cannot come in time'. Cụm MAKE IT là vũ khí số 1 của người bản địa để nói về việc xoay xở đạt tới đích hoặc có mặt đúng hẹn."
  },
  {
    "id": "frame_make_2",
    "pattern_name": "Chốt đặt chỗ, xác nhận hoặc kiểm tra hợp lý (MAKE)",
    "structure_display": "[Hành động chủ động] + [Cụm tạo kết quả MAKE] + [Chi tiết chốt]",
    "slots": [
      {
        "slot_name": "Hành động chủ động",
        "role": "opener",
        "options": [
          {
            "text": "Let me",
            "meaning": "Để mình"
          },
          {
            "text": "I'll",
            "meaning": "Mình sẽ"
          },
          {
            "text": "Does it",
            "meaning": "Nghe thế có"
          },
          {
            "text": "We should",
            "meaning": "Tụi mình nên"
          }
        ]
      },
      {
        "slot_name": "Cụm tạo kết quả MAKE",
        "role": "core",
        "options": [
          {
            "text": "make a reservation",
            "meaning": "đặt bàn trước"
          },
          {
            "text": "make sure",
            "meaning": "kiểm tra chắc chắn"
          },
          {
            "text": "make sense",
            "meaning": "hợp lý"
          },
          {
            "text": "make a quick call",
            "meaning": "gọi nhanh một cuộc"
          }
        ]
      },
      {
        "slot_name": "Chi tiết chốt",
        "role": "variable",
        "options": [
          {
            "text": "for four people at 7.",
            "meaning": "cho 4 người lúc 7 giờ."
          },
          {
            "text": "everything is double-checked.",
            "meaning": "mọi thứ đều đã kiểm tra kỹ."
          },
          {
            "text": "to push it to Monday?",
            "meaning": "nếu dời sang thứ Hai không?"
          },
          {
            "text": "to confirm the address.",
            "meaning": "để xác nhận lại địa chỉ."
          }
        ]
      }
    ],
    "anti_translation_tip": "Tránh dịch 'đặt bàn' thành 'order a table' hay 'chắc chắn rằng' thành 'be certain that'. MAKE đi với danh từ kết quả (reservation, call, sense) giúp câu nói gọn và chuẩn bản địa hơn hẳn."
  },
  {
    "id": "frame_over_time",
    "pattern_name": "Nói về sự thay đổi theo thời gian (OVER)",
    "structure_display": "[Opener] + [Core Over Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Điều đã thay đổi",
        "role": "opener",
        "options": [
          {
            "text": "My English has improved",
            "meaning": "Tiếng Anh của mình đã tiến bộ"
          },
          {
            "text": "Our small shop has grown",
            "meaning": "Cửa hàng nhỏ của bọn mình đã lớn lên"
          },
          {
            "text": "The city has really changed",
            "meaning": "Thành phố đã thay đổi thật nhiều"
          },
          {
            "text": "Her confidence has grown",
            "meaning": "Sự tự tin của cô ấy đã lớn dần"
          }
        ]
      },
      {
        "slot_name": "Khoảng thời gian",
        "role": "core",
        "options": [
          {
            "text": "over the years",
            "meaning": "qua nhiều năm"
          },
          {
            "text": "over time",
            "meaning": "theo thời gian"
          },
          {
            "text": "over the past decade",
            "meaning": "trong suốt mười năm qua"
          },
          {
            "text": "over the last few months",
            "meaning": "trong vài tháng qua"
          }
        ]
      },
      {
        "slot_name": "Cảm nhận thêm",
        "role": "variable",
        "options": [
          {
            "text": "without anyone noticing",
            "meaning": "mà không ai nhận ra"
          },
          {
            "text": "and I'm glad about it",
            "meaning": "và mình thấy vui về điều đó"
          },
          {
            "text": "and that's completely normal",
            "meaning": "và điều đó hoàn toàn bình thường"
          },
          {
            "text": "in ways I didn't expect",
            "meaning": "theo những cách mình không ngờ tới"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay dịch 'qua nhiều năm' thành 'in many years' hoặc 'during many years', nghe rất cứng. Người bản địa hình dung thời gian là một đoạn đường và over vẽ một vòm cung phủ lên cả đoạn đó, nên họ nói 'over the years'."
  },
  {
    "id": "frame_for_thanks",
    "pattern_name": "Cảm ơn ai về điều gì (FOR)",
    "structure_display": "[Opener] + [Core For Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "Hey,",
            "meaning": "Này,"
          },
          {
            "text": "Honestly,",
            "meaning": "Nói thật nhé,"
          },
          {
            "text": "By the way,",
            "meaning": "Nhân tiện,"
          },
          {
            "text": "Wow,",
            "meaning": "Ôi,"
          }
        ]
      },
      {
        "slot_name": "Cụm cảm ơn",
        "role": "core",
        "options": [
          {
            "text": "thank you for",
            "meaning": "cảm ơn bạn vì"
          },
          {
            "text": "thanks again for",
            "meaning": "lại cảm ơn bạn vì"
          },
          {
            "text": "thanks so much for",
            "meaning": "cảm ơn bạn rất nhiều vì"
          },
          {
            "text": "a big thank you for",
            "meaning": "một lời cảm ơn thật lớn vì"
          }
        ]
      },
      {
        "slot_name": "Điều muốn cảm ơn",
        "role": "variable",
        "options": [
          {
            "text": "helping me today",
            "meaning": "đã giúp mình hôm nay"
          },
          {
            "text": "the lovely gift",
            "meaning": "món quà đáng yêu"
          },
          {
            "text": "being so patient",
            "meaning": "đã kiên nhẫn như vậy"
          },
          {
            "text": "your honest advice",
            "meaning": "lời khuyên chân thành của bạn"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'Thank you about your help' hoặc 'Thank you because you help me', vì tiếng Việt dùng 'về' hoặc 'vì'. Người bản địa coi lời cảm ơn là món quà gửi tới điều đối phương đã làm, và for là mũi tên chỉ tới điều đó: 'Thank you for your help'."
  },
  {
    "id": "frame_make_plan",
    "pattern_name": "Ra quyết định và lên kế hoạch (MAKE)",
    "structure_display": "[Opener] + [Core Make Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "It's time to",
            "meaning": "Đã đến lúc phải"
          },
          {
            "text": "I really need to",
            "meaning": "Mình thật sự cần"
          },
          {
            "text": "We'd better",
            "meaning": "Tụi mình nên"
          },
          {
            "text": "You should",
            "meaning": "Bạn nên"
          }
        ]
      },
      {
        "slot_name": "Cụm với make",
        "role": "core",
        "options": [
          {
            "text": "make a decision",
            "meaning": "đưa ra quyết định"
          },
          {
            "text": "make a plan",
            "meaning": "lập kế hoạch"
          },
          {
            "text": "make a list",
            "meaning": "lập danh sách"
          },
          {
            "text": "make a choice",
            "meaning": "đưa ra lựa chọn"
          }
        ]
      },
      {
        "slot_name": "Mốc thời gian",
        "role": "variable",
        "options": [
          {
            "text": "before it's too late",
            "meaning": "trước khi quá muộn"
          },
          {
            "text": "by tomorrow",
            "meaning": "trước ngày mai"
          },
          {
            "text": "this weekend",
            "meaning": "vào cuối tuần này"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'do a decision' hoặc 'do a plan' vì dịch chữ 'làm'. Nghe cứng vì do dùng cho việc phải thực hiện (do homework). Quyết định và kế hoạch là thứ bạn nặn ra từ ý nghĩ rời rạc, nên người bản địa dùng make."
  },
  {
    "id": "frame_give_help",
    "pattern_name": "Nhờ và đề nghị giúp đỡ (GIVE)",
    "structure_display": "[Opener] + [Core Give Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "Could you",
            "meaning": "Bạn có thể"
          },
          {
            "text": "Can you",
            "meaning": "Bạn có thể"
          },
          {
            "text": "Would you mind",
            "meaning": "Bạn có phiền không nếu"
          },
          {
            "text": "Please",
            "meaning": "Làm ơn"
          }
        ]
      },
      {
        "slot_name": "Cụm với give",
        "role": "core",
        "options": [
          {
            "text": "give me a hand",
            "meaning": "giúp mình một tay"
          },
          {
            "text": "give me some advice",
            "meaning": "cho mình lời khuyên"
          },
          {
            "text": "give me a ride",
            "meaning": "cho mình đi nhờ xe"
          },
          {
            "text": "give me a minute",
            "meaning": "cho mình một phút"
          }
        ]
      },
      {
        "slot_name": "Lý do",
        "role": "variable",
        "options": [
          {
            "text": "today?",
            "meaning": "hôm nay được không?"
          },
          {
            "text": "right now?",
            "meaning": "ngay bây giờ được không?"
          },
          {
            "text": "later this evening?",
            "meaning": "tối nay được không?"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'help me a hand' hoặc 'let me a ride' vì dịch từ 'giúp' hoặc 'cho'. Người bản địa nghĩ vật hoặc sự giúp đỡ là thứ đưa từ mình sang người khác, nên dùng give: give me a hand."
  },
  {
    "id": "frame_run_daily",
    "pattern_name": "Kể về thói quen và đời sống hằng ngày (RUN)",
    "structure_display": "[Opener] + [Core Run Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Thời điểm",
        "role": "opener",
        "options": [
          {
            "text": "Every morning,",
            "meaning": "Mỗi sáng,"
          },
          {
            "text": "On weekends,",
            "meaning": "Vào cuối tuần,"
          },
          {
            "text": "After work,",
            "meaning": "Sau giờ làm,"
          },
          {
            "text": "Lately,",
            "meaning": "Dạo này,"
          }
        ]
      },
      {
        "slot_name": "Cụm với run",
        "role": "core",
        "options": [
          {
            "text": "I run",
            "meaning": "mình chạy bộ"
          },
          {
            "text": "my dad runs",
            "meaning": "bố mình chạy bộ"
          },
          {
            "text": "we usually run",
            "meaning": "bọn mình thường chạy bộ"
          }
        ]
      },
      {
        "slot_name": "Địa điểm",
        "role": "variable",
        "options": [
          {
            "text": "in the park",
            "meaning": "trong công viên"
          },
          {
            "text": "along the river",
            "meaning": "dọc bờ sông"
          },
          {
            "text": "near our house",
            "meaning": "gần nhà bọn mình"
          },
          {
            "text": "around the lake",
            "meaning": "quanh hồ"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'I do running' hoặc 'I go run' vì dịch 'đi chạy bộ'. Người bản địa coi chạy là chuyển động của đôi chân nên dùng thẳng động từ run: 'I run in the park'."
  },
  {
    "id": "frame_break_change",
    "pattern_name": "Nói về sự ngắt quãng và thay đổi (BREAK)",
    "structure_display": "[Opener] + [Core Break Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "I really need to",
            "meaning": "Mình thật sự cần"
          },
          {
            "text": "It's time to",
            "meaning": "Đã đến lúc"
          },
          {
            "text": "We should try to",
            "meaning": "Tụi mình nên thử"
          },
          {
            "text": "You'd better",
            "meaning": "Bạn nên"
          }
        ]
      },
      {
        "slot_name": "Cụm với break",
        "role": "core",
        "options": [
          {
            "text": "break the habit",
            "meaning": "bỏ thói quen"
          },
          {
            "text": "break the routine",
            "meaning": "phá vỡ thói quen hằng ngày"
          },
          {
            "text": "break the silence",
            "meaning": "phá vỡ sự im lặng"
          }
        ]
      },
      {
        "slot_name": "Bổ sung",
        "role": "variable",
        "options": [
          {
            "text": "soon",
            "meaning": "sớm"
          },
          {
            "text": "this week",
            "meaning": "trong tuần này"
          },
          {
            "text": "for good",
            "meaning": "mãi mãi"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'remove the habit' hoặc 'destroy the routine' vì dịch 'bỏ' hoặc 'phá'. Nghe cứng. Người bản địa thấy thói quen như một chuỗi liền, bẻ gãy chuỗi đó là break."
  },
  {
    "id": "frame_up_morning",
    "pattern_name": "Kể về buổi sáng của bạn (UP)",
    "structure_display": "[Opener] + [Core Up Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Thời điểm",
        "role": "opener",
        "options": [
          {
            "text": "Every day,",
            "meaning": "Mỗi ngày,"
          },
          {
            "text": "Usually,",
            "meaning": "Thường thì,"
          },
          {
            "text": "On weekdays,",
            "meaning": "Vào các ngày trong tuần,"
          },
          {
            "text": "These days,",
            "meaning": "Dạo này,"
          }
        ]
      },
      {
        "slot_name": "Cụm với up",
        "role": "core",
        "options": [
          {
            "text": "I wake up",
            "meaning": "mình thức dậy"
          },
          {
            "text": "I get up",
            "meaning": "mình ra khỏi giường"
          },
          {
            "text": "I'm up",
            "meaning": "mình đã dậy"
          }
        ]
      },
      {
        "slot_name": "Giờ giấc",
        "role": "variable",
        "options": [
          {
            "text": "at six",
            "meaning": "lúc sáu giờ"
          },
          {
            "text": "before sunrise",
            "meaning": "trước khi mặt trời mọc"
          },
          {
            "text": "around seven",
            "meaning": "khoảng bảy giờ"
          },
          {
            "text": "when the alarm rings",
            "meaning": "khi chuông báo thức reo"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'I wake at six' hoặc 'I am awake at six' vì dịch 'thức dậy'. Người bản địa thấy ý thức trồi từ dưới lên mặt tỉnh táo, nên dùng wake up."
  },
  {
    "id": "frame_off_switch",
    "pattern_name": "Nhờ ai tắt thiết bị (OFF)",
    "structure_display": "[Opener] + [Core Off Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "Hold on, let me",
            "meaning": "Khoan đã, để mình"
          },
          {
            "text": "Wait, I'll",
            "meaning": "Chờ chút, mình sẽ"
          },
          {
            "text": "Please",
            "meaning": "Làm ơn"
          },
          {
            "text": "Sorry, I need to",
            "meaning": "Xin lỗi, mình cần"
          }
        ]
      },
      {
        "slot_name": "Cụm với off",
        "role": "core",
        "options": [
          {
            "text": "turn off",
            "meaning": "tắt"
          },
          {
            "text": "switch off",
            "meaning": "tắt (gạt công tắc)"
          },
          {
            "text": "shut off",
            "meaning": "ngắt hẳn"
          }
        ]
      },
      {
        "slot_name": "Thiết bị",
        "role": "variable",
        "options": [
          {
            "text": "the lights",
            "meaning": "đèn"
          },
          {
            "text": "the TV",
            "meaning": "ti vi"
          },
          {
            "text": "my phone",
            "meaning": "điện thoại của mình"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'close the light' hoặc 'close the TV' vì tiếng Việt dùng 'tắt'. Người bản địa thấy công tắc ngắt dòng điện rời khỏi thiết bị, nên dùng off: turn off the light."
  },
  {
    "id": "frame_go_invite",
    "pattern_name": "Rủ ai đi chơi (GO)",
    "structure_display": "[Opener] + [Core Go Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời rủ",
        "role": "opener",
        "options": [
          {
            "text": "Do you want to",
            "meaning": "Bạn có muốn"
          },
          {
            "text": "Shall we",
            "meaning": "Mình cùng"
          },
          {
            "text": "Why don't we",
            "meaning": "Sao mình không"
          },
          {
            "text": "I'd love to",
            "meaning": "Mình rất muốn"
          }
        ]
      },
      {
        "slot_name": "Cụm với go",
        "role": "core",
        "options": [
          {
            "text": "go out",
            "meaning": "đi chơi"
          },
          {
            "text": "go shopping",
            "meaning": "đi mua sắm"
          },
          {
            "text": "go swimming",
            "meaning": "đi bơi"
          },
          {
            "text": "go hiking",
            "meaning": "đi leo núi"
          }
        ]
      },
      {
        "slot_name": "Thời gian",
        "role": "variable",
        "options": [
          {
            "text": "tonight",
            "meaning": "tối nay"
          },
          {
            "text": "this weekend",
            "meaning": "cuối tuần này"
          },
          {
            "text": "after lunch",
            "meaning": "sau bữa trưa"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'go play' hoặc 'go to shopping' vì dịch 'đi chơi' hoặc 'đi mua sắm'. Người bản địa thấy việc đó là chuyển động rời nhà để làm gì đó, nên nói thẳng 'go out' hoặc 'go shopping'."
  },
  {
    "id": "frame_out_discover",
    "pattern_name": "Nói về điều bạn khám phá ra (OUT)",
    "structure_display": "[Opener] + [Core Out Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "I just",
            "meaning": "Mình vừa"
          },
          {
            "text": "Guess what, I",
            "meaning": "Đoán xem, mình"
          },
          {
            "text": "Yesterday I",
            "meaning": "Hôm qua mình"
          },
          {
            "text": "Finally, I",
            "meaning": "Cuối cùng, mình"
          }
        ]
      },
      {
        "slot_name": "Cụm với out",
        "role": "core",
        "options": [
          {
            "text": "found out",
            "meaning": "đã phát hiện ra"
          },
          {
            "text": "figured out",
            "meaning": "đã tìm ra cách hiểu"
          },
          {
            "text": "worked out",
            "meaning": "đã giải quyết được"
          }
        ]
      },
      {
        "slot_name": "Điều tìm ra",
        "role": "variable",
        "options": [
          {
            "text": "the truth",
            "meaning": "sự thật"
          },
          {
            "text": "the answer",
            "meaning": "đáp án"
          },
          {
            "text": "the problem",
            "meaning": "vấn đề"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'I found the truth' vì dịch 'tìm ra'. Câu đó nghe như bạn nhặt được thứ gì, thiếu nghĩa phát hiện điều đang bị che. Người bản địa thêm out để thể hiện điều đó lộ ra ngoài: found out."
  },
  {
    "id": "frame_come_invite",
    "pattern_name": "Mời ai ghé đến (COME)",
    "structure_display": "[Opener] + [Core Come Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mời",
        "role": "opener",
        "options": [
          {
            "text": "Why don't you",
            "meaning": "Sao bạn không"
          },
          {
            "text": "Feel free to",
            "meaning": "Cứ thoải mái"
          },
          {
            "text": "You're welcome to",
            "meaning": "Bạn luôn được chào đón để"
          },
          {
            "text": "Please",
            "meaning": "Làm ơn"
          }
        ]
      },
      {
        "slot_name": "Cụm với come",
        "role": "core",
        "options": [
          {
            "text": "come over",
            "meaning": "ghé qua nhà mình"
          },
          {
            "text": "come by",
            "meaning": "ghé qua một chút"
          },
          {
            "text": "come along",
            "meaning": "đi cùng"
          }
        ]
      },
      {
        "slot_name": "Thời gian",
        "role": "variable",
        "options": [
          {
            "text": "tonight",
            "meaning": "tối nay"
          },
          {
            "text": "this weekend",
            "meaning": "cuối tuần này"
          },
          {
            "text": "anytime",
            "meaning": "bất cứ lúc nào"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'Go to my house' khi mời, vì dịch 'đến nhà tôi'. Người bản địa thấy người nghe di chuyển về phía người nói, nên dùng come: come over."
  },
  {
    "id": "frame_put_place",
    "pattern_name": "Nhờ ai đặt đồ vào chỗ (PUT)",
    "structure_display": "[Opener] + [Core Put Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời nhờ",
        "role": "opener",
        "options": [
          {
            "text": "Could you",
            "meaning": "Bạn có thể"
          },
          {
            "text": "Can you",
            "meaning": "Bạn có thể"
          },
          {
            "text": "Please",
            "meaning": "Làm ơn"
          },
          {
            "text": "Why don't you",
            "meaning": "Sao bạn không"
          }
        ]
      },
      {
        "slot_name": "Cụm với put",
        "role": "core",
        "options": [
          {
            "text": "put it",
            "meaning": "đặt nó"
          },
          {
            "text": "put the keys",
            "meaning": "đặt chìa khóa"
          },
          {
            "text": "put your bag",
            "meaning": "đặt túi của bạn"
          }
        ]
      },
      {
        "slot_name": "Vị trí",
        "role": "variable",
        "options": [
          {
            "text": "on the table",
            "meaning": "lên bàn"
          },
          {
            "text": "in the drawer",
            "meaning": "vào ngăn kéo"
          },
          {
            "text": "next to the door",
            "meaning": "cạnh cửa"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'let the bag on the table' hoặc 'leave the bag on the table' vì dịch 'để cái túi lên bàn'. Người bản địa thấy bàn tay chủ động đặt vật xuống vị trí đó, nên dùng put."
  },
  {
    "id": "frame_down_relax",
    "pattern_name": "Nhắc ai bình tĩnh, thư giãn (DOWN)",
    "structure_display": "[Opener] + [Core Down Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "Hey,",
            "meaning": "Này,"
          },
          {
            "text": "Please",
            "meaning": "Làm ơn"
          },
          {
            "text": "Come on,",
            "meaning": "Thôi nào,"
          },
          {
            "text": "Okay,",
            "meaning": "Được rồi,"
          }
        ]
      },
      {
        "slot_name": "Cụm với down",
        "role": "core",
        "options": [
          {
            "text": "sit down",
            "meaning": "ngồi xuống"
          },
          {
            "text": "slow down",
            "meaning": "chậm lại"
          },
          {
            "text": "calm down",
            "meaning": "bình tĩnh lại"
          }
        ]
      },
      {
        "slot_name": "Việc tiếp theo",
        "role": "variable",
        "options": [
          {
            "text": "and relax",
            "meaning": "và thư giãn"
          },
          {
            "text": "and take a breath",
            "meaning": "và hít thở sâu"
          },
          {
            "text": "and have some tea",
            "meaning": "và uống chút trà"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'Be calm!' hoặc 'Don't angry!' vì dịch 'bình tĩnh đi'. Nghe cứng. Người bản địa thấy cảm xúc như mặt nước đang sóng cần hạ xuống, nên dùng calm down."
  },
  {
    "id": "frame_back_reply",
    "pattern_name": "Hẹn gọi lại, trả lời sau (BACK)",
    "structure_display": "[Opener] + [Core Back Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "Sorry, I'll",
            "meaning": "Xin lỗi, mình sẽ"
          },
          {
            "text": "Don't worry, I'll",
            "meaning": "Đừng lo, mình sẽ"
          },
          {
            "text": "Let me",
            "meaning": "Để mình"
          },
          {
            "text": "I promise I'll",
            "meaning": "Mình hứa sẽ"
          }
        ]
      },
      {
        "slot_name": "Cụm với back",
        "role": "core",
        "options": [
          {
            "text": "call you back",
            "meaning": "gọi lại cho bạn"
          },
          {
            "text": "get back to you",
            "meaning": "trả lời bạn"
          },
          {
            "text": "text you back",
            "meaning": "nhắn lại cho bạn"
          }
        ]
      },
      {
        "slot_name": "Thời gian",
        "role": "variable",
        "options": [
          {
            "text": "later today",
            "meaning": "cuối ngày hôm nay"
          },
          {
            "text": "in a minute",
            "meaning": "trong một phút nữa"
          },
          {
            "text": "tomorrow morning",
            "meaning": "sáng mai"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'I will call you again' hoặc 'I reply you later'. Câu đó thiếu hướng đáp lại. Người bản địa thấy cuộc gọi quay ngược về người gọi, nên dùng back: call you back."
  },
  {
    "id": "frame_turn_result",
    "pattern_name": "Nói kết quả hóa ra thế nào (TURN)",
    "structure_display": "[Opener] + [Core Turn Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "Surprisingly,",
            "meaning": "Thật bất ngờ,"
          },
          {
            "text": "In the end,",
            "meaning": "Cuối cùng,"
          },
          {
            "text": "Luckily,",
            "meaning": "May mắn là,"
          },
          {
            "text": "Sadly,",
            "meaning": "Buồn thay,"
          }
        ]
      },
      {
        "slot_name": "Cụm với turn",
        "role": "core",
        "options": [
          {
            "text": "it turned out",
            "meaning": "hóa ra mọi chuyện"
          },
          {
            "text": "things turned out",
            "meaning": "mọi việc hóa ra"
          },
          {
            "text": "everything turned out",
            "meaning": "mọi thứ hóa ra"
          }
        ]
      },
      {
        "slot_name": "Kết quả",
        "role": "variable",
        "options": [
          {
            "text": "to be fine",
            "meaning": "ổn cả"
          },
          {
            "text": "better than expected",
            "meaning": "tốt hơn mong đợi"
          },
          {
            "text": "completely different",
            "meaning": "hoàn toàn khác"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'Finally the result is fine' vì dịch 'hóa ra'. Câu đó nghe như báo cáo khô. Người bản địa thấy con đường rẽ một khúc rồi kết quả lộ ra, nên dùng turn out."
  },
  {
    "id": "frame_look_help",
    "pattern_name": "Nhờ ai để mắt giúp (LOOK)",
    "structure_display": "[Opener] + [Core Look Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời nhờ",
        "role": "opener",
        "options": [
          {
            "text": "Could you",
            "meaning": "Bạn có thể"
          },
          {
            "text": "Can you",
            "meaning": "Bạn có thể"
          },
          {
            "text": "Please",
            "meaning": "Làm ơn"
          },
          {
            "text": "I'll",
            "meaning": "Mình sẽ"
          }
        ]
      },
      {
        "slot_name": "Cụm với look",
        "role": "core",
        "options": [
          {
            "text": "look after",
            "meaning": "trông nom"
          },
          {
            "text": "look for",
            "meaning": "tìm"
          },
          {
            "text": "look at",
            "meaning": "xem"
          }
        ]
      },
      {
        "slot_name": "Đối tượng",
        "role": "variable",
        "options": [
          {
            "text": "my bag",
            "meaning": "túi của mình"
          },
          {
            "text": "the kids",
            "meaning": "bọn trẻ"
          },
          {
            "text": "this report",
            "meaning": "bản báo cáo này"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'take care the kids' hoặc 'see the kids' vì dịch 'trông trẻ'. Người bản địa thấy ánh mắt dõi theo phía sau để chắc an toàn, nên dùng look after."
  },
  {
    "id": "frame_set_plan",
    "pattern_name": "Đặt mục tiêu, báo thức, nhắc việc (SET)",
    "structure_display": "[Opener] + [Core Set Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "This year, I want to",
            "meaning": "Năm nay, mình muốn"
          },
          {
            "text": "Tonight, I need to",
            "meaning": "Tối nay, mình cần"
          },
          {
            "text": "Before bed, I'll",
            "meaning": "Trước khi ngủ, mình sẽ"
          },
          {
            "text": "First, let's",
            "meaning": "Trước hết, hãy"
          }
        ]
      },
      {
        "slot_name": "Cụm với set",
        "role": "core",
        "options": [
          {
            "text": "set a goal",
            "meaning": "đặt mục tiêu"
          },
          {
            "text": "set an alarm",
            "meaning": "đặt báo thức"
          },
          {
            "text": "set a reminder",
            "meaning": "đặt nhắc việc"
          }
        ]
      },
      {
        "slot_name": "Thời điểm",
        "role": "variable",
        "options": [
          {
            "text": "for tomorrow",
            "meaning": "cho ngày mai"
          },
          {
            "text": "this week",
            "meaning": "trong tuần này"
          },
          {
            "text": "right now",
            "meaning": "ngay bây giờ"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'put alarm' hoặc 'make a goal' vì dịch 'đặt báo thức' hay 'đặt mục tiêu'. Người bản địa thấy mục tiêu hoặc kim đồng hồ được chốt cố định ở một mức, nên dùng set."
  },
  {
    "id": "frame_with_company",
    "pattern_name": "Nói về người đi cùng bạn (WITH)",
    "structure_display": "[Opener] + [Core With Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Tần suất",
        "role": "opener",
        "options": [
          {
            "text": "I usually",
            "meaning": "Mình thường"
          },
          {
            "text": "We often",
            "meaning": "Tụi mình hay"
          },
          {
            "text": "They sometimes",
            "meaning": "Họ thỉnh thoảng"
          },
          {
            "text": "You always",
            "meaning": "Bạn luôn"
          }
        ]
      },
      {
        "slot_name": "Cụm với with",
        "role": "core",
        "options": [
          {
            "text": "have lunch with",
            "meaning": "ăn trưa cùng"
          },
          {
            "text": "go shopping with",
            "meaning": "đi mua sắm cùng"
          },
          {
            "text": "study with",
            "meaning": "học cùng"
          }
        ]
      },
      {
        "slot_name": "Người đi cùng",
        "role": "variable",
        "options": [
          {
            "text": "my friends",
            "meaning": "bạn bè mình"
          },
          {
            "text": "my sister",
            "meaning": "chị mình"
          },
          {
            "text": "my coworkers",
            "meaning": "đồng nghiệp mình"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'I have lunch together my friends' vì dịch 'cùng với'. Người bản địa thấy hai người đứng sát cạnh nhau, nên chỉ cần with: have lunch with my friends."
  },
  {
    "id": "frame_from_origin",
    "pattern_name": "Nói bạn đến từ đâu (FROM)",
    "structure_display": "[Opener] + [Core From Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời chào",
        "role": "opener",
        "options": [
          {
            "text": "Hi!",
            "meaning": "Chào!"
          },
          {
            "text": "Hello!",
            "meaning": "Xin chào!"
          },
          {
            "text": "Hey there!",
            "meaning": "Này bạn!"
          },
          {
            "text": "Good morning!",
            "meaning": "Chào buổi sáng!"
          }
        ]
      },
      {
        "slot_name": "Cụm với from",
        "role": "core",
        "options": [
          {
            "text": "I'm from",
            "meaning": "mình đến từ"
          },
          {
            "text": "We're from",
            "meaning": "tụi mình đến từ"
          },
          {
            "text": "I come from",
            "meaning": "mình xuất thân từ"
          }
        ]
      },
      {
        "slot_name": "Nơi chốn",
        "role": "variable",
        "options": [
          {
            "text": "Vietnam",
            "meaning": "Việt Nam"
          },
          {
            "text": "Ho Chi Minh City",
            "meaning": "Thành phố Hồ Chí Minh"
          },
          {
            "text": "a small town",
            "meaning": "một thị trấn nhỏ"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'I am come from' hoặc 'I am at Vietnam'. Người bản địa thấy quê hương là điểm xuất phát, nên dùng from: I'm from Vietnam."
  },
  {
    "id": "frame_have_meal",
    "pattern_name": "Nói về bữa ăn, đồ uống (HAVE)",
    "structure_display": "[Opener] + [Core Have Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "I usually",
            "meaning": "Mình thường"
          },
          {
            "text": "We often",
            "meaning": "Tụi mình hay"
          },
          {
            "text": "Let's",
            "meaning": "Hãy cùng"
          },
          {
            "text": "Do you want to",
            "meaning": "Bạn có muốn"
          }
        ]
      },
      {
        "slot_name": "Cụm với have",
        "role": "core",
        "options": [
          {
            "text": "have lunch",
            "meaning": "ăn trưa"
          },
          {
            "text": "have coffee",
            "meaning": "uống cà phê"
          },
          {
            "text": "have dinner",
            "meaning": "ăn tối"
          }
        ]
      },
      {
        "slot_name": "Địa điểm",
        "role": "variable",
        "options": [
          {
            "text": "at home",
            "meaning": "ở nhà"
          },
          {
            "text": "with friends",
            "meaning": "cùng bạn bè"
          },
          {
            "text": "at the café",
            "meaning": "ở quán cà phê"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'eat coffee' hoặc 'drink breakfast' vì tiếng Việt chia 'ăn' và 'uống'. Người bản địa thấy bữa ăn hay đồ uống là thứ bạn đón nhận, nên dùng have cho cả hai."
  },
  {
    "id": "frame_into_enter",
    "pattern_name": "Kể ai bước vào đâu (INTO)",
    "structure_display": "[Opener] + [Core Into Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Ai và cách thức",
        "role": "opener",
        "options": [
          {
            "text": "Suddenly, he",
            "meaning": "Bất ngờ, anh ấy"
          },
          {
            "text": "Quietly, she",
            "meaning": "Lặng lẽ, cô ấy"
          },
          {
            "text": "Quickly, I",
            "meaning": "Nhanh chóng, mình"
          },
          {
            "text": "Then they",
            "meaning": "Rồi họ"
          }
        ]
      },
      {
        "slot_name": "Cụm với into",
        "role": "core",
        "options": [
          {
            "text": "walked into",
            "meaning": "bước vào"
          },
          {
            "text": "rushed into",
            "meaning": "lao vào"
          },
          {
            "text": "stepped into",
            "meaning": "bước chân vào"
          }
        ]
      },
      {
        "slot_name": "Nơi chốn",
        "role": "variable",
        "options": [
          {
            "text": "the room",
            "meaning": "căn phòng"
          },
          {
            "text": "the kitchen",
            "meaning": "nhà bếp"
          },
          {
            "text": "the shop",
            "meaning": "cửa hàng"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'walked in the room' vì dịch 'đi vào phòng'. Câu đó nghe như bạn đi lại bên trong phòng. Người bản địa thấy vật vượt qua ranh giới từ ngoài vào trong, nên dùng into."
  },
  {
    "id": "frame_about_topic",
    "pattern_name": "Nói về điều bạn hay nghĩ đến (ABOUT)",
    "structure_display": "[Opener] + [Core About Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Ai và tần suất",
        "role": "opener",
        "options": [
          {
            "text": "I often",
            "meaning": "Mình thường"
          },
          {
            "text": "We always",
            "meaning": "Tụi mình luôn"
          },
          {
            "text": "They never",
            "meaning": "Họ không bao giờ"
          },
          {
            "text": "She sometimes",
            "meaning": "Cô ấy thỉnh thoảng"
          }
        ]
      },
      {
        "slot_name": "Cụm với about",
        "role": "core",
        "options": [
          {
            "text": "talk about",
            "meaning": "nói về"
          },
          {
            "text": "think about",
            "meaning": "nghĩ về"
          },
          {
            "text": "worry about",
            "meaning": "lo lắng về"
          }
        ]
      },
      {
        "slot_name": "Chủ đề",
        "role": "variable",
        "options": [
          {
            "text": "our plans",
            "meaning": "kế hoạch của tụi mình"
          },
          {
            "text": "the exam",
            "meaning": "kỳ thi"
          },
          {
            "text": "my family",
            "meaning": "gia đình mình"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'worry for the exam' hoặc 'think of the exam' vì dịch 'lo cho' hoặc 'nghĩ tới'. Nghe sai hướng. Người bản địa thấy nỗi lo xoay quanh một điểm trung tâm, nên dùng about."
  },
  {
    "id": "frame_through_hard_time",
    "pattern_name": "Kể về lúc vượt qua khó khăn (THROUGH)",
    "structure_display": "[Opener] + [Core Through Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Ai và hoàn cảnh",
        "role": "opener",
        "options": [
          {
            "text": "It was hard, but I",
            "meaning": "Khó thật, nhưng mình"
          },
          {
            "text": "We worked together and",
            "meaning": "Tụi mình cùng cố gắng và"
          },
          {
            "text": "She stayed strong and",
            "meaning": "Cô ấy giữ vững tinh thần và"
          },
          {
            "text": "They never gave up and",
            "meaning": "Họ không bỏ cuộc và"
          }
        ]
      },
      {
        "slot_name": "Cụm với through",
        "role": "core",
        "options": [
          {
            "text": "got through",
            "meaning": "vượt qua"
          },
          {
            "text": "went through",
            "meaning": "trải qua"
          },
          {
            "text": "made it through",
            "meaning": "vượt qua được"
          }
        ]
      },
      {
        "slot_name": "Giai đoạn",
        "role": "variable",
        "options": [
          {
            "text": "the exam",
            "meaning": "kỳ thi"
          },
          {
            "text": "a tough time",
            "meaning": "một giai đoạn khó khăn"
          },
          {
            "text": "the winter",
            "meaning": "mùa đông"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'pass the difficult time' vì dịch 'vượt qua'. Pass chỉ là đi ngang qua một điểm, chưa trọn vẹn. Người bản địa thấy mình đi xuyên hết đường hầm khó, nên dùng through."
  },
  {
    "id": "frame_away_declutter",
    "pattern_name": "Dọn dẹp và cho đi đồ cũ (AWAY)",
    "structure_display": "[Opener] + [Core Away Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "Please",
            "meaning": "Làm ơn"
          },
          {
            "text": "You should",
            "meaning": "Bạn nên"
          },
          {
            "text": "Remember to",
            "meaning": "Nhớ"
          },
          {
            "text": "I'd like to",
            "meaning": "Mình muốn"
          }
        ]
      },
      {
        "slot_name": "Cụm với away",
        "role": "core",
        "options": [
          {
            "text": "throw away",
            "meaning": "vứt đi"
          },
          {
            "text": "give away",
            "meaning": "cho đi"
          },
          {
            "text": "take away",
            "meaning": "mang đi"
          }
        ]
      },
      {
        "slot_name": "Đồ vật",
        "role": "variable",
        "options": [
          {
            "text": "the old boxes",
            "meaning": "những cái hộp cũ"
          },
          {
            "text": "your old clothes",
            "meaning": "quần áo cũ của bạn"
          },
          {
            "text": "these bottles",
            "meaning": "những cái chai này"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'throw the old boxes' hoặc 'drop the boxes' vì dịch 'vứt'. Câu đó thiếu hướng rời xa. Người bản địa thấy vật rời khỏi tầm tay mình, nên dùng away."
  },
  {
    "id": "frame_around_time",
    "pattern_name": "Hẹn giờ gần đúng (AROUND)",
    "structure_display": "[Opener] + [Core Around Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Việc cần hẹn",
        "role": "opener",
        "options": [
          {
            "text": "Let's meet",
            "meaning": "Mình gặp nhau"
          },
          {
            "text": "I'll be home",
            "meaning": "Mình sẽ về nhà"
          },
          {
            "text": "We usually eat dinner",
            "meaning": "Tụi mình thường ăn tối"
          },
          {
            "text": "The shop opens",
            "meaning": "Cửa hàng mở cửa"
          }
        ]
      },
      {
        "slot_name": "Mốc giờ",
        "role": "core",
        "options": [
          {
            "text": "around six",
            "meaning": "khoảng sáu giờ"
          },
          {
            "text": "around noon",
            "meaning": "khoảng buổi trưa"
          },
          {
            "text": "around eight",
            "meaning": "khoảng tám giờ"
          }
        ]
      },
      {
        "slot_name": "Thời điểm thêm",
        "role": "variable",
        "options": [
          {
            "text": "tomorrow",
            "meaning": "ngày mai"
          },
          {
            "text": "on Fridays",
            "meaning": "vào các thứ Sáu"
          },
          {
            "text": "this weekend",
            "meaning": "cuối tuần này"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'approximately six o'clock' hoặc 'in about six' vì dịch 'khoảng sáu giờ'. Nghe như văn bản. Người bản địa thấy giờ giấc xoay quanh một mốc, nên nói 'around six'."
  },
  {
    "id": "frame_across_direction",
    "pattern_name": "Chỉ vị trí bên kia đường (ACROSS)",
    "structure_display": "[Opener] + [Core Across Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Địa điểm",
        "role": "opener",
        "options": [
          {
            "text": "The bank is",
            "meaning": "Ngân hàng nằm"
          },
          {
            "text": "Our school is",
            "meaning": "Trường tụi mình nằm"
          },
          {
            "text": "The café is",
            "meaning": "Quán cà phê nằm"
          },
          {
            "text": "My house is",
            "meaning": "Nhà mình nằm"
          }
        ]
      },
      {
        "slot_name": "Vị trí",
        "role": "core",
        "options": [
          {
            "text": "across the street",
            "meaning": "bên kia đường"
          },
          {
            "text": "across from the park",
            "meaning": "đối diện công viên"
          },
          {
            "text": "across from the station",
            "meaning": "đối diện nhà ga"
          }
        ]
      },
      {
        "slot_name": "Bổ sung",
        "role": "variable",
        "options": [
          {
            "text": "and you can't miss it",
            "meaning": "và bạn không thể bỏ lỡ"
          },
          {
            "text": "and it's easy to find",
            "meaning": "và rất dễ tìm"
          },
          {
            "text": "and it's really close",
            "meaning": "và rất gần"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'in front of the park' hoặc 'opposite to the park' vì dịch 'đối diện'. In front of nghĩa là ngay trước mặt, không có khoảng cách ở giữa. Người bản địa thấy khoảng cách bên kia đường, nên dùng across from."
  },
  {
    "id": "frame_by_transport",
    "pattern_name": "Nói về cách di chuyển (BY)",
    "structure_display": "[Opener] + [Core By Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Ai và nơi đến",
        "role": "opener",
        "options": [
          {
            "text": "I go to work",
            "meaning": "Mình đi làm"
          },
          {
            "text": "We travel to school",
            "meaning": "Tụi mình đi học"
          },
          {
            "text": "They visit the city",
            "meaning": "Họ tới thăm thành phố"
          },
          {
            "text": "She goes home",
            "meaning": "Cô ấy về nhà"
          }
        ]
      },
      {
        "slot_name": "Phương tiện",
        "role": "core",
        "options": [
          {
            "text": "by bus",
            "meaning": "bằng xe buýt"
          },
          {
            "text": "by bike",
            "meaning": "bằng xe đạp"
          },
          {
            "text": "by train",
            "meaning": "bằng tàu hỏa"
          }
        ]
      },
      {
        "slot_name": "Tần suất",
        "role": "variable",
        "options": [
          {
            "text": "every day",
            "meaning": "mỗi ngày"
          },
          {
            "text": "on weekdays",
            "meaning": "vào các ngày trong tuần"
          },
          {
            "text": "these days",
            "meaning": "dạo này"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'with bus' hoặc 'go with the bus' vì dịch 'bằng xe buýt'. Câu đó nghe như đi cùng với chiếc xe. Người bản địa thấy phương tiện là thứ nằm sát bên cạnh, nên dùng by."
  },
  {
    "id": "frame_to_talk",
    "pattern_name": "Xin nói chuyện hoặc lắng nghe ai (TO)",
    "structure_display": "[Opener] + [Core To Chunk] + [Target]",
    "slots": [
      {
        "slot_name": "Lời mở đầu",
        "role": "opener",
        "options": [
          {
            "text": "Can I",
            "meaning": "Mình có thể"
          },
          {
            "text": "Could I",
            "meaning": "Mình có thể"
          },
          {
            "text": "I'd like to",
            "meaning": "Mình muốn"
          },
          {
            "text": "Let me",
            "meaning": "Để mình"
          }
        ]
      },
      {
        "slot_name": "Cụm với to",
        "role": "core",
        "options": [
          {
            "text": "talk to",
            "meaning": "nói chuyện với"
          },
          {
            "text": "speak to",
            "meaning": "trao đổi với"
          },
          {
            "text": "listen to",
            "meaning": "lắng nghe"
          }
        ]
      },
      {
        "slot_name": "Đối tượng",
        "role": "variable",
        "options": [
          {
            "text": "you for a minute",
            "meaning": "bạn một chút"
          },
          {
            "text": "the manager",
            "meaning": "quản lý"
          },
          {
            "text": "your sister",
            "meaning": "chị của bạn"
          }
        ]
      }
    ],
    "anti_translation_tip": "Người Việt hay nói 'listen music' hoặc 'listen the teacher' vì tiếng Việt chỉ cần 'nghe'. Người bản địa thấy âm thanh đi tới tai bạn, nên cần to: listen to."
  }
]);
