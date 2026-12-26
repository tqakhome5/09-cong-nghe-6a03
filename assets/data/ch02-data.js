/**
 * assets/data/ch02-data.js — Dữ liệu Chương II & Phòng Lab Tủ lạnh / Dinh dưỡng
 * Công nghệ 6 (Kết nối tri thức với cuộc sống) · Lớp 6A03 · Chuẩn sgk-to-web v4.3
 */
(function () {
  'use strict';

  window.CN6_CHAPTER_LESSONS = window.CN6_CHAPTER_LESSONS || {};
  window.CN6_LABS = window.CN6_LABS || {};

  /* =========================================================================
   * 1. DỮ LIỆU CHƯƠNG II: BẢO QUẢN VÀ CHẾ BIẾN THỰC PHẨM (BÀI 4–6)
   * ========================================================================= */
  window.CN6_CHAPTER_LESSONS.ch02 = {
    id: 'ch02',
    code: 'Chương II',
    title: 'Bảo quản và chế biến thực phẩm',
    principleTitle: 'Nguyên lý gốc Chương II — Ăn cân đối đủ nhóm chất, bảo quản chặn vi khuẩn, chế biến giữ trọn dinh dưỡng',
    principle:
      'Một bữa ăn khoẻ mạnh luôn dựa trên 3 trụ cột liên hoàn: <strong>chọn đủ 5 nhóm thực phẩm</strong> theo nhu cầu năng lượng (kcal), <strong>bảo quản đúng nhiệt độ/độ ẩm</strong> để chặn vi khuẩn xâm nhập, và <strong>chế biến đúng cách</strong> để giữ trọn dưỡng chất, đảm bảo an toàn vệ sinh thực phẩm.',
    ttsSummary:
      'Chương hai: Bảo quản và chế biến thực phẩm. Nguyên lý gốc gồm ba trụ cột: Một là ăn cân đối đủ năm nhóm chất dinh dưỡng gồm tinh bột đường xơ, chất đạm, chất béo, vitamin và chất khoáng cùng bốn thói quen ăn uống khoa học. Hai là bảo quản thực phẩm bằng làm lạnh từ một đến bảy độ C, đông lạnh dưới không độ C, làm khô hoặc ướp để ngăn vi khuẩn. Ba là chế biến có nhiệt như luộc, kho, nướng, rán và không nhiệt như trộn hỗn hợp, muối chua, đồng thời biết xây dựng thực đơn một bữa bằng một phần ba nhu cầu kilocalo cả ngày theo Tháp dinh dưỡng bảy tầng.',
    bridge: {
      prev: { label: 'Chương I · Nhà ở', href: 'chuong-01-nha-o.html' },
      next: { label: 'Chương III · Trang phục', href: 'chuong-03-trang-phuc-va-thoi-trang.html' },
      why: 'Từ khu vực bếp của ngôi nhà (Chương I), mình làm chủ dinh dưỡng, bảo quản và chế biến món ăn khoa học.'
    },

    /* 3 BÀI SGK — MỖI BÀI ĐỦ 5 MẢNH CHUẨN v4.3 */
    lessons: [
      /* ---------------- BÀI 4 ---------------- */
      {
        num: 'Bài 4',
        name: 'Thực phẩm và dinh dưỡng',
        pages: 'tr. 22–25',
        core:
          'Thực phẩm chia thành <strong>5 nhóm chất dinh dưỡng</strong> (Tinh bột–đường–xơ, Đạm, Béo, Vitamin, Chất khoáng). Ăn uống khoa học cần bữa ăn hợp lí, 3 bữa cách 4–5 giờ và uống 1,5–2 lít nước/ngày.',
        example:
          '<strong>Bữa cơm hợp lí:</strong> Cơm trắng (tinh bột) + thịt kho &amp; canh cua (đạm, béo) + rau mồng tơi, mướp, rau muống (chất xơ, vitamin, khoáng).',
        hook:
          'Cơ thể giống như một công trình đang lớn: <strong>Tinh bột &amp; Béo</strong> nạp xăng năng lượng, <strong>Chất đạm</strong> xây gạch cơ bắp, còn <strong>Vitamin &amp; Chất khoáng</strong> làm lá chắn miễn dịch — thiếu 1 nhóm là cơ thể mất cân bằng ngay!',
        whenUsed:
          'Phân loại thực phẩm vào đúng nhóm chất, ghép Vitamin A–E và Sắt/Calcium/Iodine với vai trò, đánh giá bữa ăn hợp lí và đề xuất thói quen ăn uống khoa học.',
        tts:
          'Bài 4: Thực phẩm và dinh dưỡng. Năm nhóm thực phẩm chính gồm: nhóm giàu tinh bột đường xơ cung cấp năng lượng chủ yếu và hỗ trợ tiêu hoá; nhóm giàu chất đạm cấu trúc cơ thể; nhóm giàu chất béo cung cấp năng lượng, lớp mỡ bảo vệ và chuyển hoá vitamin; nhóm giàu vitamin tăng miễn dịch; nhóm giàu chất khoáng phát triển xương, cơ bắp, hồng cầu. Bốn thói quen ăn uống khoa học là ăn đúng bữa ba bữa chính cách bốn đến năm giờ, ăn đúng cách nhai kĩ vui vẻ, đảm bảo an toàn vệ sinh thực phẩm và uống tối thiểu một phẩy năm đến hai lít nước mỗi ngày.',
        visualSvg:
          '<svg viewBox="0 0 360 210" class="w-full h-auto" role="img" aria-label="Sơ đồ 5 nhóm chất dinh dưỡng và nhịp 3 bữa ăn khoa học">' +
            '<rect x="6" y="6" width="348" height="198" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.2"/>' +
            '<text x="180" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">5 NHÓM CHẤT &amp; NHỊP ĂN KHOA HỌC</text>' +
            /* 5 viên nhóm chất */
            '<rect x="16" y="36" width="102" height="44" rx="10" fill="var(--surface)" stroke="var(--sub-ly)" stroke-width="1.5"/>' +
            '<text x="67" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">🍚 Tinh bột·Xơ</text>' +
            '<text x="67" y="70" text-anchor="middle" font-size="10" fill="var(--muted)">Năng lượng chính</text>' +
            '<rect x="129" y="36" width="102" height="44" rx="10" fill="var(--surface)" stroke="var(--active-beacon)" stroke-width="1.5"/>' +
            '<text x="180" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">🥩 Chất đạm</text>' +
            '<text x="180" y="70" text-anchor="middle" font-size="10" fill="var(--muted)">Xây cấu trúc cơ thể</text>' +
            '<rect x="242" y="36" width="102" height="44" rx="10" fill="var(--surface)" stroke="var(--cn-ch4)" stroke-width="1.5"/>' +
            '<text x="293" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">🧈 Chất béo</text>' +
            '<text x="293" y="70" text-anchor="middle" font-size="10" fill="var(--muted)">Mỡ bảo vệ·Vitamin</text>' +
            '<rect x="52" y="90" width="120" height="44" rx="10" fill="var(--surface)" stroke="var(--cn-ch2)" stroke-width="1.5"/>' +
            '<text x="112" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">🥦 Vitamin A–E</text>' +
            '<text x="112" y="124" text-anchor="middle" font-size="10" fill="var(--muted)">Tăng hệ miễn dịch</text>' +
            '<rect x="188" y="90" width="120" height="44" rx="10" fill="var(--surface)" stroke="var(--cn-ch1)" stroke-width="1.5"/>' +
            '<text x="248" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">🥛 Chất khoáng</text>' +
            '<text x="248" y="124" text-anchor="middle" font-size="10" fill="var(--muted)">Sắt · Calcium · Iodine</text>' +
            /* Thanh nhịp 3 bữa + nước */
            '<line x1="24" y1="148" x2="336" y2="148" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4 3"/>' +
            '<rect x="16" y="158" width="212" height="34" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.2"/>' +
            '<text x="122" y="179" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">☀️ Sáng★ → 4–5h → Trưa → 4–5h → Tối</text>' +
            '<rect x="238" y="158" width="106" height="34" rx="9" fill="var(--cn-ch1-soft)" stroke="var(--cn-ch1)" stroke-width="1.2"/>' +
            '<text x="291" y="179" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">💧 1,5–2 L/ngày</text>' +
          '</svg>',
        points: [
          {
            label: '3 nhóm sinh năng lượng & xây dựng cơ thể',
            body:
              '<strong>1) Tinh bột, đường, xơ (carbohydrate):</strong> ngũ cốc, bánh mì, khoai, mật ong, rau xanh → năng lượng chủ yếu &amp; hỗ trợ tiêu hoá. <em>Ngũ cốc</em> là tên gọi chung các cây có hạt làm lương thực (xưa gồm kê, đậu, ngô, lúa nếp, lúa tẻ). <strong>2) Chất đạm (protein):</strong> thịt nạc, cá, tôm, trứng, sữa, đậu, lạc, vừng → cấu trúc cơ thể. <strong>3) Chất béo (lipid):</strong> mỡ, dầu thực vật, bơ → cấp năng lượng, tạo lớp mỡ bảo vệ dưới da, chuyển hoá một số vitamin.'
          },
          {
            label: 'Bảng 4.1 — 5 loại Vitamin chủ yếu (tăng miễn dịch)',
            body:
              '<strong>Vitamin A</strong> (trứng, bơ, dầu cá, cà rốt, ớt chuông) → sáng mắt, chậm lão hoá. <strong>Vitamin B</strong> (ngũ cốc, thịt, gan, cá, sữa) → kích thích ăn uống, phát triển thần kinh. <strong>Vitamin C</strong> (cam, bưởi, chanh, rau xanh) → bền thành mạch, chậm lão hoá. <strong>Vitamin D</strong> (bơ, sữa, trứng, dầu cá, nấm) → cùng calcium phát triển xương. <strong>Vitamin E</strong> (gan, hạt họ Đậu nảy mầm, dầu thực vật) → tốt cho da, bảo vệ tế bào.'
          },
          {
            label: 'Bảng 4.2 — 3 Chất khoáng thiết yếu (mineral)',
            body:
              '<strong>Sắt</strong> (thịt, cá, gan, trứng, đậu) → cấu tạo hồng cầu trong máu. <strong>Calcium</strong> (sữa, trứng, hải sản, rau xanh) → xương và răng chắc khoẻ. <strong>Iodine</strong> (hải sản, rong biển, muối bổ sung iodine) → cấu tạo hormone tuyến giáp, phòng bệnh bướu cổ.'
          },
          {
            label: 'Bữa ăn hợp lí, 4 thói quen khoa học & Nghề nghiệp',
            body:
              '<strong>Bữa ăn hợp lí:</strong> kết hợp đa dạng thực phẩm theo tỉ lệ thích hợp. <strong>4 thói quen:</strong> (1) Ăn đúng bữa: 3 bữa chính cách 4–5 giờ, <strong>bữa sáng quan trọng nhất</strong>; (2) Ăn đúng cách: tập trung, nhai kĩ, vui vẻ, không xem TV; (3) Đảm bảo ATVSTP; (4) Uống tối thiểu <strong>1,5–2 lít nước/ngày</strong>. <strong>Nghề nghiệp:</strong> <em>Chuyên gia dinh dưỡng</em> làm tại bệnh viện, phòng khám y tế cộng đồng.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Phân loại thực phẩm theo Hình 4.2 (SGK tr. 23)',
            problem: 'Sắp xếp 8 thực phẩm sau vào đúng 3 nhóm (Tinh bột–đường–xơ · Chất đạm · Chất béo): Tôm, thịt bò, mật ong, ngô, bơ, rau bắp cải, gạo tẻ, mỡ lợn.',
            hint: 'Xác định chất chiếm ưu thế: đồ ngọt/hạt lương thực/rau vào carbohydrate; thịt/hải sản vào đạm; dầu/mỡ/bơ vào chất béo.',
            steps: [
              '<strong>Bước 1 — Nhóm giàu tinh bột, đường và chất xơ:</strong> Ngô, gạo tẻ (tinh bột), mật ong (chất đường), rau bắp cải (chất xơ).',
              '<strong>Bước 2 — Nhóm giàu chất đạm:</strong> Tôm, thịt bò (thực phẩm động vật giàu protein xây cơ thể).',
              '<strong>Bước 3 — Nhóm giàu chất béo:</strong> Bơ, mỡ lợn (cung cấp lipid và giúp chuyển hoá vitamin).'
            ]
          },
          {
            type: 'Dạng 2 · Đánh giá Bữa ăn hợp lí (SGK tr. 25)',
            problem: 'Giữa Bữa 1 (cơm, rau muống xào, mướp xào giá, canh cà rốt su hào), Bữa 2 (cơm, trứng rán, canh cá chua, tôm rang) và Bữa 3 (cơm, thịt kho, canh cua mồng tơi mướp, rau muống xào, cà muối), bữa nào hợp lí nhất?',
            hint: 'Kiểm tra đủ bộ khung: Tinh bột + Chất đạm + Chất béo + Rau xanh (chất xơ, vitamin, khoáng).',
            steps: [
              '<strong>Bước 1 — Soi Bữa 1 &amp; Bữa 2:</strong> Bữa 1 chỉ có tinh bột và rau củ nên <em>thiếu chất đạm</em>. Bữa 2 nhiều đạm (trứng, cá, tôm) nhưng <em>thiếu rau xanh/chất xơ</em>.',
              '<strong>Bước 2 — Chốt Bữa 3 hợp lí nhất:</strong> Kết hợp hài hoà cơm trắng (tinh bột), thịt kho &amp; canh cua (đạm, béo, calcium), rau muống &amp; mồng tơi mướp (chất xơ, vitamin).'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Nhầm vai trò Vitamin D với Calcium & Sắt',
            wrong: 'Nghĩ uống mỗi sữa có Calcium là đủ phát triển xương, hoặc nhầm Iodine tạo hồng cầu.',
            right: '<strong>Vitamin D</strong> đi cặp với <strong>Calcium</strong> giúp xương phát triển; <strong>Sắt</strong> tạo hồng cầu; còn <strong>Iodine</strong> tạo hormone tuyến giáp phòng bướu cổ.'
          },
          {
            title: 'Bỏ bữa sáng hoặc vừa ăn vừa xem điện thoại/TV',
            wrong: 'Nghĩ nhịn bữa sáng rồi trưa ăn bù cho khoẻ, vừa ăn vừa xem phim cho nhanh hết bát.',
            right: '<strong>Bữa sáng là quan trọng nhất</strong>; 3 bữa cách đều 4–5 giờ; tập trung nhai kĩ để hệ tiêu hoá hoạt động hiệu quả và hấp thu tốt.'
          }
        ],
        quickCheck: [
          {
            q: 'Loại chất khoáng nào tham gia cấu tạo hormone tuyến giáp, giúp phòng tránh bệnh bướu cổ?',
            opts: ['Sắt', 'Calcium', 'Iodine', 'Vitamin C'],
            ans: 2,
            exp: 'Theo Bảng 4.2 SGK, Iodine (có trong hải sản, rong biển, muối bổ sung iodine) cấu tạo hormone tuyến giáp, phòng bệnh bướu cổ.'
          },
          {
            q: 'Nhóm thực phẩm nào cung cấp năng lượng chủ yếu cho mọi hoạt động và hỗ trợ hệ tiêu hoá?',
            opts: ['Nhóm giàu chất đạm', 'Nhóm giàu tinh bột, chất đường và chất xơ', 'Nhóm giàu vitamin', 'Nhóm giàu chất khoáng'],
            ans: 1,
            exp: 'Carbohydrate gồm tinh bột, chất đường (năng lượng chủ yếu) và chất xơ (hỗ trợ hệ tiêu hoá).'
          },
          {
            q: 'Theo thói quen ăn uống khoa học, các bữa ăn chính nên cách nhau bao lâu và cần tối thiểu bao nhiêu nước/ngày?',
            opts: ['2–3 giờ · 0,5–1 lít nước', '4–5 giờ · 1,5–2 lít nước', '6–8 giờ · 1 lít nước', '1–2 giờ · 3–4 lít nước'],
            ans: 1,
            exp: 'Ba bữa chính (sáng quan trọng nhất) cách nhau khoảng 4–5 giờ; nhu cầu nước tối thiểu mỗi ngày là 1,5–2 lít.'
          }
        ]
      },

      /* ---------------- BÀI 5 ---------------- */
      {
        num: 'Bài 5',
        name: 'Phương pháp bảo quản và chế biến thực phẩm',
        pages: 'tr. 26–32',
        core:
          '<strong>Bảo quản</strong> (làm lạnh 1–7°C, đông lạnh dưới 0°C, làm khô, ướp) kéo dài thời gian dùng; <strong>Chế biến</strong> gồm 4 cách có nhiệt (luộc, kho, nướng, rán) và 2 cách không nhiệt (trộn hỗn hợp, muối chua).',
        example:
          '<strong>Nộm rau muống tôm thịt:</strong> Rau muống chẻ sợi ngâm nước muối loãng 20–25 phút, trộn nước mắm chua ngọt cùng tôm thịt luộc chín — giữ giòn xanh và vitamin.',
        hook:
          'Vi khuẩn thích <strong>ấm + ẩm</strong>: muốn <strong>bảo quản</strong> thì hạ lạnh, rút nước hoặc ướp muối để khoá vi khuẩn; muốn <strong>chế biến</strong> ngon–lành thì chọn nhiệt vừa phải, hạn chế rán nướng cháy khét và luôn tách riêng đồ sống – chín!',
        whenUsed:
          'Chọn phương pháp bảo quản theo thời gian sử dụng, phân tích ưu–hạn chế của 6 cách chế biến, nêu quy trình thực hành Salad/Nộm và biện pháp ATVSTP.',
        tts:
          'Bài 5: Phương pháp bảo quản và chế biến thực phẩm. Bảo quản giúp kéo dài thời gian sử dụng mà vẫn giữ chất dinh dưỡng, gồm ba phương pháp phổ biến: làm lạnh từ một đến bảy độ C dùng ba đến bảy ngày và đông lạnh dưới không độ C dùng vài tuần đến vài tháng; làm khô bằng phơi nắng hoặc sấy; ướp muối cho thịt cá. Chế biến có sử dụng nhiệt gồm luộc, kho, nướng, rán; không sử dụng nhiệt gồm trộn hỗn hợp và muối chua. Luôn rửa tay sạch, che đậy thức ăn và dùng riêng dao thớt cho thực phẩm sống và chín.',
        visualSvg:
          '<svg viewBox="0 0 360 210" class="w-full h-auto" role="img" aria-label="Sơ đồ 2 nhánh Bảo quản và Chế biến thực phẩm">' +
            '<rect x="6" y="6" width="348" height="198" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.2"/>' +
            /* Nhánh trái: Bảo quản */
            '<rect x="16" y="18" width="156" height="174" rx="12" fill="var(--surface)" stroke="var(--cn-ch1)" stroke-width="1.5"/>' +
            '<text x="94" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cn-ch1)">🧊 BẢO QUẢN</text>' +
            '<text x="94" y="53" text-anchor="middle" font-size="10" fill="var(--muted)">Chặn vi khuẩn · Dùng lâu</text>' +
            '<rect x="26" y="64" width="136" height="34" rx="8" fill="var(--cn-ch1-soft)"/>' +
            '<text x="94" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Làm lạnh: 1–7°C</text>' +
            '<text x="94" y="92" text-anchor="middle" font-size="10" fill="var(--muted)">3–7 ngày (tủ mát)</text>' +
            '<rect x="26" y="105" width="136" height="34" rx="8" fill="var(--cn-ch1-soft)"/>' +
            '<text x="94" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Đông lạnh: &lt; 0°C</text>' +
            '<text x="94" y="133" text-anchor="middle" font-size="10" fill="var(--muted)">Vài tuần – vài tháng</text>' +
            '<rect x="26" y="146" width="136" height="36" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
            '<text x="94" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">☀️ Làm khô · 🧂 Ướp</text>' +
            '<text x="94" y="175" text-anchor="middle" font-size="10" fill="var(--muted)">Rút nước · Ướp muối</text>' +
            /* Nhánh phải: Chế biến */
            '<rect x="188" y="18" width="156" height="174" rx="12" fill="var(--surface)" stroke="var(--cn-ch2)" stroke-width="1.5"/>' +
            '<text x="266" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cn-ch2)">🍳 CHẾ BIẾN</text>' +
            '<text x="266" y="53" text-anchor="middle" font-size="10" fill="var(--muted)">Ngon · Đa dạng · Giữ chất</text>' +
            '<rect x="198" y="64" width="136" height="54" rx="8" fill="var(--cn-ch4-soft)"/>' +
            '<text x="266" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="var(--cn-ch4)">🔥 Có nhiệt (4 cách)</text>' +
            '<text x="266" y="96" text-anchor="middle" font-size="10.5" fill="var(--ink)">Luộc · Kho · Nướng · Rán</text>' +
            '<text x="266" y="111" text-anchor="middle" font-size="10" fill="var(--muted)">Hạn chế rán/nướng nhiều</text>' +
            '<rect x="198" y="126" width="136" height="56" rx="8" fill="var(--cn-ch2-soft)"/>' +
            '<text x="266" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="var(--cn-ch2)">🥗 Không nhiệt (2 cách)</text>' +
            '<text x="266" y="158" text-anchor="middle" font-size="10.5" fill="var(--ink)">Trộn hỗn hợp · Muối chua</text>' +
            '<text x="266" y="173" text-anchor="middle" font-size="10" fill="var(--muted)">Giữ vitamin · Chú ý ATVSTP</text>' +
          '</svg>',
        points: [
          {
            label: 'Bảo quản vs Chế biến & 4 dấu hiệu Thực phẩm an toàn',
            body:
              '<strong>Bảo quản:</strong> kéo dài thời gian sử dụng, giữ chất lượng. <strong>Chế biến:</strong> tạo món ăn đủ chất, đa dạng, hấp dẫn. <strong>ATVSTP:</strong> giữ sạch, che đậy, rửa tay, tách riêng đồ sống–chín &amp; dao thớt riêng. <strong>Nhận biết an toàn:</strong> Thịt (hồng, đàn hồi, thớ chắc, không mùi lạ); Rau củ quả (tươi, nguyên vỏ, không giập, không mọc mầm); Đồ hộp (rõ cơ sở SX, còn hạn); Hải sản (tươi sống, mùi tanh tự nhiên).'
          },
          {
            label: '3 phương pháp Bảo quản thực phẩm phổ biến',
            body:
              '<strong>1) Làm lạnh &amp; Đông lạnh:</strong> nhiệt độ thấp ngăn vi khuẩn — <em>Làm lạnh</em> <strong>1–7°C</strong> (3–7 ngày: thịt, cá, rau củ, trái cây); <em>Đông lạnh</em> <strong>&lt; 0°C</strong> (vài tuần – vài tháng: thịt, cá). <strong>2) Làm khô:</strong> phơi nắng/sấy làm bay hơi nước (nông sản, thuỷ–hải sản). <strong>3) Ướp:</strong> trộn chất an toàn (phổ biến là muối) diệt &amp; ngăn vi khuẩn (thịt, cá).'
          },
          {
            label: '6 phương pháp Chế biến (Ưu điểm & Hạn chế chuẩn SGK)',
            body:
              '<strong>Có nhiệt:</strong> <em>Luộc</em> (đơn giản / vitamin tan trong nước); <em>Kho</em> (mềm, đậm đà / tốn thời gian); <em>Nướng</em> (hấp dẫn / dễ cháy biến chất); <em>Rán</em> (giòn ngậy / nhiều chất béo). Ăn nhiều rán–nướng tăng nguy cơ béo phì, tim mạch, tiểu đường, ung thư tiêu hoá. <strong>Không nhiệt:</strong> <em>Trộn hỗn hợp</em> (giữ màu, mùi vị, dưỡng chất / cầu kì ATVSTP); <em>Muối chua</em> (kích thích vị giác / nhiều muối, quá chua hại dạ dày).'
          },
          {
            label: 'Quy trình thực hành 3 bước (Salad & Nộm) & Nghề Đầu bếp',
            body:
              '<strong>Salad hoa quả (3–4 người):</strong> B1 Sơ chế trái cây &amp; xà lách → B2 Trộn sốt (sữa đặc 40 g, mật ong, mayonnaise 50 g, đường, nước cốt chanh) với hoa quả → B3 Trình bày không nát. <strong>Nộm rau muống tôm thịt:</strong> B1 Sơ chế (rau muống chẻ ngâm nước muối loãng 20–25 phút, tôm thịt luộc) → B2 Pha nước sốt chua cay mặn ngọt → B3 Trình bày, rắc lạc hành phi &amp; rải sốt. <strong>Đầu bếp:</strong> cần tỉ mỉ, kiên nhẫn, khéo léo.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Chọn phương pháp bảo quản đúng bối cảnh',
            problem: 'Mẹ mới đi chợ mua: (a) 1 kg thịt lợn định ăn dần trong 2 tuần, (b) 1 bó rau cải ăn trong 3 ngày, (c) 2 kg cá nục đánh bắt ở biển muốn gửi xa đi tỉnh khác. Hãy chọn cách bảo quản phù hợp nhất.',
            hint: 'Dựa vào thời gian dự trữ (3–7 ngày vs vài tuần) và điều kiện vận chuyển không có điện.',
            steps: [
              '<strong>Bước 1 — Thịt lợn dùng trong 2 tuần:</strong> Chọn <strong>đông lạnh (&lt; 0°C)</strong> trong ngăn đông tủ lạnh, chia hộp nhỏ đậy kín để dùng dần từ vài tuần đến vài tháng.',
              '<strong>Bước 2 — Rau cải dùng trong 3 ngày:</strong> Chọn <strong>làm lạnh (1–7°C)</strong> ở ngăn rau củ tủ lạnh (giữ tươi 3–7 ngày, không bỏ ngăn đông vì rau sẽ đóng băng dập nát).',
              '<strong>Bước 3 — Cá nục gửi đi xa không tủ lạnh:</strong> Chọn <strong>làm khô</strong> (phơi/sấy) hoặc <strong>ướp muối</strong> để rút ẩm/ngăn vi khuẩn phát triển.'
            ]
          },
          {
            type: 'Dạng 2 · Nhận diện cách chế biến & đề xuất thay đổi lành mạnh',
            problem: 'Thực đơn nhà bạn Minh 4 buổi tối liên tiếp đều có gà rán, khoai tây chiên và thịt ba chỉ nướng than. Nhận xét và tư vấn giúp Minh.',
            hint: 'Nhớ cảnh báo của chuyên gia dinh dưỡng (SGK tr. 29) về món rán và món nướng.',
            steps: [
              '<strong>Bước 1 — Phân tích hạn chế:</strong> Rán (nhiều chất béo) và nướng (dễ cháy, biến chất) lặp liên tục làm tăng nguy cơ <strong>béo phì, tim mạch, tiểu đường</strong> và <strong>ung thư đường tiêu hoá, dạ dày</strong>.',
              '<strong>Bước 2 — Đề xuất điều chỉnh:</strong> Xen kẽ các món <strong>luộc</strong> (gà luộc, rau củ luộc), <strong>kho</strong> (cá kho) và món không nhiệt như <strong>trộn hỗn hợp</strong> (salad rau quả, nộm) để giữ vitamin và giảm dầu mỡ.'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Nhầm nhiệt độ Làm lạnh và Đông lạnh',
            wrong: 'Nghĩ làm lạnh trong tủ mát là 0°C hoặc để rau xanh vào ngăn đông cho tươi lâu hơn.',
            right: '<strong>Làm lạnh: 1–7°C</strong> (3–7 ngày, phù hợp rau củ, đồ ăn ngắn ngày). <strong>Đông lạnh: &lt; 0°C</strong> (vài tuần–vài tháng, dành cho thịt, cá).'
          },
          {
            title: 'Dùng chung 1 thớt cho thịt sống và thịt luộc chín',
            wrong: 'Rửa qua nước lã rồi thái ngay thịt chín trên thớt vừa thái thịt sống để tiết kiệm thời gian.',
            right: 'Vi khuẩn từ thực phẩm sống dễ nhiễm chéo sang đồ chín! Luôn <strong>dùng riêng dao, thớt</strong> và để riêng thực phẩm sống với chín.'
          }
        ],
        quickCheck: [
          {
            q: 'Khoảng nhiệt độ và thời gian phù hợp của phương pháp bảo quản làm lạnh là gì?',
            opts: ['Dưới 0°C · vài tuần đến vài tháng', '1°C đến 7°C · 3 đến 7 ngày', '10°C đến 15°C · 1 tháng', '18°C đến 22°C · 3 đến 7 ngày'],
            ans: 1,
            exp: 'Làm lạnh giữ thực phẩm ở 1–7°C trong thời gian ngắn 3–7 ngày; dưới 0°C là đông lạnh.'
          },
          {
            q: 'Phương pháp chế biến nào giữ nguyên màu sắc, mùi vị và chất dinh dưỡng nhưng đòi hỏi cầu kì về ATVSTP?',
            opts: ['Rán (chiên)', 'Nướng', 'Trộn hỗn hợp', 'Kho'],
            ans: 2,
            exp: 'Trộn hỗn hợp (salad, nộm) không dùng nhiệt nên giữ trọn màu sắc và dưỡng chất, nhưng cần chọn và sơ chế thật sạch để đảm bảo ATVSTP.'
          },
          {
            q: 'Khi thực hành làm nộm rau muống tôm thịt, rau muống chẻ sợi cần ngâm trong nước muối loãng bao lâu?',
            opts: ['2 – 5 phút', '20 – 25 phút', '1 – 2 giờ', 'Không cần ngâm nước'],
            ans: 1,
            exp: 'Theo quy trình thực hành SGK tr. 32, rau muống chẻ sợi được ngâm nước muối loãng 20–25 phút rồi vớt ráo để sạch, giòn và giữ màu xanh.'
          }
        ]
      },

      /* ---------------- BÀI 6 ---------------- */
      {
        num: 'Bài 6',
        name: 'Dự án: Bữa ăn kết nối yêu thương',
        pages: 'tr. 33–37',
        core:
          'Năng lượng bữa ăn đo bằng <strong>kilocalo (kcal)</strong>; nhu cầu <strong>1 bữa = 1/3 cả ngày</strong>. Xây dựng thực đơn qua <strong>5 bước</strong> dựa vào Bảng 6.1, Bảng 6.2 và <strong>Tháp dinh dưỡng 7 tầng</strong>.',
        example:
          '<strong>Gia đình tổng nhu cầu 8781 kcal/ngày:</strong> Nhu cầu 1 bữa = 8781 : 3 = <strong>2927 kcal</strong>, kết hợp đủ 6 phần: cơm, món mặn, món rau, món canh, nước chấm, trái cây.',
        hook:
          'Lập thực đơn gia đình giống như <strong>xây kim tự tháp 7 tầng</strong>: đáy vững chắc là cơm–rau–quả ăn đủ, tầng giữa đạm ăn vừa phải, đỉnh chóp muối–đường ăn hạn chế — rồi chia đúng <strong>1/3 tổng kcal ngày</strong> cho 1 bữa!',
        whenUsed:
          'Tra Bảng 6.1 tính nhu cầu kcal của gia đình, áp dụng công thức 1/3 ngày, chọn món theo Bảng 6.2, trình bày 5 bước lập thực đơn và đọc định lượng Tháp 7 tầng.',
        tts:
          'Bài 6: Dự án Bữa ăn kết nối yêu thương. Kilocalo viết tắt là kcal, là đơn vị đo năng lượng. Nhu cầu dinh dưỡng một bữa ăn gia đình giả định bằng một phần ba tổng nhu cầu cả ngày theo Bảng sáu chấm một. Thực đơn bữa cơm gồm sáu thành phần: cơm, món mặn, món rau, món canh, nước chấm và hoa quả tráng miệng, xây dựng qua năm bước. Tháp dinh dưỡng cân đối bảy tầng cho một người trong một tháng đi từ đỉnh ăn hạn chế là muối dưới ba trăm gam, đường dưới năm trăm gam, dầu mỡ sáu trăm gam, đạm vừa phải, đến đáy ăn đủ là quả chín, mười ki lô gam rau và trung bình mười hai ki lô gam lương thực.',
        visualSvg:
          '<svg viewBox="0 0 360 210" class="w-full h-auto" role="img" aria-label="Tháp dinh dưỡng cân đối 7 tầng theo Hình 6.3 SGK">' +
            '<rect x="6" y="6" width="348" height="198" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.2"/>' +
            '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">THÁP DINH DƯỠNG 7 TẦNG (1 NGƯỜI / THÁNG)</text>' +
            /* 7 tầng tam giác cân từ đỉnh (y=30) xuống đáy (y=192) */
            '<polygon points="180,30 156,52 204,52" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.2"/>' +
            '<text x="180" y="47" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991B1B">Muối</text>' +
            '<text x="215" y="46" font-size="9.5" font-weight="700" fill="var(--ink)">1. Hạn chế (&lt;300g)</text>' +

            '<polygon points="156,52 136,74 224,74 204,52" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.2"/>' +
            '<text x="180" y="67" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9A3412">Đường</text>' +
            '<text x="233" y="67" font-size="9.5" font-weight="700" fill="var(--ink)">2. Ăn ít (&lt;500g)</text>' +

            '<polygon points="136,74 116,96 244,96 224,74" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>' +
            '<text x="180" y="89" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400E">Dầu · Mỡ · Lạc</text>' +
            '<text x="251" y="89" font-size="9.5" font-weight="700" fill="var(--ink)">3. Có mức độ (600g)</text>' +

            '<polygon points="116,96 96,120 264,120 244,96" fill="#FCE7F3" stroke="#DB2777" stroke-width="1.2"/>' +
            '<text x="180" y="112" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9D174D">Thịt · Cá · Sữa · Đậu</text>' +
            '<text x="14" y="112" font-size="9.5" font-weight="700" fill="var(--ink)">4. Vừa phải</text>' +

            '<polygon points="96,120 76,144 284,144 264,120" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.2"/>' +
            '<text x="180" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">🍎 Quả chín (theo khả năng)</text>' +

            '<polygon points="76,144 56,168 304,168 284,144" fill="#BBF7D0" stroke="#15803D" stroke-width="1.2"/>' +
            '<text x="180" y="160" text-anchor="middle" font-size="10" font-weight="800" fill="#14532D">🥬 Rau củ xanh — Ăn đủ (10 kg)</text>' +

            '<polygon points="56,168 36,194 324,194 304,168" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.2"/>' +
            '<text x="180" y="185" text-anchor="middle" font-size="10" font-weight="800" fill="#075985">🍚 Lương thực — Ăn đủ (TB 12 kg)</text>' +
          '</svg>',
        points: [
          {
            label: 'Đơn vị Kilocalo (kcal) & Công thức 1 bữa ăn',
            body:
              '<strong>Kilocalo (kcal)</strong> là đơn vị đo lường năng lượng thực phẩm. Nhu cầu năng lượng của một bữa ăn gia đình được tính giả định bằng <strong>1/3 tổng nhu cầu dinh dưỡng cả ngày</strong> của tất cả thành viên (tra độ tuổi &amp; giới tính trong <strong>Bảng 6.1</strong>).'
          },
          {
            label: 'Cấu trúc bữa cơm & 5 bước xây dựng thực đơn',
            body:
              '<strong>6 phần bữa cơm hằng ngày:</strong> Cơm · Món mặn · Món rau · Món canh · Nước chấm · Hoa quả tráng miệng. <strong>5 bước lập thực đơn:</strong> (1) Lựa chọn các món ăn → (2) Ước lượng khối lượng mỗi món → (3) Tính tổng giá trị dinh dưỡng (theo Bảng 6.2) → (4) Điều chỉnh khối lượng cho khớp nhu cầu gia đình → (5) Hoàn thiện thực đơn.'
          },
          {
            label: 'Mốc năng lượng chuẩn cần nhớ (Bảng 6.1 & Bảng 6.2)',
            body:
              '<strong>Bảng 6.1 (kcal/ngày):</strong> 7–9 tuổi: 1825 · 10–12 tuổi: Nam 2110 / Nữ 2010 · 31–60 tuổi: Nam 2634 / Nữ 2212 · &gt;60 tuổi: Nam 2128 / Nữ 1962. <strong>Bảng 6.2 (kcal/100 g món):</strong> Cơm trắng (gạo 100 g): 344 · Thịt kho trứng: 252 · Sườn rang: 272 · Cá chuối kho: 162 · Canh rau ngót: 116 · Rau muống luộc: 23 · Đu đủ: 35 · Dưa hấu: 16.'
          },
          {
            label: 'Tháp dinh dưỡng cân đối 7 tầng (1 người / 1 tháng)',
            body:
              'Từ đỉnh xuống đáy: <strong>T1 Hạn chế:</strong> Muối (&lt;300 g) · <strong>T2 Ăn ít:</strong> Đường (&lt;500 g) · <strong>T3 Có mức độ:</strong> Dầu, mỡ, vừng, lạc (600 g) · <strong>T4 Vừa phải:</strong> 1,5 kg thịt, 2 kg thuỷ sản, 2–3 kg đậu phụ, trứng, sữa · <strong>T5 Ăn đủ:</strong> Quả chín · <strong>T6 Ăn đủ:</strong> 10 kg rau · <strong>T7 Đáy (Ăn đủ):</strong> TB 12 kg lương thực.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Tính nhu cầu kcal cho 1 bữa ăn (Bảng 6.1)',
            problem: 'Một gia đình gồm 3 người: Bố 35 tuổi, Mẹ 34 tuổi và Khải (Nam, 11 tuổi). Tính tổng nhu cầu năng lượng cho 1 bữa trưa của cả nhà.',
            hint: 'Tra từng người theo nhóm tuổi & giới tính ở Bảng 6.1, cộng tổng ngày rồi chia 3.',
            steps: [
              '<strong>Bước 1 — Tra Bảng 6.1:</strong> Bố (Nam 31–60 tuổi) = <strong>2634 kcal</strong>; Mẹ (Nữ 31–60 tuổi) = <strong>2212 kcal</strong>; Khải (Nam 10–12 tuổi) = <strong>2110 kcal</strong>.',
              '<strong>Bước 2 — Tổng nhu cầu 1 ngày:</strong> 2634 + 2212 + 2110 = <strong>6956 kcal</strong>.',
              '<strong>Bước 3 — Nhu cầu 1 bữa (= 1/3 ngày):</strong> 6956 : 3 ≈ <strong>2319 kcal</strong>.'
            ]
          },
          {
            type: 'Dạng 2 · Tính năng lượng 1 món ăn từ Bảng 6.2',
            problem: 'Bữa tối mẹ nấu 300 g gạo (cơm trắng), 200 g thịt kho trứng và 200 g rau muống luộc. Tính tổng kcal của 3 món này.',
            hint: 'Bảng 6.2 cho năng lượng trên 100 g, nên khối lượng 300 g sẽ nhân 3, 200 g nhân 2.',
            steps: [
              '<strong>Bước 1 — Cơm trắng (300 g gạo):</strong> 3 × 344 = <strong>1032 kcal</strong>.',
              '<strong>Bước 2 — Thịt kho trứng (200 g) &amp; Rau muống luộc (200 g):</strong> 2 × 252 = <strong>504 kcal</strong> và 2 × 23 = <strong>46 kcal</strong>.',
              '<strong>Bước 3 — Cộng tổng:</strong> 1032 + 504 + 46 = <strong>1582 kcal</strong> (cần thêm canh, món mặn phụ hoặc tráng miệng nếu chưa đủ nhu cầu cả nhà).'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Quên chia 3 khi tính nhu cầu cho 1 bữa ăn',
            wrong: 'Lấy thẳng tổng kcal cả ngày của Bảng 6.1 để chọn món cho 1 bữa trưa (ra con số gấp 3 lần thực tế!).',
            right: 'Bảng 6.1 là nhu cầu <strong>1 ngày</strong>; luôn lấy <strong>Tổng cả ngày : 3</strong> để ra nhu cầu cho 1 bữa ăn.'
          },
          {
            title: 'Đọc ngược chiều Tháp dinh dưỡng 7 tầng',
            wrong: 'Nghĩ tầng đỉnh tháp (Muối, Đường) là nhóm ăn nhiều nhất vì nằm trên cùng.',
            right: 'Tam giác nhọn dần lên đỉnh: <strong>đỉnh hẹp = ăn hạn chế nhất</strong> (muối &lt;300 g, đường &lt;500 g); <strong>đáy rộng = ăn đủ nhiều nhất</strong> (12 kg lương thực, 10 kg rau).'
          }
        ],
        quickCheck: [
          {
            q: 'Khi xây dựng thực đơn, nhu cầu năng lượng cho một bữa ăn gia đình được giả định bằng bao nhiêu nhu cầu cả ngày?',
            opts: ['1/2 nhu cầu cả ngày', '1/3 nhu cầu cả ngày', '1/4 nhu cầu cả ngày', '2/3 nhu cầu cả ngày'],
            ans: 1,
            exp: 'Theo Tiến trình thực hiện Bài 6 (SGK tr. 33), nhu cầu dinh dưỡng cho một bữa ăn giả định bằng 1/3 nhu cầu cả ngày.'
          },
          {
            q: 'Trong Tháp dinh dưỡng cân đối (Hình 6.3), hai nhóm ở đỉnh tháp cần ăn hạn chế / ăn ít nhất là gì?',
            opts: ['Lương thực và rau xanh', 'Thịt và thuỷ sản', 'Muối (&lt;300 g) và Đường (&lt;500 g)', 'Quả chín và đậu phụ'],
            ans: 2,
            exp: 'Tầng 1 (đỉnh) là Muối (&lt;300 g/tháng – ăn hạn chế) và Tầng 2 là Đường (&lt;500 g/tháng – ăn ít).'
          },
          {
            q: 'Bước 4 trong quy trình 5 bước xây dựng thực đơn là gì?',
            opts: [
              'Lựa chọn các món ăn',
              'Ước lượng khối lượng của mỗi món ăn',
              'Điều chỉnh khối lượng các món ăn cho phù hợp nhu cầu dinh dưỡng cả gia đình',
              'Mua thực phẩm ngoài chợ'
            ],
            ans: 2,
            exp: '5 bước chuẩn: (1) Chọn món → (2) Ước lượng khối lượng → (3) Tính tổng dinh dưỡng → (4) Điều chỉnh khối lượng cho phù hợp → (5) Hoàn thiện thực đơn.'
          }
        ]
      }
    ],

    /* BẢNG CHE Ô TỰ KIỂM TRA (7–8 HÀNG) */
    formulaHeading: '🙈 Bảng Dinh dưỡng & Bảo quản — Chế độ Che ô tự kiểm tra',
    formulaCols: ['Chủ đề / Phương pháp', 'Đặc điểm & Thông số chuẩn SGK', 'Lưu ý quan trọng'],
    formulaTable: [
      [
        '5 nhóm thực phẩm chính',
        'Tinh bột–đường–xơ (carbohydrate) · Đạm (protein) · Béo (lipid) · Vitamin · Chất khoáng',
        'Kết hợp đa dạng theo tỉ lệ hợp lí; không ăn thiên lệch 1 nhóm'
      ],
      [
        'Vitamin A · C · D (Bảng 4.1)',
        'A: sáng mắt (cà rốt, trứng) · C: bền mạch máu (cam, rau xanh) · D: cùng calcium phát triển xương',
        'Vitamin B kích thích ăn &amp; thần kinh; Vitamin E tốt cho da, bảo vệ tế bào'
      ],
      [
        'Chất khoáng Sắt · Calcium · Iodine',
        'Sắt: tạo hồng cầu · Calcium: xương, răng chắc · Iodine: hormone tuyến giáp',
        'Thiếu Iodine dễ gây bướu cổ → dùng hải sản, rong biển, muối bổ sung iodine'
      ],
      [
        'Thói quen ăn uống khoa học',
        '3 bữa chính cách 4–5 giờ (sáng quan trọng nhất) · Uống 1,5–2 L nước/ngày',
        'Nhai kĩ, tập trung ăn vui vẻ (không xem TV) và giữ ATVSTP'
      ],
      [
        'Làm lạnh vs Đông lạnh',
        'Làm lạnh: 1–7°C (3–7 ngày) · Đông lạnh: &lt; 0°C (vài tuần – vài tháng)',
        'Rau củ quả xếp ngăn mát; thịt cá trữ lâu xếp ngăn đông, tách sống–chín'
      ],
      [
        'Làm khô &amp; Ướp bảo quản',
        'Làm khô: bay hơi nước (phơi nắng/sấy) · Ướp: trộn muối diệt &amp; ngăn vi khuẩn',
        'Làm khô hợp nông sản, thuỷ–hải sản; ướp phổ biến cho thịt, cá'
      ],
      [
        'Chế biến Có nhiệt vs Không nhiệt',
        'Có nhiệt: Luộc, Kho, Nướng, Rán · Không nhiệt: Trộn hỗn hợp, Muối chua',
        'Hạn chế rán, nướng (béo phì, biến chất); món không nhiệt phải rất sạch'
      ],
      [
        'Công thức kcal &amp; Tháp 7 tầng',
        '1 bữa = 1/3 tổng kcal ngày · Đỉnh: Muối &lt;300 g, Đường &lt;500 g · Đáy: 12 kg lương thực, 10 kg rau',
        'Thực đơn đủ 6 phần: cơm, mặn, rau, canh, nước chấm, trái cây'
      ]
    ],

    /* 3 BẪY CẢ CHƯƠNG */
    trapsHeading: '⚠️ 3 Bẫy hay mất điểm nhất Chương II',
    traps: [
      {
        title: 'Bẫy 1 — Nhầm nhiệt độ ngăn mát (1–7°C) với ngăn đông (&lt; 0°C)',
        wrong: 'Điền làm lạnh là 0°C hoặc xếp rau xà lách vào ngăn đông để giữ được vài tuần.',
        right: '<strong>Làm lạnh (1–7°C)</strong> chỉ dùng ngắn hạn 3–7 ngày cho rau củ, sữa, đồ ăn trong ngày; <strong>Đông lạnh (&lt; 0°C)</strong> mới dành cho thịt, cá trữ vài tuần đến vài tháng.'
      },
      {
        title: 'Bẫy 2 — Quên cảnh báo bệnh lí của đồ rán/nướng &amp; bẫy ATVSTP đồ trộn',
        wrong: 'Chỉ kể món rán/nướng "ngon, giòn" mà quên tác hại, hoặc nghĩ món trộn không đun nên chẳng cần sơ chế kĩ.',
        right: 'Ăn nhiều <strong>rán, nướng</strong> tăng nguy cơ béo phì, tim mạch, tiểu đường, ung thư tiêu hoá; còn <strong>trộn hỗn hợp</strong> không qua nhiệt nên càng phải chọn nguyên liệu sạch và tách riêng dụng cụ sống–chín.'
      },
      {
        title: 'Bẫy 3 — Tính kcal bữa ăn quên chia 3 hoặc quên quy đổi đơn vị 100 g',
        wrong: 'Cộng tổng kcal ở Bảng 6.1 rồi kết luận đó là 1 bữa, hoặc lấy 344 kcal làm năng lượng cho cả nồi 400 g gạo.',
        right: 'Nhớ 2 bước khoá chặt: <strong>Nhu cầu 1 bữa = Tổng cả ngày : 3</strong>, và Bảng 6.2 tính theo <strong>100 g</strong> (nấu 400 g phải nhân 4!).'
      }
    ],

    /* 3 BÀI TỰ LUẬN TÌNH HUỐNG MỞ TỪNG BƯỚC */
    essaysHeading: '✍️ 3 Bài Tự luận tình huống chuẩn Barem Chương II',
    essays: [
      {
        id: 'cn2-es1',
        badge: 'Chuẩn SGK · Bài 4 (tr. 25)',
        level: 'basic',
        title: 'Đánh giá 3 bữa ăn sau đây và giải thích bữa ăn nào đảm bảo tiêu chí bữa ăn hợp lí nhất: Bữa 1 (Cơm trắng, rau muống xào, mướp xào giá đỗ, canh cà rốt su hào); Bữa 2 (Cơm trắng, trứng rán, canh cá chua, tôm rang); Bữa 3 (Cơm trắng, thịt kho, canh cua mồng tơi mướp, rau muống xào, cà muối).',
        hint: 'Đối chiếu từng bữa ăn với đủ 5 nhóm chất dinh dưỡng: tinh bột, đạm, béo, vitamin và chất khoáng/chất xơ.',
        steps: [
          '<strong>Bước 1 — Phân tích Bữa ăn số 1:</strong> Chủ yếu gồm tinh bột (cơm trắng) và rau củ (rau muống, mướp, giá đỗ, cà rốt, su hào) nên <strong>thiếu nhóm giàu chất đạm</strong> → chưa cân đối.',
          '<strong>Bước 2 — Phân tích Bữa ăn số 2:</strong> Có tinh bột (cơm trắng) và tập trung quá nhiều món giàu chất đạm (trứng, cá, tôm) nhưng <strong>thiếu rau xanh cung cấp chất xơ và vitamin</strong> → chưa hợp lí.',
          '<strong>Bước 3 — Kết luận Bữa ăn số 3 hợp lí nhất:</strong> Kết hợp đa dạng đủ các nhóm chất: cơm trắng (tinh bột), thịt kho &amp; canh cua (chất đạm, chất béo, calcium), rau mồng tơi, mướp, rau muống (chất xơ, vitamin, khoáng) với tỉ lệ hài hoà.'
        ]
      },
      {
        id: 'cn2-es2',
        badge: 'Chuẩn SGK · Bài 5 (tr. 31)',
        level: 'basic',
        title: 'So sánh phương pháp chế biến thực phẩm có sử dụng nhiệt và không sử dụng nhiệt (cách làm, ưu điểm, hạn chế) và đề xuất 4 biện pháp đảm bảo ATVSTP trong bếp gia đình.',
        hint: 'Nêu rõ ví dụ từng nhóm (Luộc/Kho/Nướng/Rán vs Trộn hỗn hợp/Muối chua), ghép ưu–hạn chế và 4 nguyên tắc sạch–đậy–rửa–tách riêng.',
        steps: [
          '<strong>Bước 1 — Cách làm &amp; Ví dụ:</strong> <em>Có sử dụng nhiệt</em> dùng nước sôi, dầu nóng hoặc nguồn nhiệt trực tiếp làm chín thực phẩm (luộc, kho, nướng, rán). <em>Không sử dụng nhiệt</em> trộn thực phẩm đã sơ chế/làm chín với gia vị hoặc lên men vi sinh (trộn hỗn hợp, muối chua).',
          '<strong>Bước 2 — So sánh Ưu &amp; Hạn chế:</strong> <em>Có nhiệt</em> đa dạng hương vị, tiêu diệt vi khuẩn tốt nhưng có thể tan vitamin trong nước (luộc), nhiều chất béo (rán), dễ cháy biến chất (nướng). <em>Không nhiệt</em> dễ làm, giữ nguyên màu sắc &amp; dưỡng chất nhưng cầu kì khâu ATVSTP (trộn) hoặc nhiều muối/chua hại dạ dày (muối chua).',
          '<strong>Bước 3 — 4 biện pháp đảm bảo ATVSTP tại bếp nhà:</strong> (1) Giữ nơi bảo quản, chế biến sạch sẽ và che đậy tránh bụi, côn trùng; (2) Rửa tay sạch trước khi chế biến; (3) Để riêng thực phẩm sống và thực phẩm chín; (4) Dùng riêng dao, thớt, dụng cụ cho thực phẩm sống và chín.'
        ]
      },
      {
        id: 'cn2-es3',
        badge: 'Mức 9–10đ · Dự án Bài 6 (Bảng 6.1 & 6.2)',
        level: 'adv',
        title: 'Gia đình Khải có 4 người: Bố 40 tuổi, Mẹ 38 tuổi, Khải (Nam, 11 tuổi) và em gái 8 tuổi. Dựa vào Bảng 6.1 & Bảng 6.2 SGK, hãy tính nhu cầu năng lượng cho 1 bữa tối và thiết kế thực đơn 6 thành phần đáp ứng sát nhu cầu đó.',
        hint: 'Tra đủ 4 người ở Bảng 6.1 → cộng tổng cả ngày → chia 3 → chọn khối lượng các món ở Bảng 6.2 sao cho tổng kcal bám sát kết quả và đủ 6 phần thực đơn.',
        steps: [
          '<strong>Bước 1 — Tra nhu cầu 1 ngày của 4 thành viên (Bảng 6.1):</strong> Bố (Nam 31–60 tuổi) = <strong>2634 kcal</strong>; Mẹ (Nữ 31–60 tuổi) = <strong>2212 kcal</strong>; Khải (Nam 10–12 tuổi) = <strong>2110 kcal</strong>; Em gái (Nữ 7–9 tuổi) = <strong>1825 kcal</strong>.',
          '<strong>Bước 2 — Tính nhu cầu 1 bữa ăn (= 1/3 cả ngày):</strong> Tổng 1 ngày = 2634 + 2212 + 2110 + 1825 = <strong>8781 kcal</strong>. Suy ra nhu cầu 1 bữa tối = 8781 : 3 = <strong>2927 kcal</strong>.',
          '<strong>Bước 3 — Chọn thực đơn đủ 6 phần &amp; tính tổng kcal (Bảng 6.2):</strong><br>• Cơm trắng (400 g gạo): 4 × 344 = <strong>1376 kcal</strong><br>• Món mặn 1 — Thịt kho trứng (300 g): 3 × 252 = <strong>756 kcal</strong><br>• Món mặn 2 — Cá chuối kho (200 g): 2 × 162 = <strong>324 kcal</strong><br>• Món canh — Canh rau ngót thịt băm (200 g): 2 × 116 = <strong>232 kcal</strong><br>• Món rau — Rau muống luộc (300 g): 3 × 23 = <strong>69 kcal</strong><br>• Nước chấm — Nước tương (50 g): 0,5 × 40 = <strong>20 kcal</strong><br>• Hoa quả tráng miệng — Đu đủ (400 g): 4 × 35 = <strong>140 kcal</strong>',
          '<strong>Bước 4 — Kiểm tra &amp; Chốt:</strong> Tổng năng lượng thực đơn = 1376 + 756 + 324 + 232 + 69 + 20 + 140 = <strong>2917 kcal</strong> (chỉ lệch 10 kcal so với 2927 kcal, đạt 99,7%), cân đối đủ 5 nhóm chất theo Tháp dinh dưỡng 7 tầng!'
        ]
      }
    ],

    /* 5 CÂU QUIZ ĐỔI BỐI CẢNH (TRANSFER CHECK) */
    quiz: [
      {
        tag: 'Đổi bối cảnh · Vitamin & Khoáng',
        q: 'Bạn Nam dạo này hay mỏi mắt vào buổi tối và bác sĩ khuyên bổ sung thực phẩm giúp sáng mắt, làm chậm lão hoá. Nam nên ưu tiên nhóm thực phẩm nào sau đây?',
        opts: [
          'Cà rốt, ớt chuông, trứng và dầu cá (giàu Vitamin A)',
          'Muối ăn bổ sung iodine và rong biển (giàu Iodine)',
          'Cơm trắng, khoai tây và bánh mì (giàu tinh bột)',
          'Dưa chuột muối chua và cà muối (lên men vi sinh)'
        ],
        ans: 0,
        exp: 'Theo Bảng 4.1 SGK, Vitamin A (có trong trứng, bơ, dầu cá, cà rốt, ớt chuông, cần tây) giúp làm sáng mắt và làm chậm quá trình lão hoá.'
      },
      {
        tag: 'Đổi bối cảnh · Bảo quản tủ lạnh',
        q: 'Chiều Chủ nhật, gia đình bạn Lan mua 2 kg thịt bò để nấu dần trong 3 tuần và 1 rổ rau xà lách ăn vào thứ Hai. Cách bảo quản nào đúng khoa học nhất?',
        opts: [
          'Cho cả thịt bò và rau xà lách vào ngăn đông dưới 0°C',
          'Thịt bò chia hộp cho vào ngăn đông (&lt; 0°C); rau xà lách rửa ráo cho vào ngăn mát (1–7°C)',
          'Cho cả hai vào ngăn mát (1–7°C) để suốt 3 tuần',
          'Phơi nắng rau xà lách và ướp muối toàn bộ thịt bò'
        ],
        ans: 1,
        exp: 'Thịt dự trữ 3 tuần cần đông lạnh (&lt; 0°C, dùng vài tuần–vài tháng); rau xà lách ăn ngắn ngày cần làm lạnh (1–7°C) để không bị đóng băng giập nát.'
      },
      {
        tag: 'Đổi bối cảnh · Chế biến & Sức khoẻ',
        q: 'Bác sĩ nhắc ông ngoại hạn chế chất béo bão hoà và các chất biến tính dễ gây hại dạ dày. Ông nên hạn chế hai phương pháp chế biến nào nhất?',
        opts: [
          'Luộc và trộn hỗn hợp',
          'Kho và muối chua',
          'Rán (chiên) và nướng',
          'Luộc và làm khô'
        ],
        ans: 2,
        exp: 'SGK tr. 29 cảnh báo: ăn nhiều món rán (nhiều chất béo) và nướng (dễ cháy, biến chất) làm tăng nguy cơ béo phì, tim mạch, tiểu đường và ung thư tiêu hoá.'
      },
      {
        tag: 'Đổi bối cảnh · Tính kcal 1 bữa',
        q: 'Một gia đình gồm Ông 65 tuổi (2128 kcal/ngày), Bà 62 tuổi (1962 kcal/ngày) và cháu gái 11 tuổi (2010 kcal/ngày). Nhu cầu năng lượng cho 1 bữa trưa của gia đình là bao nhiêu?',
        opts: ['6100 kcal', '3050 kcal', '2033 kcal', '1525 kcal'],
        ans: 2,
        exp: 'Tổng nhu cầu cả ngày = 2128 + 1962 + 2010 = 6100 kcal. Nhu cầu 1 bữa = 6100 : 3 ≈ 2033 kcal.'
      },
      {
        tag: 'Đổi bối cảnh · Tháp dinh dưỡng',
        q: 'Trong 1 tháng, bạn Hùng ăn trung bình 12 kg gạo, 10 kg rau, nhưng lại dùng tới 1 kg đường và 600 g muối. Dựa vào Tháp dinh dưỡng Hình 6.3, Hùng cần điều chỉnh gì?',
        opts: [
          'Giảm gạo xuống dưới 5 kg và tăng muối lên 1 kg',
          'Giữ mức lương thực &amp; rau; cắt mạnh lượng đường xuống dưới 500 g và muối xuống dưới 300 g',
          'Bỏ hoàn toàn lương thực, chỉ ăn trái cây và đường',
          'Không cần điều chỉnh vì mọi chỉ số đều đạt chuẩn'
        ],
        ans: 1,
        exp: 'Theo Tháp dinh dưỡng 7 tầng (1 người/tháng): lương thực (12 kg) và rau (10 kg) đã đạt chuẩn ăn đủ, còn Muối phải &lt; 300 g và Đường phải &lt; 500 g.'
      }
    ]
  };

  /* =========================================================================
   * 2. PHÒNG LAB SVG SPLIT-WORKBENCH CHƯƠNG II
   *    Chế độ 1: 🧊 Xếp Ngăn Tủ lạnh (Bảo quản)
   *    Chế độ 2: 🍳 Chế biến & Mâm cơm 4 nhóm chất trên Tháp Dinh Dưỡng
   * ========================================================================= */
  window.CN6_LABS.ch02 = function () {
    var mount = document.getElementById('labCh02Mount');
    if (!mount) return;

    /* Dữ liệu Chế độ 1: Tủ lạnh Thông minh */
    var FRIDGE_ITEMS = [
      {
        id: 'beef',
        icon: '🥩',
        name: 'Thịt bò dự trữ 2 tuần',
        target: 'freezer',
        okMsg: 'Chuẩn Đông lạnh (&lt; 0°C)! Chia hộp đậy kín giữ thịt bò tươi ngon vài tuần đến vài tháng mà vi khuẩn bị khoá cứng.',
        badMsgs: {
          chiller: 'Ngăn mát (1–7°C) chỉ giữ thịt tươi được 3–7 ngày! Để 2 tuần thịt bò sẽ ôi thiu mất an toàn.',
          veggie: 'Ngăn rau củ ẩm và nhiệt độ cao hơn (4–7°C), thịt sống để đây vừa nhanh hỏng vừa nhiễm chéo sang rau!',
          dry: 'Để thịt tươi ở nhiệt độ phòng ngoài tủ lạnh chỉ vài giờ là vi khuẩn sinh sôi rất nhanh!'
        }
      },
      {
        id: 'milk',
        icon: '🥛',
        name: 'Sữa tươi &amp; cơm chín',
        target: 'chiller',
        okMsg: 'Chuẩn Ngăn mát (1–7°C)! Cơm chín đậy hộp kín + sữa tươi để ngăn trên tách biệt đồ sống, giữ an toàn 3–7 ngày.',
        badMsgs: {
          freezer: 'Đông lạnh (&lt; 0°C) làm sữa tươi tách nước, vỡ hộp và cơm chín đóng đá cứng mất ngon!',
          veggie: 'Ngăn rau củ có độ ẩm cao và thường đặt phía dưới; sữa &amp; đồ chín nên đặt ở ngăn mát trên sạch sẽ.',
          dry: 'Sữa tươi mở nắp và cơm chín để ngoài tủ lạnh dễ bị ôi chua do vi khuẩn phát triển.'
        }
      },
      {
        id: 'veggie',
        icon: '🥬',
        name: 'Rau xà lách &amp; cà chua',
        target: 'veggie',
        okMsg: 'Chuẩn Ngăn rau củ quả (4–7°C)! Giữ độ ẩm vừa đủ giúp xà lách &amp; cà chua tươi giòn 3–7 ngày, không héo và không đóng đá.',
        badMsgs: {
          freezer: 'Bỏ vào ngăn đông (&lt; 0°C) sẽ làm nước trong lá xà lách đóng băng, rã đông là giập nát mất vitamin ngay!',
          chiller: 'Tầng lạnh sâu trên dễ làm rau xà lách bị táp lạnh hoặc mất nước nhanh hơn ngăn rau củ chuyên biệt.',
          dry: 'Để rau xà lách ở khay khô ngoài trời khiến lá nhanh héo rũ và hao hụt Vitamin C.'
        }
      },
      {
        id: 'fish',
        icon: '🐟',
        name: 'Cá tươi ăn tối nay',
        target: 'chiller',
        okMsg: 'Chuẩn Ngăn mát (1–7°C)! Đậy hộp kín để khu vực đồ tươi sống tách riêng cơm chín — chiều nấu ngay không cần mất công rã đông.',
        badMsgs: {
          freezer: 'Tối nay đã nấu ăn ngay mà cấp đông (&lt; 0°C) sẽ tốn điện và mất thời gian rã đông làm giảm độ ngọt tự nhiên của cá.',
          veggie: 'Không đặt cá tươi sống chung ngăn rau củ vì nước tanh dễ làm nhiễm khuẩn chéo sang rau ăn sống!',
          dry: 'Cá tươi rất dễ ươn nếu để ngoài nhiệt độ phòng suốt nhiều giờ.'
        }
      },
      {
        id: 'dryfish',
        icon: '🐠',
        name: 'Cá khô đã sấy nắng',
        target: 'dry',
        okMsg: 'Chuẩn Khay khô thoáng bên ngoài! Cá đã rút nước bằng phương pháp làm khô, bọc kín nơi khô ráo giúp bảo quản lâu mà tiết kiệm chỗ tủ lạnh.',
        badMsgs: {
          freezer: 'Cá đã làm khô không bắt buộc phải cấp đông dưới 0°C (dễ tốn diện tích ngăn đông dành cho thịt cá tươi).',
          chiller: 'Cá khô để ngăn mát ẩm mà không hút chân không dễ hút ẩm trở lại hoặc ám mùi sang sữa và cơm chín.',
          veggie: 'Ngăn rau củ rất ẩm — đặt cá khô vào đây sẽ làm cá bị ỉu, mốc và ám mùi sang rau quả!'
        }
      }
    ];

    var ZONES = [
      { id: 'freezer', label: '❄️ Ngăn đông (< 0°C)', sub: 'Vài tuần – vài tháng' },
      { id: 'chiller', label: '🧊 Ngăn mát (1–7°C)', sub: '3–7 ngày · Đồ chín & tươi ngắn ngày' },
      { id: 'veggie', label: '🥬 Ngăn rau củ (4–7°C)', sub: 'Giữ ẩm · Tươi giòn 3–7 ngày' },
      { id: 'dry', label: '☀️ Khay khô bên ngoài', sub: 'Thực phẩm đã làm khô · Thoáng mát' }
    ];

    /* Dữ liệu Chế độ 2: 6 Phương pháp chế biến + Mâm cơm 4 nhóm chất (Bảng 6.2) */
    var COOK_METHODS = {
      luoc: {
        label: 'Luộc',
        icon: '🍲',
        temp: '~100°C (Nước sôi)',
        vit: 72,
        fat: 'Rất thấp (0%)',
        risk: 'Thấp',
        color: '#0284C7',
        pros: 'Phù hợp nhiều thực phẩm (rau củ, thịt, trứng), đơn giản, không thêm dầu mỡ.',
        cons: 'Một số vitamin tan trong nước (Vitamin C, B) có thể hoà tan ra nước luộc → nên đun sôi nước mới thả rau và tận dụng nước canh.'
      },
      hap: {
        label: 'Hấp',
        icon: '♨️',
        temp: '~100°C (Hơi nước)',
        vit: 88,
        fat: 'Rất thấp (0%)',
        risk: 'Rất thấp',
        color: '#15803D',
        pros: 'Giữ vitamin và vị ngọt tự nhiên cao nhất trong các cách dùng nhiệt vì thực phẩm không ngâm trực tiếp trong nước.',
        cons: 'Cần xửng hấp và canh lượng nước đáy nồi không để cạn cháy.'
      },
      xao: {
        label: 'Xào',
        icon: '🥘',
        temp: '~160°C (Ít dầu)',
        vit: 76,
        fat: 'Trung bình',
        risk: 'Thấp',
        color: '#D97706',
        pros: 'Chín nhanh lửa vừa, chất béo tốt giúp hấp thu Vitamin A, D, E hiệu quả hơn.',
        cons: 'Không nên cho quá nhiều dầu mỡ hay xào quá lâu làm rau nhũn mất giòn.'
      },
      ran: {
        label: 'Rán (chiên)',
        icon: '🍤',
        temp: '~180°C (Ngập dầu)',
        vit: 58,
        fat: 'Rất cao ⚠️',
        risk: 'Cao (Béo phì · Tim mạch)',
        color: '#EA580C',
        pros: 'Tạo độ giòn, vị béo ngậy kích thích vị giác.',
        cons: 'Nhiều chất béo! Chuyên gia khuyến cáo ăn nhiều đồ rán tăng nguy cơ béo phì, tim mạch, tiểu đường.'
      },
      nuong: {
        label: 'Nướng',
        icon: '🍢',
        temp: '&gt; 200°C (Nhiệt trực tiếp)',
        vit: 62,
        fat: 'Trung bình',
        risk: 'Rất cao (Cháy biến chất ⚠️)',
        color: '#DC2626',
        pros: 'Hương vị thơm lừng, bề mặt vàng hấp dẫn.',
        cons: 'Dễ bị cháy khét gây biến chất — có khả năng gây ung thư đường tiêu hoá, dạ dày nếu nướng cháy hoặc ăn thường xuyên.'
      },
      tron: {
        label: 'Trộn dầu giấm',
        icon: '🥗',
        temp: 'Không dùng nhiệt',
        vit: 96,
        fat: 'Thấp',
        risk: 'Cần ATVSTP cao nhất',
        color: '#16A34A',
        pros: 'Dễ làm, giữ gần như trọn vẹn màu sắc, mùi vị và vitamin tự nhiên (Salad hoa quả, Nộm rau muống).',
        cons: 'Không qua nhiệt diệt khuẩn nên rất cầu kì khâu chọn nguyên liệu tươi sạch, ngâm rửa và tách dao thớt riêng.'
      }
    };

    var MEAL_DISHES = [
      { id: 'com', name: 'Cơm trắng (100g gạo)', kcal: 344, groups: ['carb'], icon: '🍚' },
      { id: 'thitkho', name: 'Thịt kho trứng (100g)', kcal: 252, groups: ['protein', 'fat'], icon: '🍖' },
      { id: 'cakho', name: 'Cá chuối kho (100g)', kcal: 162, groups: ['protein'], icon: '🐟' },
      { id: 'suon', name: 'Sườn rang (100g)', kcal: 272, groups: ['protein', 'fat'], icon: '🥩' },
      { id: 'bauxao', name: 'Bầu xào trứng (100g)', kcal: 125, groups: ['fat', 'vit'], icon: '🥘' },
      { id: 'canhngot', name: 'Canh rau ngót (100g)', kcal: 116, groups: ['vit', 'protein'], icon: '🥣' },
      { id: 'raumuong', name: 'Rau muống luộc (100g)', kcal: 23, groups: ['vit'], icon: '🥬' },
      { id: 'dudu', name: 'Đu đủ tráng miệng (100g)', kcal: 35, groups: ['vit'], icon: '🥭' }
    ];

    var labState = {
      mode: 'fridge',
      selectedItem: 'beef',
      placed: {},
      lastFeedback: {
        ok: true,
        zone: '',
        text: 'Chọn 1 thực phẩm ở cột phải rồi bấm đúng ngăn bảo quản để kiểm tra nhiệt độ &amp; thời gian giữ tươi!'
      },
      cookKey: 'luoc',
      mealIds: ['com', 'thitkho', 'raumuong', 'dudu']
    };

    function getPlacedIn(zoneId) {
      return FRIDGE_ITEMS.filter(function (it) { return labState.placed[it.id] === zoneId; });
    }

    function renderFridgeSvg() {
      var freezerItems = getPlacedIn('freezer');
      var chillerItems = getPlacedIn('chiller');
      var veggieItems = getPlacedIn('veggie');
      var dryItems = getPlacedIn('dry');

      function drawIcons(list, startX, y) {
        if (!list.length) {
          return '<text x="' + (startX + 100) + '" y="' + (y + 6) + '" text-anchor="middle" font-size="11" fill="var(--muted)">(Trống — bấm để xếp món)</text>';
        }
        return list.map(function (it, idx) {
          var cx = startX + 26 + idx * 78;
          return (
            '<g>' +
              '<rect x="' + (cx - 22) + '" y="' + (y - 16) + '" width="72" height="30" rx="8" fill="var(--surface)" stroke="var(--cn-ch2)" stroke-width="1.4"/>' +
              '<text x="' + (cx + 14) + '" y="' + (y + 3) + '" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">' + it.icon + ' ✓</text>' +
            '</g>'
          );
        }).join('');
      }

      var hlZone = labState.lastFeedback.zone;
      var hlColor = labState.lastFeedback.ok ? '#15803D' : '#DC2626';

      return (
        '<svg viewBox="0 0 460 356" class="w-full h-auto max-w-[480px]" role="img" aria-label="Sơ đồ cắt dọc Tủ lạnh thông minh và Khay khô">' +
          '<rect x="6" y="6" width="448" height="344" rx="16" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/>' +
          /* Thân tủ lạnh bên trái */
          '<rect x="22" y="20" width="270" height="316" rx="16" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="2"/>' +
          '<text x="157" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">🧊 TỦ LẠNH 2 NGĂN (CẮT DỌC)</text>' +

          /* Ngăn đông (< 0°C) */
          '<g data-svg-zone="freezer" style="cursor:pointer;">' +
            '<rect x="34" y="50" width="246" height="78" rx="12" fill="var(--cn-ch1-soft)" stroke="' + (hlZone === 'freezer' ? hlColor : 'var(--cn-ch1)') + '" stroke-width="' + (hlZone === 'freezer' ? '2.8' : '1.6') + '"/>' +
            '<text x="44" y="69" font-size="11.5" font-weight="800" fill="var(--cn-ch1)">❄️ NGĂN ĐÔNG (&lt; 0°C)</text>' +
            '<text x="272" y="69" text-anchor="end" font-size="10" font-weight="700" fill="var(--muted)">Vài tuần–tháng</text>' +
            drawIcons(freezerItems, 44, 102) +
          '</g>' +

          /* Ngăn mát (1–7°C) */
          '<g data-svg-zone="chiller" style="cursor:pointer;">' +
            '<rect x="34" y="138" width="246" height="94" rx="12" fill="var(--surface)" stroke="' + (hlZone === 'chiller' ? hlColor : 'var(--accent)') + '" stroke-width="' + (hlZone === 'chiller' ? '2.8' : '1.6') + '"/>' +
            '<text x="46" y="158" font-size="12" font-weight="800" fill="var(--accent)">🧊 NGĂN MÁT (1–7°C)</text>' +
            '<text x="268" y="158" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--muted)">3–7 ngày</text>' +
            '<line x1="44" y1="168" x2="270" y2="168" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 3"/>' +
            drawIcons(chillerItems, 44, 200) +
          '</g>' +

          /* Ngăn rau củ quả (4–7°C) */
          '<g data-svg-zone="veggie" style="cursor:pointer;">' +
            '<rect x="34" y="242" width="246" height="82" rx="12" fill="var(--cn-ch2-soft)" stroke="' + (hlZone === 'veggie' ? hlColor : 'var(--cn-ch2)') + '" stroke-width="' + (hlZone === 'veggie' ? '2.8' : '1.6') + '"/>' +
            '<text x="46" y="262" font-size="12" font-weight="800" fill="var(--cn-ch2)">🥬 NGĂN RAU CỦ (4–7°C)</text>' +
            '<text x="268" y="262" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--muted)">Giữ ẩm tươi giòn</text>' +
            drawIcons(veggieItems, 44, 296) +
          '</g>' +

          /* Khay khô bên ngoài tủ lạnh */
          '<g data-svg-zone="dry" style="cursor:pointer;">' +
            '<rect x="306" y="50" width="134" height="170" rx="14" fill="var(--sub-ly-soft)" stroke="' + (hlZone === 'dry' ? hlColor : 'var(--sub-ly)') + '" stroke-width="' + (hlZone === 'dry' ? '2.8' : '1.6') + '"/>' +
            '<text x="373" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sub-ly)">☀️ KHAY KHÔ</text>' +
            '<text x="373" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">Ngoài tủ lạnh</text>' +
            '<text x="373" y="103" text-anchor="middle" font-size="10" fill="var(--muted)">Thoáng mát · Đậy kín</text>' +
            (dryItems.length
              ? dryItems.map(function (it, idx) {
                  return (
                    '<rect x="322" y="' + (122 + idx * 38) + '" width="102" height="32" rx="8" fill="var(--surface)" stroke="var(--cn-ch2)" stroke-width="1.4"/>' +
                    '<text x="373" y="' + (142 + idx * 38) + '" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">' + it.icon + ' Cá khô ✓</text>'
                  );
                }).join('')
              : '<text x="373" y="152" text-anchor="middle" font-size="11" fill="var(--muted)">(Bấm xếp đồ khô)</text>') +
          '</g>' +

          /* Thẻ nguyên tắc ATVSTP nhỏ gọn góc dưới phải */
          '<rect x="306" y="232" width="134" height="104" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="373" y="254" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">🛡️ QUY TẮC VÀNG</text>' +
          '<text x="373" y="274" text-anchor="middle" font-size="10.5" fill="var(--ink)">• Tách sống &amp; chín</text>' +
          '<text x="373" y="292" text-anchor="middle" font-size="10.5" fill="var(--ink)">• Hộp đậy kín nắp</text>' +
          '<text x="373" y="310" text-anchor="middle" font-size="10.5" fill="var(--ink)">• Rửa tay &amp; thớt riêng</text>' +
        '</svg>'
      );
    }

    function renderCookAndPyramidSvg() {
      var m = COOK_METHODS[labState.cookKey];
      var chosenDishes = MEAL_DISHES.filter(function (d) { return labState.mealIds.indexOf(d.id) !== -1; });
      var totalKcal = chosenDishes.reduce(function (s, d) { return s + d.kcal; }, 0);
      var hasG = { carb: false, protein: false, fat: false, vit: false };
      chosenDishes.forEach(function (d) {
        d.groups.forEach(function (g) { hasG[g] = true; });
      });
      var groupCount = (hasG.carb ? 1 : 0) + (hasG.protein ? 1 : 0) + (hasG.fat ? 1 : 0) + (hasG.vit ? 1 : 0);

      /* Hình minh hoạ nồi/chảo/vỉ nướng/bát salad đổi trạng thái thật */
      var vesselSvg = '';
      if (labState.cookKey === 'luoc' || labState.cookKey === 'hap') {
        vesselSvg =
          '<rect x="42" y="64" width="116" height="62" rx="12" fill="var(--cn-ch1-soft)" stroke="' + m.color + '" stroke-width="2"/>' +
          '<rect x="34" y="56" width="132" height="12" rx="6" fill="var(--surface)" stroke="' + m.color + '" stroke-width="1.6"/>' +
          '<circle cx="72" cy="86" r="5" fill="' + m.color + '" opacity="0.7"/>' +
          '<circle cx="100" cy="78" r="6" fill="' + m.color + '" opacity="0.85"/>' +
          '<circle cx="128" cy="88" r="4.5" fill="' + m.color + '" opacity="0.7"/>' +
          '<path d="M74 48 Q78 36 74 28 M100 46 Q105 34 100 24 M126 48 Q130 36 126 28" fill="none" stroke="' + m.color + '" stroke-width="2" stroke-linecap="round"/>' +
          '<text x="100" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">' + (labState.cookKey === 'luoc' ? 'Sôi 100°C trong nước' : 'Hấp cách thuỷ hơi nước') + '</text>';
      } else if (labState.cookKey === 'xao' || labState.cookKey === 'ran') {
        vesselSvg =
          '<path d="M36 86 Q100 132 164 86 Z" fill="var(--cn-ch4-soft)" stroke="' + m.color + '" stroke-width="2"/>' +
          '<line x1="162" y1="86" x2="196" y2="74" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>' +
          '<ellipse cx="100" cy="86" rx="58" ry="10" fill="' + (labState.cookKey === 'ran' ? '#FBBF24' : '#FDE68A') + '" opacity="0.75"/>' +
          '<path d="M68 122 Q74 110 80 122 Q88 106 96 122 Q104 108 112 122 Q120 110 128 122" fill="none" stroke="#EA580C" stroke-width="2.2" stroke-linecap="round"/>' +
          '<text x="100" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="' + m.color + '">' + (labState.cookKey === 'ran' ? '🔥 Chảo ngập dầu 180°C' : '🥘 Chảo ít dầu 160°C') + '</text>';
      } else if (labState.cookKey === 'nuong') {
        vesselSvg =
          '<rect x="34" y="72" width="132" height="20" rx="6" fill="var(--surface-soft)" stroke="#DC2626" stroke-width="2"/>' +
          '<line x1="54" y1="72" x2="54" y2="92" stroke="#DC2626" stroke-width="2"/>' +
          '<line x1="84" y1="72" x2="84" y2="92" stroke="#DC2626" stroke-width="2"/>' +
          '<line x1="116" y1="72" x2="116" y2="92" stroke="#DC2626" stroke-width="2"/>' +
          '<line x1="146" y1="72" x2="146" y2="92" stroke="#DC2626" stroke-width="2"/>' +
          '<path d="M56 118 Q64 98 72 118 Q84 94 96 118 Q108 96 120 118 Q132 98 144 118" fill="none" stroke="#DC2626" stroke-width="2.6" stroke-linecap="round"/>' +
          '<text x="100" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">🔥 Nhiệt trực tiếp &gt;200°C</text>';
      } else {
        vesselSvg =
          '<path d="M40 80 Q100 132 160 80 Z" fill="var(--cn-ch2-soft)" stroke="#15803D" stroke-width="2"/>' +
          '<circle cx="76" cy="76" r="10" fill="#22C55E"/>' +
          '<circle cx="102" cy="72" r="11" fill="#EF4444"/>' +
          '<circle cx="126" cy="76" r="10" fill="#F59E0B"/>' +
          '<text x="100" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">🥗 Không nhiệt · Giữ 96% Vitamin</text>';
      }

      var vitBarW = Math.round((m.vit / 100) * 190);

      return (
        '<svg viewBox="0 0 460 368" class="w-full h-auto max-w-[480px]" role="img" aria-label="Sân khấu Chế biến thực phẩm và Tháp dinh dưỡng 4 nhóm chất">' +
          '<rect x="6" y="6" width="448" height="356" rx="16" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/>' +

          /* Nửa trên: Trạng thái nồi/chảo + 3 chỉ số sống */
          '<rect x="18" y="16" width="424" height="132" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.2"/>' +
          vesselSvg +
          '<text x="220" y="42" font-size="12.5" font-weight="800" fill="var(--ink)">' + m.icon + ' ' + m.label + ' · ' + m.temp + '</text>' +
          '<text x="220" y="66" font-size="11" font-weight="700" fill="var(--muted)">Độ giữ Vitamin: <tspan fill="' + m.color + '" font-weight="800">' + m.vit + '%</tspan></text>' +
          '<rect x="220" y="74" width="190" height="12" rx="6" fill="var(--border)"/>' +
          '<rect x="220" y="74" width="' + vitBarW + '" height="12" rx="6" fill="' + m.color + '"/>' +
          '<text x="220" y="106" font-size="11" font-weight="700" fill="var(--ink)">Mức dầu mỡ: <tspan fill="var(--muted)">' + m.fat + '</tspan></text>' +
          '<text x="220" y="126" font-size="11" font-weight="700" fill="var(--ink)">Lưu ý sức khoẻ: <tspan fill="' + m.color + '">' + m.risk + '</tspan></text>' +

          /* Nửa dưới: Tháp dinh dưỡng 4 nhóm sống theo món đã chọn */
          '<rect x="18" y="160" width="424" height="190" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="30" y="182" font-size="11.5" font-weight="800" fill="var(--page-accent)">🔺 THÁP 4 NHÓM CHẤT (BẢNG 6.2)</text>' +
          '<text x="430" y="182" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--ink)">' + totalKcal + ' kcal (' + groupCount + '/4 nhóm)</text>' +

          /* Tầng đỉnh: Chất béo (có mức độ) */
          '<polygon points="150,196 116,230 184,230" fill="' + (hasG.fat ? '#FDE68A' : 'var(--surface)') + '" stroke="' + (hasG.fat ? '#D97706' : 'var(--border)') + '" stroke-width="1.8"/>' +
          '<text x="150" y="222" text-anchor="middle" font-size="10" font-weight="800" fill="' + (hasG.fat ? '#92400E' : 'var(--muted)') + '">Béo</text>' +

          /* Tầng 2: Chất đạm (vừa phải) */
          '<polygon points="116,230 86,266 214,266 184,230" fill="' + (hasG.protein ? '#FECDD3' : 'var(--surface)') + '" stroke="' + (hasG.protein ? '#E11D48' : 'var(--border)') + '" stroke-width="1.8"/>' +
          '<text x="150" y="253" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + (hasG.protein ? '#9F1239' : 'var(--muted)') + '">Chất đạm</text>' +

          /* Tầng 3: Rau củ / Vitamin–Khoáng (ăn đủ) */
          '<polygon points="86,266 56,302 244,302 214,266" fill="' + (hasG.vit ? '#BBF7D0' : 'var(--surface)') + '" stroke="' + (hasG.vit ? '#15803D' : 'var(--border)') + '" stroke-width="1.8"/>' +
          '<text x="150" y="289" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + (hasG.vit ? '#14532D' : 'var(--muted)') + '">Rau củ · Vitamin · Khoáng</text>' +

          /* Tầng đáy: Tinh bột / Lương thực (ăn đủ) */
          '<polygon points="56,302 28,338 272,338 244,302" fill="' + (hasG.carb ? '#BAE6FD' : 'var(--surface)') + '" stroke="' + (hasG.carb ? '#0284C7' : 'var(--border)') + '" stroke-width="1.8"/>' +
          '<text x="150" y="325" text-anchor="middle" font-size="11" font-weight="800" fill="' + (hasG.carb ? '#075985' : 'var(--muted)') + '">🍚 Lương thực · Tinh bột</text>' +

          /* Bảng chấm 4 nhóm bên phải Tháp */
          '<rect x="284" y="198" width="146" height="140" rx="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="296" y="220" font-size="11" font-weight="800" fill="var(--ink)">Kiểm tra mâm cơm:</text>' +
          '<text x="296" y="244" font-size="11" font-weight="700" fill="' + (hasG.carb ? '#15803D' : 'var(--muted)') + '">' + (hasG.carb ? '✅' : '⬜') + ' Tinh bột (Cơm)</text>' +
          '<text x="296" y="266" font-size="11" font-weight="700" fill="' + (hasG.protein ? '#15803D' : 'var(--muted)') + '">' + (hasG.protein ? '✅' : '⬜') + ' Chất đạm</text>' +
          '<text x="296" y="288" font-size="11" font-weight="700" fill="' + (hasG.fat ? '#15803D' : 'var(--muted)') + '">' + (hasG.fat ? '✅' : '⬜') + ' Chất béo</text>' +
          '<text x="296" y="310" font-size="11" font-weight="700" fill="' + (hasG.vit ? '#15803D' : 'var(--muted)') + '">' + (hasG.vit ? '✅' : '⬜') + ' Rau·Vitamin</text>' +
          '<text x="357" y="330" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + (groupCount === 4 ? '#15803D' : '#D97706') + '">' + (groupCount === 4 ? '🏆 Mâm cơm cân đối!' : 'Chọn thêm cho đủ 4!') + '</text>' +
        '</svg>'
      );
    }

    function placeSelectedInto(zoneId) {
      var item = null;
      FRIDGE_ITEMS.forEach(function (it) { if (it.id === labState.selectedItem) item = it; });
      if (!item) return;

      if (zoneId === item.target) {
        labState.placed[item.id] = zoneId;
        labState.lastFeedback = {
          ok: true,
          zone: zoneId,
          text: '<strong>✅ Chính xác (' + item.icon + ' ' + item.name + '):</strong> ' + item.okMsg
        };
        /* Tự chuyển sang món tiếp theo chưa xếp */
        var nextUnplaced = FRIDGE_ITEMS.find(function (it) { return !labState.placed[it.id]; });
        if (nextUnplaced) labState.selectedItem = nextUnplaced.id;

        var doneCount = Object.keys(labState.placed).length;
        if (doneCount === FRIDGE_ITEMS.length && window.SubjectProgress && window.SubjectProgress.markTaskDone) {
          window.SubjectProgress.markTaskDone('lab-ch02-fridge', true);
        }
      } else {
        labState.lastFeedback = {
          ok: false,
          zone: zoneId,
          text: '<strong>❌ Chưa chuẩn (' + item.icon + ' ' + item.name + '):</strong> ' + (item.badMsgs[zoneId] || 'Hãy thử ngăn khác phù hợp hơn nhé!')
        };
      }
      renderLab();
    }

    function renderLab() {
      var doneCount = Object.keys(labState.placed).length;
      var headerHtml =
        '<div class="khtn-surface p-5 space-y-4" style="border-top: 3px solid var(--page-accent);">' +
          '<div class="flex flex-wrap items-start justify-between gap-3">' +
            '<div class="space-y-1">' +
              '<div class="text-sm font-extrabold" style="color: var(--page-accent);">🧪 PHÒNG LAB TƯƠNG TÁC · CHƯƠNG II</div>' +
              '<h2 class="text-xl sm:text-2xl font-extrabold">Tủ lạnh Thông minh &amp; Chế biến / Tháp Dinh dưỡng</h2>' +
              '<p class="text-base khtn-muted">Bấm thử trực tiếp để thấy nhiệt độ bảo quản và phương pháp chế biến thay đổi chất lượng món ăn như thế nào!</p>' +
            '</div>' +
            '<div class="khtn-seg-group" role="tablist" aria-label="Chọn chế độ Phòng Lab Chương II">' +
              '<button type="button" data-lab-mode="fridge" class="khtn-seg-btn' + (labState.mode === 'fridge' ? ' is-active' : '') + '">🧊 Xếp Ngăn Tủ lạnh (' + doneCount + '/5)</button>' +
              '<button type="button" data-lab-mode="cook" class="khtn-seg-btn' + (labState.mode === 'cook' ? ' is-active' : '') + '">🍳 Chế biến &amp; Tháp Dinh dưỡng</button>' +
            '</div>' +
          '</div>';

      var bodyHtml = '';

      if (labState.mode === 'fridge') {
        var curItem = FRIDGE_ITEMS.find(function (it) { return it.id === labState.selectedItem; }) || FRIDGE_ITEMS[0];
        var itemBtns = FRIDGE_ITEMS.map(function (it) {
          var isDone = !!labState.placed[it.id];
          var isSel = labState.selectedItem === it.id;
          var cls = 'toan-preset-btn flex items-center justify-between gap-2 text-left' + (isSel ? ' is-active' : '');
          return (
            '<button type="button" data-fridge-item="' + it.id + '" class="' + cls + '">' +
              '<span>' + it.icon + ' ' + it.name + '</span>' +
              '<span class="font-extrabold">' + (isDone ? '✅' : (isSel ? '👉' : '')) + '</span>' +
            '</button>'
          );
        }).join('');

        var zoneBtns = ZONES.map(function (z) {
          return (
            '<button type="button" data-fridge-zone="' + z.id + '" class="khtn-cta-subtle min-h-[48px] flex-col items-start text-left w-full">' +
              '<span class="font-extrabold">' + z.label + '</span>' +
              '<span class="text-sm khtn-muted font-semibold">' + z.sub + '</span>' +
            '</button>'
          );
        }).join('');

        bodyHtml =
          '<div class="khtn-lab-split">' +
            '<div class="khtn-lab-stage">' +
              renderFridgeSvg() +
              '<p class="text-base khtn-muted text-center">Mẹo: Khải có thể <strong>chạm thẳng vào từng ngăn</strong> trên hình Tủ lạnh hoặc bấm nút bên phải!</p>' +
            '</div>' +
            '<div class="khtn-lab-controls">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<div class="text-base font-extrabold">Bước 1: Chọn thực phẩm cần cất</div>' +
                '<span class="text-base font-extrabold khtn-nums" style="color: var(--page-accent);">Điểm: ' + doneCount + '/5</span>' +
              '</div>' +
              '<div class="grid gap-2">' + itemBtns + '</div>' +
              '<div class="text-base font-extrabold pt-1">Bước 2: Chọn ngăn xếp cho ' + curItem.icon + ' ' + curItem.name + '</div>' +
              '<div class="grid sm:grid-cols-2 gap-2">' + zoneBtns + '</div>' +
              '<div class="khtn-lab-readout" style="border-left-color: ' + (labState.lastFeedback.ok ? 'var(--ok)' : 'var(--active-beacon)') + ';">' +
                labState.lastFeedback.text +
              '</div>' +
              (doneCount === FRIDGE_ITEMS.length
                ? '<div class="ch-qc-banner is-ok">🏆 <strong>Tuyệt vời!</strong> Khải đã xếp chuẩn 5/5 thực phẩm đúng nhiệt độ &amp; ATVSTP!</div>'
                : '') +
              '<div class="flex flex-wrap gap-2">' +
                '<button type="button" id="labFridgeReset" class="khtn-cta-subtle min-h-[44px]">↺ Xếp lại từ đầu</button>' +
                '<button type="button" data-lab-mode="cook" class="khtn-cta min-h-[44px]">🍳 Sang Chế biến &amp; Tháp Dinh dưỡng →</button>' +
              '</div>' +
            '</div>' +
          '</div>';
      } else {
        var m = COOK_METHODS[labState.cookKey];
        var cookBtns = Object.keys(COOK_METHODS).map(function (k) {
          var cm = COOK_METHODS[k];
          return '<button type="button" data-cook-key="' + k + '" class="toan-preset-btn' + (labState.cookKey === k ? ' is-active' : '') + '">' + cm.icon + ' ' + cm.label + '</button>';
        }).join('');

        var dishBtns = MEAL_DISHES.map(function (d) {
          var checked = labState.mealIds.indexOf(d.id) !== -1;
          return (
            '<button type="button" data-meal-id="' + d.id + '" class="toan-preset-btn text-left flex items-center justify-between gap-2' + (checked ? ' is-active' : '') + '">' +
              '<span>' + d.icon + ' ' + d.name + '</span>' +
              '<span class="khtn-nums font-extrabold">' + d.kcal + '</span>' +
            '</button>'
          );
        }).join('');

        bodyHtml =
          '<div class="khtn-lab-split">' +
            '<div class="khtn-lab-stage">' +
              renderCookAndPyramidSvg() +
              '<p class="text-base khtn-muted text-center">Quan sát <strong>độ giữ Vitamin (%)</strong> thay đổi khi đổi nhiệt độ chế biến và <strong>4 tầng Tháp</strong> bật sáng khi đủ nhóm chất!</p>' +
            '</div>' +
            '<div class="khtn-lab-controls">' +
              '<div class="text-base font-extrabold">1. Thử 6 phương pháp chế biến thực phẩm</div>' +
              '<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">' + cookBtns + '</div>' +
              '<div class="khtn-lab-readout">' +
                '<div><strong>✅ Ưu điểm (' + m.label + '):</strong> ' + m.pros + '</div>' +
                '<div class="mt-1.5"><strong>⚠️ Hạn chế / Lưu ý:</strong> ' + m.cons + '</div>' +
              '</div>' +
              '<div class="flex flex-wrap items-center justify-between gap-2 pt-1">' +
                '<div class="text-base font-extrabold">2. Ghép mâm cơm đủ 4 nhóm (kcal/100g)</div>' +
                '<div class="flex gap-2">' +
                  '<button type="button" id="labMealPreset" class="khtn-cta-subtle min-h-[44px]">🍚 Mâm chuẩn 10đ</button>' +
                  '<button type="button" id="labMealClear" class="khtn-cta-subtle min-h-[44px]">↺ Xoá chọn</button>' +
                '</div>' +
              '</div>' +
              '<div class="grid sm:grid-cols-2 gap-2">' + dishBtns + '</div>' +
            '</div>' +
          '</div>';
      }

      mount.innerHTML = headerHtml + bodyHtml + '</div>';

      /* Gắn sự kiện tương tác */
      mount.querySelectorAll('[data-lab-mode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          labState.mode = btn.getAttribute('data-lab-mode');
          renderLab();
        });
      });

      mount.querySelectorAll('[data-fridge-item]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          labState.selectedItem = btn.getAttribute('data-fridge-item');
          renderLab();
        });
      });

      mount.querySelectorAll('[data-fridge-zone], [data-svg-zone]').forEach(function (el) {
        el.addEventListener('click', function () {
          var zId = el.getAttribute('data-fridge-zone') || el.getAttribute('data-svg-zone');
          placeSelectedInto(zId);
        });
      });

      var fReset = document.getElementById('labFridgeReset');
      if (fReset) {
        fReset.addEventListener('click', function () {
          labState.placed = {};
          labState.selectedItem = 'beef';
          labState.lastFeedback = {
            ok: true,
            zone: '',
            text: 'Đã làm trống tủ lạnh! Khải hãy bắt đầu xếp lại 5 thực phẩm thật chuẩn nhé.'
          };
          renderLab();
        });
      }

      mount.querySelectorAll('[data-cook-key]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          labState.cookKey = btn.getAttribute('data-cook-key');
          renderLab();
        });
      });

      mount.querySelectorAll('[data-meal-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-meal-id');
          var idx = labState.mealIds.indexOf(id);
          if (idx === -1) labState.mealIds.push(id);
          else labState.mealIds.splice(idx, 1);
          renderLab();
        });
      });

      var mPreset = document.getElementById('labMealPreset');
      if (mPreset) {
        mPreset.addEventListener('click', function () {
          labState.mealIds = ['com', 'thitkho', 'canhngot', 'raumuong', 'dudu'];
          renderLab();
        });
      }

      var mClear = document.getElementById('labMealClear');
      if (mClear) {
        mClear.addEventListener('click', function () {
          labState.mealIds = [];
          renderLab();
        });
      }
    }

    renderLab();
  };
})();
