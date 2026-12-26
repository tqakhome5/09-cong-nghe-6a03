/**
 * assets/data/ch04-data.js — Chương IV: Đồ dùng điện trong gia đình (Công nghệ 6 · KNTT)
 * Chuẩn Global Skill sgk-to-web v4.3 · ChapterEngine v4.3 · 5 Bài SGK (Bài 10–14) + Lab SVG Split-Workbench
 */
(function () {
  'use strict';

  /* =========================================================================
   * 1. DỮ LIỆU CHƯƠNG IV CHO CHAPTER ENGINE (5 BÀI SGK × 5 MẢNH CHUẨN)
   * ========================================================================= */
  window.CN6_CHAPTER_LESSONS = window.CN6_CHAPTER_LESSONS || {};
  window.CN6_CHAPTER_LESSONS.ch04 = {
    id: 'ch04',
    code: 'Chương IV',
    title: 'Đồ dùng điện trong gia đình',
    principleTitle: 'Nguyên lý gốc Chương IV — Đọc đúng định mức 220 V – W, ưu tiên tiết kiệm và đặt an toàn điện lên số 1',
    principle: 'Mọi đồ dùng điện trong nhà đều phải chạy đúng <strong>điện áp định mức (220 V ở Việt Nam)</strong>, chọn <strong>công suất (W) và dung tích vừa đủ nhu cầu</strong> (ưu tiên nhãn năng lượng nhiều sao &amp; đèn LED), và luôn giữ kỷ luật vàng: <strong>khô ráo – không quá tải – ngắt điện trước khi vệ sinh hay sửa chữa</strong>.',
    ttsSummary: 'Chương bốn: Đồ dùng điện trong gia đình. Nguyên lý gốc cần nhớ là đọc đúng thông số định mức 220 vôn và công suất oát, chọn thiết bị tiết kiệm điện có nhãn năng lượng nhiều sao và bóng đèn LED, hiểu rõ cấu tạo cùng nguyên lý làm việc của đèn điện, nồi cơm điện, bếp hồng ngoại và luôn đặt an toàn điện lên hàng đầu: không chạm khi tay ướt, không cắm quá tải nhiều máy công suất lớn trên một ổ cắm, và ngắt điện khi không dùng.',
    bridge: {
      prev: { label: 'Chương III · Trang phục', href: 'chuong-03-trang-phuc-va-thoi-trang.html' },
      next: null,
      why: 'Khép vòng Công nghệ trong gia đình: làm chủ thông số kĩ thuật, cấu tạo, nguyên lí và an toàn cho mọi thiết bị điện.'
    },

    lessons: [
      /* -------------------------------------------------------------------
       * BÀI 10: KHÁI QUÁT VỀ ĐỒ DÙNG ĐIỆN TRONG GIA ĐÌNH
       * ------------------------------------------------------------------- */
      {
        num: 'Bài 10',
        name: 'Khái quát về đồ dùng điện trong gia đình',
        pages: 'tr. 55–59',
        core: 'Đồ dùng điện hoạt động bằng điện năng, có thông số định mức chung (V, W) và đặc trưng riêng (L, mm); chọn mua ưu tiên nhãn năng lượng, dùng phải an toàn cho người và thiết bị.',
        example: 'Nồi cơm điện ghi <strong>220 V – 700 W – Dung tích 1,8 L</strong>: dùng đúng nguồn 220 V ở Việt Nam, tiêu thụ 700 W, phù hợp nhà 4–6 người.',
        hook: 'Trước khi cắm điện hay mua bất kì thiết bị nào, hãy đọc <strong>3 lớp thông tin</strong>: Điện áp định mức (220 V) để không cháy hỏng, Công suất (W) &amp; Nhãn năng lượng để tiết kiệm điện, và Quy tắc an toàn để bảo vệ cả gia đình.',
        whenUsed: 'Đọc nhãn thông số kĩ thuật trên máy sấy tóc, quạt, nồi cơm; phân biệt nhãn năng lượng 5 sao; nhận diện và phòng tránh tình huống mất an toàn điện.',
        tts: 'Bài 10: Khái quát về đồ dùng điện trong gia đình. Đồ dùng điện có 2 đại lượng điện định mức chung là điện áp định mức tính bằng vôn, ở Việt Nam phổ biến là 220 vôn, và công suất định mức tính bằng oát. Ngoài ra còn có thông số đặc trưng như dung tích lít hay sải cánh mi-li-mét. Khi mua hãy chú ý nhãn năng lượng so sánh 5 sao nhiều sao hơn tiết kiệm hơn và nhãn xác nhận tiết kiệm năng lượng. Khi dùng tuyệt đối không cắm điện khi tay ướt và không cắm chung nhiều đồ dùng công suất lớn trên cùng một ổ cắm.',
        visualSvg:
          '<svg viewBox="0 0 360 210" width="100%" role="img" aria-label="Nhãn thông số 220V 700W 1,8L, Nhãn năng lượng 5 sao và 3 cảnh báo an toàn điện">' +
            '<rect x="8" y="8" width="166" height="106" rx="12" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
            '<text x="91" y="29" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">NHÃN THÔNG SỐ KĨ THUẬT</text>' +
            '<rect x="18" y="38" width="146" height="21" rx="6" fill="var(--surface)" stroke="var(--border)"/>' +
            '<text x="91" y="53" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">⚡ Điện áp: 220 V (VN)</text>' +
            '<rect x="18" y="63" width="146" height="21" rx="6" fill="var(--surface)" stroke="var(--border)"/>' +
            '<text x="91" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">🔥 Công suất: 700 W</text>' +
            '<rect x="18" y="88" width="146" height="21" rx="6" fill="var(--surface)" stroke="var(--border)"/>' +
            '<text x="91" y="103" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">🍚 Đặc trưng: 1,8 L</text>' +
            '<rect x="184" y="8" width="168" height="106" rx="12" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="2"/>' +
            '<text x="268" y="29" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">NHÃN NĂNG LƯỢNG VNEEP</text>' +
            '<rect x="194" y="38" width="148" height="28" rx="7" fill="var(--cn-ch4-soft)" stroke="var(--page-accent)"/>' +
            '<text x="268" y="56" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">★ ★ ★ ★ ★</text>' +
            '<text x="268" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Nhiều sao hơn – Tiết kiệm hơn</text>' +
            '<text x="268" y="100" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--muted)">So sánh 5 sao &amp; Xác nhận ★</text>' +
            '<rect x="8" y="124" width="344" height="78" rx="12" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
            '<text x="180" y="144" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">🛡️ 3 CẢNH BÁO AN TOÀN ĐIỆN SỐ 1</text>' +
            '<rect x="18" y="154" width="102" height="38" rx="8" fill="var(--surface)" stroke="var(--border)"/>' +
            '<text x="69" y="170" text-anchor="middle" font-size="11" font-weight="800" fill="var(--active-beacon)">✕ Tay ướt</text>' +
            '<text x="69" y="185" text-anchor="middle" font-size="10" fill="var(--muted)">Không cắm điện</text>' +
            '<rect x="129" y="154" width="102" height="38" rx="8" fill="var(--surface)" stroke="var(--border)"/>' +
            '<text x="180" y="170" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ok)">✓ Bút thử điện</text>' +
            '<text x="180" y="185" text-anchor="middle" font-size="10" fill="var(--muted)">Kiểm tra định kì</text>' +
            '<rect x="240" y="154" width="102" height="38" rx="8" fill="var(--surface)" stroke="var(--border)"/>' +
            '<text x="291" y="170" text-anchor="middle" font-size="11" font-weight="800" fill="var(--active-beacon)">✕ Quá tải ổ cắm</text>' +
            '<text x="291" y="185" text-anchor="middle" font-size="10" fill="var(--muted)">Tránh chập cháy</text>' +
          '</svg>',
        points: [
          {
            label: 'Đồ dùng điện & Thông số kĩ thuật (V – W – Đặc trưng)',
            body: 'Đồ dùng điện hoạt động bằng điện năng phục vụ sinh hoạt (bàn là, ấm siêu tốc, máy xay, đèn bàn, máy sấy tóc, bếp hồng ngoại, quạt, máy hút bụi, nồi cơm điện). Gồm 2 đại lượng định mức chung: <strong>Điện áp định mức (V)</strong> — mức điện áp để máy chạy bình thường, an toàn (ở Việt Nam là <strong>220 V</strong>; thế giới có 230 V, 120 V, 110 V); <strong>Công suất định mức (W)</strong> — mức độ tiêu thụ điện năng ứng với điện áp định mức; cùng thông số đặc trưng riêng như <strong>sải cánh (mm)</strong>, <strong>dung tích (L)</strong> (<em>Dung tích</em> là sức chứa tối đa của vật).'
          },
          {
            label: '2 Nhãn năng lượng VNEEP & 5 lưu ý chọn mua',
            body: 'Bộ Công Thương có 2 loại nhãn: <strong>Nhãn năng lượng so sánh</strong> (khung 1–5 sao, khẩu hiệu <em>Nhiều sao hơn – Tiết kiệm hơn</em>) và <strong>Nhãn năng lượng xác nhận</strong> (hình tam giác bo góc có ngôi sao <em>Tiết kiệm Năng lượng</em>). 5 lưu ý chọn mua: (1) thông số &amp; tính năng phù hợp nhu cầu; (2) tiết kiệm điện (có nhãn năng lượng); (3) thương hiệu, cửa hàng uy tín, bảo hành tốt; (4) giá phù hợp tài chính; (5) thân thiện môi trường (dùng năng lượng mặt trời, gió).'
          },
          {
            label: 'An toàn đối với người sử dụng (7 nguyên tắc)',
            body: 'Không chạm ổ cắm, dây trần, chỗ hở điện; <strong>không cắm phích, bật công tắc khi tay hoặc người ướt (Hình 10.3)</strong>; nạp điện đúng cách tránh cháy nổ; không chạm bộ phận nóng/đang quay (đế bàn là, cánh quạt); kiểm tra thường xuyên bằng <strong>bút thử điện (Hình 10.4)</strong> và thay thế kịp thời; khi sửa phải ngắt nguồn điện, dùng dụng cụ bảo hộ, treo biển cấm cắm điện; xử lí rác thải điện tử đúng cách.'
          },
          {
            label: 'An toàn cho đồ dùng điện & Nghề điện dân dụng',
            body: 'Đặt trên bề mặt ổn định; <strong>hạn chế cắm chung nhiều đồ dùng công suất lớn trên 1 ổ cắm (Hình 10.5)</strong>; dùng đúng quy trình, đúng chức năng; tránh nơi ẩm ướt hoặc gần nguồn nhiệt; <strong>ngắt điện khi không dùng hoặc trước khi vệ sinh</strong>. <em>Kết nối nghề nghiệp:</em> <strong>Nghề điện dân dụng</strong> gắn với lắp đặt, bảo trì, sửa chữa hệ thống điện và đồ dùng điện trong gia đình.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Đọc thông số kĩ thuật (Thực hành Hình 10.2)',
            problem: 'Đọc thông số ghi trên 3 đồ dùng điện ở Hình 10.2: a) Máy sấy tóc (220–240 V; 900–1100 W); b) Quạt treo tường (220 V; 46 W; Sải cánh 400 mm); c) Nồi cơm điện (220 V; 700 W; Dung tích 1,8 L).',
            hint: 'Tách rõ 2 nhóm: Đại lượng điện định mức chung (V và W) và Thông số kĩ thuật đặc trưng riêng của từng máy.',
            steps: [
              '<strong>Bước 1 — Máy sấy tóc:</strong> Điện áp định mức 220–240 V; Công suất định mức 900–1100 W (mức tiêu thụ điện lớn vì toả nhiệt nóng).',
              '<strong>Bước 2 — Quạt treo tường:</strong> Điện áp định mức 220 V; Công suất định mức 46 W; Thông số đặc trưng là <strong>sải cánh 400 mm</strong> (cho biết độ rộng luồng gió).',
              '<strong>Bước 3 — Nồi cơm điện:</strong> Điện áp định mức 220 V; Công suất định mức 700 W; Thông số đặc trưng là <strong>dung tích 1,8 L</strong> (sức chứa phù hợp gia đình 4–6 người).'
            ]
          },
          {
            type: 'Dạng 2 · Chọn đồ dùng tiết kiệm điện theo nhãn năng lượng',
            problem: 'Gia đình Khải định mua tủ lạnh mới. Có 2 mẫu cùng dung tích: Mẫu A dán nhãn năng lượng 5 sao, Mẫu B dán nhãn 2 sao (rẻ hơn một chút). Em khuyên gia đình chọn mẫu nào?',
            hint: 'Dựa vào ý nghĩa nhãn năng lượng so sánh của Bộ Công Thương (VNEEP) và chi phí tiền điện suốt nhiều năm.',
            steps: [
              '<strong>Bước 1 — Đọc nhãn so sánh:</strong> Trên nhãn năng lượng VNEEP, khẩu hiệu chuẩn là <strong>Nhiều sao hơn – Tiết kiệm hơn</strong>.',
              '<strong>Bước 2 — So sánh dài hạn:</strong> Tủ lạnh chạy liên tục 24/24 giờ suốt nhiều năm nên mẫu 5 sao tuy giá mua nhỉnh hơn nhưng giảm tiền điện mỗi tháng đáng kể.',
              '<strong>Bước 3 — Chốt lựa chọn:</strong> Chọn <strong>Mẫu A (5 sao)</strong> kết hợp cửa hàng uy tín, bảo hành tốt để vừa bền, an toàn, vừa tiết kiệm điện lâu dài.'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Nhầm lẫn giữa Điện áp (V) và Công suất (W)',
            wrong: 'Nghĩ 220 V càng lớn thì đồ dùng điện càng tốn điện, không phân biệt V với W.',
            right: '<strong>V (Vôn)</strong> là điện áp nguồn cần cấp đúng chuẩn (Việt Nam là 220 V); còn <strong>W (Oát)</strong> mới cho biết mức độ tiêu thụ điện năng nhanh hay chậm.'
          },
          {
            title: 'Chủ quan khi dùng ổ cắm kéo dài',
            wrong: 'Cắm chung bếp hồng ngoại, ấm siêu tốc và nồi cơm điện vào 1 ổ cắm kéo dài cho gọn.',
            right: 'Tổng công suất vượt mức chịu tải làm dây nóng chảy, chập cháy (Hình 10.5). Luôn tách các thiết bị công suất lớn ra ổ cắm riêng.'
          }
        ],
        quickCheck: [
          {
            q: 'Ở Việt Nam, mức điện áp dùng phổ biến trong sinh hoạt gia đình là bao nhiêu?',
            opts: ['110 V', '120 V', '220 V', '380 V'],
            ans: 2,
            exp: 'Theo SGK trang 56, ở Việt Nam điện áp dùng trong sinh hoạt phổ biến là 220 V.'
          },
          {
            q: 'Trên nhãn năng lượng so sánh của Bộ Công Thương (VNEEP), thiết bị nào tiết kiệm điện năng nhất?',
            opts: ['Nhãn có 1 ngôi sao', 'Nhãn có 3 ngôi sao', 'Nhãn có 5 ngôi sao', 'Thiết bị không có nhãn'],
            ans: 2,
            exp: 'Nhãn năng lượng so sánh có khung 1–5 sao với nguyên tắc: Nhiều sao hơn – Tiết kiệm hơn.'
          },
          {
            q: 'Hành động nào sau đây ĐẢM BẢO an toàn điện cho cả người và đồ dùng điện?',
            opts: [
              'Cắm phích điện ngay khi tay vừa rửa rau xong còn ướt',
              'Cắm chung ấm siêu tốc, bếp điện và bàn là vào 1 ổ cắm kéo dài',
              'Ngắt nguồn điện trước khi lau chùi vệ sinh đồ dùng điện',
              'Dùng nước dội trực tiếp lên quạt đang cắm điện để làm sạch'
            ],
            ans: 2,
            exp: 'Luôn ngắt nguồn điện trước khi vệ sinh hoặc sửa chữa; tuyệt đối tránh tay ướt và quá tải ổ cắm.'
          }
        ]
      },

      /* -------------------------------------------------------------------
       * BÀI 11: ĐÈN ĐIỆN
       * ------------------------------------------------------------------- */
      {
        num: 'Bài 11',
        name: 'Đèn điện',
        pages: 'tr. 60–63',
        core: 'Bốn loại bóng phổ biến: Sợi đốt (3 bộ phận), Huỳnh quang (2 bộ phận), Compact (huỳnh quang nhỏ) và LED (3 bộ phận); cùng độ sáng Lumen, LED tiết kiệm điện nhất.',
        example: 'Ở độ sáng <strong>400 lm</strong>: Sợi đốt tốn <strong>40 W</strong>, Compact tốn <strong>9 W</strong>, còn LED chỉ tốn <strong>5 W</strong> (tiết kiệm gấp 8 lần).',
        hook: 'Độ sáng đo bằng <strong>Lumen (lm)</strong> chứ không phải Watt (W): cùng độ sáng 400 lm, <strong>bóng LED chỉ tốn 5 W</strong> trong khi sợi đốt tốn tới 40 W vì sợi đốt toả quá nhiều nhiệt thừa.',
        whenUsed: 'Phân biệt cấu tạo & nguyên lí 4 loại bóng đèn; chọn bóng LED thay thế bóng sợi đốt theo bảng độ sáng Lumen; tính tiết kiệm điện khi hưởng ứng Giờ Trái Đất.',
        tts: 'Bài 11: Đèn điện. Ngoài chiếu sáng, một số đèn còn để sưởi ấm, trang trí. Tháng 1 năm 1879, nhà phát minh Thô-mát Ê-đi-xơn đã chế tạo thành công bóng đèn sợi đốt đầu tiên. Có 4 loại bóng thông dụng: bóng sợi đốt phát sáng nhờ sợi đốt nóng đỏ; bóng huỳnh quang và bóng compact phát sáng nhờ sự phóng điện giữa hai cực tác dụng lên lớp bột huỳnh quang; bóng đèn LED phát sáng từ bảng mạch LED qua vỏ bóng. Với cùng độ sáng tính bằng Lumen, bóng đèn LED tiết kiệm điện năng nhất.',
        visualSvg:
          '<svg viewBox="0 0 360 210" width="100%" role="img" aria-label="Biểu đồ so sánh công suất Sợi đốt 40W, Compact 9W và LED 5W ở cùng độ sáng 400 Lumen">' +
            '<rect x="8" y="8" width="344" height="194" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>' +
            '<text x="180" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">CÙNG ĐỘ SÁNG 400 LUMEN (lm) — AI TIẾT KIỆM NHẤT?</text>' +
            '<line x1="36" y1="158" x2="328" y2="158" stroke="var(--border)" stroke-width="2"/>' +
            '<rect x="52" y="48" width="66" height="110" rx="8" fill="var(--active-beacon)"/>' +
            '<text x="85" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">40 W</text>' +
            '<text x="85" y="175" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Sợi đốt</text>' +
            '<text x="85" y="191" text-anchor="middle" font-size="10.5" fill="var(--muted)">Tốn điện nhất</text>' +
            '<rect x="148" y="133" width="66" height="25" rx="7" fill="var(--page-accent)"/>' +
            '<text x="181" y="126" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">9 W</text>' +
            '<text x="181" y="175" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Compact</text>' +
            '<text x="181" y="191" text-anchor="middle" font-size="10.5" fill="var(--muted)">Tiết kiệm 4,4 lần</text>' +
            '<rect x="244" y="144" width="66" height="14" rx="6" fill="var(--ok)"/>' +
            '<text x="277" y="137" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ok)">5 W ★</text>' +
            '<text x="277" y="175" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">Bóng LED</text>' +
            '<text x="277" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok)">Tiết kiệm 8 lần!</text>' +
            '<rect x="196" y="54" width="144" height="54" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.5"/>' +
            '<text x="268" y="73" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ok)">💡 Quy tắc vàng</text>' +
            '<text x="268" y="90" text-anchor="middle" font-size="10.5" fill="var(--ink)">Lumen (lm) = Độ sáng</text>' +
            '<text x="268" y="103" text-anchor="middle" font-size="10.5" fill="var(--ink)">Watt (W) = Điện tiêu thụ</text>' +
          '</svg>',
        points: [
          {
            label: 'Khái quát & Nhà phát minh Thomas Edison (1/1879)',
            body: 'Đèn điện dùng để <strong>chiếu sáng</strong>; ngoài ra một số loại còn dùng để <strong>sưởi ấm, trang trí</strong> (Hình 11.1: đèn bàn, đèn ống, đèn ngủ, đèn chùm). Tháng 1 năm 1879 tại New Jersey (Hoa Kì), nhà phát minh <strong>Thô-mát Ê-đi-xơn</strong> (1847–1931) đã chế tạo thành công bóng đèn sợi đốt đầu tiên.'
          },
          {
            label: 'Bóng đèn sợi đốt & Bóng đèn huỳnh quang',
            body: '<strong>Sợi đốt</strong> gồm 3 bộ phận chính: <em>bóng thuỷ tinh, sợi đốt, đuôi đèn</em> (đuôi xoáy hoặc đuôi ngạnh); dòng điện chạy qua làm sợi đốt nóng đến nhiệt độ rất cao và phát sáng (VD: 220 V – 25 W/60 W/100 W). <strong>Huỳnh quang</strong> gồm 2 bộ phận chính: <em>ống thuỷ tinh</em> (phủ lớp bột huỳnh quang bên trong) và <em>hai điện cực</em>; sự phóng điện giữa hai cực tác dụng lên bột huỳnh quang làm phát sáng (VD: 220 V – 18 W/36 W).'
          },
          {
            label: 'Bóng đèn compact & Bóng đèn LED',
            body: '<strong>Compact</strong> là bóng đèn huỳnh quang công suất nhỏ dạng chữ U hoặc ống xoắn, nguyên lí làm việc giống bóng huỳnh quang (VD: 220 V – 8 W/15 W). <strong>LED búp</strong> gồm 3 bộ phận chính: <em>vỏ bóng</em> (phân bố đều ánh sáng), <em>bảng mạch LED</em> (phát sáng), <em>đuôi đèn</em> (VD: 220 V – 3 W/8 W/13 W). Thuật ngữ: <strong>LED</strong> (Light Emitting Diode) là linh kiện điện tử phát sáng khi có dòng điện qua; <strong>Lumen (lm)</strong> là đơn vị đo độ sáng.'
          },
          {
            label: 'Bảng so sánh độ sáng Lumen & Giờ Trái Đất (60+)',
            body: 'Bảng đối chiếu SGK trang 62: ở <strong>220 lm</strong> (Sợi đốt 25 W · Compact 6 W · LED 3 W); ở <strong>400 lm</strong> (Sợi đốt 40 W · Compact 9 W · LED 5 W); ở <strong>700 lm</strong> (Sợi đốt 60 W · Compact 12 W · LED 7 W). Kết luận: <strong>Bóng LED tiết kiệm điện năng nhiều nhất</strong>. <em>Giờ Trái Đất (60+)</em> là sự kiện quốc tế hằng năm của WWF kêu gọi tắt đèn và thiết bị không thiết yếu trong <strong>60 phút</strong>.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Chọn bóng đèn thay thế theo bảng Lumen (Kết nối năng lực tr. 62)',
            problem: 'Một bóng đèn sợi đốt thông số 220 V – 40 W bị hỏng. Hãy chọn bóng đèn thay thế tối ưu dựa vào bảng độ sáng Lumen và giải thích.',
            hint: 'Tra dòng có bóng sợi đốt 40 W để tìm độ sáng Lumen tương đương, rồi chọn loại bóng có công suất nhỏ nhất.',
            steps: [
              '<strong>Bước 1 — Tra độ sáng tương đương:</strong> Theo bảng SGK, bóng sợi đốt 40 W cho độ sáng <strong>400 Lumen (lm)</strong>.',
              '<strong>Bước 2 — So sánh các lựa chọn ở 400 lm:</strong> Bóng compact tốn 9 W, còn <strong>bóng LED chỉ tốn 5 W</strong>.',
              '<strong>Bước 3 — Chốt lựa chọn:</strong> Chọn thay bằng <strong>bóng đèn LED 220 V – 5 W</strong> vì vẫn giữ nguyên độ sáng 400 lm, dùng đúng nguồn 220 V Việt Nam, nhưng giảm công suất tới 8 lần (từ 40 W xuống 5 W).'
            ]
          },
          {
            type: 'Dạng 2 · Nhận diện bộ phận phát sáng của 4 loại bóng đèn',
            problem: 'Nêu tên bộ phận trực tiếp phát ra ánh sáng ở cả 4 loại bóng đèn: sợi đốt, huỳnh quang, compact và LED.',
            hint: 'Tránh nhầm giữa vỏ/ống bảo vệ với bộ phận phát sáng chính bên trong.',
            steps: [
              '<strong>Bóng đèn sợi đốt:</strong> Bộ phận phát sáng là <strong>sợi đốt</strong> (nóng lên đến nhiệt độ rất cao).',
              '<strong>Bóng đèn huỳnh quang &amp; compact:</strong> Ánh sáng phát ra từ <strong>lớp bột huỳnh quang</strong> phủ bên trong ống thuỷ tinh (do phóng điện giữa hai cực kích thích).',
              '<strong>Bóng đèn LED:</strong> Bộ phận phát sáng là <strong>bảng mạch LED</strong> (còn vỏ bóng có vai trò phân bố đều ánh sáng).'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Nhầm Watt (W) là đơn vị đo độ sáng của đèn',
            wrong: 'Thấy bóng sợi đốt 60 W lớn hơn bóng LED 7 W nên nghĩ bóng sợi đốt 60 W sáng hơn nhiều.',
            right: 'Độ sáng đo bằng <strong>Lumen (lm)</strong>! Sợi đốt 60 W và LED 7 W cùng sáng <strong>700 lm</strong>, nhưng LED tiết kiệm gấp hơn 8,5 lần điện năng.'
          },
          {
            title: 'Nhầm nguyên lí của bóng compact với bóng LED',
            wrong: 'Nghĩ bóng compact phát sáng nhờ bảng mạch LED vì cùng tiết kiệm điện.',
            right: '<strong>Compact</strong> thực chất là bóng huỳnh quang công suất nhỏ (ống uốn chữ U/xoắn, phát sáng nhờ phóng điện lên bột huỳnh quang), hoàn toàn khác bảng mạch <strong>LED</strong>.'
          }
        ],
        quickCheck: [
          {
            q: 'Ở cùng độ sáng 700 Lumen (lm), bóng đèn nào tiêu thụ điện năng ít nhất?',
            opts: ['Bóng sợi đốt 60 W', 'Bóng compact 12 W', 'Bóng đèn LED 7 W', 'Cả ba tiêu thụ như nhau'],
            ans: 2,
            exp: 'Theo bảng SGK trang 62, cùng độ sáng 700 lm, bóng LED chỉ tốn 7 W — tiết kiệm điện năng nhất.'
          },
          {
            q: 'Cấu tạo của bóng đèn LED búp gồm ba bộ phận chính nào?',
            opts: [
              'Bóng thuỷ tinh, sợi đốt, đuôi đèn',
              'Ống thuỷ tinh, hai điện cực, chấn lưu',
              'Vỏ bóng, bảng mạch LED, đuôi đèn',
              'Vỏ nhựa, sợi đốt, lớp bột huỳnh quang'
            ],
            ans: 2,
            exp: 'Hình 11.5 SGK: Bóng đèn LED búp gồm 3 phần chính là vỏ bóng, bảng mạch LED và đuôi đèn.'
          },
          {
            q: 'Đơn vị đo độ sáng phát ra từ một nguồn sáng là gì?',
            opts: ['Vôn (V)', 'Oát (W)', 'Lumen (lm)', 'Lít (L)'],
            ans: 2,
            exp: 'Lumen (kí hiệu lm) là đơn vị đo độ sáng phát ra từ nguồn sáng; còn W là công suất tiêu thụ điện.'
          }
        ]
      },

      /* -------------------------------------------------------------------
       * BÀI 12: NỒI CƠM ĐIỆN
       * ------------------------------------------------------------------- */
      {
        num: 'Bài 12',
        name: 'Nồi cơm điện',
        pages: 'tr. 64–67',
        core: 'Gồm 5 bộ phận chính (nắp, thân, nồi nấu, mâm nhiệt, điều khiển); làm việc theo 2 chế độ tự động Nấu (Cook) và Giữ ấm (Warm); chọn dung tích theo số người ăn.',
        example: 'Sơ đồ khối: <strong>Nguồn điện → Bộ phận điều khiển → Bộ phận sinh nhiệt (mâm nhiệt) → Nồi nấu</strong>.',
        hook: 'Nồi cơm điện nấu cơm tự động mà không bị cháy nhờ <strong>bộ phận điều khiển thông minh</strong>: đang nấu thì cấp điện hết công suất (Cook), cơm vừa cạn nước lập tức giảm nhiệt chuyển sang Giữ ấm (Warm).',
        whenUsed: 'Kể tên chức năng 5 bộ phận; vẽ sơ đồ khối 2 chế độ Cook/Warm; chọn dung tích nồi theo Bảng 12.1; phát hiện lỗi mất an toàn khi nấu cơm.',
        tts: 'Bài 12: Nồi cơm điện. Nồi cơm điện có 5 bộ phận chính: nắp nồi có van thoát hơi, thân nồi, nồi nấu phủ lớp chống dính, bộ phận sinh nhiệt là mâm nhiệt hình đĩa ở đáy, và bộ phận điều khiển. Sơ đồ khối gồm: Nguồn điện nối tới Bộ phận điều khiển, tới Bộ phận sinh nhiệt rồi truyền nhiệt cho Nồi nấu. Khi bắt đầu nấu nồi bật chế độ Cook nhiệt cao, khi cơm cạn nước bộ phận điều khiển giảm nhiệt chuyển sang chế độ giữ ấm Warm. Chọn mua dựa vào bảng dung tích theo số người ăn và luôn lau khô mặt ngoài nồi nấu, không che van thoát hơi.',
        visualSvg:
          '<svg viewBox="0 0 360 210" width="100%" role="img" aria-label="Sơ đồ khối Nồi cơm điện 2 chế độ Nấu Cook và Giữ ấm Warm">' +
            '<rect x="8" y="8" width="344" height="194" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>' +
            '<text x="180" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">SƠ ĐỒ KHỐI NỒI CƠM ĐIỆN (HÌNH 12.3)</text>' +
            '<rect x="18" y="42" width="70" height="44" rx="8" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="1.8"/>' +
            '<text x="53" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">1. Nguồn</text>' +
            '<text x="53" y="75" text-anchor="middle" font-size="10" fill="var(--muted)">220 V</text>' +
            '<text x="97" y="68" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">→</text>' +
            '<rect x="106" y="42" width="76" height="44" rx="8" fill="var(--surface)" stroke="var(--cn-ch1)" stroke-width="1.8"/>' +
            '<text x="144" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">2. Điều</text>' +
            '<text x="144" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">khiển</text>' +
            '<text x="191" y="68" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">→</text>' +
            '<rect x="200" y="42" width="74" height="44" rx="8" fill="var(--cn-ch4-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
            '<text x="237" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--active-beacon)">3. Mâm</text>' +
            '<text x="237" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--active-beacon)">nhiệt</text>' +
            '<text x="282" y="68" text-anchor="middle" font-size="14" font-weight="800" fill="var(--active-beacon)">→</text>' +
            '<rect x="290" y="42" width="54" height="44" rx="8" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.8"/>' +
            '<text x="317" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ok)">4. Nồi</text>' +
            '<text x="317" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ok)">nấu</text>' +
            '<rect x="18" y="102" width="156" height="88" rx="10" fill="var(--surface)" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
            '<circle cx="36" cy="122" r="7" fill="var(--active-beacon)"/>' +
            '<text x="50" y="126" font-size="11.5" font-weight="800" fill="var(--active-beacon)">COOK (Chế độ Nấu)</text>' +
            '<text x="28" y="147" font-size="10.5" fill="var(--ink)">• Đèn đỏ sáng, gạt xuống</text>' +
            '<text x="28" y="164" font-size="10.5" fill="var(--ink)">• Cấp điện tối đa → nhiệt cao</text>' +
            '<text x="28" y="180" font-size="10.5" font-weight="700" fill="var(--active-beacon)">↑ ↑ ↑ ↑ ↑ Làm chín gạo</text>' +
            '<rect x="186" y="102" width="158" height="88" rx="10" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="1.8"/>' +
            '<circle cx="204" cy="122" r="7" fill="var(--page-accent)"/>' +
            '<text x="218" y="126" font-size="11.5" font-weight="800" fill="var(--page-accent)">WARM (Giữ ấm)</text>' +
            '<text x="196" y="147" font-size="10.5" fill="var(--ink)">• Đèn cam sáng, nảy lên</text>' +
            '<text x="196" y="164" font-size="10.5" fill="var(--ink)">• Khi cơm cạn → giảm nhiệt</text>' +
            '<text x="196" y="180" font-size="10.5" font-weight="700" fill="var(--page-accent)">↑ ↑ Giữ cơm nóng dẻo</text>' +
          '</svg>',
        points: [
          {
            label: 'Cấu tạo 5 bộ phận chính (Hình 12.2)',
            body: '(1) <strong>Nắp nồi:</strong> bao kín, giữ nhiệt, có <em>van thoát hơi</em> điều chỉnh áp suất. (2) <strong>Thân nồi:</strong> bao kín, giữ nhiệt, liên kết các bộ phận, mặt trong hình trụ đặt nồi nấu. (3) <strong>Nồi nấu:</strong> hình trụ, mặt trong phủ <em>lớp chống dính</em>. (4) <strong>Bộ phận sinh nhiệt:</strong> <em>mâm nhiệt hình đĩa</em> đặt ở đáy mặt trong thân nồi, cung cấp nhiệt. (5) <strong>Bộ phận điều khiển:</strong> gắn mặt ngoài thân nồi để bật/tắt, chọn chế độ, hiển thị đèn báo.'
          },
          {
            label: 'Sơ đồ khối & Nguyên lí làm việc 2 chế độ (Hình 12.3)',
            body: 'Sơ đồ khối: <strong>1. Nguồn điện → 2. Bộ phận điều khiển → 3. Bộ phận sinh nhiệt → 4. Nồi nấu</strong>. Khi bắt đầu nấu, bộ phận điều khiển cấp điện cho bộ phận sinh nhiệt → nồi ở <strong>chế độ nấu (Cook)</strong> nhiệt độ cao. Khi cơm cạn nước, bộ phận điều khiển tự giảm nhiệt độ mâm nhiệt → nồi chuyển sang <strong>chế độ giữ ấm (Warm)</strong>.'
          },
          {
            label: 'Thông số phổ biến & Bảng 12.1 chọn dung tích',
            body: 'Thông số chung: điện áp <strong>220 V</strong>, công suất <strong>500–1500 W</strong>, dung tích <strong>0,5–10 L</strong>. Theo <strong>Bảng 12.1</strong>: <strong>0,6 L</strong> (2–4 cốc gạo · 1–2 người); <strong>1 L</strong> (5 cốc · 2–4 người); <strong>1,8–2 L</strong> (8–12 cốc · 4–6 người); <strong>2–2,5 L</strong> (12–14 cốc · 6–8 người).'
          },
          {
            label: 'Quy trình nấu cơm & 5 lưu ý an toàn',
            body: '<em>Chuẩn bị:</em> vo gạo vừa nước, <strong>lau khô mặt ngoài nồi nấu bằng khăn mềm</strong>, làm sạch mặt mâm nhiệt, đặt khít thân nồi, đóng nắp. <em>Nấu:</em> cắm điện bật Cook → tự chuyển Warm → rút phích. <em>5 lưu ý:</em> đặt nơi khô ráo thoáng mát; không che/chạm van thoát hơi khi đang nấu; không mở nắp kiểm tra khi đang nấu; không dùng vật cứng nhọn cào lớp chống dính; không nấu quá lượng gạo quy định.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Chọn nồi cơm điện cho gia đình bạn Hoa (SGK tr. 66)',
            problem: 'Gia đình bạn Hoa có 4 người: bố, mẹ, Hoa và em trai gần 1 tuổi. Chọn nồi phù hợp trong 3 mẫu: a) 220 V – 680 W – 2,0 L; b) 220 V – 775 W – 1,8 L; c) 220 V – 680 W – 1,0 L.',
            hint: 'Đối chiếu Bảng 12.1 và xét cả nhu cầu ăn hiện tại (em bé gần 1 tuổi) lẫn nhu cầu sử dụng lâu dài nhiều năm.',
            steps: [
              '<strong>Bước 1 — Đối chiếu Bảng 12.1:</strong> Nồi 1,0 L dùng cho 2–4 người (5 cốc gạo); nồi 1,8–2,0 L dùng cho 4–6 người (8–12 cốc gạo).',
              '<strong>Bước 2 — Phân tích thực tế nhà Hoa:</strong> Hiện tại em trai gần 1 tuổi ăn rất ít cơm nên 3 người ăn chính tương đương nhóm 2–4 người; tuy nhiên nồi cơm điện dùng bền 5–7 năm, chỉ 1–2 năm nữa em trai lớn lên thành đủ 4 người ăn (chưa kể khi có khách).',
              '<strong>Bước 3 — Chốt phương án chuẩn 10đ:</strong> Chọn <strong>mẫu c (1,0 L – 680 W)</strong> nếu ưu tiên nấu vừa đủ hiện tại và tiết kiệm điện ngay lúc này; hoặc chọn <strong>mẫu b (1,8 L – 775 W)</strong> nếu ưu tiên dùng lâu dài cho gia đình 4 người trở lên mà vẫn gọn hơn mẫu 2,0 L. Nêu rõ cả lí do số người + tuổi em bé + công suất sẽ đạt điểm tối đa!'
            ]
          },
          {
            type: 'Dạng 2 · Nhận diện lỗi mất an toàn khi dùng nồi cơm điện (Hình 12.5)',
            problem: 'Khi nấu cơm, một bạn đặt nồi trên mặt bàn bị đổ nước, dây điện chạy sát vũng nước, một tay đưa gần van thoát hơi nóng và tay kia với khăn ướt phía trên ổ cắm. Chỉ ra các nguy cơ mất an toàn.',
            hint: 'Tách rõ 2 nhóm nguy cơ: Nguy cơ điện giật (nước + ổ cắm + dây điện) và Nguy cơ bỏng nhiệt (van thoát hơi).',
            steps: [
              '<strong>Nguy cơ 1 (Điện giật do nước tràn):</strong> Đặt chân nồi và để dây điện chạy qua vũng nước ướt rất dễ rò rỉ điện gây giật hoặc chập cháy.',
              '<strong>Nguy cơ 2 (Ổ cắm gần khăn ướt):</strong> Treo và với lấy khăn ẩm ngay phía trên ổ cắm điện khiến nước nhỏ vào ổ điện gây phóng điện.',
              '<strong>Nguy cơ 3 (Bỏng hơi nước):</strong> Đưa tay lại gần luồng hơi nước nóng bốc lên từ van thoát hơi sẽ bị bỏng nặng.'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Đặt lòng nồi còn ướt nước lên mâm nhiệt',
            wrong: 'Vo gạo xong đặt thẳng nồi nấu còn nhỏ giọt nước bên ngoài vào thân nồi để cắm điện.',
            right: 'Bắt buộc <strong>lau khô mặt ngoài nồi nấu bằng khăn mềm</strong> và kiểm tra mâm nhiệt sạch sẽ trước khi đặt vào để tránh chập cháy, rỉ sét và giảm truyền nhiệt.'
          },
          {
            title: 'Dùng miếng cọ sắt cọ rửa lòng nồi nấu',
            wrong: 'Cơm bị bám đáy nên lấy búi sắt cứng chà mạnh cho nhanh sạch.',
            right: 'Mặt trong nồi nấu có <strong>lớp chống dính</strong>; vật cứng nhọn sẽ làm bong tróc lớp chống dính, hỏng nồi và hại sức khoẻ. Chỉ ngâm nước ấm rồi rửa bằng miếng mềm.'
          }
        ],
        quickCheck: [
          {
            q: 'Bộ phận nào trên nắp nồi cơm điện giúp điều chỉnh áp suất bên trong nồi khi nấu?',
            opts: ['Mâm nhiệt hình đĩa', 'Van thoát hơi', 'Lớp chống dính', 'Đèn báo chế độ Warm'],
            ans: 1,
            exp: 'Trên nắp nồi cơm điện có van thoát hơi giúp điều chỉnh áp suất bên trong nồi; tuyệt đối không che hay chạm tay vào van.'
          },
          {
            q: 'Thứ tự đúng của sơ đồ khối nguyên lí làm việc nồi cơm điện là gì?',
            opts: [
              'Nguồn điện → Nồi nấu → Bộ phận sinh nhiệt → Bộ phận điều khiển',
              'Nguồn điện → Bộ phận điều khiển → Bộ phận sinh nhiệt → Nồi nấu',
              'Bộ phận điều khiển → Nguồn điện → Nồi nấu → Bộ phận sinh nhiệt',
              'Nguồn điện → Bộ phận sinh nhiệt → Nồi nấu → Bộ phận điều khiển'
            ],
            ans: 1,
            exp: 'Hình 12.3 SGK: 1. Nguồn điện → 2. Bộ phận điều khiển → 3. Bộ phận sinh nhiệt → 4. Nồi nấu.'
          },
          {
            q: 'Theo Bảng 12.1 SGK, gia đình có 6–8 người ăn nên chọn nồi cơm điện dung tích nào?',
            opts: ['0,6 L', '1,0 L', '1,5 L', '2 – 2,5 L'],
            ans: 3,
            exp: 'Theo Bảng 12.1 trang 66: dung tích 2–2,5 L nấu được 12–14 cốc gạo, phù hợp gia đình 6–8 người ăn.'
          }
        ]
      },

      /* -------------------------------------------------------------------
       * BÀI 13: BẾP HỒNG NGOẠI
       * ------------------------------------------------------------------- */
      {
        num: 'Bài 13',
        name: 'Bếp hồng ngoại',
        pages: 'tr. 68–71',
        core: 'Gồm 4 bộ phận (mặt bếp kính chịu nhiệt, bảng điều khiển, thân bếp, mâm nhiệt hồng ngoại); mâm nhiệt nóng đỏ truyền nhiệt qua mặt bếp lên nồi; nhớ tận dụng nhiệt dư.',
        example: 'Tắt bếp hồng ngoại trước khi chín 2–3 phút để <strong>dùng nhiệt dư</strong> trên mặt kính vừa tiết kiệm điện, vừa không chạm tay lên mặt bếp đang nóng.',
        hook: 'Khác bếp từ dùng mâm từ, <strong>bếp hồng ngoại đốt nóng mâm nhiệt đỏ rực</strong> rồi truyền nhiệt xuyên qua mặt kính lên đáy nồi — vì thế mặt bếp cực nóng cả sau khi tắt, giúp ta tận dụng <strong>nhiệt dư</strong> nhưng tuyệt đối không được sờ tay vào!',
        whenUsed: 'Kể 4 bộ phận & vẽ sơ đồ khối bếp hồng ngoại; phân biệt bếp hồng ngoại với bếp từ; mô tả thao tác bảng điều khiển Hình 13.3; xử lí an toàn mặt kính nóng.',
        tts: 'Bài 13: Bếp hồng ngoại. Bếp hồng ngoại gồm 4 bộ phận chính: mặt bếp bằng kính chịu nhiệt dẫn nhiệt và có kí hiệu cảnh báo nóng, bảng điều khiển, thân bếp bao kín bảo vệ, và mâm nhiệt hồng ngoại cung cấp nhiệt. Khi cấp điện, mâm nhiệt nóng đỏ truyền nhiệt qua mặt bếp tới nồi nấu làm chín thức ăn. Khác với bếp hồng ngoại, bếp từ dùng mâm từ để cung cấp nhiệt. Khi nấu có thể tắt bếp trước vài phút để tận dụng nhiệt dư tiết kiệm điện, dùng nồi đáy phẳng, vệ sinh bằng khăn mềm và tuyệt đối không chạm tay lên mặt bếp đang nóng hoặc vừa tắt.',
        visualSvg:
          '<svg viewBox="0 0 360 210" width="100%" role="img" aria-label="Sơ đồ khối và mặt cắt truyền nhiệt Bếp hồng ngoại qua Mặt bếp tới Nồi nấu">' +
            '<rect x="8" y="8" width="344" height="194" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>' +
            '<text x="180" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">NGUYÊN LÍ TRUYỀN NHIỆT BẾP HỒNG NGOẠI (HÌNH 13.2)</text>' +
            '<rect x="208" y="42" width="126" height="36" rx="8" fill="var(--surface)" stroke="var(--ok)" stroke-width="2"/>' +
            '<text x="271" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">🍲 NỒI NẤU (đáy phẳng)</text>' +
            '<text x="271" y="92" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">↑ ↑ ↑ ↑ ↑</text>' +
            '<rect x="204" y="97" width="134" height="22" rx="6" fill="var(--cn-ch4-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
            '<text x="271" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--active-beacon)">Mặt bếp (Kính chịu nhiệt nóng đỏ)</text>' +
            '<text x="271" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="var(--active-beacon)">↑ ↑ ↑</text>' +
            '<rect x="204" y="138" width="134" height="46" rx="9" fill="var(--active-beacon)"/>' +
            '<text x="271" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">MÂM NHIỆT</text>' +
            '<text x="271" y="174" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">HỒNG NGOẠI</text>' +
            '<rect x="18" y="138" width="68" height="46" rx="8" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="1.8"/>' +
            '<text x="52" y="159" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">Nguồn</text>' +
            '<text x="52" y="173" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">điện</text>' +
            '<text x="95" y="165" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">→</text>' +
            '<rect x="104" y="138" width="80" height="46" rx="8" fill="var(--surface)" stroke="var(--cn-ch1)" stroke-width="1.8"/>' +
            '<text x="144" y="158" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">Bộ phận</text>' +
            '<text x="144" y="173" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">điều khiển</text>' +
            '<text x="194" y="165" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">→</text>' +
            '<rect x="18" y="42" width="172" height="78" rx="10" fill="var(--surface)" stroke="var(--border)"/>' +
            '<text x="104" y="61" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">⚠️ Khác Bếp từ ở đâu?</text>' +
            '<text x="28" y="80" font-size="10.5" fill="var(--ink)">• Hồng ngoại: Mâm nhiệt đỏ</text>' +
            '<text x="28" y="96" font-size="10.5" fill="var(--ink)">• Bếp từ: Mâm từ sinh nhiệt</text>' +
            '<text x="28" y="112" font-size="10.5" font-weight="700" fill="var(--ok)">• Mẹo: Tắt sớm dùng nhiệt dư</text>' +
          '</svg>',
        points: [
          {
            label: 'Cấu tạo 4 bộ phận chính (Hình 13.1)',
            body: '(1) <strong>Mặt bếp:</strong> nơi đặt nồi nấu, dẫn nhiệt, làm bằng <em>kính chịu nhiệt</em> bền cao, có <strong>biểu tượng cảnh báo bề mặt nóng</strong> (hình bàn tay gạch chéo). (2) <strong>Bảng điều khiển:</strong> nút tăng–giảm nhiệt độ, chọn chế độ nấu, đèn báo. (3) <strong>Thân bếp:</strong> phần bên dưới mặt bếp &amp; bảng điều khiển, bao kín và bảo vệ bên trong. (4) <strong>Mâm nhiệt hồng ngoại:</strong> nằm trong thân bếp sát mặt bếp, cung cấp nhiệt.'
          },
          {
            label: 'Sơ đồ khối, Nguyên lí & Phân biệt với Bếp từ',
            body: 'Sơ đồ khối (Hình 13.2): <strong>Nguồn điện → Bộ phận điều khiển → Mâm nhiệt hồng ngoại → (truyền qua Mặt bếp) → Nồi nấu</strong>. Khi cấp điện, mâm nhiệt nóng lên truyền nhiệt làm chín thức ăn; mặt bếp có nhiệt độ rất cao và <strong>ánh sáng màu đỏ</strong>. <em>Phân biệt:</em> <strong>Bếp từ</strong> có cấu tạo tương tự nhưng dùng <strong>mâm từ</strong> để cung cấp nhiệt.'
          },
          {
            label: 'Các bước dùng, Bảng điều khiển Hình 13.3 & Mẹo nhiệt dư',
            body: '<em>Chuẩn bị:</em> làm sạch mặt bếp, chọn nồi/chảo đáy phẳng đặt lên bếp, cấp điện. <em>Bật bếp:</em> nhấn nút nguồn (⏻), chọn chế độ (Hấp, Nấu canh, Đun nước, Nấu nhanh, Xào, Lẩu) hoặc chỉnh tăng (+)/giảm (−)/Nhỏ–Vừa–To, Hẹn giờ. <em>Tắt bếp:</em> nhấn nút nguồn. <em>Mẹo tiết kiệm:</em> tắt bếp trước vài phút và tận dụng <strong>nhiệt dư</strong> để tiếp tục đun nấu.'
          },
          {
            label: '4 lưu ý an toàn & Nghề Kĩ sư điện',
            body: 'Đặt bếp nơi khô ráo, thoáng mát; <strong>không chạm tay lên bề mặt bếp khi đang nấu hoặc vừa nấu xong</strong>; vệ sinh mặt bếp bằng <strong>khăn mềm và chất tẩy rửa phù hợp</strong>; dùng <strong>nồi có đáy phẳng</strong>. <em>Kết nối nghề nghiệp:</em> <strong>Kĩ sư điện</strong> là người tốt nghiệp chuyên ngành điện tại trường đại học, làm việc xây dựng, thiết kế, thử nghiệm, giám sát và phát triển hệ thống điện.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Mô tả thao tác bảng điều khiển Hình 13.3 (Luyện tập tr. 70)',
            problem: 'Căn cứ vào bảng điều khiển bếp điện ở Hình 13.3, mô tả thao tác: a) Bật, tắt bếp; b) Tăng, giảm nhiệt độ; c) Nấu lẩu; d) Hẹn giờ.',
            hint: 'Quan sát 2 hàng nút trên Hình 13.3: hàng dưới là các nút thao tác trực tiếp, hàng trên là đèn báo 6 chế độ nấu.',
            steps: [
              '<strong>a) Bật, tắt bếp:</strong> Nhấn nút <strong>Bật | Tắt (⏻)</strong> ở góc phải hàng dưới để bật bếp; nấu xong nhấn lại nút <strong>Bật | Tắt (⏻)</strong> để tắt.',
              '<strong>b) Tăng, giảm nhiệt độ:</strong> Sau khi bật, nhấn nút <strong>Tăng (+)</strong> hoặc <strong>Giảm (−)</strong>, hoặc chọn nhanh 1 trong 3 mức <strong>Nhỏ · Vừa · To</strong> ở cụm Điều chỉnh công suất.',
              '<strong>c) Nấu lẩu &amp; d) Hẹn giờ:</strong> Để nấu lẩu, nhấn nút <strong>Chọn chức năng</strong> cho tới khi đèn báo <strong>Lẩu</strong> sáng lên. Để hẹn giờ, nhấn nút <strong>Hẹn giờ</strong> (biểu tượng đồng hồ) rồi dùng <strong>(+) / (−)</strong> chỉnh thời gian.'
            ]
          },
          {
            type: 'Dạng 2 · Ứng dụng mẹo nhiệt dư & vệ sinh đúng cách',
            problem: 'Mẹ Khải đang ninh nồi canh trên bếp hồng ngoại, canh gần chín tới thì tắt bếp trước 3 phút. Sau khi nhấc nồi ra, Khải định lấy khăn lau ngay mặt kính bếp cho sạch. Em nhận xét 2 việc làm này thế nào?',
            hint: 'Tách riêng việc làm của mẹ (tiết kiệm điện) và việc làm của Khải (an toàn nhiệt).',
            steps: [
              '<strong>Việc của mẹ (Đúng &amp; Tiết kiệm):</strong> Tắt bếp trước vài phút để tận dụng <strong>nhiệt dư</strong> còn nóng trên mặt kính giúp canh chín đều mà giảm điện năng tiêu thụ.',
              '<strong>Việc của Khải (Nguy hiểm — Cần dừng ngay):</strong> Mặt bếp hồng ngoại vừa tắt vẫn còn <strong>nhiệt độ rất cao</strong>; lau ngay dễ gây bỏng tay và sốc nhiệt nứt kính.',
              '<strong>Cách làm chuẩn:</strong> Chờ mặt bếp nguội hẳn, rút điện rồi mới lau bằng <strong>khăn mềm và chất tẩy rửa phù hợp</strong>.'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Nhầm bộ phận sinh nhiệt của Bếp hồng ngoại và Bếp từ',
            wrong: 'Cho rằng cả bếp hồng ngoại lẫn bếp từ đều dùng mâm nhiệt hồng ngoại để làm nóng đỏ mặt kính.',
            right: 'Bếp hồng ngoại dùng <strong>mâm nhiệt hồng ngoại</strong> (phát sáng đỏ, truyền nhiệt trực tiếp qua kính); còn bếp từ dùng <strong>mâm từ</strong> để sinh nhiệt.'
          },
          {
            title: 'Chạm tay hoặc lau bếp hồng ngoại ngay khi vừa tắt nút nguồn',
            wrong: 'Thấy đèn nguồn đã tắt nên tưởng mặt kính đã nguội và chạm tay vào.',
            right: 'Mặt bếp hồng ngoại vẫn giữ <strong>nhiệt dư rất cao</strong> trong nhiều phút sau khi tắt; tuyệt đối không chạm tay khi đang nấu hoặc vừa nấu xong.'
          }
        ],
        quickCheck: [
          {
            q: 'Ở bếp hồng ngoại, bộ phận nào có chức năng cung cấp nhiệt cho bếp?',
            opts: ['Mâm từ', 'Mâm nhiệt hồng ngoại', 'Thân bếp', 'Bảng điều khiển'],
            ans: 1,
            exp: 'Bếp hồng ngoại dùng mâm nhiệt hồng ngoại đặt sát mặt bếp để cung cấp nhiệt; còn mâm từ là của bếp từ.'
          },
          {
            q: 'Cách làm nào sau đây giúp TIẾT KIỆM điện năng khi đun nấu bằng bếp hồng ngoại?',
            opts: [
              'Mở công suất tối đa từ đầu đến cuối mọi món ăn',
              'Dùng nồi đáy cong lồi đặt lên mặt kính',
              'Tắt bếp trước vài phút và tận dụng nhiệt dư để tiếp tục đun nấu',
              'Đặt bếp sát chậu rửa bát để làm mát'
            ],
            ans: 2,
            exp: 'Theo SGK trang 69, tắt bếp hồng ngoại trước vài phút để dùng nhiệt dư giúp tiết kiệm điện hiệu quả.'
          },
          {
            q: 'Ai là người tốt nghiệp chuyên ngành điện tại trường đại học, chuyên thiết kế, thử nghiệm, giám sát và phát triển hệ thống điện?',
            opts: ['Kĩ sư điện', 'Nhà thiết kế thời trang', 'Đầu bếp', 'Kĩ sư xây dựng'],
            ans: 0,
            exp: 'Theo mục Kết nối nghề nghiệp Bài 13, đó là công việc chính của Kĩ sư điện.'
          }
        ]
      },

      /* -------------------------------------------------------------------
       * BÀI 14: DỰ ÁN: AN TOÀN VÀ TIẾT KIỆM ĐIỆN NĂNG TRONG GIA ĐÌNH
       * ------------------------------------------------------------------- */
      {
        num: 'Bài 14',
        name: 'Dự án: An toàn và tiết kiệm điện năng trong gia đình',
        pages: 'tr. 72–73',
        core: 'Thực hiện dự án theo 3 bước (Quan sát đánh giá → Đề xuất biện pháp → Báo cáo) theo 3 tiêu chí; kết hợp năng lượng tái tạo (gió, mặt trời) và Luật 50/2010/QH12.',
        example: 'Quan sát thấy bật đèn ban ngày và quên rút sạc → Đề xuất mở rèm đón ánh sáng tự nhiên, đổi sang bóng LED, tắt thiết bị khi ra khỏi phòng.',
        hook: 'Tiết kiệm điện không phải là không dùng điện, mà là <strong>dùng đúng lúc – đúng công suất – ưu tiên năng lượng tái tạo sạch</strong> để giảm hoá đơn cho gia đình và bảo vệ Trái Đất.',
        whenUsed: 'Lập kế hoạch & trình bày báo cáo Dự án an toàn, tiết kiệm điện; phân tích nguyên nhân lãng phí điện trong nhà; liên hệ điện gió, điện mặt trời và Luật 50/2010/QH12.',
        tts: 'Bài 14: Dự án an toàn và tiết kiệm điện năng trong gia đình. Tiến trình dự án gồm 3 bước: một là quan sát, chỉ ra biểu hiện mất an toàn và lãng phí để đánh giá thực trạng; hai là đề xuất những việc làm cụ thể; ba là làm báo cáo kết quả dự án. Sản phẩm được đánh giá theo 3 tiêu chí: cấu trúc rõ ràng logic, nội dung đầy đủ có ví dụ minh chứng khả thi, và trình bày tự tin thuyết phục. Ngoài ra cần biết khai thác năng lượng tái tạo như điện mặt trời, điện gió và tuân thủ Luật Sử dụng năng lượng tiết kiệm và hiệu quả số 50 năm 2010 của Quốc hội khoá 12.',
        visualSvg:
          '<svg viewBox="0 0 360 210" width="100%" role="img" aria-label="Chu trình 3 bước Dự án và Năng lượng tái tạo Điện gió, Điện mặt trời">' +
            '<rect x="8" y="8" width="344" height="194" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>' +
            '<text x="180" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">3 BƯỚC DỰ ÁN &amp; NĂNG LƯỢNG TÁI TẠO (BÀI 14)</text>' +
            '<rect x="18" y="42" width="96" height="58" rx="9" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="1.8"/>' +
            '<text x="66" y="61" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">Bước 1</text>' +
            '<text x="66" y="77" text-anchor="middle" font-size="10.5" fill="var(--ink)">Quan sát &amp;</text>' +
            '<text x="66" y="91" text-anchor="middle" font-size="10.5" fill="var(--ink)">Đánh giá</text>' +
            '<text x="123" y="75" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">→</text>' +
            '<rect x="132" y="42" width="96" height="58" rx="9" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.8"/>' +
            '<text x="180" y="61" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ok)">Bước 2</text>' +
            '<text x="180" y="77" text-anchor="middle" font-size="10.5" fill="var(--ink)">Đề xuất</text>' +
            '<text x="180" y="91" text-anchor="middle" font-size="10.5" fill="var(--ink)">biện pháp</text>' +
            '<text x="237" y="75" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ok)">→</text>' +
            '<rect x="246" y="42" width="96" height="58" rx="9" fill="var(--surface)" stroke="var(--cn-ch1)" stroke-width="1.8"/>' +
            '<text x="294" y="61" text-anchor="middle" font-size="11" font-weight="800" fill="var(--cn-ch1)">Bước 3</text>' +
            '<text x="294" y="77" text-anchor="middle" font-size="10.5" fill="var(--ink)">Báo cáo &amp;</text>' +
            '<text x="294" y="91" text-anchor="middle" font-size="10.5" fill="var(--ink)">Thuyết trình</text>' +
            '<rect x="18" y="114" width="324" height="78" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.6"/>' +
            '<circle cx="52" cy="144" r="14" fill="var(--cn-ch4-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
            '<text x="52" y="149" text-anchor="middle" font-size="13">☀️</text>' +
            '<rect x="34" y="164" width="36" height="18" rx="3" fill="var(--cn-ch1)" opacity="0.85"/>' +
            '<line x1="94" y1="182" x2="94" y2="144" stroke="var(--muted)" stroke-width="3"/>' +
            '<line x1="94" y1="144" x2="80" y2="132" stroke="var(--cn-ch1)" stroke-width="2.5"/>' +
            '<line x1="94" y1="144" x2="108" y2="134" stroke="var(--cn-ch1)" stroke-width="2.5"/>' +
            '<line x1="94" y1="144" x2="94" y2="160" stroke="var(--cn-ch1)" stroke-width="2.5"/>' +
            '<text x="124" y="136" font-size="11.5" font-weight="800" fill="var(--ok)">🌿 Năng lượng tái tạo &amp; Pháp luật</text>' +
            '<text x="124" y="155" font-size="10.5" fill="var(--ink)">• Điện mặt trời, điện gió → phát triển bền vững</text>' +
            '<text x="124" y="173" font-size="10.5" font-weight="700" fill="var(--page-accent)">• Luật 50/2010/QH12: Tiết kiệm &amp; hiệu quả</text>' +
          '</svg>',
        points: [
          {
            label: 'Nhiệm vụ & Tiến trình 3 bước của Dự án',
            body: '<strong>Bước 1:</strong> Quan sát, chỉ ra các biểu hiện sử dụng đồ dùng điện <em>không an toàn</em> và <em>lãng phí điện năng</em> → đánh giá thực trạng gia đình. <strong>Bước 2:</strong> Đề xuất các việc làm cụ thể giúp dùng điện an toàn, tiết kiệm. <strong>Bước 3:</strong> Làm báo cáo kết quả dự án dưới nhiều hình thức sinh động (bảng biểu, áp phích, trình chiếu).'
          },
          {
            label: '3 Tiêu chí đánh giá sản phẩm Dự án',
            body: '(1) <strong>Cấu trúc:</strong> rõ ràng, logic, đủ 3 nội dung (thực trạng – nguyên nhân gây lãng phí – biện pháp an toàn, tiết kiệm, hiệu quả). (2) <strong>Nội dung:</strong> đầy đủ, chính xác, có ví dụ minh hoạ và minh chứng kèm theo; biện pháp có cơ sở, khả thi, sáng tạo. (3) <strong>Trình bày trước lớp:</strong> tự tin, trôi chảy, thuyết phục.'
          },
          {
            label: 'Lượng điện tiêu thụ & Năng lượng tái tạo (Hình 14.1)',
            body: 'Lượng điện năng tiêu thụ mỗi gia đình phụ thuộc vào <strong>các đồ dùng điện có trong nhà</strong> và <strong>thời gian sử dụng chúng</strong>. Do năng lượng truyền thống đứng trước nguy cơ cạn kiệt, khai thác <strong>năng lượng tái tạo</strong> như <strong>điện mặt trời, điện gió</strong> là giải pháp hữu hiệu để phát triển bền vững và bảo vệ môi trường.'
          },
          {
            label: 'Luật Sử dụng năng lượng tiết kiệm và hiệu quả (50/2010/QH12)',
            body: 'Luật số <strong>50/2010/QH12</strong> quy định về sử dụng năng lượng tiết kiệm và hiệu quả; chính sách, biện pháp thúc đẩy; cùng <strong>quyền, nghĩa vụ, trách nhiệm</strong> của tổ chức, hộ gia đình và mỗi cá nhân.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Lập phương án kiểm toán & tiết kiệm điện cho gia đình',
            problem: 'Qua quan sát thực tế, nhà em thường để quạt và đèn sáng khi không có người trong phòng, dùng 4 bóng sợi đốt 60 W ở hành lang và cắm sạc điện thoại qua đêm. Hãy lập bảng 3 cột (Thực trạng → Nguyên nhân/Nguy cơ → Biện pháp cụ thể).',
            hint: 'Gắn đủ cả 2 mục tiêu của dự án: Tiết kiệm điện năng và An toàn phòng cháy nổ.',
            steps: [
              '<strong>Vấn đề 1 — Bật đèn, quạt khi không có người:</strong> Lãng phí điện năng hằng ngày → <em>Biện pháp:</em> Dán sticker nhắc "Tắt đèn, quạt trước khi rời phòng", mở cửa sổ tận dụng gió và ánh sáng tự nhiên.',
              '<strong>Vấn đề 2 — Dùng 4 bóng sợi đốt 60 W:</strong> Công suất quá cao (240 W), toả nhiệt nóng → <em>Biện pháp:</em> Thay bằng 4 bóng <strong>LED 7 W</strong> (cùng độ sáng 700 lm, tổng chỉ còn 28 W — tiết kiệm hơn 88% điện chiếu sáng!).',
              '<strong>Vấn đề 3 — Cắm sạc điện thoại qua đêm:</strong> Hao điện chờ và có nguy cơ cháy nổ pin → <em>Biện pháp:</em> Sạc ban ngày khi có người ở nhà, rút phích cắm ngay khi pin đầy.'
            ]
          },
          {
            type: 'Dạng 2 · Thiết kế dàn ý báo cáo đạt tối đa 3 tiêu chí đánh giá',
            problem: 'Nhóm Khải chuẩn bị thuyết trình Dự án Bài 14 trong 5 phút. Cần sắp xếp nội dung thế nào để đạt trọn 3 tiêu chí Cấu trúc – Nội dung – Trình bày?',
            hint: 'Kiểm tra đúng 3 mục bắt buộc trong Tiêu chí 1 và yêu cầu có minh chứng trong Tiêu chí 2.',
            steps: [
              '<strong>Phần 1 (Cấu trúc logic):</strong> Chia đúng 3 mục rõ ràng: (I) Thực trạng dùng điện trong nhà; (II) Nguyên nhân gây lãng phí &amp; mất an toàn; (III) Biện pháp cụ thể &amp; cam kết hành động.',
              '<strong>Phần 2 (Nội dung có minh chứng):</strong> Đưa số liệu thật từ hoá đơn điện hoặc bảng công suất (VD: đổi bóng LED giảm bao nhiêu kWh/tháng) kèm ảnh/sơ đồ minh hoạ.',
              '<strong>Phần 3 (Trình bày thuyết phục):</strong> Phân công nói mạch lạc, tự tin, nhấn mạnh lợi ích kép: giảm tiền điện gia đình + góp phần bảo vệ môi trường.'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Báo cáo dự án chỉ liệt kê khẩu hiệu chung chung',
            wrong: 'Chỉ viết "cần tiết kiệm điện và giữ an toàn điện" mà không có ví dụ thực tế hay biện pháp cụ thể.',
            right: 'Tiêu chí 2 yêu cầu <strong>thực trạng chính xác có ví dụ, minh chứng</strong> và biện pháp <strong>có cơ sở, khả thi, sáng tạo</strong> gắn với chính gia đình em.'
          },
          {
            title: 'Nhầm điện than/dầu mỏ là năng lượng tái tạo',
            wrong: 'Nghĩ mọi nguồn phát ra điện đều là năng lượng tái tạo không bao giờ cạn.',
            right: 'Than đá, dầu mỏ, khí đốt là <strong>năng lượng truyền thống đang cạn kiệt</strong>; chỉ <strong>điện mặt trời, điện gió</strong>... mới là năng lượng tái tạo bền vững.'
          }
        ],
        quickCheck: [
          {
            q: 'Lượng điện năng tiêu thụ của mỗi gia đình phụ thuộc trực tiếp vào hai yếu tố nào?',
            opts: [
              'Màu sơn tường và diện tích sân vườn',
              'Các đồ dùng điện có trong gia đình và thời gian sử dụng chúng',
              'Số tầng nhà và hướng cửa chính',
              'Nhãn hiệu bàn ghế và vật liệu mái nhà'
            ],
            ans: 1,
            exp: 'Theo Thông tin bổ trợ Bài 14: lượng điện tiêu thụ tuỳ thuộc vào các đồ dùng điện trong nhà và thời gian sử dụng chúng.'
          },
          {
            q: 'Nguồn năng lượng nào sau đây là năng lượng tái tạo giúp phát triển bền vững?',
            opts: ['Than đá và dầu mỏ', 'Điện mặt trời và điện gió', 'Khí đốt hoá thạch', 'Xăng dầu'],
            ans: 1,
            exp: 'Hình 14.1 SGK: Điện mặt trời và điện gió là nguồn năng lượng tái tạo sạch, hữu hiệu cho phát triển bền vững.'
          },
          {
            q: 'Văn bản pháp luật nào ở Việt Nam quy định về sử dụng năng lượng tiết kiệm và hiệu quả?',
            opts: [
              'Luật số 50/2010/QH12',
              'Luật số 12/2020/QH14',
              'Luật số 22/2005/QH11',
              'Luật số 60/2015/QH13'
            ],
            ans: 0,
            exp: 'SGK trang 73 nêu rõ: Luật Sử dụng năng lượng tiết kiệm và hiệu quả của Việt Nam là Luật số 50/2010/QH12.'
          }
        ]
      }
    ],

    /* -------------------------------------------------------------------
     * BẢNG CHE Ô TỰ KIỂM TRA CẢ CHƯƠNG IV
     * ------------------------------------------------------------------- */
    formulaHeading: '🙈 Bảng Thông số – Cấu tạo – Nguyên lí Đồ dùng điện — Chế độ Che ô tự kiểm tra',
    formulaCols: ['Thiết bị / Đại lượng', 'Thông số & Nguyên lí chuẩn SGK', 'Mẹo dùng an toàn & tiết kiệm'],
    formulaTable: [
      [
        '<strong>Điện áp (V) &amp; Công suất (W)</strong>',
        'Điện áp định mức VN: <strong>220 V</strong>. Công suất (W) chỉ mức tiêu thụ điện. Đặc trưng riêng: <strong>Dung tích (L)</strong>, sải cánh (mm).',
        'Luôn cấp đúng nguồn 220 V; chọn sản phẩm dán <strong>Nhãn năng lượng 5 sao</strong> (VNEEP).'
      ],
      [
        '<strong>4 loại bóng đèn &amp; Bảng 400 lm</strong>',
        'Sợi đốt (sợi đốt nóng sáng) · Huỳnh quang &amp; Compact (phóng điện lên bột huỳnh quang) · LED (bảng mạch LED). Cùng <strong>400 lm</strong>: Sợi đốt 40 W · Compact 9 W · <strong>LED 5 W</strong>.',
        'Đo độ sáng bằng <strong>Lumen (lm)</strong>; ưu tiên bóng <strong>LED</strong> và hưởng ứng Giờ Trái Đất 60+.'
      ],
      [
        '<strong>Nồi cơm điện (5 bộ phận &amp; Sơ đồ khối)</strong>',
        '5 bộ phận: Nắp (van thoát hơi), Thân, Nồi nấu (chống dính), Mâm nhiệt, Điều khiển. Sơ đồ: <strong>Nguồn → Điều khiển → Mâm nhiệt → Nồi nấu</strong> (Cook → Warm).',
        'Lau khô đáy ngoài nồi nấu trước khi đặt; không che van thoát hơi; không dùng vật cứng cào chống dính.'
      ],
      [
        '<strong>Bảng 12.1 Dung tích nồi cơm</strong>',
        '0,6 L (1–2 người) · 1 L (2–4 người) · <strong>1,8–2 L (4–6 người)</strong> · 2–2,5 L (6–8 người). Điện áp 220 V, công suất 500–1500 W.',
        'Chọn dung tích vừa đủ số người ăn để cơm chín ngon và tránh lãng phí điện.'
      ],
      [
        '<strong>Bếp hồng ngoại (4 bộ phận &amp; Sơ đồ khối)</strong>',
        '4 bộ phận: Mặt bếp kính chịu nhiệt, Bảng điều khiển, Thân bếp, <strong>Mâm nhiệt hồng ngoại</strong>. Sơ đồ: <strong>Nguồn → Điều khiển → Mâm nhiệt → (Mặt bếp) → Nồi nấu</strong>.',
        'Khác <strong>Bếp từ</strong> (dùng mâm từ). Tắt bếp trước vài phút tận dụng <strong>nhiệt dư</strong>; dùng nồi đáy phẳng.'
      ],
      [
        '<strong>An toàn cho người sử dụng</strong>',
        'Không chạm chỗ hở điện, <strong>không cắm/bật khi tay ướt (H10.3)</strong>, không chạm bộ phận nóng/đang quay, kiểm tra bằng <strong>bút thử điện (H10.4)</strong>.',
        'Khi sửa chữa phải ngắt nguồn, dùng dụng cụ bảo hộ và treo biển cấm cắm điện.'
      ],
      [
        '<strong>An toàn cho đồ dùng &amp; Ổ cắm</strong>',
        'Đặt nơi khô ráo, ổn định; <strong>hạn chế cắm chung nhiều máy công suất lớn trên 1 ổ cắm (H10.5)</strong>; ngắt điện khi không dùng/vệ sinh.',
        'Tách riêng bếp hồng ngoại, ấm siêu tốc, bàn là để tránh quá tải chập cháy.'
      ],
      [
        '<strong>Dự án Bài 14 &amp; Luật 50/2010/QH12</strong>',
        '3 bước: Quan sát đánh giá → Đề xuất biện pháp → Báo cáo. 3 tiêu chí: Cấu trúc · Nội dung · Trình bày. Năng lượng tái tạo: <strong>điện mặt trời, điện gió</strong>.',
        'Thực hiện Luật 50/2010/QH12: tắt thiết bị khi rời phòng, ưu tiên năng lượng sạch.'
      ]
    ],

    /* -------------------------------------------------------------------
     * BẪY HAY MẤT ĐIỂM CẢ CHƯƠNG IV
     * ------------------------------------------------------------------- */
    trapsHeading: '⚠️ 3 Bẫy hay mất điểm nhất ở Chương IV',
    traps: [
      {
        title: 'Bẫy 1 — Nhầm Lumen (lm) với Watt (W) khi chọn bóng đèn',
        wrong: 'Nghĩ bóng đèn ghi số Watt (W) càng lớn thì chắc chắn sáng hơn và tốt hơn.',
        right: '<strong>Lumen (lm)</strong> mới là độ sáng; <strong>Watt (W)</strong> là mức ngốn điện. Cùng sáng 400 lm, bóng LED chỉ tốn <strong>5 W</strong> thay vì 40 W của bóng sợi đốt!'
      },
      {
        title: 'Bẫy 2 — Đánh đồng Mâm nhiệt hồng ngoại với Mâm từ',
        wrong: 'Viết rằng bếp hồng ngoại và bếp từ có bộ phận sinh nhiệt giống hệt nhau.',
        right: 'Bếp hồng ngoại dùng <strong>mâm nhiệt hồng ngoại</strong> (làm mặt bếp nóng đỏ); còn bếp từ có cấu tạo tương tự nhưng dùng <strong>mâm từ</strong> để cung cấp nhiệt.'
      },
      {
        title: 'Bẫy 3 — Chủ quan với tay ướt, ổ cắm quá tải & mặt bếp vừa tắt',
        wrong: 'Tay còn ẩm vẫn cắm phích, cắm dồn 3 thiết bị nhiệt chung 1 ổ, hoặc lau ngay mặt bếp hồng ngoại khi đèn vừa tắt.',
        right: 'Luôn <strong>lau khô tay</strong> trước khi chạm điện; <strong>tách ổ cắm</strong> cho thiết bị công suất lớn (≤ 2200 W); chờ <strong>mặt bếp hồng ngoại nguội hẳn</strong> mới vệ sinh.'
      }
    ],

    /* -------------------------------------------------------------------
     * 3 BÀI TỰ LUẬN TÌNH HUỐNG MỞ TỪNG BƯỚC (CHUẨN BAREM 9–10Đ)
     * ------------------------------------------------------------------- */
    essaysHeading: '✍️ 3 Bài Tự luận tình huống chuẩn Barem Chương IV (Mở từng bước)',
    essays: [
      {
        id: 'cn4-es1',
        badge: 'Chuẩn SGK · Bài 11',
        title: 'Một bóng đèn sợi đốt 220 V – 40 W ở góc học tập bị hỏng. Căn cứ bảng độ sáng Lumen (220 / 400 / 700 lm), em hãy chọn loại bóng đèn thay thế tối ưu và giải thích rõ lí do.',
        hint: 'Xác định độ sáng Lumen của bóng 40 W → So sánh công suất của 3 loại bóng ở cùng độ sáng đó → Chọn loại vừa giữ nguyên độ sáng vừa tiết kiệm điện nhất.',
        steps: [
          '<strong>Bước 1 — Xác định độ sáng cần giữ nguyên:</strong> Theo bảng thông số SGK, bóng đèn sợi đốt 40 W phát ra độ sáng là <strong>400 Lumen (lm)</strong>.',
          '<strong>Bước 2 — Đối chiếu các loại bóng ở cùng 400 lm:</strong> Bóng sợi đốt tốn 40 W; bóng compact tốn 9 W; còn bóng đèn LED chỉ tốn <strong>5 W</strong>.',
          '<strong>Bước 3 — Chốt lựa chọn &amp; Giải thích:</strong> Chọn thay bằng <strong>bóng đèn LED 220 V – 5 W</strong>. Lí do: dùng đúng điện áp 220 V của Việt Nam, giữ nguyên độ sáng 400 lm bảo vệ mắt khi học bài, nhưng tiết kiệm điện năng gấp <strong>8 lần</strong> so với bóng sợi đốt cũ (và gần 2 lần so với bóng compact), ít toả nhiệt nóng và thân thiện môi trường.'
        ]
      },
      {
        id: 'cn4-es2',
        badge: 'Tư duy 9–10đ · Bài 12',
        level: 'adv',
        title: 'Gia đình bạn Hoa có 4 người (bố, mẹ, Hoa và em trai gần 1 tuổi). Hãy phân tích và chọn chiếc nồi cơm điện phù hợp nhất trong 3 mẫu (tr. 66): a) 220 V – 680 W – 2,0 L; b) 220 V – 775 W – 1,8 L; c) 220 V – 680 W – 1,0 L.',
        hint: 'Tra Bảng 12.1 theo số người ăn, xét điểm đặc biệt "em trai gần 1 tuổi" và so sánh nhu cầu hiện tại với nhu cầu dùng bền 5–7 năm tới.',
        steps: [
          '<strong>Bước 1 — Tra Bảng 12.1 SGK:</strong> Nồi 1,0 L nấu được 5 cốc gạo cho <strong>2–4 người</strong>; nồi 1,8–2,0 L nấu 8–12 cốc gạo cho <strong>4–6 người</strong>. Cả 3 mẫu đều chạy đúng điện áp 220 V ở Việt Nam.',
          '<strong>Bước 2 — Phân tích đặc điểm gia đình bạn Hoa:</strong> Nhà có 4 thành viên nhưng em trai gần 1 tuổi chưa ăn nhiều cơm, nên hiện tại lượng cơm chủ yếu cho 3 người. Tuy nhiên nồi cơm điện là đồ dùng lâu bền nhiều năm: chỉ 1–2 năm nữa em trai lớn sẽ ăn đủ suất thành 4 người trọn vẹn (chưa kể lúc có khách).',
          '<strong>Bước 3 — Lập luận chọn mẫu tối ưu (chuẩn 9–10 điểm):</strong> Nên chọn <strong>mẫu b (220 V – 775 W – 1,8 L)</strong> nếu gia đình muốn dùng ổn định lâu dài cho 4 người lớn dần (1,8 L vừa vặn hơn 2,0 L, nấu nhanh chín); <em>hoặc</em> chọn <strong>mẫu c (220 V – 680 W – 1,0 L)</strong> nếu ưu tiên tiết kiệm điện và nấu lượng gạo ít vừa khít giai đoạn hiện tại (em bé chưa ăn cơm). Loại <strong>mẫu a (2,0 L)</strong> vì quá lớn so với nhu cầu hiện tại gây lãng phí.'
        ]
      },
      {
        id: 'cn4-es3',
        badge: 'Tổng hợp · Bài 12 & 13',
        title: 'a) Phân tích các điểm mất an toàn trong Hình 12.5 khi dùng nồi cơm điện. b) So sánh sơ đồ khối và nguyên lí làm việc của Nồi cơm điện với Bếp hồng ngoại.',
        hint: 'Phần (a) chỉ ra đủ 4 nguy cơ nước – dây điện – ổ cắm – van hơi; Phần (b) nêu điểm giống nhau (cùng biến điện năng thành nhiệt năng) và điểm khác nhau (2 chế độ Cook/Warm vs mặt kính nóng đỏ truyền nhiệt).',
        steps: [
          '<strong>Phần a — 4 điểm mất an toàn trong Hình 12.5:</strong> (1) Chân nồi cơm đặt ngay trên vũng nước tràn mặt bàn; (2) Dây điện chạy sát qua khu vực nước ướt dễ rò điện; (3) Tay phải vươn lấy khăn ẩm treo ngay phía trên ổ cắm điện dễ gây phóng điện giật; (4) Tay trái đưa sát luồng hơi nước nóng từ van thoát hơi dễ gây bỏng nặng.',
          '<strong>Phần b — Điểm giống nhau:</strong> Cả hai đều theo mạch <strong>Nguồn điện → Bộ phận điều khiển → Bộ phận sinh nhiệt → Nồi nấu</strong>, biến đổi điện năng thành nhiệt năng để làm chín thức ăn.',
          '<strong>Phần b — Điểm khác nhau cốt lõi:</strong> <em>Nồi cơm điện</em> có mâm nhiệt nằm kín trong thân nồi, tự động chuyển giữa 2 chế độ <strong>Nấu (Cook)</strong> và <strong>Giữ ấm (Warm)</strong> khi cơm cạn nước. <em>Bếp hồng ngoại</em> có <strong>mâm nhiệt hồng ngoại</strong> phát ánh sáng đỏ, truyền nhiệt xuyên qua <strong>mặt kính chịu nhiệt</strong> lên đáy nồi rời đặt bên trên, nên mặt bếp rất nóng và có thể tắt sớm dùng <strong>nhiệt dư</strong>.'
        ]
      }
    ],

    /* -------------------------------------------------------------------
     * 5 CÂU THỬ THÁCH ĐỔI BỐI CẢNH (TRANSFER CHECK · 5 SAO)
     * ------------------------------------------------------------------- */
    quiz: [
      {
        tag: 'Bài 10 · Thông số điện áp',
        q: 'Bác của Khải mang từ Nhật Bản về một chiếc nồi cơm điện nội địa ghi thông số 110 V – 600 W. Nếu cắm trực tiếp vào ổ điện tường 220 V ở Việt Nam thì điều gì sẽ xảy ra?',
        opts: [
          'Nồi chạy bình thường và nấu cơm chín nhanh gấp đôi',
          'Nồi bị quá điện áp định mức, dễ cháy hỏng và mất an toàn điện',
          'Nồi tự động chuyển sang chế độ tiết kiệm 5 sao',
          'Nồi không nóng vì điện áp 220 V quá nhỏ'
        ],
        ans: 1,
        exp: 'Thiết bị 110 V chỉ chịu được điện áp định mức 110 V; cắm thẳng vào lưới 220 V Việt Nam sẽ gây cháy hỏng ngay (phải dùng bộ đổi nguồn 220 V → 110 V).'
      },
      {
        tag: 'Bài 11 · Đèn LED & Lumen',
        q: 'Hành lang chung cư nhà Khải đang lắp 5 bóng đèn sợi đốt 60 W (mỗi bóng sáng 700 lm). Nếu thay toàn bộ bằng bóng LED 7 W cùng độ sáng 700 lm, tổng công suất chiếu sáng giảm đi bao nhiêu Watt?',
        opts: ['Giảm 53 W', 'Giảm 265 W', 'Giảm 300 W', 'Giảm 35 W'],
        ans: 1,
        exp: 'Trước khi thay: 5 × 60 W = 300 W. Sau khi thay: 5 × 7 W = 35 W. Tổng công suất giảm: 300 − 35 = 265 W mà độ sáng 700 lm mỗi bóng giữ nguyên!'
      },
      {
        tag: 'Bài 12 · Nồi cơm điện',
        q: 'Trong lúc giúp mẹ nấu cơm, Khải thấy đèn báo trên nồi cơm điện vừa tự động nhảy từ đèn đỏ (Cook) sang đèn cam (Warm). Hiện tượng kĩ thuật nào vừa diễn ra bên trong nồi?',
        opts: [
          'Cơm đã cạn nước, bộ phận điều khiển tự giảm nhiệt độ mâm nhiệt sang chế độ giữ ấm',
          'Mâm nhiệt bị hỏng hoàn toàn nên ngắt nguồn điện nhà',
          'Van thoát hơi bị tắc khiến nắp nồi tự bật mở',
          'Nồi đang bắt đầu tăng nhiệt độ tối đa để đun sôi nước'
        ],
        ans: 0,
        exp: 'Đúng nguyên lí Hình 12.3: khi cơm cạn nước, bộ phận điều khiển tự làm giảm nhiệt độ của bộ phận sinh nhiệt để chuyển sang chế độ giữ ấm (Warm).'
      },
      {
        tag: 'Bài 13 · Bếp hồng ngoại',
        q: 'Lan vừa tắt nút nguồn bếp hồng ngoại sau khi luộc rau xong nhưng vẫn thấy vùng tròn giữa mặt kính toả hơi nóng hầm hập. Cách xử lí nào sau đây vừa AN TOÀN vừa đúng kĩ thuật?',
        opts: [
          'Dội ca nước lạnh lên mặt kính để làm nguội bếp thật nhanh',
          'Dùng khăn ướt lau ngay lập tức cho khỏi bám vết bẩn',
          'Không chạm tay lên mặt kính, để nguội hẳn rồi rút điện và lau bằng khăn mềm',
          'Dùng dao cạo sạch bề mặt kính trong lúc còn đang nóng'
        ],
        ans: 2,
        exp: 'Mặt kính bếp hồng ngoại giữ nhiệt dư rất cao sau khi tắt; dội nước lạnh dễ nứt kính, chạm tay gây bỏng. Phải đợi nguội hẳn rồi lau bằng khăn mềm.'
      },
      {
        tag: 'Bài 10 & 14 · An toàn ổ cắm',
        q: 'Ổ cắm kéo dài trên bàn bếp ghi chịu tải tối đa 2200 W. Tổ hợp thiết bị nào sau đây NGUY HIỂM, dễ gây quá tải chập cháy nếu bật cùng một lúc trên ổ cắm đó?',
        opts: [
          'Đèn bàn LED (8 W) + Quạt máy (46 W) + Nồi cơm điện (700 W)',
          'Nồi cơm điện (700 W) + Quạt máy (46 W)',
          'Bếp hồng ngoại (2000 W) + Ấm siêu tốc (1500 W)',
          'Đèn bàn LED (8 W) + Ấm siêu tốc (1500 W)'
        ],
        ans: 2,
        exp: 'Bếp hồng ngoại 2000 W + Ấm siêu tốc 1500 W = 3500 W, vượt xa giới hạn 2200 W của ổ cắm kéo dài, rất dễ nóng chảy dây và chập cháy (Hình 10.5).'
      }
    ]
  };

  /* =========================================================================
   * 2. PHÒNG LAB SVG SPLIT-WORKBENCH CHƯƠNG IV (CÔNG SUẤT & AN TOÀN ĐIỆN)
   * ========================================================================= */
  window.CN6_LABS = window.CN6_LABS || {};
  window.CN6_LABS.ch04 = function () {
    var mount = document.getElementById('labCh04Mount');
    if (!mount || mount.dataset.labReady === '1') return;
    mount.dataset.labReady = '1';

    var MAX_SAFE_W = 2200;
    var PRICE_VND = 2500;

    var devices = [
      { id: 'led', name: 'Đèn bàn LED', icon: '💡', w: 8, on: true, hours: 3.0, maxH: 12, x: 46 },
      { id: 'fan', name: 'Quạt máy', icon: '🌀', w: 46, on: true, hours: 4.0, maxH: 12, x: 148 },
      { id: 'rice', name: 'Nồi cơm điện', icon: '🍚', w: 700, on: true, hours: 1.5, maxH: 6, x: 250 },
      { id: 'kettle', name: 'Ấm siêu tốc', icon: '🫖', w: 1500, on: false, hours: 0.5, maxH: 4, x: 352 },
      { id: 'stove', name: 'Bếp hồng ngoại', icon: '🔥', w: 2000, on: false, hours: 1.0, maxH: 4, x: 454 }
    ];

    var scenarios = [
      {
        id: 'sc1',
        short: '1. Tay ướt cắm phích',
        title: 'Tình huống 1 · Tay còn ướt nhẹp chuẩn bị cắm phích quạt (Hình 10.3)',
        sceneLabel: 'Bàn tay đang nhỏ giọt nước vươn tới ổ cắm 220 V!',
        steps: [
          {
            prompt: 'Bước 1/3: Em vừa rửa tay xong, tay còn đọng nước và muốn bật quạt điện. Hành động đầu tiên là gì?',
            opts: [
              'Cầm nhanh phần nhựa phích cắm rồi cắm thật mạnh cho khỏi giật',
              'Dừng lại ngay, lấy khăn khô lau thật sạch nước trên cả hai tay',
              'Lót một chiếc khăn ẩm lên tay rồi cắm điện'
            ],
            ans: 1,
            okMsg: 'Chính xác! Nước dẫn điện rất mạnh; phải lau khô tay tuyệt đối trước khi chạm vào thiết bị điện.',
            errMsg: 'Nguy hiểm! Nước chảy theo kẽ tay hoặc khăn ẩm tới chấu kim loại sẽ gây điện giật ngay lập tức.'
          },
          {
            prompt: 'Bước 2/3: Tay đã khô, em kiểm tra dây nguồn quạt trước khi cắm thì nên chú ý điều gì?',
            opts: [
              'Kiểm tra vỏ cách điện dây nguồn và ổ cắm có bị nứt vỡ, hở lõi đồng hay không',
              'Cầm vào sợi dây điện kéo mạnh để thử độ bền',
              'Đặt chân quạt sát chỗ vũng nước cho mát'
            ],
            ans: 0,
            okMsg: 'Chuẩn xác! Luôn kiểm tra cách điện dây dẫn và đặt thiết bị trên bề mặt khô ráo, ổn định.',
            errMsg: 'Không nên làm vậy! Dây bị hở hoặc gần nước rất dễ rò rỉ điện gây nguy hiểm.'
          },
          {
            prompt: 'Bước 3/3: Dùng quạt xong và chuẩn bị ra khỏi phòng, em cần làm gì?',
            opts: [
              'Cứ để quạt chạy suốt để lúc quay lại cho mát',
              'Giật mạnh sợi dây điện từ xa để rút phích cắm',
              'Tắt công tắc quạt, cầm chắc thân phích cắm rút ra nhẹ nhàng khỏi ổ điện'
            ],
            ans: 2,
            okMsg: 'Xuất sắc! Tắt công tắc và cầm thân phích cắm rút ra vừa bảo vệ dây điện vừa tiết kiệm điện năng.',
            errMsg: 'Để chạy khi không có người gây lãng phí điện, còn giật dây sẽ làm đứt lõi đồng bên trong.'
          }
        ]
      },
      {
        id: 'sc2',
        short: '2. Ổ cắm khét quá tải',
        title: 'Tình huống 2 · Ổ cắm kéo dài bốc mùi khét vì cắm chung nhiều máy (Hình 10.5)',
        sceneLabel: 'Ổ cắm kéo dài cắm liền Bếp hồng ngoại + Ấm siêu tốc đang bốc khói!',
        steps: [
          {
            prompt: 'Bước 1/3: Nghe tiếng lách tách và ngửi thấy mùi nhựa khét ở ổ cắm kéo dài. Việc đầu tiên phải làm là gì?',
            opts: [
              'Lấy ca nước hắt thẳng vào ổ cắm để dập khói',
              'Chạy tới ngắt ngay cầu dao / aptomat tổng (bằng tay khô) để cắt nguồn điện',
              'Dùng tay không rút phích bếp hồng ngoại đang bốc khói'
            ],
            ans: 1,
            okMsg: 'Rất bản lĩnh! Luôn ngắt cầu dao/aptomat trước để triệt tiêu nguồn điện 220 V.',
            errMsg: 'Cực kì nguy hiểm! Tuyệt đối không dội nước vào điện đang có nguồn và không chạm trực tiếp vào ổ đang cháy.'
          },
          {
            prompt: 'Bước 2/3: Sau khi đã ngắt cầu dao tổng an toàn, em cần làm gì tiếp theo?',
            opts: [
              'Báo ngay cho bố mẹ / người lớn và dùng bút thử điện kiểm tra chắc chắn đã mất điện',
              'Đóng cầu dao bật lại ngay để nấu nốt bữa cơm',
              'Tự lấy băng dính dán đè lên chỗ vỏ nhựa chảy rồi dùng tiếp'
            ],
            ans: 0,
            okMsg: 'Đúng quy trình! Gọi người lớn xử lí và dùng bút thử điện kiểm tra nguồn (Hình 10.4).',
            errMsg: 'Ổ cắm đã chảy nhựa bị hỏng cách điện; đóng điện lại sẽ gây chập cháy lớn ngay lập tức.'
          },
          {
            prompt: 'Bước 3/3: Để không bao giờ tái diễn sự cố quá tải này, quy tắc bố trí ổ cắm chuẩn là gì?',
            opts: [
              'Mua thêm ổ cắm chia 6 lỗ nối tiếp vào ổ cũ',
              'Tách riêng các máy công suất lớn (bếp hồng ngoại, ấm siêu tốc) ra từng ổ cắm tường độc lập',
              'Vừa đun ấm siêu tốc vừa nấu bếp hồng ngoại ở mức to nhất chung 1 ổ'
            ],
            ans: 1,
            okMsg: 'Hoàn hảo! Tách thiết bị công suất lớn giữ tổng tải dưới 2200 W, phòng tránh chập cháy tuyệt đối.',
            errMsg: 'Cắm nối tiếp nhiều ổ không tăng khả năng chịu tải mà còn làm dây dẫn nóng chảy nhanh hơn.'
          }
        ]
      },
      {
        id: 'sc3',
        short: '3. Nồi cơm gần vũng nước',
        title: 'Tình huống 3 · Nồi cơm đang nấu sát vũng nước & van hơi bốc khói (Hình 12.5)',
        sceneLabel: 'Nồi cơm đặt cạnh vũng nước tràn bàn, van hơi đang phun khói nóng!',
        steps: [
          {
            prompt: 'Bước 1/3: Thấy mặt bàn quanh chân nồi cơm bị đổ nước và dây điện chạm vũng nước, em xử lí bước 1 thế nào?',
            opts: [
              'Thò tay lau vũng nước ngay cạnh dây điện khi nồi vẫn đang cắm',
              'Giữ khoảng cách, ngắt aptomat nhánh bếp (tay khô) trước khi xử lí nước và dây điện',
              'Nhấc bổng nồi cơm đang cắm điện sang bàn khác'
            ],
            ans: 1,
            okMsg: 'Chuẩn an toàn! Ngắt nguồn điện từ aptomat trước giúp triệt tiêu hoàn toàn nguy cơ điện giật qua nước.',
            errMsg: 'Rất nguy hiểm! Nước tràn có thể đang nhiễm điện từ dây nguồn hoặc đáy nồi.'
          },
          {
            prompt: 'Bước 2/3: Trong lúc nồi cơm đang nấu sôi bốc hơi mạnh, có nên úp chiếc khăn lên van thoát hơi cho khỏi ướt tủ bếp không?',
            opts: [
              'Không! Tuyệt đối không che hoặc chạm tay vào van thoát hơi vì gây bỏng và tăng áp suất nguy hiểm',
              'Có, lấy khăn dày đậy kín van thoát hơi cho cơm chín nhanh',
              'Mở hẳn nắp nồi cơm liên tục để kiểm tra gạo'
            ],
            ans: 0,
            okMsg: 'Chính xác! Van thoát hơi điều chỉnh áp suất nồi; tuyệt đối không che kín hay đưa tay lại gần.',
            errMsg: 'Che van thoát hơi làm tăng áp suất nguy hiểm và dễ bỏng nặng; mở nắp khi đang nấu làm mất nhiệt hỏng cơm.'
          },
          {
            prompt: 'Bước 3/3: Trước lần nấu cơm tiếp theo, cách đặt nồi chuẩn SGK là gì?',
            opts: [
              'Đặt nồi ngay cạnh chậu rửa bát cho tiện vo gạo',
              'Lau khô mặt bàn và mặt ngoài nồi nấu, đặt nồi nơi khô ráo, thoáng mát, xa nguồn nước',
              'Treo khăn lau tay ướt ngay phía trên ổ cắm nồi cơm'
            ],
            ans: 1,
            okMsg: 'Tuyệt vời! Khô ráo – thoáng mát – lau khô đáy nồi ngoài là 3 quy tắc vàng khi dùng nồi cơm điện.',
            errMsg: 'Đặt gần bồn rửa hoặc treo khăn ướt trên ổ cắm đều gây nguy cơ rò rỉ điện giật.'
          }
        ]
      }
    ];

    var labState = {
      mode: 'power', // 'power' | 'safety'
      scIdx: 0,
      stepIdx: 0,
      solved: { sc1: false, sc2: false, sc3: false },
      feedback: null // { ok: bool, msg: string }
    };

    function fmtVnd(n) {
      return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    function buildPowerSvg(totalW, isOverload) {
      var loadPct = Math.min(1, totalW / 4000);
      var angleDeg = -180 + loadPct * 180;
      var rad = (angleDeg * Math.PI) / 180;
      var nx = 280 + Math.cos(rad) * 46;
      var ny = 104 + Math.sin(rad) * 46;
      var stripStroke = isOverload ? 'var(--active-beacon)' : 'var(--page-accent)';
      var stripFill = isOverload ? 'rgba(200, 62, 43, 0.14)' : 'var(--surface)';

      var devNodes = devices.map(function (d) {
        var cx = d.x + 42;
        var activeColor = isOverload && d.on ? 'var(--active-beacon)' : (d.on ? 'var(--page-accent)' : 'var(--border)');
        var cardFill = d.on ? (isOverload ? 'rgba(200, 62, 43, 0.12)' : 'var(--cn-ch4-soft)') : 'var(--surface)';
        var wireDash = d.on ? 'stroke-dasharray="6 4"' : '';

        var visual = '';
        if (d.id === 'led') {
          visual = d.on
            ? '<circle cx="' + cx + '" cy="252" r="14" fill="#FDE047" stroke="var(--page-accent)" stroke-width="2"/><text x="' + cx + '" y="257" text-anchor="middle" font-size="14">💡</text>'
            : '<circle cx="' + cx + '" cy="252" r="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><text x="' + cx + '" y="257" text-anchor="middle" font-size="14">💡</text>';
        } else if (d.id === 'fan') {
          visual = d.on
            ? '<circle cx="' + cx + '" cy="252" r="15" fill="var(--cn-ch1-soft)" stroke="var(--cn-ch1)" stroke-width="2"/><text x="' + cx + '" y="257" text-anchor="middle" font-size="14">🌀</text>'
            : '<circle cx="' + cx + '" cy="252" r="15" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><text x="' + cx + '" y="257" text-anchor="middle" font-size="14">🌀</text>';
        } else if (d.id === 'rice') {
          visual =
            '<rect x="' + (cx - 16) + '" y="240" width="32" height="24" rx="6" fill="' + (d.on ? 'var(--surface)' : 'var(--surface-soft)') + '" stroke="' + (d.on ? 'var(--active-beacon)' : 'var(--border)') + '" stroke-width="1.8"/>' +
            '<circle cx="' + cx + '" cy="255" r="4" fill="' + (d.on ? 'var(--active-beacon)' : 'var(--muted)') + '"/>' +
            (d.on ? '<text x="' + cx + '" y="236" text-anchor="middle" font-size="11" fill="var(--page-accent)">♨️</text>' : '');
        } else if (d.id === 'kettle') {
          visual =
            '<rect x="' + (cx - 14) + '" y="240" width="28" height="24" rx="5" fill="' + (d.on ? 'var(--cn-ch4-soft)' : 'var(--surface-soft)') + '" stroke="' + (d.on ? 'var(--page-accent)' : 'var(--border)') + '" stroke-width="1.8"/>' +
            '<text x="' + cx + '" y="257" text-anchor="middle" font-size="13">🫖</text>' +
            (d.on ? '<text x="' + cx + '" y="236" text-anchor="middle" font-size="11" fill="var(--active-beacon)">💨</text>' : '');
        } else {
          visual =
            '<rect x="' + (cx - 19) + '" y="241" width="38" height="22" rx="5" fill="' + (d.on ? '#7F1D1D' : 'var(--surface-soft)') + '" stroke="' + (d.on ? 'var(--active-beacon)' : 'var(--border)') + '" stroke-width="1.8"/>' +
            '<circle cx="' + cx + '" cy="252" r="7" fill="' + (d.on ? '#EF4444' : 'var(--border)') + '"/>' +
            (d.on ? '<text x="' + cx + '" y="236" text-anchor="middle" font-size="11" fill="var(--active-beacon)">🔥</text>' : '');
        }

        return (
          '<g data-svg-dev="' + d.id + '" style="cursor:pointer;">' +
            '<path d="M ' + cx + ' 176 L ' + cx + ' 216" stroke="' + activeColor + '" stroke-width="' + (d.on ? '3' : '2') + '" ' + wireDash + ' fill="none"/>' +
            '<circle cx="' + cx + '" cy="166" r="6" fill="' + (d.on ? activeColor : 'var(--surface-soft)') + '" stroke="var(--border)" stroke-width="1.5"/>' +
            '<rect x="' + d.x + '" y="216" width="84" height="108" rx="12" fill="' + cardFill + '" stroke="' + activeColor + '" stroke-width="' + (d.on ? '2.2' : '1.4') + '"/>' +
            visual +
            '<text x="' + cx + '" y="283" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">' + d.name.replace('Đèn bàn ', 'Đèn ') + '</text>' +
            '<text x="' + cx + '" y="299" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + (d.on ? activeColor : 'var(--muted)') + '">' + d.w + ' W</text>' +
            '<rect x="' + (cx - 24) + '" y="305" width="48" height="15" rx="7" fill="' + (d.on ? 'var(--ok)' : 'var(--surface-soft)') + '"/>' +
            '<text x="' + cx + '" y="316" text-anchor="middle" font-size="9.5" font-weight="800" fill="' + (d.on ? '#FFFFFF' : 'var(--muted)') + '">' + (d.on ? 'ĐANG BẬT' : 'ĐÃ TẮT') + '</text>' +
          '</g>'
        );
      }).join('');

      var overloadBanner = isOverload
        ? '<rect x="24" y="330" width="512" height="24" rx="8" fill="var(--active-beacon)"/><text x="280" y="346" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">🔥 QUÁ TẢI (' + totalW + ' W &gt; 2200 W) — NGUY CƠ CHẬP CHÁY Ổ CẮM (H10.5)!</text>'
        : '<rect x="82" y="330" width="396" height="24" rx="8" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.4"/><text x="280" y="346" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">✅ AN TOÀN ĐIỆN (' + totalW + ' W ≤ 2200 W) — Bấm thẳng vào từng thiết bị để bật/tắt!</text>';

      return (
        '<svg viewBox="0 0 560 362" width="100%" role="img" aria-label="Mô phỏng ổ cắm kéo dài 2200W và 5 thiết bị điện gia đình">' +
          '<rect x="6" y="6" width="548" height="350" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
          /* Đồng hồ đo tổng công suất tức thời */
          '<path d="M 224 104 A 56 56 0 0 1 336 104" fill="none" stroke="var(--border)" stroke-width="12" stroke-linecap="round"/>' +
          '<path d="M 224 104 A 56 56 0 0 1 286 48" fill="none" stroke="var(--ok)" stroke-width="12" stroke-linecap="round"/>' +
          '<path d="M 286 48 A 56 56 0 0 1 336 104" fill="none" stroke="var(--active-beacon)" stroke-width="12" stroke-linecap="round"/>' +
          '<line x1="280" y1="104" x2="' + nx.toFixed(1) + '" y2="' + ny.toFixed(1) + '" stroke="var(--ink)" stroke-width="3.2" stroke-linecap="round"/>' +
          '<circle cx="280" cy="104" r="6" fill="var(--ink)"/>' +
          '<text x="280" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">ĐỒNG HỒ TỔNG CÔNG SUẤT TỨC THỜI (NGUỒN 220 V)</text>' +
          '<text x="210" y="108" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--muted)">0 W</text>' +
          '<text x="280" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ok)">2200 W</text>' +
          '<text x="350" y="108" text-anchor="start" font-size="10.5" font-weight="700" fill="var(--active-beacon)">4000 W</text>' +
          '<text x="280" y="128" text-anchor="middle" font-size="16" font-weight="800" fill="' + (isOverload ? 'var(--active-beacon)' : 'var(--ink)') + '">' + totalW + ' W</text>' +
          /* Nguồn tường trái */
          '<rect x="20" y="54" width="110" height="54" rx="10" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.6"/>' +
          '<text x="75" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">⚡ Lưới 220 V</text>' +
          '<text x="75" y="95" text-anchor="middle" font-size="10.5" fill="var(--muted)">Giới hạn ổ: 2200 W</text>' +
          /* Hộp trạng thái phải */
          '<rect x="424" y="54" width="116" height="54" rx="10" fill="' + (isOverload ? 'rgba(200,62,43,0.14)' : 'var(--surface-soft)') + '" stroke="' + (isOverload ? 'var(--active-beacon)' : 'var(--ok)') + '" stroke-width="1.6"/>' +
          '<text x="482" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + (isOverload ? 'var(--active-beacon)' : 'var(--ok)') + '">' + (isOverload ? '🔥 QUÁ TẢI!' : '🛡️ AN TOÀN') + '</text>' +
          '<text x="482" y="95" text-anchor="middle" font-size="10.5" fill="var(--ink)">' + (isOverload ? 'Ngắt bớt máy!' : 'Đủ tải ổn định') + '</text>' +
          /* Thanh ổ cắm kéo dài */
          '<rect x="42" y="142" width="476" height="44" rx="12" fill="' + stripFill + '" stroke="' + stripStroke + '" stroke-width="2.2"/>' +
          '<text x="280" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + stripStroke + '">Ổ CẮM KÉO DÀI GIA ĐÌNH (MAX 2200 W)' + (isOverload ? ' — 🔥 CHẬP CHÁY!' : '') + '</text>' +
          devNodes +
          overloadBanner +
        '</svg>'
      );
    }

    function buildSafetySvg(sc, stepIdx, isSolved) {
      var dangerLevel = isSolved ? 0 : (3 - stepIdx);
      var statusColor = isSolved ? 'var(--ok)' : 'var(--active-beacon)';
      var sceneArt = '';

      if (sc.id === 'sc1') {
        sceneArt =
          '<rect x="330" y="92" width="84" height="84" rx="12" fill="var(--surface)" stroke="' + statusColor + '" stroke-width="2.2"/>' +
          '<circle cx="356" cy="134" r="8" fill="var(--ink)"/><circle cx="388" cy="134" r="8" fill="var(--ink)"/>' +
          '<text x="372" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">Ổ 220 V</text>' +
          '<rect x="96" y="106" width="142" height="62" rx="14" fill="var(--surface)" stroke="' + (dangerLevel > 2 ? 'var(--active-beacon)' : 'var(--ok)') + '" stroke-width="2"/>' +
          '<text x="167" y="135" text-anchor="middle" font-size="22">' + (dangerLevel > 2 ? '🖐️💧' : '🖐️✨') + '</text>' +
          '<text x="167" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="' + (dangerLevel > 2 ? 'var(--active-beacon)' : 'var(--ok)') + '">' + (dangerLevel > 2 ? 'Tay còn ướt nước!' : 'Tay đã lau khô ráo') + '</text>' +
          (dangerLevel > 0 ? '<text x="280" y="142" text-anchor="middle" font-size="24">⚡</text>' : '<text x="280" y="142" text-anchor="middle" font-size="24">✅</text>');
      } else if (sc.id === 'sc2') {
        sceneArt =
          '<rect x="76" y="116" width="220" height="58" rx="12" fill="var(--surface)" stroke="' + statusColor + '" stroke-width="2.2"/>' +
          '<text x="186" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="' + statusColor + '">' + (isSolved ? 'Ổ cắm đã tách tải riêng ≤ 2200 W' : 'Ổ cắm quá tải: Bếp + Ấm = 3500 W') + '</text>' +
          '<text x="186" y="162" text-anchor="middle" font-size="16">' + (dangerLevel >= 3 ? '🔥 💨 ⚡' : (dangerLevel >= 1 ? '🔌 🔍' : '🛡️ ✅')) + '</text>' +
          '<rect x="336" y="88" width="128" height="92" rx="12" fill="var(--surface)" stroke="' + (dangerLevel <= 2 ? 'var(--ok)' : 'var(--border)') + '" stroke-width="2"/>' +
          '<text x="400" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">Cầu dao / Aptomat</text>' +
          '<rect x="372" y="124" width="56" height="30" rx="8" fill="' + (dangerLevel <= 2 ? 'var(--ok)' : 'var(--active-beacon)') + '"/>' +
          '<text x="400" y="144" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">' + (dangerLevel <= 2 ? 'ĐÃ NGẮT' : 'ĐANG BẬT') + '</text>';
      } else {
        sceneArt =
          '<rect x="86" y="182" width="388" height="22" rx="10" fill="' + (dangerLevel > 0 ? 'rgba(56,189,248,0.28)' : 'var(--surface)') + '" stroke="' + (dangerLevel > 0 ? 'var(--cn-ch1)' : 'var(--ok)') + '" stroke-width="1.6"/>' +
          '<text x="280" y="197" text-anchor="middle" font-size="11" font-weight="800" fill="' + (dangerLevel > 0 ? 'var(--cn-ch1)' : 'var(--ok)') + '">' + (dangerLevel > 0 ? '💧 Vũng nước tràn mặt bàn quanh nồi cơm!' : '✨ Mặt bàn đã lau khô ráo, cách xa nước') + '</text>' +
          '<rect x="196" y="96" width="168" height="82" rx="14" fill="var(--surface)" stroke="' + statusColor + '" stroke-width="2.2"/>' +
          '<text x="280" y="126" text-anchor="middle" font-size="22">' + (dangerLevel >= 2 ? '🍚♨️⚠️' : '🍚🛡️') + '</text>' +
          '<text x="280" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">Nồi cơm điện đang nấu</text>' +
          '<text x="280" y="169" text-anchor="middle" font-size="10.5" fill="' + statusColor + '">' + (dangerLevel >= 2 ? 'Không che van hơi · Ngắt điện trước!' : 'Đã xử lí an toàn chuẩn SGK') + '</text>';
      }

      return (
        '<svg viewBox="0 0 560 280" width="100%" role="img" aria-label="Mô phỏng tình huống xử lí an toàn điện">' +
          '<rect x="6" y="6" width="548" height="268" rx="14" fill="var(--surface-soft)" stroke="' + statusColor + '" stroke-width="2"/>' +
          '<text x="280" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="' + statusColor + '">' + (isSolved ? '🛡️ TÌNH HUỐNG ĐÃ AN TOÀN TUYỆT ĐỐI!' : '⚠️ MỨC NGUY HIỂM: ' + dangerLevel + ' / 3 — HÃY XỬ LÍ TỪNG BƯỚC!') + '</text>' +
          '<text x="280" y="56" text-anchor="middle" font-size="11.5" fill="var(--ink)">' + sc.sceneLabel + '</text>' +
          sceneArt +
          '<rect x="44" y="224" width="472" height="34" rx="10" fill="var(--surface)" stroke="var(--border)"/>' +
          '<text x="280" y="245" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + statusColor + '">' +
            (isSolved ? '✅ Khải đã hoàn thành đủ 3 bước xử lí an toàn điện!' : 'Tiến trình xử lí: Bước ' + (stepIdx + 1) + ' / 3 — Chọn hành động chuẩn bên phải') +
          '</text>' +
        '</svg>'
      );
    }

    function renderLab() {
      var totalW = 0;
      var kwhDay = 0;
      devices.forEach(function (d) {
        if (d.on) {
          totalW += d.w;
          kwhDay += (d.w * d.hours) / 1000;
        }
      });
      var isOverload = totalW > MAX_SAFE_W;
      var kwhMonth = kwhDay * 30;
      var moneyMonth = kwhMonth * PRICE_VND;

      var ledDev = devices[0];
      var extraKwhMonth = ((60 - 8) * ledDev.hours * 30) / 1000;
      var extraVndMonth = extraKwhMonth * PRICE_VND;

      var segHtml =
        '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">' +
          '<div>' +
            '<div class="text-sm font-extrabold" style="color: var(--page-accent);">🧪 PHÒNG THÍ NGHIỆM TƯƠNG TÁC CHƯƠNG IV</div>' +
            '<h2 class="text-xl sm:text-2xl font-extrabold">Bảng tính Công suất Điện W &amp; Quy tắc An toàn Điện</h2>' +
          '</div>' +
          '<div class="khtn-seg-group" role="tablist" aria-label="Chọn chế độ Phòng thí nghiệm">' +
            '<button type="button" data-lab-mode="power" class="khtn-seg-btn' + (labState.mode === 'power' ? ' is-active' : '') + '">⚡ Tính Công suất &amp; Tiền điện</button>' +
            '<button type="button" data-lab-mode="safety" class="khtn-seg-btn' + (labState.mode === 'safety' ? ' is-active' : '') + '">🛡️ Xử lí An toàn Điện</button>' +
          '</div>' +
        '</div>';

      var bodyHtml = '';

      if (labState.mode === 'power') {
        var rowsHtml = devices.map(function (d) {
          return (
            '<div class="khtn-surface-soft p-3 space-y-2" style="border: 1px solid ' + (d.on ? 'var(--page-accent)' : 'var(--border)') + ';">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<button type="button" data-dev-toggle="' + d.id + '" class="' + (d.on ? 'khtn-cta' : 'khtn-cta-subtle') + ' min-h-[44px] flex-1 justify-between">' +
                  '<span>' + d.icon + ' ' + d.name + ' (' + d.w + ' W)</span>' +
                  '<span class="khtn-nums">' + (d.on ? 'BẬT' : 'TẮT') + '</span>' +
                '</button>' +
              '</div>' +
              '<div class="flex items-center gap-2.5">' +
                '<label for="hrs-' + d.id + '" class="text-sm font-bold khtn-muted shrink-0">Dùng:</label>' +
                '<input id="hrs-' + d.id + '" type="range" min="0.5" max="' + d.maxH + '" step="0.5" value="' + d.hours + '" data-dev-hours="' + d.id + '" class="flex-1 accent-orange-600" aria-label="Số giờ dùng mỗi ngày của ' + d.name + '" />' +
                '<span class="text-sm font-extrabold khtn-nums w-20 text-right">' + d.hours.toFixed(1) + ' h/ngày</span>' +
              '</div>' +
            '</div>'
          );
        }).join('');

        bodyHtml =
          '<div class="khtn-lab-split">' +
            '<div class="khtn-lab-stage">' +
              buildPowerSvg(totalW, isOverload) +
              '<div class="w-full grid sm:grid-cols-3 gap-2.5 pt-1">' +
                '<div class="khtn-surface p-3 text-center">' +
                  '<div class="text-sm font-bold khtn-muted">Công suất đang bật</div>' +
                  '<div class="text-xl font-extrabold khtn-nums" style="color: ' + (isOverload ? 'var(--active-beacon)' : 'var(--page-accent)') + ';">' + totalW + ' W</div>' +
                '</div>' +
                '<div class="khtn-surface p-3 text-center">' +
                  '<div class="text-sm font-bold khtn-muted">Điện năng (30 ngày)</div>' +
                  '<div class="text-xl font-extrabold khtn-nums">' + kwhDay.toFixed(2) + ' → ' + kwhMonth.toFixed(1) + ' kWh</div>' +
                '</div>' +
                '<div class="khtn-surface p-3 text-center">' +
                  '<div class="text-sm font-bold khtn-muted">Tiền điện ước tính/tháng</div>' +
                  '<div class="text-xl font-extrabold khtn-nums" style="color: var(--ok);">' + fmtVnd(moneyMonth) + ' đ</div>' +
                '</div>' +
              '</div>' +
              '<div class="khtn-lab-readout w-full">' +
                '<strong>💡 So sánh nhanh LED 8 W vs Sợi đốt 60 W:</strong> Nếu dùng <strong>' + ledDev.hours.toFixed(1) + ' giờ/ngày</strong>, thay đèn bàn LED 8 W bằng bóng sợi đốt 60 W sẽ tốn thêm <strong class="khtn-nums">' + extraKwhMonth.toFixed(1) + ' kWh/tháng (~' + fmtVnd(extraVndMonth) + ' đ/tháng)</strong> — LED tiết kiệm gấp <strong>7,5 lần</strong>! (Đơn giá tạm tính 2.500 đ/kWh).' +
              '</div>' +
            '</div>' +
            '<div class="khtn-lab-controls">' +
              '<div class="flex flex-wrap gap-2">' +
                '<button type="button" data-lab-preset="normal" class="toan-preset-btn">✅ Bình thường (754 W)</button>' +
                '<button type="button" data-lab-preset="overload" class="toan-preset-btn">🔥 Thử Quá tải (3500 W)</button>' +
                '<button type="button" data-lab-preset="off" class="toan-preset-btn">🌙 Tắt hết (0 W)</button>' +
              '</div>' +
              '<div class="space-y-2.5">' + rowsHtml + '</div>' +
            '</div>' +
          '</div>';
      } else {
        var sc = scenarios[labState.scIdx];
        var isSolved = !!labState.solved[sc.id];
        var solvedTotal = Object.keys(labState.solved).filter(function (k) { return labState.solved[k]; }).length;
        var curStep = sc.steps[labState.stepIdx];

        var scTabs = scenarios.map(function (item, idx) {
          var active = idx === labState.scIdx;
          var done = !!labState.solved[item.id];
          return '<button type="button" data-sc-select="' + idx + '" class="toan-preset-btn' + (active ? ' is-active' : '') + '">' + item.short + (done ? ' ✓' : '') + '</button>';
        }).join('');

        var stepBox = isSolved
          ? '<div class="khtn-lab-readout" style="border-left-color: var(--ok);"><strong>🎉 Đã dập tắt hoàn toàn nguy hiểm!</strong> Khải đã xử lí chuẩn cả 3 bước trong tình huống này. Hãy chuyển sang tình huống tiếp theo nhé!</div>' +
            '<div class="flex flex-wrap gap-2">' +
              '<button type="button" id="scReplayBtn" class="khtn-cta-subtle min-h-[44px]">↺ Luyện lại tình huống này</button>' +
              (labState.scIdx < scenarios.length - 1 ? '<button type="button" id="scNextBtn" class="khtn-cta min-h-[44px]">Sang tình huống tiếp →</button>' : '') +
            '</div>'
          : '<div class="khtn-surface-soft p-4 space-y-3">' +
              '<div class="text-base font-extrabold leading-snug">' + curStep.prompt + '</div>' +
              '<div class="space-y-2">' +
                curStep.opts.map(function (opt, oi) {
                  return '<button type="button" data-sc-opt="' + oi + '" class="ch-qc-opt"><span class="font-extrabold">' + (oi + 1) + '.</span><span>' + opt + '</span></button>';
                }).join('') +
              '</div>' +
              (labState.feedback
                ? '<div class="khtn-lab-readout" style="border-left-color: ' + (labState.feedback.ok ? 'var(--ok)' : 'var(--active-beacon)') + ';">' + (labState.feedback.ok ? '✅ ' : '❌ ') + labState.feedback.msg + '</div>'
                : '') +
            '</div>';

        bodyHtml =
          '<div class="khtn-lab-split">' +
            '<div class="khtn-lab-stage">' +
              buildSafetySvg(sc, labState.stepIdx, isSolved) +
              '<div class="khtn-lab-readout w-full">' +
                '<strong>🏅 Tiến độ An toàn Điện:</strong> Đã vượt qua <strong class="khtn-nums">' + solvedTotal + ' / ' + scenarios.length + '</strong> tình huống gia đình. Quy tắc vàng luôn nhớ: <strong>1. Ngắt cầu dao → 2. Không chạm tay ướt → 3. Kiểm tra bằng bút thử điện &amp; gọi người lớn</strong>.' +
              '</div>' +
            '</div>' +
            '<div class="khtn-lab-controls">' +
              '<div class="flex flex-wrap gap-2">' + scTabs + '</div>' +
              '<h3 class="text-lg font-extrabold leading-snug">' + sc.title + '</h3>' +
              stepBox +
            '</div>' +
          '</div>';
      }

      mount.innerHTML = '<div class="khtn-surface p-4 sm:p-6">' + segHtml + bodyHtml + '</div>';

      /* Gắn sự kiện */
      mount.querySelectorAll('[data-lab-mode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          labState.mode = btn.getAttribute('data-lab-mode');
          labState.feedback = null;
          renderLab();
        });
      });

      mount.querySelectorAll('[data-dev-toggle], [data-svg-dev]').forEach(function (el) {
        el.addEventListener('click', function () {
          var id = el.getAttribute('data-dev-toggle') || el.getAttribute('data-svg-dev');
          devices.forEach(function (d) { if (d.id === id) d.on = !d.on; });
          renderLab();
        });
      });

      mount.querySelectorAll('[data-dev-hours]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var id = inp.getAttribute('data-dev-hours');
          var val = parseFloat(inp.value);
          devices.forEach(function (d) { if (d.id === id) d.hours = val; });
          renderLab();
        });
      });

      mount.querySelectorAll('[data-lab-preset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var p = btn.getAttribute('data-lab-preset');
          devices.forEach(function (d) {
            if (p === 'normal') d.on = (d.id === 'led' || d.id === 'fan' || d.id === 'rice');
            else if (p === 'overload') d.on = (d.id === 'kettle' || d.id === 'stove');
            else d.on = false;
          });
          renderLab();
        });
      });

      mount.querySelectorAll('[data-sc-select]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          labState.scIdx = parseInt(btn.getAttribute('data-sc-select'), 10);
          labState.stepIdx = 0;
          labState.feedback = null;
          renderLab();
        });
      });

      mount.querySelectorAll('[data-sc-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var sc = scenarios[labState.scIdx];
          var cur = sc.steps[labState.stepIdx];
          var chosen = parseInt(btn.getAttribute('data-sc-opt'), 10);
          if (chosen === cur.ans) {
            if (labState.stepIdx + 1 >= sc.steps.length) {
              labState.solved[sc.id] = true;
              labState.feedback = null;
              var allDone = scenarios.every(function (s) { return !!labState.solved[s.id]; });
              if (allDone && window.SubjectProgress && window.SubjectProgress.markTaskDone) {
                window.SubjectProgress.markTaskDone('lab-ch04-safety', true);
              }
            } else {
              labState.stepIdx += 1;
              labState.feedback = { ok: true, msg: cur.okMsg };
            }
          } else {
            labState.feedback = { ok: false, msg: cur.errMsg };
          }
          renderLab();
        });
      });

      var replayBtn = document.getElementById('scReplayBtn');
      if (replayBtn) {
        replayBtn.addEventListener('click', function () {
          var sc = scenarios[labState.scIdx];
          labState.solved[sc.id] = false;
          labState.stepIdx = 0;
          labState.feedback = null;
          renderLab();
        });
      }

      var nextBtn = document.getElementById('scNextBtn');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          labState.scIdx = Math.min(scenarios.length - 1, labState.scIdx + 1);
          labState.stepIdx = 0;
          labState.feedback = null;
          renderLab();
        });
      }
    }

    renderLab();
  };
})();
