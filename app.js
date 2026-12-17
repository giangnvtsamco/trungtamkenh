/* Trung tâm kênh VinFast SAMCO — giao diện. Không chứa token hay mật khẩu: mọi khóa nằm ở Apps Script. */
const API_URL_DEFAULT = 'https://script.google.com/macros/s/AKfycbziiWWpfh4e72g72WWzMWuCXx7_bDIcPt7goKXqEatH9aSc-x9gjeZgtJqqHDVOZEwB/exec';
const LS_API = 'ttk-api', LS_KEY = 'ttk-key';
const KENH = [
  { k: 'Facebook', s: 'Facebook', ic: 'facebook', col: '#0866FF' },
  { k: 'Instagram', s: 'Instagram', ic: 'instagram', col: '#FF0069' },
  { k: 'Threads', s: 'Threads', ic: 'threads', col: '#000000' },
  { k: 'TikTok', s: 'TikTok', ic: 'tiktok', col: '#000000' },
  { k: 'YouTube', s: 'YouTube', ic: 'youtube', col: '#FF0000' }];
const AUTO = ['Facebook', 'Instagram', 'Threads'];
const LINK_TAY = { TikTok: 'https://www.tiktok.com/tiktokstudio/upload', YouTube: 'https://studio.youtube.com/' };
const THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const S = { d: null, tab: 'lich', loc: 'tuong-lai', dloc: 'cho', demo: false, demoRole: 'admin', loading: false, err: '', bc: {}, tuan: 0, tw: null, bl: null, blloc: 'cho', blMo: '', qc: null, qcKy: '7-ngay', qcAct: '' };
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svg = (name, col) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${col || 'currentColor'}" d="${ICONS[name] || ''}"/></svg>`;
const UI = {
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/></svg>'
};
const isAdmin = () => !S.d || S.d.vaiTro !== 'duyet';

/* ---------- thời gian (giờ Việt Nam) ---------- */
const VN = 7 * 3600e3;
function due(r) {
  const d = String(r.ngay).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/), t = String(r.gio).match(/^(\d{1,2}):(\d{2})/);
  return d && t ? Date.UTC(+d[3], +d[2] - 1, +d[1], +t[1], +t[2]) - VN : 0;
}
const vnDay = ms => { const x = new Date(ms + VN); return Date.UTC(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate()) - VN; };
const ddmm = ms => { const x = new Date(ms + VN); return String(x.getUTCDate()).padStart(2, '0') + '/' + String(x.getUTCMonth() + 1).padStart(2, '0'); };
const thu = ms => THU[new Date(ms + VN).getUTCDay()];
function weekStart(ms) { const day = vnDay(ms), w = new Date(day + VN).getUTCDay(); return day - ((w + 6) % 7) * 864e5; }

/* ---------- trạng thái ---------- */
function stInfo(r) {
  const st = r.trangThai, tu = S.d && S.d.tuDong;
  switch (st) {
    case 'Đã đăng': return { c: 'ok', w: 'Đã đăng', long: 'Đã đăng' };
    case 'Đã hẹn tay': return { c: 'ok', w: 'Đã hẹn', long: 'Đã hẹn tay' };
    case 'Chờ đăng':
      if (isGia(r)) return { c: 'bad', w: 'Lệch giá', long: 'Giữ lại: giá không khớp bảng giá website' };
      if (!canAuto(r)) return r.duyet === 'Cần sửa' ? { c: 'bad', w: 'Cần sửa', long: 'Cần sửa theo góp ý, chưa đăng' } : { c: 'hand', w: 'Chờ duyệt', long: 'Chờ duyệt, duyệt xong mới tự đăng' };
      return tu ? { c: 'auto', w: 'Tự đăng', long: 'Chờ tự đăng lúc ' + r.gio } : { c: 'hand', w: 'Chờ bật', long: 'Chờ đăng (tự đăng đang tắt)' };
    case 'Đang xử lý': case 'Đăng ngay': return { c: 'run', w: 'Đang đăng', long: 'Đang đăng' };
    case 'Hẹn tay': return { c: 'hand', w: 'Cần hẹn', long: 'Cần hẹn tay' };
    case 'Lỗi': return { c: 'bad', w: 'Lỗi', long: 'Lỗi' };
    case 'Quá giờ': return { c: 'bad', w: 'Quá giờ', long: 'Quá giờ, chưa đăng' };
    case 'Tạm dừng': return { c: 'off', w: 'Dừng', long: 'Tạm dừng' };
    case 'Chờ nội dung': return { c: 'off', w: 'Chờ clip', long: 'Chờ nội dung' };
    default: return { c: 'off', w: st || '?', long: st || '?' };
  }
}
const isDone = r => r.trangThai === 'Đã đăng' || r.trangThai === 'Đã hẹn tay';
const isSkip = r => r.trangThai === 'Tạm dừng' || r.trangThai === 'Chờ nội dung';
const isBad = r => r.trangThai === 'Lỗi' || r.trangThai === 'Quá giờ';
const isGia = r => r.trangThai === 'Chờ đăng' && /^Lệch giá/.test(r.loi || '');
/* ---------- duyệt bài ---------- */
const RE_GIA = /(giá|trả góp|trả trước|ưu đãi|khuyến mãi|khuyến mại|giảm|lãi suất|miễn phí|tặng|\d[\d.,]*\s*(tr\b|triệu|đ\b|đồng|vnđ|%))/i;
function canAuto(r) {
  if (r.duyet === 'Cần sửa') return false;
  if (r.duyet === 'Đã duyệt') return true;
  const che = (S.d && S.d.cheDoDuyet) || 'Giữ bài chưa duyệt';
  if (che === 'Đăng cả bài chưa duyệt') return true;
  if (che === 'Chỉ giữ bài có giá, ưu đãi') return !RE_GIA.test((r.noiDung || '') + ' ' + (r.tieuDe || ''));
  return false;
}
const canDuyet = r => !isDone(r) && !isSkip(r);   // dòng còn cần duyệt (chưa đăng, không tạm dừng)
/** Trạng thái duyệt của 1 bài (gộp các kênh): 'sua' | 'ok' | 'cho' | '' (không cần duyệt). */
function slotDuyet(s) {
  const rs = Object.values(s.rows).filter(canDuyet);
  if (!rs.length) return '';
  if (rs.some(r => r.duyet === 'Cần sửa')) return 'sua';
  return rs.every(r => r.duyet === 'Đã duyệt') ? 'ok' : 'cho';
}
const DTAG = { cho: ['p', 'Chờ duyệt'], sua: ['s', 'Cần sửa'], ok: ['o', 'Đã duyệt'] };
const dtag = k => k ? `<span class="dtag ${DTAG[k][0]}">${DTAG[k][1]}</span>` : '';
const slotKey = id => String(id).split('-').slice(0, 2).join('-');
const slotIds = k => S.d.rows.filter(r => slotKey(r.id) === k).map(r => r.id);
const noteOf = s => (Object.values(s.rows).find(r => r.duyet === 'Cần sửa' && r.ghiChuDuyet) || {}).ghiChuDuyet || '';
const posterOf = r => { const v = String(r.tep || '').trim(); return /^video\/.+\.mp4$/i.test(v) ? (S.d.mediaBase || './media/') + 'poster/' + encodeURIComponent(v.slice(6).replace(/\.mp4$/i, '.jpg')) : ''; };
const mediaList = r => r.loai === 'Link' ? [] : String(r.tep || '').split(',').map(s => s.trim()).filter(Boolean).map(p => (S.d.mediaBase || './media/') + p.split('/').map(encodeURIComponent).join('/'));

/* ---------- gọi Apps Script ---------- */
const apiUrl = () => localStorage.getItem(LS_API) || (API_URL_DEFAULT.indexOf('__') === 0 ? '' : API_URL_DEFAULT);
async function call(fn, ...args) {
  if (S.demo) return demoCall(fn, args);
  let res;
  try {
    res = await fetch(apiUrl(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn, args, key: localStorage.getItem(LS_KEY) || '' }), redirect: 'follow', credentials: 'omit' });
  } catch (e) { throw 'Không kết nối được. Vui lòng thử lại.'; }
  let j; try { j = await res.json(); } catch (e) { throw 'Hệ thống đang bận. Vui lòng thử lại sau.'; }
  if (!j.ok) throw j.error;
  return j.data;
}

/* ---------- bản xem thử (không cần Apps Script) ---------- */
const DEMO_TIN = {"cho": [{"id": "TT-20261217-008", "duong": "lai-thu-limo-green-tan-noi-tp-hcm", "tieuDe": "Lái thử Limo Green tận nơi tại TP.HCM: đăng ký thế nào?", "loai": "Kinh nghiệm", "xe": "limo", "ngay": "17/12/2026", "moTa": "Không cần ra showroom: VinFast SAMCO Bình Tân đưa Limo Green đến tận nhà để Quý khách lái thử tại TP.HCM và các tỉnh giáp ranh. Cách đăng ký và những điều nên thử.", "noiDung": "Xe 7 chỗ là khoản chi lớn của gia đình, nên lái thử trước khi quyết định là việc nên làm. Với Limo Green, Quý khách không cần sắp xếp thời gian ra showroom: chúng tôi đưa xe đến tận nơi.\n\n## Lái thử tận nơi ở đâu?\n\nKhu vực | TP.HCM và các tỉnh giáp ranh\nĐịa điểm | nhà riêng, nơi làm việc hoặc nơi Quý khách hẹn\nChi phí | miễn phí\n\n~ Quý khách ở tỉnh xa hơn vui lòng nhắn tin để chúng tôi tư vấn cách xem xe phù hợp.\n\n## Đăng ký trong 3 bước\n\nBước 1: [để lại số điện thoại](/limo-green/#dang-ky) hoặc gọi 0909 003 880, cho chúng tôi biết khu vực và thời gian thuận tiện.\n\nBước 2: chúng tôi gọi lại xác nhận lịch, màu xe Quý khách muốn xem nếu có sẵn.\n\nBước 3: xe đến đúng hẹn, Quý khách lái thử cùng nhân viên tư vấn và hỏi mọi điều cần biết.\n\n## Khi lái thử nên thử gì?\n\nNgồi đủ 3 hàng ghế để xem độ rộng hàng ghế thứ ba và cốp sau khi dựng đủ ghế.\n\nĐề pa và tăng tốc nhẹ: xe điện có lực kéo tức thì, chạy êm, không có tiếng máy.\n\nChạy thử đoạn đường quen thuộc hằng ngày của Quý khách, như đường về nhà hay đường đi làm.\n\nHỏi kỹ về sạc: sạc ở đâu gần nhà, sạc bao lâu, chương trình miễn phí sạc V-Green. Xem thêm bài [Sạc Limo Green ở đâu, bao lâu](/tin-tuc/sac-limo-green-o-dau-bao-lau/).\n\n## Mang theo gì?\n\nQuý khách cầm lái cần có giấy phép lái xe ô tô còn hạn. Nếu chưa có bằng, Quý khách vẫn có thể ngồi trải nghiệm cùng nhân viên.\n\nĐặt lịch lái thử ngay: [đăng ký lái thử Limo Green](/limo-green/#dang-ky) hoặc gọi 0909 003 880.\n\n~ Cập nhật ngày 17/12/2026.", "nguon": "https://vinfastauto.com/vn_vi/limo-green", "trangThai": "Chờ duyệt", "url": "https://vinfastsamcobinhtan.com/tin-tuc/lai-thu-limo-green-tan-noi-tp-hcm/", "gopY": ""}, {"id": "TT-20261217-009", "duong": "khach-tinh-nhan-xe-vinfast-samco-binh-tan-thang-12", "tieuDe": "Khách các tỉnh về Bình Tân nhận xe VinFast tháng 12", "loai": "Giao xe", "xe": "limo", "ngay": "17/12/2026", "moTa": "Tháng 12, nhiều gia đình từ Gia Lai, Khánh Hòa, Lâm Đồng, Tây Ninh về VinFast SAMCO Bình Tân nhận Limo Green và VF 3. Cảm ơn Quý khách đã tin tưởng.", "noiDung": "Tháng 12/2026, VinFast SAMCO Bình Tân vui mừng bàn giao xe cho nhiều gia đình ở TP.HCM và cả những Quý khách ở tỉnh xa đã tin tưởng về Bình Tân nhận xe.\n\n## Những chủ xe mới đến từ các tỉnh\n\nGia Lai | Limo Green trắng\nKhánh Hòa | Limo Green đen\nLâm Đồng | Limo Green trắng\nTây Ninh | VF 3\n\n## Vì sao Quý khách ở xa vẫn chọn chúng tôi?\n\nTư vấn kỹ qua điện thoại và tin nhắn trước khi về showroom, để Quý khách chỉ cần đi một chuyến là nhận xe.\n\nHỗ trợ hồ sơ đăng ký và thủ tục trả góp, hướng dẫn chi tiết từng giấy tờ cần chuẩn bị.\n\nHướng dẫn sạc và sử dụng xe ngay khi bàn giao, để Quý khách tự tin lái xe về nhà.\n\n## Lăn bánh ở tỉnh rẻ hơn TP.HCM\n\nPhí cấp biển số ở các tỉnh thấp hơn nhiều so với TP.HCM. Ví dụ với mức 1.000.000 đồng, Limo Green lăn bánh khoảng 702.773.400 đồng. Xem chi tiết bài [giá lăn bánh Limo Green](/tin-tuc/gia-lan-banh-limo-green-tp-hcm/).\n\n## Lời cảm ơn\n\nCảm ơn các gia đình đã tin chọn VinFast SAMCO Bình Tân. Chúc Quý khách những chuyến đi bình an và một mùa lễ cuối năm ấm áp.\n\nQuý khách ở tỉnh muốn nhận báo giá tính đúng theo nơi đăng ký, vui lòng [để lại số điện thoại](/limo-green/#dang-ky) hoặc gọi 0909 003 880.\n\n~ Cập nhật ngày 17/12/2026.", "nguon": "https://vinfastauto.com/vn_vi/limo-green", "trangThai": "Chờ duyệt", "url": "https://vinfastsamcobinhtan.com/tin-tuc/khach-tinh-nhan-xe-vinfast-samco-binh-tan-thang-12/", "gopY": ""}, {"id": "TT-20261217-010", "duong": "limo-green-4-mau-chon-mau-nao", "tieuDe": "Limo Green có mấy màu? Gợi ý chọn màu theo nhu cầu", "loai": "Kinh nghiệm", "xe": "limo", "ngay": "17/12/2026", "moTa": "VinFast Limo Green có 4 màu: trắng, xám, đen, đỏ. Gợi ý chọn màu cho gia đình, chạy dịch vụ và thời tiết nắng nóng ở TP.HCM.", "noiDung": "VinFast Limo Green có 4 màu ngoại thất. VinFast đặt tên tiếng Anh cho từng màu, chúng tôi ghi kèm tên gọi quen thuộc để Quý khách dễ hình dung.\n\n## 4 màu Limo Green\n\nTrắng | Infinity Blanc\nXám | Desat Silver\nĐen | Jet Black\nĐỏ | Solar Ruby\n\n## Gợi ý chọn màu\n\nTrắng: màu phổ thông, dễ phối. Xe trông rộng, sạch sẽ, ít hấp nhiệt dưới nắng gắt, vết xước nhỏ cũng khó thấy.\n\nXám: trung tính, ít lộ bụi bẩn, hợp với Quý khách đi nhiều, ít có thời gian rửa xe.\n\nĐen: sang trọng, lịch sự, hợp chạy dịch vụ đưa đón hoặc đi công việc. Cần rửa xe thường xuyên hơn để giữ bóng.\n\nĐỏ: nổi bật, trẻ trung, dễ nhận ra giữa bãi xe.\n\n## Màu xe có ảnh hưởng giá không?\n\nTheo bảng giá VinFast ngày 02/12/2026, Limo Green có một mức giá niêm yết 699.000.000 đồng. Lượng xe có sẵn từng màu thay đổi theo thời điểm, Quý khách nhắn màu mình thích để chúng tôi kiểm tra kho.\n\n## Xem màu thật trước khi chọn\n\nMàu xe ngoài trời khác trong ảnh. Quý khách có thể xem xe thật tại showroom hoặc [đăng ký lái thử tận nơi](/tin-tuc/lai-thu-limo-green-tan-noi-tp-hcm/). Để nhận báo giá và kiểm tra màu còn xe, vui lòng [để lại số điện thoại](/limo-green/#dang-ky) hoặc gọi 0909 003 880.\n\n~ Cập nhật ngày 17/12/2026.", "nguon": "https://vinfastauto.com/vn_vi/limo-green", "trangThai": "Chờ duyệt", "url": "https://vinfastsamcobinhtan.com/tin-tuc/limo-green-4-mau-chon-mau-nao/", "gopY": ""}], "da": [{"id": "TT-20261211-007", "tieuDe": "Limo Green hay VF MPV 7: chọn xe điện 7 chỗ nào?", "ngay": "11/12/2026", "url": "https://vinfastsamcobinhtan.com/tin-tuc/limo-green-hay-vf-mpv-7/"}, {"id": "TT-20261211-006", "tieuDe": "Bảng giá xe ô tô điện VinFast tháng 12/2026", "ngay": "11/12/2026", "url": "https://vinfastsamcobinhtan.com/tin-tuc/bang-gia-xe-vinfast-thang-12-2026/"}, {"id": "TT-20261211-001", "tieuDe": "Giá lăn bánh VinFast Limo Green tại TP.HCM tháng 12/2026", "ngay": "11/12/2026", "url": "https://vinfastsamcobinhtan.com/tin-tuc/gia-lan-banh-limo-green-tp-hcm/"}]};

