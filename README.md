# Trung tâm kênh VinFast SAMCO

Giao diện quản lý lịch đăng 5 kênh (Facebook, Instagram, Threads, TikTok, YouTube) và kho ảnh, video để Meta tải về khi tự đăng.

- `index.html`, `app.js`: giao diện (GitHub Pages). Không chứa token hay mật khẩu.
- `media/`: ảnh, video bài đăng (công khai vì Meta cần tải về).
- `lich.json`: lịch đăng để Apps Script nạp vào Sheet.
- Mã Apps Script và Sheet dữ liệu nằm ở Google Drive của chủ dự án (không ở repo này).

## Phiên bản
- 1.0.0 (11/12/2026): lịch 5 kênh, tự đăng Facebook, Instagram, Threads; việc hẹn tay TikTok, YouTube; số khách tuần từ Sổ khách.
- 1.1.0 (14/12/2026): duyệt bài (mã người duyệt), tab Báo cáo tuần.
- 1.2.0 (15/12/2026): tab Bình luận (Facebook, Instagram, Threads, YouTube).
- 1.3.0 (15/12/2026): tab Quảng cáo (số liệu, gợi ý, tạm dừng/bật lại).
- 1.4.0 (17/12/2026): soát giá trước giờ đăng, khách nóng, cảnh báo chi phí mỗi khách.
- 1.5.0 (17/12/2026): tin tức website lên fanpage, video lên Tin (Story) Facebook, Instagram.
- 1.6.0 (17/12/2026): tab Tin web, duyệt bài Tin tức website.
