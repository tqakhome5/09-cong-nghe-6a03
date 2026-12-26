# Sổ Cái 2 Chiều — Công nghệ 6 (Lớp 6A03)

> **Link Web GitHub Pages:** `https://tqakhome5.github.io/09-cong-nghe-6a03/`  
> **Kho GitHub (Public):** https://github.com/tqakhome5/09-cong-nghe-6a03

---

## DANH MỤC SẢN PHẨM ĐẦU RA (DELIVERABLES REGISTRY)

| STT | Chủ đề / Phân môn | Tên sản phẩm / Bài học | File nguồn | Trạng thái | Ghi chú |
| :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | Hạ tầng | Cổng Học Tập Công nghệ 6 | [index.html](index.html) | ✅ Hoàn tất | Goldilocks `1.2–1.8` màn hình · Mindmap SVG `.khtn-mindmap-stage` · 437 dòng |
| 2 | Tổng ôn | Đấu trường Tổng ôn 10 điểm (4 Chương) | [cong-nghe-tong-quan-on-thi.html](cong-nghe-tong-quan-on-thi.html) | ✅ Hoàn tất | 24 câu Phản xạ 60s · 10 Quy tắc Che ô · 12 Flashcard · 6 Tự luận · 20 câu Thi thử (1.882 dòng) |
| 3 | Tổng ôn | Dữ liệu Đấu trường Tổng ôn | [assets/data/on-thi-data.js](assets/data/on-thi-data.js) | ✅ Hoàn tất | 100% chi tiết barem 4 Chương (`window.CN6_ON_THI_DATA`) |
| 4 | Hạ tầng | Thư viện dùng chung (Dark Mode + TTS + Share + SubjectProgress) | [assets/common.js](assets/common.js) | ✅ Sẵn sàng | Key `cong_nghe_6_theme`, TTS `< 170` ký tự, `#ttsBar` |
| 5 | Hạ tầng | Giao diện Warm Interactive Lab v4.4.1 + Động cơ Atlas v4.4.1 | [assets/theme-warm-lab.css](assets/theme-warm-lab.css) | ✅ Sẵn sàng | 4 màu phân chương WCAG AA + `atlas-data.js` (14 bài) + `atlas-nav.js` v4.4.1 (Dock `[⊞ Đổi môn học · 9 môn ▴]` + Nút Ẩn/Hiện 2 trạng thái) |
| 6 | Hạ tầng | Động cơ Chương Dùng Chung v4.3 | [assets/chapter-engine.js](assets/chapter-engine.js) | ✅ Sẵn sàng | 4 chặng bất biến + Studio Ôn nhanh 5 phút 5 mảnh + Mini-Check `✓` |
| 7 | Hạ tầng | Quy tắc Fast-Path & GitHub Issues | [GEMINI.md](GEMINI.md) | ✅ Sẵn sàng | 6 quy tắc tối ưu tốc độ & xuất bản |
| 8 | Thiết kế nội dung | Bản đồ Bóc tách Tri thức 5 Tầng (Nội bộ) | [00-mo-dau/CURRICULUM-MAP.md](00-mo-dau/CURRICULUM-MAP.md) | ✅ Hoàn tất | Chuẩn `sgk-to-web` v4.3 (đã chặn bởi `.gitignore`) |
| 9 | Chương I | Trang Chương I · Nhà ở (Bài 1–3) | [chuong-01-nha-o.html](chuong-01-nha-o.html) | ✅ Hoàn tất | Lab SVG Ngôi nhà thông minh & Tiết kiệm năng lượng (`#0369A1`/`#38BDF8`) · 117 dòng |
| 10 | Chương I | Dữ liệu 3 bài & Lab Chương I | [assets/data/ch01-data.js](assets/data/ch01-data.js) | ✅ Hoàn tất | `window.CN6_CHAPTER_LESSONS.ch01` + `window.CN6_LABS.ch01` |
| 11 | Chương II | Trang Chương II · Bảo quản và chế biến thực phẩm (Bài 4–6) | [chuong-02-bao-quan-va-che-bien-thuc-pham.html](chuong-02-bao-quan-va-che-bien-thuc-pham.html) | ✅ Hoàn tất | Lab SVG Tủ lạnh & Tháp dinh dưỡng / Chế biến (`#15803D`/`#4ADE80`) · 108 dòng |
| 12 | Chương II | Dữ liệu 3 bài & Lab Chương II | [assets/data/ch02-data.js](assets/data/ch02-data.js) | ✅ Hoàn tất | `window.CN6_CHAPTER_LESSONS.ch02` + `window.CN6_LABS.ch02` |
| 13 | Chương III | Trang Chương III · Trang phục và thời trang (Bài 7–9) | [chuong-03-trang-phuc-va-thoi-trang.html](chuong-03-trang-phuc-va-thoi-trang.html) | ✅ Hoàn tất | Lab SVG Phối đồ vóc dáng–thời tiết & 15 Kí hiệu giặt là (`#6D28D9`/`#A78BFA`) · 90 dòng |
| 14 | Chương III | Dữ liệu 3 bài & Lab Chương III | [assets/data/ch03-data.js](assets/data/ch03-data.js) | ✅ Hoàn tất | `window.CN6_CHAPTER_LESSONS.ch03` + `window.CN6_LABS.ch03` |
| 15 | Chương IV | Trang Chương IV · Đồ dùng điện trong gia đình (Bài 10–14) | [chuong-04-do-dung-dien-trong-gia-dinh.html](chuong-04-do-dung-dien-trong-gia-dinh.html) | ✅ Hoàn tất | Lab SVG Bảng tính công suất W & An toàn điện (`#C2410C`/`#FB923C`) · 138 dòng |
| 16 | Chương IV | Dữ liệu 5 bài & Lab Chương IV | [assets/data/ch04-data.js](assets/data/ch04-data.js) | ✅ Hoàn tất | `window.CN6_CHAPTER_LESSONS.ch04` + `window.CN6_LABS.ch04` |

