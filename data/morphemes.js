(function () {
// =========================================================================
// LINGUAMORPH STUDIO · DATA: MORPHEMES (GIẢI NGHĨA 3 MẢNH ĐỜI THƯỜNG)
// =========================================================================
const EVERYDAY_PREFIXES = [
            { keys: ['on'], code: 'on-', plain: 'Dính lên trên bề mặt, chạm vào để kết nối, hoặc tiếp tục chạy.', ex: 'put on (đặt dính lên người = mặc vào), turn on (nối nguồn = bật)', zh: '上 / 开' },
            { keys: ['off'], code: 'off-', plain: 'Tách rời khỏi bề mặt, ngắt kết nối, hoặc rời đi chỗ khác.', ex: 'take off (nhấc tách khỏi mặt đất = cất cánh / cởi ra), turn off (ngắt nguồn = tắt)', zh: '离 / 关' },
            { keys: ['in', 'im', 'intro'], code: 'in- / im-', plain: 'Đẩy vào bên trong một cái hộp, hoặc đi sâu vào trong.', ex: 'import (chở vào cảng = nhập khẩu), inject (bơm thẳng vào = tiêm)', zh: '进 / 入' },
            { keys: ['ex', 'e'], code: 'ex- / e-', plain: 'Đẩy từ bên trong thoát ra ngoài, kéo dãn ra xa.', ex: 'export (chở ra khỏi cảng = xuất khẩu), extend (kéo dãn ra = mở rộng)', zh: '出 / 外' },
            { keys: ['re'], code: 're-', plain: 'Quay ngược lại, làm thêm một vòng nữa, hoặc đẩy trả về.', ex: 'reject (ném ngược trả lại = từ chối), respect (ngoái nhìn lại = tôn trọng)', zh: '回 / 反' },
            { keys: ['pre', 'pro'], code: 'pre- / pro-', plain: 'Đi trước một bước, hoặc đưa thẳng ra phía trước mặt.', ex: 'predict (nói trước khi xảy ra = dự đoán), prospect (nhìn về trước = triển vọng)', zh: '前 / 预' },
            { keys: ['sub', 'sup'], code: 'sub- / sup-', plain: 'Nằm ở phía dưới, hoặc dùng tay đỡ từ bên dưới lên.', ex: 'subscribe (ký tên dưới tờ đơn = đăng ký), support (đỡ từ dưới lên = ủng hộ)', zh: '下 / 支' },
            { keys: ['trans'], code: 'trans-', plain: 'Băng ngang từ bờ bên này sang hẳn bờ bên kia.', ex: 'transport (chở băng qua vùng khác = vận chuyển)', zh: '跨 / 运' },
            { keys: ['de', 'dis'], code: 'de- / dis-', plain: 'Tách rời ra xa, kéo xuống thấp hoặc làm mất tập trung.', ex: 'distract (kéo tâm trí lệch ra xa = phân tâm), describe (viết xuống giấy = miêu tả)', zh: '分 / 下' },
            { keys: ['con', 'com'], code: 'con- / com-', plain: 'Gom nhiều mảnh rời lại dính chặt vào nhau cùng một chỗ.', ex: 'construct (gom gạch xếp cùng nhau = xây dựng)', zh: '共 / 合' },
            { keys: ['at', 'ad'], code: 'at- / ad-', plain: 'Hướng thẳng tới một đích đến cụ thể, dính sát vào mục tiêu.', ex: 'attend (hướng tâm trí tới = tham dự), attract (kéo về phía mình = thu hút)', zh: '向 / 参' },
            { keys: ['contra', 'counter'], code: 'contra-', plain: 'Đi ngược chiều, đâm thẳng vào đối diện để chống lại.', ex: 'contradict (nói ngược lại = phản bác, mâu thuẫn)', zh: '反 / 逆' }
        ];

const EVERYDAY_SUFFIXES = [
            { keys: ['ion', 'tion', 'sion'], code: '-ion / -tion', plain: 'Biến hành động thành tên của sự việc hoặc kết quả (Danh từ).', ex: 'intend (dự định) -> intention (ý định), inspect -> inspection (sự thanh tra)', zh: '名词 (Sự việc)' },
            { keys: ['er', 'or'], code: '-er / -or', plain: 'Chỉ người làm việc đó, hoặc cái máy thực hiện việc đó (Danh từ).', ex: 'inspect -> inspector (người thanh tra), instruct -> instructor (giảng viên)', zh: '者 / 员 (Người)' },
            { keys: ['ive', 'al', 'ful'], code: '-ive / -al / -ful', plain: 'Biến thành đặc điểm, tính chất để mô tả sự vật (Tính từ).', ex: 'attract -> attractive (có sức hút), respect -> respectful (lễ phép)', zh: '的 (Tính chất)' },
            { keys: ['able', 'ible'], code: '-able / -ible', plain: 'Gắn thêm nghĩa "có thể làm được" vào hành động gốc (Tính từ).', ex: 'port (mang vác) -> portable (có thể xách tay mang đi)', zh: '可...的 (Có thể)' },
            { keys: ['ence', 'ance', 'ity'], code: '-ence / -ity', plain: 'Chỉ trạng thái, tình trạng hoặc mức độ của một đặc điểm (Danh từ).', ex: 'intense (căng thẳng) -> intensity (cường độ), attend -> attendance (chuyên cần)', zh: '度 / 性 (Trạng thái)' },
            { keys: ['ly'], code: '-ly', plain: 'Chỉ cách thức làm một việc gì đó như thế nào (Trạng từ).', ex: 'careful (cẩn thận) -> carefully (một cách cẩn thận)', zh: '地 (Cách thức)' }
        ];

const WORKBENCH_PREFIXES = [
            { code: "in- / im-", mean: "Vào trong (Into)", zh: "进 / 入" },
            { code: "ex- / e-", mean: "Ra ngoài (Out)", zh: "出 / 外" },
            { code: "re-", mean: "Lặp lại / Ngược lại (Back)", zh: "回 / 拒" },
            { code: "pre- / pro-", mean: "Trước / Tiến tới (Forward)", zh: "前 / 预" },
            { code: "sub- / sup-", mean: "Ở dưới (Under)", zh: "下 / 支" },
            { code: "trans-", mean: "Băng qua (Across)", zh: "转 / 运" },
            { code: "con- / com-", mean: "Cùng nhau (Together)", zh: "共 / 合" },
            { code: "de- / dis-", mean: "Rời ra / Xuống (Away)", zh: "分 / 离" },
            { code: "at-", mean: "Hướng tới (To)", zh: "向 / 参" },
            { code: "contra-", mean: "Chống lại (Against)", zh: "反 / 矛" }
        ];

const TOP_50_ROOTS = [
            "-tend- (kéo)", "-spect- (nhìn)", "-port- (chở)", "-ject- (ném)", "-dict- (nói)",
            "-tract- (kéo)", "-press- (ép)", "-struct- (xây)", "-duct- (dẫn)", "-script- (viết)",
            "-form- (hình)", "-mit-/-miss- (gửi)", "-pos- (đặt)", "-cept- (bắt)", "-fect- (làm)",
            "-vers- (xoay)", "-vent- (đến)", "-cess- (đi)", "-log- (học thuyết)", "-graph- (vẽ)",
            "-tain- (giữ)", "-vis- (nhìn thấy)", "-sist- (đứng)", "-mov-/-mot- (di chuyển)", "-plic- (gấp)",
            "-clud- (đóng)", "-fer- (mang)", "-cur- (chạy)", "-pel-/-puls- (đẩy)", "-spir- (thở)",
            "-sci- (biết)", "-voc- (gọi)", "-gress- (bước)", "-son- (âm thanh)", "-bio- (sống)",
            "-therm- (nhiệt)", "-chron- (thời gian)", "-auto- (tự)", "-tele- (xa)", "-phon- (âm)",
            "-photo- (ánh sáng)", "-psych- (tâm trí)", "-geo- (đất)", "-tech- (kỹ năng)", "-nat- (sinh ra)",
            "-man- (tay)", "-ped- (chân)", "-mort- (chết)", "-vit- (sống)", "-cred- (tin)"
        ];

window.LM_DATA_MORPHEMES = {
    EVERYDAY_PREFIXES,
    EVERYDAY_SUFFIXES,
    WORKBENCH_PREFIXES,
    TOP_50_ROOTS
};

})();
