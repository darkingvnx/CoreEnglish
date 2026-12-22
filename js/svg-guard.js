/* NativeCore SVG Guard — làm sạch + chấm điểm custom_svg do AI sinh ra */
window.NCSvg = (() => {
  'use strict';
  const VIEWBOX = '0 0 560 195';
  const W = 560, H = 195;
  const TOKENS = ['bg-canvas','bg-sheet','bg-tint','bg-hover','border-hairline','border-strong','ink-primary','ink-secondary','ink-muted','accent','accent-hover','accent-soft','signal','signal-soft','signal-border','danger','danger-soft'];
  const TAGS = new Set(['svg','g','defs','path','line','rect','circle','ellipse','polyline','polygon','text','tspan','marker','title','desc']);
  const DANGEROUS = new Set(['script','foreignobject','style','image','use','iframe','a','animate','animatetransform','animatemotion','set','link','object','embed']);
  const ATTRS = new Set(('viewbox xmlns fill stroke stroke-width stroke-linecap stroke-linejoin stroke-dasharray stroke-opacity fill-opacity opacity fill-rule ' +
    'd x y x1 x2 y1 y2 cx cy r rx ry width height points transform text-anchor font-size font-weight dominant-baseline dx dy id ' +
    'marker-end marker-start markerwidth markerheight refx refy orient markerunits').split(' '));
  const COLOR_ATTRS = new Set(['fill', 'stroke']);
  const COLOR_OK = new RegExp('^(none|currentcolor|#fff|#ffffff|url\\(#[\\w-]+\\)|var\\(--(' + TOKENS.join('|') + ')\\))$', 'i');

  function parse(str) {
    let src = String(str || '').trim();
    if (!/^<svg[\s>]/i.test(src)) return { error: 'Không bắt đầu bằng thẻ <svg>.' };
    if (!/<svg[^>]*\sxmlns=/i.test(src)) src = src.replace(/^<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"');
    const doc = new DOMParser().parseFromString(src, 'image/svg+xml');
    const err = doc.querySelector('parsererror');
    if (err) return { error: 'SVG sai cú pháp XML: ' + err.textContent.split('\n')[0].slice(0, 140) };
    return { root: doc.documentElement, length: src.length };
  }

  function overlap(a, b) {
    const w = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
    const h = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
    return w > 0 && h > 0 ? w * h : 0;
  }

  function check(str) {
    const issues = [];
    const add = (level, msg) => issues.push({ level, msg });
    const p = parse(str);
    if (p.error) return { status: 'reject', score: 0, svg: '', issues: [{ level: 'error', msg: p.error }] };
    const root = p.root;
    if (p.length > 12000) add('error', `SVG quá nặng (${p.length} ký tự, tối đa 12000).`);
    else if (p.length > 6000) add('warn', `SVG khá nặng (${p.length} ký tự, nên dưới 6000).`);

    /* 1. Làm sạch thẻ và thuộc tính */
    const removed = { tag: new Set(), attr: new Set(), color: 0 };
    Array.from(root.querySelectorAll('*')).forEach(node => {
      const tag = node.localName.toLowerCase();
      if (!TAGS.has(tag)) {
        if (DANGEROUS.has(tag)) add('error', `Thẻ nguy hiểm <${tag}> (đã loại bỏ).`);
        else removed.tag.add(tag);
        node.remove();
      }
    });
    [root, ...root.querySelectorAll('*')].forEach(node => {
      Array.from(node.attributes).forEach(a => {
        const name = a.name.toLowerCase(), val = a.value;
        const lname = name.replace(/^xmlns:.*/, 'xmlns');
        if (name.startsWith('on')) { add('error', `Thuộc tính sự kiện "${a.name}" (đã loại bỏ).`); node.removeAttribute(a.name); return; }
        if (!ATTRS.has(lname)) { removed.attr.add(a.name); node.removeAttribute(a.name); return; }
        if (/javascript:|data:|<|expression\(/i.test(val) || (/url\(/i.test(val) && !/^url\(#[\w-]+\)$/.test(val.trim()))) {
          add('error', `Giá trị thuộc tính "${a.name}" không an toàn (đã loại bỏ).`); node.removeAttribute(a.name); return;
        }
        if (COLOR_ATTRS.has(name) && !COLOR_OK.test(val.trim())) {
          removed.color += 1; node.setAttribute(name, 'var(--ink-muted)');
        }
      });
    });
    if (removed.tag.size) add('warn', `Đã bỏ thẻ không hỗ trợ: ${[...removed.tag].join(', ')}.`);
    if (removed.attr.size) add('warn', `Đã bỏ thuộc tính không hỗ trợ: ${[...removed.attr].join(', ')}.`);
    if (removed.color) add('warn', `${removed.color} màu cứng đã được thay bằng var(--ink-muted) để hợp Sáng/Tối. Chỉ dùng var(--accent), var(--signal)...`);

    /* 2. Khung nhìn */
    root.removeAttribute('width'); root.removeAttribute('height');
    const vb = (root.getAttribute('viewBox') || '').trim().replace(/[ ,]+/g, ' ');
    if (!vb) { root.setAttribute('viewBox', VIEWBOX); add('warn', 'Thiếu viewBox, đã đặt ' + VIEWBOX + '.'); }
    else if (vb !== VIEWBOX) { root.setAttribute('viewBox', VIEWBOX); add('warn', `viewBox "${vb}" khác chuẩn ${VIEWBOX}, đã ép về chuẩn (có thể lệch hình).`); }
    root.setAttribute('fill', root.getAttribute('fill') || 'none');

    /* 3. Đo hình học (cần render thật) */
    const clean = new XMLSerializer().serializeToString(root);
    const host = document.createElement('div');
    host.style.cssText = 'position:absolute;left:-9999px;top:0;width:560px;visibility:hidden;font-family:var(--font-sans);';
    host.innerHTML = clean;
    document.body.appendChild(host);
    try {
      const svg = host.querySelector('svg');
      const texts = Array.from(svg.querySelectorAll('text'));
      const count = svg.querySelectorAll('*').length;
      if (count > 70) add('warn', `Quá nhiều phần tử (${count}), nên dưới 70.`);
      if (!texts.length) add('warn', 'Không có chú thích chữ nào.');
      if (texts.length > 8) add('warn', `Quá nhiều nhãn chữ (${texts.length}), nên tối đa 8.`);
      const boxes = [];
      texts.forEach(t => {
        const label = (t.textContent || '').trim();
        const fs = parseFloat(t.getAttribute('font-size') || '14');
        if (fs < 10 || fs > 20) add('warn', `Cỡ chữ ${fs} của "${label.slice(0, 18)}" ngoài khoảng 10–20.`);
        if (label.length > 42) add('warn', `Nhãn quá dài: "${label.slice(0, 24)}…".`);
        let b; try { b = t.getBBox(); } catch (_) { return; }
        if (b.x < -2 || b.y < -2 || b.x + b.width > W + 2 || b.y + b.height > H + 2) add('warn', `Chữ "${label.slice(0, 18)}" tràn ra ngoài khung.`);
        boxes.push({ label, b });
      });
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        const o = overlap(boxes[i].b, boxes[j].b);
        const small = Math.min(boxes[i].b.width * boxes[i].b.height, boxes[j].b.width * boxes[j].b.height) || 1;
        if (o / small > 0.2) add('warn', `Chữ "${boxes[i].label.slice(0, 14)}" đè lên "${boxes[j].label.slice(0, 14)}".`);
      }
      let all; try { all = svg.getBBox(); } catch (_) { all = null; }
      if (all && all.width) {
        if (all.x < -4 || all.y < -4 || all.x + all.width > W + 4 || all.y + all.height > H + 4) add('warn', 'Hình vẽ tràn ra ngoài khung 560×195.');
        if ((all.width * all.height) / (W * H) < 0.2) add('warn', 'Hình quá nhỏ/trống so với khung.');
      } else add('warn', 'SVG trống hoặc không đo được.');
    } finally { host.remove(); }

    const errors = issues.filter(i => i.level === 'error').length;
    const warns = issues.filter(i => i.level === 'warn').length;
    return {
      status: errors ? 'reject' : warns ? 'warn' : 'pass',
      score: Math.max(0, 100 - errors * 30 - warns * 8),
      svg: errors ? '' : clean,
      issues
    };
  }

  /* Dùng khi hiển thị: trả về SVG sạch hoặc chuỗi rỗng (app tự quay về hình mặc định) */
  function safe(str) {
    const r = check(str);
    return r.status === 'reject' ? '' : r.svg;
  }

  return { check, safe, VIEWBOX, TOKENS };
})();