### CODE MAP (Định vị mã nguồn cho các file HTML tổng hợp > 500 dòng)

| File HTML | Khu vực / Section | Khoảng dòng (`StartLine–EndLine`) | Ghi chú nhanh |
| :--- | :--- | :---: | :--- |
| [cong-nghe-tong-quan-on-thi.html](cong-nghe-tong-quan-on-thi.html) | Header, Masthead & Top Rank Badge | `L203–L241` | Header Atlas v4.3 + tiêu đề & danh hiệu sống |
| [cong-nghe-tong-quan-on-thi.html](cong-nghe-tong-quan-on-thi.html) | Chặng ① `#panel-chien-luoc` | `L245–L354` | Nguyên lý 4 Chương + Cấp bậc 4 hạng + Ma trận + Phản xạ 60s |
| [cong-nghe-tong-quan-on-thi.html](cong-nghe-tong-quan-on-thi.html) | Chặng ② `#panel-flashcard` | `L359–L420` | Bảng 10 Quy tắc Vàng Che ô + 12 Thẻ Flashcard Tình huống |
| [cong-nghe-tong-quan-on-thi.html](cong-nghe-tong-quan-on-thi.html) | Chặng ③ `#panel-tu-luan` | `L425–L450` | 6 Bài Tự luận Barem 2 chế độ (Trọn dàn ý ↔ Mở từng bước) |
| [cong-nghe-tong-quan-on-thi.html](cong-nghe-tong-quan-on-thi.html) | Chặng ④ `#panel-thi-thu` | `L455–L510` | Phòng Thi Thử 20 câu (3 dạng) + Checklist 5 phút trước giờ thi |
| [cong-nghe-tong-quan-on-thi.html](cong-nghe-tong-quan-on-thi.html) | Script Engine 4 Chặng & Atlas Route | `L513–L1880` | `onAtlasRoute` (`L596`), Rank (`L607`), Reflex (`L768`), Flashcard (`L1052`), Essay (`L1273`), Exam (`L1404`) |

---

## Thông tin đầu vào — SGK Công nghệ 6 (Kết nối tri thức với cuộc sống)

