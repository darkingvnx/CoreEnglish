// =========================================================================
// LINGUAMORPH STUDIO · DATA: ROOTS (KHO GỐC TỪ & GIA ĐÌNH TỪ)
// Chỉnh sửa trực tiếp hoặc xuất từ tab "Kho dữ liệu" để thay thế file này.
// =========================================================================
window.LM_DATA_ROOTS = [
                {
                    id: "tend", rootCode: "-TEND- / -TENT-", origin: "Latin: tendere",
                    coreMeaningVN: "Kéo căng, vươn tới, hướng tâm trí về",
                    coreHanzi: "展 (Triển: mở rộng) / 伸 (Thân: vươn) / 向 (Hướng)",
                    tip: "Hình dung một sợi dây cung được kéo căng hướng tới mục tiêu.",
                    words: [
                        {
                            en: "attend", ipa: "/əˈtend/", readTip: "ờ - TÉN - đ", pos: "Verb",
                            morphemes: { prefix: "at- (tới)", root: "tend (hướng)", suffix: "" },
                            vn: "Tham dự, chú ý", zh: "参加", pinyin: "cānjiā",
                            hanziDeconstruct: "参 (Tham dự) + 加 (Gia: thêm vào)",
                            derivatives: [
                                { word: "attendance (n)", ipa: "/əˈten.dəns/", mean: "Sự chuyên cần (出勤 chūqín)" },
                                { word: "attention (n)", ipa: "/əˈten.ʃən/", mean: "Sự chú ý (注意 zhùyì)" },
                                { word: "attentive (adj)", ipa: "/əˈten.tɪv/", mean: "Chăm chú (专心的 zhuānxīn)" }
                            ],
                            recognitionSign: "attend + Danh từ = tham dự; attend to = chú ý xử lý.",
                            example: { en: "I will attend the meeting tomorrow.", zh: "我明天将参加会议。", pinyin: "Wǒ míngtiān jiāng cānjiā huìyì.", vn: "Tôi sẽ tham dự cuộc họp vào ngày mai.", grammarNote: "'Ngày mai (明天)' đặt trước động từ trong tiếng Trung." }
                        },
                        {
                            en: "extend", ipa: "/ɪkˈstend/", readTip: "ịch - STÉN - đ", pos: "Verb",
                            morphemes: { prefix: "ex- (ra ngoài)", root: "tend (kéo dài)", suffix: "" },
                            vn: "Mở rộng, kéo dài, gia hạn", zh: "延长", pinyin: "yáncháng",
                            hanziDeconstruct: "延 (Diên: kéo dài) + 长 (Trường: dài)",
                            derivatives: [
                                { word: "extension (n)", ipa: "/ɪkˈsten.ʃən/", mean: "Sự mở rộng, tiện ích (扩展 kuòzhǎn)" },
                                { word: "extensive (adj)", ipa: "/ɪkˈsten.sɪv/", mean: "Rộng lớn, sâu rộng (广泛的 guǎngfàn)" }
                            ],
                            recognitionSign: "Dùng khi kéo dài thời hạn (extend deadline) hoặc không gian.",
                            example: { en: "Can we extend the deadline?", zh: "我们可以延长截止日期吗？", pinyin: "Wǒmen kěyǐ yáncháng jiézhǐ rìqī ma?", vn: "Chúng ta có thể gia hạn hạn chót không?", grammarNote: "Thêm '吗 (ma)' ở cuối câu để tạo câu hỏi Có/Không." }
                        },
                        {
                            en: "intention", ipa: "/ɪnˈten.ʃən/", readTip: "ìn - TÉN - sần", pos: "Noun",
                            morphemes: { prefix: "in- (vào trong)", root: "tent (hướng tâm)", suffix: "-ion (Danh từ)" },
                            vn: "Ý định, mục đích", zh: "意图", pinyin: "yìtú",
                            hanziDeconstruct: "意 (Ý nghĩ, bộ Tâm 心) + 图 (Mưu tính)",
                            derivatives: [
                                { word: "intend (v)", ipa: "/ɪnˈtend/", mean: "Dự định (打算 dǎsuàn)" },
                                { word: "intentional (adj)", ipa: "/ɪnˈten.ʃən.əl/", mean: "Cố ý (故意的 gùyì de)" }
                            ],
                            recognitionSign: "have no intention of V-ing = không có ý định làm gì.",
                            example: { en: "He has good intentions.", zh: "他有好意。", pinyin: "Tā yǒu hǎoyì.", vn: "Anh ấy có ý tốt.", grammarNote: "Cấu trúc SVO khớp hoàn toàn ở cả 3 ngôn ngữ." }
                        },
                        {
                            en: "pretend", ipa: "/prɪˈtend/", readTip: "prì - TÉN - đ", pos: "Verb",
                            morphemes: { prefix: "pre- (trước mặt)", root: "tend (căng màn)", suffix: "" },
                            vn: "Giả vờ, làm bộ", zh: "假装", pinyin: "jiǎzhuāng",
                            hanziDeconstruct: "假 (Giả, bộ Nhân 亻) + 装 (Hóa trang)",
                            derivatives: [
                                { word: "pretense (n)", ipa: "/prɪˈtens/", mean: "Sự giả bộ, cái cớ (借口 jièkǒu)" }
                            ],
                            recognitionSign: "pretend + to V (giả vờ làm gì).",
                            example: { en: "Don't pretend to sleep.", zh: "别假装睡觉。", pinyin: "Bié jiǎzhuāng shuìjiào.", vn: "Đừng giả vờ ngủ nữa.", grammarNote: "Chữ '别 (Bié)' = 'Don't' (Đừng)." }
                        },
                        {
                            en: "intense", ipa: "/ɪnˈtens/", readTip: "ìn - TÉN - s", pos: "Adjective",
                            morphemes: { prefix: "in- (nhấn sâu)", root: "tens (căng cực độ)", suffix: "" },
                            vn: "Mãnh liệt, căng thẳng", zh: "激烈的", pinyin: "jīliè de",
                            hanziDeconstruct: "激 (Nước xiết 氵) + 烈 (Lửa mạnh 灬)",
                            derivatives: [
                                { word: "intensity (n)", ipa: "/ɪnˈten.sə.ti/", mean: "Cường độ (强度 qiángdù)" },
                                { word: "tension (n)", ipa: "/ˈten.ʃən/", mean: "Sự căng thẳng (紧张 jǐnzhāng)" }
                            ],
                            recognitionSign: "intense (cảm xúc/nhiệt độ mạnh) ≠ intensive (chuyên sâu).",
                            example: { en: "The match was very intense.", zh: "比赛非常激烈。", pinyin: "Bǐsài fēicháng jīliè.", vn: "Trận đấu vô cùng kịch liệt.", grammarNote: "Dùng '非常 (fēicháng)' nối Chủ ngữ với Tính từ." }
                        }
                    ]
                },
                {
                    id: "spect", rootCode: "-SPECT- / -SPEC-", origin: "Latin: specere",
                    coreMeaningVN: "Nhìn, quan sát, xem xét",
                    coreHanzi: "看 (Khán: nhìn) / 视 (Thị: xem) / 观 (Quan: quan sát)",
                    tip: "Mọi từ có -spect- đều dùng đôi mắt để quan sát theo hướng của tiền tố.",
                    words: [
                        {
                            en: "inspect", ipa: "/ɪnˈspekt/", readTip: "ìn - SPÉC - t", pos: "Verb",
                            morphemes: { prefix: "in- (vào trong)", root: "spect (nhìn soi)", suffix: "" },
                            vn: "Thanh tra, kiểm tra kỹ", zh: "检查", pinyin: "jiǎnchá",
                            hanziDeconstruct: "检 (Kiểm, bộ Mộc 木) + 查 (Tra xét)",
                            derivatives: [
                                { word: "inspection (n)", ipa: "/ɪnˈspek.ʃən/", mean: "Sự thanh tra (检查 jiǎnchá)" },
                                { word: "inspector (n)", ipa: "/ɪnˈspek.tər/", mean: "Thanh tra viên (检查员)" }
                            ],
                            recognitionSign: "Nhìn sâu vào bên trong để tìm lỗi kỹ thuật hoặc an toàn.",
                            example: { en: "They inspect the factory every week.", zh: "他们每周检查工厂。", pinyin: "Tāmen měi zhōu jiǎnchá gōngchǎng.", vn: "Họ kiểm tra nhà máy mỗi tuần.", grammarNote: "'Mỗi tuần (每周)' đứng trước động từ." }
                        },
                        {
                            en: "respect", ipa: "/rɪˈspekt/", readTip: "rì - SPÉC - t", pos: "Verb / Noun",
                            morphemes: { prefix: "re- (ngoái lại)", root: "spect (nhìn)", suffix: "" },
                            vn: "Tôn trọng, kính trọng", zh: "尊重", pinyin: "zūnzhòng",
                            hanziDeconstruct: "尊 (Tôn quý) + 重 (Coi trọng)",
                            derivatives: [
                                { word: "respectful (adj)", ipa: "/rɪˈspekt.fəl/", mean: "Lễ phép (有礼貌的)" },
                                { word: "respectable (adj)", ipa: "/rɪˈspek.tə.bəl/", mean: "Đáng kính (值得尊敬的)" }
                            ],
                            recognitionSign: "respectful (mình lễ phép) ≠ respectable (họ đáng kính).",
                            example: { en: "We must respect the law.", zh: "我们必须尊重法律。", pinyin: "Wǒmen bìxū zūnzhòng fǎlǜ.", vn: "Chúng ta phải tôn trọng pháp luật.", grammarNote: "must = 必须 (bìxū - tất tu)." }
                        },
                        {
                            en: "prospect", ipa: "/ˈprɒs.pekt/", readTip: "PRÓ - spẹc - t", pos: "Noun",
                            morphemes: { prefix: "pro- (về trước)", root: "spect (nhìn)", suffix: "" },
                            vn: "Triển vọng, viễn cảnh", zh: "前景", pinyin: "qiánjǐng",
                            hanziDeconstruct: "前 (Tiền: phía trước = pro) + 景 (Cảnh nhìn = spect)",
                            derivatives: [
                                { word: "perspective (n)", ipa: "/pəˈspek.tɪv/", mean: "Góc nhìn, quan điểm (视角 shìjiǎo)" },
                                { word: "spectator (n)", ipa: "/spekˈteɪ.tər/", mean: "Khán giả (观众 guānzhòng)" }
                            ],
                            recognitionSign: "pro (前) + spect (景) = 前景 (Triển vọng tương lai).",
                            example: { en: "This job has good prospects.", zh: "这份工作有很好的前景。", pinyin: "Zhè fèn gōngzuò yǒu hěn hǎo de qiánjǐng.", vn: "Công việc này có triển vọng rất tốt.", grammarNote: "Lượng từ của công việc là '份 (fèn)'." }
                        }
                    ]
                },
                {
                    id: "port", rootCode: "-PORT-", origin: "Latin: portare",
                    coreMeaningVN: "Mang, vác, vận chuyển qua cảng",
                    coreHanzi: "运 (Vận chuyển) / 口 (Cửa cảng) / 携 (Mang theo)",
                    tip: "Gốc 'port' là bến cảng nơi tàu bè chở hàng hóa ra vào.",
                    words: [
                        {
                            en: "import", ipa: "/ɪmˈpɔːt/", readTip: "ìm - PÓT", pos: "Verb / Noun",
                            morphemes: { prefix: "im- (vào trong)", root: "port (chở)", suffix: "" },
                            vn: "Nhập khẩu", zh: "进口", pinyin: "jìnkǒu",
                            hanziDeconstruct: "进 (Tiến vào = im-) + 口 (Cửa cảng = port)",
                            derivatives: [
                                { word: "export (v/n)", ipa: "/ɪkˈspɔːt/", mean: "Xuất khẩu (出口 chūkǒu)" },
                                { word: "importer (n)", ipa: "/ɪmˈpɔː.tər/", mean: "Nhà nhập khẩu (进口商)" }
                            ],
                            recognitionSign: "im- (进) ↔ ex- (出). Khớp từng mảnh ghép Anh - Trung!",
                            example: { en: "Vietnam exports rice to the world.", zh: "越南向世界出口大米。", pinyin: "Yuènán xiàng shìjiè chūkǒu dàmǐ.", vn: "Việt Nam xuất khẩu gạo ra thế giới.", grammarNote: "'Ra thế giới (向世界)' đặt trước động từ 'xuất khẩu'." }
                        },
                        {
                            en: "transport", ipa: "/trænsˈpɔːt/", readTip: "tràn - SPÓT", pos: "Verb / Noun",
                            morphemes: { prefix: "trans- (băng qua)", root: "port (chở)", suffix: "" },
                            vn: "Vận chuyển, giao thông", zh: "运输", pinyin: "yùnshū",
                            hanziDeconstruct: "运 (Vận chuyển 辶) + 输 (Đưa đi)",
                            derivatives: [
                                { word: "portable (adj)", ipa: "/ˈpɔː.tə.bəl/", mean: "Xách tay, di động (便携式的)" },
                                { word: "support (v/n)", ipa: "/səˈpɔːt/", mean: "Ủng hộ, nâng đỡ (支持 zhīchí)" }
                            ],
                            recognitionSign: "trans- = xuyên qua; -able = có thể mang đi (portable).",
                            example: { en: "I need a portable computer.", zh: "我需要一台便携式电脑。", pinyin: "Wǒ xūyào yī tái biànxiéshì diànnǎo.", vn: "Tôi cần một chiếc máy tính xách tay.", grammarNote: "Lượng từ cho máy móc/máy tính là '台 (tái)'." }
                        }
                    ]
                },
                {
                    id: "ject", rootCode: "-JECT-", origin: "Latin: jacere",
                    coreMeaningVN: "Ném, phóng, bắn, đẩy đi",
                    coreHanzi: "射 (Xạ: bắn/phóng) / 投 (Đầu: ném) / 拒 (Cự: đẩy)",
                    tip: "Cứ thấy '-ject-' là có một lực ném hoặc đẩy mạnh theo hướng tiền tố.",
                    words: [
                        {
                            en: "reject", ipa: "/rɪˈdʒekt/", readTip: "rì - CHÉC - t", pos: "Verb",
                            morphemes: { prefix: "re- (ngược lại)", root: "ject (ném trả)", suffix: "" },
                            vn: "Từ chối, bác bỏ", zh: "拒绝", pinyin: "jùjué",
                            hanziDeconstruct: "拒 (Dùng tay 扌 đẩy ra) + 绝 (Cắt đứt)",
                            derivatives: [
                                { word: "rejection (n)", ipa: "/rɪˈdʒek.ʃən/", mean: "Sự từ chối (拒绝 jùjué)" }
                            ],
                            recognitionSign: "reject + Noun/V-ing (không dùng reject to V).",
                            example: { en: "She rejected his invitation.", zh: "她拒绝了他的邀请。", pinyin: "Tā jùjuéle tā de yāoqǐng.", vn: "Cô ấy đã từ chối lời mời của anh ta.", grammarNote: "Thêm '了' sau động từ chỉ hành động đã hoàn tất." }
                        },
                        {
                            en: "inject", ipa: "/ɪnˈdʒekt/", readTip: "ìn - CHÉC - t", pos: "Verb",
                            morphemes: { prefix: "in- (vào trong)", root: "ject (bơm/bắn)", suffix: "" },
                            vn: "Tiêm, bơm vào", zh: "注射", pinyin: "zhùshè",
                            hanziDeconstruct: "注 (Rót nước 氵 vào) + 射 (Bắn vào)",
                            derivatives: [
                                { word: "injection (n)", ipa: "/ɪnˈdʒek.ʃən/", mean: "Mũi tiêm (注射 zhùshè)" },
                                { word: "project (n/v)", ipa: "/ˈprɒdʒ.ekt/", mean: "Dự án / Chiếu ra trước (项目 xiàngmù)" }
                            ],
                            recognitionSign: "inject (bơm vào) ↔ eject (đẩy/phóng ra ngoài).",
                            example: { en: "This project is very important.", zh: "这个项目非常重要。", pinyin: "Zhège xiàngmù fēicháng zhòngyào.", vn: "Dự án này vô cùng quan trọng.", grammarNote: "Cấu trúc Chủ ngữ + 非常 + Tính từ." }
                        }
                    ]
                },
                {
                    id: "dict", rootCode: "-DICT-", origin: "Latin: dicere",
                    coreMeaningVN: "Nói, tuyên bố, ra lệnh",
                    coreHanzi: "言 / 讠(Ngôn: lời nói) / 说 (Thuyết: nói)",
                    tip: "Nhớ từ Dictionary (Từ điển). Mọi từ có '-dict-' đều liên quan đến lời nói!",
                    words: [
                        {
                            en: "predict", ipa: "/prɪˈdɪkt/", readTip: "prì - ĐÍCH - t", pos: "Verb",
                            morphemes: { prefix: "pre- (trước)", root: "dict (nói)", suffix: "" },
                            vn: "Dự đoán, tiên đoán", zh: "预测", pinyin: "yùcè",
                            hanziDeconstruct: "预 (Dự: trước = pre-) + 测 (Đo lường/đoán)",
                            derivatives: [
                                { word: "prediction (n)", ipa: "/prɪˈdɪk.ʃən/", mean: "Lời dự đoán (预测 yùcè)" },
                                { word: "predictable (adj)", ipa: "/prɪˈdɪk.tə.bəl/", mean: "Có thể đoán trước (可预测的)" }
                            ],
                            recognitionSign: "pre- (trước) + dict (nói) = nói trước tương lai.",
                            example: { en: "No one can predict the future.", zh: "没有人能预测未来。", pinyin: "Méiyǒu rén néng yùcè wèilái.", vn: "Không ai có thể dự đoán tương lai.", grammarNote: "没有人 (Méiyǒu rén) = No one (Không có ai)." }
                        },
                        {
                            en: "contradict", ipa: "/ˌkɒn.trəˈdɪkt/", readTip: "còn - chờ - ĐÍCH - t", pos: "Verb",
                            morphemes: { prefix: "contra- (ngược lại)", root: "dict (nói)", suffix: "" },
                            vn: "Mâu thuẫn, phản bác", zh: "反驳", pinyin: "fǎnbó",
                            hanziDeconstruct: "反 (Phản: ngược lại) + 驳 (Bác bỏ)",
                            derivatives: [
                                { word: "contradiction (n)", ipa: "/ˌkɒn.trəˈdɪk.ʃən/", mean: "Sự mâu thuẫn (矛盾 máodùn)" },
                                { word: "dictate (v)", ipa: "/dɪkˈteɪt/", mean: "Đọc chính tả, ra lệnh (口述 / 命令)" }
                            ],
                            recognitionSign: "contra- luôn mang nghĩa chống lại/ngược lại.",
                            example: { en: "Don't contradict your boss.", zh: "不要反驳你的老板。", pinyin: "Bùyào fǎnbó nǐ de lǎobǎn.", vn: "Đừng phản bác lại sếp của bạn.", grammarNote: "不要 (Bùyào) = Don't." }
                        }
                    ]
                },
                {
                    id: "tract", rootCode: "-TRACT-", origin: "Latin: trahere",
                    coreMeaningVN: "Kéo, lôi cuốn, rút ra (Pull / Draw)",
                    coreHanzi: "引 (Dẫn: kéo về) / 抽 (Trừu: rút ra) / 拖 (Đà: kéo lê)",
                    tip: "Nhớ chiếc máy kéo (Tractor). Gốc '-tract-' là dùng lực kéo về một phía!",
                    words: [
                        {
                            en: "attract", ipa: "/əˈtrækt/", readTip: "ờ - TRÁC - t", pos: "Verb",
                            morphemes: { prefix: "at- (về phía)", root: "tract (kéo)", suffix: "" },
                            vn: "Thu hút, hấp dẫn", zh: "吸引", pinyin: "xīyǐn",
                            hanziDeconstruct: "吸 (Hấp: hít vào 口) + 引 (Dẫn: kéo cung 弓)",
                            derivatives: [
                                { word: "attraction (n)", ipa: "/əˈtræk.ʃən/", mean: "Sự thu hút (吸引力)" },
                                { word: "attractive (adj)", ipa: "/əˈtræk.tɪv/", mean: "Hấp dẫn, quyến rũ (有吸引力的)" }
                            ],
                            recognitionSign: "Kéo ánh nhìn của người khác về phía mình = Thu hút.",
                            example: { en: "The city attracts millions of tourists.", zh: "这座城市吸引了数百万游客。", pinyin: "Zhè zuò chéngshì xīyǐnle shù bǎi wàn yóukè.", vn: "Thành phố này thu hút hàng triệu du khách.", grammarNote: "Lượng từ cho thành phố/tòa nhà lớn là '座 (zuò)'." }
                        },
                        {
                            en: "distract", ipa: "/dɪˈstrækt/", readTip: "đì - STRÁC - t", pos: "Verb",
                            morphemes: { prefix: "dis- (ra xa)", root: "tract (kéo tâm trí)", suffix: "" },
                            vn: "Làm xao nhãng, phân tâm", zh: "分心", pinyin: "fēnxīn",
                            hanziDeconstruct: "分 (Phân: chia cắt = dis-) + 心 (Tâm: sự tập trung)",
                            derivatives: [
                                { word: "distraction (n)", ipa: "/dɪˈstræk.ʃən/", mean: "Sự xao nhãng (分心之事)" },
                                { word: "extract (v/n)", ipa: "/ɪkˈstrækt/", mean: "Chiết xuất, rút ra (提取 tíqǔ)" },
                                { word: "contract (n/v)", ipa: "/ˈkɒn.trækt/", mean: "Hợp đồng / Co rút lại (合同 hétóng)" }
                            ],
                            recognitionSign: "dis- (kéo rời ra) ↔ at- (kéo lại gần).",
                            example: { en: "Noise can distract you from work.", zh: "噪音会让你工作分心。", pinyin: "Zàoyīn huì ràng nǐ gōngzuò fēnxīn.", vn: "Tiếng ồn có thể làm bạn xao nhãng công việc.", grammarNote: "Cấu trúc '让 (ràng) + Ai đó + Làm gì' = khiến ai làm gì." }
                        }
                    ]
                },
                {
                    id: "press", rootCode: "-PRESS-", origin: "Latin: premere",
                    coreMeaningVN: "Ấn, ép, đè, nén (Push / Squeeze)",
                    coreHanzi: "压 (Áp: đè nén) / 表 (Biểu: bày tỏ ra) / 印 (Ấn: in)",
                    tip: "Giống như bấm nút (press a button) hoặc ép trái cây.",
                    words: [
                        {
                            en: "express", ipa: "/ɪkˈspres/", readTip: "ịch - SPRÉS", pos: "Verb / Adj",
                            morphemes: { prefix: "ex- (ra ngoài)", root: "press (ép/đẩy)", suffix: "" },
                            vn: "Bày tỏ, biểu đạt / Tốc hành", zh: "表达", pinyin: "biǎodá",
                            hanziDeconstruct: "表 (Biểu: bộc lộ ra ngoài) + 达 (Đạt: truyền tới 辶)",
                            derivatives: [
                                { word: "expression (n)", ipa: "/ɪkˈspreʃ.ən/", mean: "Sự biểu đạt, biểu cảm (表情 / 表达)" },
                                { word: "expressive (adj)", ipa: "/ɪkˈspres.ɪv/", mean: "Giàu biểu cảm (富有表现力的)" }
                            ],
                            recognitionSign: "Ép suy nghĩ từ trong lòng ra ngoài = Bày tỏ (express feelings).",
                            example: { en: "Music helps me express my feelings.", zh: "音乐帮助我表达感情。", pinyin: "Yīnyuè bāngzhù wǒ biǎodá gǎnqíng.", vn: "Âm nhạc giúp tôi bày tỏ cảm xúc.", grammarNote: "Cấu trúc SVO tương đồng hoàn toàn." }
                        },
                        {
                            en: "impress", ipa: "/ɪmˈpres/", readTip: "ìm - PRÉS", pos: "Verb",
                            morphemes: { prefix: "im- (vào trong)", root: "press (in dấu)", suffix: "" },
                            vn: "Gây ấn tượng sâu sắc", zh: "留下印象", pinyin: "liúxià yìnxiàng",
                            hanziDeconstruct: "印 (Ấn: đóng dấu vào = im-press) + 象 (Tượng: hình ảnh)",
                            derivatives: [
                                { word: "impression (n)", ipa: "/ɪmˈpreʃ.ən/", mean: "Ấn tượng (印象 yìnxiàng)" },
                                { word: "impressive (adj)", ipa: "/ɪmˈpres.ɪv/", mean: "Đầy ấn tượng (令人印象深刻的)" },
                                { word: "pressure (n)", ipa: "/ˈpreʃ.ər/", mean: "Áp lực (压力 yālì)" }
                            ],
                            recognitionSign: "Chữ Hán '印象 (Ấn tượng)' chính là dịch từng chữ của 'im-press-ion'!",
                            example: { en: "His fluency impressed everyone.", zh: "他的流利给每个人留下了印象。", pinyin: "Tā de liúlì gěi měigèrén liúxiàle yìnxiàng.", vn: "Sự lưu loát của anh ấy để lại ấn tượng cho mọi người.", grammarNote: "Cụm '给 + Ai + 留下印象'." }
                        }
                    ]
                },
                {
                    id: "struct", rootCode: "-STRUCT-", origin: "Latin: struere",
                    coreMeaningVN: "Xây dựng, lắp ghép, sắp xếp (Build)",
                    coreHanzi: "建 (Kiến: xây dựng) / 构 (Cấu: kết cấu) / 造 (Tạo)",
                    tip: "Mọi từ có '-struct-' đều như những viên gạch xếp chồng lên nhau.",
                    words: [
                        {
                            en: "construct", ipa: "/kənˈstrʌkt/", readTip: "cần - STRẮC - t", pos: "Verb",
                            morphemes: { prefix: "con- (cùng nhau)", root: "struct (xây)", suffix: "" },
                            vn: "Xây dựng, kiến tạo", zh: "建设", pinyin: "jiànshè",
                            hanziDeconstruct: "建 (Kiến: dựng lên) + 设 (Thiết: sắp đặt 讠)",
                            derivatives: [
                                { word: "construction (n)", ipa: "/kənˈstrʌk.ʃən/", mean: "Công trình xây dựng (建筑 jiànzhù)" },
                                { word: "structure (n)", ipa: "/ˈstrʌk.tʃər/", mean: "Cấu trúc, kết cấu (结构 jiégòu)" }
                            ],
                            recognitionSign: "Ghép các vật liệu lại cùng nhau (con-) để xây lên (struct).",
                            example: { en: "We need constructive feedback.", zh: "我们需要建设性的反馈。", pinyin: "Wǒmen xūyào jiànshèxìng de fǎnkuì.", vn: "Chúng tôi cần những phản hồi mang tính xây dựng.", grammarNote: "Hậu tố '性 (tính)' tương đương đuôi '-ive'." }
                        },
                        {
                            en: "instruct", ipa: "/ɪnˈstrʌkt/", readTip: "ìn - STRẮC - t", pos: "Verb",
                            morphemes: { prefix: "in- (vào tâm trí)", root: "struct (xây kiến thức)", suffix: "" },
                            vn: "Hướng dẫn, giảng dạy", zh: "指导", pinyin: "zhǐdǎo",
                            hanziDeconstruct: "指 (Chỉ tay 扌) + 导 (Đạo: dẫn đường)",
                            derivatives: [
                                { word: "instruction (n)", ipa: "/ɪnˈstrʌk.ʃən/", mean: "Lời hướng dẫn (说明 / 指示)" },
                                { word: "instructor (n)", ipa: "/ɪnˈstrʌk.tər/", mean: "Giảng viên, người hướng dẫn (教练)" }
                            ],
                            recognitionSign: "Xây dựng kiến thức vào bên trong người học = Hướng dẫn.",
                            example: { en: "Read the instructions carefully.", zh: "请仔细阅读说明书。", pinyin: "Qǐng zǐxì yuèdú shuōmíngshū.", vn: "Hãy đọc kỹ hướng dẫn sử dụng.", grammarNote: "Trạng từ '仔细 (kỹ lưỡng)' đặt trước động từ '阅读 (đọc)'." }
                        }
                    ]
                },
                {
                    id: "duct", rootCode: "-DUC- / -DUCT-", origin: "Latin: ducere",
                    coreMeaningVN: "Dẫn dắt, chỉ huy, đưa đi (Lead)",
                    coreHanzi: "导 (Đạo: dẫn đường) / 引 (Dẫn) / 产 (Sản: sinh ra)",
                    tip: "Người dẫn đầu đoàn gọi là Conductor (nhạc trưởng/người soát vé).",
                    words: [
                        {
                            en: "introduce", ipa: "/ˌɪn.trəˈdjuːs/", readTip: "ìn - trờ - ĐIÚS", pos: "Verb",
                            morphemes: { prefix: "intro- (vào trong)", root: "duce (dẫn vào)", suffix: "" },
                            vn: "Giới thiệu, đưa vào", zh: "介绍", pinyin: "jièshào",
                            hanziDeconstruct: "介 (Giới: cầu nối) + 绍 (Thiệu: nối tiếp 纟)",
                            derivatives: [
                                { word: "introduction (n)", ipa: "/ˌɪn.trəˈdʌk.ʃən/", mean: "Lời giới thiệu (介绍 jièshào)" }
                            ],
                            recognitionSign: "Dẫn một người mới bước vào vòng tròn quen biết = Giới thiệu.",
                            example: { en: "Let me introduce myself.", zh: "让我自我介绍一下。", pinyin: "Ràng wǒ zìwǒ jièshào yīxià.", vn: "Hãy để tôi tự giới thiệu bản thân một chút.", grammarNote: "Thêm '一下 (một chút)' sau động từ giúp câu nói tự nhiên." }
                        },
                        {
                            en: "produce", ipa: "/prəˈdjuːs/", readTip: "prờ - ĐIÚS", pos: "Verb",
                            morphemes: { prefix: "pro- (ra trước)", root: "duce (đưa ra)", suffix: "" },
                            vn: "Sản xuất, tạo ra", zh: "生产", pinyin: "shēngchǎn",
                            hanziDeconstruct: "生 (Sinh: nảy sinh) + 产 (Sản: tạo ra)",
                            derivatives: [
                                { word: "product (n)", ipa: "/ˈprɒd.ʌkt/", mean: "Sản phẩm (产品 chǎnpǐn)" },
                                { word: "productive (adj)", ipa: "/prəˈdʌk.tɪv/", mean: "Năng suất cao (高效的 gāoxiào)" },
                                { word: "reduce (v)", ipa: "/rɪˈdjuːs/", mean: "Cắt giảm (减少 jiǎnshǎo)" }
                            ],
                            recognitionSign: "Đưa một thứ mới ra phía trước (pro-) = Sản xuất.",
                            example: { en: "We had a productive meeting today.", zh: "我们今天开了一个高效的会。", pinyin: "Wǒmen jīntiān kāile yīgè gāoxiào de huì.", vn: "Hôm nay chúng tôi đã có một cuộc họp hiệu quả.", grammarNote: "'Hôm nay (今天)' đứng ngay sau chủ ngữ." }
                        }
                    ]
                },
                {
                    id: "script", rootCode: "-SCRIB- / -SCRIPT-", origin: "Latin: scribere",
                    coreMeaningVN: "Viết, ghi chép, khắc chữ (Write)",
                    coreHanzi: "写 (Tả: viết) / 记 (Ký: ghi chép) / 本 (Bản)",
                    tip: "Động từ có đuôi '-scribe', sang Danh từ/Tính từ đổi thành '-script-'.",
                    words: [
                        {
                            en: "describe", ipa: "/dɪˈskraɪb/", readTip: "đì - SKRAI - b", pos: "Verb",
                            morphemes: { prefix: "de- (xuống giấy)", root: "scribe (viết)", suffix: "" },
                            vn: "Miêu tả, mô tả", zh: "描述", pinyin: "miáoshù",
                            hanziDeconstruct: "描 (Miêu: phác họa bằng tay 扌) + 述 (Thuật: kể lại 辶)",
                            derivatives: [
                                { word: "description (n)", ipa: "/dɪˈskrɪp.ʃən/", mean: "Sự mô tả (描述 miáoshù)" }
                            ],
                            recognitionSign: "de-scribe (v) ➔ de-scrip-tion (n).",
                            example: { en: "Can you describe what happened?", zh: "你能描述一下发生了什么吗？", pinyin: "Nǐ néng miáoshù yīxià fāshēngle shénme ma?", vn: "Bạn có thể mô tả những gì đã xảy ra không?", grammarNote: "Cấu trúc '你能...吗？'." }
                        },
                        {
                            en: "subscribe", ipa: "/səbˈskraɪb/", readTip: "sập - SKRAI - b", pos: "Verb",
                            morphemes: { prefix: "sub- (ở dưới)", root: "scribe (ký tên)", suffix: "" },
                            vn: "Đăng ký theo dõi", zh: "订阅", pinyin: "dìngyuè",
                            hanziDeconstruct: "订 (Đặt trước, bộ Ngôn 讠) + 阅 (Duyệt đọc 门)",
                            derivatives: [
                                { word: "subscription (n)", ipa: "/səbˈskrɪp.ʃən/", mean: "Gói thuê bao (订阅 dìngyuè)" },
                                { word: "subscriber (n)", ipa: "/səbˈskraɪ.bər/", mean: "Người đăng ký (订阅者)" }
                            ],
                            recognitionSign: "Ký tên (scribe) ở dưới tờ đơn (sub-) = Đăng ký.",
                            example: { en: "Subscribe to our channel.", zh: "订阅我们的频道。", pinyin: "Dìngyuè wǒmen de píndào.", vn: "Hãy đăng ký kênh của chúng tôi.", grammarNote: "Cấu trúc mệnh lệnh VO." }
                        }
                    ]
                }
            ];
