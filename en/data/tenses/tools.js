window.TC_TOOLS = {
  // 1. BẢNG ĐỘNG TỪ BẤT QUY TẮC (V1 - V2 - V3 KÈM IPA)
  irregularVerbs: [
    { v1: "be", ipa1: "/biː/", v2: "was / were", ipa2: "/wʌz, wɜːr/", v3: "been", ipa3: "/bɪn/", vi: "thì, là, ở" },
    { v1: "become", ipa1: "/bɪˈkʌm/", v2: "became", ipa2: "/bɪˈkeɪm/", v3: "become", ipa3: "/bɪˈkʌm/", vi: "trở nên" },
    { v1: "begin", ipa1: "/bɪˈɡɪn/", v2: "began", ipa2: "/bɪˈɡæn/", v3: "begun", ipa3: "/bɪˈɡʌn/", vi: "bắt đầu" },
    { v1: "break", ipa1: "/breɪk/", v2: "broke", ipa2: "/broʊk/", v3: "broken", ipa3: "/ˈbroʊkən/", vi: "làm vỡ, hỏng" },
    { v1: "bring", ipa1: "/brɪŋ/", v2: "brought", ipa2: "/brɔːt/", v3: "brought", ipa3: "/brɔːt/", vi: "mang theo" },
    { v1: "build", ipa1: "/bɪld/", v2: "built", ipa2: "/bɪlt/", v3: "built", ipa3: "/bɪlt/", vi: "xây dựng" },
    { v1: "buy", ipa1: "/baɪ/", v2: "bought", ipa2: "/bɔːt/", v3: "bought", ipa3: "/bɔːt/", vi: "mua" },
    { v1: "catch", ipa1: "/kætʃ/", v2: "caught", ipa2: "/kɔːt/", v3: "caught", ipa3: "/kɔːt/", vi: "bắt, chụp" },
    { v1: "choose", ipa1: "/tʃuːz/", v2: "chose", ipa2: "/tʃoʊz/", v3: "chosen", ipa3: "/ˈtʃoʊzn/", vi: "chọn lựa" },
    { v1: "come", ipa1: "/kʌm/", v2: "came", ipa2: "/keɪm/", v3: "come", ipa3: "/kʌm/", vi: "đến" },
    { v1: "cost", ipa1: "/kɔːst/", v2: "cost", ipa2: "/kɔːst/", v3: "cost", ipa3: "/kɔːst/", vi: "có giá là" },
    { v1: "cut", ipa1: "/kʌt/", v2: "cut", ipa2: "/kʌt/", v3: "cut", ipa3: "/kʌt/", vi: "cắt" },
    { v1: "do", ipa1: "/duː/", v2: "did", ipa2: "/dɪd/", v3: "done", ipa3: "/dʌn/", vi: "làm" },
    { v1: "drink", ipa1: "/drɪŋk/", v2: "drank", ipa2: "/dræŋk/", v3: "drunk", ipa3: "/drʌŋk/", vi: "uống" },
    { v1: "drive", ipa1: "/draɪv/", v2: "drove", ipa2: "/droʊv/", v3: "driven", ipa3: "/ˈdrɪvn/", vi: "lái xe" },
    { v1: "eat", ipa1: "/iːt/", v2: "ate", ipa2: "/eɪt/", v3: "eaten", ipa3: "/ˈiːtn/", vi: "ăn" },
    { v1: "fall", ipa1: "/fɔːl/", v2: "fell", ipa2: "/fel/", v3: "fallen", ipa3: "/ˈfɔːlən/", vi: "ngã, rơi" },
    { v1: "feel", ipa1: "/fiːl/", v2: "felt", ipa2: "/felt/", v3: "felt", ipa3: "/felt/", vi: "cảm thấy" },
    { v1: "find", ipa1: "/faɪnd/", v2: "found", ipa2: "/faʊnd/", v3: "found", ipa3: "/faʊnd/", vi: "tìm thấy" },
    { v1: "fly", ipa1: "/flaɪ/", v2: "flew", ipa2: "/fluː/", v3: "flown", ipa3: "/floʊn/", vi: "bay" },
    { v1: "forget", ipa1: "/fərˈɡet/", v2: "forgot", ipa2: "/fərˈɡɑːt/", v3: "forgotten", ipa3: "/fərˈɡɑːtn/", vi: "quên" },
    { v1: "get", ipa1: "/ɡet/", v2: "got", ipa2: "/ɡɑːt/", v3: "gotten / got", ipa3: "/ˈɡɑːtn/", vi: "nhận được, có được" },
    { v1: "give", ipa1: "/ɡɪv/", v2: "gave", ipa2: "/ɡeɪv/", v3: "given", ipa3: "/ˈɡɪvn/", vi: "đưa cho, tặng" },
    { v1: "go", ipa1: "/ɡoʊ/", v2: "went", ipa2: "/went/", v3: "gone", ipa3: "/ɡɔːn/", vi: "đi" },
    { v1: "have", ipa1: "/hæv/", v2: "had", ipa2: "/hæd/", v3: "had", ipa3: "/hæd/", vi: "có, ăn/uống" },
    { v1: "hear", ipa1: "/hɪr/", v2: "heard", ipa2: "/hɜːrd/", v3: "heard", ipa3: "/hɜːrd/", vi: "nghe thấy" },
    { v1: "keep", ipa1: "/kiːp/", v2: "kept", ipa2: "/kept/", v3: "kept", ipa3: "/kept/", vi: "giữ" },
    { v1: "know", ipa1: "/noʊ/", v2: "knew", ipa2: "/nuː/", v3: "known", ipa3: "/noʊn/", vi: "biết" },
    { v1: "leave", ipa1: "/liːv/", v2: "left", ipa2: "/left/", v3: "left", ipa3: "/left/", vi: "rời đi, để lại" },
    { v1: "lose", ipa1: "/luːz/", v2: "lost", ipa2: "/lɔːst/", v3: "lost", ipa3: "/lɔːst/", vi: "làm mất, thua" },
    { v1: "make", ipa1: "/meɪk/", v2: "made", ipa2: "/meɪd/", v3: "made", ipa3: "/meɪd/", vi: "tạo ra, làm" },
    { v1: "meet", ipa1: "/miːt/", v2: "met", ipa2: "/met/", v3: "met", ipa3: "/met/", vi: "gặp gỡ" },
    { v1: "pay", ipa1: "/peɪ/", v2: "paid", ipa2: "/peɪd/", v3: "paid", ipa3: "/peɪd/", vi: "trả tiền" },
    { v1: "put", ipa1: "/pʊt/", v2: "put", ipa2: "/pʊt/", v3: "put", ipa3: "/pʊt/", vi: "đặt, để" },
    { v1: "read", ipa1: "/riːd/", v2: "read", ipa2: "/red/", v3: "read", ipa3: "/red/", vi: "đọc" },
    { v1: "run", ipa1: "/rʌn/", v2: "ran", ipa2: "/ræn/", v3: "run", ipa3: "/rʌn/", vi: "chạy" },
    { v1: "say", ipa1: "/seɪ/", v2: "said", ipa2: "/sed/", v3: "said", ipa3: "/sed/", vi: "nói" },
    { v1: "see", ipa1: "/siː/", v2: "saw", ipa2: "/sɔː/", v3: "seen", ipa3: "/siːn/", vi: "nhìn thấy" },
    { v1: "sell", ipa1: "/sel/", v2: "sold", ipa2: "/soʊld/", v3: "sold", ipa3: "/soʊld/", vi: "bán" },
    { v1: "send", ipa1: "/send/", v2: "sent", ipa2: "/sent/", v3: "sent", ipa3: "/sent/", vi: "gửi đi" },
    { v1: "sit", ipa1: "/sɪt/", v2: "sat", ipa2: "/sæt/", v3: "sat", ipa3: "/sæt/", vi: "ngồi" },
    { v1: "sleep", ipa1: "/sliːp/", v2: "slept", ipa2: "/slept/", v3: "slept", ipa3: "/slept/", vi: "ngủ" },
    { v1: "speak", ipa1: "/spiːk/", v2: "spoke", ipa2: "/spoʊk/", v3: "spoken", ipa3: "/ˈspoʊkən/", vi: "nói (ngôn ngữ)" },
    { v1: "spend", ipa1: "/spend/", v2: "spent", ipa2: "/spent/", v3: "spent", ipa3: "/spent/", vi: "tiêu tiền, dành thời gian" },
    { v1: "take", ipa1: "/teɪk/", v2: "took", ipa2: "/tʊk/", v3: "taken", ipa3: "/ˈteɪkən/", vi: "lấy, mang, mất (thời gian)" },
    { v1: "teach", ipa1: "/tiːtʃ/", v2: "taught", ipa2: "/tɔːt/", v3: "taught", ipa3: "/tɔːt/", vi: "dạy học" },
    { v1: "tell", ipa1: "/tel/", v2: "told", ipa2: "/toʊld/", v3: "told", ipa3: "/toʊld/", vi: "kể, bảo" },
    { v1: "think", ipa1: "/θɪŋk/", v2: "thought", ipa2: "/θɔːt/", v3: "thought", ipa3: "/θɔːt/", vi: "suy nghĩ" },
    { v1: "understand", ipa1: "/ˌʌndərˈstænd/", v2: "understood", ipa2: "/ˌʌndərˈstʊd/", v3: "understood", ipa3: "/ˌʌndərˈstʊd/", vi: "hiểu" },
    { v1: "wake", ipa1: "/weɪk/", v2: "woke", ipa2: "/woʊk/", v3: "woken", ipa3: "/ˈwoʊkən/", vi: "thức giấc" },
    { v1: "wear", ipa1: "/wer/", v2: "wore", ipa2: "/wɔːr/", v3: "worn", ipa3: "/wɔːrn/", vi: "mặc, đội, đeo" },
    { v1: "win", ipa1: "/wɪn/", v2: "won", ipa2: "/wʌn/", v3: "won", ipa3: "/wʌn/", vi: "chiến thắng" },
    { v1: "write", ipa1: "/raɪt/", v2: "wrote", ipa2: "/roʊt/", v3: "written", ipa3: "/ˈrɪtn/", vi: "viết" }
  ],

  // 2. BẢN ĐỒ 5 BẬC ĐỘNG TỪ
  verbMap: [
    {
      title: "V0 — Nguyên mẫu (Base Form)",
      when: "Sau do / does / did, sau động từ khuyết thiếu (will, can, should, must), sau 'to'.",
      example: "She doesn't boil water. / I will go.",
      trap: "Tuyệt đối không thêm s, ed hay ing khi trước đó đã có did / doesn't / will."
    },
    {
      title: "V1 (V-s / V-es) — Hiện tại đơn",
      when: "Chỉ dùng ở câu khẳng định thì Hiện tại đơn khi chủ ngữ là số ít (He, She, It, 1 người/vật).",
      example: "Water boils at 100°C. / He watches TV.",
      trap: "Chủ ngữ I, You, We, They giữ nguyên V0, không thêm s/es."
    },
    {
      title: "V2 (V-ed / Cột 2) — Quá khứ đơn",
      when: "Chỉ dùng duy nhất ở câu khẳng định thì Quá khứ đơn cho mọi chủ ngữ.",
      example: "I slept well. / She boiled the eggs.",
      trap: "Khi chuyển sang phủ định (didn't) hoặc câu hỏi (Did...?), V2 phải trả về V0."
    },
    {
      title: "V3 (V-ed / Cột 3) — Phân từ hai",
      when: "Đứng sau have / has / had (các thì hoàn thành) hoặc đứng sau be (câu bị động).",
      example: "I have eaten lunch. / The water is boiled.",
      trap: "Không dùng V2 thay cho V3 (sai: have went → đúng: have gone)."
    },
    {
      title: "V-ing — Hiện tại phân từ",
      when: "Đứng sau be (am/is/are/was/were) ở các thì tiếp diễn, hoặc đứng sau giới từ (in, on, at, for, about).",
      example: "It is boiling. / Thank you for helping me.",
      trap: "Đứng một mình không có 'be' thì không tạo thành câu hoàn chỉnh (sai: I working)."
    }
  ],

  // 3. BẢNG QUY TẮC THÊM ĐUÔI (-S/-ES, -ING, -ED)
  suffixRules: {
    s: [
      {
        rule: "Tận cùng bằng o, s, ch, x, sh, z → Thêm -es",
        apply: "go → goes, watch → watches, wash → washes, fix → fixes, buzz → buzzes",
        notApply: "boil → boils, play → plays, work → works (không thuộc 6 đuôi trên nên chỉ thêm -s)"
      },
      {
        rule: "Phụ âm + y → Đổi y thành i rồi thêm -es",
        apply: "study → studies, try → tries, fly → flies, cry → cries",
        notApply: "play → plays, buy → buys, enjoy → enjoys (trước y là nguyên âm a/u/o nên giữ nguyên y)"
      },
      {
        rule: "Trường hợp đặc biệt (have)",
        apply: "have → has (dùng cho He / She / It)",
        notApply: "Không viết haves."
      }
    ],
    ing: [
      {
        rule: "Tận cùng bằng 1 chữ -e câm → Bỏ e rồi thêm -ing",
        apply: "write → writing, make → making, come → coming, take → taking",
        notApply: "see → seeing, agree → agreeing (2 chữ e giữ nguyên); be → being"
      },
      {
        rule: "1 âm tiết kết thúc bằng 1 Nguyên âm + 1 Phụ âm (CVC) → Gấp đôi phụ âm cuối",
        apply: "stop → stopping, run → running, sit → sitting, get → getting",
        notApply: "boil → boiling (có 2 nguyên âm o-i), play → playing, fix → fixing (không gấp đôi w, x, y)"
      },
      {
        rule: "Tận cùng bằng -ie → Đổi ie thành y rồi thêm -ing",
        apply: "lie → lying, die → dying, tie → tying",
        notApply: "study → studying (chỉ việc thêm -ing, không đổi y)"
      }
    ],
    ed: [
      {
        rule: "Tận cùng bằng -e → Chỉ thêm -d",
        apply: "live → lived, love → loved, move → moved, decide → decided",
        notApply: "Không viết liveed."
      },
      {
        rule: "Phụ âm + y → Đổi y thành i rồi thêm -ed",
        apply: "study → studied, try → tried, carry → carried",
        notApply: "play → played, stay → stayed (trước y là nguyên âm nên giữ nguyên y)"
      },
      {
        rule: "1 âm tiết kết thúc bằng 1 Nguyên âm + 1 Phụ âm (CVC) → Gấp đôi phụ âm cuối",
        apply: "stop → stopped, plan → planned, drop → dropped",
        notApply: "boil → boiled (2 nguyên âm o-i nên không gấp đôi l), open → opened (trọng âm rơi vào âm 1)"
      }
    ]
  },

  // 4. BÀI TẬP CHIA ĐỘNG TỪ NHANH (10 CÂU)
  verbQuiz: [
    {
      prompt: "Water ___ at 100 degrees Celsius. (boil)",
      options: ["boils", "boiles", "boiling", "boil"],
      correct: 0,
      answerText: "Water boils at 100 degrees Celsius.",
      why: "Water là danh từ không đếm được (số ít). 'boil' không kết thúc bằng o,s,ch,x,sh,z nên chỉ thêm -s."
    },
    {
      prompt: "He ___ TV every evening after dinner. (watch)",
      options: ["watchs", "watches", "watched", "watching"],
      correct: 1,
      answerText: "He watches TV every evening after dinner.",
      why: "Chủ ngữ He số ít, động từ 'watch' kết thúc bằng -ch nên thêm -es."
    },
    {
      prompt: "She ___ English very hard every day. (study)",
      options: ["studys", "studies", "studyed", "studying"],
      correct: 1,
      answerText: "She studies English very hard every day.",
      why: "'study' kết thúc bằng phụ âm d + y nên đổi y thành i rồi thêm -es."
    },
    {
      prompt: "My brother ___ football on weekends. (play)",
      options: ["plaies", "plays", "playes", "playing"],
      correct: 1,
      answerText: "My brother plays football on weekends.",
      why: "Trước chữ y của 'play' là nguyên âm a nên giữ nguyên y và chỉ thêm -s."
    },
    {
      prompt: "The car ___ suddenly in front of the house yesterday. (stop)",
      options: ["stoped", "stopped", "stops", "stopping"],
      correct: 1,
      answerText: "The car stopped suddenly in front of the house yesterday.",
      why: "'stop' có 1 âm tiết kết thúc bằng CVC (t-o-p) nên gấp đôi chữ p thành stopped."
    },
    {
      prompt: "I ___ the water for tea 5 minutes ago. (boil)",
      options: ["boilled", "boiled", "boils", "boiling"],
      correct: 1,
      answerText: "I boiled the water for tea 5 minutes ago.",
      why: "'boil' có 2 nguyên âm (o-i) trước chữ l nên KHÔNG gấp đôi chữ l, chỉ thêm -ed."
    },
    {
      prompt: "She didn't ___ to the party last night. (go)",
      options: ["went", "goes", "go", "gone"],
      correct: 2,
      answerText: "She didn't go to the party last night.",
      why: "Đã có trợ động từ 'didn't' thì động từ chính bắt buộc trả về nguyên mẫu V0 (go)."
    },
    {
      prompt: "I have already ___ my lunch. (eat)",
      options: ["ate", "eaten", "eat", "eating"],
      correct: 1,
      answerText: "I have already eaten my lunch.",
      why: "Sau 'have' ở thì Hiện tại hoàn thành phải dùng V3 (eaten)."
    },
    {
      prompt: "Look! They are ___ a new house over there. (build)",
      options: ["build", "built", "building", "buildding"],
      correct: 2,
      answerText: "Look! They are building a new house over there.",
      why: "Sau 'are' ở thì Hiện tại tiếp diễn dùng V-ing. 'build' có 2 nguyên âm u-i nên không gấp đôi d."
    },
    {
      prompt: "This report was ___ by Anna yesterday. (write)",
      options: ["wrote", "written", "writing", "writes"],
      correct: 1,
      answerText: "This report was written by Anna yesterday.",
      why: "Câu bị động (was + V3): write → wrote → written."
    }
  ],

  // 5. BẢNG 26 CHỮ CÁI (NGUYÊN ÂM & PHỤ ÂM)
  alphabet: [
    { ch: "A", type: "vowel", note: "Nguyên âm (trong bộ Uể Oải). Quyết định dùng 'an' nếu đọc ra nguyên âm (an apple), nhưng 'a' nếu đọc /j/." },
    { ch: "B", type: "consonant", note: "Phụ âm hữu thanh /b/. Đôi khi câm khi đứng sau m (climb, thumb) hoặc trước t (debt)." },
    { ch: "C", type: "consonant", note: "Đọc là /s/ trước e, i, y (city, center) và đọc là /k/ trước a, o, u (cat, cup)." },
    { ch: "D", type: "consonant", note: "Phụ âm hữu thanh /d/. Động từ tận cùng bằng /d/ thêm -ed sẽ đọc thành /ɪd/ (needed)." },
    { ch: "E", type: "vowel", note: "Nguyên âm (Uể Oải). Chữ -e câm ở cuối từ thường làm nguyên âm trước nó đọc dài (make, time) và bị bỏ khi thêm -ing." },
    { ch: "F", type: "consonant", note: "Phụ âm vô thanh /f/. Kết thúc bằng /f/ thêm -s đọc là /s/ (laughs)." },
    { ch: "G", type: "consonant", note: "Phụ âm hữu thanh /ɡ/ (go) hoặc /dʒ/ trước e, i, y (gym, page). Cụm 'gh' cuối từ hay câm (night, high)." },
    { ch: "H", type: "consonant", note: "Phụ âm /h/. Câm trong một số từ gốc Pháp (hour, honest) nên dùng 'an hour'." },
    { ch: "I", type: "vowel", note: "Nguyên âm (Uể Oải). Đi với o tạo cụm 'oi' đọc /ɔɪ/ (boil, coin) — 2 nguyên âm nên không gấp đôi phụ âm sau nó." },
    { ch: "J", type: "consonant", note: "Phụ âm hữu thanh /dʒ/ (job, jacket)." },
    { ch: "K", type: "consonant", note: "Phụ âm vô thanh /k/. Luôn câm khi đứng trước n ở đầu từ (know, knife, knee)." },
    { ch: "L", type: "consonant", note: "Phụ âm hữu thanh /l/. Đuôi -s đọc là /z/ (boils), đuôi -ed đọc là /d/ (boiled)." },
    { ch: "M", type: "consonant", note: "Phụ âm mũi hữu thanh /m/ (man, time)." },
    { ch: "N", type: "consonant", note: "Phụ âm mũi hữu thanh /n/ (name, run)." },
    { ch: "O", type: "vowel", note: "Nguyên âm (Uể Oải). Động từ tận cùng bằng -o thêm -es (go → goes, do → does)." },
    { ch: "P", type: "consonant", note: "Phụ âm vô thanh /p/. Tận cùng /p/ thêm -s đọc /s/ (stops), thêm -ed đọc /t/ (stopped)." },
    { ch: "Q", type: "consonant", note: "Luôn đi kèm chữ u thành 'qu' đọc là /kw/ (quick, question)." },
    { ch: "R", type: "consonant", note: "Phụ âm hữu thanh /r/ (read, car)." },
    { ch: "S", type: "consonant", note: "Phụ âm gió vô thanh /s/. Động từ kết thúc bằng -s/-sh thêm -es và đọc thêm 1 âm tiết /ɪz/ (washes)." },
    { ch: "T", type: "consonant", note: "Phụ âm vô thanh /t/. Động từ tận cùng /t/ thêm -ed đọc thành /ɪd/ (wanted, started)." },
    { ch: "U", type: "vowel", note: "Nguyên âm (Uể Oải). Chú ý: đọc /ʌ/ dùng 'an' (an umbrella), nhưng đọc /juː/ dùng 'a' (a university)." },
    { ch: "V", type: "consonant", note: "Phụ âm hữu thanh /v/ (very, live)." },
    { ch: "W", type: "consonant", note: "Phụ âm /w/. Không bao giờ gấp đôi chữ w khi thêm -ing/-ed (snowing). Câm trước r (write, wrong)." },
    { ch: "X", type: "consonant", note: "Đọc là /ks/. Động từ kết thúc bằng -x thêm -es (fix → fixes), không bao giờ gấp đôi chữ x." },
    { ch: "Y", type: "semi", note: "Bán nguyên âm đặc biệt! Sau phụ âm thì đổi y → i + es/ed (study → studies); sau nguyên âm thì giữ nguyên (play → plays)." },
    { ch: "Z", type: "consonant", note: "Phụ âm gió hữu thanh /z/. Động từ kết thúc bằng -z thêm -es (buzz → buzzes)." }
  ],

  // 6. BẢNG ÂM VÔ THANH & HỮU THANH
  sounds: {
    voiceless: [
      { ipa: "/p/", ex: "stop", note: "bật môi không rung" },
      { ipa: "/t/", ex: "cat", note: "đầu lưỡi chạm lợi" },
      { ipa: "/k/", ex: "book", note: "cuống lưỡi bật hơi" },
      { ipa: "/f/", ex: "coffee", note: "răng trên chạm môi dưới" },
      { ipa: "/s/", ex: "bus", note: "âm gió xì nhẹ" },
      { ipa: "/ʃ/", ex: "wash", note: "chu môi xì (sh)" },
      { ipa: "/tʃ/", ex: "watch", note: "bật gió (ch)" },
      { ipa: "/θ/", ex: "think", note: "đặt lưỡi giữa 2 răng" }
    ],
    voiced: [
      { ipa: "/b/", ex: "job", note: "rung cổ họng" },
      { ipa: "/d/", ex: "good", note: "rung cổ họng" },
      { ipa: "/ɡ/", ex: "go", note: "rung cổ họng" },
      { ipa: "/v/", ex: "live", note: "rung môi răng" },
      { ipa: "/z/", ex: "zoo", note: "rung âm gió" },
      { ipa: "/l/", ex: "boil", note: "uốn lưỡi rung" },
      { ipa: "/m/", ex: "time", note: "âm mũi khép môi" },
      { ipa: "/n/", ex: "run", note: "âm mũi rung" },
      { ipa: "/r/", ex: "read", note: "cong lưỡi rung" },
      { ipa: "/dʒ/", ex: "page", note: "âm rung (j/g)" }
    ],
    rulesHtml:
      "<strong>1. Quy tắc chọn a / an:</strong> Dựa vào <em>âm thanh mở đầu</em>, không dựa vào mặt chữ. Ví dụ: <code>an hour</code> (/ˈaʊər/ — chữ h câm), <code>a university</code> (/ˌjuːnɪˈvɜːrsəti/ — mở đầu bằng phụ âm /j/).<br>" +
      "<strong>2. Phát âm đuôi -s/-es:</strong> Sau âm gió (/s, z, ʃ, tʃ, dʒ/) đọc <code>/ɪz/</code> (watches); sau âm vô thanh (/p, t, k, f, θ/) đọc <code>/s/</code> (stops); còn lại (hữu thanh & nguyên âm) đọc <code>/z/</code> (boils, plays).<br>" +
      "<strong>3. Phát âm đuôi -ed:</strong> Sau /t, d/ đọc <code>/ɪd/</code> (wanted); sau âm vô thanh đọc <code>/t/</code> (stopped, watched); còn lại đọc <code>/d/</code> (boiled, played)."
  },

  // 7. TỪ ĐIỂN IPA NHANH & 6 QUY TẮC VÀNG PHONICS
  ipaDictionary: {
    boil: { ipa: "/bɔɪl/", chunks: [["b", "/b/"], ["oi", "/ɔɪ/"], ["l", "/l/"]], tip: "Cụm 'oi' luôn đọc là /ɔɪ/ (như coin, voice)." },
    watch: { ipa: "/wɑːtʃ/", chunks: [["w", "/w/"], ["a", "/ɑː/"], ["tch", "/tʃ/"]], tip: "Cụm 'ch / tch' đọc bật hơi /tʃ/." },
    study: { ipa: "/ˈstʌdi/", chunks: [["st", "/st/"], ["u", "/ʌ/"], ["d", "/d/"], ["y", "/i/"]], tip: "Chữ 'y' ở cuối từ 2 âm tiết thường đọc là /i/." },
    station: { ipa: "/ˈsteɪʃn/", chunks: [["st", "/st/"], ["a", "/eɪ/"], ["tion", "/ʃn/"]], tip: "Đuôi '-tion' hầu như luôn đọc là /ʃn/, trọng âm rơi ngay trước nó." },
    phone: { ipa: "/foʊn/", chunks: [["ph", "/f/"], ["o_e", "/oʊ/"], ["n", "/n/"]], tip: "Cụm 'ph' đọc là /f/. Chữ e câm cuối từ kéo 'o' thành /oʊ/." },
    light: { ipa: "/laɪt/", chunks: [["l", "/l/"], ["igh", "/aɪ/"], ["t", "/t/"]], tip: "Cụm 'igh' luôn đọc là /aɪ/ (gh bị câm: night, high, right)." },
    cake: { ipa: "/keɪk/", chunks: [["c", "/k/"], ["a_e", "/eɪ/"], ["k", "/k/"]], tip: "Quy tắc Magic E: a + phụ âm + e câm → đọc là /eɪ/." },
    know: { ipa: "/noʊ/", chunks: [["kn", "/n/ (k câm)"], ["ow", "/oʊ/"]], tip: "'kn' đầu từ luôn câm chữ k (knife, knee, know)." },
    coffee: { ipa: "/ˈkɔːfi/", chunks: [["c", "/k/"], ["o", "/ɔː/"], ["ff", "/f/"], ["ee", "/i/"]], tip: "Cụm 'ee' đọc là /iː/ hoặc /i/ (see, tree, coffee)." },
    enough: { ipa: "/ɪˈnʌf/", chunks: [["e", "/ɪ/"], ["n", "/n/"], ["ough", "/ʌf/"]], tip: "Trường hợp đặc biệt: 'ough' ở từ này đọc là /ʌf/." }
  },

  phonicsRules: [
    { title: "1. Quy tắc Magic E (Chữ E câm)", desc: "Khi từ kết thúc bằng [Nguyên âm + Phụ âm + e], chữ e không đọc mà biến nguyên âm trước nó thành âm dài.", ex: "cap /kæp/ → cape /keɪp/; bit /bɪt/ → bite /baɪt/" },
    { title: "2. Cụm đôi cố định (Digraphs)", desc: "2 chữ cái ghép lại tạo ra 1 âm duy nhất cố định.", ex: "sh → /ʃ/ (wash), ch → /tʃ/ (watch), ph → /f/ (phone), th → /θ, ð/ (think, this)" },
    { title: "3. Đuôi -tion / -sion", desc: "Hầu như luôn đọc là /ʃn/ hoặc /ʒn/, và trọng âm rơi vào âm tiết ngay trước nó.", ex: "station /ˈsteɪʃn/, action /ˈækʃn/, decision /dɪˈsɪʒn/" },
    { title: "4. Cụm nguyên âm đôi (Vowel Teams)", desc: "Hai nguyên âm đi cạnh nhau thường tạo ra một âm dài ổn định.", ex: "oi/oy → /ɔɪ/ (boil, boy); ee/ea → /iː/ (see, eat); oo → /uː/ (food)" },
    { title: "5. Chữ cái câm kinh điển", desc: "Một số tổ hợp phụ âm luôn câm 1 chữ khi phát âm.", ex: "kn- (know), wr- (write), -igh (light), -mb (climb), h- (hour)" },
    { title: "6. Chữ C và G mềm / cứng", desc: "Trước e, i, y: C đọc /s/, G đọc /dʒ/. Trước a, o, u: C đọc /k/, G đọc /ɡ/.", ex: "city /ˈsɪti/ vs cat /kæt/; gym /dʒɪm/ vs go /ɡoʊ/" }
  ],

  // 8. 5 KHUÔN CÂU XƯƠNG SỐNG
  patterns: [
    {
      id: "p1",
      name: "Khuôn 1: S + V (Nội động từ)",
      desc: "Hành động tự đủ nghĩa, không cần vật chịu tác động phía sau.",
      tokens: [["The baby", "subj"], ["is sleeping", "verb"], ["quietly.", "time"]],
      vi: "Em bé đang ngủ yên tĩnh.",
      trap: "Không cần nhét thêm tân ngữ vô nghĩa phía sau các động từ như sleep, arrive, happen."
    },
    {
      id: "p2",
      name: "Khuôn 2: S + V + O (Ngoại động từ)",
      desc: "Chủ ngữ tác động lên một đối tượng (Tân ngữ).",
      tokens: [["I", "subj"], ["got", "verb"], ["enough sleep", "obj"], ["last night.", "time"]],
      vi: "Tối qua tôi đã ngủ đủ giấc.",
      trap: "Lỗi hay gặp: bỏ quên động từ 'got' mà ghép thẳng 'I enough sleep'."
    },
    {
      id: "p3",
      name: "Khuôn 3: S + Be + Tính từ / Danh từ",
      desc: "Mô tả trạng thái, cảm xúc, nghề nghiệp hoặc tính chất.",
      tokens: [["She", "subj"], ["is", "aux"], ["very tired", "obj"], ["today.", "time"]],
      vi: "Hôm nay cô ấy rất mệt.",
      trap: "Tiếng Việt nói 'Cô ấy rất mệt' không có 'là', nhưng tiếng Anh BẮT BUỘC có am/is/are/was/were trước tính từ."
    },
    {
      id: "p4",
      name: "Khuôn 4: S + V + O + Nơi chốn + Thời gian",
      desc: "Trật tự vàng cho câu đầy đủ thông tin (Nơi chốn luôn đứng trước Thời gian).",
      tokens: [["We", "subj"], ["drink", "verb"], ["coffee", "obj"], ["at this cafe", "obj"], ["every Sunday.", "time"]],
      vi: "Chúng tôi uống cà phê ở quán này mỗi Chủ nhật.",
      trap: "Tránh đặt thời gian chen giữa động từ và tân ngữ (sai: I drink every day coffee)."
    },
    {
      id: "p5",
      name: "Khuôn 5: There is / There are + Danh từ + Nơi chốn",
      desc: "Dùng để giới thiệu sự tồn tại 'Có cái gì ở đâu'.",
      tokens: [["There are", "aux"], ["two books", "obj"], ["on the table.", "time"]],
      vi: "Có hai cuốn sách ở trên bàn.",
      trap: "Không dùng 'Have two books on the table'. 'Have' phải có chủ ngữ sở hữu (I have two books)."
    }
  ],

  // 9. 4 TỪ LOẠI CHÍNH
  wordTypes: [
    {
      name: "Danh từ (Noun — N)",
      role: "Làm Chủ ngữ (S) hoặc Tân ngữ (O). Đứng sau a/an/the, my/your, hoặc sau tính từ.",
      suffixes: "-tion, -ment, -ness, -ity, -er/-or (information, development, teacher)",
      example: "a beautiful house",
      ipa: "/ə ˈbjuːtɪfl haʊs/"
    },
    {
      name: "Động từ (Verb — V)",
      role: "Trái tim của câu, đứng ngay sau Chủ ngữ (S) và chia theo thì.",
      suffixes: "-ize, -ate, -ify, -en (organize, create, simplify)",
      example: "She creates a plan.",
      ipa: "/ʃiː kriˈeɪts ə plæn/"
    },
    {
      name: "Tính từ (Adjective — Adj)",
      role: "Bổ nghĩa cho Danh từ. Đứng TRƯỚC danh từ (ngược tiếng Việt) hoặc SAU động từ to be.",
      suffixes: "-ful, -less, -ous, -ive, -al, -able (useful, famous, active)",
      example: "an active student / He is tired.",
      ipa: "/æn ˈæktɪv ˈstuːdnt/"
    },
    {
      name: "Trạng từ (Adverb — Adv)",
      role: "Bổ nghĩa cho Động từ, Tính từ hoặc cả câu (trả lời Như thế nào? Khi nào? Bao lâu?).",
      suffixes: "Thường là Tính từ + -ly (quickly, carefully, easily). Ngoại lệ: fast, hard, well.",
      example: "She speaks English clearly.",
      ipa: "/ʃiː spiːks ˈɪŋɡlɪʃ ˈklɪrli/"
    }
  ],

  // 10. BỘ BIẾN HÌNH CÂU (SENTENCE TRANSFORMER)
  transformerSamples: [
    {
      id: "t1",
      label: "She buys coffee every morning. (Hiện tại đơn)",
      base: {
        tokens: [["She", "subj"], ["buys", "verb"], ["coffee", "obj"], ["every morning.", "time"]],
        ipa: "/ʃiː baɪz ˈkɔːfi ˈevri ˈmɔːrnɪŋ/",
        vi: "Cô ấy mua cà phê mỗi sáng."
      },
      modes: {
        neg: {
          label: "Phủ định (−)",
          tokens: [["She", "subj"], ["doesn't", "aux", true], ["buy", "verb", true], ["coffee", "obj"], ["every morning.", "time"]],
          ipa: "/ʃiː ˈdʌznt baɪ ˈkɔːfi ˈevri ˈmɔːrnɪŋ/",
          vi: "Cô ấy không mua cà phê mỗi sáng.",
          note: "Mượn doesn't và trả buys về nguyên mẫu buy."
        },
        yn: {
          label: "Câu hỏi Yes/No",
          tokens: [["Does", "aux", true], ["she", "subj"], ["buy", "verb", true], ["coffee", "obj"], ["every morning?", "time"]],
          ipa: "/dʌz ʃiː baɪ ˈkɔːfi ˈevri ˈmɔːrnɪŋ/",
          vi: "Cô ấy có mua cà phê mỗi sáng không?",
          note: "Đưa Does lên đầu câu, trả buys về buy."
        },
        wh: {
          label: "Câu hỏi Wh-",
          tokens: [["What", "time", true], ["does", "aux", true], ["she", "subj"], ["buy", "verb", true], ["every morning?", "time"]],
          ipa: "/wʌt dʌz ʃiː baɪ ˈevri ˈmɔːrnɪŋ/",
          vi: "Mỗi sáng cô ấy mua cái gì?",
          note: "Thay tân ngữ 'coffee' bằng từ hỏi 'What' ở đầu câu."
        },
        past: {
          label: "Đổi sang Quá khứ đơn",
          tokens: [["She", "subj"], ["bought", "verb", true], ["coffee", "obj"], ["yesterday morning.", "time", true]],
          ipa: "/ʃiː bɔːt ˈkɔːfi ˈjestərdeɪ ˈmɔːrnɪŋ/",
          vi: "Sáng hôm qua cô ấy đã mua cà phê.",
          note: "Đổi buys → bought (V2) và đổi dấu hiệu thời gian sang yesterday morning."
        },
        future: {
          label: "Đổi sang Tương lai đơn",
          tokens: [["She", "subj"], ["will", "aux", true], ["buy", "verb", true], ["coffee", "obj"], ["tomorrow morning.", "time", true]],
          ipa: "/ʃiː wɪl baɪ ˈkɔːfi təˈmɑːroʊ ˈmɔːrnɪŋ/",
          vi: "Sáng mai cô ấy sẽ mua cà phê.",
          note: "Thêm will + V0 (buy) và đổi thời gian sang tomorrow morning."
        }
      }
    },
    {
      id: "t2",
      label: "They are studying English now. (Hiện tại tiếp diễn)",
      base: {
        tokens: [["They", "subj"], ["are", "aux"], ["studying", "verb"], ["English", "obj"], ["now.", "time"]],
        ipa: "/ðeɪ ɑːr ˈstʌdiɪŋ ˈɪŋɡlɪʃ naʊ/",
        vi: "Bây giờ họ đang học tiếng Anh."
      },
      modes: {
        neg: {
          label: "Phủ định (−)",
          tokens: [["They", "subj"], ["aren't", "aux", true], ["studying", "verb"], ["English", "obj"], ["now.", "time"]],
          ipa: "/ðeɪ ɑːrnt ˈstʌdiɪŋ ˈɪŋɡlɪʃ naʊ/",
          vi: "Bây giờ họ không đang học tiếng Anh.",
          note: "Thêm not ngay sau are → aren't."
        },
        yn: {
          label: "Câu hỏi Yes/No",
          tokens: [["Are", "aux", true], ["they", "subj"], ["studying", "verb"], ["English", "obj"], ["now?", "time"]],
          ipa: "/ɑːr ðeɪ ˈstʌdiɪŋ ˈɪŋɡlɪʃ naʊ/",
          vi: "Bây giờ họ đang học tiếng Anh à?",
          note: "Đảo Are lên trước chủ ngữ They."
        },
        wh: {
          label: "Câu hỏi Wh-",
          tokens: [["What", "time", true], ["are", "aux", true], ["they", "subj"], ["studying", "verb"], ["now?", "time"]],
          ipa: "/wʌt ɑːr ðeɪ ˈstʌdiɪŋ naʊ/",
          vi: "Bây giờ họ đang học môn gì thế?",
          note: "Đặt What đầu câu + đảo are lên trước they."
        },
        past: {
          label: "Đổi sang Quá khứ tiếp diễn",
          tokens: [["They", "subj"], ["were", "aux", true], ["studying", "verb"], ["English", "obj"], ["at 8 PM yesterday.", "time", true]],
          ipa: "/ðeɪ wɜːr ˈstʌdiɪŋ ˈɪŋɡlɪʃ æt eɪt piː em ˈjestərdeɪ/",
          vi: "Lúc 8 giờ tối qua họ đang học tiếng Anh.",
          note: "Đổi are → were và đổi mốc thời gian về quá khứ."
        },
        future: {
          label: "Đổi sang Tương lai tiếp diễn",
          tokens: [["They", "subj"], ["will be", "aux", true], ["studying", "verb"], ["English", "obj"], ["at 8 PM tonight.", "time", true]],
          ipa: "/ðeɪ wɪl biː ˈstʌdiɪŋ ˈɪŋɡlɪʃ æt eɪt piː em təˈnaɪt/",
          vi: "Lúc 8 giờ tối nay họ sẽ đang học tiếng Anh.",
          note: "Đổi are → will be + V-ing."
        }
      }
    },
    {
      id: "t3",
      label: "I got enough sleep last night. (Quá khứ đơn)",
      base: {
        tokens: [["I", "subj"], ["got", "verb"], ["enough sleep", "obj"], ["last night.", "time"]],
        ipa: "/aɪ ɡɑːt ɪˈnʌf sliːp læst naɪt/",
        vi: "Tối qua tôi đã ngủ đủ giấc."
      },
      modes: {
        neg: {
          label: "Phủ định (−)",
          tokens: [["I", "subj"], ["didn't", "aux", true], ["get", "verb", true], ["enough sleep", "obj"], ["last night.", "time"]],
          ipa: "/aɪ ˈdɪdnt ɡet ɪˈnʌf sliːp læst naɪt/",
          vi: "Tối qua tôi đã không ngủ đủ giấc.",
          note: "Mượn didn't và trả got (V2) về get (V0)."
        },
        yn: {
          label: "Câu hỏi Yes/No",
          tokens: [["Did", "aux", true], ["you", "subj", true], ["get", "verb", true], ["enough sleep", "obj"], ["last night?", "time"]],
          ipa: "/dɪd juː ɡet ɪˈnʌf sliːp læst naɪt/",
          vi: "Tối qua bạn có ngủ đủ giấc không?",
          note: "Mượn Did đầu câu + V0 (get)."
        },
        wh: {
          label: "Câu hỏi Wh-",
          tokens: [["When", "time", true], ["did", "aux", true], ["you", "subj", true], ["go to sleep", "verb", true], ["last night?", "time"]],
          ipa: "/wen dɪd juː ɡoʊ tuː sliːp læst naɪt/",
          vi: "Tối qua bạn đi ngủ lúc mấy giờ?",
          note: "Công thức hỏi quá khứ: Wh- + did + S + V0."
        },
        past: {
          label: "Đổi sang Hiện tại đơn (Thói quen)",
          tokens: [["I", "subj"], ["get", "verb", true], ["enough sleep", "obj"], ["every night.", "time", true]],
          ipa: "/aɪ ɡet ɪˈnʌf sliːp ˈevri naɪt/",
          vi: "Mỗi tối tôi đều ngủ đủ giấc.",
          note: "Đổi got → get và last night → every night."
        },
        future: {
          label: "Đổi sang Tương lai đơn",
          tokens: [["I", "subj"], ["will", "aux", true], ["get", "verb", true], ["enough sleep", "obj"], ["tonight.", "time", true]],
          ipa: "/aɪ wɪl ɡet ɪˈnʌf sliːp təˈnaɪt/",
          vi: "Tối nay tôi sẽ ngủ đủ giấc.",
          note: "Thêm will + V0 (get)."
        }
      }
    }
  ]
};