let DEMO = null;
async function demoInit() {
  const j = await (await fetch('lich.json?t=' + Date.now())).json();
  const now = Date.now(), today = vnDay(now);
  DEMO = {
    vaiTro: 'admin', cheDoDuyet: 'Giữ bài chưa duyệt',
    tuDong: true, mediaBase: './media/', gio: '', tuyChon: { tin: true, tinTuc: true }, tinCho: DEMO_TIN.cho.length, tinWeb: JSON.parse(JSON.stringify(DEMO_TIN)),
    ketNoi: { fb: { ok: true, ten: 'VinFast Samco' }, ig: { ok: true, ten: 'vinfastsamco' }, th: { ok: true, ten: 'vinfastsamco', het: '' }, app: { fb: true, th: true }, redirect: '' },
    rows: j.rows.map(r => { const o = Object.assign({ link: '', loi: '', capNhat: '', duyet: '', ghiChuDuyet: '', luotXem: '', tuongTac: '' }, r);
      const d = vnDay(due(o));
      if (d < today + 2 * 864e5) o.duyet = 'Đã duyệt';   // giả lập: đã duyệt tới hết ngày mai
      if (AUTO.includes(o.kenh) && o.trangThai === 'Chờ đăng' && due(o) < now) { o.trangThai = 'Đã đăng'; o.link = 'https://www.facebook.com/'; }
      if (o.trangThai === 'Đã đăng') { const h = hash(o.id); o.luotXem = String(o.kenh === 'Facebook' ? 300 + h % 1500 : o.kenh === 'Instagram' ? 150 + h % 900 : 40 + h % 250); o.tuongTac = String(5 + h % 60); }
      return o; }),
    khach: { cot: ['Từ ngày', 'Đến ngày', 'Khách mới', 'Messenger', 'Instagram', 'TikTok', 'Website', 'Zalo', 'Gọi điện', 'Nguồn khác', 'Lái thử', 'Đặt cọc', 'Tiền quảng cáo (đ)', 'Chi phí mỗi khách', 'Khách nóng', 'Chi phí mỗi khách nóng (đ)'],
      tuanNay: ['', '', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '', '-'], tuanTruoc: null },
    log: [['', 'Xem thử', '', 'Đây là bản xem thử, bấm nút không đăng thật.']]
  };
  const mai = now + 864e5, n = ngayStr(mai), url = 'https://vinfastsamcobinhtan.com/tin-tuc/limo-green-hay-vf-mpv-7/';
  DEMO.rows.push({ id: n.slice(0, 2) + n.slice(3, 5) + '-1200-FB', ngay: n, gio: '12:00', kenh: 'Facebook', loai: 'Link', ma: 'TT-20261211-007', ten: 'Tin tức: Limo Green hay VF MPV 7: chọn xe điện 7 chỗ nào?', tep: url, tieuDe: '',
    noiDung: 'Limo Green hay VF MPV 7: chọn xe điện 7 chỗ nào?\n\nLimo Green và VF MPV 7 dùng chung động cơ, pin 60,13 kWh, đi 450 km mỗi lần sạc. Limo Green rẻ hơn 51 triệu, MPV 7 có la-zăng 19 inch và 6 màu.\n\n👉 Xem chi tiết: ' + url + '\n\n📞 Gọi/Zalo 0909 003 880 hoặc nhắn tin trang để được tư vấn, đăng ký lái thử tận nơi.',
    trangThai: 'Chờ đăng', link: '', loi: '', capNhat: '', duyet: 'Đã duyệt', ghiChuDuyet: '', luotXem: '', tuongTac: '' });
}
function demoCall(fn, a) {
  const D = DEMO, set = (ids, st) => D.rows.forEach(r => { if (ids.includes(r.id)) r.trangThai = (!AUTO.includes(r.kenh) && (st === 'Chờ đăng' || st === 'Đăng ngay')) ? 'Hẹn tay' : st; });
  if (!DEMO.suaDone) {   // 1 bài giả lập "Cần sửa" ở ngày kia
    DEMO.suaDone = 1;
    const r0 = D.rows.find(r => vnDay(due(r)) === vnDay(Date.now()) + 2 * 864e5 && r.loai === 'Video');
    if (r0) D.rows.filter(r => slotKey(r.id) === slotKey(r0.id)).forEach(r => { r.duyet = 'Cần sửa'; r.ghiChuDuyet = 'Thêm câu mời lái thử tận nơi ở cuối bài.'; });
    const g0 = D.rows.find(r => r.kenh === 'Facebook' && r.trangThai === 'Chờ đăng' && vnDay(due(r)) === vnDay(Date.now()) + 864e5);
    if (g0) { g0.noiDung = 'Limo Green giá chỉ 689 triệu (giả lập lệch giá). ' + g0.noiDung; g0.loi = 'Lệch giá: 689.000.000 không có trong bảng giá website. Sửa bài, hoặc thêm số này vào dòng "Số tiền được phép" trong _CauHinh nếu đã xác nhận đúng.'; }
  }
  if (fn === 'tongQuan') { const o = JSON.parse(JSON.stringify(D)); o.blCho = demoBL().filter(r => r.traLoi !== 'Có' && !r.xuLy).length; o.qc = S.qcMt && S.qcMt < 70000 ? { chay: 2, loi: 0, vuot: 'Mục tiêu ' + fmtD(S.qcMt) + '. Hôm kia: 72.000 đ mỗi khách; hôm qua: 81.000 đ mỗi khách (giả lập).' } : null; o.vaiTro = S.demoRole; if (S.demoRole === 'duyet') { o.ketNoi = null; o.log = []; } return o; }
  if (fn === 'duyetBai') { if (a[1] === 'Cần sửa' && !String(a[2] || '').trim()) throw 'Vui lòng ghi cần sửa gì.';
    D.rows.forEach(r => { if (a[0].includes(r.id)) { r.duyet = a[1]; r.ghiChuDuyet = a[1] === 'Cần sửa' ? a[2] : (a[1] ? '' : r.ghiChuDuyet); } }); return a[0].length; }
  if (fn === 'duyetDenNgay') { const moc = due({ ngay: a[0], gio: '23:59' }); let n = 0;
    D.rows.forEach(r => { if (!r.duyet && canDuyet(r) && due(r) <= moc && due(r) > Date.now() - 864e5) { r.duyet = 'Đã duyệt'; n++; } }); return n; }
  if (fn === 'baoCao') return demoBaoCao(a[0]);
  if (fn === 'dsBinhLuan') return { rows: JSON.parse(JSON.stringify(demoBL())), capNhat: ngayStr(Date.now()) + ' ' + new Date(Date.now() + VN - 12 * 60e3).toISOString().slice(11, 16), trangThai: { Facebook: 'OK', Instagram: 'OK', Threads: 'OK', YouTube: 'OK' }, demo: true };
  if (fn === 'traLoiBL') { if (!String(a[1] || '').trim()) throw 'Vui lòng nhập nội dung trả lời.'; const r = demoBL().find(x => x.id === a[0]); if (r.kenh === 'YouTube') throw 'Kênh YouTube trả lời trực tiếp trên YouTube.'; r.traLoi = 'Có'; r.xuLy = 'Đã trả lời'; return true; }
  if (fn === 'xuLyBL') { demoBL().forEach(r => { if (a[0].includes(r.id)) r.xuLy = a[1] ? 'Đã xử lý' : ''; }); return a[0].length; }
  if (fn === 'layBinhLuan') return { moi: 0 };
  if (fn === 'dsQuangCao') return demoQC(a[0]);
  if (fn === 'datQuangCao') { if (S.demoRole !== 'admin') throw 'Không có quyền.'; return a[1]; }
  if (fn === 'datMucTieuQC') return parseInt(String(a[0] || '').replace(/[^\d]/g, ''), 10) || 0;
  if (fn === 'nhapTay') { DEMO.tiktok = DEMO.tiktok || {}; DEMO.tiktok[a[0]] = parseFloat(String(a[3]).replace(/[\s.]/g, '').replace(',', '.')) || 0; return true; }
  if (fn === 'capNhatSoLieu') return {};
  if (fn === 'doiTrangThai') { set(a[0], a[1]); return a[0].length; }
  if (fn === 'danhDauToi') { const moc = due({ ngay: a[1], gio: a[2] || '23:59' }); const ids = D.rows.filter(r => r.kenh === a[0] && ['Chờ đăng', 'Hẹn tay', 'Lỗi', 'Quá giờ'].includes(r.trangThai) && due(r) <= moc).map(r => r.id); set(ids, 'Đã hẹn tay'); return ids.length; }
  if (fn === 'suaNoiDung') { const r = D.rows.find(x => x.id === a[0]); r.noiDung = a[1]; if (/^Lệch giá/.test(r.loi) && !/689/.test(a[1])) r.loi = ''; if (a[2] !== undefined) r.tieuDe = a[2]; return true; }
  if (fn === 'dsTinWeb') return JSON.parse(JSON.stringify(D.tinWeb));
  if (fn === 'duyetTinWeb') { const i = D.tinWeb.cho.findIndex(r => r.id === a[0]); if (i < 0) throw 'Bài này không còn chờ duyệt.';
    if (a[1] === 'Cần sửa') { if (!String(a[2] || '').trim()) throw 'Vui lòng ghi cần sửa gì.'; Object.assign(D.tinWeb.cho[i], { trangThai: 'Cần sửa', gopY: a[2] }); D.tinCho = D.tinWeb.cho.filter(r => r.trangThai !== 'Cần sửa').length; return { kq: a[1] }; }
    const r = D.tinWeb.cho.splice(i, 1)[0]; r.ngay = ngayStr(Date.now()); D.tinWeb.da.unshift({ id: r.id, tieuDe: r.tieuDe, ngay: r.ngay, url: r.url }); D.tinCho = D.tinWeb.cho.filter(x => x.trangThai !== 'Cần sửa').length;
    let ngay = vnDay(Date.now()) + 864e5; while (D.rows.some(x => x.kenh === 'Facebook' && x.gio === '12:00' && x.ngay === ngayStr(ngay))) ngay += 864e5;
    const n = ngayStr(ngay); D.rows.push({ id: n.slice(0, 2) + n.slice(3, 5) + '-1200-FB', ngay: n, gio: '12:00', kenh: 'Facebook', loai: 'Link', ma: r.id, ten: 'Tin tức: ' + r.tieuDe, tep: r.url, tieuDe: '',
      noiDung: r.tieuDe + '\n\n' + r.moTa + '\n\n👉 Xem chi tiết: ' + r.url + '\n\n📞 Gọi/Zalo 0909 003 880 hoặc nhắn tin trang để được tư vấn, đăng ký lái thử tận nơi.', trangThai: 'Chờ đăng', link: '', loi: '', capNhat: '', duyet: 'Đã duyệt', ghiChuDuyet: '', luotXem: '', tuongTac: '' });
    return { kq: a[1], fb: 1, ngayFb: n }; }
  if (fn === 'datTuyChon') { if (S.demoRole !== 'admin') throw 'Không có quyền.'; D.tuyChon[a[0] === 'Đăng Tin (Story)' ? 'tin' : 'tinTuc'] = !!a[1]; return a[1]; }
  if (fn === 'layTinTuc') return { them: 0 };
  if (fn === 'datTuDong') { D.tuDong = !!a[0]; return D.tuDong; }
  if (fn === 'thuKetNoi') return { fb: 'Bản xem thử', ig: 'Bản xem thử', th: 'Bản xem thử' };
  if (fn === 'trangThaiKetNoi' || fn === 'luuKhoaApp' || fn === 'ketNoiFacebook' || fn === 'ketNoiThreads') return D.ketNoi;
  if (fn === 'napLich') return { them: 0, trung: D.rows.length };
  throw 'Bản xem thử không có chức năng này.';
}

function hash(t) { let h = 7; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }
/** Báo cáo giả lập cho bản xem thử (số ngẫu nhiên cố định theo ngày). */
function demoBaoCao(tuan) {
  const a = due({ ngay: tuan, gio: '00:00' }), b = a + 7 * 864e5, now = Date.now(), qcTu = due({ ngay: '15/12/2026', gio: '00:00' });
  const gom = (tu, den) => {
    const o = {}, add = (k, v) => o[k] = (o[k] || 0) + v;
    for (let d = tu; d < den && d < vnDay(now); d += 864e5) {
      const h = hash(d), g = Math.max(0, (d - due({ ngay: '11/12/2026', gio: '00:00' })) / 864e5);
      if (g <= 0) continue;
      add('Facebook|Lượt xem', 250 + h % 700 + g * 40); add('Instagram|Lượt xem', 120 + (h >>> 3) % 400 + g * 25); add('Instagram|Tương tác', 8 + (h >>> 5) % 30);
      add('Threads|Lượt xem', 30 + (h >>> 7) % 120); add('Threads|Tương tác', 2 + (h >>> 9) % 12); add('YouTube|Lượt xem', 40 + (h >>> 11) % 260 + g * 10);
      add('Website|Hiển thị trên Google', 40 + (h >>> 4) % 110 + g * 6); add('Website|Bấm từ Google', 2 + (h >>> 6) % 7); add('Website|Đăng ký form', (h >>> 8) % 3);
      if (d >= qcTu) { add('Quảng cáo|Chi tiêu', 150000); add('Quảng cáo|Tin nhắn mới', 3 + (h >>> 10) % 6); add('Quảng cáo|Lead form', (h >>> 12) % 2); add('Quảng cáo|Hiển thị', 7000 + h % 4000); }
    }
    const tk = (DEMO.tiktok || {})[ngayStr(tu)]; if (tk != null) o['TikTok|Lượt xem'] = tk;
    if (den <= now + 7 * 864e5 && tu < vnDay(now)) { o['Facebook|Người theo dõi'] = 40 + Math.round((Math.min(den, now) - qcTu + 10 * 864e5) / 864e5 * 6);
      o['Instagram|Người theo dõi'] = 25 + Math.round((Math.min(den, now) - qcTu + 10 * 864e5) / 864e5 * 4); o['Threads|Người theo dõi'] = 12; o['YouTube|Người theo dõi'] = 9; }
    return o;
  };
  const top = DEMO.rows.filter(r => r.luotXem && due(r) >= a && due(r) < b).map(r => ({ id: r.id, kenh: r.kenh, ten: r.ten, ngay: r.ngay, gio: r.gio, link: r.link, xem: +r.luotXem, tuongTac: +r.tuongTac }))
    .sort((x, y) => y.xem - x.xem).slice(0, 10);
  const cot = DEMO.khach.cot, kh = t => { if (t >= vnDay(now)) return null; const h = hash('k' + t), m = 2 + h % 6, w = (h >>> 3) % 2;
    return { cot, dong: [ngayStr(t), ngayStr(t + 6 * 864e5), String(m + 2 + w), String(m), '1', '0', String(w), '1', '0', '0', String(1 + (h >>> 5) % 3), String((h >>> 7) % 2), t >= qcTu - 864e5 ? '1.050.000' : '', t >= qcTu - 864e5 ? Math.round(1050000 / m).toLocaleString('vi-VN') : '-', String(1 + h % 3), t >= qcTu - 864e5 ? Math.round(1050000 / (1 + h % 3)).toLocaleString('vi-VN') : '-'] }; };
  return { tu: ngayStr(a), den: ngayStr(b - 864e5), nay: gom(a, b), truoc: gom(a - 7 * 864e5, a), top, khach: kh(a), khachTruoc: kh(a - 7 * 864e5),
    capNhat: ngayStr(vnDay(now)) + ' 06:00', trangThai: { Facebook: 'OK', Instagram: 'OK', Threads: 'OK', YouTube: 'OK', Google: 'OK', 'Đăng ký web': 'OK', 'Quảng cáo': 'OK' }, demo: true };
}
const ngayStr = ms => { const x = new Date(ms + VN); return String(x.getUTCDate()).padStart(2, '0') + '/' + String(x.getUTCMonth() + 1).padStart(2, '0') + '/' + x.getUTCFullYear(); };