- **Tên sách:** Công nghệ 6 (Tái bản lần thứ năm)
- **Bộ sách:** Kết nối tri thức với cuộc sống
- **Tổng Chủ biên kiêm Chủ biên:** Lê Huy Hoàng
- **Tác giả:** Trương Thị Hồng Huệ, Lê Xuân Quang, Vũ Thị Ngọc Thuý, Nguyễn Thanh Trịnh, Vũ Cẩm Tú
- **Nhà xuất bản:** Nhà xuất bản Giáo dục Việt Nam (ISBN `978-604-0-25146-6`)
- **File PDF gốc:** `04-sgk-cong-nghe-6.pdf` (1 cuốn · 78 trang PDF · 76 trang SGK)
- **Thư mục ảnh trang gốc:** `pages/page-001.jpg` → `pages/page-078.jpg` (1320px width, JPEG ~85%, trung bình 394,5 KB/trang)
- **Quy luật quy đổi số trang:** **`Trang PDF = Trang SGK + 1`** (`offset = +1`; PDF `001` = Bìa 1, PDF `002..077` = SGK `1..76`, PDF `078` = Bìa 4)

---

## Hướng dẫn tra cứu nhanh

1. **Tìm theo Chương / Bài:** Nhấp vào link file `.md` tương ứng trong bảng Mục lục bên dưới.
2. **Đối chiếu trang gốc:** Mỗi trang trong file `.md` bắt đầu bằng mốc `<!-- page: PDF XXX | SGK YY | img: ../pages/page-XXX.jpg -->`.
3. **Tìm kiếm nhanh bằng từ khoá:** Dùng tìm kiếm toàn văn trong toàn bộ kho Markdown (`00-mo-dau/`, `chuong-01/`..`chuong-04/`, `phu-luc/`).

---

## Mục lục toàn bộ sách (20/20 file Markdown · 78/78 trang PDF đã kiểm định)

