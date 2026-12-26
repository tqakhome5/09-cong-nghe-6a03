/**
 * assets/data/ch03-data.js — Dữ liệu & Phòng Lab SVG Chương III: Trang phục và thời trang
 * Công nghệ 6 – Kết nối tri thức với cuộc sống · Chuẩn ChapterEngine v4.3 & 9 Luật Thép
 */
(function () {
  'use strict';

  /* =========================================================================
   * 1. DỮ LIỆU CHƯƠNG III (Bài 7 · Bài 8 · Bài 9 · Bảng Che ô · Bẫy · Tự luận · Quiz)
   * ========================================================================= */
  window.CN6_CHAPTER_LESSONS = window.CN6_CHAPTER_LESSONS || {};
  window.CN6_CHAPTER_LESSONS.ch03 = {
    id: 'ch03',
    code: 'Chương III',
    title: 'Trang phục và thời trang',
    principleTitle: 'Nguyên lý gốc Chương III — Chọn vải đúng thời tiết, phối dáng–màu hài hoà và giữ bền theo kí hiệu nhãn áo',
    principle: 'Mặc đẹp và bền không cần cầu kì: chọn chất liệu hợp thời tiết, phối kiểu dáng–hoạ tiết–màu sắc tôn vóc dáng theo hoàn cảnh và bảo quản đúng 4 bước theo kí hiệu trên nhãn quần áo.',
    ttsSummary: 'Chương ba: Trang phục và thời trang. Nguyên lý gốc: Chọn vải đúng thời tiết, phối dáng màu hài hoà theo hoàn cảnh và giữ bền quần áo đúng bốn bước bảo quản theo kí hiệu trên nhãn. Chương gồm ba bài: Bài bảy phân loại bốn tiêu chí trang phục và ba nhóm vải chính; Bài tám chọn đồ tôn vóc dáng, phối hoạ tiết cùng vòng mười hai màu và bảo quản với mười lăm kí hiệu giặt là; Bài chín nhận biết thời trang và bốn phong cách cổ điển, thể thao, dân gian, lãng mạn.',
    bridge: {
      prev: { label: 'Chương II · Thực phẩm', href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html' },
      next: { label: 'Chương IV · Đồ dùng điện', href: 'chuong-04-do-dung-dien-trong-gia-dinh.html' },
      why: 'Ăn uống khoẻ mạnh xong, mình học chọn mặc đẹp–phù hợp và bảo quản bền lâu trước khi tìm hiểu bàn là, máy giặt ở Chương IV.'
    },
    lessons: [
      /* ---------------------------------------------------------------------
       * BÀI 7: TRANG PHỤC TRONG ĐỜI SỐNG (tr. 40–43)
       * --------------------------------------------------------------------- */
      {
        num: 'Bài 7',
        name: 'Trang phục trong đời sống',
        pages: 'tr. 40–43',
        core: 'Trang phục gồm quần áo (quan trọng nhất) và vật dụng đi kèm giúp bảo vệ cơ thể, tôn vẻ đẹp; chia theo 4 tiêu chí và may từ 3 nhóm vải chính.',
        example: 'Áo mùa hè ghi 80% Cotton / 20% Polyester thuộc vải sợi pha: vừa thoáng mát, thấm mồ hôi lại bền và ít nhàu.',
        hook: 'Mỗi bộ trang phục đều có <strong>hai sứ mệnh song song</strong>: bảo vệ cơ thể khỏi nắng, gió, bụi và tôn lên nét đẹp, nghề nghiệp, sở thích của người mặc — trong đó chọn đúng <strong>nhóm vải</strong> quyết định cảm giác thoải mái cả ngày.',
        whenUsed: 'Gặp đề phân loại trang phục theo 4 tiêu chí, phân biệt 3 nhóm vải chính hoặc đọc thành phần trên nhãn quần áo để chọn đồ theo mùa.',
        tts: 'Bài bảy: Trang phục trong đời sống. Trang phục gồm quần áo và vật dụng đi kèm như giày, mũ, tất, thắt lưng, giúp bảo vệ cơ thể và tôn vẻ đẹp. Trang phục phân loại theo bốn tiêu chí: giới tính, lứa tuổi, thời tiết, công dụng; có bốn đặc điểm là chất liệu, kiểu dáng, màu sắc, đường nét hoạ tiết. Theo nguồn gốc sợi dệt có ba nhóm vải: vải sợi thiên nhiên, vải sợi hoá học gồm nhân tạo và tổng hợp, cùng vải sợi pha.',
        visualSvg:
          '<svg viewBox="0 0 360 210" class="w-full h-auto" role="img" aria-label="4 tiêu chí phân loại trang phục và 3 nhóm vải chính">' +
            '<rect x="6" y="6" width="348" height="198" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>' +
            '<text x="180" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cn-ch3)">4 TIÊU CHÍ PHÂN LOẠI &amp; 3 NHÓM VẢI CHÍNH</text>' +
            '<rect x="18" y="34" width="76" height="32" rx="8" fill="var(--cn-ch3-soft)" stroke="var(--cn-ch3)" stroke-width="1.2"/>' +
            '<text x="56" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Giới tính</text>' +
            '<rect x="102" y="34" width="76" height="32" rx="8" fill="var(--cn-ch3-soft)" stroke="var(--cn-ch3)" stroke-width="1.2"/>' +
            '<text x="140" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Lứa tuổi</text>' +
            '<rect x="186" y="34" width="76" height="32" rx="8" fill="var(--cn-ch3-soft)" stroke="var(--cn-ch3)" stroke-width="1.2"/>' +
            '<text x="224" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Thời tiết</text>' +
            '<rect x="270" y="34" width="72" height="32" rx="8" fill="var(--cn-ch3-soft)" stroke="var(--cn-ch3)" stroke-width="1.2"/>' +
            '<text x="306" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Công dụng</text>' +
            '<line x1="18" y1="78" x2="342" y2="78" stroke="var(--border)" stroke-dasharray="4 3"/>' +
            '<rect x="18" y="88" width="102" height="106" rx="10" fill="var(--cn-ch2-soft)" stroke="var(--cn-ch2)" stroke-width="1.3"/>' +
            '<text x="69" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="var(--cn-ch2)">1. Thiên nhiên</text>' +
            '<text x="69" y="124" text-anchor="middle" font-size="10" fill="var(--ink)">Bông, tơ tằm,</text>' +
            '<text x="69" y="138" text-anchor="middle" font-size="10" fill="var(--ink)">sợi len</text>' +
            '<text x="69" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--cn-ch2)">Thoáng, hút ẩm</text>' +
            '<text x="69" y="174" text-anchor="middle" font-size="10" fill="var(--muted)">Dễ nhàu · Len ấm</text>' +
            '<rect x="129" y="88" width="102" height="106" rx="10" fill="var(--cn-ch4-soft)" stroke="var(--cn-ch4)" stroke-width="1.3"/>' +
            '<text x="180" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="var(--cn-ch4)">2. Hoá học</text>' +
            '<text x="180" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Nhân tạo (gỗ/tre):</text>' +
            '<text x="180" y="138" text-anchor="middle" font-size="10" fill="var(--muted)">Thoáng, ít nhàu</text>' +
            '<text x="180" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Tổng hợp (dầu mỏ):</text>' +
            '<text x="180" y="174" text-anchor="middle" font-size="10" fill="var(--muted)">Bền, bí, khó nhàu</text>' +
            '<rect x="240" y="88" width="102" height="106" rx="10" fill="var(--cn-ch1-soft)" stroke="var(--cn-ch1)" stroke-width="1.3"/>' +
            '<text x="291" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="var(--cn-ch1)">3. Sợi pha</text>' +
            '<text x="291" y="124" text-anchor="middle" font-size="10" fill="var(--ink)">Kết hợp ≥ 2 sợi</text>' +
            '<text x="291" y="138" text-anchor="middle" font-size="10" fill="var(--ink)">VD: Bông + Poly</text>' +
            '<text x="291" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--cn-ch1)">Gộp ưu điểm:</text>' +
            '<text x="291" y="174" text-anchor="middle" font-size="10" fill="var(--muted)">Bền, thoáng, ít nhàu</text>' +
          '</svg>',
        points: [
          {
            label: 'Khái niệm & Vai trò của trang phục',
            body: 'Trang phục gồm <strong>quần áo</strong> (quan trọng nhất) và các vật dụng đi kèm như giày, thắt lưng, tất, khăn quàng, mũ,... Vai trò: <strong>bảo vệ cơ thể</strong> khỏi nắng, mưa, lạnh, bụi; <strong>tôn lên vẻ đẹp</strong> người mặc; đồng thời thể hiện <strong>sở thích, nghề nghiệp</strong> (bảo vệ, bác sĩ, cứu hoả, học sinh,...).'
          },
          {
            label: '4 tiêu chí phân loại & 4 đặc điểm',
            body: '<strong>4 tiêu chí phân loại:</strong> Giới tính (nam, nữ); Lứa tuổi (trẻ em, thanh niên, trung niên, người cao tuổi); Thời tiết (mùa nóng, mùa lạnh); Công dụng (thường ngày, lễ hội, thể thao, đồng phục, bảo hộ lao động, biểu diễn, mặc lót,...).<br><strong>4 đặc điểm:</strong> <em>Chất liệu</em> (độ bền, dày/mỏng, nhàu, thấm hút), <em>Kiểu dáng</em>, <em>Màu sắc</em>, <em>Đường nét – hoạ tiết</em> (đường kẻ, cong, nơ, ren).'
          },
          {
            label: '3 nhóm vải chính & Nhãn quần áo',
            body: '• <strong>Vải sợi thiên nhiên:</strong> bông (cotton), tơ tằm (hút ẩm cao, thoáng mát, dễ nhàu); len (giữ nhiệt tốt).<br>• <strong>Vải sợi hoá học:</strong> <em>Nhân tạo</em> từ gỗ, tre, nứa (viscose, acetate — hút ẩm cao, thoáng mát, ít nhàu) và <em>Tổng hợp</em> từ than đá, dầu mỏ (nylon, polyester — bền, nhanh khô, không nhàu nhưng hút ẩm thấp, bí).<br>• <strong>Vải sợi pha:</strong> phối từ 2 loại sợi trở lên, mang ưu điểm các sợi thành phần (VD: bông + polyester).<br>• <strong>Nhãn quần áo:</strong> ghi thương hiệu, kích cỡ, chất liệu, cách bảo quản.'
          },
          {
            label: 'Làng nghề dệt lụa Việt Nam',
            body: 'Nghề dệt lụa lâu đời của nước ta nổi tiếng với các làng nghề: <strong>Vạn Phúc</strong> (Hà Nội), <strong>Bảo Lộc</strong> (Lâm Đồng), <strong>Mã Châu</strong> (Đà Nẵng), <strong>Tân Châu</strong> (An Giang), <strong>Nha Xá</strong> (Ninh Bình) — vừa sản xuất lụa tơ tằm quý vừa là điểm du lịch văn hoá đặc sắc.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Đọc nhãn quần áo & chọn vải mùa hè (Hình 7.6 SGK tr. 43)',
            problem: 'Quan sát 3 nhãn quần áo: (a) 100% POLYESTER · (b) 80% COTTON, 20% POLYESTER · (c) 100% COTTON. Xác định nhóm vải từng nhãn và chọn áo mặc mùa hè.',
            hint: 'Xét nguồn gốc từng sợi và so sánh 3 yếu tố mùa hè: thoáng mát – thấm mồ hôi – ít nhàu.',
            steps: [
              '<strong>Bước 1 — Phân loại nhóm vải:</strong> Nhãn (a) 100% Polyester là <strong>vải sợi tổng hợp</strong> (thuộc vải sợi hoá học); Nhãn (b) 80% Cotton + 20% Polyester là <strong>vải sợi pha</strong>; Nhãn (c) 100% Cotton là <strong>vải sợi thiên nhiên</strong>.',
              '<strong>Bước 2 — Đánh giá độ hợp mùa hè:</strong> Nhãn (a) bền, không nhàu nhưng hút ẩm thấp, mặc mùa hè rất bí nóng. Nhãn (c) hút ẩm rất tốt, thoáng mát nhưng dễ bị nhàu sau khi giặt.',
              '<strong>Bước 3 — Chốt lựa chọn tối ưu:</strong> Nên chọn <strong>nhãn (b) 80% Cotton, 20% Polyester</strong> (hoặc nhãn c nếu mặc ở nhà cần mát tối đa) vì tỉ lệ bông cao giúp thấm mồ hôi thoáng mát, thêm 20% polyester giúp áo đứng dáng, bền và ít nhàu.'
            ]
          },
          {
            type: 'Dạng 2 · Phân loại trang phục theo 4 tiêu chí (Hình 7.4 SGK tr. 42)',
            problem: 'Phân nhóm các trang phục: bộ bóng đá, bộ bảo hộ lính cứu hoả, áo khoác phao, đồ sơ sinh liền thân, áo dài đỏ và đồng phục học sinh.',
            hint: 'Một bộ trang phục có thể xếp vào nhiều tiêu chí khác nhau (VD: áo khoác phao theo thời tiết mùa lạnh).',
            steps: [
              '<strong>Theo công dụng:</strong> Bộ bóng đá (thể thao), đồ cứu hoả (bảo hộ lao động), áo dài đỏ (lễ hội / truyền thống), sơ mi khăn quàng (đồng phục học sinh).',
              '<strong>Theo thời tiết:</strong> Áo khoác phao dày thuộc <strong>trang phục mùa lạnh</strong>; bộ bóng đá cộc tay thuộc <strong>trang phục mùa nóng</strong>.',
              '<strong>Theo lứa tuổi & giới tính:</strong> Đồ liền thân kín chân là <strong>trang phục trẻ em</strong>; áo dài đỏ truyền thống là <strong>trang phục nữ</strong>.'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Bẫy 1: Nhầm vải sợi nhân tạo với vải sợi tổng hợp',
            wrong: 'Nghĩ rằng hễ là "vải sợi hoá học" thì đều làm từ dầu mỏ và mặc nóng bí.',
            right: 'Vải sợi hoá học có 2 nhánh trái ngược: <strong>Nhân tạo</strong> (từ gỗ, tre, nứa → viscose, acetate) mặc thoáng mát, hút ẩm cao; chỉ có <strong>Tổng hợp</strong> (từ than đá, dầu mỏ → nylon, polyester) mới hút ẩm thấp, bí nóng.'
          },
          {
            title: 'Bẫy 2: Quên vật dụng đi kèm cũng thuộc trang phục',
            wrong: 'Trả lời "trang phục chỉ gồm quần và áo", bỏ sót giày, mũ, khăn quàng, thắt lưng.',
            right: 'Trang phục bao gồm <strong>quần áo (quan trọng nhất)</strong> CÙNG các vật dụng đi kèm như giày, tất, mũ, thắt lưng, khăn quàng,...'
          }
        ],
        quickCheck: [
          {
            q: 'Loại vải nào có nguồn gốc từ gỗ, tre, nứa (như sợi viscose) và có ưu điểm thoáng mát, ít nhàu?',
            opts: ['Vải sợi thiên nhiên', 'Vải sợi nhân tạo', 'Vải sợi tổng hợp', 'Vải sợi pha'],
            ans: 1,
            exp: 'Vải sợi nhân tạo (viscose, acetate) làm từ gỗ, tre, nứa; thuộc vải sợi hoá học nhưng hút ẩm cao, mặc thoáng mát và ít nhàu.'
          },
          {
            q: 'Áo đồng phục ghi thành phần 65% Cotton và 35% Polyester thuộc nhóm vải nào?',
            opts: ['Vải sợi thiên nhiên', 'Vải sợi nhân tạo', 'Vải sợi tổng hợp', 'Vải sợi pha'],
            ans: 3,
            exp: 'Kết hợp từ 2 loại sợi trở lên (bông + polyester) là vải sợi pha, hội tụ ưu điểm thoáng mát của bông và bền, ít nhàu của polyester.'
          },
          {
            q: 'Bộ đồ lính cứu hoả dày có dải phản quang được phân loại theo tiêu chí công dụng là loại nào?',
            opts: ['Trang phục thể thao', 'Trang phục lễ hội', 'Trang phục bảo hộ lao động', 'Trang phục thường ngày'],
            ans: 2,
            exp: 'Đồ cứu hoả giúp bảo vệ người lính khỏi nhiệt độ cao và tăng nhận diện trong khói tối, thuộc nhóm trang phục bảo hộ lao động.'
          }
        ]
      },

      /* ---------------------------------------------------------------------
       * BÀI 8: SỬ DỤNG VÀ BẢO QUẢN TRANG PHỤC (tr. 44–50)
       * --------------------------------------------------------------------- */
      {
        num: 'Bài 8',
        name: 'Sử dụng và bảo quản trang phục',
        pages: 'tr. 44–50',
        core: 'Chọn đồ tôn vóc dáng theo Bảng 8.1, phối hoạ tiết cùng vòng 12 màu và bảo quản bền đẹp qua 4 bước tuân thủ 15 kí hiệu nhãn áo.',
        example: 'Áo cam phối quần xanh dương (đối nhau trên vòng màu); áo len có kí hiệu P trong vòng tròn cần mang giặt khô.',
        hook: 'Đường kẻ, màu sắc tạo ra <strong>ảo giác thị giác thật sự</strong> cho vóc dáng, còn <strong>4 bước bảo quản</strong> (Làm sạch → Làm khô → Làm phẳng → Cất giữ) theo 15 kí hiệu nhãn áo giúp bộ đồ yêu thích bền đẹp nhiều năm.',
        whenUsed: 'Gặp bài tư vấn chọn đồ theo vóc dáng, phối màu vòng 12 màu, sắp xếp 8 bước giặt tay, 5 bước là hoặc giải mã 15 kí hiệu Bảng 8.2.',
        tts: 'Bài tám: Sử dụng và bảo quản trang phục. Để tạo cảm giác gầy và cao hơn nên chọn vải mềm mỏng, dáng vừa vặn, màu tối, kẻ dọc, hoa nhỏ; ngược lại để đầy đặn hơn chọn vải cứng dày, kiểu thụng, tay bồng, màu sáng, kẻ ngang, hoa to. Phối hoạ tiết: vải hoa hợp với vải trơn trùng một màu chính. Phối màu theo vòng mười hai màu gồm cùng sắc độ, đối nhau hoặc cạnh nhau; trắng và đen phối được mọi màu. Bảo quản gồm bốn bước: làm sạch, làm khô, làm phẳng và cất giữ theo mười lăm kí hiệu giặt là.',
        visualSvg:
          '<svg viewBox="0 0 360 210" class="w-full h-auto" role="img" aria-label="Vòng màu cơ bản rút gọn và 4 bước bảo quản trang phục">' +
            '<rect x="6" y="6" width="348" height="198" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>' +
            '<text x="180" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cn-ch3)">VÒNG MÀU CƠ BẢN &amp; 4 BƯỚC BẢO QUẢN</text>' +
            '<circle cx="92" cy="112" r="56" fill="none" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="3 3"/>' +
            '<circle cx="92" cy="58" r="13" fill="#FACC15"/><text x="92" y="62" text-anchor="middle" font-size="9" font-weight="800" fill="#1E293B">Vàng</text>' +
            '<circle cx="139" cy="85" r="13" fill="#22C55E"/><text x="139" y="89" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF">Lục</text>' +
            '<circle cx="139" cy="139" r="13" fill="#2563EB"/><text x="139" y="143" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF">Xanh</text>' +
            '<circle cx="92" cy="166" r="13" fill="#7C3AED"/><text x="92" y="170" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF">Tím</text>' +
            '<circle cx="45" cy="139" r="13" fill="#DC2626"/><text x="45" y="143" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF">Đỏ</text>' +
            '<circle cx="45" cy="85" r="13" fill="#EA580C"/><text x="45" y="89" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF">Cam</text>' +
            '<line x1="92" y1="73" x2="92" y2="151" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2 2"/>' +
            '<line x1="58" y1="93" x2="126" y2="131" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2 2"/>' +
            '<circle cx="92" cy="112" r="16" fill="var(--surface-soft)" stroke="var(--border)"/>' +
            '<text x="92" y="115" text-anchor="middle" font-size="8.5" font-weight="800" fill="var(--ink)">12 màu</text>' +
            '<text x="92" y="194" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Trắng &amp; Đen hợp mọi màu</text>' +
            '<rect x="190" y="40" width="150" height="32" rx="8" fill="var(--cn-ch1-soft)" stroke="var(--cn-ch1)" stroke-width="1.2"/>' +
            '<text x="265" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">1. Làm sạch (Ướt / Khô)</text>' +
            '<rect x="190" y="80" width="150" height="32" rx="8" fill="var(--cn-ch2-soft)" stroke="var(--cn-ch2)" stroke-width="1.2"/>' +
            '<text x="265" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">2. Làm khô (Phơi / Sấy)</text>' +
            '<rect x="190" y="120" width="150" height="32" rx="8" fill="var(--cn-ch4-soft)" stroke="var(--cn-ch4)" stroke-width="1.2"/>' +
            '<text x="265" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">3. Làm phẳng (Là 5 bước)</text>' +
            '<rect x="190" y="160" width="150" height="32" rx="8" fill="var(--cn-ch3-soft)" stroke="var(--cn-ch3)" stroke-width="1.2"/>' +
            '<text x="265" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">4. Cất giữ (Treo / Gấp)</text>' +
          '</svg>',
        points: [
          {
            label: 'Lựa chọn theo vóc dáng (Bảng 8.1) & điều kiện',
            body: '• <strong>Tạo cảm giác gầy đi, cao lên:</strong> vải mềm mỏng, mịn; dáng vừa sát, đường nét dọc, thân rủ; màu tối sẫm; kẻ dọc, hoa nhỏ.<br>• <strong>Tạo cảm giác béo ra, thấp xuống:</strong> vải cứng dày/mềm vừa; kiểu thụng, đường ngang, tay bồng, bèo; màu sáng; kẻ ngang, ca rô, hoa to.<br>• Ngoài ra còn dựa vào lứa tuổi, mục đích, sở thích và tài chính gia đình (chọn đồ dễ phối để tiết kiệm).'
          },
          {
            label: 'Sử dụng theo 4 hoàn cảnh & Phối hoạ tiết – Màu sắc',
            body: '• <strong>4 hoàn cảnh:</strong> <em>Đi học</em> (gọn, hài hoà, vải sợi pha); <em>Lao động</em> (rộng, màu sẫm, vải bông); <em>Lễ hội</em> (trang trọng/truyền thống); <em>Ở nhà</em> (thoải mái, vải thiên nhiên).<br>• <strong>Hoạ tiết:</strong> vải hoa phối vải trơn trùng 1 màu chính của vải hoa; tránh mặc 2 hoạ tiết khác nhau.<br>• <strong>Vòng 12 màu:</strong> 1 màu / cùng <em>sắc độ</em> (độ đậm nhạt, sáng tối), màu đối nhau (Cam↔Xanh, Vàng↔Tím, Đỏ↔Lục) hoặc màu cạnh nhau (Tím–Tím đỏ–Đỏ). <strong>Trắng và Đen</strong> phối được với mọi màu.'
          },
          {
            label: 'Làm sạch (Giặt ướt / Giặt khô) & Làm khô',
            body: '• <strong>Giặt ướt</strong> (nước + bột/nước giặt): dùng cho đồ hằng ngày. <strong>8 bước giặt tay:</strong> Lấy đồ trong túi → Đọc nhãn → Phân loại trắng/màu → Pha bột giặt → Ngâm 15–20 phút → Vò kĩ chỗ bẩn → Xả nhiều lần → Vắt bớt nước.<br>• <strong>Giặt khô</strong> (hoá chất, không nước): dùng cho len, tơ tằm, da, lông vũ.<br>• <strong>Phơi</strong> (thoáng gió, nắng — tiết kiệm nhưng phụ thuộc thời tiết; đồ màu/vải chịu nhiệt kém tránh nắng gắt) và <strong>Sấy</strong> (nhanh nhưng tốn điện).'
          },
          {
            label: 'Làm phẳng (5 bước là), 15 Kí hiệu & Cất giữ (Gấp sơ mi)',
            body: '• <strong>5 bước là:</strong> Chuẩn bị cầu là, bàn là, bình phun → Chỉnh nhiệt hợp vải → Phun ẩm vải → Là theo chiều dọc vải (không để lâu 1 chỗ) → Rút phích, dựng đứng bàn là chờ nguội.<br>• <strong>15 kí hiệu (Bảng 8.2):</strong> nắm chắc nhóm Giặt, Giặt khô, Phơi, Sấy, Tẩy, Là (1 chấm ≤ 110°C, 2 chấm ≤ 150°C, 3 chấm ≤ 200°C).<br>• <strong>Cất giữ:</strong> nơi khô ráo, sạch sẽ; đồ hay mặc treo mắc hoặc gấp gọn theo loại (áo sơ mi gấp 6 bước: cài cúc úp xuống → gấp 1/3 thân phải + tay xuôi dọc → gấp tương tự bên trái → gấp gấu lên → lật ngửa); đồ chưa dùng gói túi chống ẩm mốc.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Giải mã nhãn bảo quản (a) và (b) SGK tr. 49',
            problem: 'Đọc đầy đủ ý nghĩa bảo quản trên nhãn (a) [Chậu X · Tam giác X · Vuông-tròn X · Bàn là X · Vòng P] và nhãn (b) [Chậu 40° · Tam giác X · Bàn là 1 chấm · Bàn tay trong chậu · Vuông cong võng].',
            hint: 'Dịch từng nhóm kí hiệu theo đúng Bảng 8.2 SGK: Giặt → Tẩy → Phơi/Sấy → Là → Giặt khô.',
            steps: [
              '<strong>Nhãn (a):</strong> (1) Chậu gạch chéo = <em>Không được giặt</em>; (2) Tam giác gạch chéo = <em>Không được tẩy</em>; (3) Vuông chứa tròn gạch chéo = <em>Không sấy khô bằng máy</em>; (4) Bàn là gạch chéo = <em>Không được là</em>; (5) Vòng tròn chữ P = <em>Nên giặt khô</em>.',
              '<strong>Nhãn (b):</strong> (1) Chậu 40° = <em>Không giặt nước nóng quá 40°C</em>; (2) Tam giác gạch chéo = <em>Không được tẩy</em>; (3) Bàn là 1 chấm = <em>Không là quá 110°C</em>; (4) Bàn tay trong chậu = <em>Chỉ giặt bằng tay</em>; (5) Hình vuông đường cong võng trên = <em>Phơi bằng mắc áo</em>.',
              '<strong>Mẹo áp dụng:</strong> Nhãn (a) thường gặp ở áo vest len, áo lông vũ cao cấp; nhãn (b) thường gặp ở áo mỏng pha sợi tổng hợp hoặc lụa pha chịu nhiệt thấp.'
            ]
          },
          {
            type: 'Dạng 2 · Sắp xếp đúng thứ tự 8 bước giặt quần áo bằng tay (Hình 8.6)',
            problem: 'Hình 8.6 xáo trộn 8 bước: (1) Phân loại trắng/màu, (2) Đọc nhãn, (3) Pha bột giặt, (4) Xả sạch xà phòng, (5) Lấy vật dụng trong túi, (6) Vò kĩ chỗ bẩn, (7) Ngâm 15–20 phút, (8) Vắt bớt nước. Hãy xếp lại đúng trình tự.',
            hint: 'Chia làm 3 cụm: Chuẩn bị trước khi nhúng nước → Giặt với xà phòng → Làm sạch bọt & vắt.',
            steps: [
              '<strong>Cụm chuẩn bị (5 → 2 → 1):</strong> Lấy chìa khoá/giấy trong túi trước để không hỏng đồ → Đọc nhãn xem có được giặt nước hay không → Phân loại đồ trắng riêng với đồ màu để tránh lem màu.',
              '<strong>Cụm giặt (3 → 7 → 6):</strong> Pha bột giặt tan đều vào nước → Ngâm quần áo khoảng 15–20 phút cho mềm vết bẩn → Vò, giặt kĩ cổ áo, tay áo và chỗ bẩn.',
              '<strong>Cụm kết thúc (4 → 8):</strong> Xả nước sạch nhiều lần đến khi hết bọt xà phòng → Vắt bớt nước trước khi mang phơi. Thứ tự đúng: <strong>5 → 2 → 1 → 3 → 7 → 6 → 4 → 8</strong>.'
            ]
          },
          {
            type: 'Dạng 3 · Nhận diện nguyên tắc phối hoạ tiết & phối màu (Hình 8.3 & 8.5)',
            problem: 'Phân tích bộ áo hoa cam + chân váy kẻ sọc (Hình 8.3a) và 4 cách phối màu: Cam–Xanh, Vàng nhạt–Vàng đậm, Tím–Tím đỏ–Đỏ, Xanh nhạt–Đen.',
            hint: 'Đối chiếu quy tắc hoạ tiết (hoa + trơn) và vị trí từng màu trên vòng 12 màu cơ bản.',
            steps: [
              '<strong>Hoạ tiết Hình 8.3a:</strong> Chưa hài hoà vì ghép 2 dạng hoạ tiết khác nhau (hoa và kẻ sọc). Nên đổi chân váy sọc sang chân váy <strong>vải trơn màu cam hoặc xanh</strong> trùng màu trên áo hoa.',
              '<strong>Phối màu Hình 8.5:</strong> (a) Cam + Xanh là <strong>hai màu đối nhau</strong> qua tâm vòng màu; (b) Vàng nhạt + Vàng đậm là <strong>các sắc độ trong cùng một màu</strong>.',
              '<strong>Tiếp Hình 8.5:</strong> (c) Tím + Tím đỏ + Đỏ là <strong>các màu cạnh nhau</strong> trên vòng màu; (d) Xanh nhạt + Đen dùng nguyên tắc <strong>màu đen kết hợp được với mọi màu bất kì</strong>.'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Bẫy 1: Nhầm hiệu ứng kẻ dọc với kẻ ngang',
            wrong: 'Nghĩ rằng kẻ ngang giúp người trông cao hơn, còn kẻ dọc giúp béo ra.',
            right: 'Mắt người di chuyển theo chiều đường kẻ: <strong>Kẻ dọc</strong> kéo mắt lên–xuống nên tạo cảm giác <strong>gầy đi, cao lên</strong>; <strong>Kẻ ngang</strong> kéo mắt sang hai bên nên tạo cảm giác <strong>béo ra, thấp xuống</strong>.'
          },
          {
            title: 'Bẫy 2: Nhầm nhiệt độ 1–2–3 chấm bàn là',
            wrong: 'Nghĩ 1 chấm là nhiệt cao nhất (200°C) hoặc quên bước rút phích, dựng đứng bàn là.',
            right: 'Số chấm tăng thì nhiệt tối đa tăng: <strong>1 chấm ≤ 110°C</strong>, <strong>2 chấm ≤ 150°C</strong>, <strong>3 chấm ≤ 200°C</strong>. Là xong luôn rút phích, dựng đứng bàn là chờ nguội mới cất.'
          }
        ],
        quickCheck: [
          {
            q: 'Bạn Nam có vóc dáng hơi thấp và đầy đặn. Để tạo cảm giác cao ráo, gọn gàng hơn, Nam nên ưu tiên kiểu áo nào?',
            opts: [
              'Áo kẻ ngang to màu trắng sáng, dáng thụng',
              'Áo kẻ dọc màu tối sẫm, vải mềm mịn, vừa vặn',
              'Áo vải dày cứng, hoạ tiết ca rô lớn',
              'Áo tay bồng có bèo ngang ngực màu vàng sáng'
            ],
            ans: 1,
            exp: 'Theo Bảng 8.1: vải mềm mỏng, kiểu vừa sát, màu tối sẫm và kẻ dọc tạo cảm giác gầy đi, cao lên.'
          },
          {
            q: 'Trên nhãn chiếc áo khoác len có kí hiệu hình tròn in chữ P ở giữa. Kí hiệu này quy định điều gì?',
            opts: ['Chỉ giặt bằng tay', 'Phơi trên mặt phẳng', 'Nên giặt khô', 'Không được tẩy'],
            ans: 2,
            exp: 'Theo Bảng 8.2, hình tròn chứa chữ P nghĩa là Nên giặt khô (dùng hoá chất, không dùng nước để bảo vệ sợi len).'
          },
          {
            q: 'Cặp màu nào dưới đây là hai màu đối nhau trên vòng màu cơ bản (Hình 8.4)?',
            opts: ['Vàng và Vàng cam', 'Tím và Đỏ', 'Cam và Xanh', 'Xanh lục và Lục'],
            ans: 2,
            exp: 'Trên vòng 12 màu, Cam (vị trí 10 giờ) nằm đối diện qua tâm với Xanh (vị trí 4 giờ).'
          }
        ]
      },

      /* ---------------------------------------------------------------------
       * BÀI 9: THỜI TRANG (tr. 51–52)
       * --------------------------------------------------------------------- */
      {
        num: 'Bài 9',
        name: 'Thời trang',
        pages: 'tr. 51–52',
        core: 'Thời trang là kiểu trang phục dùng phổ biến trong một khoảng thời gian, biến đổi theo văn hoá–kinh tế–công nghệ; gồm 4 phong cách tiêu biểu.',
        example: 'Áo dài cách tân hoạ tiết dân tộc là phong cách dân gian; bộ đồ thể thao khoẻ khoắn là phong cách thể thao.',
        hook: '<strong>Mốt thời trang</strong> thay đổi theo từng thời kì, nhưng <strong>phong cách thời trang</strong> là dấu ấn riêng giúp mỗi người tự tin khi biết chọn giữa 4 phong cách: Cổ điển, Thể thao, Dân gian và Lãng mạn.',
        whenUsed: 'Gặp câu hỏi phân biệt thời trang với mốt thời trang, nêu yếu tố tác động hoặc nhận diện 4 phong cách thời trang qua hình ảnh và tình huống.',
        tts: 'Bài chín: Thời trang. Thời trang là những kiểu trang phục được sử dụng phổ biến trong xã hội vào một khoảng thời gian nhất định. Mốt thời trang là sự thay đổi các kiểu quần áo được số đông ưa chuộng mỗi thời kì. Thời trang thay đổi do văn hoá, xã hội, kinh tế và khoa học công nghệ. Có bốn phong cách thời trang cơ bản: cổ điển lịch sự, thể thao khoẻ khoắn, dân gian đậm nét văn hoá dân tộc và lãng mạn nhẹ nhàng mềm mại.',
        visualSvg:
          '<svg viewBox="0 0 360 210" class="w-full h-auto" role="img" aria-label="4 phong cách thời trang cơ bản">' +
            '<rect x="6" y="6" width="348" height="198" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>' +
            '<text x="180" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cn-ch3)">4 PHONG CÁCH THỜI TRANG CƠ BẢN</text>' +
            '<rect x="18" y="38" width="156" height="74" rx="11" fill="var(--cn-ch1-soft)" stroke="var(--cn-ch1)" stroke-width="1.3"/>' +
            '<text x="96" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cn-ch1)">👔 Cổ điển</text>' +
            '<text x="96" y="78" text-anchor="middle" font-size="10.5" fill="var(--ink)">Giản dị · Nghiêm túc · Lịch sự</text>' +
            '<text x="96" y="96" text-anchor="middle" font-size="10" fill="var(--muted)">Đi học, đi làm, trang trọng</text>' +
            '<rect x="186" y="38" width="156" height="74" rx="11" fill="var(--cn-ch2-soft)" stroke="var(--cn-ch2)" stroke-width="1.3"/>' +
            '<text x="264" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cn-ch2)">🏃 Thể thao</text>' +
            '<text x="264" y="78" text-anchor="middle" font-size="10.5" fill="var(--ink)">Đơn giản · Mạnh mẽ · Khoẻ</text>' +
            '<text x="264" y="96" text-anchor="middle" font-size="10" fill="var(--muted)">Thoải mái vận động, mọi tuổi</text>' +
            '<rect x="18" y="122" width="156" height="74" rx="11" fill="var(--cn-ch4-soft)" stroke="var(--cn-ch4)" stroke-width="1.3"/>' +
            '<text x="96" y="143" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cn-ch4)">🏮 Dân gian</text>' +
            '<text x="96" y="162" text-anchor="middle" font-size="10.5" fill="var(--ink)">Hoa văn · Chất liệu dân tộc</text>' +
            '<text x="96" y="180" text-anchor="middle" font-size="10" fill="var(--muted)">Hiện đại + đậm bản sắc</text>' +
            '<rect x="186" y="122" width="156" height="74" rx="11" fill="var(--cn-ch3-soft)" stroke="var(--cn-ch3)" stroke-width="1.3"/>' +
            '<text x="264" y="143" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cn-ch3)">🌸 Lãng mạn</text>' +
            '<text x="264" y="162" text-anchor="middle" font-size="10.5" fill="var(--ink)">Nhẹ nhàng · Đường cong mềm</text>' +
            '<text x="264" y="180" text-anchor="middle" font-size="10" fill="var(--muted)">Xếp ly, bèo nhún · Thường cho nữ</text>' +
          '</svg>',
        points: [
          {
            label: 'Thời trang, Mốt thời trang & yếu tố tác động',
            body: '• <strong>Thời trang:</strong> những kiểu trang phục được sử dụng phổ biến trong xã hội vào một khoảng thời gian nhất định.<br>• <strong>Mốt thời trang:</strong> sự thay đổi các kiểu quần áo, cách mặc được số đông ưa chuộng trong mỗi thời kì.<br>• Thời trang thay đổi do <strong>văn hoá, xã hội, kinh tế, khoa học và công nghệ</strong>; thể hiện qua kiểu dáng, chất liệu, màu sắc, đường nét và hoạ tiết. Ngành công nghiệp thời trang tạo nhiều việc làm (thiết kế, sản xuất, phân phối, quảng bá,...).'
          },
          {
            label: '4 Phong cách thời trang phổ biến',
            body: 'Phong cách thời trang là cách mặc tạo nên nét độc đáo riêng theo tính cách, sở thích:<br>• <strong>Cổ điển:</strong> giản dị, nghiêm túc, lịch sự (đi học, đi làm, sự kiện trang trọng).<br>• <strong>Thể thao:</strong> đơn giản, mạnh mẽ, khoẻ khoắn, thoải mái vận động (nhiều lứa tuổi).<br>• <strong>Dân gian:</strong> nét đặc trưng dân tộc về hoa văn, chất liệu, kiểu dáng — vừa hiện đại vừa đậm văn hoá.<br>• <strong>Lãng mạn:</strong> nhẹ nhàng, mềm mại qua đường cong, đường uốn lượn (thường cho phụ nữ).'
          },
          {
            label: 'Kết nối nghề nghiệp — Nhà thiết kế thời trang',
            body: '<strong>Nhà thiết kế thời trang</strong> thiết kế quần, áo, phụ kiện, giày, dép và tạo ra các bộ sưu tập, dòng sản phẩm thời trang. Công việc gồm: <strong>vẽ phác thảo</strong>, <strong>lựa chọn chất liệu và hoa văn</strong>, và <strong>chỉ dẫn cách sản xuất</strong> sản phẩm theo thiết kế.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Nhận diện 4 phong cách thời trang (Hình 9.2 SGK tr. 52)',
            problem: 'Xác định phong cách thời trang của 4 bộ đồ: (a) đầm dài đỏ đô tay bồng, eo nhún bèo, chân váy xếp ly; (b) com-lê vest và quần âu xám xanh lịch sự; (c) bộ tracksuit khoá kéo + giày thể thao; (d) áo dài cách tân hoạ tiết dân tộc kèm mấn đỏ.',
            hint: 'Bám đúng từ khoá đặc trưng: mềm mại/uốn lượn (Lãng mạn), nghiêm túc/lịch sự (Cổ điển), khoẻ khoắn (Thể thao), hoa văn dân tộc (Dân gian).',
            steps: [
              '<strong>Hình a — Phong cách lãng mạn:</strong> Đường cong mềm mại, tay bồng, bèo nhún và váy xếp ly tạo vẻ nhẹ nhàng, nữ tính.',
              '<strong>Hình b — Phong cách cổ điển:</strong> Bộ vest + sơ mi + quần âu giản dị, nghiêm túc, lịch sự, hợp sự kiện trang trọng.',
              '<strong>Hình c — Phong cách thể thao</strong> (thiết kế năng động, dễ vận động) và <strong>Hình d — Phong cách dân gian</strong> (áo dài cách tân kết hợp hoa văn truyền thống dân tộc).'
            ]
          },
          {
            type: 'Dạng 2 · So sánh thời trang thế kỉ XIX & hiện nay (Hình 9.1 SGK tr. 51)',
            problem: 'So sánh trang phục phụ nữ Việt Nam thế kỉ XIX (áo tứ thân nâu sẫm, quần ống rộng, nón quai thao) với hiện nay (váy chữ A đỏ ngắn tay, thắt lưng mảnh, giày cao gót) và nêu nguyên nhân thay đổi.',
            hint: 'So sánh qua 4 đặc điểm (kiểu dáng, chất liệu, màu sắc, phụ kiện) rồi gọi tên các yếu tố làm thay đổi thời trang.',
            steps: [
              '<strong>Sự khác biệt:</strong> Thế kỉ XIX dáng dài kín đáo, màu nâu trầm, đi guốc và nón quai thao; hiện nay kiểu dáng gọn gàng hơn (váy chữ A ngắn tay), màu sắc tươi sáng nổi bật, phối giày cao gót và túi da hiện đại.',
              '<strong>Nguyên nhân thay đổi:</strong> Do sự phát triển của <strong>văn hoá, xã hội, kinh tế</strong> và đặc biệt là <strong>khoa học – công nghệ</strong> dệt may tạo ra nhiều chất liệu, thuốc nhuộm và kĩ thuật cắt may mới.'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Bẫy 1: Nhầm phong cách Cổ điển với phong cách Dân gian',
            wrong: 'Thấy chữ "cổ điển" liền xếp áo dài truyền thống hay váy thổ cẩm vào phong cách cổ điển.',
            right: 'Trang phục mang hoa văn, chất liệu, kiểu dáng đặc trưng dân tộc thuộc <strong>phong cách dân gian</strong>; còn <strong>phong cách cổ điển</strong> là kiểu giản dị, nghiêm túc, lịch sự như vest, sơ mi, quần âu.'
          },
          {
            title: 'Bẫy 2: Nghĩ mặc hợp thời trang là phải mua đồ đắt tiền theo mốt',
            wrong: 'Cứ thấy mốt mới là đòi mua dù không hợp vóc dáng hay điều kiện gia đình.',
            right: 'Mặc đẹp là chọn <strong>phong cách phù hợp tính cách, vóc dáng, hoàn cảnh và tài chính gia đình</strong>, không chạy theo mốt một cách mù quáng.'
          }
        ],
        quickCheck: [
          {
            q: 'Phong cách thời trang nào có đặc điểm "thiết kế đơn giản, đường nét mạnh mẽ, khoẻ khoắn, thoải mái khi vận động"?',
            opts: ['Phong cách cổ điển', 'Phong cách thể thao', 'Phong cách dân gian', 'Phong cách lãng mạn'],
            ans: 1,
            exp: 'Phong cách thể thao có thiết kế đơn giản, khoẻ khoắn, dễ vận động và ứng dụng cho nhiều lứa tuổi.'
          },
          {
            q: 'Khái niệm "Sự thay đổi các kiểu quần áo, cách mặc được số đông ưa chuộng trong mỗi thời kì" gọi là gì?',
            opts: ['Chất liệu vải', 'Mốt thời trang', 'Sắc độ màu', 'Nhãn quần áo'],
            ans: 1,
            exp: 'Theo mục Giải nghĩa thuật ngữ SGK tr. 51, đó chính là Mốt thời trang.'
          },
          {
            q: 'Một chiếc váy liền nhẹ nhàng có đường uốn lượn, tay bồng và bèo nhún mềm mại đại diện cho phong cách nào?',
            opts: ['Phong cách lãng mạn', 'Phong cách cổ điển', 'Phong cách dân gian', 'Phong cách thể thao'],
            ans: 0,
            exp: 'Đường cong, đường uốn lượn nhẹ nhàng, mềm mại là dấu ấn nhận diện của phong cách lãng mạn.'
          }
        ]
      }
    ],

    /* -----------------------------------------------------------------------
     * BẢNG CHE Ô TỰ KIỂM TRA
     * ----------------------------------------------------------------------- */
    formulaHeading: '🙈 Bảng Vải – Phối đồ – Kí hiệu Giặt là — Chế độ Che ô tự kiểm tra',
    formulaCols: ['Nội dung', 'Quy tắc / Đặc điểm chuẩn SGK', 'Mẹo nhớ nhanh'],
    formulaTable: [
      ['Vải sợi thiên nhiên', 'Nguồn gốc thiên nhiên: bông (cotton), tơ tằm (hút ẩm cao, thoáng, dễ nhàu); len (giữ nhiệt tốt).', 'Mát tự nhiên nhưng dễ nhăn · Len giữ ấm'],
      ['Vải sợi nhân tạo (Hoá học)', 'Từ gỗ, tre, nứa (viscose, acetate): hút ẩm cao, mặc thoáng mát, ít nhàu.', 'Nhân tạo từ CÂY (gỗ/tre) → vẫn rất mát'],
      ['Vải sợi tổng hợp (Hoá học)', 'Từ than đá, dầu mỏ (nylon, polyester): bền, đẹp, nhanh khô, không nhàu nhưng hút ẩm thấp, bí.', 'Tổng hợp từ DẦU MỎ → bền, không nhàu nhưng bí'],
      ['Vải sợi pha', 'Kết hợp từ 2 loại sợi trở lên (VD: bông + polyester): gộp ưu điểm bền, thoáng mát, ít nhàu.', 'Pha 2 sợi = lấy điểm mạnh của cả hai'],
      ['Hiệu ứng vóc dáng (Bảng 8.1)', 'Gầy–cao: vải mềm mỏng, vừa sát, màu tối, kẻ dọc, hoa nhỏ. Béo–thấp: vải cứng dày, thụng/tay bồng, màu sáng, kẻ ngang, hoa to.', 'Dọc–Tối–Nhỏ = Cao gọn · Ngang–Sáng–To = Đầy đặn'],
      ['Phối hoạ tiết & Vòng 12 màu', 'Vải hoa + vải trơn trùng 1 màu chính. Phối màu: 1 màu/cùng sắc độ, đối nhau (Cam↔Xanh, Vàng↔Tím, Đỏ↔Lục) hoặc cạnh nhau. Trắng & Đen hợp mọi màu.', 'Không ghép 2 hoạ tiết · Trắng/Đen là "vua dễ phối"'],
      ['Giặt ướt / Giặt khô & Chấm bàn là', 'Giặt ướt: đồ hằng ngày (8 bước giặt tay). Giặt khô (kí hiệu P): len, tơ tằm, da, lông vũ. Bàn là: 1 chấm ≤ 110°C, 2 chấm ≤ 150°C, 3 chấm ≤ 200°C.', 'Thêm 1 chấm thêm 40–50°C: 110 → 150 → 200'],
      ['4 Phong cách thời trang', 'Cổ điển (lịch sự, nghiêm túc) · Thể thao (khoẻ khoắn, dễ vận động) · Dân gian (hoa văn, kiểu dáng dân tộc) · Lãng mạn (mềm mại, đường cong).', 'Lịch sự – Khoẻ – Dân tộc – Mềm mại']
    ],

    /* -----------------------------------------------------------------------
     * 3 BẪY HAY NHẦM CẢ CHƯƠNG
     * ----------------------------------------------------------------------- */
    trapsHeading: '⚠️ 3 Bẫy hay mất điểm nhất ở Chương III',
    traps: [
      {
        title: 'Bẫy 1: Nhầm vải sợi nhân tạo với vải sợi tổng hợp',
        wrong: 'Gộp chung cả 2 loại vải sợi hoá học là "mặc bí, không thấm mồ hôi".',
        right: '<strong>Vải sợi nhân tạo</strong> (từ gỗ, tre, nứa — viscose, acetate) hút ẩm cao, mặc thoáng mát, ít nhàu; chỉ <strong>vải sợi tổng hợp</strong> (từ than đá, dầu mỏ — nylon, polyester) mới hút ẩm thấp và bí nóng.'
      },
      {
        title: 'Bẫy 2: Nhầm chiều kẻ dọc/ngang & màu sáng/tối khi tư vấn vóc dáng',
        wrong: 'Khuyên bạn vóc dáng đầy đặn mặc áo kẻ ngang màu sáng cho nổi bật.',
        right: 'Kẻ ngang, màu sáng, vải cứng, tay bồng tạo cảm giác <strong>béo ra, thấp xuống</strong> (hợp người cao gầy). Người thấp đầy đặn nên chọn <strong>kẻ dọc, màu tối sẫm, vải mềm mịn, dáng vừa vặn</strong>.'
      },
      {
        title: 'Bẫy 3: Nhầm số chấm bàn là & kí hiệu giặt khô (Bảng 8.2)',
        wrong: 'Tưởng bàn là 3 chấm là nhiệt thấp nhất hoặc thấy vòng tròn chữ P tưởng là "Phơi".',
        right: '<strong>1 chấm ≤ 110°C</strong> (vải nhạy nhiệt), <strong>2 chấm ≤ 150°C</strong>, <strong>3 chấm ≤ 200°C</strong> (cotton/lanh dày). Vòng tròn chữ <strong>P</strong> = <em>Nên giặt khô</em>; phơi mắc áo là <em>hình vuông có đường cong võng phía trên</em>.'
      }
    ],

    /* -----------------------------------------------------------------------
     * 3 BÀI TỰ LUẬN TÌNH HUỐNG MỞ TỪNG BƯỚC
     * ----------------------------------------------------------------------- */
    essaysHeading: '✍️ Tự luận tình huống chuẩn Barem (SGK & Mức 9–10đ)',
    essays: [
      {
        id: 'cn3-e1',
        level: 'basic',
        badge: 'Chuẩn SGK · Bài 7 (Hình 7.6 tr. 43)',
        title: 'Đọc 3 nhãn quần áo: (a) 100% POLYESTER, (b) 80% COTTON – 20% POLYESTER, (c) 100% COTTON. Xác định từng nhóm vải và tư vấn chọn áo mặc đi học mùa hè.',
        hint: 'Gọi đúng tên nhóm vải theo nguồn gốc sợi, so sánh độ hút ẩm và độ nhàu của cả 3 mẫu rồi chốt phương án tối ưu.',
        steps: [
          '<strong>Bước 1 — Gọi tên 3 nhóm vải:</strong> Nhãn (a) là <strong>vải sợi tổng hợp</strong> (thuộc vải sợi hoá học); Nhãn (b) là <strong>vải sợi pha</strong>; Nhãn (c) là <strong>vải sợi thiên nhiên</strong>.',
          '<strong>Bước 2 — Phân tích ưu, nhược điểm khi mặc mùa hè:</strong> Nhãn (a) bền, nhanh khô, không nhàu nhưng hút ẩm thấp nên rất bí nóng. Nhãn (c) thấm hút mồ hôi tốt, thoáng mát nhưng dễ nhàu khi ngồi học lâu.',
          '<strong>Bước 3 — Chốt lựa chọn & giải thích:</strong> Nên chọn <strong>áo nhãn (b) 80% Cotton – 20% Polyester</strong> vì tỉ lệ bông cao đảm bảo thoáng mát, thấm mồ hôi tốt, đồng thời 20% polyester giúp áo bền, đẹp, giữ phom gọn gàng và ít nhàu cả buổi học.'
        ]
      },
      {
        id: 'cn3-e2',
        level: 'adv',
        badge: 'Mức 9–10đ · Bài 8 (Nhãn a & b tr. 49)',
        title: 'Giải mã đầy đủ từng kí hiệu trên nhãn bảo quản (a) và nhãn (b) SGK tr. 49, rồi đề xuất quy trình giặt–phơi–là đúng chuẩn để không làm hỏng áo.',
        hint: 'Đọc lần lượt đủ 5 kí hiệu mỗi nhãn theo Bảng 8.2, sau đó nêu rõ loại vải phù hợp và sai lầm cần tránh.',
        steps: [
          '<strong>Bước 1 — Giải mã nhãn (a) (5 kí hiệu):</strong> Chậu gạch chéo = <em>Không được giặt (giặt ướt)</em>; Tam giác gạch chéo = <em>Không được tẩy</em>; Hình vuông chứa vòng tròn gạch chéo = <em>Không sấy khô bằng máy</em>; Bàn là gạch chéo = <em>Không được là</em>; Vòng tròn chữ P = <em>Nên giặt khô</em>.',
          '<strong>Bước 2 — Giải mã nhãn (b) (5 kí hiệu):</strong> Chậu nước 40° = <em>Không giặt nước nóng quá 40°C</em>; Tam giác gạch chéo = <em>Không được tẩy</em>; Bàn là 1 chấm = <em>Không là quá 110°C</em>; Bàn tay trong chậu = <em>Chỉ giặt bằng tay</em>; Hình vuông có cung võng phía trên = <em>Phơi bằng mắc áo</em>.',
          '<strong>Bước 3 — Đề xuất quy trình chuẩn 9–10đ:</strong> Với đồ gắn nhãn (a) (như áo khoác len/dạ/lông vũ), tuyệt đối không cho vào máy giặt hay bàn là mà gửi tiệm <strong>giặt khô bằng hoá chất</strong>. Với đồ gắn nhãn (b), <strong>giặt tay nhẹ</strong> trong nước nguội dưới 40°C, không dùng nước tẩy, <strong>treo phơi bằng mắc áo</strong> nơi râm thoáng và nếu cần làm phẳng chỉ chỉnh bàn là ở mức thấp nhất <strong>≤ 110°C</strong>.'
        ]
      },
      {
        id: 'cn3-e3',
        level: 'basic',
        badge: 'Vận dụng thực tế · Bài 8 & 9',
        title: 'Chuẩn bị trang phục cho chuyến du lịch biển 3 ngày mùa hè cùng gia đình: em chọn chất liệu, cách phối màu–hoạ tiết, phong cách và cách sắp xếp vali như thế nào?',
        hint: 'Kết nối 4 ý: chất liệu thoáng mát + trang phục theo hoàn cảnh + phối màu hài hoà + gấp gọn bảo quản khi đi xa.',
        steps: [
          '<strong>Bước 1 — Chọn chất liệu & kiểu dáng theo thời tiết:</strong> Trời biển mùa hè nắng nóng, ưu tiên áo phông/sơ mi từ <strong>vải sợi bông (cotton) hoặc vải sợi pha</strong> thấm mồ hôi tốt, thoáng mát; mang thêm đồ bơi, mũ rộng vành/lưỡi trai, kính râm và dép đi biển.',
          '<strong>Bước 2 — Phối màu, hoạ tiết & phong cách:</strong> Chọn <strong>phong cách thể thao</strong> năng động ban ngày (áo phông cam phối quần soóc xanh dương theo cặp màu đối nhau, hoặc áo hoa đi biển phối quần trơn trùng 1 màu chính) và 1 bộ gọn gàng lịch sự cho bữa tối gia đình.',
          '<strong>Bước 3 — Bảo quản & xếp vali:</strong> Gấp áo sơ mi gọn theo quy trình 6 bước để đỡ nhàu, phân loại đồ sạch với túi riêng đựng đồ ẩm/ướt sau khi tắm biển; về khách sạn giũ sạch nước mặn và phơi nơi thoáng gió, tránh nắng gắt làm bạc màu.'
        ]
      }
    ],

    /* -----------------------------------------------------------------------
     * 5 CÂU QUIZ TRANSFER CHECK (ĐỔI BỐI CẢNH NGOÀI SGK)
     * ----------------------------------------------------------------------- */
    quiz: [
      {
        tag: 'Bài 7 · Chất liệu vải',
        q: 'Chị Minh mua một chiếc váy làm từ 100% sợi viscose (chiết xuất từ bột gỗ) để mặc đi làm mùa hè. Chiếc váy này thuộc nhóm vải nào và có cảm giác mặc ra sao?',
        opts: [
          'Vải sợi tổng hợp — bền nhưng bí nóng',
          'Vải sợi nhân tạo — hút ẩm cao, thoáng mát, ít nhàu',
          'Vải sợi thiên nhiên — giữ nhiệt rất tốt',
          'Vải sợi pha — cứng dày và khó thấm nước'
        ],
        ans: 1,
        exp: 'Sợi viscose có nguồn gốc từ gỗ, tre, nứa thuộc nhóm vải sợi nhân tạo (trong vải sợi hoá học), nổi bật với độ hút ẩm cao, mặc thoáng mát và ít nhàu.'
      },
      {
        tag: 'Bài 8 · Hiệu ứng vóc dáng',
        q: 'Bạn Thảo có vóc dáng khá cao và gầy. Khi chọn váy đi dự sinh nhật bạn thân, mẫu nào giúp Thảo trông đầy đặn và cân đối hơn?',
        opts: [
          'Váy màu đen trơn ôm sát, vải lụa mỏng rủ',
          'Váy màu xanh tím than kẻ sọc dọc mảnh, hoa nhỏ',
          'Váy màu kem sáng, tay bồng nhẹ có bèo nhún, hoạ tiết kẻ ngang hoặc hoa to',
          'Áo sơ mi màu nâu sẫm cổ chữ V, quần ống đứng sọc dọc'
        ],
        ans: 2,
        exp: 'Theo Bảng 8.1, màu sáng, tay bồng có bèo, kẻ ngang hoặc hoa to tạo cảm giác đầy đặn hơn — rất hợp với người cao gầy.'
      },
      {
        tag: 'Bài 8 · Phối màu & hoạ tiết',
        q: 'Khải mặc một chiếc áo sơ mi trắng có hoạ tiết hoa lá xanh dương và vàng nhạt. Chiếc quần nào sau đây phối hợp hài hoà nhất theo nguyên tắc SGK?',
        opts: [
          'Quần vải trơn màu xanh dương hoặc màu đen',
          'Quần kẻ ca rô đỏ đen bản to',
          'Quần in hoạ tiết kẻ sọc dọc nhiều màu',
          'Quần in hình ngôi sao lớn màu tím'
        ],
        ans: 0,
        exp: 'Vải hoa hợp với vải trơn có màu trùng một trong các màu chính trên áo hoa (xanh dương), hoặc màu đen trung tính hợp mọi màu; không ghép 2 dạng hoạ tiết khác nhau.'
      },
      {
        tag: 'Bài 8 · Kí hiệu giặt là',
        q: 'Nhãn một chiếc áo sơ mi mỏng in 3 kí hiệu: [Bàn tay trong chậu nước], [Hình vuông có gạch ngang giữa], [Bàn là 1 chấm]. Cách bảo quản nào sau đây là ĐÚNG?',
        opts: [
          'Cho vào máy giặt nước 60°C, sấy máy rồi là ở 200°C',
          'Giặt tay nhẹ, phơi trải trên mặt phẳng và chỉ là ở nhiệt độ không quá 110°C',
          'Đem giặt khô, phơi bằng mắc áo và không được là',
          'Giặt tay, dùng nước tẩy mạnh và là ở 150°C'
        ],
        ans: 1,
        exp: 'Bàn tay trong chậu = Chỉ giặt bằng tay; Hình vuông gạch ngang giữa = Phơi trên mặt phẳng; Bàn là 1 chấm = Không là quá 110°C.'
      },
      {
        tag: 'Bài 9 · Phong cách thời trang',
        q: 'Trong ngày hội văn hoá trường Ngôi Sao Hoàng Mai, nhóm bạn lớp 6A03 mặc áo dài cách tân ngắn tay in hoạ tiết trống đồng và hoa sen. Bộ trang phục thể hiện phong cách thời trang nào?',
        opts: [
          'Phong cách cổ điển',
          'Phong cách thể thao',
          'Phong cách dân gian',
          'Phong cách lãng mạn'
        ],
        ans: 2,
        exp: 'Trang phục kết hợp nét hiện đại với hoa văn, kiểu dáng đặc trưng của dân tộc (áo dài cách tân, trống đồng, hoa sen) thuộc phong cách dân gian.'
      }
    ]
  };

  /* =========================================================================
   * 2. PHÒNG LAB SVG SPLIT-WORKBENCH CHƯƠNG III
   *    Chế độ 1: Phòng thử Phối Trang phục (Vóc dáng · Thời tiết · Hoạ tiết · Màu · Vải)
   *    Chế độ 2: Máy Soi & Đố nhanh 15 Kí hiệu Giặt – Tẩy – Sấy – Là ủi (Bảng 8.2)
   * ========================================================================= */
  window.CN6_LABS = window.CN6_LABS || {};
  window.CN6_LABS.ch03 = function () {
    var root = document.getElementById('labCh03Mount');
    if (!root || root.dataset.labMounted === '1') return;
    root.dataset.labMounted = '1';

    /* ---- Dữ liệu Phòng thử Phối đồ ---- */
    var BODIES = [
      { id: 'tall-slim', label: 'Cao gầy' },
      { id: 'short-full', label: 'Thấp đầy đặn' },
      { id: 'balanced', label: 'Cân đối' }
    ];
    var OCCASIONS = [
      { id: 'hot-school', label: '☀️ Nắng nóng đi học' },
      { id: 'cold-rain', label: '🌧️ Mưa lạnh' },
      { id: 'sport', label: '⚽ Thể thao' },
      { id: 'party', label: '🎉 Dự tiệc' }
    ];
    var PATTERNS = [
      { id: 'v-stripe', label: 'Kẻ dọc · cổ chữ V', effect: 'slim' },
      { id: 'h-stripe', label: 'Kẻ ngang · tay bồng', effect: 'full' },
      { id: 'plain-round', label: 'Trơn · cổ tròn', effect: 'neutral' },
      { id: 'small-floral', label: 'Hoa nhỏ', effect: 'slim' }
    ];
    var TOP_COLORS = [
      { id: 'navy', name: 'Xanh đậm', hex: '#1E3A8A', tone: 'dark', wheel: 4 },
      { id: 'white', name: 'Trắng', hex: '#F8FAFC', tone: 'light', wheel: -1 },
      { id: 'orange', name: 'Cam', hex: '#EA580C', tone: 'light', wheel: 10 },
      { id: 'yellow-l', name: 'Vàng nhạt', hex: '#FDE047', tone: 'light', wheel: 0 },
      { id: 'purple', name: 'Tím', hex: '#7C3AED', tone: 'dark', wheel: 6 },
      { id: 'crimson', name: 'Đỏ đô', hex: '#BE123C', tone: 'dark', wheel: 8 }
    ];
    var BOT_COLORS = [
      { id: 'black', name: 'Đen', hex: '#1E293B', tone: 'dark', wheel: -1 },
      { id: 'blue', name: 'Xanh dương', hex: '#2563EB', tone: 'dark', wheel: 4 },
      { id: 'yellow-d', name: 'Vàng đậm', hex: '#CA8A04', tone: 'light', wheel: 0 },
      { id: 'gray-l', name: 'Xám sáng', hex: '#CBD5E1', tone: 'light', wheel: -1 },
      { id: 'violet-d', name: 'Tím đậm', hex: '#581C87', tone: 'dark', wheel: 6 }
    ];
    var FABRICS = [
      { id: 'cotton', label: 'Cotton 100%', breath: 'Rất thoáng', warm: 'Mỏng mát', note: 'Vải thiên nhiên hút ẩm cao, rất mát nhưng dễ nhàu.' },
      { id: 'len', label: 'Len', breath: 'Ít thoáng', warm: 'Giữ nhiệt tốt', note: 'Vải thiên nhiên giữ ấm mùa lạnh, nên giặt khô.' },
      { id: 'poly', label: 'Polyester 100%', breath: 'Bí nóng', warm: 'Khó thấm', note: 'Vải tổng hợp bền, không nhàu nhưng hút ẩm thấp.' },
      { id: 'blend', label: 'Sợi pha 80/20', breath: 'Thoáng mát', warm: 'Vừa vặn', note: 'Gộp ưu điểm của bông & polyester: bền, mát, ít nhàu.' }
    ];

    /* ---- Dữ liệu 15 Kí hiệu Bảng 8.2 SGK ---- */
    var SYMBOLS = [
      { id: 'wash-40', num: 1, group: 'Giặt', meaning: 'Không được giặt nước nóng quá 40°C', fabric: 'Áo phông cotton, áo đồng phục sợi pha hằng ngày.', damage: 'Giặt nước quá 40°C sẽ làm co rút sợi và bạc màu áo nhanh chóng!' },
      { id: 'wash-no', num: 2, group: 'Giặt', meaning: 'Không được giặt (giặt ướt)', fabric: 'Áo vest len, áo lông vũ, đồ da cao cấp.', damage: 'Ngâm nước và xà phòng sẽ làm hỏng phom dáng, xù sợi hoặc bong lớp da!' },
      { id: 'wash-hand', num: 3, group: 'Giặt', meaning: 'Chỉ giặt bằng tay', fabric: 'Áo lụa tơ tằm, áo len mỏng, váy ren tinh xảo.', damage: 'Quay vắt mạnh trong máy giặt dễ làm rách ren, giãn mất dáng áo!' },
      { id: 'dryclean-p', num: 4, group: 'Giặt khô', meaning: 'Nên giặt khô', fabric: 'Áo khoác dạ, vest, áo tơ tằm, áo lông vũ.', damage: 'Tự giặt nước ở nhà dễ làm vón cục bông lông vũ hoặc co cứng áo dạ!' },
      { id: 'dryclean-no', num: 5, group: 'Giặt khô', meaning: 'Không giặt khô', fabric: 'Quần áo in hình cao su/nhựa dẻo, vải phủ chống thấm.', damage: 'Hoá chất giặt khô sẽ hoà tan lớp in hình hoặc lớp chống thấm trên áo!' },
      { id: 'dry-hang', num: 6, group: 'Phơi', meaning: 'Phơi bằng mắc áo', fabric: 'Áo sơ mi, áo phông cotton/sợi pha giữ phom vai.', damage: 'Vắt phơi không đúng cách làm nhăn nhúm cổ áo và mất nếp sơ mi!' },
      { id: 'dry-flat', num: 7, group: 'Phơi', meaning: 'Phơi trên mặt phẳng', fabric: 'Áo len dệt kim nặng nước, áo dệt sợi mềm dễ giãn.', damage: 'Treo áo len ướt lên mắc sẽ kéo xệ vai và làm áo dài ngoằng mất dáng!' },
      { id: 'tumble-no', num: 8, group: 'Sấy', meaning: 'Không sấy khô bằng máy', fabric: 'Áo sợi pha mỏng, áo có hoạ tiết in, vải nhạy nhiệt.', damage: 'Nhiệt cao trong lồng sấy làm co ngắn áo và bong tróc hình in!' },
      { id: 'bleach-ok', num: 9, group: 'Tẩy', meaning: 'Được tẩy', fabric: 'Áo sơ mi trắng 100% cotton bị ố vàng.', damage: 'Hiểu nhầm kí hiệu làm bỏ lỡ cách làm trắng sáng vết bẩn trên đồ trắng!' },
      { id: 'bleach-no', num: 10, group: 'Tẩy', meaning: 'Không được tẩy', fabric: 'Quần áo màu, vải tơ tằm, vải sợi pha màu đậm.', damage: 'Dùng thuốc tẩy sẽ làm loang lổ, bạc phếch màu và mục sợi vải!' },
      { id: 'iron-3', num: 11, group: 'Là (ủi)', meaning: 'Không được là quá 200°C', fabric: 'Vải sợi bông (cotton) dày, vải lanh chịu nhiệt cao.', damage: 'Là quá 200°C vẫn có thể làm cháy xém bề mặt sợi cotton!' },
      { id: 'iron-2', num: 12, group: 'Là (ủi)', meaning: 'Không được là quá 150°C', fabric: 'Vải sợi pha (cotton + polyester), vải len vừa.', damage: 'Chỉnh bàn là lên 200°C sẽ làm bóng mặt vải hoặc sun nhẹ sợi pha!' },
      { id: 'iron-1', num: 13, group: 'Là (ủi)', meaning: 'Không được là quá 110°C', fabric: 'Vải sợi tổng hợp (nylon, polyester), lụa tơ tằm mỏng.', damage: '🔥 Cháy sun chảy sợi tổng hợp ngay lập tức nếu để bàn là trên 110°C!' },
      { id: 'iron-nosteam', num: 14, group: 'Là (ủi)', meaning: 'Không là hơi nước', fabric: 'Vải lụa dễ loang ố nước, vải nhung, vải hồ cứng.', damage: 'Phun hơi nước nóng sẽ để lại vệt loang ố nước hoặc làm bết sợi vải!' },
      { id: 'iron-no', num: 15, group: 'Là (ủi)', meaning: 'Không được là', fabric: 'Áo phao nylon, áo mưa, vải xếp ly cố định nhạy nhiệt.', damage: '🔥 Đặt bàn là nóng lên sẽ làm chảy nhựa mặt áo phao và hỏng ly váy!' }
    ];

    var labState = {
      tab: 'outfit', // 'outfit' | 'symbols'
      body: 'short-full',
      occasion: 'hot-school',
      pattern: 'v-stripe',
      topColor: 'navy',
      botColor: 'black',
      fabric: 'blend',
      symIdx: 0,
      symQuizMode: false,
      symQuizIdx: 0,
      symQuizChoices: [],
      symQuizPicked: -1,
      symStreak: 0
    };

    function byId(arr, id) {
      for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
      return arr[0];
    }

    function evaluateColorHarmony(tc, bc) {
      if (tc.wheel === -1 || bc.wheel === -1) {
        return { ok: true, score: 34, label: 'Màu trung tính (Trắng/Đen) phối hợp mọi màu', detail: 'Chuẩn quy tắc SGK: màu trắng hoặc đen kết hợp hài hoà với bất kì màu nào.' };
      }
      if (tc.wheel === bc.wheel) {
        return { ok: true, score: 34, label: 'Cùng sắc độ trong 1 màu', detail: 'Kết hợp đậm–nhạt trong cùng tông màu tạo tổng thể dịu mắt, thống nhất.' };
      }
      var diff = Math.abs(tc.wheel - bc.wheel);
      diff = Math.min(diff, 12 - diff);
      if (diff === 6) {
        return { ok: true, score: 34, label: 'Cặp màu đối nhau trên vòng 12 màu', detail: 'Hai màu đối diện qua tâm (như Cam ↔ Xanh) tạo điểm nhấn nổi bật, cân bằng.' };
      }
      if (diff <= 2) {
        return { ok: true, score: 32, label: 'Các màu cạnh nhau trên vòng 12 màu', detail: 'Phối màu liền kề tạo sự chuyển tiếp nhẹ nhàng, hài hoà.' };
      }
      return { ok: false, score: 18, label: 'Chưa theo quy tắc cơ bản trên vòng màu', detail: 'Thử đổi quần sang Đen/Xám sáng, hoặc chọn cặp đối nhau (Cam–Xanh) hay cùng sắc độ (Vàng nhạt–Vàng đậm)!' };
    }

    function evaluateOutfit() {
      var tc = byId(TOP_COLORS, labState.topColor);
      var bc = byId(BOT_COLORS, labState.botColor);
      var pat = byId(PATTERNS, labState.pattern);
      var warnings = [];

      /* 1. Vóc dáng (max 33đ) */
      var bodyScore = 33;
      var bodyMsg = 'Hài hoà với vóc dáng cân đối.';
      if (labState.body === 'short-full') {
        var slimPts = (pat.effect === 'slim' ? 1 : (pat.effect === 'full' ? -1 : 0)) + (tc.tone === 'dark' ? 1 : -1);
        if (pat.effect === 'full' || (tc.tone === 'light' && pat.effect !== 'slim')) {
          bodyScore = pat.effect === 'full' && tc.tone === 'light' ? 12 : 20;
          bodyMsg = 'Dễ tạo cảm giác thấp và đầy đặn hơn.';
          warnings.push('⚠️ Vóc dáng thấp đầy đặn tránh kẻ ngang/tay bồng và áo sáng màu — đổi sang kẻ dọc cổ V hoặc màu tối sẫm nhé!');
        } else if (slimPts >= 1) {
          bodyScore = 33;
          bodyMsg = 'Tạo hiệu ứng thanh mảnh, cao ráo hơn (đúng Bảng 8.1)!';
        } else {
          bodyScore = 26;
          bodyMsg = 'Khá gọn gàng, chọn thêm kẻ dọc hoặc màu tối sẽ cao hơn.';
        }
      } else if (labState.body === 'tall-slim') {
        if (pat.effect === 'full' || tc.tone === 'light') {
          bodyScore = 33;
          bodyMsg = 'Màu sáng / đường ngang giúp vóc dáng đầy đặn, cân đối hơn!';
        } else if (pat.effect === 'slim' && tc.tone === 'dark') {
          bodyScore = 16;
          bodyMsg = 'Kẻ dọc + màu tối làm người cao gầy trông mảnh hơn.';
          warnings.push('⚠️ Vóc dáng cao gầy mặc kẻ dọc màu tối dễ bị gầy hơn — thử đổi sang kẻ ngang tay bồng hoặc áo màu sáng!');
        } else {
          bodyScore = 26;
          bodyMsg = 'Ổn định, thêm màu sáng hoặc kẻ ngang sẽ tròn trịa hơn.';
        }
      }

      /* 2. Thời tiết & Chất liệu (max 33đ) */
      var weatherScore = 33;
      var weatherMsg = 'Chất liệu rất hợp thời tiết và hoàn cảnh.';
      if (labState.occasion === 'hot-school') {
        if (labState.fabric === 'poly') {
          weatherScore = 10;
          weatherMsg = 'Polyester 100% hút ẩm thấp, mặc đi học trời nóng rất bí!';
          warnings.push('⚠️ Trời nắng nóng đi học mà mặc 100% Polyester sẽ bí mồ hôi — hãy chọn Sợi pha 80/20 hoặc Cotton!');
        } else if (labState.fabric === 'len') {
          weatherScore = 6;
          weatherMsg = 'Len giữ nhiệt mạnh, không hợp trời nắng nóng!';
          warnings.push('⚠️ Trời nắng nóng tuyệt đối không mặc Len giữ nhiệt — đổi sang Sợi pha hoặc Cotton!');
        } else if (labState.fabric === 'blend') {
          weatherScore = 33;
          weatherMsg = 'Chuẩn đồ đi học: Sợi pha vừa thoáng mát, vừa bền ít nhàu!';
        } else {
          weatherScore = 30;
          weatherMsg = 'Cotton rất mát và thấm mồ hôi, chỉ hơi dễ nhàu một chút.';
        }
      } else if (labState.occasion === 'cold-rain') {
        if (labState.fabric === 'len') {
          weatherScore = 33;
          weatherMsg = 'Vải len giữ nhiệt cực tốt cho ngày mưa lạnh!';
        } else if (labState.fabric === 'cotton') {
          weatherScore = 16;
          weatherMsg = 'Cotton mỏng hút ẩm dễ lạnh khi gặp mưa gió.';
          warnings.push('⚠️ Trời mưa lạnh mặc Cotton mỏng dễ nhiễm lạnh — chọn Len để giữ nhiệt tốt!');
        } else {
          weatherScore = 24;
          weatherMsg = 'Giữ ấm mức trung bình, trời lạnh nên ưu tiên vải Len.';
        }
      } else if (labState.occasion === 'sport') {
        if (labState.fabric === 'len') {
          weatherScore = 8;
          weatherMsg = 'Áo len nặng và nóng, khó vận động thể thao!';
          warnings.push('⚠️ Vận động thể thao không mặc Len — chọn Cotton hoặc Sợi pha thấm mồ hôi tốt!');
        } else if (labState.fabric === 'poly') {
          weatherScore = 14;
          weatherMsg = '100% Polyester ít thấm mồ hôi khi chạy nhảy nhiều.';
          warnings.push('⚠️ Chơi thể thao đổ nhiều mồ hôi nên ưu tiên Cotton hoặc Sợi pha thay vì 100% Polyester!');
        } else {
          weatherScore = 33;
          weatherMsg = 'Thoáng khí, thấm mồ hôi tốt, thoải mái vận động!';
        }
      } else if (labState.occasion === 'party') {
        if (labState.fabric === 'blend' || labState.fabric === 'cotton') {
          weatherScore = 33;
          weatherMsg = 'Đứng phom đẹp và dễ chịu suốt buổi tiệc!';
        } else {
          weatherScore = 26;
          weatherMsg = 'Phù hợp nếu dự tiệc trong phòng máy lạnh.';
        }
      }

      /* 3. Màu sắc (max 34đ) */
      var colorEval = evaluateColorHarmony(tc, bc);
      if (!colorEval.ok) warnings.push('🎨 ' + colorEval.detail);

      var total = bodyScore + weatherScore + colorEval.score;
      return {
        total: total,
        bodyScore: bodyScore,
        bodyMsg: bodyMsg,
        weatherScore: weatherScore,
        weatherMsg: weatherMsg,
        colorEval: colorEval,
        warnings: warnings
      };
    }

    function buildMannequinSvg(ev) {
      var tc = byId(TOP_COLORS, labState.topColor);
      var bc = byId(BOT_COLORS, labState.botColor);
      var fab = byId(FABRICS, labState.fabric);
      var isSlim = labState.body === 'tall-slim';
      var isFull = labState.body === 'short-full';

      var torsoW = isSlim ? 68 : (isFull ? 96 : 82);
      var torsoH = isSlim ? 104 : (isFull ? 88 : 96);
      var legH = isSlim ? 102 : (isFull ? 82 : 92);
      var cx = 195;
      var headY = isSlim ? 56 : (isFull ? 72 : 64);
      var torsoY = headY + 26;
      var legY = torsoY + torsoH - 2;
      var x0 = cx - torsoW / 2;

      var isLightTop = tc.hex === '#F8FAFC' || tc.hex === '#FDE047';
      var patStroke = isLightTop ? '#64748B' : 'rgba(255,255,255,0.72)';

      var defs = '<defs>';
      if (labState.pattern === 'v-stripe') {
        defs += '<pattern id="cn3Pat" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="' + tc.hex + '"/><line x1="6" y1="0" x2="6" y2="12" stroke="' + patStroke + '" stroke-width="2.2"/></pattern>';
      } else if (labState.pattern === 'h-stripe') {
        defs += '<pattern id="cn3Pat" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="' + tc.hex + '"/><line x1="0" y1="7" x2="14" y2="7" stroke="' + patStroke + '" stroke-width="2.5"/></pattern>';
      } else if (labState.pattern === 'small-floral') {
        defs += '<pattern id="cn3Pat" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="' + tc.hex + '"/><circle cx="11" cy="11" r="2.2" fill="#FDE047"/><circle cx="11" cy="7.2" r="2.1" fill="' + patStroke + '"/><circle cx="14.6" cy="11" r="2.1" fill="' + patStroke + '"/><circle cx="11" cy="14.8" r="2.1" fill="' + patStroke + '"/><circle cx="7.4" cy="11" r="2.1" fill="' + patStroke + '"/></pattern>';
      }
      defs += '</defs>';

      var fillTop = labState.pattern === 'plain-round' ? tc.hex : 'url(#cn3Pat)';
      var sleeveSvg = labState.pattern === 'h-stripe'
        ? '<ellipse cx="' + (x0 - 14) + '" cy="' + (torsoY + 24) + '" rx="20" ry="22" fill="' + fillTop + '" stroke="var(--ink)" stroke-width="1.4"/>' +
          '<ellipse cx="' + (x0 + torsoW + 14) + '" cy="' + (torsoY + 24) + '" rx="20" ry="22" fill="' + fillTop + '" stroke="var(--ink)" stroke-width="1.4"/>'
        : '<path d="M ' + x0 + ' ' + (torsoY + 4) + ' L ' + (x0 - 24) + ' ' + (torsoY + 44) + ' L ' + (x0 - 10) + ' ' + (torsoY + 52) + ' L ' + x0 + ' ' + (torsoY + 34) + ' Z" fill="' + fillTop + '" stroke="var(--ink)" stroke-width="1.4"/>' +
          '<path d="M ' + (x0 + torsoW) + ' ' + (torsoY + 4) + ' L ' + (x0 + torsoW + 24) + ' ' + (torsoY + 44) + ' L ' + (x0 + torsoW + 10) + ' ' + (torsoY + 52) + ' L ' + (x0 + torsoW) + ' ' + (torsoY + 34) + ' Z" fill="' + fillTop + '" stroke="var(--ink)" stroke-width="1.4"/>';

      var collarSvg = labState.pattern === 'v-stripe'
        ? '<polygon points="' + (cx - 14) + ',' + torsoY + ' ' + (cx + 14) + ',' + torsoY + ' ' + cx + ',' + (torsoY + 22) + '" fill="#FCD5B5" stroke="var(--ink)" stroke-width="1.2"/>'
        : '<path d="M ' + (cx - 14) + ' ' + torsoY + ' Q ' + cx + ' ' + (torsoY + 14) + ' ' + (cx + 14) + ' ' + torsoY + ' Z" fill="#FCD5B5" stroke="var(--ink)" stroke-width="1.2"/>';

      var sceneBadge = labState.occasion === 'hot-school'
        ? '<circle cx="52" cy="48" r="16" fill="#FACC15" stroke="#D97706" stroke-width="1.6"/><text x="52" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Nắng nóng</text>'
        : (labState.occasion === 'cold-rain'
          ? '<path d="M 32 52 Q 36 36 52 38 Q 68 34 72 52 Z" fill="#64748B"/><line x1="42" y1="58" x2="38" y2="68" stroke="#38BDF8" stroke-width="2"/><line x1="54" y1="58" x2="50" y2="68" stroke="#38BDF8" stroke-width="2"/><line x1="66" y1="58" x2="62" y2="68" stroke="#38BDF8" stroke-width="2"/><text x="52" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Mưa lạnh</text>'
          : (labState.occasion === 'sport'
            ? '<circle cx="52" cy="48" r="15" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><polygon points="52,40 58,45 56,53 48,53 46,45" fill="var(--ink)"/><text x="52" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Thể thao</text>'
            : '<text x="52" y="54" text-anchor="middle" font-size="24">✨</text><text x="52" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Dự tiệc</text>'));

      var illusionArrows = (labState.pattern === 'v-stripe' || labState.pattern === 'small-floral')
        ? '<line x1="' + (cx + torsoW / 2 + 34) + '" y1="' + (torsoY + 8) + '" x2="' + (cx + torsoW / 2 + 34) + '" y2="' + (legY + legH - 12) + '" stroke="var(--cn-ch2)" stroke-width="2.4" stroke-dasharray="4 3"/>' +
          '<text x="' + (cx + torsoW / 2 + 42) + '" y="' + (torsoY + 60) + '" font-size="11" font-weight="800" fill="var(--cn-ch2)">↑ Cao gọn</text>' +
          '<text x="' + (cx + torsoW / 2 + 42) + '" y="' + (torsoY + 76) + '" font-size="11" font-weight="800" fill="var(--cn-ch2)">↓ Thanh mảnh</text>'
        : (labState.pattern === 'h-stripe'
          ? '<line x1="' + (x0 - 26) + '" y1="' + (torsoY + torsoH / 2) + '" x2="' + (x0 + torsoW + 26) + '" y2="' + (torsoY + torsoH / 2) + '" stroke="var(--cn-ch4)" stroke-width="2.4" stroke-dasharray="4 3"/>' +
            '<text x="' + (cx + torsoW / 2 + 34) + '" y="' + (torsoY + 60) + '" font-size="11" font-weight="800" fill="var(--cn-ch4)">↔ Hiệu ứng</text>' +
            '<text x="' + (cx + torsoW / 2 + 34) + '" y="' + (torsoY + 76) + '" font-size="11" font-weight="800" fill="var(--cn-ch4)">đầy đặn hơn</text>'
          : '<text x="' + (cx + torsoW / 2 + 34) + '" y="' + (torsoY + 64) + '" font-size="11" font-weight="700" fill="var(--muted)">Dáng trơn</text><text x="' + (cx + torsoW / 2 + 34) + '" y="' + (torsoY + 80) + '" font-size="11" font-weight="700" fill="var(--muted)">tự nhiên</text>');

      var scoreCol = ev.total >= 85 ? 'var(--ok)' : (ev.total >= 65 ? 'var(--cn-ch4)' : 'var(--active-beacon)');

      return (
        '<svg viewBox="0 0 420 330" class="w-full h-auto" role="img" aria-label="Mô phỏng phối trang phục theo vóc dáng và màu sắc">' +
          defs +
          '<rect x="4" y="4" width="412" height="322" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>' +
          sceneBadge +
          '<rect x="292" y="18" width="110" height="58" rx="11" fill="var(--surface-soft)" stroke="' + scoreCol + '" stroke-width="1.6"/>' +
          '<text x="347" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="' + scoreCol + '">' + ev.total + '/100đ</text>' +
          '<text x="347" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Điểm hài hoà</text>' +
          '<rect x="18" y="102" width="102" height="54" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="69" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="var(--cn-ch3)">' + fab.label + '</text>' +
          '<text x="69" y="142" text-anchor="middle" font-size="10.5" fill="var(--muted)">' + fab.breath + '</text>' +
          /* Đầu & cổ */
          '<circle cx="' + cx + '" cy="' + headY + '" r="20" fill="#FCD5B5" stroke="var(--ink)" stroke-width="1.4"/>' +
          '<path d="M ' + (cx - 19) + ' ' + (headY - 4) + ' Q ' + cx + ' ' + (headY - 28) + ' ' + (cx + 19) + ' ' + (headY - 4) + '" fill="#1E293B"/>' +
          '<circle cx="' + (cx - 6) + '" cy="' + (headY + 1) + '" r="2" fill="#1E293B"/>' +
          '<circle cx="' + (cx + 6) + '" cy="' + (headY + 1) + '" r="2" fill="#1E293B"/>' +
          '<path d="M ' + (cx - 5) + ' ' + (headY + 9) + ' Q ' + cx + ' ' + (headY + 13) + ' ' + (cx + 5) + ' ' + (headY + 9) + '" fill="none" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round"/>' +
          /* Tay áo & thân áo */
          sleeveSvg +
          '<rect x="' + x0 + '" y="' + torsoY + '" width="' + torsoW + '" height="' + torsoH + '" rx="10" fill="' + fillTop + '" stroke="var(--ink)" stroke-width="1.5"/>' +
          collarSvg +
          /* Quần */
          '<path d="M ' + (x0 + 3) + ' ' + legY + ' L ' + (x0 + torsoW - 3) + ' ' + legY + ' L ' + (x0 + torsoW - 5) + ' ' + (legY + legH) + ' L ' + (cx + 6) + ' ' + (legY + legH) + ' L ' + cx + ' ' + (legY + 24) + ' L ' + (cx - 6) + ' ' + (legY + legH) + ' L ' + (x0 + 5) + ' ' + (legY + legH) + ' Z" fill="' + bc.hex + '" stroke="var(--ink)" stroke-width="1.5"/>' +
          /* Giày */
          '<rect x="' + (x0 + 4) + '" y="' + (legY + legH) + '" width="' + (torsoW / 2 - 10) + '" height="11" rx="5" fill="#475569"/>' +
          '<rect x="' + (cx + 6) + '" y="' + (legY + legH) + '" width="' + (torsoW / 2 - 10) + '" height="11" rx="5" fill="#475569"/>' +
          illusionArrows +
          /* Nhãn đáy */
          '<text x="210" y="314" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">Áo ' + tc.name + ' + Quần ' + bc.name + ' · ' + ev.colorEval.label + '</text>' +
        '</svg>'
      );
    }

    /* ---- Vẽ sắc nét 15 Kí hiệu Giặt Là theo Bảng 8.2 SGK (viewBox="0 0 120 100") ---- */
    function drawCareSymbolSvg(symId, large) {
      var stroke = 'var(--ink)';
      var danger = 'var(--active-beacon)';
      var sw = large ? 4.2 : 5;
      var tub = '<path d="M 18 28 L 28 74 L 92 74 L 102 28" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round"/>' +
                '<path d="M 21 40 Q 34 33 47 40 T 73 40 T 99 40" fill="none" stroke="' + stroke + '" stroke-width="' + (sw - 1) + '" stroke-linecap="round"/>';
      var bigX = '<line x1="16" y1="16" x2="104" y2="84" stroke="' + danger + '" stroke-width="' + sw + '" stroke-linecap="round"/>' +
                 '<line x1="104" y1="16" x2="16" y2="84" stroke="' + danger + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
      var ironBody = '<path d="M 26 28 L 80 28 C 88 28 92 34 94 46 L 98 72 L 18 72 C 20 52 38 44 66 44 L 93 44" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round"/>';
      var inner = '';

      if (symId === 'wash-40') {
        inner = tub + '<text x="60" y="66" text-anchor="middle" font-size="24" font-weight="800" fill="' + stroke + '">40°</text>';
      } else if (symId === 'wash-no') {
        inner = tub + bigX;
      } else if (symId === 'wash-hand') {
        inner = tub +
          '<path d="M 55 12 L 55 52 M 63 14 L 63 54 M 71 17 L 71 54 M 79 22 L 79 50" stroke="' + stroke + '" stroke-width="5.2" stroke-linecap="round"/>' +
          '<path d="M 46 34 L 55 48 C 57 58 78 58 80 46 L 80 34" fill="' + stroke + '"/>';
      } else if (symId === 'dryclean-p') {
        inner = '<circle cx="60" cy="50" r="34" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '"/>' +
                '<text x="60" y="61" text-anchor="middle" font-size="34" font-weight="800" fill="' + stroke + '">P</text>';
      } else if (symId === 'dryclean-no') {
        inner = '<circle cx="60" cy="50" r="34" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '"/>' + bigX;
      } else if (symId === 'dry-hang') {
        inner = '<rect x="26" y="16" width="68" height="68" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"/>' +
                '<path d="M 26 18 Q 60 46 94 18" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
      } else if (symId === 'dry-flat') {
        inner = '<rect x="26" y="16" width="68" height="68" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"/>' +
                '<line x1="40" y1="50" x2="80" y2="50" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
      } else if (symId === 'tumble-no') {
        inner = '<rect x="26" y="16" width="68" height="68" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '"/>' +
                '<circle cx="60" cy="50" r="32" fill="none" stroke="' + stroke + '" stroke-width="' + (sw - 0.8) + '"/>' + bigX;
      } else if (symId === 'bleach-ok') {
        inner = '<polygon points="60,16 100,82 20,82" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
      } else if (symId === 'bleach-no') {
        inner = '<polygon points="60,16 100,82 20,82" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"/>' + bigX;
      } else if (symId === 'iron-3') {
        inner = ironBody + '<circle cx="48" cy="59" r="4.5" fill="' + stroke + '"/><circle cx="62" cy="59" r="4.5" fill="' + stroke + '"/><circle cx="76" cy="59" r="4.5" fill="' + stroke + '"/>';
      } else if (symId === 'iron-2') {
        inner = ironBody + '<circle cx="53" cy="59" r="4.5" fill="' + stroke + '"/><circle cx="71" cy="59" r="4.5" fill="' + stroke + '"/>';
      } else if (symId === 'iron-1') {
        inner = ironBody + '<circle cx="62" cy="59" r="4.5" fill="' + stroke + '"/>';
      } else if (symId === 'iron-nosteam') {
        inner = '<path d="M 26 18 L 80 18 C 88 18 92 24 94 36 L 98 60 L 18 60 C 20 42 38 34 66 34 L 93 34" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round"/>' +
                '<line x1="46" y1="68" x2="36" y2="88" stroke="' + stroke + '" stroke-width="3.6" stroke-linecap="round"/>' +
                '<line x1="60" y1="68" x2="60" y2="90" stroke="' + stroke + '" stroke-width="3.6" stroke-linecap="round"/>' +
                '<line x1="74" y1="68" x2="84" y2="88" stroke="' + stroke + '" stroke-width="3.6" stroke-linecap="round"/>' +
                '<line x1="34" y1="68" x2="86" y2="89" stroke="' + danger + '" stroke-width="4" stroke-linecap="round"/>' +
                '<line x1="86" y1="68" x2="34" y2="89" stroke="' + danger + '" stroke-width="4" stroke-linecap="round"/>';
      } else if (symId === 'iron-no') {
        inner = ironBody + bigX;
      }

      return '<svg viewBox="0 0 120 100" class="' + (large ? 'w-44 h-36' : 'w-11 h-9') + '" aria-hidden="true">' + inner + '</svg>';
    }

    function startSymbolQuizQuestion(nextIdx) {
      var idx = typeof nextIdx === 'number' ? nextIdx : Math.floor(Math.random() * SYMBOLS.length);
      var pool = [idx];
      while (pool.length < 4) {
        var r = Math.floor(Math.random() * SYMBOLS.length);
        if (pool.indexOf(r) === -1) pool.push(r);
      }
      for (var i = pool.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
      }
      labState.symQuizIdx = idx;
      labState.symQuizChoices = pool;
      labState.symQuizPicked = -1;
    }

    function applyIdealPreset() {
      if (labState.body === 'short-full') {
        labState.pattern = 'v-stripe';
        labState.topColor = 'navy';
        labState.botColor = 'black';
      } else if (labState.body === 'tall-slim') {
        labState.pattern = 'h-stripe';
        labState.topColor = 'orange';
        labState.botColor = 'blue';
      } else {
        labState.pattern = 'plain-round';
        labState.topColor = 'yellow-l';
        labState.botColor = 'yellow-d';
      }
      if (labState.occasion === 'cold-rain') labState.fabric = 'len';
      else if (labState.occasion === 'hot-school') labState.fabric = 'blend';
      else labState.fabric = 'cotton';
    }

    function renderLab() {
      var headerBar =
        '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">' +
          '<div>' +
            '<div class="text-sm font-extrabold" style="color: var(--page-accent);">🧪 PHÒNG LAB TƯƠNG TÁC CHƯƠNG III · SPLIT-WORKBENCH</div>' +
            '<h2 class="text-xl sm:text-2xl font-extrabold">Phòng thử Phối Trang phục &amp; Máy Soi 15 Kí hiệu Giặt Là</h2>' +
          '</div>' +
          '<div class="khtn-seg-group" role="tablist" aria-label="Chọn trạm thí nghiệm Chương III">' +
            '<button type="button" data-lab-tab="outfit" class="khtn-seg-btn' + (labState.tab === 'outfit' ? ' is-active' : '') + '">👗 Phòng thử Phối đồ</button>' +
            '<button type="button" data-lab-tab="symbols" class="khtn-seg-btn' + (labState.tab === 'symbols' ? ' is-active' : '') + '">🏷️ Soi 15 Kí hiệu Giặt Là</button>' +
          '</div>' +
        '</div>';

      if (labState.tab === 'outfit') {
        var ev = evaluateOutfit();
        var warnHtml = ev.warnings.length
          ? '<div class="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-3 text-base text-rose-900 dark:text-rose-100 space-y-1">' +
              ev.warnings.map(function (w) { return '<p class="text-base">' + w + '</p>'; }).join('') +
            '</div>'
          : '<div class="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3 text-base text-emerald-900 dark:text-emerald-100"><strong>✅ Xuất sắc!</strong> Bộ trang phục tôn vóc dáng, hợp thời tiết và phối màu chuẩn nguyên tắc SGK!</div>';

        root.innerHTML =
          '<div class="khtn-surface p-4 sm:p-5">' +
            headerBar +
            '<div class="khtn-lab-split">' +
              '<div class="khtn-lab-stage">' +
                buildMannequinSvg(ev) +
                '<div class="w-full space-y-2">' +
                  warnHtml +
                  '<div class="khtn-lab-readout space-y-1">' +
                    '<div><strong>📏 Vóc dáng (' + ev.bodyScore + '/33đ):</strong> ' + ev.bodyMsg + '</div>' +
                    '<div><strong>🌤️ Thời tiết &amp; Vải (' + ev.weatherScore + '/33đ):</strong> ' + ev.weatherMsg + '</div>' +
                    '<div><strong>🎨 Phối màu (' + ev.colorEval.score + '/34đ):</strong> ' + ev.colorEval.label + ' — ' + ev.colorEval.detail + '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="khtn-lab-controls">' +
                '<div class="space-y-1.5">' +
                  '<div class="text-sm font-extrabold" style="color: var(--page-accent);">1. Chọn Vóc dáng</div>' +
                  '<div class="flex flex-wrap gap-2">' +
                    BODIES.map(function (b) {
                      return '<button type="button" data-outfit-body="' + b.id + '" class="toan-preset-btn' + (labState.body === b.id ? ' is-active' : '') + '">' + b.label + '</button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
                '<div class="space-y-1.5">' +
                  '<div class="text-sm font-extrabold" style="color: var(--page-accent);">2. Thời tiết &amp; Hoàn cảnh</div>' +
                  '<div class="flex flex-wrap gap-2">' +
                    OCCASIONS.map(function (o) {
                      return '<button type="button" data-outfit-occ="' + o.id + '" class="toan-preset-btn' + (labState.occasion === o.id ? ' is-active' : '') + '">' + o.label + '</button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
                '<div class="space-y-1.5">' +
                  '<div class="text-sm font-extrabold" style="color: var(--page-accent);">3. Hoạ tiết &amp; Kiểu cổ</div>' +
                  '<div class="flex flex-wrap gap-2">' +
                    PATTERNS.map(function (p) {
                      return '<button type="button" data-outfit-pat="' + p.id + '" class="toan-preset-btn' + (labState.pattern === p.id ? ' is-active' : '') + '">' + p.label + '</button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
                '<div class="space-y-1.5">' +
                  '<div class="text-sm font-extrabold" style="color: var(--page-accent);">4. Màu áo &amp; Màu quần</div>' +
                  '<div class="flex flex-wrap gap-1.5">' +
                    TOP_COLORS.map(function (c) {
                      return '<button type="button" data-outfit-top="' + c.id + '" class="toan-preset-btn' + (labState.topColor === c.id ? ' is-active' : '') + '"><span style="display:inline-block;width:12px;height:12px;border-radius:999px;background:' + c.hex + ';border:1px solid var(--border);vertical-align:middle;margin-right:4px;"></span>' + c.name + '</button>';
                    }).join('') +
                  '</div>' +
                  '<div class="flex flex-wrap gap-1.5 pt-1">' +
                    BOT_COLORS.map(function (c) {
                      return '<button type="button" data-outfit-bot="' + c.id + '" class="toan-preset-btn' + (labState.botColor === c.id ? ' is-active' : '') + '"><span style="display:inline-block;width:12px;height:12px;border-radius:999px;background:' + c.hex + ';border:1px solid var(--border);vertical-align:middle;margin-right:4px;"></span>Quần ' + c.name + '</button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
                '<div class="space-y-1.5">' +
                  '<div class="text-sm font-extrabold" style="color: var(--page-accent);">5. Chất liệu vải</div>' +
                  '<div class="flex flex-wrap gap-2">' +
                    FABRICS.map(function (f) {
                      return '<button type="button" data-outfit-fab="' + f.id + '" class="toan-preset-btn' + (labState.fabric === f.id ? ' is-active' : '') + '">' + f.label + '</button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
                '<button type="button" id="cn3IdealPresetBtn" class="khtn-cta min-h-[44px]">✨ Phối chuẩn 100đ cho vóc dáng &amp; hoàn cảnh này</button>' +
              '</div>' +
            '</div>' +
          '</div>';
      } else {
        /* Chế độ 2: Máy Soi 15 Kí hiệu Giặt Là */
        var curSym = SYMBOLS[labState.symQuizMode ? labState.symQuizIdx : labState.symIdx];
        var stageContent = '';
        var ctrlContent = '';

        if (!labState.symQuizMode) {
          stageContent =
            '<div class="w-full flex flex-wrap items-center justify-between gap-2">' +
              '<span class="text-sm font-extrabold" style="color: var(--page-accent);">Kí hiệu #' + curSym.num + '/15 · Nhóm ' + curSym.group + '</span>' +
              '<button type="button" id="cn3ToggleSymQuiz" class="khtn-cta min-h-[44px]">⚡ Bật Đố nhanh (Cảnh báo hỏng áo)</button>' +
            '</div>' +
            '<div class="khtn-surface p-5 rounded-2xl flex flex-col items-center gap-2 w-full" style="border: 2px solid var(--page-accent);">' +
              drawCareSymbolSvg(curSym.id, true) +
              '<div class="text-lg sm:text-xl font-extrabold text-center">' + curSym.meaning + '</div>' +
            '</div>' +
            '<div class="w-full khtn-lab-readout space-y-1.5">' +
              '<div><strong>👕 Thường gặp trên:</strong> ' + curSym.fabric + '</div>' +
              '<div><strong>⚠️ Nếu làm sai:</strong> ' + curSym.damage + '</div>' +
            '</div>';

          ctrlContent =
            '<div class="text-sm font-extrabold" style="color: var(--page-accent);">Chọn 1 trong 15 kí hiệu (Bảng 8.2 SGK) để soi chi tiết:</div>' +
            '<div class="grid grid-cols-3 sm:grid-cols-5 gap-2">' +
              SYMBOLS.map(function (s, idx) {
                var act = idx === labState.symIdx;
                return '<button type="button" data-sym-idx="' + idx + '" title="' + s.num + '. ' + s.meaning + '" aria-label="Kí hiệu ' + s.num + ': ' + s.meaning + '" class="toan-preset-btn flex flex-col items-center justify-center p-2' + (act ? ' is-active' : '') + '">' +
                  drawCareSymbolSvg(s.id, false) +
                  '<span class="text-sm font-bold khtn-nums">#' + s.num + '</span>' +
                '</button>';
              }).join('') +
            '</div>';
        } else {
          var picked = labState.symQuizPicked;
          var isAnswered = picked !== -1;
          var isCorrect = isAnswered && picked === labState.symQuizIdx;
          var letters = ['A', 'B', 'C', 'D'];

          stageContent =
            '<div class="w-full flex flex-wrap items-center justify-between gap-2">' +
              '<span class="text-sm font-extrabold" style="color: var(--page-accent);">⚡ Đố nhanh Bảng 8.2 · Chuỗi đúng: 🔥 ' + labState.symStreak + '</span>' +
              '<button type="button" id="cn3ToggleSymQuiz" class="khtn-cta-subtle min-h-[44px]">🔍 Quay lại Máy Soi</button>' +
            '</div>' +
            '<div class="khtn-surface p-5 rounded-2xl flex flex-col items-center gap-2 w-full" style="border: 2px solid ' + (isAnswered ? (isCorrect ? 'var(--ok)' : 'var(--active-beacon)') : 'var(--page-accent)') + ';">' +
              drawCareSymbolSvg(curSym.id, true) +
              '<div class="text-base font-bold khtn-muted">Kí hiệu trên nhãn áo này quy định điều gì?</div>' +
            '</div>' +
            (isAnswered
              ? (isCorrect
                ? '<div class="w-full rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3.5 text-base text-emerald-900 dark:text-emerald-100"><strong>✅ Chuẩn xác!</strong> ' + curSym.meaning + '. (Thường gặp ở: ' + curSym.fabric + ')</div>'
                : '<div class="w-full rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-3.5 text-base text-rose-900 dark:text-rose-100"><strong>🚨 CẢNH BÁO HỎNG ÁO!</strong> ' + curSym.damage + '<br><strong>Đáp án đúng:</strong> ' + curSym.meaning + '.</div>')
              : '<div class="w-full khtn-lab-readout">Chọn đúng ý nghĩa bên phải để bảo vệ chiếc áo không bị hỏng nhé!</div>');

          ctrlContent =
            '<div class="text-sm font-extrabold" style="color: var(--page-accent);">Chọn đáp án đúng cho kí hiệu bên trái:</div>' +
            '<div class="space-y-2">' +
              labState.symQuizChoices.map(function (choiceIdx, pos) {
                var s = SYMBOLS[choiceIdx];
                var cls = 'toan-exam-opt';
                if (isAnswered) {
                  if (choiceIdx === labState.symQuizIdx) cls += ' is-ok';
                  else if (choiceIdx === picked) cls += ' is-err';
                }
                return '<button type="button" ' + (isAnswered ? 'disabled ' : '') + 'data-sym-ans="' + choiceIdx + '" class="' + cls + '"><span class="font-extrabold">' + letters[pos] + '.</span><span>' + s.meaning + '</span></button>';
              }).join('') +
            '</div>' +
            (isAnswered ? '<button type="button" id="cn3NextSymQuiz" class="khtn-cta min-h-[44px]">👉 Soi kí hiệu tiếp theo →</button>' : '');
        }

        root.innerHTML =
          '<div class="khtn-surface p-4 sm:p-5">' +
            headerBar +
            '<div class="khtn-lab-split">' +
              '<div class="khtn-lab-stage">' + stageContent + '</div>' +
              '<div class="khtn-lab-controls">' + ctrlContent + '</div>' +
            '</div>' +
          '</div>';
      }

      /* Gắn sự kiện */
      root.querySelectorAll('[data-lab-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          labState.tab = btn.getAttribute('data-lab-tab');
          renderLab();
        });
      });
      root.querySelectorAll('[data-outfit-body]').forEach(function (btn) {
        btn.addEventListener('click', function () { labState.body = btn.getAttribute('data-outfit-body'); renderLab(); });
      });
      root.querySelectorAll('[data-outfit-occ]').forEach(function (btn) {
        btn.addEventListener('click', function () { labState.occasion = btn.getAttribute('data-outfit-occ'); renderLab(); });
      });
      root.querySelectorAll('[data-outfit-pat]').forEach(function (btn) {
        btn.addEventListener('click', function () { labState.pattern = btn.getAttribute('data-outfit-pat'); renderLab(); });
      });
      root.querySelectorAll('[data-outfit-top]').forEach(function (btn) {
        btn.addEventListener('click', function () { labState.topColor = btn.getAttribute('data-outfit-top'); renderLab(); });
      });
      root.querySelectorAll('[data-outfit-bot]').forEach(function (btn) {
        btn.addEventListener('click', function () { labState.botColor = btn.getAttribute('data-outfit-bot'); renderLab(); });
      });
      root.querySelectorAll('[data-outfit-fab]').forEach(function (btn) {
        btn.addEventListener('click', function () { labState.fabric = btn.getAttribute('data-outfit-fab'); renderLab(); });
      });

      var idealBtn = document.getElementById('cn3IdealPresetBtn');
      if (idealBtn) {
        idealBtn.addEventListener('click', function () { applyIdealPreset(); renderLab(); });
      }

      root.querySelectorAll('[data-sym-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          labState.symIdx = parseInt(btn.getAttribute('data-sym-idx'), 10);
          renderLab();
        });
      });

      var toggleQuiz = document.getElementById('cn3ToggleSymQuiz');
      if (toggleQuiz) {
        toggleQuiz.addEventListener('click', function () {
          labState.symQuizMode = !labState.symQuizMode;
          if (labState.symQuizMode) startSymbolQuizQuestion();
          renderLab();
        });
      }

      root.querySelectorAll('[data-sym-ans]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var chosen = parseInt(btn.getAttribute('data-sym-ans'), 10);
          labState.symQuizPicked = chosen;
          if (chosen === labState.symQuizIdx) labState.symStreak++;
          else labState.symStreak = 0;
          renderLab();
        });
      });

      var nextQ = document.getElementById('cn3NextSymQuiz');
      if (nextQ) {
        nextQ.addEventListener('click', function () {
          var nextIdx = (labState.symQuizIdx + 1 + Math.floor(Math.random() * 5)) % SYMBOLS.length;
          startSymbolQuizQuestion(nextIdx);
          renderLab();
        });
      }
    }

    renderLab();
  };
})();