/* ---------- khởi động ---------- */
async function start() {
  const q = new URLSearchParams(location.search);
  if (q.has('demo') || window.TTK_DEMO) { S.demo = true; await demoInit(); return load(); }
  if (!apiUrl() || !localStorage.getItem(LS_KEY)) return loginView();
  load();
}
async function load(silent) {
  if (S.loading) return;
  S.loading = true; if (!silent) renderSpin();
  try { S.d = await call('tongQuan'); S.err = ''; }
  catch (e) {
    S.err = String(e);
    if (/Sai mã/.test(S.err)) { localStorage.removeItem(LS_KEY); S.loading = false; return loginView(S.err); }
  }
  S.loading = false;
  render();
}
function renderSpin() { if (!S.d) $('#app').innerHTML = '<div class="login" style="text-align:center"><span class="spin"></span> Đang tải…</div>'; }
function loginView(msg) {
  const coLink = !!apiUrl();
  $('#app').innerHTML = `<div class="login">
    <small style="font-size:11px;letter-spacing:.32em;font-weight:700;color:var(--accent)">VINFAST SAMCO</small>
    <h2>Trung tâm kênh</h2><p>Nhập mã PIN 6 số.</p>
    ${msg ? `<div class="err">${esc(msg)}</div>` : ''}
    <input class="in pin" id="lgKey" type="password" inputmode="numeric" autocomplete="current-password" placeholder="••••••" aria-label="Mã PIN">
    <div id="lgApiBox" ${coLink ? 'hidden' : ''}><label class="f">Link Apps Script (/exec)</label><input class="in" id="lgApi" value="${esc(apiUrl())}" placeholder="https://script.google.com/macros/s/.../exec"></div>
    <div class="btns" style="margin-top:14px"><button class="btn pri" id="lgGo">Vào</button><a class="btn" href="?demo">Xem bản thử</a>${coLink ? '<button class="btn" id="lgDoi" style="margin-left:auto">Đổi link</button>' : ''}</div></div>`;
  const go = () => {
    const a = $('#lgApi').value.trim(), k = $('#lgKey').value.trim();
    if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(a)) { $('#lgApiBox').hidden = false; return toast('Link phải có dạng https://script.google.com/macros/s/.../exec'); }
    if (!k) return toast('Vui lòng nhập mã PIN.');
    localStorage.setItem(LS_API, a); localStorage.setItem(LS_KEY, k); load();
  };
  $('#lgGo').onclick = go;
  if (coLink) $('#lgDoi').onclick = () => { $('#lgApiBox').hidden = false; $('#lgDoi').remove(); };
  const pin = $('#lgKey');
  pin.onkeydown = e => { if (e.key === 'Enter') go(); };
  pin.oninput = () => { if (/^\d{6}$/.test(pin.value)) go(); };
  setTimeout(() => pin.focus(), 50);
}

/* ---------- giao diện chính ---------- */
function thumbOf(s) {
  const r0 = Object.values(s.rows)[0], imgs = s.loai === 'Ảnh' ? mediaList(r0) : [], pos = s.loai === 'Video' ? posterOf(r0) : '';
  if (s.loai === 'Link') return `<div class="thumb lnk">${UI.link}<span>Tin tức</span></div>`;
  return imgs.length ? `<div class="thumb" style="background-image:url('${imgs[0]}')">${imgs.length > 1 ? `<span class="cnt">${imgs.length}</span>` : ''}</div>`
    : pos ? `<div class="thumb vid" style="background-image:url('${pos}')">${UI.play}</div>` : `<div class="thumb">…</div>`;
}
const linkBox = r => r.loai === 'Link' && r.tep ? `<a class="lnkbox" href="${esc(r.tep)}" target="_blank" rel="noopener">${UI.link}<span><b>Bài trên website</b><small>${esc(r.tep.replace(/^https?:\/\//, ''))}</small></span></a>` : '';
function slots() {
  const m = new Map();
  S.d.rows.forEach(r => {
    const k = r.id.split('-').slice(0, 2).join('-');
    if (!m.has(k)) m.set(k, { k, due: due(r), ngay: r.ngay, gio: r.gio, ma: r.ma, ten: r.ten, loai: r.loai, tep: r.tep, rows: {} });
    m.get(k).rows[r.kenh] = r;
  });
  return [...m.values()].sort((a, b) => a.due - b.due);
}
function stats() {
  const now = Date.now(), today = vnDay(now), ws = weekStart(now), we = ws + 7 * 864e5;
  const rs = S.d.rows.filter(r => !isSkip(r));
  const td = rs.filter(r => vnDay(due(r)) === today), wk = rs.filter(r => due(r) >= ws && due(r) < we);
  const hand = S.d.rows.filter(r => r.trangThai === 'Hẹn tay' && due(r) <= now + 10 * 864e5);
  return { today: [td.filter(isDone).length, td.length], week: [wk.filter(isDone).length, wk.length],
    bad: S.d.rows.filter(isBad).length, hand: hand.length };
}
function num(v) { return v === '-' || v === '' || v == null ? '0' : v; }

function render() {
  if (!S.d) { $('#app').innerHTML = `<div class="login"><div class="err">${esc(S.err || 'Chưa tải được dữ liệu.')}</div><div class="btns"><button class="btn pri" onclick="load()">Thử lại</button><button class="btn" onclick="logout()">Đổi link / mã</button></div></div>`; return; }
  if (!isAdmin()) return renderDuyet();
  const d = S.d, k = d.ketNoi || {}, st = stats(), kh = d.khach || {};
  const conn = [['Facebook', 'facebook', k.fb], ['Instagram', 'instagram', k.ig], ['Threads', 'threads', k.th]].map(([n, ic, o]) =>
    `<span class="cpill ${o && o.ok ? 'ok' : 'bad'}">${svg(ic, KENH.find(x => x.k === n).col)}${n} <em>${o && o.ok ? esc(o.ten ? (n === 'Facebook' ? o.ten : '@' + o.ten.replace(/^@/, '')) : 'đã nối') : 'chưa nối'}</em><span class="dot"></span></span>`).join('') +
    ['TikTok', 'YouTube'].map(n => `<span class="cpill">${svg(n.toLowerCase(), KENH.find(x => x.k === n).col)}${n} <em>hẹn tay</em></span>`).join('');
  const missing = ['fb', 'ig', 'th'].filter(x => !(k[x] && k[x].ok));
  const fbHet = k.fb && k.fb.het ? due({ ngay: k.fb.het, gio: '00:00' }) : 0, fbSap = fbHet && fbHet - Date.now() < 10 * 864e5;
  const tn = kh.tuanNay, tt = kh.tuanTruoc, nSua = slots().filter(s => slotDuyet(s) === 'sua').length, nGia = d.rows.filter(isGia).length;
  $('#app').innerHTML = `
  <header class="top"><div class="topin">
    <div class="brand"><small>VINFAST SAMCO</small><b>Trung tâm kênh</b></div>
    <button class="switch ${d.tuDong ? 'on' : ''}" id="swAuto" title="Tự đăng Facebook, Instagram, Threads"><i></i>${d.tuDong ? 'Tự đăng' : 'Đang tắt'}</button>
    <button class="ibtn" id="btnHelp" title="Cách hoạt động" style="font-weight:800;font-size:17px">?</button>
    <button class="ibtn" id="btnRef" title="Tải lại">${UI.refresh}</button>
    <button class="ibtn" id="btnSet" title="Cài đặt, kết nối">${UI.gear}</button>
  </div></header>
  <div class="wrap">
    ${S.demo ? demoBanner() : ''}
    ${S.err ? `<div class="banner bad">${esc(S.err)}<button onclick="load()">Thử lại</button></div>` : ''}
    ${!d.tuDong ? '<div class="banner">Tự đăng đang tắt: bài "Chờ bật" sẽ không tự lên Facebook, Instagram, Threads.<button id="bnOn">Bật</button></div>' : ''}
    ${fbSap ? `<div class="banner">Token Facebook hết hạn ${esc(k.fb.het)}: số liệu quảng cáo sẽ ngừng cập nhật. Lấy token mới rồi kết nối lại.<button id="bnFb">Kết nối</button></div>` : ''}
    ${missing.length ? `<div class="banner info">Chưa kết nối ${missing.map(x => ({ fb: 'Facebook', ig: 'Instagram', th: 'Threads' }[x])).join(', ')}.<button id="bnConn">Kết nối</button></div>` : ''}
    ${st.bad ? `<div class="banner bad">${st.bad} bài lỗi hoặc quá giờ chưa đăng.<button id="bnBad">Xem</button></div>` : ''}
    ${nSua ? `<div class="banner bad">${nSua} bài cần sửa theo góp ý duyệt.<button id="bnSua">Xem</button></div>` : ''}
    ${nGia ? `<div class="banner bad">${nGia} bài giữ lại vì giá không khớp bảng giá website.<button id="bnGia">Xem</button></div>` : ''}
    ${d.qc && d.qc.vuot && S.tab !== 'qc' ? `<div class="banner bad">Chi phí mỗi khách vượt mục tiêu 2 ngày liền.<button id="bnVuot">Xem</button></div>` : ''}
    ${d.qc && d.qc.loi && S.tab !== 'qc' ? `<div class="banner bad">${d.qc.loi} quảng cáo bị từ chối hoặc có lỗi.<button id="bnQc">Xem</button></div>` : ''}
    ${d.blCho && S.tab !== 'bl' ? `<div class="banner info">${d.blCho} bình luận chưa trả lời.<button id="bnBl">Xem</button></div>` : ''}
    <div class="conn">${conn}</div>
    <div class="kpis">
      <div class="kpi"><small>Hôm nay</small><b>${st.today[0]}/${st.today[1]}</b><span>bài đã lên hoặc đã hẹn</span></div>
      <div class="kpi ${st.bad ? 'bad' : ''}"><small>Tuần này</small><b>${st.week[0]}/${st.week[1]}</b><span>${st.bad ? st.bad + ' bài lỗi' : 'không có bài lỗi'}</span></div>
      <div class="kpi ${st.hand ? 'warn' : ''}"><small>Cần hẹn tay</small><b>${st.hand}</b><span>TikTok, YouTube trong 10 ngày tới</span></div>
      <div class="kpi"><small>Khách tuần này</small><b>${tn ? num(tn[2]) : '–'}</b><span>${tn ? `Lái thử ${num(tn[10])} · Đặt cọc ${num(tn[11])}${tt ? ' · tuần trước ' + num(tt[2]) : ''}` : (kh.loi ? 'Chưa đọc được Sổ khách' : 'Chưa có số liệu')}</span></div>
    </div>
    <div class="tabs">
      <button class="tab ${S.tab === 'lich' ? 'on' : ''}" data-tab="lich">Lịch đăng</button>
      <button class="tab ${S.tab === 'viec' ? 'on' : ''}" data-tab="viec">Việc cần làm${st.hand + st.bad + nSua + nGia ? `<span class="n">${st.hand + st.bad + nSua + nGia}</span>` : ''}</button>
      <button class="tab ${S.tab === 'tw' ? 'on' : ''}" data-tab="tw">Tin web${d.tinCho ? `<span class="n">${d.tinCho}</span>` : ''}</button>
      <button class="tab ${S.tab === 'bl' ? 'on' : ''}" data-tab="bl">Bình luận${d.blCho ? `<span class="n">${d.blCho}</span>` : ''}</button>
      <button class="tab ${S.tab === 'qc' ? 'on' : ''}" data-tab="qc">Quảng cáo${d.qc && d.qc.loi ? `<span class="n bad">${d.qc.loi}</span>` : ''}</button>
      <button class="tab ${S.tab === 'bc' ? 'on' : ''}" data-tab="bc">Báo cáo</button>
      <button class="tab ${S.tab === 'log' ? 'on' : ''}" data-tab="log">Nhật ký</button>
    </div>
    <div id="pane"></div>
  </div>`;
  $('#swAuto').onclick = () => toggleAuto();
  $('#btnRef').onclick = () => { S.bl = null; S.qc = null; S.tw = null; load(); };
  $('#btnSet').onclick = () => settings();
  $('#btnHelp').onclick = () => help();
  if ($('#bnOn')) $('#bnOn').onclick = () => toggleAuto();
  if ($('#bnConn')) $('#bnConn').onclick = () => settings();
  if ($('#bnFb')) $('#bnFb').onclick = () => settings();
  if ($('#bnBad')) $('#bnBad').onclick = () => { S.tab = 'viec'; render(); };
  if ($('#bnSua')) $('#bnSua').onclick = () => { S.tab = 'viec'; render(); };
  if ($('#bnGia')) $('#bnGia').onclick = () => { S.tab = 'viec'; render(); };
  if ($('#bnVuot')) $('#bnVuot').onclick = () => { S.tab = 'qc'; render(); };
  if ($('#bnQc')) $('#bnQc').onclick = () => { S.tab = 'qc'; render(); };
  if ($('#bnBl')) $('#bnBl').onclick = () => { S.tab = 'bl'; render(); };
  bindDemo();
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; render(); });
  if (S.tab === 'lich') paneLich(); else if (S.tab === 'viec') paneViec(); else if (S.tab === 'tw') paneTinWeb(); else if (S.tab === 'bl') paneBinhLuan(); else if (S.tab === 'qc') paneQuangCao(); else if (S.tab === 'bc') paneBaoCao(); else paneLog();
}

function paneLich() {
  const now = Date.now(), today = vnDay(now), ws = weekStart(now);
  let ss = slots();
  if (S.loc === 'tuong-lai') ss = ss.filter(s => vnDay(s.due) >= today);
  if (S.loc === 'tuan') ss = ss.filter(s => s.due >= ws && s.due < ws + 7 * 864e5);
  const days = new Map();
  ss.forEach(s => { const k = vnDay(s.due); if (!days.has(k)) days.set(k, []); days.get(k).push(s); });
  let h = `<div class="filters">${[['tuong-lai', 'Từ hôm nay'], ['tuan', 'Tuần này'], ['tat-ca', 'Tất cả']].map(([v, t]) => `<button class="chipf ${S.loc === v ? 'on' : ''}" data-loc="${v}">${t}</button>`).join('')}</div>`;
  if (!ss.length) h += '<div class="empty">Không có bài nào trong khoảng này.</div>';
  days.forEach((list, day) => {
    h += `<div class="day ${day === today ? 'today' : ''}" ${day === today ? 'id="homnay"' : ''}><h3>${thu(day + 1)} ${ddmm(day + 1)}</h3>${day === today ? '<span class="tg">HÔM NAY</span>' : `<span>${list.length} bài</span>`}</div><div class="grid">`;
    list.forEach(s => {
      const thumb = thumbOf(s);
      const chs = KENH.filter(c => s.rows[c.k]).map(c => { const r = s.rows[c.k], i = stInfo(r);
        return `<button class="ch ${i.c}" data-id="${esc(r.id)}" title="${esc(c.k + ': ' + i.long)}">${svg(c.ic)}${i.w}</button>`; }).join('');
      h += `<div class="slot">${thumb}<div class="sbody"><div class="sline"><span class="stime">${esc(s.gio)}</span><span class="scode">${esc(s.ma)} · ${esc(s.loai === 'Link' ? 'Tin tức' : s.loai)}</span>${dtag(slotDuyet(s))}</div>
        <div class="stitle">${esc(s.ten)}</div><div class="chs">${chs}</div></div></div>`;
    });
    h += '</div>';
  });
  $('#pane').innerHTML = h;
  document.querySelectorAll('[data-loc]').forEach(b => b.onclick = () => { S.loc = b.dataset.loc; render(); });
  document.querySelectorAll('.ch[data-id]').forEach(b => b.onclick = () => detail(b.dataset.id));
}

