(function () {
// =========================================================================
// LINGUAMORPH STUDIO · DATA: GRAMMAR, IDIOMS, SYNTAX PUZZLES & IPA
// =========================================================================
const GRAMMAR_RULES_DATA = [
                {
                    title: "1. Quy Tắc Trật Tự Câu: Anh (Hành động trước) vs Trung (Thời gian & Địa điểm trước)",
                    formulaEN: "[Chủ ngữ] + [Động từ + Tân ngữ] + [Tại Địa điểm] + [Vào Thời gian]",
                    formulaZH: "[Chủ ngữ] + [Thời gian] + [Tại Địa điểm (在...)] + [Động từ + Tân ngữ]",
                    tip: "Người Anh làm rồi mới xét ở đâu, khi nào. Người Trung Quốc phải thiết lập Thời gian + Địa điểm xong rồi mới làm!",
                    enEx: "I study Chinese at home every day.",
                    zhEx: "我 每天 (mỗi ngày) 在家 (ở nhà) 学习中文 (học tiếng Trung)。"
                },
                {
                    title: "2. Quy Tắc Cụm Danh Từ Sở Hữu & Bổ Nghĩa (Đảo Ngược Qua Chữ 的)",
                    formulaEN: "[Danh từ chính] + of / on / in / that + [Cụm bổ nghĩa]",
                    formulaZH: "[Cụm bổ nghĩa] + 的 (de) + [Danh từ chính luôn đứng cuối]",
                    tip: "Khi dịch cụm có chữ 'CỦA' hoặc mệnh đề quan hệ sang tiếng Trung, hãy đưa Danh từ chính ra đứng sau chữ 的.",
                    enEx: "The deadline of this project",
                    zhEx: "这个项目的 (của dự án này) 截止日期 (hạn chót)"
                }
            ];

const IDIOMS_DATA = [
                { en: "Kill two birds with one stone", zh: "一石二鸟", pinyin: "Yī shí èr niǎo", vn: "Một mũi tên trúng hai đích", note: "一 (one) 石 (stone) 二 (two) 鸟 (birds)." },
                { en: "Strike while the iron is hot", zh: "趁热打铁", pinyin: "Chèn rè dǎ tiě", vn: "Rèn sắt khi còn nóng", note: "趁 (when) 热 (hot) 打 (strike) 铁 (iron)." },
                { en: "Practice makes perfect", zh: "熟能生巧", pinyin: "Shú néng shēng qiǎo", vn: "Có công mài sắt có ngày nên kim", note: "Quen tay (熟) thì sinh ra khéo léo (巧)." },
                { en: "Add fuel to the fire", zh: "火上浇油", pinyin: "Huǒ shàng jiāo yóu", vn: "Đổ thêm dầu vào lửa", note: "火 (fire) 上 (on) 浇 (pour) 油 (oil/fuel)." }
            ];

const SYNTAX_PUZZLES = [
            {
                vnPrompt: "Tôi sẽ tham dự hội nghị vào ngày mai.",
                enBlocks: ["I", "will", "attend", "the conference", "tomorrow"],
                zhBlocks: ["我", "明天", "将", "参加", "会议"],
                zhPinyin: "Wǒ míngtiān jiāng cānjiā huìyì",
                explanation: "Tiếng Trung đưa '明天 (ngày mai)' lên ngay sau chủ ngữ '我', tiếng Anh để 'tomorrow' ở cuối câu."
            },
            {
                vnPrompt: "Chúng tôi nhập khẩu máy móc từ Nhật Bản.",
                enBlocks: ["We", "import", "machinery", "from Japan"],
                zhBlocks: ["我们", "从日本", "进口", "机械"],
                zhPinyin: "Wǒmen cóng Rìběn jìnkǒu jīxiè",
                explanation: "'从日本 (từ Nhật Bản)' đặt TRƯỚC động từ '进口 (nhập khẩu)' trong tiếng Trung."
            },
            {
                vnPrompt: "Anh ấy kiểm tra nhà máy vào mỗi buổi sáng.",
                enBlocks: ["He", "inspects", "the factory", "every morning"],
                zhBlocks: ["他", "每天早上", "检查", "工厂"],
                zhPinyin: "Tā měitiān zǎoshang jiǎnchá gōngchǎng",
                explanation: "Thời gian '每天早上' luôn đi trước động từ '检查'."
            }
        ];

const IPA_DATA = [
            { symbol: "/ə/ vs /ɜː/", cat: "vowels", name: "Âm Ơ ngắn (Schwa) & Ơ dài", mouth: "Thả lỏng môi lưỡi. /ə/ đọc lướt cực nhẹ như 'ờ'.", vn: "Giống chữ 'Ơ' tiếng Việt.", zh: "Giống vận mẫu 'e' (的 de, 喝 hē).", sample: "attend", ipa: "/əˈtend/", tip: "ờ - TÉN - đ" },
            { symbol: "/ɪ/ vs /iː/", cat: "vowels", name: "Âm I ngắn (pha Ê) & I dài", mouth: "/ɪ/ đọc nhanh giữa I và Ê. /iː/ căng khóe miệng cười.", vn: "/ɪ/ = in/bịch; /iː/ = iii.", zh: "Giống 'i' trong 你 (nǐ), 七 (qī).", sample: "inspect", ipa: "/ɪnˈspekt/", tip: "ìn - SPÉC - t" },
            { symbol: "/æ/ vs /e/", cat: "vowels", name: "Âm E bẹt (/æ/) & E thường", mouth: "/æ/: Mở rộng hàm như chữ A nhưng phát âm chữ E.", vn: "Pha 50% A + 50% E.", zh: "Gần giống âm 'ian' (天 tiān).", sample: "attract", ipa: "/əˈtrækt/", tip: "ờ - TRÁC - t" },
            { symbol: "/ʃ/ vs /tʃ/", cat: "consonants", name: "Âm S nặng (/ʃ/) & Ch bật hơi (/tʃ/)", mouth: "Chu tròn môi, cong lưỡi. Đuôi -tion luôn đọc là /ʃən/ (sần).", vn: "/ʃ/ = S nặng; /tʃ/ = CH bật hơi.", zh: "Giống hệt 'sh' (是) và 'ch' (吃) trong Pinyin!", sample: "intention", ipa: "/ɪnˈten.ʃən/", tip: "ìn - TÉN - sần" },
            { symbol: "/dʒ/ vs /j/", cat: "consonants", name: "Âm J chu môi (/dʒ/) & D nhẹ (/j/)", mouth: "/dʒ/ xuất hiện ở mọi chữ J (ject), đọc chu môi rung cổ.", vn: "Chữ J đọc như 'chờ/giờ' chu môi.", zh: "Giống âm 'zh' hoặc 'j' (进 jìn).", sample: "reject", ipa: "/rɪˈdʒekt/", tip: "rì - CHÉC - t" },
            { symbol: "/p/, /t/, /k/", cat: "consonants", name: "Bộ 3 Phụ Âm Bật Hơi", mouth: "Nén hơi rồi bật mạnh ra ngoài làm bay tờ giấy trước miệng.", vn: "/t/ bật hơi nghe như chữ TH nhẹ.", zh: "Giống hệt 'p' (怕), 't' (他), 'k' (看) trong Pinyin!", sample: "predict", ipa: "/prɪˈdɪkt/", tip: "prì - ĐÍCH - t" }
        ];

window.LM_DATA_GRAMMAR = {
    grammarRules: GRAMMAR_RULES_DATA,
    idioms: IDIOMS_DATA,
    SYNTAX_PUZZLES,
    IPA_DATA
};

})();