| Chương / Phần | Tên bài / Mục | Trang SGK | Trang PDF | Trạng thái | File Markdown |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Mở đầu** | Bìa 1, Trang tên sách, Hướng dẫn sử dụng, Lời nói đầu, Mục lục | Bìa 1, 1–6 | 001–007 | ✅ Đã số hoá | [00-thong-tin-sach.md](00-mo-dau/00-thong-tin-sach.md) |
| **Thiết kế** | Bản đồ Bóc tách Tri thức 5 Tầng (`sgk-to-web` v4.3) | Toàn sách | 001–078 | ✅ Hoàn tất | [CURRICULUM-MAP.md](00-mo-dau/CURRICULUM-MAP.md) |
| **Chương I** | **NHÀ Ở** | **7–20** | **008–021** | — | — |
| Chương I | Bài 1. Khái quát về nhà ở *(kèm trang mở đầu Chương I)* | 7–11 | 008–012 | ✅ Đã số hoá | [bai-01-khai-quat-ve-nha-o.md](chuong-01/bai-01-khai-quat-ve-nha-o.md) |
| Chương I | Bài 2. Xây dựng nhà ở | 12–15 | 013–016 | ✅ Đã số hoá | [bai-02-xay-dung-nha-o.md](chuong-01/bai-02-xay-dung-nha-o.md) |
| Chương I | Bài 3. Ngôi nhà thông minh | 16–19 | 017–020 | ✅ Đã số hoá | [bai-03-ngoi-nha-thong-minh.md](chuong-01/bai-03-ngoi-nha-thong-minh.md) |
| Chương I | Ôn tập Chương I | 20 | 021 | ✅ Đã số hoá | [on-tap-chuong-01.md](chuong-01/on-tap-chuong-01.md) |
| **Chương II** | **BẢO QUẢN VÀ CHẾ BIẾN THỰC PHẨM** | **21–38** | **022–039** | — | — |
| Chương II | Bài 4. Thực phẩm và dinh dưỡng *(kèm trang mở đầu Chương II)* | 21–25 | 022–026 | ✅ Đã số hoá | [bai-04-thuc-pham-va-dinh-duong.md](chuong-02/bai-04-thuc-pham-va-dinh-duong.md) |
| Chương II | Bài 5. Phương pháp bảo quản và chế biến thực phẩm | 26–32 | 027–033 | ✅ Đã số hoá | [bai-05-phuong-phap-bao-quan-va-che-bien-thuc-pham.md](chuong-02/bai-05-phuong-phap-bao-quan-va-che-bien-thuc-pham.md) |
| Chương II | Bài 6. Dự án: Bữa ăn kết nối yêu thương | 33–37 | 034–038 | ✅ Đã số hoá | [bai-06-du-an-bua-an-ket-noi-yeu-thuong.md](chuong-02/bai-06-du-an-bua-an-ket-noi-yeu-thuong.md) |
| Chương II | Ôn tập Chương II | 38 | 039 | ✅ Đã số hoá | [on-tap-chuong-02.md](chuong-02/on-tap-chuong-02.md) |
| **Chương III** | **TRANG PHỤC VÀ THỜI TRANG** | **39–53** | **040–054** | — | — |
| Chương III | Bài 7. Trang phục trong đời sống *(kèm trang mở đầu Chương III)* | 39–43 | 040–044 | ✅ Đã số hoá | [bai-07-trang-phuc-trong-doi-song.md](chuong-03/bai-07-trang-phuc-trong-doi-song.md) |
| Chương III | Bài 8. Sử dụng và bảo quản trang phục | 44–50 | 045–051 | ✅ Đã số hoá | [bai-08-su-dung-va-bao-quan-trang-phuc.md](chuong-03/bai-08-su-dung-va-bao-quan-trang-phuc.md) |
| Chương III | Bài 9. Thời trang | 51–52 | 052–053 | ✅ Đã số hoá | [bai-09-thoi-trang.md](chuong-03/bai-09-thoi-trang.md) |
| Chương III | Ôn tập Chương III | 53 | 054 | ✅ Đã số hoá | [on-tap-chuong-03.md](chuong-03/on-tap-chuong-03.md) |
| **Chương IV** | **ĐỒ DÙNG ĐIỆN TRONG GIA ĐÌNH** | **54–74** | **055–075** | — | — |
| Chương IV | Bài 10. Khái quát về đồ dùng điện trong gia đình *(kèm trang mở đầu Chương IV)* | 54–59 | 055–060 | ✅ Đã số hoá | [bai-10-khai-quat-ve-do-dung-dien-trong-gia-dinh.md](chuong-04/bai-10-khai-quat-ve-do-dung-dien-trong-gia-dinh.md) |
| Chương IV | Bài 11. Đèn điện | 60–63 | 061–064 | ✅ Đã số hoá | [bai-11-den-dien.md](chuong-04/bai-11-den-dien.md) |
| Chương IV | Bài 12. Nồi cơm điện | 64–67 | 065–068 | ✅ Đã số hoá | [bai-12-noi-com-dien.md](chuong-04/bai-12-noi-com-dien.md) |
| Chương IV | Bài 13. Bếp hồng ngoại | 68–71 | 069–072 | ✅ Đã số hoá | [bai-13-bep-hong-ngoai.md](chuong-04/bai-13-bep-hong-ngoai.md) |
| Chương IV | Bài 14. Dự án: An toàn và tiết kiệm điện năng trong gia đình | 72–73 | 073–074 | ✅ Đã số hoá | [bai-14-du-an-an-toan-va-tiet-kiem-dien-nang-trong-gia-dinh.md](chuong-04/bai-14-du-an-an-toan-va-tiet-kiem-dien-nang-trong-gia-dinh.md) |
| Chương IV | Ôn tập Chương IV | 74 | 075 | ✅ Đã số hoá | [on-tap-chuong-04.md](chuong-04/on-tap-chuong-04.md) |
| **Phụ lục** | Một số thuật ngữ dùng trong sách, Trang bản quyền & Bìa 4 | 75–76, Bìa 4 | 076–078 | ✅ Đã số hoá | [01-thuat-ngu-va-ban-quyen.md](phu-luc/01-thuat-ngu-va-ban-quyen.md) |