function taskRow(r, extra) {
  const urls = mediaList(r);
  return `<div class="task"><div class="tt"><b>${thu(due(r))} ${esc(r.ngay.slice(0, 5))} · ${esc(r.gio)} · ${esc(r.ten)}</b><span>${esc(r.ma)} · ${esc(stInfo(r).long)}</span></div>
    <div class="btns">${extra || ''}${urls.length && r.loai === 'Video' ? `<a class="btn" href="${urls[0]}" download>Tải video</a>` : ''}
    ${r.kenh === 'YouTube' ? `<button class="btn" data-copy="${esc(r.id)}" data-f="tieuDe">Chép tiêu đề</button><button class="btn" data-copy="${esc(r.id)}" data-f="noiDung">Chép mô tả</button>`
      : `<button class="btn" data-copy="${esc(r.id)}" data-f="noiDung">Chép nội dung</button>`}
    <button class="btn" data-open="${esc(r.id)}">Xem</button></div></div>`;
}
function paneViec() {
  const now = Date.now(), lim = now + 10 * 864e5, R = S.d.rows.slice().sort((a, b) => due(a) - due(b));
  const bad = R.filter(isBad), tt = R.filter(r => r.kenh === 'TikTok' && r.trangThai === 'Hẹn tay'), yt = R.filter(r => r.kenh === 'YouTube' && r.trangThai === 'Hẹn tay');
  const ttNow = tt.filter(r => due(r) <= lim), ttLater = tt.length - ttNow.length, cho = R.filter(r => r.trangThai === 'Chờ nội dung');
  const doneBtn = r => `<button class="btn okb" data-done="${esc(r.id)}">✓ Đã hẹn</button>`;
  let h = '';
  const sua = slots().filter(s => slotDuyet(s) === 'sua');
  if (sua.length) h += `<div class="sec"><h4>Cần sửa theo góp ý duyệt</h4><p class="note">Sửa nội dung từng kênh (bấm tên kênh), xong bấm "Đã sửa, gửi duyệt lại".</p>${sua.map(s => `<div class="task"><div class="tt"><b>${thu(s.due)} ${esc(s.ngay.slice(0, 5))} · ${esc(s.gio)} · ${esc(s.ten)}</b><span class="gop">Góp ý: ${esc(noteOf(s))}</span></div>
    <div class="btns">${KENH.filter(c => s.rows[c.k]).map(c => `<button class="btn" data-open="${esc(s.rows[c.k].id)}">${svg(c.ic, c.col)}${c.k}</button>`).join('')}<button class="btn pri" data-guilai="${esc(s.k)}">Đã sửa, gửi duyệt lại</button></div></div>`).join('')}</div>`;
  const gia = R.filter(isGia);
  if (gia.length) h += `<div class="sec"><h4>Giữ lại vì lệch giá</h4><p class="note">Bài có số tiền không khớp bảng giá website nên chưa đăng. Bấm Xem để sửa nội dung; nếu số tiền đã được xác nhận đúng thì thêm vào dòng "Số tiền được phép" trong Sheet _CauHinh.</p>${gia.map(r => taskRow(r, '').replace('</span></div>', `</span><span class="gop">${esc(r.loi.replace(/ Sửa bài.*$/, ''))}</span></div>`)).join('')}</div>`;
  if (bad.length) h += `<div class="sec"><h4>Bài lỗi, quá giờ</h4><p class="note">Xem lỗi rồi bấm Đăng ngay, hoặc đánh dấu đã đăng tay.</p>${bad.map(r => taskRow(r, `<button class="btn pri" data-now="${esc(r.id)}">Đăng ngay</button>`)).join('')}</div>`;
  h += `<div class="sec"><h4>${svg('tiktok')}TikTok <a class="btn" style="margin-left:auto" href="${LINK_TAY.TikTok}" target="_blank" rel="noopener">Mở TikTok Studio</a></h4>
    <p class="note">TikTok Studio chỉ hẹn được trong 10 ngày tới (tới ${ddmm(lim)}).${ttLater ? ` Còn ${ttLater} bài sau mốc này, hẹn ở lượt sau.` : ''}</p>
    ${ttNow.length ? ttNow.map(r => taskRow(r, doneBtn(r))).join('') : '<p class="note">Không còn bài TikTok cần hẹn trong 10 ngày tới.</p>'}</div>`;
  h += `<div class="sec"><h4>${svg('youtube', '#FF0000')}YouTube <a class="btn" style="margin-left:auto" href="${LINK_TAY.YouTube}" target="_blank" rel="noopener">Mở YouTube Studio</a></h4>
    <p class="note">YouTube hẹn được mọi ngày: anh hẹn hết một lượt. Chọn "Không, nội dung này không dành cho trẻ em".</p>
    ${yt.length ? yt.map(r => taskRow(r, doneBtn(r))).join('') : '<p class="note">Đã hẹn hết YouTube.</p>'}</div>`;
  if (cho.length) h += `<div class="sec"><h4>Chờ nội dung</h4>${[...new Set(cho.map(r => r.ngay + ' ' + r.gio + ' · ' + r.ten + (r.noiDung ? ': ' + r.noiDung : '')))].map(t => `<p class="note">${esc(t)}</p>`).join('')}</div>`;
  const today = new Date(now + VN).toISOString().slice(0, 10);
  h += `<div class="sec"><h4>Đánh dấu hàng loạt</h4><p class="note">Đánh dấu "Đã hẹn tay" mọi bài của một kênh tới ngày đã chọn (dùng khi anh đã hẹn tay trên Meta, TikTok, YouTube).</p>
    <div class="bulk"><select id="bkK">${KENH.map(c => `<option>${c.k}</option>`).join('')}</select><input type="date" id="bkD" value="${today}"><input type="time" id="bkT" value="23:59"><button class="btn pri" id="bkGo">Đánh dấu</button></div></div>`;
  $('#pane').innerHTML = h;
  bindCommon();
  $('#bkGo').onclick = async () => {
    const k = $('#bkK').value, d = $('#bkD').value, t = $('#bkT').value || '23:59';
    if (!d) return toast('Vui lòng chọn ngày.');
    const ngay = d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4);
    if (!confirm(`Đánh dấu "Đã hẹn tay" mọi bài ${k} tới ${ngay} ${t}?`)) return;
    try { const n = await call('danhDauToi', k, ngay, t); toast('Đã đánh dấu ' + n + ' bài.'); load(true); } catch (e) { toast(e); }
  };
}
function paneLog() {
  const L = S.d.log || [];
  $('#pane').innerHTML = L.length ? `<table class="log">${L.map(r => `<tr><td>${esc(r[0])}</td><td class="lo">${esc(r[1])}</td><td>${esc(r[2])}<br><span class="muted">${r[3] && /^https?:/.test(r[3]) ? `<a href="${esc(r[3])}" target="_blank" rel="noopener">${esc(r[3])}</a>` : esc(r[3])}</span></td></tr>`).join('')}</table>`
    : '<div class="empty">Chưa có nhật ký.</div>';
}
function bindCommon() {
  document.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => { const r = S.d.rows.find(x => x.id === b.dataset.copy); copy(r[b.dataset.f]); });
  document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => detail(b.dataset.open));
  document.querySelectorAll('[data-done]').forEach(b => b.onclick = () => setSt([b.dataset.done], 'Đã hẹn tay'));
  document.querySelectorAll('[data-now]').forEach(b => b.onclick = () => dangNgay(b.dataset.now));
  document.querySelectorAll('[data-guilai]').forEach(b => b.onclick = () => guiDuyet(slotIds(b.dataset.guilai), ''));
}
async function guiDuyet(ids, kq, note, close) {
  try { await call('duyetBai', ids, kq, note || ''); toast(kq === 'Đã duyệt' ? 'Đã duyệt.' : kq === 'Cần sửa' ? 'Đã gửi góp ý.' : 'Đã gửi duyệt lại.'); if (close) closeModal(); await load(true); return true; }
  catch (e) { toast(e); return false; }
}

/* ---------- chi tiết 1 bài 1 kênh ---------- */
function detail(id) {
  const r = S.d.rows.find(x => x.id === id); if (!r) return;
  const c = KENH.find(x => x.k === r.kenh), i = stInfo(r), urls = mediaList(r), auto = AUTO.includes(r.kenh), sua = r.trangThai !== 'Đã đăng';
  const media = urls.length ? (r.loai === 'Video' ? `<div class="media"><video src="${urls[0]}" poster="${posterOf(r)}" controls playsinline preload="none"></video></div>`
    : `<div class="media">${urls.map(u => `<img src="${u}" loading="lazy" alt="">`).join('')}</div>`) : '';
  const acts = [];
  const A = (t, st, cls) => acts.push(`<button class="btn ${cls || ''}" data-st="${st}">${t}</button>`);
  if (auto) {
    if (r.trangThai === 'Chờ đăng') { acts.push('<button class="btn pri" data-now2="1">Đăng ngay</button>'); A('Tạm dừng', 'Tạm dừng'); A('Đã hẹn tay rồi', 'Đã hẹn tay'); }
    else if (isBad(r)) { acts.push('<button class="btn pri" data-now2="1">Đăng ngay</button>'); A('Đã đăng tay rồi', 'Đã hẹn tay'); A('Tạm dừng', 'Tạm dừng'); }
    else if (r.trangThai === 'Tạm dừng') A('Tiếp tục tự đăng', 'Chờ đăng', 'pri');
    else if (r.trangThai === 'Đã hẹn tay') A('Bỏ đánh dấu (để hệ thống tự đăng)', 'Chờ đăng');
    else if (r.trangThai === 'Đang xử lý' || r.trangThai === 'Đăng ngay') A('Tạm dừng', 'Tạm dừng');
  } else {
    if (r.trangThai === 'Hẹn tay') { A('✓ Đã hẹn xong', 'Đã hẹn tay', 'okb'); A('Tạm dừng', 'Tạm dừng'); }
    else if (r.trangThai === 'Đã hẹn tay') A('Bỏ đánh dấu', 'Hẹn tay');
    else if (r.trangThai === 'Tạm dừng') A('Bật lại', 'Hẹn tay', 'pri');
  }
  const yt = r.kenh === 'YouTube';
  $('#sheet').innerHTML = `
    <div class="shead"><div style="width:34px;height:34px;flex:none">${svg(c.ic, c.col)}</div>
      <div style="flex:1;min-width:0"><h3>${esc(r.ten)}</h3><div class="sub">${esc(r.kenh)} · ${thu(due(r))} ${esc(r.ngay)} · ${esc(r.gio)} · ${esc(r.ma)}</div></div>
      <button class="ibtn" id="mClose">${UI.x}</button></div>
    <span class="stbadge ch ${i.c}">${esc(i.long)}</span>
    ${r.link ? ` <a class="btn" href="${esc(r.link)}" target="_blank" rel="noopener">Xem bài đã đăng</a>` : ''}
    ${r.loi ? `<div class="err">${esc(r.loi)}</div>` : ''}
    ${canDuyet(r) ? `<div class="dbox">${dtag(r.duyet === 'Cần sửa' ? 'sua' : r.duyet === 'Đã duyệt' ? 'ok' : 'cho')}${r.duyet === 'Cần sửa' && r.ghiChuDuyet ? `<span class="gop">Góp ý: ${esc(r.ghiChuDuyet)}</span>` : ''}
      <span class="btns" style="margin-left:auto">${r.duyet === 'Cần sửa' ? '<button class="btn pri" data-dv="">Đã sửa, gửi duyệt lại</button>' : r.duyet === 'Đã duyệt' ? '<button class="btn" data-dv="">Bỏ duyệt</button>' : '<button class="btn okb" data-dv="Đã duyệt">Duyệt thay</button>'}</span></div>` : ''}
    ${!auto && r.trangThai === 'Hẹn tay' ? `<p class="note muted" style="font-size:13px">Hẹn trên ${r.kenh === 'TikTok' ? 'TikTok Studio' : 'YouTube Studio'} đúng ${esc(r.gio)} ngày ${esc(r.ngay)}, xong bấm "Đã hẹn xong".</p>` : ''}
    ${media}${linkBox(r)}
    <div class="btns">${urls.map((u, k) => `<a class="btn" href="${u}" download>Tải ${r.loai === 'Video' ? 'video' : 'ảnh ' + (k + 1)}</a>`).join('')}
      ${!auto ? `<a class="btn" href="${LINK_TAY[r.kenh]}" target="_blank" rel="noopener">Mở ${r.kenh === 'TikTok' ? 'TikTok Studio' : 'YouTube Studio'}</a>` : ''}</div>
    ${yt ? `<label class="f">Tiêu đề (tối đa 100 ký tự)</label><input class="in" id="mTitle" maxlength="100" value="${esc(r.tieuDe)}" ${sua ? '' : 'readonly'}><div class="btns" style="margin-top:6px"><button class="btn" id="cpT">Chép tiêu đề</button></div>` : ''}
    <label class="f">${yt ? 'Mô tả' : 'Nội dung'}${r.kenh === 'Threads' ? ' (tối đa 500 ký tự)' : ''}</label>
    <textarea id="mBody" ${sua ? '' : 'readonly'}>${esc(r.noiDung)}</textarea>
    <div class="btns" style="margin-top:6px"><button class="btn" id="cpB">Chép ${yt ? 'mô tả' : 'nội dung'}</button>${sua ? '<button class="btn" id="mSave" disabled>Lưu sửa</button>' : ''}</div>
    ${acts.length ? `<label class="f">Thao tác</label><div class="btns">${acts.join('')}</div>` : ''}
    <p class="muted" style="font-size:12px;margin-top:14px">Cập nhật: ${esc(r.capNhat || '–')}</p>`;
  openModal();
  $('#mClose').onclick = closeModal;
  $('#cpB').onclick = () => copy($('#mBody').value);
  if ($('#cpT')) $('#cpT').onclick = () => copy($('#mTitle').value);
  const sv = $('#mSave');
  if (sv) {
    const dirty = () => sv.disabled = $('#mBody').value === r.noiDung && (!yt || $('#mTitle').value === r.tieuDe);
    $('#mBody').oninput = dirty; if (yt) $('#mTitle').oninput = dirty;
    sv.onclick = async () => {
      if (r.kenh === 'Threads' && $('#mBody').value.length > 500) return toast('Threads tối đa 500 ký tự.');
      sv.disabled = true;
      try { await call('suaNoiDung', r.id, $('#mBody').value, yt ? $('#mTitle').value : undefined); toast('Đã lưu.'); closeModal(); load(true); } catch (e) { toast(e); sv.disabled = false; }
    };
  }
  document.querySelectorAll('#sheet [data-st]').forEach(b => b.onclick = () => setSt([r.id], b.dataset.st, true));
  document.querySelectorAll('#sheet [data-dv]').forEach(b => b.onclick = () => guiDuyet(slotIds(slotKey(r.id)), b.dataset.dv, '', true));
  const nb = document.querySelector('#sheet [data-now2]'); if (nb) nb.onclick = () => dangNgay(r.id);
}
async function setSt(ids, st, close) {
  try { await call('doiTrangThai', ids, st); toast('Đã cập nhật.'); if (close) closeModal(); load(true); } catch (e) { toast(e); }
}
async function dangNgay(id) {
  const r = S.d.rows.find(x => x.id === id);
  if (!confirm(`Đăng ngay "${r.ten}" lên ${r.kenh}?`)) return;
  if (!S.d.tuDong) toast('Lưu ý: tự đăng đang tắt, bật lên thì bài mới được đăng.');
  setSt([id], 'Đăng ngay', true);
}
async function toggleAuto() {
  const bat = !S.d.tuDong;
  if (bat) {
    const pend = S.d.rows.filter(r => AUTO.includes(r.kenh) && r.trangThai === 'Chờ đăng').sort((a, b) => due(a) - due(b))[0];
    if (!confirm('Bật tự đăng Facebook, Instagram, Threads?' + (pend ? `\n\nBài đầu tiên sẽ tự đăng: ${pend.ngay} ${pend.gio} ${pend.kenh} - ${pend.ten}.\nNếu bài này anh đã hẹn tay trên Meta thì bấm Hủy và đánh dấu "Đã hẹn tay" trước để tránh đăng trùng.` : ''))) return;
  }
  try { await call('datTuDong', bat); toast(bat ? 'Đã bật tự đăng.' : 'Đã tắt tự đăng.'); load(true); } catch (e) { toast(e); }
}

/* ---------- bản xem thử: đổi vai ---------- */
function demoBanner() {
  return `<div class="banner demo"><span>Bản xem thử: lịch đăng thật, trạng thái và số liệu giả lập. Bấm nút chỉ đổi trên máy này, không đăng thật.</span>
    <button id="dmRole">${S.demoRole === 'admin' ? 'Xem như người duyệt' : 'Xem như quản trị'}</button></div>`;
}
function bindDemo() { const b = $('#dmRole'); if (b) b.onclick = () => { S.demoRole = S.demoRole === 'admin' ? 'duyet' : 'admin'; S.tab = S.demoRole === 'admin' ? 'lich' : 'duyet'; load(); }; }

