// CoreEnglish · Flashcards: Cấu hình 24 chủ đề, 4 nhóm, bản đồ di chuyển ID & Prompt AI
window.VOCAB_TOPIC_GROUPS = [
  {
    "id": "life",
    "label": "Giao tiếp & Đời sống",
    "topics": [
      "greetings",
      "daily",
      "family",
      "home",
      "communication",
      "personality"
    ]
  },
  {
    "id": "lifestyle",
    "label": "Ăn uống, Mua sắm & Giải trí",
    "topics": [
      "food",
      "shopping",
      "clothes",
      "leisure",
      "weather",
      "nature"
    ]
  },
  {
    "id": "world",
    "label": "Di chuyển, Công việc & Sức khỏe",
    "topics": [
      "travel",
      "directions",
      "work",
      "health",
      "technology",
      "problems"
    ]
  },
  {
    "id": "core",
    "label": "Ngữ pháp & Cấu trúc cốt lõi",
    "topics": [
      "core_verbs",
      "phrasal",
      "adjectives",
      "adverbs",
      "time",
      "linking"
    ]
  }
];

window.VOCAB_TOPICS = [
  {
    "id": "all",
    "label": "Tất cả"
  },
  {
    "id": "greetings",
    "label": "Chào hỏi & giới thiệu"
  },
  {
    "id": "daily",
    "label": "Sinh hoạt hằng ngày"
  },
  {
    "id": "family",
    "label": "Gia đình & bạn bè"
  },
  {
    "id": "home",
    "label": "Nhà cửa"
  },
  {
    "id": "communication",
    "label": "Bày tỏ ý kiến & cảm xúc"
  },
  {
    "id": "personality",
    "label": "Màu sắc & tính cách"
  },
  {
    "id": "food",
    "label": "Ăn uống"
  },
  {
    "id": "shopping",
    "label": "Mua sắm"
  },
  {
    "id": "clothes",
    "label": "Quần áo"
  },
  {
    "id": "leisure",
    "label": "Giải trí"
  },
  {
    "id": "weather",
    "label": "Thời tiết"
  },
  {
    "id": "nature",
    "label": "Thiên nhiên & động vật"
  },
  {
    "id": "travel",
    "label": "Đi lại & du lịch"
  },
  {
    "id": "directions",
    "label": "Hỏi đường & địa điểm"
  },
  {
    "id": "work",
    "label": "Học tập & công việc"
  },
  {
    "id": "health",
    "label": "Sức khỏe"
  },
  {
    "id": "technology",
    "label": "Điện thoại & Internet"
  },
  {
    "id": "problems",
    "label": "Xử lý sự cố"
  },
  {
    "id": "core_verbs",
    "label": "Động từ cốt lõi"
  },
  {
    "id": "phrasal",
    "label": "Cụm động từ thông dụng"
  },
  {
    "id": "adjectives",
    "label": "Tính từ thông dụng"
  },
  {
    "id": "adverbs",
    "label": "Trạng từ thông dụng"
  },
  {
    "id": "time",
    "label": "Thời gian & số lượng"
  },
  {
    "id": "linking",
    "label": "Từ nối"
  },
  {
    "id": "review",
    "label": "Cần ôn lại"
  }
];

window.VOCAB_LEGACY_ID_MAP = {
  "daily-1": "greetings-11",
  "daily-2": "greetings-12",
  "daily-3": "greetings-13",
  "daily-4": "greetings-6",
  "daily-5": "adjectives-14",
  "daily-6": "core_verbs-19",
  "daily-7": "communication-11",
  "daily-8": "core_verbs-20",
  "food-1": "food-3",
  "food-2": "food-11",
  "food-3": "daily-2",
  "food-4": "food-12",
  "food-5": "food-13",
  "food-6": "food-14",
  "food-7": "food-15",
  "food-8": "food-16",
  "travel-1": "travel-11",
  "travel-2": "travel-6",
  "travel-3": "travel-9",
  "travel-4": "travel-12",
  "travel-5": "travel-13",
  "travel-6": "travel-14",
  "travel-7": "travel-15",
  "travel-8": "travel-16",
  "work-1": "work-8",
  "work-2": "time-6",
  "work-3": "work-9",
  "work-4": "work-3",
  "work-5": "work-5",
  "work-6": "work-11",
  "work-7": "work-6",
  "work-8": "work-12"
};

