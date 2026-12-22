/* NativeCore Data Validator — kiểm tra JSON schema 2.0/2.1 trước khi gộp */
window.NCValidate = (() => {
  'use strict';
  const BUILTIN_SVG = ['on_contact', 'get_transition', 'off_detach', 'take_grasp', 'in_container'];
  const GROUPS = ['preposition', 'verb', 'phrasal_verb', 'adjective', 'noun', 'other'];
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const TOP_KEYS = ['schema_version', 'core_words', 'sentence_frames', 'roleplay_scenarios', 'progress'];
  const str = v => typeof v === 'string' && v.trim().length > 0;

  function check(obj, existing = {}) {
    const errors = [], warnings = [];
    const err = (path, msg) => errors.push(`${path}: ${msg}`);
    const warn = (path, msg) => warnings.push(`${path}: ${msg}`);
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return { errors: ['Gốc JSON phải là một object.'], warnings, stats: {} };
    Object.keys(obj).forEach(k => { if (!TOP_KEYS.includes(k)) warn('gốc', `trường lạ "${k}" sẽ bị bỏ qua.`); });
    ['core_words', 'sentence_frames', 'roleplay_scenarios'].forEach(k => {
      if (obj[k] !== undefined && !Array.isArray(obj[k])) err(k, 'phải là mảng.');
    });
    if (obj.progress !== undefined && (typeof obj.progress !== 'object' || obj.progress === null || Array.isArray(obj.progress))) err('progress', 'phải là object { learned, fav }.');
    if (!['2.0', '2.1', undefined].includes(obj.schema_version)) warn('schema_version', `"${obj.schema_version}" không quen, chỉ hỗ trợ 2.0 / 2.1.`);

    const knownWords = new Set([...(existing.core_words || []), ...((Array.isArray(obj.core_words) ? obj.core_words : []).map(w => w && w.id))]);
    const checkWordIds = (path, ids, required) => {
      if (ids === undefined) { if (required) warn(path, 'thiếu "word_ids" (app sẽ phải đoán từ liên quan, kém chính xác).'); return; }
      if (!Array.isArray(ids) || !ids.length || ids.some(x => !str(x))) return err(path, '"word_ids" phải là mảng id từ lõi, không rỗng.');
      ids.forEach(id => { if (!knownWords.has(id)) warn(path, `word_ids chứa "${id}" chưa có trong dữ liệu.`); });
    };
    const seen = new Set();
    const checkId = (path, id, prefix, kind) => {
      if (!str(id)) return err(path, 'thiếu id.');
      if (!new RegExp(`^${prefix}[a-z0-9_]+$`).test(id)) err(path, `id "${id}" phải dạng ${prefix}<a-z0-9_>.`);
      if (seen.has(id)) err(path, `id "${id}" bị trùng trong cùng gói JSON.`);
      seen.add(id);
      if ((existing[kind] || []).includes(id)) warn(path, `id "${id}" đã có, sẽ bị GHI ĐÈ.`);
    };

    (obj.core_words || []).forEach((w, i) => {
      const p = `core_words[${i}]${w && w.word ? ' (' + w.word + ')' : ''}`;
      if (!w || typeof w !== 'object') return err(p, 'phải là object.');
      checkId(p, w.id, 'word_', 'core_words');
      if (!str(w.word)) err(p, 'thiếu "word".');
      if (!str(w.category)) err(p, 'thiếu "category".');
      if (w.group !== undefined && !GROUPS.includes(w.group)) warn(p, `group "${w.group}" không nằm trong ${GROUPS.join('/')}.`);
      if (w.order !== undefined && !Number.isInteger(w.order)) err(p, '"order" phải là số nguyên.');
      if (w.level !== undefined && !LEVELS.includes(w.level)) warn(p, `level "${w.level}" không hợp lệ.`);
      if (w.tags !== undefined && (!Array.isArray(w.tags) || w.tags.length > 3)) warn(p, '"tags" phải là mảng tối đa 3 phần tử.');
      if (!str(w.ipa) || !/\/.+\//.test(w.ipa)) warn(p, 'ipa nên có dạng /.../.');
      if (!str(w.core_image_concept) || w.core_image_concept.length < 25) warn(p, 'core_image_concept quá ngắn hoặc thiếu.');
      if (!w.custom_svg && !BUILTIN_SVG.includes(w.svg_type)) warn(p, `svg_type "${w.svg_type}" không có hình sẵn và không có custom_svg, sẽ dùng hình mặc định.`);
      if (w.custom_svg !== undefined && !str(w.custom_svg)) err(p, 'custom_svg phải là chuỗi SVG.');
      const br = w.branches;
      if (!Array.isArray(br) || br.length < 3) return err(p, 'cần mảng "branches" có ít nhất 3 phần tử.');
      if (br.length > 6) warn(p, `branches có ${br.length} phần tử, khuyến nghị 4–6.`);
      let phys = 0, abs = 0;
      br.forEach((b, j) => {
        const bp = `${p}.branches[${j}]`;
        if (!b || typeof b !== 'object') return err(bp, 'phải là object.');
        if (b.level === 'physical') phys++; else if (b.level === 'abstract') abs++; else err(bp, 'level phải là physical hoặc abstract.');
        ['chunk', 'example', 'native_logic'].forEach(f => { if (!str(b[f])) err(bp, `thiếu "${f}".`); });
        if (str(b.example) && b.example.trim().split(/\s+/).length < 4) warn(bp, 'example quá ngắn.');
      });
      if (!phys) err(p, 'cần ít nhất 1 branch physical.');
      if (abs < 2) warn(p, 'nên có ít nhất 2 branch abstract.');
    });

    (obj.sentence_frames || []).forEach((f, i) => {
      const p = `sentence_frames[${i}]`;
      if (!f || typeof f !== 'object') return err(p, 'phải là object.');
      checkId(p, f.id, 'frame_', 'sentence_frames');
      checkWordIds(p, f.word_ids, true);
      ['pattern_name', 'structure_display', 'anti_translation_tip'].forEach(k => { if (!str(f[k])) err(p, `thiếu "${k}".`); });
      if (!Array.isArray(f.slots) || f.slots.length < 2) return err(p, 'cần "slots" có ít nhất 2 phần tử.');
      const brackets = (String(f.structure_display || '').match(/\[[^\]]+\]/g) || []).length;
      if (brackets && brackets !== f.slots.length) warn(p, `structure_display có ${brackets} ô nhưng có ${f.slots.length} slots.`);
      f.slots.forEach((s, j) => {
        const sp = `${p}.slots[${j}]`;
        if (!str(s && s.slot_name)) err(sp, 'thiếu slot_name.');
        if (!['opener', 'core', 'variable'].includes(s && s.role)) err(sp, 'role phải là opener/core/variable.');
        if (!Array.isArray(s && s.options) || s.options.length < 2) return err(sp, 'cần ít nhất 2 options.');
        s.options.forEach((o, k) => { if (!str(o && o.text) || !str(o && o.meaning)) err(`${sp}.options[${k}]`, 'cần cả "text" và "meaning".'); });
      });
    });

    (obj.roleplay_scenarios || []).forEach((r, i) => {
      const p = `roleplay_scenarios[${i}]`;
      if (!r || typeof r !== 'object') return err(p, 'phải là object.');
      checkId(p, r.id, 'rp_', 'roleplay_scenarios');
      checkWordIds(p, r.word_ids, true);
      ['title', 'npc_name', 'context'].forEach(k => { if (!str(r[k])) err(p, `thiếu "${k}".`); });
      const d = r.dialogue;
      if (!Array.isArray(d) || d.length < 4) return err(p, 'cần "dialogue" có ít nhất 4 lượt.');
      if (d[0].speaker !== 'native') warn(p, 'lượt đầu nên là native.');
      d.forEach((t, j) => {
        const tp = `${p}.dialogue[${j}]`;
        if (!['native', 'user'].includes(t && t.speaker)) return err(tp, 'speaker phải là native hoặc user.');
        if (!str(t.text)) err(tp, 'thiếu text.');
        if (j > 0 && d[j - 1].speaker === t.speaker) warn(tp, 'hai lượt liên tiếp cùng người nói.');
        if (t.speaker === 'native') {
          if (!str(t.vi)) err(tp, 'lượt native cần "vi".');
        } else {
          if (!str(t.core_cue)) err(tp, 'lượt user cần "core_cue".');
          if (!Array.isArray(t.target_chunks) || !t.target_chunks.length) err(tp, 'lượt user cần "target_chunks".');
          if (!Array.isArray(t.accepted_variations) || !t.accepted_variations.length) warn(tp, 'nên có accepted_variations.');
          const blanks = (String(t.cloze || '').match(/___/g) || []).length;
          if (!blanks) err(tp, 'cloze phải có ít nhất một "___".');
          else if (Array.isArray(t.target_chunks) && t.target_chunks[0]) {
            const need = t.target_chunks[0].trim().split(/\s+/).length;
            if (blanks !== need) warn(tp, `cloze có ${blanks} "___" nhưng chunk "${t.target_chunks[0]}" có ${need} chữ.`);
          }
        }
      });
    });

    return {
      errors, warnings,
      stats: { words: (obj.core_words || []).length, frames: (obj.sentence_frames || []).length, roleplays: (obj.roleplay_scenarios || []).length }
    };
  }

  return { check, BUILTIN_SVG };
})();