/* ---------- màn hình người duyệt ---------- */
function renderDuyet() {
  if (!['duyet', 'tw', 'bl', 'qc', 'bc'].includes(S.tab)) S.tab = 'duyet';
  const now = Date.now(), today = vnDay(now), all = slots().filter(s => vnDay(s.due) >= today && slotDuyet(s));
  const cho = all.filter(s => slotDuyet(s) === 'cho'), sun = weekStart(now) + 6 * 864e5;
  const choTuan = cho.filter(s => vnDay(s.due) <= sun);
  $('#app').innerHTML = `
  <header class="top"><div class="topin">
    <div class="brand"><small>VINFAST SAMCO</small><b>Duyệt bài</b></div>
    <button class="ibtn" id="btnHelp" title="Hướng dẫn" style="font-weight:800;font-size:17px">?</button>
    <button class="ibtn" id="btnRef" title="Tải lại">${UI.refresh}</button>
    <button class="ibtn" id="btnOut" title="Đăng xuất">${UI.out}</button>
  </div></header>
  <div class="wrap">
    ${S.demo ? demoBanner() : ''}
    ${S.err ? `<div class="banner bad">${esc(S.err)}<button onclick="load()">Thử lại</button></div>` : ''}
    <div class="kpis">
      <div class="kpi ${cho.length ? 'warn' : ''}"><small>Chờ duyệt</small><b>${cho.length}</b><span>bài từ hôm nay</span></div>
      <div class="kpi"><small>Tuần này</small><b>${choTuan.length}</b><span>bài chưa duyệt tới CN ${ddmm(sun + 1)}</span></div>
      <div class="kpi ${all.some(s => slotDuyet(s) === 'sua') ? 'bad' : ''}"><small>Đang chờ sửa</small><b>${all.filter(s => slotDuyet(s) === 'sua').length}</b><span>bài đã góp ý</span></div>
      <div class="kpi"><small>Đã duyệt</small><b>${all.filter(s => slotDuyet(s) === 'ok').length}</b><span>bài sắp đăng</span></div>
    </div>
    <div class="tabs">
      <button class="tab ${S.tab === 'duyet' ? 'on' : ''}" data-tab="duyet">Duyệt bài${cho.length ? `<span class="n">${cho.length}</span>` : ''}</button>
      <button class="tab ${S.tab === 'tw' ? 'on' : ''}" data-tab="tw">Tin web${S.d.tinCho ? `<span class="n">${S.d.tinCho}</span>` : ''}</button>
      <button class="tab ${S.tab === 'bl' ? 'on' : ''}" data-tab="bl">Bình luận${S.d.blCho ? `<span class="n">${S.d.blCho}</span>` : ''}</button>
      <button class="tab ${S.tab === 'qc' ? 'on' : ''}" data-tab="qc">Quảng cáo</button>
      <button class="tab ${S.tab === 'bc' ? 'on' : ''}" data-tab="bc">Báo cáo</button>
    </div>
    <div id="pane"></div>
  </div>`;
  $('#btnRef').onclick = () => { S.bl = null; S.qc = null; S.tw = null; load(); };
  $('#btnOut').onclick = () => { if (S.demo) { S.demoRole = 'admin'; S.tab = 'lich'; return load(); } logout(); };
  $('#btnHelp').onclick = () => helpDuyet();
  bindDemo();
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; render(); });
  if (S.tab === 'bc') return paneBaoCao();
  if (S.tab === 'tw') return paneTinWeb();
  if (S.tab === 'bl') return paneBinhLuan();
  if (S.tab === 'qc') return paneQuangCao();
  const list = S.dloc === 'tat-ca' ? all : all.filter(s => slotDuyet(s) === S.dloc);
  let h = choTuan.length ? `<div class="sec allok"><div><b>${choTuan.length} bài tuần này chưa duyệt</b><span class="muted"> · tới Chủ nhật ${ddmm(sun + 1)}</span></div>
    <button class="btn okb" id="dAll">Duyệt hết tuần này</button></div>` : '';
  h += `<div class="filters">${[['cho', 'Chờ duyệt'], ['sua', 'Cần sửa'], ['ok', 'Đã duyệt'], ['tat-ca', 'Tất cả']].map(([v, t]) => `<button class="chipf ${S.dloc === v ? 'on' : ''}" data-dloc="${v}">${t}</button>`).join('')}</div>`;
  if (!list.length) h += `<div class="empty">${S.dloc === 'cho' ? 'Đã duyệt hết bài sắp đăng. Cảm ơn chị!' : 'Không có bài nào.'}</div>`;
  const days = new Map();
  list.forEach(s => { const k = vnDay(s.due); if (!days.has(k)) days.set(k, []); days.get(k).push(s); });
  days.forEach((ds, day) => {
    h += `<div class="day ${day === today ? 'today' : ''}"><h3>${thu(day + 1)} ${ddmm(day + 1)}</h3>${day === today ? '<span class="tg">HÔM NAY</span>' : `<span>${ds.length} bài</span>`}</div><div class="grid">`;
    ds.forEach(s => {
      const k = slotDuyet(s), thumb = thumbOf(s);
      h += `<div class="slot" data-xem="${esc(s.k)}">${thumb}<div class="sbody"><div class="sline"><span class="stime">${esc(s.gio)}</span><span class="scode">${esc(s.loai === 'Link' ? 'Tin tức' : s.loai)}</span>${dtag(k)}</div>
        <div class="stitle">${esc(s.ten)}</div><div class="kicons">${KENH.filter(c => s.rows[c.k]).map(c => svg(c.ic, c.col)).join('')}</div>
        ${k === 'sua' ? `<div class="gop">Góp ý: ${esc(noteOf(s))}</div>` : ''}
        <div class="btns" style="margin-top:8px"><button class="btn" data-xem2="${esc(s.k)}">Xem nội dung</button>${k === 'cho' ? `<button class="btn okb" data-ok="${esc(s.k)}">Duyệt</button>` : ''}</div></div></div>`;
    });
    h += '</div>';
  });
  $('#pane').innerHTML = h;
  document.querySelectorAll('[data-dloc]').forEach(b => b.onclick = () => { S.dloc = b.dataset.dloc; render(); });
  document.querySelectorAll('[data-xem2]').forEach(b => b.onclick = e => { e.stopPropagation(); xemDuyet(b.dataset.xem2); });
  document.querySelectorAll('.slot[data-xem]').forEach(b => b.onclick = () => xemDuyet(b.dataset.xem));
  document.querySelectorAll('[data-ok]').forEach(b => b.onclick = e => { e.stopPropagation(); guiDuyet(slotIds(b.dataset.ok), 'Đã duyệt'); });
  if ($('#dAll')) $('#dAll').onclick = async () => {
    if (!confirm(`Duyệt ${choTuan.length} bài từ hôm nay tới Chủ nhật ${ddmm(sun + 1)}?`)) return;
    try { const n = await call('duyetDenNgay', ngayStr(sun + 1)); toast('Đã duyệt ' + n + ' dòng.'); load(true); } catch (e) { toast(e); }
  };
}

/** Xem đủ nội dung 1 bài (mọi kênh) để duyệt. */
function xemDuyet(k) {
  const s = slots().find(x => x.k === k); if (!s) return;
  const rows = KENH.filter(c => s.rows[c.k]).map(c => s.rows[c.k]), r0 = rows[0], urls = mediaList(r0), st = slotDuyet(s);
  const media = urls.length ? (s.loai === 'Video' ? `<div class="media"><video src="${urls[0]}" poster="${posterOf(r0)}" controls playsinline preload="none"></video></div>`
    : `<div class="media">${urls.map(u => `<img src="${u}" loading="lazy" alt="">`).join('')}</div>`) : '';
  const nhom = [];   // gộp các kênh có cùng câu chữ
  rows.forEach(r => { const t = (r.tieuDe ? 'Tiêu đề: ' + r.tieuDe + '\n\n' : '') + (r.noiDung || ''); const g = nhom.find(x => x.t === t); if (g) g.k.push(r.kenh); else nhom.push({ t, k: [r.kenh] }); });
  const next = slots().filter(x => vnDay(x.due) >= vnDay(Date.now()) && slotDuyet(x) === 'cho' && x.k !== k)[0];
  $('#sheet').innerHTML = `
    <div class="shead"><div style="flex:1;min-width:0"><h3>${esc(s.ten)}</h3><div class="sub">${thu(s.due)} ${esc(s.ngay)} · ${esc(s.gio)} · ${esc(s.loai)}</div></div>
      <button class="ibtn" id="mClose">${UI.x}</button></div>
    ${dtag(st)}${st === 'sua' ? `<span class="gop" style="margin-left:6px">Góp ý: ${esc(noteOf(s))}</span>` : ''}
    ${media}${linkBox(r0)}
    ${nhom.map(g => `<label class="f">${g.k.map(n => { const c = KENH.find(x => x.k === n); return `<span class="kl">${svg(c.ic, c.col)}${n}</span>`; }).join('')}</label><div class="ndung">${esc(g.t)}</div>`).join('')}
    ${isAdmin() ? '' : `<label class="f">Góp ý (khi cần sửa)</label><textarea id="dNote" style="min-height:80px" placeholder="VD: đổi câu mở đầu, sai màu xe...">${esc(st === 'sua' ? noteOf(s) : '')}</textarea>
    <div class="btns dact"><button class="btn okb" id="dOk">${st === 'ok' ? 'Đã duyệt ✓' : 'Duyệt'}${next ? ' và xem bài tiếp' : ''}</button><button class="btn danger" id="dSua">Cần sửa</button>${st === 'ok' ? '<button class="btn" id="dBo">Bỏ duyệt</button>' : ''}</div>`}`;
  openModal();
  $('#mClose').onclick = closeModal;
  if (isAdmin()) return;
  $('#dOk').onclick = async () => { if (await guiDuyet(slotIds(k), 'Đã duyệt')) { if (next) xemDuyet(next.k); else closeModal(); } };
  $('#dSua').onclick = () => { const n = $('#dNote').value.trim(); if (!n) { $('#dNote').focus(); return toast('Vui lòng ghi cần sửa gì.'); } guiDuyet(slotIds(k), 'Cần sửa', n, true); };
  if ($('#dBo')) $('#dBo').onclick = () => guiDuyet(slotIds(k), '', '', true);
}
function helpDuyet() {
  $('#sheet').innerHTML = `
    <div class="shead"><div style="flex:1"><h3>Cách duyệt bài</h3></div><button class="ibtn" id="mClose">${UI.x}</button></div>
    <ol class="steps">
      <li>Mỗi thẻ là 1 bài sắp đăng, gồm ảnh/video và câu chữ cho từng kênh. Bấm vào thẻ để xem đủ.</li>
      <li>Bài ổn: bấm <b>Duyệt</b>. Bài sẽ tự đăng đúng giờ.</li>
      <li>Bài cần đổi: ghi góp ý rồi bấm <b>Cần sửa</b>. Bài sẽ không đăng cho tới khi sửa xong và chị duyệt lại.</li>
      <li>Không có gì cần sửa: bấm <b>Duyệt hết tuần này</b> cho nhanh.</li>
      <li>${S.d.cheDoDuyet === 'Đăng cả bài chưa duyệt' ? 'Bài chưa duyệt vẫn tự đăng đúng giờ, chỉ bài bấm Cần sửa mới dừng.' : S.d.cheDoDuyet === 'Chỉ giữ bài có giá, ưu đãi' ? 'Bài có nhắc giá, trả góp, ưu đãi phải được duyệt mới đăng; bài khác tự đăng.' : 'Bài chưa duyệt sẽ không đăng. 17:00 mỗi ngày có email nhắc nếu còn bài 2 ngày tới chưa duyệt.'}</li>
      <li>Tab <b>Tin web</b>: bài Tin tức cho website. Bấm vào bài để đọc đủ, ổn thì <b>Duyệt</b>: bài lên website sau khoảng 15 phút và tự thành 1 bài Facebook có link. Cần đổi thì ghi góp ý, bấm <b>Cần sửa</b>.</li>
      <li>Tab <b>Bình luận</b>: bình luận mới trên Facebook, Instagram, Threads, YouTube. Trả lời ngay tại đây, hoặc bấm Đã xử lý nếu không cần trả lời.</li>
      <li>Tab <b>Quảng cáo</b>: chi tiêu, số khách, chi phí mỗi khách của từng quảng cáo, kèm gợi ý giữ hay tắt. Tăng ngân sách vẫn cần chị đồng ý trước.</li>
      <li>Tab <b>Báo cáo</b>: lượt xem các kênh, khách mới, lái thử, quảng cáo theo tuần.</li>
    </ol>`;
  openModal(); $('#mClose').onclick = closeModal;
}

/* ---------- bình luận ---------- */
const MAU_TL = [
  ['Mời nhắn tin', 'Dạ em cảm ơn anh/chị đã quan tâm ạ. Anh/chị nhắn tin cho trang giúp em mẫu xe và màu mình thích, em gửi thông tin chi tiết ngay ạ.'],
  ['Hỏi giá', 'Dạ giá lăn bánh và ưu đãi tháng này em gửi anh/chị qua tin nhắn cho chính xác ạ. Anh/chị nhắn trang hoặc gọi/Zalo 0909 003 880 giúp em nhé.'],
  ['Lái thử', 'Dạ bên em hỗ trợ lái thử tận nơi khu vực TP.HCM và các tỉnh lân cận ạ. Anh/chị nhắn tin cho trang để em xếp lịch nhé.'],
  ['Cảm ơn', 'Dạ em cảm ơn anh/chị nhiều ạ!']];