window.CAMBRIDGE_PROMPT_TEMPLATE = "Đóng vai chuyên gia ngôn ngữ học Cambridge Dictionary và nhà thiết kế đồ họa SVG tối giản.\nHãy tạo cho tôi danh sách [SỐ_LƯỢNG, ví dụ: 10] từ vựng tiếng Anh về chủ đề \"[TÊN_CHỦ_ĐỀ, ví dụ: Mua sắm / Sức khỏe / Công nghệ]\" (trình độ A1–B2) dành cho người Việt.\n\nYÊU CẦU ĐẦU RA:\n- Chỉ trả về DUY NHẤT một mảng JSON hợp lệ (JSON Array), không thêm chữ giải thích bên ngoài.\n- Mỗi phần tử phải tuân thủ CHÍNH XÁC cấu trúc sau:\n\n[\n  {\n    \"id\": \"shopping-1\",\n    \"topic\": \"shopping\",\n    \"topicLabel\": \"Mua sắm\",\n    \"level\": \"A1\",\n    \"word\": \"discount\",\n    \"pos\": \"noun\",\n    \"grammar\": \"[C]\",\n    \"ipaUK\": \"/ˈdɪs.kaʊnt/\",\n    \"ipaUS\": \"/ˈdɪs.kaʊnt/\",\n    \"definitionEn\": \"a reduction in the usual price of something\",\n    \"meaning\": \"Sự giảm giá, chiết khấu\",\n    \"collocations\": [\"get a discount\", \"a 20% discount\"],\n    \"exampleEn\": \"Students can get a 10% discount at this bookstore.\",\n    \"exampleVi\": \"Học sinh, sinh viên có thể được giảm giá 10% tại hiệu sách này.\",\n    \"visualCaption\": \"Mô phỏng: Nhãn giảm giá (-20%) cắt giảm từ giá gốc\",\n    \"visualSvg\": \"<svg viewBox='0 0 320 120' class='w-full h-full'><rect x='8' y='8' width='304' height='104' rx='16' fill='#f43f5e' fill-opacity='0.1'/><g class='sim-pulse'><polygon points='104,34 206,34 228,60 206,86 104,86' fill='#e11d48'/><circle cx='206' cy='60' r='6' fill='#ffffff'/><text x='152' y='67' text-anchor='middle' fill='#ffffff' font-size='20' font-weight='700'>-20%</text></g></svg>\"\n  }\n]\n\nQUY TẮC CHUẨN CAMBRIDGE (v5.0):\n1. \"id\": duy nhất, viết thường dạng \"<topic>-<số thứ tự>\" (ví dụ: \"finance-1\", \"finance-2\").\n2. \"topic\": mã chủ đề không dấu, viết thường (dùng mã có sẵn như \"daily\", \"food\", \"travel\", \"work\", \"shopping\", \"health\", \"technology\", \"phrasal\"... hoặc đặt mã mới).\n3. \"level\": trình độ CEFR (\"A1\", \"A2\", \"B1\", hoặc \"B2\").\n4. \"pos\": viết đầy đủ chuẩn Cambridge (\"noun\", \"verb\", \"phrasal verb\", \"adjective\", \"adverb\", \"preposition\", \"conjunction\", \"exclamation\", \"phrase\").\n5. \"grammar\": ký hiệu ngữ pháp Cambridge (\"[C]\", \"[U]\", \"[C/U]\", \"[I]\", \"[T]\", \"[I/T]\", hoặc \"\" với tính từ/cụm động từ).\n6. \"ipaUK\" & \"ipaUS\": phiên âm IPA chuẩn Cambridge Dictionary (có dấu phân âm tiết \".\" và trọng âm \"ˈ\", \"ˌ\").\n7. \"definitionEn\": định nghĩa tiếng Anh ngắn gọn theo phong cách Cambridge Learner's Dictionary.\n8. \"collocations\": mảng gồm 2–3 cụm từ tự nhiên hay đi kèm nhất.\n9. \"exampleEn\" & \"exampleVi\": câu ví dụ thực tế đúng trình độ kèm bản dịch tiếng Việt tự nhiên.\n10. \"visualSvg\" & \"visualCaption\": (Tùy chọn) chuỗi SVG 1 dòng (viewBox='0 0 320 120', dùng nháy đơn ', KHÔNG chứa mặt chữ tiếng Anh của từ). Nếu bỏ trống, bộ máy Visualizer v5 sẽ tự động sinh mô phỏng theo nghĩa, tiểu từ cụm động từ hoặc từ loại.";

window.VOCAB_DATA = [];