const TRA_LOI_DUOC = ['Facebook', 'Instagram', 'Threads'];
const lucMs = s => due({ ngay: String(s).slice(0, 10), gio: String(s).slice(11, 16) || '00:00' });
function truoc(ms) {
  const p = Math.round((Date.now() - ms) / 60e3);
  if (p < 60) return Math.max(p, 1) + ' phút trước';
  if (p < 24 * 60) return Math.round(p / 60) + ' giờ trước';
  return ddmm(ms) + ' ' + new Date(ms + VN).toISOString().slice(11, 16);
}
function demoBL() {
  if (DEMO.bl) return DEMO.bl;
  const now = Date.now(), daDang = k => DEMO.rows.filter(r => r.kenh === k && r.trangThai === 'Đã đăng').slice(-6);
  const bai = (k, i) => { const l = daDang(k === 'YouTube' ? 'Facebook' : k); const r = l[(l.length - 1 - i % Math.max(l.length, 1))] || { ten: 'Limo Green giao khách', link: '' };
    return { bai: r.ten, link: k === 'YouTube' ? 'https://www.youtube.com/' : (r.link || '') }; };
  const L = [['Facebook', 'Minh Tuấn', 'Limo Green bản này lăn bánh ở TP.HCM hết bao nhiêu vậy shop?', 25, '', ''],
    ['Instagram', '@thuha.ng', 'Màu xám ngoài đời có đẹp không ạ?', 70, '', ''],
    ['Facebook', 'Quốc Bảo', 'Cho mình đăng ký lái thử cuối tuần ở Bình Tân được không?', 140, '', ''],
    ['Threads', '@khoa.le', 'Ở chung cư thì sạc xe kiểu gì mọi người?', 210, '', ''],
    ['YouTube', 'Hoàng Phúc', 'Đi Vũng Tàu một lần sạc có đủ không ạ?', 320, '', ''],
    ['Instagram', '@an.tran', 'Chúc mừng anh chị nhận xe mới 🎉', 430, '', ''],
    ['Facebook', 'Lan Phương', 'Trả góp thì trả trước ít nhất bao nhiêu ạ?', 1100, 'Có', 'Đã trả lời'],
    ['Threads', '@vy.pham', 'Xe đẹp quá', 1600, '', 'Đã xử lý']];
  DEMO.bl = L.map((x, i) => Object.assign({ id: x[0].slice(0, 2).toLowerCase() + '_d' + i, kenh: x[0], nguoi: x[1], noiDung: x[2],
    luc: ngayStr(now - x[3] * 60e3) + ' ' + new Date(now - x[3] * 60e3 + VN).toISOString().slice(11, 16), traLoi: x[4], xuLy: x[5], capNhat: '' }, bai(x[0], i)));
  return DEMO.bl;
}
/* ---------- Tin tức website: duyệt bài ---------- */
/** Hiển thị Nội dung bài theo cú pháp của website: "## " tiêu đề, "a | b" bảng, "= " dòng tổng, "~ " chú thích, [chữ](link). */
function khoiTin(t) {
  const web = 'https://vinfastsamcobinhtan.com';
  const ln = s => esc(s).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, a, u) => `<a href="${/^\//.test(u) ? web + u : u}" target="_blank" rel="noopener">${a}</a>`);
  return String(t || '').split(/\n\s*\n/).map(b => {
    b = b.trim(); if (!b) return '';
    if (/^## /.test(b)) return `<h4>${ln(b.slice(3))}</h4>`;
    if (/^~ /.test(b)) return `<p class="tnote">${ln(b.slice(2))}</p>`;
    const ls = b.split('\n');
    if (ls.every(l => / \| /.test(l) || /^= /.test(l))) return `<table class="ttb">${ls.map(l => { const tong = /^= /.test(l), c = l.replace(/^= /, '').split(' | ');
      return `<tr class="${tong ? 'tot' : ''}"><td>${ln(c[0])}</td><td>${ln(c.slice(1).join(' | '))}</td></tr>`; }).join('')}</table>`;
    return `<p>${ls.map(ln).join('<br>')}</p>`;
  }).join('');
}
const ttTag = r => r.trangThai === 'Cần sửa' ? dtag('sua') : dtag('cho');
async function paneTinWeb() {
  const pane = $('#pane');
  if (!S.tw) { pane.innerHTML = '<div class="empty"><span class="spin"></span> Đang tải bài Tin tức…</div>';
    try { S.tw = await call('dsTinWeb'); } catch (e) { pane.innerHTML = `<div class="banner bad">${esc(e)}<button id="twR">Thử lại</button></div>`; $('#twR').onclick = () => { S.tw = null; paneTinWeb(); }; return; } }
  if (S.tab !== 'tw') return;
  const t = S.tw;
  let h = `<p class="muted" style="font-size:13px;margin:4px 2px 10px">Bài Tin tức viết sẵn cho website. Duyệt thì bài lên website sau khoảng 15 phút và tự thành 1 bài Facebook có link lúc 12:00 hôm sau.</p>`;
  h += t.cho.length ? t.cho.map(r => `<div class="slot tw" data-tw="${esc(r.id)}"><div class="thumb lnk">${UI.link}<span>${esc(r.loai || 'Tin')}</span></div><div class="sbody">
      <div class="sline"><span class="scode">${esc(r.ngay)} · ${esc(r.loai)}</span>${ttTag(r)}</div>
      <div class="stitle">${esc(r.tieuDe)}</div><div class="muted" style="font-size:13px;margin-top:2px">${esc(r.moTa)}</div>
      ${r.gopY ? `<div class="gop">Góp ý: ${esc(r.gopY)}</div>` : ''}
      <div class="btns" style="margin-top:8px"><button class="btn" data-twx="${esc(r.id)}">Đọc bài</button>${r.trangThai !== 'Cần sửa' ? `<button class="btn okb" data-twok="${esc(r.id)}">Duyệt</button>` : ''}</div></div></div>`).join('')
    : '<div class="empty">Không có bài Tin tức nào chờ duyệt.</div>';
  if (t.da.length) h += `<label class="f" style="margin-top:16px">Đã lên website gần đây</label><div class="sec" style="padding:4px 14px">${t.da.map(r => `<div class="twda"><span>${esc(r.ngay.slice(0, 5))}</span><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.tieuDe)}</a></div>`).join('')}</div>`;
  pane.innerHTML = h;
  document.querySelectorAll('[data-twx]').forEach(b => b.onclick = e => { e.stopPropagation(); xemTin(b.dataset.twx); });
  document.querySelectorAll('.slot[data-tw]').forEach(b => b.onclick = () => xemTin(b.dataset.tw));
  document.querySelectorAll('[data-twok]').forEach(b => b.onclick = e => { e.stopPropagation(); duyetTin(b.dataset.twok, 'Đã duyệt'); });
}
async function duyetTin(id, kq, note) {
  try { const r = await call('duyetTinWeb', id, kq, note || '');
    toast(kq === 'Cần sửa' ? 'Đã gửi góp ý.' : 'Đã duyệt. Bài lên website sau khoảng 15 phút' + (r && r.fb ? ', bài Facebook đã vào lịch 12:00.' : '.'));
    closeModal(); S.tw = null; await load(true); return true; }
  catch (e) { toast(e); return false; }
}
function xemTin(id) {
  const r = (S.tw.cho || []).find(x => x.id === id); if (!r) return;
  $('#sheet').innerHTML = `
    <div class="shead"><div style="flex:1;min-width:0"><h3>${esc(r.tieuDe)}</h3><div class="sub">${esc(r.loai)} · ${esc(r.ngay)} · ${esc(r.id)}</div></div><button class="ibtn" id="mClose">${UI.x}</button></div>
    ${ttTag(r)}${r.gopY ? `<span class="gop" style="margin-left:6px">Góp ý: ${esc(r.gopY)}</span>` : ''}
    <label class="f">Mô tả (hiện trên Google và Facebook)</label><div class="ndung">${esc(r.moTa)}</div>
    <label class="f">Nội dung</label><div class="tinnd">${khoiTin(r.noiDung)}</div>
    <p class="muted" style="font-size:12.5px">Địa chỉ sau khi lên web: ${esc(r.url || 'chưa có đường dẫn')}${r.nguon ? ` · Nguồn: <a href="${esc(r.nguon)}" target="_blank" rel="noopener">${esc(r.nguon.replace(/^https?:\/\//, ''))}</a>` : ''}</p>
    ${r.trangThai === 'Cần sửa' ? '<p class="note muted" style="font-size:13px">Bài đang chờ sửa theo góp ý. Sửa xong, bài về "Chờ duyệt" để duyệt lại.</p>' : `<label class="f">Góp ý (khi cần sửa)</label><textarea id="twNote" style="min-height:80px" placeholder="VD: thêm ảnh xe, đổi tiêu đề..."></textarea>
    <div class="btns dact"><button class="btn okb" id="twOk">Duyệt, đưa lên website</button><button class="btn danger" id="twSua">Cần sửa</button></div>`}`;
  openModal();
  $('#mClose').onclick = closeModal;
  if ($('#twOk')) $('#twOk').onclick = () => duyetTin(id, 'Đã duyệt');
  if ($('#twSua')) $('#twSua').onclick = () => { const n = $('#twNote').value.trim(); if (!n) { $('#twNote').focus(); return toast('Vui lòng ghi cần sửa gì.'); } duyetTin(id, 'Cần sửa', n); };
}

async function paneBinhLuan() {
  if (!S.bl) {
    $('#pane').innerHTML = '<div class="empty"><span class="spin"></span> Đang tải bình luận…</div>';
    try { S.bl = await call('dsBinhLuan'); } catch (e) { $('#pane').innerHTML = `<div class="err">${esc(e)}</div>`; return; }
    if (S.tab !== 'bl') return;
  }
  const B = S.bl, can = r => r.traLoi !== 'Có' && !r.xuLy;
  const rows = B.rows.slice().sort((a, b) => lucMs(b.luc) - lucMs(a.luc)), nCan = rows.filter(can).length;
  const list = S.blloc === 'cho' ? rows.filter(can) : rows;
  const loi = Object.entries(B.trangThai || {}).filter(([, v]) => v !== 'OK');
  let h = `<div class="sec ngoai"><span class="muted">Ngoài trang này:</span>
    <a class="btn" href="https://business.facebook.com/latest/inbox" target="_blank" rel="noopener">${svg('facebook', '#0866FF')}Tin nhắn FB, IG</a>
    <a class="btn" href="https://www.tiktok.com/tiktokstudio/comment" target="_blank" rel="noopener">${svg('tiktok')}Bình luận TikTok</a>
    <a class="btn" href="https://www.tiktok.com/messages" target="_blank" rel="noopener">${svg('tiktok')}Tin nhắn TikTok</a></div>`;
  if (B.demo) h += '<div class="banner demo" style="margin:0 0 10px">Bình luận dưới đây là giả lập để xem bố cục, bấm Gửi không đăng thật.</div>';
  if (loi.length) h += `<div class="banner bad" style="margin:0 0 10px">Chưa lấy được bình luận ${loi.map(([k, v]) => isAdmin() ? `${esc(k)} (${esc(v)})` : esc(k)).join(', ')}.</div>`;
  h += `<div class="filters blf">${[['cho', 'Cần trả lời' + (nCan ? ' (' + nCan + ')' : '')], ['tat-ca', 'Tất cả']].map(([v, t]) => `<button class="chipf ${S.blloc === v ? 'on' : ''}" data-blloc="${v}">${t}</button>`).join('')}
    <button class="btn" id="layBL" style="margin-left:auto">${UI.refresh}Lấy bình luận mới</button></div>
    <p class="muted bltt">${B.capNhat ? 'Cập nhật ' + esc(B.capNhat) + ' · ' : ''}tự lấy 30 phút một lần, 20 bài gần nhất mỗi kênh.</p>`;
  if (!list.length) h += `<div class="empty">${S.blloc === 'cho' ? 'Không còn bình luận cần trả lời.' : 'Chưa có bình luận nào.'}</div>`;
  h += list.map(r => {
    const c = KENH.find(x => x.k === r.kenh) || KENH[0], mo = S.blMo === r.id;
    const tag = r.traLoi === 'Có' ? '<span class="dtag o">Đã trả lời</span>' : r.xuLy ? '<span class="dtag x">Đã xử lý</span>' : '<span class="dtag p">Cần trả lời</span>';
    const nutTL = TRA_LOI_DUOC.includes(r.kenh) ? (mo ? '' : `<button class="btn pri" data-rep="${esc(r.id)}">Trả lời</button>`)
      : r.link ? `<a class="btn pri" href="${esc(r.link)}" target="_blank" rel="noopener">Trả lời trên ${esc(r.kenh)}</a>` : '';
    return `<div class="bl ${can(r) ? '' : 'xong'}"><div class="blh">${svg(c.ic, c.col)}<b>${esc(r.nguoi)}</b><span class="muted">${esc(truoc(lucMs(r.luc)))}</span>${tag}</div>
      <div class="blt">${esc(r.noiDung)}</div>
      <div class="blp">Bài: ${r.link && /^https?:/.test(r.link) ? `<a href="${esc(r.link)}" target="_blank" rel="noopener">${esc(r.bai || 'xem bài')}</a>` : esc(r.bai)}</div>
      ${mo ? `<div class="rep"><div class="mau">${MAU_TL.map((m, i) => `<button class="chipf" data-mau="${i}">${m[0]}</button>`).join('')}</div>
        <textarea class="in" id="repT" rows="3" placeholder="Nội dung trả lời…"></textarea>
        <p class="note">Giá, ưu đãi: mời khách nhắn tin hoặc gọi, không ghi số trong bình luận công khai.</p>
        <div class="btns"><button class="btn" id="repX">Hủy</button><button class="btn pri" id="repG" data-id="${esc(r.id)}">Gửi trả lời</button></div></div>` : ''}
      <div class="btns">${can(r) ? nutTL : ''}${r.traLoi === 'Có' ? '' : `<button class="btn" data-xl="${esc(r.id)}" data-v="${r.xuLy ? '' : '1'}">${r.xuLy ? 'Bỏ đánh dấu' : 'Đã xử lý'}</button>`}</div></div>`;
  }).join('');
  $('#pane').innerHTML = h;
  document.querySelectorAll('[data-blloc]').forEach(b => b.onclick = () => { S.blloc = b.dataset.blloc; paneBinhLuan(); });
  document.querySelectorAll('[data-rep]').forEach(b => b.onclick = () => { S.blMo = b.dataset.rep; paneBinhLuan(); const t = $('#repT'); if (t) t.focus(); });
  document.querySelectorAll('[data-mau]').forEach(b => b.onclick = () => { $('#repT').value = MAU_TL[+b.dataset.mau][1]; $('#repT').focus(); });
  if ($('#repX')) $('#repX').onclick = () => { S.blMo = ''; paneBinhLuan(); };
  if ($('#repG')) $('#repG').onclick = async () => {
    const b = $('#repG'), id = b.dataset.id, txt = $('#repT').value.trim();
    if (!txt) return toast('Vui lòng nhập nội dung trả lời.');
    b.disabled = true; b.textContent = 'Đang gửi…';
    try {
      await call('traLoiBL', id, txt);
      const r = S.bl.rows.find(x => x.id === id); if (r) { r.traLoi = 'Có'; r.xuLy = 'Đã trả lời'; }
      S.blMo = ''; toast('Đã trả lời.'); load(true);
    } catch (e) { toast(e); b.disabled = false; b.textContent = 'Gửi trả lời'; }
  };
  document.querySelectorAll('[data-xl]').forEach(b => b.onclick = async () => {
    const id = b.dataset.xl, v = !!b.dataset.v;
    try { await call('xuLyBL', [id], v); const r = S.bl.rows.find(x => x.id === id); if (r) r.xuLy = v ? 'Đã xử lý' : ''; toast(v ? 'Đã đánh dấu xử lý.' : 'Đã bỏ đánh dấu.'); load(true); } catch (e) { toast(e); }
  });
  $('#layBL').onclick = async () => {
    const b = $('#layBL'); b.disabled = true; b.lastChild.textContent = 'Đang lấy…';
    try { const k = await call('layBinhLuan'); toast(k && k.moi ? 'Có ' + k.moi + ' bình luận mới.' : 'Không có bình luận mới.'); S.bl = null; load(true); }
    catch (e) { toast(e); b.disabled = false; b.lastChild.textContent = 'Lấy bình luận mới'; }
  };
}

/* ---------- quảng cáo ---------- */
const QC_KY_TEN = [['hom-nay', 'Hôm nay'], ['7-ngay', '7 ngày'], ['30-ngay', '30 ngày'], ['tat-ca', 'Từ đầu']];
const QC_ST = { ACTIVE: ['o', 'Đang chạy'], PAUSED: ['x', 'Tạm dừng'], CAMPAIGN_PAUSED: ['x', 'Chiến dịch dừng'], ADSET_PAUSED: ['x', 'Nhóm QC dừng'],
  PENDING_REVIEW: ['p', 'Đang xét duyệt'], IN_PROCESS: ['p', 'Đang xử lý'], DISAPPROVED: ['s', 'Bị từ chối'], WITH_ISSUES: ['s', 'Có lỗi'] };
const qcLink = id => 'https://adsmanager.facebook.com/adsmanager/manage/ads?act=' + encodeURIComponent(S.qcAct || '') + (id ? '&selected_ad_ids=' + encodeURIComponent(id) : '');
function goiY(a, mt) {
  const kh = a.tinNhan + a.lead, cpk = kh ? a.chi / kh : null, d = v => fmtD(v);
  if (a.trangThai === 'DISAPPROVED') return ['s', 'SỬA', 'Meta từ chối quảng cáo này. Xem lý do trong Trình quản lý, sửa nội dung rồi gửi lại.'];
  if (a.trangThai === 'WITH_ISSUES') return ['s', 'KIỂM TRA', 'Quảng cáo đang có lỗi (thanh toán, trang, bài gốc). Xem trong Trình quản lý.'];
  if (a.trangThai === 'PENDING_REVIEW' || a.trangThai === 'IN_PROCESS') return ['p', 'CHỜ', 'Meta đang xét duyệt, thường dưới 24 giờ.'];
  if (a.trangThai !== 'ACTIVE') return ['x', 'ĐANG DỪNG', kh ? `Lúc chạy: ${kh} khách, ${d(cpk)} mỗi khách.` : 'Không chạy trong kỳ này.'];
  if (a.tanSuat > 3.5) return ['p', 'ĐỔI NỘI DUNG', `Tần suất ${String(a.tanSuat).replace('.', ',')}: mỗi người đã thấy nhiều lần. Thêm quảng cáo mới với nội dung khác, không sửa quảng cáo này.`];
  if (mt) {
    if (!kh && a.chi >= 3 * mt) return ['s', 'TẮT', `Đã tiêu ${d(a.chi)} (hơn 3 lần mục tiêu) mà chưa có khách. Tắt, thử góc nội dung khác.`];
    if (a.chi < 2 * mt) return ['p', 'CHỜ', `Mới tiêu ${d(a.chi)}, chưa đủ 2 lần mục tiêu nên chưa đánh giá được.`];
    if (!kh) return ['p', 'CHỜ', `Chưa có khách. Nếu tiêu tới ${d(3 * mt)} vẫn chưa có thì tắt.`];
    if (cpk <= mt) return ['o', 'GIỮ', `${d(cpk)} mỗi khách, dưới mục tiêu. Giữ nguyên, đừng sửa nội dung. Ổn định 2 tuần thì đề xuất tăng ngân sách (tối đa 20–30%, cần duyệt).`];
    if (cpk <= 1.5 * mt) return ['o', 'GIỮ', `${d(cpk)} mỗi khách, hơi cao hơn mục tiêu. Theo dõi thêm vài ngày.`];
    return ['s', 'SỬA', `${d(cpk)} mỗi khách, cao hơn mục tiêu quá 50%. Giữ định dạng, thêm quảng cáo với góc nội dung mới.`];
  }
  if (a.chi < 300000) return ['p', 'CHỜ', `Mới tiêu ${d(a.chi)}, chưa đủ dữ liệu.`];
  if (!kh && a.chi >= 500000) return ['s', 'TẮT', `Đã tiêu ${d(a.chi)} mà chưa có khách. Tắt, thử góc nội dung khác.`];
  return ['o', 'THEO DÕI', (cpk ? d(cpk) + ' mỗi khách. ' : '') + 'Đặt chi phí mục tiêu mỗi khách để có gợi ý giữ hay tắt rõ hơn.'];
}
function demoQC(ky) {
  const f = { 'hom-nay': 0.14, '7-ngay': 1, '30-ngay': 1, 'tat-ca': 1 }[ky] || 1;
  const bat = (id, md) => S.qcBat && id in S.qcBat ? S.qcBat[id] : md;
  const ad = (id, ten, st, ns, chi, hien, tin, lead, ts) => ({ id, ten, trangThai: st, bat: st === 'ACTIVE', chienDich: 'Tin nhắn T12 (TP.HCM + lân cận)', nhom: 'Nam nữ 25–55', nganSachNgay: ns, nganSachTong: 0,
    anh: '', chi: Math.round(chi * f / 1000) * 1000, hienThi: Math.round(hien * f), tiepCan: Math.round(hien * f / ts), tanSuat: ts, nhap: Math.round(hien * f * 0.014), ctr: 1.4, tinNhan: Math.round(tin * f), lead: Math.round(lead * f) });
  return { ky, demo: true, act: '2359158851681012', mucTieu: S.qcMt != null ? S.qcMt : 0, luc: ngayStr(Date.now()) + ' ' + new Date(Date.now() + VN).toISOString().slice(11, 16),
    tk: { ten: 'VinFast SAMCO', trangThai: 1, daChi: 840000, nguon: 'Số dư khả dụng (giả lập)' },
    ads: [ad('d1', 'Limo Green giao xe thật', bat('d1', true) ? 'ACTIVE' : 'PAUSED', 70000, 490000, 16800, 9, 1, 1.6), ad('d2', 'Limo Green lái thử tận nơi', bat('d2', true) ? 'ACTIVE' : 'PAUSED', 50000, 350000, 12100, 2, 0, 1.4),
      ad('d3', 'VF 3 so tiền xăng', bat('d3', false) ? 'ACTIVE' : 'PAUSED', 30000, 0, 0, 0, 0, 0)] };
}
async function paneQuangCao() {
  const ky = S.qcKy || '7-ngay';
  S.qc = S.qc || {};
  if (!S.qc[ky]) {
    $('#pane').innerHTML = '<div class="empty"><span class="spin"></span> Đang tải quảng cáo…</div>';
    try { S.qc[ky] = await call('dsQuangCao', ky); } catch (e) {
      $('#pane').innerHTML = `<div class="sec"><h4>Chưa đọc được quảng cáo</h4><p class="note">${esc(e)}</p><p class="note">Cần token Facebook có quyền ads_read, ads_management và dòng "Tài khoản quảng cáo" trong Sheet _CauHinh (xem hướng dẫn cài, Bước 8).</p></div>`; return; }
    if (S.tab !== 'qc') return;
  }
  const Q = S.qc[ky]; S.qcAct = Q.act || '';
  const mt = Q.mucTieu || 0, ads = Q.ads.slice().sort((a, b) => (b.trangThai === 'ACTIVE') - (a.trangThai === 'ACTIVE') || b.chi - a.chi);
  const chi = ads.reduce((s, a) => s + a.chi, 0), kh = ads.reduce((s, a) => s + a.tinNhan + a.lead, 0), chay = ads.filter(a => a.trangThai === 'ACTIVE');
  const nsNgay = chay.reduce((s, a) => s + (a.nganSachNgay || 0), 0);
  let h = `<div class="filters blf">${QC_KY_TEN.map(([v, t]) => `<button class="chipf ${ky === v ? 'on' : ''}" data-qcky="${v}">${t}</button>`).join('')}
    ${isAdmin() ? `<a class="btn" style="margin-left:auto" href="${qcLink()}" target="_blank" rel="noopener">${svg('facebook', '#0866FF')}Trình quản lý</a>` : ''}</div>`;
  const vuot = S.d.qc && S.d.qc.vuot;
  if (vuot) h += `<div class="banner bad" style="margin:0 0 10px;display:block"><b>Chi phí mỗi khách vượt mục tiêu 2 ngày liền.</b> ${esc(vuot)}</div>`;
  if (Q.demo) h += '<div class="banner demo" style="margin:0 0 10px">Quảng cáo dưới đây là giả lập để xem bố cục, bấm nút không đổi quảng cáo thật.</div>';
  h += `<div class="kpis" style="margin-top:0">
    <div class="kpi"><small>Chi tiêu</small><b>${fmtD(chi)}</b><span>${QC_KY_TEN.find(x => x[0] === ky)[1].toLowerCase()}</span></div>
    <div class="kpi"><small>Khách nhắn, để lại SĐT</small><b>${fmtN(kh)}</b><span>tin nhắn mới + lead form</span></div>
    <div class="kpi ${mt && kh && chi / kh > 1.5 * mt ? 'bad' : ''}"><small>Chi phí mỗi khách</small><b>${kh ? fmtD(chi / kh) : '–'}</b><span>${mt ? 'mục tiêu ' + fmtD(mt) : 'chưa đặt mục tiêu'}</span></div>
    <div class="kpi"><small>Đang chạy</small><b>${chay.length}</b><span>${nsNgay ? fmtD(nsNgay) + '/ngày' : 'quảng cáo'}</span></div></div>`;
  h += `<div class="sec"><h4>Chi phí mục tiêu mỗi khách</h4>
    <p class="note">Mốc để gợi ý giữ hay tắt. Tuần đầu chưa có số thì để trống; sau 2 tuần lấy chi phí thật nhân 0,8.</p>
    ${isAdmin() ? `<div class="bulk"><input class="in" id="qcMt" inputmode="numeric" placeholder="VD 60.000" value="${mt ? fmtN(mt) : ''}" style="max-width:170px"><span class="muted">đ</span><button class="btn" id="qcMtS">Lưu</button></div>`
      : `<p class="note" style="margin:0"><b>${mt ? fmtD(mt) : 'Chưa đặt'}</b></p>`}</div>`;
  if (!ads.length) h += '<div class="empty">Chưa có quảng cáo nào trong tài khoản.</div>';
  h += ads.map(a => {
    const s = QC_ST[a.trangThai] || ['x', a.trangThai], g = goiY(a, mt), k2 = a.tinNhan + a.lead;
    return `<div class="bl qc"><div class="blh">${a.anh ? `<img class="qth" src="${esc(a.anh)}" alt="">` : ''}<div style="flex:1;min-width:0"><b>${esc(a.ten)}</b><div class="muted qsub">${esc([a.chienDich, a.nhom].filter(Boolean).join(' · '))}</div></div><span class="dtag ${s[0]}">${s[1]}</span></div>
      <div class="qm">
        <div><small>Chi tiêu</small><b>${fmtD(a.chi)}</b></div><div><small>Khách</small><b>${fmtN(k2)}</b><span>${a.tinNhan} tin nhắn${a.lead ? ' · ' + a.lead + ' lead' : ''}</span></div>
        <div><small>Mỗi khách</small><b>${k2 ? fmtD(a.chi / k2) : '–'}</b></div><div><small>Tiếp cận</small><b>${fmtN(a.tiepCan)}</b><span>tần suất ${String(a.tanSuat || 0).replace('.', ',')}</span></div>
        <div><small>Nhấp</small><b>${fmtN(a.nhap)}</b><span>CTR ${String(a.ctr || 0).replace('.', ',')}%</span></div><div><small>Ngân sách</small><b>${a.nganSachNgay ? fmtD(a.nganSachNgay) : a.nganSachTong ? fmtD(a.nganSachTong) : '–'}</b><span>${a.nganSachNgay ? 'mỗi ngày' : a.nganSachTong ? 'cả đợt' : 'theo chiến dịch'}</span></div></div>
      <div class="gy ${g[0]}"><b>${g[1]}</b> ${esc(g[2])}</div>
      ${isAdmin() ? `<div class="btns" style="margin-top:8px">${a.bat ? `<button class="btn" data-qcoff="${esc(a.id)}">Tạm dừng</button>` : `<button class="btn pri" data-qcon="${esc(a.id)}">Bật lại</button>`}
        <a class="btn" href="${qcLink(a.id)}" target="_blank" rel="noopener">Xem, sửa</a></div>` : ''}</div>`;
  }).join('');
  // bài tự nhiên nên đẩy
  const han = Date.now() - 14 * 864e5, top = S.d.rows.filter(r => ['Facebook', 'Instagram'].includes(r.kenh) && r.trangThai === 'Đã đăng' && due(r) >= han && +r.tuongTac > 0)
    .sort((a, b) => (+b.tuongTac) - (+a.tuongTac)).slice(0, 3);
  h += `<div class="sec"><h4>Bài nên đẩy</h4><p class="note">Bài đăng tự nhiên 14 ngày qua có nhiều tương tác nhất. Chỉ đẩy bài đã có tương tác tốt; tăng ngân sách cần người duyệt đồng ý.</p>
    ${top.length ? top.map(r => `<div class="task"><div class="tt"><b>${esc(r.ten)}</b><span>${esc(r.kenh)} · ${esc(r.ngay.slice(0, 5))} · ${fmtN(+r.luotXem)} lượt xem · ${fmtN(+r.tuongTac)} tương tác</span></div>
      ${r.link && /^https?:/.test(r.link) ? `<div class="btns"><a class="btn" href="${esc(r.link)}" target="_blank" rel="noopener">Xem bài</a></div>` : ''}</div>`).join('') : '<p class="note">Chưa có số liệu bài đăng.</p>'}</div>`;
  h += `<p class="muted bltt">${Q.tk && Q.tk.ten ? 'Tài khoản ' + esc(Q.tk.ten) + ' · ' : ''}${Q.tk && Q.tk.nguon ? esc(Q.tk.nguon) + ' · ' : ''}cập nhật ${esc(Q.luc)}. Số Meta có thể chậm vài giờ.</p>`;
  $('#pane').innerHTML = h;
  document.querySelectorAll('[data-qcky]').forEach(b => b.onclick = () => { S.qcKy = b.dataset.qcky; paneQuangCao(); });
  const doi = async (id, bat) => {
    const a = ads.find(x => x.id === id);
    if (!confirm((bat ? 'Bật lại' : 'Tạm dừng') + ' quảng cáo "' + a.ten + '"?')) return;
    try { await call('datQuangCao', id, bat); toast(bat ? 'Đã bật lại.' : 'Đã tạm dừng.'); S.qc = {}; if (S.demo) { S.qcBat = S.qcBat || {}; S.qcBat[id] = bat; } paneQuangCao(); } catch (e) { toast(e); }
  };
  document.querySelectorAll('[data-qcoff]').forEach(b => b.onclick = () => doi(b.dataset.qcoff, false));
  document.querySelectorAll('[data-qcon]').forEach(b => b.onclick = () => doi(b.dataset.qcon, true));
  if ($('#qcMtS')) $('#qcMtS').onclick = async () => {
    try { const n = await call('datMucTieuQC', $('#qcMt').value); if (S.demo) S.qcMt = n; toast(n ? 'Đã lưu mục tiêu.' : 'Đã xóa mục tiêu.'); S.qc = {}; load(true); } catch (e) { toast(e); }
  };
}

/* ---------- báo cáo tuần ---------- */
const fmtN = v => v == null || isNaN(v) ? '–' : Math.round(v).toLocaleString('vi-VN');
const fmtD = v => v == null || isNaN(v) ? '–' : Math.round(v).toLocaleString('vi-VN') + ' đ';
function delta(a, b) {
  if (a == null || b == null || !b) return '';
  const p = Math.round((a - b) / b * 100);
  return `<span class="dl ${p > 0 ? 'up' : p < 0 ? 'down' : ''}">${p > 0 ? '▲' : p < 0 ? '▼' : ''} ${Math.abs(p)}%</span>`;
}
const vnNum = v => { const n = parseFloat(String(v == null ? '' : v).replace(/[^\d,-]/g, '').replace(',', '.')); return isNaN(n) ? null : n; };
function tuanMacDinh() { const now = Date.now(), ws = weekStart(now); return (now - ws) < 2 * 864e5 ? ws - 7 * 864e5 : ws; }
async function paneBaoCao() {
  if (!S.tuan) S.tuan = tuanMacDinh();
  const key = ngayStr(S.tuan + 1);
  if (!S.bc[key]) {
    $('#pane').innerHTML = '<div class="empty"><span class="spin"></span> Đang tải báo cáo…</div>';
    try { S.bc[key] = await call('baoCao', key); } catch (e) { $('#pane').innerHTML = `<div class="err">${esc(e)}</div>`; return; }
    if (S.tab !== 'bc') return;
  }
  const B = S.bc[key], N = B.nay || {}, T = B.truoc || {}, g = (o, k) => o[k] == null ? null : o[k];
  const kenh = ['Facebook', 'Instagram', 'Threads', 'TikTok', 'YouTube'];
  const xemNay = kenh.reduce((a, k) => a + (g(N, k + '|Lượt xem') || 0), 0), xemTruoc = kenh.reduce((a, k) => a + (g(T, k + '|Lượt xem') || 0), 0);
  const kd = B.khach && B.khach.dong, kt = B.khachTruoc && B.khachTruoc.dong, kc = B.khach && B.khach.cot;
  const kv = (row, i) => row ? vnNum(row[i]) : null;
  const qcTong = (g(N, 'Quảng cáo|Tin nhắn mới') || 0) + (g(N, 'Quảng cáo|Lead form') || 0), chi = g(N, 'Quảng cáo|Chi tiêu');
  const isNow = S.tuan === weekStart(Date.now()), loi = Object.entries(B.trangThai || {}).filter(([, v]) => v !== 'OK');
  let h = `<div class="wk"><button class="btn" id="wPrev">‹</button><div class="wkt"><b>Tuần ${esc(B.tu.slice(0, 5))} – ${esc(B.den.slice(0, 5))}</b><span>${isNow ? 'tuần này, chưa hết tuần' : 'so với tuần trước đó'}</span></div><button class="btn" id="wNext" ${isNow ? 'disabled' : ''}>›</button></div>`;
  if (B.demo) h += '<div class="banner demo" style="margin:0 0 10px">Số liệu trong báo cáo này là giả lập để xem bố cục.</div>';
  h += `<div class="kpis" style="margin-top:0">
    <div class="kpi"><small>Lượt xem</small><b>${fmtN(xemNay)}</b><span>${delta(xemNay, xemTruoc)} cả 5 kênh</span></div>
    <div class="kpi"><small>Khách mới</small><b>${fmtN(kv(kd, 2))}</b><span>${delta(kv(kd, 2), kv(kt, 2))} theo Sổ khách</span></div>
    <div class="kpi"><small>Lái thử</small><b>${fmtN(kv(kd, 10))}</b><span>${delta(kv(kd, 10), kv(kt, 10))} tuần trước ${fmtN(kv(kt, 10))}</span></div>
    <div class="kpi"><small>Đặt cọc</small><b>${fmtN(kv(kd, 11))}</b><span>tuần trước ${fmtN(kv(kt, 11))}</span></div></div>`;
  h += `<div class="sec"><h4>Mạng xã hội</h4><div class="tw"><table class="rp"><thead><tr><th>Kênh</th><th>Lượt xem</th><th>Tương tác</th><th>Theo dõi</th></tr></thead><tbody>
    ${kenh.map(k => { const c = KENH.find(x => x.k === k);
      return `<tr><td><span class="kl">${svg(c.ic, c.col)}${k}</span></td><td>${fmtN(g(N, k + '|Lượt xem'))} ${delta(g(N, k + '|Lượt xem'), g(T, k + '|Lượt xem'))}</td><td>${fmtN(g(N, k + '|Tương tác'))}</td><td>${fmtN(g(N, k + '|Người theo dõi'))}</td></tr>`; }).join('')}
    <tr class="tot"><td>Tổng</td><td>${fmtN(xemNay)} ${delta(xemNay, xemTruoc)}</td><td></td><td></td></tr></tbody></table></div>
    ${isAdmin() ? `<div class="bulk" style="margin-top:10px"><span class="muted" style="font-size:13px">TikTok chưa lấy tự động được, anh xem ở TikTok Studio &gt; Phân tích rồi nhập:</span><input class="in" id="tkV" inputmode="numeric" placeholder="Lượt xem tuần này" value="${g(N, 'TikTok|Lượt xem') != null ? fmtN(g(N, 'TikTok|Lượt xem')) : ''}" style="max-width:190px"><button class="btn" id="tkS">Lưu</button></div>` : ''}</div>`;
  const ht = g(N, 'Website|Hiển thị trên Google'), bm = g(N, 'Website|Bấm từ Google');
  h += `<div class="sec"><h4>Website</h4><div class="tw"><table class="rp"><thead><tr><th></th><th>Trong tuần</th><th>So tuần trước</th></tr></thead><tbody>
    <tr><td>Hiện trên Google</td><td>${fmtN(ht)}</td><td>${delta(ht, g(T, 'Website|Hiển thị trên Google'))}</td></tr>
    <tr><td>Bấm vào từ Google</td><td>${fmtN(bm)}</td><td>${delta(bm, g(T, 'Website|Bấm từ Google'))}</td></tr>
    <tr><td>Đăng ký qua form</td><td>${fmtN(g(N, 'Website|Đăng ký form'))}</td><td>${delta(g(N, 'Website|Đăng ký form'), g(T, 'Website|Đăng ký form'))}</td></tr></tbody></table></div>
    <p class="note" style="margin:8px 0 0">Số Google chậm 2–3 ngày. Đăng ký chỉ đếm số lượng, không lấy tên, SĐT.</p></div>`;
  h += `<div class="sec"><h4>Quảng cáo Meta</h4>${chi == null ? '<p class="note">Chưa có số liệu quảng cáo tuần này.</p>' : `<div class="tw"><table class="rp"><tbody>
    <tr><td>Chi tiêu</td><td>${fmtD(chi)}</td><td>${delta(chi, g(T, 'Quảng cáo|Chi tiêu'))}</td></tr>
    <tr><td>Tin nhắn mới</td><td>${fmtN(g(N, 'Quảng cáo|Tin nhắn mới'))}</td><td>${delta(g(N, 'Quảng cáo|Tin nhắn mới'), g(T, 'Quảng cáo|Tin nhắn mới'))}</td></tr>
    <tr><td>Lead form</td><td>${fmtN(g(N, 'Quảng cáo|Lead form'))}</td><td></td></tr>
    <tr class="tot"><td>Chi phí mỗi tin nhắn/lead</td><td>${qcTong ? fmtD(chi / qcTong) : '–'}</td><td></td></tr></tbody></table></div>`}</div>`;
  h += `<div class="sec"><h4>Khách (Sổ khách)</h4>${!kd ? `<p class="note">${B.khach && B.khach.loi ? 'Chưa đọc được Sổ khách.' : 'Sổ khách chưa có dòng của tuần này.'}</p>` : `<div class="tw"><table class="rp"><tbody>
    ${[3, 4, 5, 6, 7, 8, 9].map(i => `<tr><td>${esc(kc[i])}</td><td>${fmtN(kv(kd, i))}</td><td></td></tr>`).join('')}
    <tr class="tot"><td>Khách mới</td><td>${fmtN(kv(kd, 2))}</td><td>${delta(kv(kd, 2), kv(kt, 2))}</td></tr>
    <tr><td>Lái thử</td><td>${fmtN(kv(kd, 10))}</td><td>${delta(kv(kd, 10), kv(kt, 10))}</td></tr>
    <tr><td>Đặt cọc</td><td>${fmtN(kv(kd, 11))}</td><td></td></tr>
    <tr><td>Chi phí mỗi khách</td><td>${esc(kd[13] && kd[13] !== '-' ? kd[13] + ' đ' : '–')}</td><td></td></tr>
    ${kd.length > 15 ? `<tr class="tot"><td>Khách nóng</td><td>${fmtN(kv(kd, 14))}</td><td>${delta(kv(kd, 14), kv(kt, 14))}</td></tr>
    <tr><td>Chi phí mỗi khách nóng</td><td>${esc(kd[15] && kd[15] !== '-' ? kd[15] + ' đ' : '–')}</td><td></td></tr>` : ''}</tbody></table></div>`}</div>`;
  h += `<div class="sec"><h4>Bài nhiều lượt xem</h4><p class="note">Bài xem nhiều, tương tác tốt là ứng viên để chạy quảng cáo.</p>
    ${(B.top || []).length ? B.top.slice(0, 8).map((t, i) => { const c = KENH.find(x => x.k === t.kenh) || KENH[0];
      return `<div class="topr"><span class="rk">${i + 1}</span>${svg(c.ic, c.col)}<div class="tt"><b>${esc(t.ten)}</b><span>${esc(t.ngay.slice(0, 5))} ${esc(t.gio)} · ${fmtN(t.tuongTac)} tương tác</span></div><b class="tv">${fmtN(t.xem)}</b>${t.link ? `<a class="btn" href="${esc(t.link)}" target="_blank" rel="noopener">Xem</a>` : ''}</div>`; }).join('')
      : '<p class="note">Chưa có số liệu từng bài tuần này.</p>'}</div>`;
  h += `<div class="btns" style="margin:4px 0 8px"><button class="btn pri" id="bcCopy">Chép báo cáo</button>${isAdmin() ? '<button class="btn" id="bcUp">Cập nhật số liệu ngay</button>' : ''}</div>
    <p class="muted" style="font-size:12.5px">Số liệu tự cập nhật 6:00 mỗi sáng${B.capNhat ? ', lần gần nhất ' + esc(B.capNhat) : ''}.${loi.length ? ' Chưa lấy được: ' + loi.map(([k, v]) => esc(k) + (isAdmin() ? ' (' + esc(v) + ')' : '')).join('; ') + '.' : ''}</p>`;
  $('#pane').innerHTML = h;
  $('#wPrev').onclick = () => { S.tuan -= 7 * 864e5; paneBaoCao(); };
  $('#wNext').onclick = () => { if (!isNow) { S.tuan += 7 * 864e5; paneBaoCao(); } };
  $('#bcCopy').onclick = () => copy([`BÁO CÁO TUẦN ${B.tu.slice(0, 5)} – ${B.den.slice(0, 5)}`,
    `Lượt xem: ${fmtN(xemNay)} (${kenh.map(k => k + ' ' + fmtN(g(N, k + '|Lượt xem'))).join(', ')})`,
    `Khách mới: ${fmtN(kv(kd, 2))}${kd && kd.length > 15 ? ' (nóng ' + fmtN(kv(kd, 14)) + ')' : ''} · Lái thử: ${fmtN(kv(kd, 10))} · Đặt cọc: ${fmtN(kv(kd, 11))}`,
    chi != null ? `Quảng cáo: chi ${fmtD(chi)}, ${fmtN(qcTong)} tin nhắn/lead, ${qcTong ? fmtD(chi / qcTong) : '–'} mỗi tin nhắn/lead` : 'Quảng cáo: chưa chạy',
    `Website: ${fmtN(ht)} lượt hiện trên Google, ${fmtN(bm)} lượt bấm, ${fmtN(g(N, 'Website|Đăng ký form'))} đăng ký`,
    (B.top || [])[0] ? `Bài nổi bật: ${B.top[0].ten} (${B.top[0].kenh}, ${fmtN(B.top[0].xem)} lượt xem)` : ''].filter(Boolean).join('\n'));
  if ($('#tkS')) $('#tkS').onclick = async () => { const v = $('#tkV').value.trim(); if (!v) return toast('Vui lòng nhập số.');
    try { await call('nhapTay', key, 'TikTok', 'Lượt xem', v); toast('Đã lưu.'); delete S.bc[key]; paneBaoCao(); } catch (e) { toast(e); } };
  if ($('#bcUp')) $('#bcUp').onclick = async e => { const b = e.target; b.disabled = true; b.innerHTML = '<span class="spin"></span> Đang lấy số liệu…';
    try { await call('capNhatSoLieu'); S.bc = {}; toast('Đã cập nhật số liệu.'); paneBaoCao(); } catch (er) { toast(er); b.disabled = false; b.textContent = 'Cập nhật số liệu ngay'; } };
}

/* ---------- cách hoạt động ---------- */
function help() {
  $('#sheet').innerHTML = `
    <div class="shead"><div style="flex:1"><h3>Cách hoạt động</h3><div class="sub">Facebook, Instagram, Threads tự đăng; TikTok, YouTube anh hẹn tay.</div></div><button class="ibtn" id="mClose">${UI.x}</button></div>
    <ol class="steps">
      <li><b>Lịch nằm trong Google Sheet</b> (tab LICH): mỗi bài mỗi kênh là 1 dòng, có giờ đăng, nội dung, tệp ảnh/video, trạng thái.</li>
      <li><b>Cứ 5 phút Apps Script kiểm lịch 1 lần.</b> Khoảng 20 phút trước giờ đăng, nó gửi ảnh/video cho Meta chuẩn bị sẵn.</li>
      <li><b>Đúng giờ thì đăng</b> lên Facebook, Instagram, Threads, ghi link bài vào Sheet. Chip chuyển xanh lá "Đã đăng", bấm vào xem bài.</li>
      <li><b>Lỗi thì báo:</b> chip đỏ, email về hộp thư anh, ghi trong Nhật ký. Sửa xong bấm "Đăng ngay". Quá 3 giờ chưa đăng được thì hệ thống không tự đăng nữa, chờ anh quyết.</li>
      <li><b>TikTok, YouTube:</b> tab "Việc cần làm" liệt kê bài cần hẹn, có nút tải video, chép chữ, mở Studio. Hẹn xong bấm "Đã hẹn".</li>
      <li><b>Công tắc Tự đăng</b> ở góc trên: tắt là dừng ngay mọi bài tự đăng.</li>
      <li><b>Duyệt bài:</b> người duyệt đăng nhập bằng mã riêng, chỉ thấy phần duyệt và báo cáo. ${esc(S.d.cheDoDuyet === 'Đăng cả bài chưa duyệt' ? 'Bài chưa duyệt vẫn tự đăng, bài bị bấm "Cần sửa" thì dừng.' : S.d.cheDoDuyet === 'Chỉ giữ bài có giá, ưu đãi' ? 'Bài có giá, ưu đãi phải duyệt mới đăng.' : 'Bài chưa duyệt không tự đăng.')} Góp ý "Cần sửa" hiện ở Việc cần làm.</li>
      <li><b>Bình luận:</b> 30 phút một lần lấy bình luận mới của 20 bài gần nhất mỗi kênh (Facebook, Instagram, Threads, YouTube). Trả lời Facebook, Instagram, Threads ngay trong trang; YouTube, TikTok mở trang gốc. Tin nhắn vẫn trả lời ở hộp thư Meta Business Suite.</li>
      <li><b>Soát giá:</b> từ 24 giờ trước giờ đăng, bài nào ghi số tiền (từ 150 triệu) không có trong bảng giá website hoặc dòng "Số tiền được phép" của _CauHinh thì bị giữ lại, chip "Lệch giá", có email báo. Sửa xong hệ thống tự đăng lại đúng giờ.</li>
      <li><b>Tin web:</b> bài Tin tức mới viết nằm ở trạng thái "Chờ duyệt" trong Sheet website. Người duyệt (hoặc anh) đọc và bấm Duyệt trong tab Tin web: bài chuyển "Đã đăng", website tự dựng lại trong khoảng 15 phút.</li>
      <li><b>Tin tức website lên fanpage:</b> mỗi giờ kiểm mục Tin tức của website, bài mới đăng (trong 3 ngày) được thêm vào lịch thành bài Facebook có link, 12:00 ngày kế tiếp còn trống, mỗi ngày 1 bài. Bài này cũng qua duyệt và soát giá như bài khác.</li>
      <li><b>Tin (Story):</b> khi bật, video vừa tự đăng lên Facebook, Instagram được đăng thêm lên Tin của trang, trong 12 giờ sau giờ đăng. Bật, tắt ở Cài đặt.</li>
      <li><b>Quảng cáo:</b> số từng quảng cáo theo kỳ, gợi ý GIỮ / SỬA / TẮT / CHỜ theo chi phí mục tiêu mỗi khách, nút tạm dừng, bật lại. Tạo quảng cáo mới làm trong Trình quản lý quảng cáo. Mỗi giờ kiểm 1 lần: quảng cáo bị từ chối, hoặc chi phí mỗi khách vượt mục tiêu 2 ngày liền thì báo email.</li>
      <li><b>Báo cáo:</b> 6:00 mỗi sáng lấy lượt xem Facebook, Instagram, Threads, YouTube, số Google và đăng ký của website, số quảng cáo; khách, lái thử, đặt cọc lấy từ Sổ khách (không lấy SĐT). TikTok nhập tay 1 số mỗi tuần.</li>
    </ol>
    <label class="f">Ý nghĩa màu chip</label>
    <div class="chs" style="margin-top:4px"><span class="ch ok">Đã đăng / Đã hẹn</span><span class="ch auto">Tự đăng (chờ tới giờ)</span><span class="ch run">Đang đăng</span><span class="ch hand">Cần hẹn tay / Chờ duyệt</span><span class="ch bad">Lỗi / Quá giờ / Cần sửa</span><span class="ch off">Tạm dừng / Chờ clip</span></div>
    <p class="muted" style="font-size:12.5px;margin-top:14px">Token Meta, App Secret chỉ lưu trong Apps Script, không nằm trên trang này. Trang chỉ gọi được Apps Script khi có mã PIN.</p>`;
  openModal();
  $('#mClose').onclick = closeModal;
}

/* ---------- cài đặt, kết nối ---------- */
async function settings() {
  let k = S.d.ketNoi || {};
  const tc = S.d.tuyChon || {};
  const tick = o => o ? '<span class="ok-t">✓</span>' : '<span class="bad-t">chưa</span>';
  $('#sheet').innerHTML = `
    <div class="shead"><div style="flex:1"><h3>Cài đặt, kết nối</h3><div class="sub">Token, App Secret được lưu trong Apps Script, không lưu trên trang này.</div></div><button class="ibtn" id="mClose">${UI.x}</button></div>
    <div class="sec" style="box-shadow:none;border:1px solid var(--line)">
      <h4>1. Khóa ứng dụng Meta</h4><p class="note">Facebook, Instagram: ${tick(k.app && k.app.fb)} · Threads: ${tick(k.app && k.app.th)}</p>
      <p class="note">Lấy ở developers.facebook.com, mục Cài đặt ứng dụng &gt; Thông tin cơ bản. Để trống ô nào thì giữ giá trị cũ.</p>
      <div class="setgrid"><input class="in" id="kFbId" placeholder="App ID (Facebook, Instagram)"><input class="in" id="kFbSec" type="password" placeholder="App Secret (Facebook, Instagram)">
      <input class="in" id="kThId" placeholder="Threads App ID"><input class="in" id="kThSec" type="password" placeholder="Threads App Secret"></div>
      <div class="btns" style="margin-top:8px"><button class="btn pri" id="kSave">Lưu khóa</button></div>
    </div>
    <div class="sec" style="box-shadow:none;border:1px solid var(--line)">
      <h4>2. Facebook + Instagram ${tick(k.fb && k.fb.ok)} ${tick(k.ig && k.ig.ok)}</h4>
      <p class="note">${k.fb && k.fb.ok ? 'Đang nối: ' + esc(k.fb.ten) + (k.ig && k.ig.ok ? ' + @' + esc(k.ig.ten) : ' (chưa thấy Instagram)') + (k.fb.het ? '. Token người dùng hết hạn ' + esc(k.fb.het) : '') + '. ' : ''}
      Mở <a href="https://developers.facebook.com/tools/explorer/" target="_blank" rel="noopener">Graph API Explorer</a>, chọn ứng dụng, tick đủ quyền theo hướng dẫn (có read_insights, instagram_manage_insights, ads_read để lấy số liệu), bấm Generate Access Token, chép token dán vào đây.</p>
      <textarea id="fbTok" style="min-height:70px" placeholder="Dán User Access Token"></textarea>
      <div class="btns" style="margin-top:8px"><button class="btn pri" id="fbGo">Kết nối Facebook + Instagram</button></div>
    </div>
    <div class="sec" style="box-shadow:none;border:1px solid var(--line)">
      <h4>3. Threads ${tick(k.th && k.th.ok)}</h4>
      <p class="note">${k.th && k.th.ok ? 'Đang nối @' + esc(k.th.ten) + (k.th.het ? ', token tự gia hạn, hạn hiện tại ' + esc(k.th.het) : '') + '. ' : ''}Link chuyển hướng cần dán vào phần cài đặt Threads của ứng dụng:</p>
      <div class="bulk"><input class="in" id="rdUrl" readonly value="${esc(k.redirect || '')}"><button class="btn" id="rdCp">Chép</button></div>
      <div class="btns" style="margin-top:8px"><button class="btn pri" id="thGo">Kết nối Threads</button></div>
      <p class="note" style="margin-top:8px">Hoặc dán token Threads:</p>
      <textarea id="thTok" style="min-height:60px" placeholder="Dán Threads access token"></textarea>
      <div class="btns" style="margin-top:8px"><button class="btn" id="thTokGo">Lưu token Threads</button></div>
    </div>
    <div class="sec" style="box-shadow:none;border:1px solid var(--line)">
      <h4>4. Đăng thêm tự động</h4>
      <div class="opt"><span><b>Tin tức website lên fanpage</b><small>Bài Tin tức mới trên website thành bài Facebook có link, 12:00 hôm sau.</small></span><button class="switch ${tc.tinTuc ? 'on' : ''}" data-opt="Tin tức lên fanpage" data-v="${tc.tinTuc ? 1 : 0}"><i></i>${tc.tinTuc ? 'Bật' : 'Tắt'}</button></div>
      <div class="opt"><span><b>Video lên Tin (Story) Facebook, Instagram</b><small>Video đã tự đăng được đăng thêm lên Tin, hiện 24 giờ.</small></span><button class="switch ${tc.tin ? 'on' : ''}" data-opt="Đăng Tin (Story)" data-v="${tc.tin ? 1 : 0}"><i></i>${tc.tin ? 'Bật' : 'Tắt'}</button></div>
      <div class="btns" style="margin-top:8px"><button class="btn" id="tTin">Lấy tin tức website ngay</button></div>
    </div>
    <div class="btns"><button class="btn" id="tTest">Kiểm tra kết nối</button><button class="btn" id="tNap">Nạp lịch mới từ web</button><button class="btn danger" id="tOut">Đăng xuất thiết bị này</button></div>
    <div id="tOutBox" style="margin-top:10px;font-size:13px"></div>`;
  openModal();
  $('#mClose').onclick = closeModal;
  const busy = async (btn, fn) => { const t = btn.textContent; btn.disabled = true; btn.innerHTML = '<span class="spin"></span> ' + t; try { await fn(); } catch (e) { toast(e); } btn.disabled = false; btn.textContent = t; };
  $('#kSave').onclick = e => busy(e.target, async () => { await call('luuKhoaApp', { fbId: $('#kFbId').value, fbSecret: $('#kFbSec').value, thId: $('#kThId').value, thSecret: $('#kThSec').value }); toast('Đã lưu khóa.'); await load(true); settings(); });
  $('#fbGo').onclick = e => busy(e.target, async () => { const t = $('#fbTok').value.trim(); if (!t) throw 'Vui lòng dán token.'; await call('ketNoiFacebook', t); toast('Đã kết nối Facebook.'); await load(true); settings(); });
  $('#thTokGo').onclick = e => busy(e.target, async () => { const t = $('#thTok').value.trim(); if (!t) throw 'Vui lòng dán token.'; await call('ketNoiThreads', t); toast('Đã kết nối Threads.'); await load(true); settings(); });
  $('#thGo').onclick = e => busy(e.target, async () => { if (S.demo) throw 'Bản xem thử không kết nối thật.'; const u = await call('linkThreads'); window.open(u, '_blank'); toast('Đăng nhập Threads ở tab mới, xong quay lại bấm Tải lại.'); });
  $('#rdCp').onclick = () => copy($('#rdUrl').value);
  $('#tTest').onclick = e => busy(e.target, async () => { const r = await call('thuKetNoi');
    $('#tOutBox').innerHTML = Object.entries({ Facebook: r.fb, Instagram: r.ig, Threads: r.th, 'Hạn mức Instagram': r.igQuota }).filter(x => x[1]).map(([a, b]) => `<div><b>${a}:</b> <span class="${/^OK/.test(b) ? 'ok-t' : ''}">${esc(b)}</span></div>`).join(''); });
  $('#tNap').onclick = e => busy(e.target, async () => { const r = await call('napLich'); toast(`Đã nạp ${r.them} dòng mới.`); load(true); });
  $('#tOut').onclick = () => logout();
  document.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => busy(b, async () => { const bat = b.dataset.v !== '1'; await call('datTuyChon', b.dataset.opt, bat); toast((bat ? 'Đã bật: ' : 'Đã tắt: ') + b.dataset.opt + '.'); await load(true); settings(); }));
  $('#tTin').onclick = e => busy(e.target, async () => { const r = await call('layTinTuc'); toast(r.them ? `Đã thêm ${r.them} bài tin tức vào lịch Facebook.` : 'Không có tin tức mới.'); load(true); });
}
function logout() { localStorage.removeItem(LS_KEY); closeModal(); S.d = null; loginView(); }

/* ---------- tiện ích ---------- */
function openModal() { $('#modal').classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeModal() { $('#modal').classList.remove('open'); document.body.style.overflow = ''; }
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
let tT;
function toast(m) { const t = $('#toast'); t.textContent = String(m); t.classList.add('show'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('show'), 2600); }
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('Đã chép.'); return; } catch (e) { }
  const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); toast('Đã chép.'); } catch (e) { toast('Không chép được, vui lòng chép tay.'); }
  ta.remove();
}
setInterval(() => { if (S.d && !S.demo && document.visibilityState === 'visible' && !$('#modal').classList.contains('open')) load(true); }, 60000);
start();
