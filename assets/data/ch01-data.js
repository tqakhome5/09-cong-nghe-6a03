/**
 * assets/data/ch01-data.js — Dữ liệu Chương I: Nhà ở & Lab SVG Ngôi nhà Thông minh
 * Công nghệ 6 (Kết nối tri thức với cuộc sống) — Lớp 6A03
 * Chuẩn Global Skill sgk-to-web v4.3 · ChapterEngine v4.3 · 9 Luật Thép
 */
(function () {
  'use strict';

  window.CN6_CHAPTER_LESSONS = window.CN6_CHAPTER_LESSONS || {};
  window.CN6_LABS = window.CN6_LABS || {};

  /* =========================================================================
   * 1. DỮ LIỆU 3 BÀI SGK (5 MẢNH CHUẨN), BẢNG CHE Ô, BẪY, TỰ LUẬN & QUIZ 5 SAO
   * ========================================================================= */
  window.CN6_CHAPTER_LESSONS.ch01 = {
    id: 'ch01',
    code: 'Chương I',
    title: 'Nhà ở',
    principleTitle: 'Nguyên lý gốc Chương I — Nhà bền từ nền móng, thông minh nhờ chu trình Nhận lệnh → Xử lí → Chấp hành',
    principle: 'Một ngôi nhà bền đẹp bắt đầu từ kết cấu và vật liệu hợp với thiên nhiên, xây đúng 3 bước Thiết kế → Thi công thô → Hoàn thiện, và trở nên thông minh khi vận hành theo chu trình Nhận lệnh → Xử lí → Chấp hành để sống tiện nghi, an toàn, tiết kiệm năng lượng.',
    ttsSummary: 'Chương 1 Nhà ở gồm 3 bài học cốt lõi. Nguyên lý gốc: ngôi nhà bảo vệ con người trước thiên nhiên và xã hội, bền vững nhờ kết cấu 7 bộ phận, vật liệu phù hợp và quy trình xây dựng 3 bước Thiết kế, Thi công thô, Hoàn thiện. Ngôi nhà thông minh hoạt động theo chu trình Nhận lệnh, Xử lí, Chấp hành, mang lại 3 đặc điểm nổi bật là tiện ích, an ninh an toàn và tiết kiệm năng lượng.',
    bridge: {
      prev: null,
      next: {
        label: 'Chương II · Thực phẩm',
        href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html'
      },
      why: 'Từ ngôi nhà vững chắc, tiện nghi đến gian bếp an toàn (Chương II) và hệ thống đồ dùng điện (Chương IV).'
    },

    lessons: [
      /* -------------------------------------------------------------------
       * BÀI 1: KHÁI QUÁT VỀ NHÀ Ở (SGK tr. 8–11)
       * ------------------------------------------------------------------- */
      {
        num: 'Bài 1',
        name: 'Khái quát về nhà ở',
        pages: 'tr. 8–11',
        core: 'Nhà ở bảo vệ con người trước thiên nhiên, xã hội và phục vụ sinh hoạt; gồm 7 bộ phận chính, chia các khu vực chức năng rõ ràng và có 5 kiểu kiến trúc đặc trưng Việt Nam.',
        example: 'Nhà sàn miền núi dựng trên cột cao để tránh ẩm ướt, thú dữ và gầm sàn cất nông cụ; còn nhà nổi Đồng bằng sông Cửu Long đặt trên phao nổi trực tiếp trên mặt sông.',
        hook: 'Nhà ở là lá chắn bảo vệ thân thể và tổ ấm nuôi dưỡng cảm xúc: cấu tạo chuẩn gồm 7 phần từ móng lên mái, bên trong chia 5 khu vực chức năng, bên ngoài biến hoá theo khí hậu và địa hình từng vùng miền.',
        whenUsed: 'Gặp câu hỏi về vai trò nhà ở, chỉ tên 7 bộ phận cấu tạo, phân chia khu vực chức năng cho gia đình hoặc nhận diện 5 kiến trúc nhà ở Việt Nam.',
        tts: 'Bài 1 Khái quát về nhà ở. Nhà ở giúp bảo vệ con người trước tác động xấu của thiên nhiên, xã hội, phục vụ sinh hoạt, tạo cảm giác thân thuộc và riêng tư. Cấu tạo chung có 7 phần: móng nhà, sàn nhà, khung nhà, tường nhà, mái nhà, cửa ra vào và cửa sổ. Bên trong thường chia 5 khu vực chức năng: sinh hoạt chung, nghỉ ngơi, thờ cúng, nấu ăn và vệ sinh. Năm kiến trúc đặc trưng của Việt Nam gồm: nhà ở nông thôn truyền thống, nhà ở mặt phố, nhà ở chung cư, nhà sàn và nhà nổi.',
        visualSvg:
          '<svg viewBox="0 0 360 210" class="w-full h-auto" role="img" aria-label="Mặt cắt cấu tạo 7 bộ phận chính của nhà ở">' +
            '<rect x="0" y="0" width="360" height="210" rx="12" fill="var(--surface-soft)" />' +
            '<rect x="14" y="168" width="332" height="28" rx="6" fill="var(--border)" opacity="0.55" />' +
            '<rect x="64" y="162" width="196" height="22" rx="3" fill="var(--muted)" opacity="0.72" />' +
            '<rect x="68" y="152" width="188" height="10" rx="2" fill="var(--active-beacon)" opacity="0.85" />' +
            '<rect x="74" y="88" width="176" height="64" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />' +
            '<rect x="74" y="88" width="12" height="64" fill="var(--page-accent)" />' +
            '<rect x="152" y="88" width="10" height="64" fill="var(--page-accent)" />' +
            '<rect x="74" y="88" width="88" height="9" fill="var(--page-accent)" />' +
            '<rect x="162" y="88" width="88" height="64" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.5" />' +
            '<rect x="176" y="106" width="26" height="46" rx="2" fill="var(--page-accent)" opacity="0.85" />' +
            '<circle cx="197" cy="130" r="2.2" fill="var(--surface)" />' +
            '<rect x="212" y="106" width="26" height="24" rx="2" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="2" />' +
            '<line x1="225" y1="106" x2="225" y2="130" stroke="var(--page-accent)" stroke-width="1.5" />' +
            '<polygon points="58,88 162,32 266,88" fill="var(--active-beacon)" opacity="0.88" stroke="var(--ink)" stroke-width="1.2" />' +
            '<line x1="162" y1="44" x2="112" y2="86" stroke="var(--surface)" stroke-width="2" stroke-dasharray="4 3" />' +
            '<line x1="162" y1="44" x2="212" y2="86" stroke="var(--surface)" stroke-width="2" stroke-dasharray="4 3" />' +
            '<line x1="120" y1="54" x2="54" y2="34" stroke="var(--ink)" stroke-width="1.2" />' +
            '<text x="12" y="37" fill="var(--ink)" font-size="11" font-weight="700">1. Mái nhà</text>' +
            '<line x1="80" y1="102" x2="56" y2="96" stroke="var(--ink)" stroke-width="1.2" />' +
            '<text x="10" y="99" fill="var(--ink)" font-size="11" font-weight="700">2. Khung</text>' +
            '<line x1="72" y1="156" x2="52" y2="144" stroke="var(--ink)" stroke-width="1.2" />' +
            '<text x="10" y="147" fill="var(--ink)" font-size="11" font-weight="700">3. Sàn nhà</text>' +
            '<line x1="68" y1="176" x2="52" y2="184" stroke="var(--ink)" stroke-width="1.2" />' +
            '<text x="10" y="187" fill="var(--ink)" font-size="11" font-weight="700">4. Móng</text>' +
            '<line x1="246" y1="96" x2="274" y2="74" stroke="var(--ink)" stroke-width="1.2" />' +
            '<text x="276" y="77" fill="var(--ink)" font-size="11" font-weight="700">5. Tường nhà</text>' +
            '<line x1="238" y1="118" x2="274" y2="114" stroke="var(--ink)" stroke-width="1.2" />' +
            '<text x="276" y="117" fill="var(--ink)" font-size="11" font-weight="700">6. Cửa sổ</text>' +
            '<line x1="202" y1="138" x2="274" y2="148" stroke="var(--ink)" stroke-width="1.2" />' +
            '<text x="276" y="151" fill="var(--ink)" font-size="11" font-weight="700">7. Cửa ra vào</text>' +
            '<text x="180" y="204" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="600">7 bộ phận cấu tạo chính của nhà ở (Hình 1.2 SGK)</text>' +
          '</svg>',
        points: [
          {
            label: 'Vai trò của nhà ở',
            body: 'Bảo vệ con người trước tác động xấu của thiên nhiên (nắng, mưa, bão) và xã hội; phục vụ nhu cầu sinh hoạt của cá nhân, gia đình; mang lại cảm giác <strong>thân thuộc</strong>, niềm vui tích cực và <strong>sự riêng tư</strong>. Cách đây khoảng 8000 năm, khi có nông nghiệp, con người ít dịch chuyển hơn nên nhà ở mang tính nhân tạo rõ nét hơn.'
          },
          {
            label: 'Cấu tạo chung (7 bộ phận chính)',
            body: 'Gồm 7 phần từ dưới lên trên và bao quanh: <strong>móng nhà</strong> (chìm dưới đất nâng đỡ công trình), <strong>sàn nhà</strong>, <strong>khung nhà</strong> (cột–dầm chịu lực), <strong>tường nhà</strong>, <strong>mái nhà</strong>, <strong>cửa ra vào</strong> và <strong>cửa sổ</strong>.'
          },
          {
            label: '5 khu vực chức năng & Tính vùng miền',
            body: 'Không gian bên trong thường chia thành: <strong>sinh hoạt chung</strong> (phòng khách), <strong>nghỉ ngơi</strong> (phòng ngủ), <strong>thờ cúng</strong>, <strong>nấu ăn</strong> (bếp) và <strong>vệ sinh</strong>. Kiến trúc nhà còn mang tính vùng miền, phụ thuộc địa lí, khí hậu, kinh tế, văn hoá, xã hội.'
          },
          {
            label: '5 kiến trúc đặc trưng Việt Nam & Thuật ngữ Gian nhà',
            body: '<strong>Nông thôn</strong>: nhà chính 3–5 gian, tách bếp và kho. <strong>Thành thị</strong>: nhà mặt phố (nhiều tầng, tiết kiệm đất, vừa ở vừa kinh doanh) và chung cư (căn hộ riêng + khu chung như gửi xe, mua bán). <strong>Đặc thù</strong>: nhà sàn (dựng trên cột cao, gầm cất công cụ) và nhà nổi (hệ thống phao trên nước, cố định hoặc di động). <em>Gian nhà</em> là phần không gian giới hạn bằng hàng cột hay bức tường.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Liên hệ kiến trúc nhà ở với đặc điểm vùng miền',
            problem: 'Nhà sàn và nhà nổi phù hợp với những vùng nào ở nước ta? Vì sao người dân chọn hai kiểu nhà đó?',
            hint: 'Nghĩ ngay đến địa hình vùng núi cao ẩm ướt và vùng sông nước nhiều kênh rạch của Việt Nam.',
            steps: [
              '<strong>Bước 1 — Nhà sàn:</strong> Phù hợp với <strong>vùng núi cao, trung du</strong> (như Tây Bắc, Tây Nguyên) có địa hình dốc, ẩm ướt và nhiều rừng cây.',
              '<strong>Bước 2 — Lí do chọn nhà sàn:</strong> Dựng sàn cao trên cột giúp tránh ẩm thấp, côn trùng, thú dữ; phần sàn để ở–nấu ăn, phần gầm dưới sàn cất giữ công cụ lao động rất tiện lợi.',
              '<strong>Bước 3 — Nhà nổi:</strong> Phù hợp với <strong>vùng sông nước</strong> (tiêu biểu là Đồng bằng sông Cửu Long) có hệ thống sông rạch chằng chịt, mùa nước nổi dâng cao.',
              '<strong>Bước 4 — Chốt ý:</strong> Hệ thống phao dưới sàn giúp nhà nổi trực tiếp trên mặt nước, thích ứng mực nước lên xuống, thuận tiện đi lại và nuôi trồng thuỷ sản.'
            ]
          },
          {
            type: 'Dạng 2 · Nhận diện 5 khu vực chức năng trong mặt bằng nhà ở',
            problem: 'Khi vẽ sơ đồ nhà cho gia đình 4 người (bố, mẹ và hai con), cần bố trí những khu vực chức năng nào và lưu ý vị trí ra sao?',
            hint: 'Kể đủ 5 khu vực trong SGK rồi đặt khu tiếp khách–thờ cúng ở mặt trước/trang trọng, phòng ngủ kín đáo, bếp thoáng khí.',
            steps: [
              '<strong>Bước 1 — Đủ 5 khu vực chuẩn SGK:</strong> Khu sinh hoạt chung (phòng khách), khu thờ cúng, khu nghỉ ngơi (2 phòng ngủ cho bố mẹ và hai con), khu nấu ăn (bếp–ăn) và khu vệ sinh.',
              '<strong>Bước 2 — Vị trí hợp lí:</strong> Khu sinh hoạt chung đặt ngay sau cửa ra vào; khu thờ cúng đặt nơi trang trọng, cao ráo; phòng ngủ có cửa sổ thoáng và đảm bảo riêng tư.',
              '<strong>Bước 3 — Tiện nghi & vệ sinh:</strong> Khu nấu ăn gần khu vệ sinh để thuận tiện cấp thoát nước nhưng có cửa thoát mùi, tách biệt phòng ngủ.'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Nhầm Cấu tạo nhà ở với Khu vực chức năng',
            wrong: 'Kể "phòng khách, phòng bếp, phòng ngủ" khi đề hỏi về <strong>cấu tạo</strong> của nhà ở.',
            right: '<strong>Cấu tạo</strong> là 7 bộ phận vật lí (móng, sàn, khung, tường, mái, cửa ra vào, cửa sổ). Còn phòng khách, bếp, ngủ, thờ cúng, vệ sinh là <strong>khu vực chức năng</strong>.'
          },
          {
            title: 'Nhầm đặc điểm Nhà mặt phố với Nhà chung cư',
            wrong: 'Cho rằng cứ nhà nhiều tầng ở thành phố thì đều gọi là nhà chung cư.',
            right: '<strong>Nhà mặt phố</strong> xây sát nhau mặt đường, thường 1 gia đình vừa ở vừa kinh doanh. <strong>Nhà chung cư</strong> phục vụ nhiều gia đình, chia thành các <em>căn hộ</em> riêng kèm không gian chung (hầm xe, sân chơi, siêu thị).'
          }
        ],
        quickCheck: [
          {
            q: 'Bộ phận nào nằm chìm sâu dưới mặt đất, làm chân đế nâng đỡ toàn bộ ngôi nhà?',
            opts: ['Sàn nhà', 'Móng nhà', 'Khung nhà', 'Tường nhà'],
            ans: 1,
            exp: 'Móng nhà nằm dưới cùng trong lòng đất để truyền tải trọng và nâng đỡ toàn bộ công trình.'
          },
          {
            q: 'Theo SGK Công nghệ 6, "Gian nhà" được hiểu chính xác là gì?',
            opts: [
              'Khoảng sân rộng lát gạch phía trước nhà',
              'Phần không gian trong ngôi nhà được giới hạn bằng các hàng cột hay bức tường',
              'Khu vực nhà bếp và nhà kho tách riêng ngoài vườn',
              'Toàn bộ không gian sinh hoạt chung của khu chung cư'
            ],
            ans: 1,
            exp: 'Giải nghĩa thuật ngữ SGK tr. 10: Gian nhà là phần không gian trong ngôi nhà được giới hạn bằng các hàng cột hay bức tường.'
          },
          {
            q: 'Kiểu kiến trúc nào có hệ thống phao đặt dưới sàn, có thể cố định hoặc di động trên mặt nước?',
            opts: ['Nhà sàn', 'Nhà ba gian', 'Nhà nổi', 'Nhà mặt phố'],
            ans: 2,
            exp: 'Nhà nổi ở vùng sông nước (như Đồng bằng sông Cửu Long) có hệ thống phao nâng dưới sàn giúp nhà nổi trên mặt nước.'
          }
        ]
      },

      /* -------------------------------------------------------------------
       * BÀI 2: XÂY DỰNG NHÀ Ở (SGK tr. 12–15)
       * ------------------------------------------------------------------- */
      {
        num: 'Bài 2',
        name: 'Xây dựng nhà ở',
        pages: 'tr. 12–15',
        core: 'Xây dựng nhà ở kết hợp vật liệu tự nhiên và nhân tạo để đảm bảo bền đẹp, tiến hành theo đúng 3 bước chính: Thiết kế → Thi công thô → Hoàn thiện.',
        example: 'Trộn cát, xi măng và nước tạo ra vữa để xây tường gạch; thêm đá nhỏ vào hỗn hợp đó sẽ tạo thành bê tông đổ móng, cột chịu lực.',
        hook: 'Ngôi nhà vững bền đi qua 3 bước không thể đảo ngược: Thiết kế trên bản vẽ → Thi công thô dựng bộ xương → Hoàn thiện làm đẹp và lắp thiết bị sử dụng.',
        whenUsed: 'Gặp câu hỏi phân loại vật liệu tự nhiên/nhân tạo, công thức trộn vữa–bê tông, sắp xếp các công việc xây nhà theo 3 bước hoặc vai trò kĩ sư xây dựng.',
        tts: 'Bài 2 Xây dựng nhà ở. Vật liệu làm nhà gồm vật liệu tự nhiên như đất, đá, cát, gỗ, tre và vật liệu nhân tạo như gạch nung, thép, kính, thạch cao. Sáu vật liệu phổ biến là gỗ, gạch ngói, đá, thép, cát và xi măng. Cát trộn xi măng và nước tạo vữa xây dựng; thêm đá nhỏ tạo bê tông. Ba bước chính xây nhà gồm: một là Thiết kế, hai là Thi công thô dựng móng, khung, tường, mái và đi đường ống điện nước, ba là Hoàn thiện gồm trát sơn tường, lát nền, lắp thiết bị điện nước và nội thất.',
        visualSvg:
          '<svg viewBox="0 0 360 210" class="w-full h-auto" role="img" aria-label="Sơ đồ 3 bước chính xây dựng nhà ở và công thức vữa bê tông">' +
            '<rect x="0" y="0" width="360" height="210" rx="12" fill="var(--surface-soft)" />' +
            '<rect x="14" y="20" width="98" height="72" rx="10" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="2" />' +
            '<text x="63" y="42" text-anchor="middle" fill="var(--page-accent)" font-size="11" font-weight="800">1. THIẾT KẾ</text>' +
            '<text x="63" y="60" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">Bản vẽ kĩ thuật</text>' +
            '<text x="63" y="76" text-anchor="middle" fill="var(--muted)" font-size="11">Dự trù vật liệu</text>' +
            '<line x1="112" y1="56" x2="128" y2="56" stroke="var(--page-accent)" stroke-width="2.5" />' +
            '<polygon points="126,51 134,56 126,61" fill="var(--page-accent)" />' +
            '<rect x="134" y="20" width="98" height="72" rx="10" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2" />' +
            '<text x="183" y="42" text-anchor="middle" fill="var(--page-accent)" font-size="11" font-weight="800">2. THI CÔNG THÔ</text>' +
            '<text x="183" y="60" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">Móng, khung, tường</text>' +
            '<text x="183" y="76" text-anchor="middle" fill="var(--muted)" font-size="11">Mái, đi dây ống</text>' +
            '<line x1="232" y1="56" x2="248" y2="56" stroke="var(--page-accent)" stroke-width="2.5" />' +
            '<polygon points="246,51 254,56 246,61" fill="var(--page-accent)" />' +
            '<rect x="254" y="20" width="92" height="72" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="2" />' +
            '<text x="300" y="42" text-anchor="middle" fill="var(--ok)" font-size="11" font-weight="800">3. HOÀN THIỆN</text>' +
            '<text x="300" y="60" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">Trát, sơn, lát nền</text>' +
            '<text x="300" y="76" text-anchor="middle" fill="var(--muted)" font-size="11">Thiết bị &amp; nội thất</text>' +
            '<rect x="14" y="112" width="160" height="76" rx="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" />' +
            '<text x="94" y="133" text-anchor="middle" fill="var(--page-accent)" font-size="11" font-weight="800">🧱 VỮA XÂY DỰNG</text>' +
            '<text x="94" y="154" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Cát + Xi măng + Nước</text>' +
            '<text x="94" y="174" text-anchor="middle" fill="var(--muted)" font-size="11">Gắn kết gạch, trát tường</text>' +
            '<rect x="186" y="112" width="160" height="76" rx="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" />' +
            '<text x="266" y="133" text-anchor="middle" fill="var(--active-beacon)" font-size="11" font-weight="800">🪨 BÊ TÔNG CHỊU LỰC</text>' +
            '<text x="266" y="154" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Đá nhỏ + Cát + Xi măng + Nước</text>' +
            '<text x="266" y="174" text-anchor="middle" fill="var(--muted)" font-size="11">Đổ móng, cột, dầm, sàn</text>' +
          '</svg>',
        points: [
          {
            label: 'Vật liệu tự nhiên vs Vật liệu nhân tạo',
            body: '<strong>Tự nhiên</strong> (sẵn có): đất, đá, cát, gỗ, tre,... <strong>Nhân tạo</strong> (con người chế tạo): gạch nung, thép, kính, thạch cao,... Gạch xuất hiện hơn 5000 năm trước, nay nung ở khoảng <strong>1200°C</strong> để tăng chịu lực và tuổi thọ. Sản xuất 1 tấn xi măng thải hơn 1 tấn khí CO<sub>2</sub> nên cần công nghệ thân thiện môi trường.'
          },
          {
            label: '6 vật liệu phổ biến & Công thức trộn (Hình 2.1)',
            body: '<strong>Gỗ</strong>: khung, mái, sàn, giá đỡ, nội thất. <strong>Gạch, ngói</strong>: tường, mái. <strong>Đá</strong>: xây tường; <em>đá nhỏ + cát + xi măng + nước</em> tạo <strong>bê tông</strong>. <strong>Thép</strong>: khung, cột. <strong>Cát</strong> và <strong>Xi măng</strong> + nước tạo <strong>vữa xây dựng</strong>.'
          },
          {
            label: '3 bước chính xây dựng nhà ở',
            body: '<strong>1. Thiết kế</strong>: giúp chủ nhà hình dung ngôi nhà, đảm bảo kĩ thuật vững chắc, chuẩn bị vật liệu và kinh phí. <strong>2. Thi công thô</strong>: làm móng, khung tường, xây tường, cán nền, làm mái, lắp khung cửa, đi đường ống nước và đường điện. <strong>3. Hoàn thiện</strong>: trát và sơn tường, lát nền, lắp đặt thiết bị điện, nước và nội thất.'
          },
          {
            label: 'Thuật ngữ Nội thất, Thi công & Kĩ sư xây dựng',
            body: '<em>Nội thất</em>: đồ đạc, tiện nghi và cách bài trí bên trong ngôi nhà. <em>Thi công</em>: tiến hành xây dựng theo thiết kế (gồm thi công thô và hoàn thiện). <strong>Kĩ sư xây dựng</strong> tốt nghiệp đại học chuyên ngành xây dựng, phụ trách thiết kế, tổ chức thi công, kiểm tra và giám sát công trình đúng thiết kế.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Phân loại công việc xây nhà theo 3 bước chính (Hình 2.3)',
            problem: 'Xếp 5 công việc sau vào đúng thứ tự 3 bước xây nhà: (a) Trộn vữa xây dựng, (b) Lắp đặt thiết bị điện, (c) Xây tường gạch, (d) Sơn tường nhà, (e) Vẽ bản thiết kế.',
            hint: 'Xác định việc nào nằm trên giấy (Thiết kế), việc nào dựng phần khung tường (Thi công thô), và việc nào làm đẹp–lắp đồ dùng (Hoàn thiện).',
            steps: [
              '<strong>Bước 1 — Giai đoạn Thiết kế:</strong> Công việc <strong>(e) Vẽ bản thiết kế</strong> đi đầu tiên để xác định kết cấu, vật liệu và kinh phí.',
              '<strong>Bước 2 — Giai đoạn Thi công thô:</strong> Công việc <strong>(a) Trộn vữa xây dựng</strong> rồi đến <strong>(c) Xây tường gạch</strong> để dựng hình khối ngôi nhà.',
              '<strong>Bước 3 — Giai đoạn Hoàn thiện:</strong> Công việc <strong>(d) Sơn tường nhà</strong> và <strong>(b) Lắp đặt thiết bị điện</strong> giúp ngôi nhà đẹp và sẵn sàng sử dụng.',
              '<strong>Bước 4 — Thứ tự chốt:</strong> <strong>(e) → (a) → (c) → (d) → (b)</strong>.'
            ]
          },
          {
            type: 'Dạng 2 · Đề xuất vật liệu phù hợp cho một kiểu nhà cụ thể',
            problem: 'Đề xuất vật liệu xây dựng cho một ngôi nhà sàn miền núi và giải thích vì sao chọn các vật liệu đó.',
            hint: 'Kết hợp vật liệu sẵn có tại địa phương (gỗ, tre, đá) với vật liệu hiện đại tăng độ bền (gạch, ngói, bê tông).',
            steps: [
              '<strong>Bước 1 — Phần chân móng & cột:</strong> Dùng <strong>đá</strong> hoặc <strong>bê tông cốt thép</strong> kê chân cột để chống mối mọt, ẩm ướt từ đất.',
              '<strong>Bước 2 — Khung, sàn, vách:</strong> Dùng <strong>gỗ</strong> (hoặc tre kết hợp gỗ) sẵn có ở vùng núi, nhẹ, chịu lực tốt và mát về mùa hè.',
              '<strong>Bước 3 — Phần mái:</strong> Lợp <strong>ngói</strong> hoặc tôn cách nhiệt giúp thoát nước mưa nhanh, bền lâu trước gió bão.'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Nhầm công thức Vữa xây dựng với Bê tông',
            wrong: 'Nghĩ rằng vữa xây dựng và bê tông đều có thành phần giống nhau.',
            right: '<strong>Vữa</strong> = Cát + Xi măng + Nước (dùng để kết dính gạch, trát tường). <strong>Bê tông</strong> = thêm <strong>Đá nhỏ</strong> vào vữa để tạo khối cứng chịu lực lớn.'
          },
          {
            title: 'Nhầm "làm đường ống nước, đường điện" sang bước Hoàn thiện',
            wrong: 'Xếp việc đi đường ống nước, đường dây điện âm tường vào bước Hoàn thiện.',
            right: 'Đi <strong>đường ống nước, đường điện</strong> thuộc bước <strong>Thi công thô</strong> (đi ngầm trước khi trát tường). Lắp <strong>thiết bị điện, nước</strong> (đèn, công tắc, vòi sen) mới thuộc bước <strong>Hoàn thiện</strong>.'
          }
        ],
        quickCheck: [
          {
            q: 'Hỗn hợp gồm đá nhỏ, cát, xi măng và nước tạo thành vật liệu nào dưới đây?',
            opts: ['Vữa xây dựng', 'Thạch cao', 'Bê tông', 'Gạch không nung'],
            ans: 2,
            exp: 'Theo Bảng 2.1 SGK tr. 13: Đá nhỏ kết hợp với cát, xi măng, nước tạo thành bê tông.'
          },
          {
            q: 'Công việc nào sau đây thuộc bước Hoàn thiện trong xây dựng nhà ở?',
            opts: ['Làm móng nhà và đổ cột', 'Xây tường gạch và làm mái', 'Lắp khung cửa và đi ống nước', 'Trát sơn tường, lát nền và lắp nội thất'],
            ans: 3,
            exp: 'Hoàn thiện gồm trát và sơn tường, lát nền, lắp đặt thiết bị điện, nước và nội thất.'
          },
          {
            q: 'Nhóm vật liệu nào sau đây gồm hoàn toàn các vật liệu nhân tạo?',
            opts: ['Gỗ, tre, đá, cát', 'Gạch nung, thép, kính, thạch cao', 'Đất, cát, thép, kính', 'Đá, gỗ, gạch nung, xi măng'],
            ans: 1,
            exp: 'Gạch nung, thép, kính, thạch cao là các vật liệu nhân tạo do con người chế tạo; đất, đá, cát, gỗ, tre là vật liệu tự nhiên.'
          }
        ]
      },

      /* -------------------------------------------------------------------
       * BÀI 3: NGÔI NHÀ THÔNG MINH (SGK tr. 16–19)
       * ------------------------------------------------------------------- */
      {
        num: 'Bài 3',
        name: 'Ngôi nhà thông minh',
        pages: 'tr. 16–19',
        core: 'Ngôi nhà thông minh trang bị hệ thống điều khiển tự động hoặc bán tự động theo chu trình Nhận lệnh → Xử lí → Chấp hành, nổi bật với 3 đặc điểm: Tiện ích, An ninh an toàn và Tiết kiệm năng lượng.',
        example: 'Khi trời tối và có người bước vào hành lang, cảm biến nhận lệnh truyền về bộ xử lí để công tắc chấp hành tự bật đèn LED, ra khỏi phòng đèn tự tắt.',
        hook: 'Bí quyết của mọi thiết bị nhà thông minh nằm gọn trong 3 bước: Nhận lệnh (cảm biến/ứng dụng) → Xử lí (bộ điều khiển) → Chấp hành (đèn, rèm, điều hoà tự chạy đúng lúc, đúng chỗ).',
        whenUsed: 'Gặp câu hỏi ghép mô tả vào 5 nhóm hệ thống nhà thông minh, vẽ sơ đồ nguyên lí hoạt động, nêu 3 đặc điểm hoặc đề xuất biện pháp tiết kiệm năng lượng trong gia đình.',
        tts: 'Bài 3 Ngôi nhà thông minh. Ngôi nhà thông minh được trang bị hệ thống điều khiển tự động hay bán tự động cho 5 nhóm thiết bị: an ninh an toàn, chiếu sáng, kiểm soát nhiệt độ, giải trí và thiết bị gia dụng. Mọi hệ thống hoạt động theo nguyên lí 3 bước: Nhận lệnh, Xử lí, Chấp hành. Ba đặc điểm nổi bật là tiện ích, an ninh an toàn và tiết kiệm năng lượng. Để tiết kiệm năng lượng trong gia đình, cần dùng đúng lúc đúng chỗ, thiết kế thông thoáng lấy ánh sáng tự nhiên, dùng vật liệu cách nhiệt, chọn thiết bị tiết kiệm điện, tận dụng năng lượng gió mặt trời và dùng thiết bị đúng cách.',
        visualSvg:
          '<svg viewBox="0 0 360 210" class="w-full h-auto" role="img" aria-label="Sơ đồ khối Nhận lệnh, Xử lí, Chấp hành và 5 hệ thống ngôi nhà thông minh">' +
            '<rect x="0" y="0" width="360" height="210" rx="12" fill="var(--surface-soft)" />' +
            '<text x="180" y="22" text-anchor="middle" fill="var(--page-accent)" font-size="11" font-weight="800">NGUYÊN LÍ HOẠT ĐỘNG NHÀ THÔNG MINH</text>' +
            '<rect x="16" y="34" width="94" height="50" rx="10" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2" />' +
            '<text x="63" y="55" text-anchor="middle" fill="var(--page-accent)" font-size="12" font-weight="800">1. Nhận lệnh</text>' +
            '<text x="63" y="72" text-anchor="middle" fill="var(--muted)" font-size="10">Cảm biến · App</text>' +
            '<line x1="110" y1="59" x2="127" y2="59" stroke="var(--active-beacon)" stroke-width="2.5" />' +
            '<polygon points="125,54 133,59 125,64" fill="var(--active-beacon)" />' +
            '<rect x="133" y="34" width="94" height="50" rx="10" fill="var(--surface)" stroke="var(--active-beacon)" stroke-width="2" />' +
            '<text x="180" y="55" text-anchor="middle" fill="var(--active-beacon)" font-size="12" font-weight="800">2. Xử lí</text>' +
            '<text x="180" y="72" text-anchor="middle" fill="var(--muted)" font-size="10">Bộ điều khiển</text>' +
            '<line x1="227" y1="59" x2="244" y2="59" stroke="var(--ok)" stroke-width="2.5" />' +
            '<polygon points="242,54 250,59 242,64" fill="var(--ok)" />' +
            '<rect x="250" y="34" width="94" height="50" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="2" />' +
            '<text x="297" y="55" text-anchor="middle" fill="var(--ok)" font-size="12" font-weight="800">3. Chấp hành</text>' +
            '<text x="297" y="72" text-anchor="middle" fill="var(--muted)" font-size="10">Đèn · Rèm · Cửa</text>' +
            '<text x="180" y="108" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800">5 NHÓM HỆ THỐNG ĐIỀU KHIỂN THÔNG MINH</text>' +
            '<rect x="14" y="118" width="104" height="34" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" />' +
            '<text x="66" y="139" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">🔒 An ninh, an toàn</text>' +
            '<rect x="128" y="118" width="104" height="34" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" />' +
            '<text x="180" y="139" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">💡 Chiếu sáng, rèm</text>' +
            '<rect x="242" y="118" width="104" height="34" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" />' +
            '<text x="294" y="139" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">❄️ Nhiệt độ, quạt</text>' +
            '<rect x="52" y="162" width="122" height="34" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" />' +
            '<text x="113" y="183" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">📺 Giải trí, âm thanh</text>' +
            '<rect x="186" y="162" width="122" height="34" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" />' +
            '<text x="247" y="183" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">🧺 Gia dụng, tủ lạnh</text>' +
          '</svg>',
        points: [
          {
            label: 'Khái niệm, 5 nhóm hệ thống & Dấu mốc Nikola Tesla',
            body: 'Nhà thông minh lắp hệ thống điều khiển <strong>tự động</strong> hoặc bán tự động cho 5 nhóm: <strong>an ninh–an toàn</strong> (camera, khoá, báo cháy), <strong>chiếu sáng</strong> (đèn, rèm), <strong>kiểm soát nhiệt độ</strong> (điều hoà, quạt), <strong>giải trí</strong> (tivi, âm thanh) và <strong>thiết bị gia dụng</strong> (tủ lạnh, máy giặt). <em>Tự động</em> là khả năng tự hoạt động không cần con người thường xuyên điều khiển. Năm 1898, Nikola Tesla sáng chế điều khiển thuyền từ xa mở đầu cho công nghệ điều khiển từ xa.'
          },
          {
            label: 'Nguyên lí hoạt động 3 bước',
            body: '<strong>Nhận lệnh → Xử lí → Chấp hành</strong>. Lệnh điều khiển (giọng nói, tin nhắn, ứng dụng, cảm biến) được thiết bị nhận lệnh thu vào, truyền đến bộ phận xử lí phân tích, rồi gửi tới bộ phận chấp hành để bật/tắt cửa, rèm, đèn và các đồ dùng điện.'
          },
          {
            label: '3 đặc điểm của ngôi nhà thông minh',
            body: '<strong>1. Tiện ích:</strong> điều khiển từ xa qua internet (điện thoại, máy tính bảng) và tự chạy theo thói quen chủ nhà. <strong>2. An ninh, an toàn:</strong> cảnh báo đột nhập, quên đóng cửa, cháy nổ bằng đèn, chuông, tin nhắn, cuộc gọi tự động. <strong>3. Tiết kiệm năng lượng:</strong> giám sát dùng năng lượng hợp lí và tận dụng năng lượng gió, mặt trời.'
          },
          {
            label: '5 lưu ý sử dụng năng lượng tiết kiệm & hiệu quả',
            body: 'Dùng đúng lúc, đúng chỗ, ít năng lượng mà vẫn đủ nhu cầu: (1) Thiết kế thông thoáng, tăng ánh sáng tự nhiên; (2) Dùng vật liệu cách nhiệt tốt; (3) Chọn thiết bị tiết kiệm năng lượng; (4) Tận dụng năng lượng gió, mặt trời; (5) Sử dụng thiết bị đúng cách.'
          }
        ],
        workedExamples: [
          {
            type: 'Dạng 1 · Ghép tình huống thực tế vào đúng hệ thống nhà thông minh (Luyện tập tr. 17)',
            problem: 'Cho 4 tình huống: (1) Đèn tự bật khi trời tối, tắt khi trời sáng; (2) Màn hình hiện ảnh khách đứng trước cửa; (3) Tivi tự mở kênh yêu thích; (4) Trước khi về nhà, phòng tự giảm nhiệt độ đủ mát. Mỗi tình huống thuộc hệ thống nào?',
            hint: 'Nhìn từ khoá thiết bị hoạt động chính: đèn → chiếu sáng, khách ở cửa → an ninh, tivi → giải trí, giảm nhiệt độ → kiểm soát nhiệt độ.',
            steps: [
              '<strong>Bước 1 — Tình huống (1):</strong> Đèn tự bật/tắt theo ánh sáng thuộc <strong>hệ thống chiếu sáng thông minh</strong>.',
              '<strong>Bước 2 — Tình huống (2):</strong> Màn hình hiện ảnh khách ở cửa thuộc <strong>hệ thống an ninh, an toàn</strong>.',
              '<strong>Bước 3 — Tình huống (3):</strong> Tivi tự mở kênh yêu thích thuộc <strong>hệ thống giải trí thông minh</strong>.',
              '<strong>Bước 4 — Tình huống (4):</strong> Phòng tự làm mát trước khi người về thuộc <strong>hệ thống kiểm soát nhiệt độ</strong>.'
            ]
          },
          {
            type: 'Dạng 2 · Nhận diện lãng phí điện & đề xuất cách sửa trong gia đình',
            problem: 'Buổi trưa nắng gắt, phòng ngủ không có người nhưng vẫn mở rèm đón nắng, bật điều hoà 20°C và quên tắt đèn bàn. Em hãy chỉ ra lỗi lãng phí và cách khắc phục theo 5 lưu ý SGK.',
            hint: 'So sánh với nguyên tắc "đúng lúc, đúng chỗ" và 5 lưu ý tiết kiệm năng lượng ở mục III Bài 3.',
            steps: [
              '<strong>Bước 1 — Chỉ lỗi lãng phí:</strong> Không có người mà vẫn bật đèn và điều hoà (sai "đúng lúc, đúng chỗ"); mở rèm lúc trưa nắng làm nhiệt truyền vào phòng khiến điều hoà tốn điện hơn.',
              '<strong>Bước 2 — Khắc phục ngay:</strong> Tắt đèn và tắt điều hoà khi ra khỏi phòng; kéo rèm cách nhiệt vào buổi trưa nắng gắt để giữ phòng mát.',
              '<strong>Bước 3 — Giải pháp lâu dài:</strong> Cài nhiệt độ điều hoà hợp lí kết hợp quạt, dùng bóng đèn LED tiết kiệm điện hoặc cảm biến tự tắt khi không có người.'
            ]
          }
        ],
        pitfalls: [
          {
            title: 'Đảo thứ tự sơ đồ nguyên lí hoạt động nhà thông minh',
            wrong: 'Viết nhầm thành "Xử lí → Nhận lệnh → Chấp hành" hoặc bỏ qua khâu Xử lí.',
            right: 'Luôn nhớ đúng chiều logic: <strong>Nhận lệnh</strong> (nghe/cảm nhận) → <strong>Xử lí</strong> (suy nghĩ/phân tích) → <strong>Chấp hành</strong> (hành động bật/tắt thiết bị).'
          },
          {
            title: 'Hiểu nhầm tiết kiệm năng lượng là hạn chế tối đa không dùng điện',
            wrong: 'Nghĩ rằng tiết kiệm điện nghĩa là tắt hết đèn, chịu tối và nóng để giảm tiền điện.',
            right: 'Tiết kiệm và hiệu quả là dùng <strong>đúng lúc, đúng chỗ</strong>, tiêu tốn ít năng lượng nhưng <strong>vẫn đảm bảo nhu cầu</strong> học tập và sinh hoạt thoải mái.'
          }
        ],
        quickCheck: [
          {
            q: 'Sơ đồ nguyên lí hoạt động đúng của các hệ thống trong ngôi nhà thông minh là gì?',
            opts: [
              'Xử lí → Nhận lệnh → Chấp hành',
              'Nhận lệnh → Chấp hành → Xử lí',
              'Nhận lệnh → Xử lí → Chấp hành',
              'Chấp hành → Xử lí → Nhận lệnh'
            ],
            ans: 2,
            exp: 'Lệnh được thu tại thiết bị Nhận lệnh → truyền sang bộ phận Xử lí → gửi tới bộ phận Chấp hành điều khiển thiết bị.'
          },
          {
            q: 'Khi có người lạ đột nhập, đèn tự bật sáng và chuông tự kêu cảnh báo. Đó là hoạt động của hệ thống nào?',
            opts: ['Hệ thống giải trí', 'Hệ thống an ninh, an toàn', 'Hệ thống kiểm soát nhiệt độ', 'Hệ thống thiết bị gia dụng'],
            ans: 1,
            exp: 'Phát hiện người lạ đột nhập, bật đèn và hú chuông cảnh báo là chức năng đặc trưng của nhóm hệ thống an ninh, an toàn.'
          },
          {
            q: 'Việc làm nào sau đây thể hiện sử dụng năng lượng tiết kiệm và hiệu quả trong gia đình?',
            opts: [
              'Bật đèn sáng cả ngày dù phòng có nhiều cửa sổ đón nắng',
              'Mở rộng cửa sổ khi đang bật máy điều hoà nhiệt độ',
              'Kéo rèm đón ánh sáng tự nhiên vào buổi sáng mát và tắt đèn khi ra khỏi phòng',
              'Để tivi và quạt chạy liên tục khi cả nhà đi vắng'
            ],
            ans: 2,
            exp: 'Tận dụng ánh sáng tự nhiên khi trời sáng và tắt thiết bị khi không dùng đúng tinh thần sử dụng năng lượng đúng lúc, đúng chỗ.'
          }
        ]
      }
    ],

    formulaHeading: '🙈 Bảng Tổng hợp Nhà ở — Chế độ Che ô tự kiểm tra',
    formulaCols: ['Chủ đề', 'Nội dung chuẩn SGK', 'Mẹo nhớ nhanh'],
    formulaTable: [
      [
        'Cấu tạo nhà ở (7 phần)',
        'Móng nhà, sàn nhà, khung nhà, tường nhà, mái nhà, cửa ra vào, cửa sổ',
        'Đi từ dưới đất lên: Móng → Sàn → Khung → Tường → Mái + 2 loại Cửa'
      ],
      [
        '5 Kiến trúc VN đặc trưng',
        'Nông thôn (3–5 gian), Nhà mặt phố, Chung cư, Nhà sàn, Nhà nổi',
        '1 Nông thôn · 2 Thành thị (Phố, Chung cư) · 2 Đặc thù (Sàn, Nổi)'
      ],
      [
        'Vữa vs Bê tông',
        'Vữa = Cát + Xi măng + Nước; Bê tông = Đá nhỏ + Cát + Xi măng + Nước',
        'Bê tông cứng hơn nhờ có thêm Đá nhỏ'
      ],
      [
        '3 Bước xây nhà ở',
        '1. Thiết kế → 2. Thi công thô → 3. Hoàn thiện',
        'Vẽ trước → Dựng khung & đi ống dây → Sơn lát & lắp thiết bị'
      ],
      [
        'Nguyên lí nhà thông minh',
        'Nhận lệnh → Xử lí → Chấp hành (điều khiển tự động / bán tự động)',
        'Nghe lệnh (cảm biến/app) → Nghĩ (bộ xử lí) → Làm (đèn, rèm, cửa)'
      ],
      [
        '3 Đặc điểm nhà thông minh',
        'Tiện ích · An ninh, an toàn · Tiết kiệm năng lượng',
        '3 chữ vàng: Tiện · An · Tiết kiệm'
      ],
      [
        '5 Lưu ý tiết kiệm năng lượng',
        'Thông thoáng–sáng tự nhiên; vật liệu cách nhiệt; thiết bị tiết kiệm; gió–mặt trời; dùng đúng cách',
        'Thiết kế mở + Cách nhiệt + Đồ tốt + Năng lượng xanh + Thói quen tốt'
      ]
    ],

    traps: [
      {
        title: 'Bẫy 1 · Nhầm công việc giữa Thi công thô và Hoàn thiện',
        wrong: 'Cho rằng lắp khung cửa, làm hệ thống đường ống nước và đường điện thuộc bước Hoàn thiện.',
        right: '<strong>Lắp khung cửa, đi đường ống nước và đường điện</strong> là việc của <strong>Thi công thô</strong>. Còn <strong>trát–sơn tường, lát nền, lắp thiết bị điện–nước và nội thất</strong> mới thuộc bước <strong>Hoàn thiện</strong>.'
      },
      {
        title: 'Bẫy 2 · Tưởng nhà thông minh nhiều thiết bị điện nên chắc chắn tốn điện hơn',
        wrong: 'Kết luận nhà thông minh lắp thêm cảm biến và bộ điều khiển nên lúc nào cũng tiêu tốn nhiều điện hơn nhà thường.',
        right: 'Cảm biến tiêu thụ công suất rất nhỏ, đổi lại tự động ngắt đèn, điều hoà, rèm khi không có người và kết hợp <strong>năng lượng mặt trời, gió</strong> nên tổng thể vẫn <strong>tiết kiệm điện rõ rệt</strong> nếu dùng hợp lí.'
      },
      {
        title: 'Bẫy 3 · Nhầm Cấu tạo nhà ở (7 phần) với Khu vực chức năng (5 khu)',
        wrong: 'Kể lẫn phòng khách, phòng ngủ vào danh sách bộ phận cấu tạo của ngôi nhà.',
        right: '<strong>Cấu tạo</strong> là bộ khung vật lí (móng, sàn, khung, tường, mái, cửa ra vào, cửa sổ). <strong>Khu vực chức năng</strong> là cách chia công năng bên trong (sinh hoạt chung, nghỉ ngơi, thờ cúng, nấu ăn, vệ sinh).'
      }
    ],

    essays: [
      {
        id: 'ch01-es1',
        badge: 'Chuẩn SGK · Bài 2 (Hình 2.3)',
        level: 'sgk',
        title: 'Mô tả và sắp xếp 5 công việc xây dựng nhà ở (Hình 2.3 SGK): (a) Trộn vữa, (b) Lắp đặt thiết bị điện, (c) Xây tường gạch, (d) Sơn tường nhà, (e) Vẽ bản thiết kế theo đúng 3 bước chính.',
        hint: 'Gọi tên 3 bước Thiết kế → Thi công thô → Hoàn thiện trước, sau đó đặt đúng từng chữ cái vào mỗi bước và giải thích ngắn gọn vai trò.',
        steps: [
          '<strong>Bước 1 — Giai đoạn Thiết kế:</strong> <strong>Hình (e) Vẽ bản thiết kế</strong> — Kĩ sư vẽ mặt bằng, kết cấu để chủ nhà hình dung ngôi nhà, đảm bảo an toàn kĩ thuật và dự trù vật liệu, kinh phí.',
          '<strong>Bước 2 — Giai đoạn Thi công thô:</strong> <strong>Hình (a) Trộn vữa xây dựng</strong> (cát + xi măng + nước) tiếp nối bằng <strong>Hình (c) Xây tường gạch</strong> — Dựng nên phần khung bao che vững chắc cho ngôi nhà.',
          '<strong>Bước 3 — Giai đoạn Hoàn thiện:</strong> <strong>Hình (d) Sơn tường nhà</strong> rồi đến <strong>Hình (b) Lắp đặt thiết bị điện</strong> — Mang lại thẩm mĩ và đầy đủ công năng trước khi dọn vào ở.',
          '<strong>Bước 4 — Chốt đáp án barem:</strong> Thứ tự đúng là <strong>(e) → (a) → (c) → (d) → (b)</strong>.'
        ]
      },
      {
        id: 'ch01-es2',
        badge: 'Vận dụng 9–10đ · Bài 3 (Tranh luận Huy & Lan)',
        level: 'adv',
        title: 'Bạn Huy nói: "Nhà thông minh biết con người ở đâu để bật, tắt điện nên thật tiết kiệm." Bạn Lan nói: "Nhà thông minh lắp rất nhiều thiết bị dùng điện nên thật sự không tiết kiệm." Em hãy nhận xét hai ý kiến này.',
        hint: 'Đừng vội chọn tuyệt đối 1 bạn đúng hết! Hãy phân tích điểm có lí và điểm chưa đầy đủ của cả Huy và Lan, rồi chốt điều kiện để nhà thông minh thật sự tiết kiệm.',
        steps: [
          '<strong>Bước 1 — Đánh giá ý kiến bạn Huy (Đúng ở cơ chế cốt lõi):</strong> Bạn Huy nói đúng vì cảm biến nhận diện người và ánh sáng giúp thiết bị chạy đúng lúc, đúng chỗ, loại bỏ cảnh quên tắt đèn, điều hoà khi rời phòng.',
          '<strong>Bước 2 — Đánh giá ý kiến bạn Lan (Có một phần lo ngại thực tế):</strong> Các bộ điều khiển trung tâm và cảm biến đúng là có dùng điện, nhưng công suất chờ rất nhỏ; chỉ gây lãng phí nếu lắp quá nhiều thiết bị giải trí không cần thiết hoặc cài đặt sai cách.',
          '<strong>Bước 3 — Kết luận mức 9–10 điểm:</strong> Nhìn chung ý kiến <strong>bạn Huy thuyết phục hơn</strong>: khi lựa chọn thiết bị tiết kiệm năng lượng, cài đặt hợp lí và kết hợp <strong>năng lượng mặt trời, ánh sáng tự nhiên</strong>, ngôi nhà thông minh tiết kiệm đáng kể điện năng và chi phí lâu dài.'
        ]
      },
      {
        id: 'ch01-es3',
        badge: 'Chuẩn SGK · Ôn tập Chương I (Câu 3)',
        level: 'sgk',
        title: 'Nêu ý tưởng thiết kế ngôi nhà có 5 khu vực chức năng phù hợp cho gia đình gồm 4 người (bố, mẹ và hai người con).',
        hint: 'Đảm bảo đủ 5 khu vực chức năng SGK, chú ý sự riêng tư cho từng thành viên, thông gió tự nhiên và thuận tiện sinh hoạt chung.',
        steps: [
          '<strong>Bước 1 — Khu sinh hoạt chung & Khu thờ cúng:</strong> Bố trí phòng khách rộng ngay sau cửa chính có cửa sổ lớn đón sáng tự nhiên; khu thờ cúng đặt ở vị trí cao ráo, trang trọng phía trung tâm nhà.',
          '<strong>Bước 2 — Khu nghỉ ngơi (đảm bảo riêng tư):</strong> Thiết kế 2–3 phòng ngủ (1 phòng cho bố mẹ, 1–2 phòng cho hai con có góc học tập gần cửa sổ yên tĩnh).',
          '<strong>Bước 3 — Khu nấu ăn & Khu vệ sinh:</strong> Đặt bếp liên thông khu ăn uống ở phía sau, có cửa sổ/quạt thông gió hút mùi; bố trí 1–2 nhà vệ sinh tiện đường ống cấp thoát nước và thuận tiện sử dụng chung.',
          '<strong>Bước 4 — Điểm cộng tiết kiệm năng lượng:</strong> Thiết kế giếng trời hoặc cửa sổ đối lưu gió, dùng đèn LED cảm biến hành lang và vật liệu mái cách nhiệt.'
        ]
      }
    ],

    quiz: [
      {
        tag: 'Transfer · Kiến trúc vùng miền',
        q: 'Một gia đình sinh sống ở vùng rốn lũ sông nước miền Tây Nam Bộ, mực nước dâng cao nhiều tháng trong năm. Kiểu nhà ở nào thích ứng tốt nhất với điều kiện tự nhiên này?',
        opts: [
          'Nhà mặt phố 4 tầng xây sát vỉa hè để mở cửa hàng',
          'Nhà nổi đặt trên hệ thống phao dưới sàn có thể nâng theo mực nước',
          'Nhà trình tường bằng đất nện dày không có chân cột',
          'Nhà chung cư cao 20 tầng có tầng hầm gửi xe'
        ],
        ans: 1,
        exp: 'Nhà nổi có hệ thống phao nâng dưới sàn giúp ngôi nhà thích nghi trực tiếp với mực nước sông lên xuống ở vùng sông nước.'
      },
      {
        tag: 'Transfer · Vật liệu xây dựng',
        q: 'Chú thợ xây đang chuẩn bị đổ cột trụ chịu lực cho ngôi nhà 2 tầng. Chú đã có sẵn cát, xi măng và nước; chú cần bổ sung thêm vật liệu nào để tạo thành bê tông?',
        opts: ['Thạch cao', 'Ngói đất nung', 'Đá nhỏ', 'Kính cường lực'],
        ans: 2,
        exp: 'Đá nhỏ kết hợp với cát, xi măng và nước tạo thành bê tông có khả năng chịu lực cao cho móng, cột và dầm.'
      },
      {
        tag: 'Transfer · 3 bước xây nhà',
        q: 'Ngôi nhà mới của gia đình bạn Minh đã xong phần móng, tường gạch, mái ngói và đã đi xong đường ống nước âm tường. Tuần tới thợ bắt đầu trát sơn tường, lát gạch nền và lắp đèn trần. Công trình đang chuyển sang bước nào?',
        opts: ['Bước Thiết kế', 'Bước Thi công thô', 'Bước Hoàn thiện', 'Bước Bảo trì định kì'],
        ans: 2,
        exp: 'Trát và sơn tường, lát nền, lắp đặt thiết bị điện–nước và nội thất là các công việc đặc trưng của bước Hoàn thiện.'
      },
      {
        tag: 'Transfer · Chu trình thông minh',
        q: 'Khi khói bếp bốc lên dày bất thường, đầu báo khói phát tín hiệu về bộ điều khiển trung tâm, lập tức còi hú vang và điện thoại của bố nhận được tin nhắn cảnh báo. Trong tình huống này, bộ phận nào đóng vai trò "Nhận lệnh"?',
        opts: [
          'Đầu cảm biến báo khói',
          'Còi hú cảnh báo cháy',
          'Màn hình điện thoại của bố',
          'Quạt hút mùi nhà bếp'
        ],
        ans: 0,
        exp: 'Đầu cảm biến báo khói thu nhận dấu hiệu khói (Nhận lệnh) → gửi tới bộ điều khiển (Xử lí) → kích hoạt còi hú và gửi tin nhắn (Chấp hành).'
      },
      {
        tag: 'Transfer · Tiết kiệm năng lượng',
        q: 'Vào buổi trưa hè nắng gay gắt 38°C, giải pháp kết hợp nào dưới đây giúp phòng ngủ vừa mát mẻ vừa tiêu thụ ít điện lưới nhất?',
        opts: [
          'Mở toang cửa sổ và rèm kính, bật điều hoà ở mức 16°C',
          'Đóng rèm cách nhiệt chắn nắng gắt, bật điều hoà mức hợp lí kết hợp dùng điện từ pin mặt trời',
          'Bật toàn bộ đèn phòng và quạt sưởi để cân bằng không khí',
          'Mở cửa phòng ngủ thông ra hành lang nóng để gió thổi vào điều hoà'
        ],
        ans: 1,
        exp: 'Kéo rèm cách nhiệt giảm lượng nhiệt truyền vào phòng giúp điều hoà chạy nhẹ tải hơn, kết hợp nguồn năng lượng mặt trời giúp giảm tối đa điện lưới tiêu thụ.'
      }
    ]
  };

  /* =========================================================================
   * 2. PHÒNG LAB SVG SPLIT-WORKBENCH — NGÔI NHÀ THÔNG MINH & TIẾT KIỆM NĂNG LƯỢNG
   * ========================================================================= */
  var labInitialized = false;

  window.CN6_LABS.ch01 = function () {
    var mount = document.getElementById('labCh01Mount');
    if (!mount) return;
    if (labInitialized) return;
    labInitialized = true;

    var labState = {
      time: 'noon',        /* 'morning' | 'noon' | 'night' */
      ledSensor: true,
      curtainClosed: true, /* true = đóng rèm cách nhiệt, false = mở rèm đón sáng */
      ventFan: true,
      solar: true,
      personPresent: true
    };

    var TIME_META = {
      morning: {
        label: '🌅 Sáng mát',
        tempOut: '25°C',
        skyLight: '#DBEAFE',
        skyDark: '#172554',
        solarOut: 450,
        baseAcLoad: 250,
        baselineTotal: 920
      },
      noon: {
        label: '☀️ Trưa nắng gắt',
        tempOut: '38°C',
        skyLight: '#FEF3C7',
        skyDark: '#3B250B',
        solarOut: 850,
        baseAcLoad: 1150,
        baselineTotal: 1550
      },
      night: {
        label: '🌙 Buổi tối',
        tempOut: '27°C',
        skyLight: '#CBD5E1',
        skyDark: '#0F172A',
        solarOut: 0,
        baseAcLoad: 720,
        baselineTotal: 1120
      }
    };

    function computeMetrics() {
      var tm = TIME_META[labState.time];

      /* 1. Đèn LED cảm biến */
      var needLight = (labState.time === 'night') || labState.curtainClosed;
      var ledActive = labState.ledSensor
        ? (labState.personPresent && needLight)
        : true; /* Nếu tắt chế độ cảm biến: đèn thường bật suốt gây tốn điện */
      var ledW = labState.ledSensor ? (ledActive ? 36 : 4) : 140;

      /* 2. Quạt thông gió */
      var fanActive = labState.ventFan;
      var fanW = fanActive ? 45 : 0;

      /* 3. Điều hoà tiết kiệm (phụ thuộc thời điểm, rèm chắn nắng, quạt & có người) */
      var acActive = labState.personPresent && (labState.time !== 'morning' || !fanActive);
      var acW = 0;
      if (acActive) {
        acW = tm.baseAcLoad;
        if (labState.time === 'noon' && labState.curtainClosed) acW = Math.round(acW * 0.68);
        if (labState.time === 'noon' && !labState.curtainClosed) acW = Math.round(acW * 1.18);
        if (fanActive) acW = Math.round(acW * 0.85);
      } else if (!labState.personPresent && !labState.ledSensor) {
        /* Không dùng cảm biến tự ngắt khi vắng người: điều hoà bị quên tắt chạy lãng phí */
        acW = Math.round(tm.baseAcLoad * 0.65);
        acActive = true;
      }

      /* 4. Pin mặt trời */
      var solarGenW = labState.solar ? tm.solarOut : 0;

      /* 5. Tổng tải tiêu thụ & điện lưới thực dùng */
      var loadW = ledW + fanW + acW + 60; /* +60W tủ lạnh & bộ xử lí trung tâm */
      var netGridW = Math.max(0, loadW - solarGenW);
      var monthlyKwh = Math.round((netGridW * 8 * 30) / 1000);

      var savePct = Math.round(((tm.baselineTotal - netGridW) / tm.baselineTotal) * 100);
      savePct = Math.max(0, Math.min(95, savePct));

      /* 6. Chỉ số Thông thoáng & Chiếu sáng */
      var goodLight = (labState.time !== 'night' && !labState.curtainClosed) || ledActive || !labState.personPresent;
      var goodAir = fanActive || (labState.time !== 'noon' && !labState.curtainClosed) || !labState.personPresent;
      var comfortOk = goodLight && goodAir;

      /* 7. Mô tả chu trình Nhận lệnh -> Xử lí -> Chấp hành & Nhận xét sư phạm */
      var signalInput = labState.personPresent ? 'Có người + ' + tm.tempOut : 'Phòng trống';
      var signalProcess = labState.ledSensor ? 'Tối ưu tải điện' : 'Chế độ thủ công';
      var signalAct = [];
      if (ledActive) signalAct.push('Bật LED'); else signalAct.push('Ngắt đèn');
      if (acActive) signalAct.push('ĐH ' + acW + 'W'); else signalAct.push('Tắt ĐH');
      if (solarGenW > 0) signalAct.push('Nạp Pin');

      var advice = '';
      if (!labState.personPresent && labState.ledSensor) {
        advice = '<strong>Chu trình thông minh đang tiết kiệm tối đa!</strong> Cảm biến phát hiện phòng trống (Nhận lệnh) → Bộ xử lí ra quyết định → Tự ngắt đèn LED và điều hoà (Chấp hành), tiết kiệm tới <strong>' + savePct + '%</strong> điện lưới.';
      } else if (!labState.personPresent && !labState.ledSensor) {
        advice = '<strong>Cảnh báo lãng phí điện:</strong> Không có người trong phòng nhưng chế độ cảm biến đang tắt nên đèn và điều hoà vẫn chạy ngầm (' + loadW + ' W). Khải hãy bật lại <strong>Đèn cảm biến LED</strong> để hệ thống tự ngắt nhé!';
      } else if (labState.time === 'noon') {
        if (labState.curtainClosed && labState.solar) {
          advice = '<strong>Phương án vàng cho trưa nắng 38°C!</strong> Kéo rèm cách nhiệt giảm mạnh sức nóng cho điều hoà, đồng thời tấm pin mặt trời trên mái sản xuất <strong>' + solarGenW + ' W</strong> điện sạch giúp tiết kiệm <strong>' + savePct + '%</strong> điện lưới.';
        } else if (!labState.curtainClosed) {
          advice = '<strong>Đang bị nắng chiếu gắt vào phòng!</strong> Mở rèm lúc trưa 38°C làm phòng nóng lên nhanh, điều hoà phải chạy tới <strong>' + acW + ' W</strong>. Khải thử bấm <strong>Đóng rèm cách nhiệt</strong> xem công suất giảm ngay nhé!';
        } else {
          advice = '<strong>Đang cách nhiệt tốt nhưng bỏ lỡ nắng trưa!</strong> Bật thêm <strong>Hệ thống pin mặt trời</strong> để thu ngay <strong>850 W</strong> điện miễn phí từ ánh nắng giữa trưa.';
        }
      } else if (labState.time === 'morning') {
        if (!labState.curtainClosed && labState.ventFan) {
          advice = '<strong>Tuyệt vời cho buổi sáng mát 25°C!</strong> Mở rèm đón ánh sáng tự nhiên nên đèn LED tự tắt, bật quạt thông gió đối lưu mát rượi mà không cần chạy điều hoà — tiết kiệm tới <strong>' + savePct + '%</strong> điện.';
        } else {
          advice = '<strong>Gợi ý cho sáng mát 25°C:</strong> Hãy thử <strong>Mở rèm đón sáng</strong> và bật <strong>Quạt thông gió tự nhiên</strong> để dùng ánh sáng trời miễn phí và không cần bật điều hoà!';
        }
      } else {
        if (labState.ledSensor && labState.ventFan) {
          advice = '<strong>Buổi tối ấm cúng và tiết kiệm:</strong> Pin mặt trời nghỉ phát điện (0 W), nhưng đèn LED cảm biến tiêu thụ rất ít (36 W) và quạt thông gió hỗ trợ điều hoà chạy êm, giữ phòng vừa sáng đẹp vừa thoáng mát.';
        } else if (!labState.ledSensor) {
          advice = '<strong>Buổi tối nên dùng đèn LED cảm biến!</strong> Đèn thường tốn tới 140 W và dễ quên tắt khi đi ngủ; bật chế độ LED cảm biến giảm gần 4 lần công suất chiếu sáng.';
        } else {
          advice = '<strong>Mẹo nhỏ buổi tối:</strong> Bật thêm <strong>Quạt thông gió</strong> để lưu thông không khí đều khắp phòng, giúp giảm công suất máy điều hoà khoảng 15%.';
        }
      }

      return {
        tm: tm,
        ledActive: ledActive,
        ledW: ledW,
        fanActive: fanActive,
        fanW: fanW,
        acActive: acActive,
        acW: acW,
        solarGenW: solarGenW,
        loadW: loadW,
        netGridW: netGridW,
        monthlyKwh: monthlyKwh,
        savePct: savePct,
        comfortOk: comfortOk,
        signalInput: signalInput,
        signalProcess: signalProcess,
        signalAct: signalAct.join(' · '),
        advice: advice
      };
    }

    function renderSvg(m) {
      var isMorning = labState.time === 'morning';
      var isNoon = labState.time === 'noon';
      var isNight = labState.time === 'night';

      /* Sky & celestial body */
      var skyFill = isNight ? '#1E293B' : (isNoon ? '#FEF3C7' : '#E0F2FE');
      var skyStroke = isNight ? '#334155' : 'var(--border)';
      var sunEl = isNight
        ? '<circle cx="474" cy="48" r="18" fill="#FDE68A" />' +
          '<circle cx="482" cy="43" r="15" fill="#1E293B" />' +
          '<circle cx="426" cy="34" r="2.2" fill="#F8FAFC" />' +
          '<circle cx="445" cy="54" r="1.8" fill="#F8FAFC" />' +
          '<circle cx="508" cy="36" r="2.2" fill="#F8FAFC" />' +
          '<text x="474" y="82" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700">Tối · 27°C</text>'
        : '<circle cx="474" cy="46" r="' + (isNoon ? '22' : '17') + '" fill="' + (isNoon ? '#F59E0B' : '#FBBF24') + '" />' +
          (isNoon
            ? '<g stroke="#D97706" stroke-width="2.5" stroke-linecap="round">' +
                '<line x1="474" y1="14" x2="474" y2="20" /><line x1="474" y1="72" x2="474" y2="78" />' +
                '<line x1="442" y1="46" x2="448" y2="46" /><line x1="500" y1="46" x2="506" y2="46" />' +
                '<line x1="451" y1="23" x2="456" y2="28" /><line x1="492" y1="64" x2="497" y2="69" />' +
                '<line x1="497" y1="23" x2="492" y2="28" /><line x1="456" y1="64" x2="451" y2="69" />' +
              '</g>'
            : '') +
          '<text x="474" y="86" text-anchor="middle" fill="#78350F" font-size="11" font-weight="800">' + (isNoon ? 'Trưa · 38°C' : 'Sáng · 25°C') + '</text>';

      /* Solar rays hitting roof panel */
      var solarRays = (!isNight && labState.solar)
        ? '<g stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 4" opacity="0.9">' +
            '<line x1="448" y1="54" x2="318" y2="86" />' +
            '<line x1="452" y1="64" x2="342" y2="100" />' +
          '</g>'
        : '';

      /* Solar energy wire glow */
      var solarFlow = (m.solarGenW > 0)
        ? '<path d="M 332 108 L 392 108 L 392 268" fill="none" stroke="var(--ok)" stroke-width="3" stroke-dasharray="6 4" />' +
          '<rect x="336" y="88" width="84" height="22" rx="6" fill="var(--ok)" />' +
          '<text x="378" y="103" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">+' + m.solarGenW + ' W</text>'
        : '<rect x="336" y="88" width="84" height="22" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2" />' +
          '<text x="378" y="103" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">' + (labState.solar ? '0 W (Tối)' : 'Pin tắt') + '</text>';

      /* Curtain state on Floor 2 Window (x=96..164, y=148..194) */
      var windowLight = (!isNight && !labState.curtainClosed)
        ? '<polygon points="164,148 228,176 228,210 164,194" fill="#FDE047" opacity="' + (isNoon ? '0.35' : '0.22') + '" />'
        : '';
      var curtainEl = labState.curtainClosed
        ? '<rect x="97" y="149" width="32" height="44" fill="var(--page-accent)" opacity="0.88" />' +
          '<rect x="131" y="149" width="32" height="44" fill="var(--page-accent)" opacity="0.88" />' +
          '<line x1="113" y1="149" x2="113" y2="193" stroke="var(--surface)" stroke-width="1.2" opacity="0.6" />' +
          '<line x1="147" y1="149" x2="147" y2="193" stroke="var(--surface)" stroke-width="1.2" opacity="0.6" />' +
          '<text x="130" y="206" text-anchor="middle" fill="var(--page-accent)" font-size="10" font-weight="700">Rèm đóng cách nhiệt</text>'
        : '<rect x="97" y="149" width="11" height="44" fill="var(--page-accent)" opacity="0.85" />' +
          '<rect x="152" y="149" width="11" height="44" fill="var(--page-accent)" opacity="0.85" />' +
          '<text x="130" y="206" text-anchor="middle" fill="var(--ok)" font-size="10" font-weight="700">Rèm mở đón sáng</text>';

      /* LED ceiling lamp Floor 2 */
      var ledCone = m.ledActive
        ? '<polygon points="222,134 186,204 258,204" fill="#FDE047" opacity="0.32" />' +
          '<circle cx="222" cy="134" r="8" fill="#FACC15" stroke="#CA8A04" stroke-width="1.5" />' +
          '<text x="222" y="156" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="800">LED BẬT</text>'
        : '<circle cx="222" cy="134" r="7" fill="var(--border)" stroke="var(--muted)" stroke-width="1.5" />' +
          '<text x="222" y="154" text-anchor="middle" fill="var(--muted)" font-size="10" font-weight="700">Đèn TẮT</text>';

      /* Ventilation fan Floor 2 right (cx=326, cy=166) */
      var fanSpinClass = m.fanActive ? 'cn-fan-spin' : '';
      var fanWind = m.fanActive
        ? '<path d="M 294 160 Q 280 156 268 162" fill="none" stroke="var(--page-accent)" stroke-width="2" stroke-linecap="round" />' +
          '<path d="M 294 172 Q 280 168 268 174" fill="none" stroke="var(--page-accent)" stroke-width="2" stroke-linecap="round" />'
        : '';

      /* Floor 1 AC (x=88, y=224) */
      var acWaves = m.acActive
        ? '<path d="M 102 246 Q 108 256 102 266" fill="none" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" />' +
          '<path d="M 118 246 Q 124 256 118 266" fill="none" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" />' +
          '<path d="M 134 246 Q 140 256 134 266" fill="none" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" />'
        : '';

      /* Floor 1 Motion Sensor & Person */
      var personEl = labState.personPresent
        ? '<g>' +
            '<circle cx="224" cy="252" r="9" fill="var(--page-accent)" />' +
            '<path d="M 212 292 L 214 266 Q 224 260 234 266 L 236 292 Z" fill="var(--page-accent)" />' +
            '<path d="M 254 242 A 16 16 0 0 1 254 262" fill="none" stroke="var(--active-beacon)" stroke-width="2" />' +
            '<path d="M 262 236 A 24 24 0 0 1 262 268" fill="none" stroke="var(--active-beacon)" stroke-width="2" opacity="0.65" />' +
          '</g>'
        : '<text x="224" y="274" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">Phòng trống</text>';

      var sensorBadgeColor = (labState.personPresent && labState.ledSensor) ? 'var(--active-beacon)' : 'var(--muted)';

      return (
        '<svg viewBox="0 0 540 360" class="w-full h-auto" role="img" aria-label="Mô phỏng mặt cắt Ngôi nhà Thông minh 2 tầng và chu trình Nhận lệnh, Xử lí, Chấp hành">' +
          '<rect x="0" y="0" width="540" height="304" rx="14" fill="' + skyFill + '" stroke="' + skyStroke + '" stroke-width="1.5" />' +
          sunEl +
          solarRays +
          /* Ground */
          '<rect x="12" y="294" width="516" height="12" rx="4" fill="var(--border)" />' +
          /* House outer shell */
          '<rect x="74" y="120" width="292" height="174" rx="4" fill="var(--surface)" stroke="var(--ink)" stroke-width="2" />' +
          /* Floor divider */
          '<line x1="74" y1="212" x2="366" y2="212" stroke="var(--ink)" stroke-width="2.5" />' +
          /* Roof */
          '<polygon points="56,120 220,38 384,120" fill="var(--surface-soft)" stroke="var(--ink)" stroke-width="2" />' +
          /* Solar panel on right roof slope */
          '<polygon points="228,48 346,107 334,117 218,58" fill="' + (labState.solar ? '#0369A1' : '#64748B') + '" stroke="var(--surface)" stroke-width="1.8" />' +
          '<line x1="258" y1="63" x2="246" y2="73" stroke="#BAE6FD" stroke-width="1.2" opacity="0.85" />' +
          '<line x1="288" y1="78" x2="276" y2="88" stroke="#BAE6FD" stroke-width="1.2" opacity="0.85" />' +
          '<line x1="318" y1="93" x2="306" y2="103" stroke="#BAE6FD" stroke-width="1.2" opacity="0.85" />' +
          '<rect x="76" y="81" width="148" height="22" rx="6" fill="var(--surface)" fill-opacity="0.92" stroke="var(--border)" stroke-width="1" />' +
          '<text x="150" y="96" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800">Tầng mái · Pin mặt trời</text>' +
          solarFlow +

          /* FLOOR 2: Phòng ngủ */
          '<text x="86" y="137" fill="var(--muted)" font-size="11" font-weight="800">TẦNG 2 · PHÒNG NGỦ</text>' +
          '<rect x="96" y="148" width="68" height="46" rx="3" fill="' + (isNight ? '#334155' : '#BAE6FD') + '" stroke="var(--ink)" stroke-width="1.6" />' +
          windowLight +
          curtainEl +
          ledCone +
          /* Ventilation fan */
          '<g transform="translate(326, 166)">' +
            '<circle cx="0" cy="0" r="22" fill="var(--surface-soft)" stroke="' + (m.fanActive ? 'var(--page-accent)' : 'var(--border)') + '" stroke-width="2" />' +
            '<g class="' + fanSpinClass + '">' +
              '<ellipse cx="0" cy="-10" rx="4.5" ry="9" fill="' + (m.fanActive ? 'var(--page-accent)' : 'var(--muted)') + '" />' +
              '<ellipse cx="0" cy="10" rx="4.5" ry="9" fill="' + (m.fanActive ? 'var(--page-accent)' : 'var(--muted)') + '" />' +
              '<ellipse cx="-10" cy="0" rx="9" ry="4.5" fill="' + (m.fanActive ? 'var(--page-accent)' : 'var(--muted)') + '" />' +
              '<ellipse cx="10" cy="0" rx="9" ry="4.5" fill="' + (m.fanActive ? 'var(--page-accent)' : 'var(--muted)') + '" />' +
              '<circle cx="0" cy="0" r="4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.2" />' +
            '</g>' +
          '</g>' +
          fanWind +
          '<text x="326" y="203" text-anchor="middle" fill="' + (m.fanActive ? 'var(--page-accent)' : 'var(--muted)') + '" font-size="10" font-weight="700">' + (m.fanActive ? 'Quạt quay' : 'Quạt dừng') + '</text>' +

          /* FLOOR 1: Phòng khách - Bếp */
          '<text x="86" y="229" fill="var(--muted)" font-size="11" font-weight="800">TẦNG 1 · PHÒNG KHÁCH &amp; BẾP</text>' +
          /* AC unit */
          '<rect x="86" y="236" width="66" height="18" rx="4" fill="var(--surface-soft)" stroke="' + (m.acActive ? 'var(--page-accent)' : 'var(--border)') + '" stroke-width="1.6" />' +
          '<circle cx="144" cy="245" r="2.8" fill="' + (m.acActive ? 'var(--ok)' : 'var(--muted)') + '" />' +
          '<text x="114" y="248" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">ĐH ' + (m.acActive ? m.acW + 'W' : 'TẮT') + '</text>' +
          acWaves +
          /* Person & Motion Sensor */
          personEl +
          '<rect x="276" y="236" width="76" height="44" rx="8" fill="var(--surface-soft)" stroke="' + sensorBadgeColor + '" stroke-width="1.8" />' +
          '<text x="314" y="254" text-anchor="middle" fill="' + sensorBadgeColor + '" font-size="10" font-weight="800">CẢM BIẾN</text>' +
          '<text x="314" y="270" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">' + (labState.ledSensor ? (labState.personPresent ? 'Phát hiện!' : 'Đang canh') : 'Đang tắt') + '</text>' +

          /* Smart meter box on right side */
          '<rect x="410" y="142" width="114" height="134" rx="12" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="2" />' +
          '<text x="467" y="164" text-anchor="middle" fill="var(--page-accent)" font-size="11" font-weight="800">ĐỒNG HỒ ĐIỆN</text>' +
          '<text x="467" y="196" text-anchor="middle" fill="var(--ink)" font-size="22" font-weight="800">' + m.netGridW + ' W</text>' +
          '<text x="467" y="216" text-anchor="middle" fill="var(--muted)" font-size="10" font-weight="700">Điện lưới thực dùng</text>' +
          '<rect x="424" y="228" width="86" height="34" rx="8" fill="' + (m.savePct >= 40 ? 'var(--ok)' : 'var(--active-beacon)') + '" opacity="0.16" />' +
          '<text x="467" y="249" text-anchor="middle" fill="' + (m.savePct >= 40 ? 'var(--ok)' : 'var(--active-beacon)') + '" font-size="12" font-weight="800">Tiết kiệm ' + m.savePct + '%</text>' +

          /* BOTTOM LIVE SIGNAL BAR: Nhận lệnh -> Xử lí -> Chấp hành */
          '<rect x="10" y="314" width="160" height="40" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.6" />' +
          '<text x="90" y="330" text-anchor="middle" fill="var(--page-accent)" font-size="10" font-weight="800">1. NHẬN LỆNH</text>' +
          '<text x="90" y="346" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">' + m.signalInput + '</text>' +
          '<polygon points="174,329 184,334 174,339" fill="var(--active-beacon)" />' +
          '<rect x="188" y="314" width="152" height="40" rx="9" fill="var(--surface)" stroke="var(--active-beacon)" stroke-width="1.6" />' +
          '<text x="264" y="330" text-anchor="middle" fill="var(--active-beacon)" font-size="10" font-weight="800">2. XỬ LÍ</text>' +
          '<text x="264" y="346" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">' + m.signalProcess + '</text>' +
          '<polygon points="344,329 354,334 344,339" fill="var(--ok)" />' +
          '<rect x="358" y="314" width="172" height="40" rx="9" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.6" />' +
          '<text x="444" y="330" text-anchor="middle" fill="var(--ok)" font-size="10" font-weight="800">3. CHẤP HÀNH</text>' +
          '<text x="444" y="346" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">' + m.signalAct + '</text>' +
        '</svg>'
      );
    }

    function renderLab() {
      var m = computeMetrics();
      var timeButtons = ['morning', 'noon', 'night'].map(function (k) {
        var active = labState.time === k;
        return '<button type="button" data-lab-time="' + k + '" class="khtn-seg-btn' + (active ? ' is-active' : '') + '" aria-pressed="' + (active ? 'true' : 'false') + '">' + TIME_META[k].label + '</button>';
      }).join('');

      var toggleDefs = [
        {
          key: 'ledSensor',
          label: '💡 Đèn cảm biến LED',
          stateText: labState.ledSensor ? 'BẬT · Tự động' : 'TẮT · Đèn thường'
        },
        {
          key: 'curtainClosed',
          label: '🪟 Rèm cửa phòng ngủ',
          stateText: labState.curtainClosed ? 'ĐÓNG · Cách nhiệt' : 'MỞ · Đón sáng'
        },
        {
          key: 'ventFan',
          label: '🌀 Quạt thông gió tự nhiên',
          stateText: labState.ventFan ? 'ĐANG QUAY' : 'ĐANG DỪNG'
        },
        {
          key: 'solar',
          label: '☀️ Hệ thống pin mặt trời',
          stateText: labState.solar ? ('BẬT · +' + m.solarGenW + ' W') : 'ĐANG TẮT'
        },
        {
          key: 'personPresent',
          label: '🚶 Giả lập có người vào phòng',
          stateText: labState.personPresent ? 'CÓ NGƯỜI' : 'PHÒNG TRỐNG'
        }
      ];

      var togglesHtml = toggleDefs.map(function (t) {
        var on = !!labState[t.key];
        return (
          '<button type="button" data-lab-toggle="' + t.key + '" class="' + (on ? 'toan-preset-btn is-active' : 'toan-preset-btn') + ' w-full flex items-center justify-between gap-2 text-left" aria-pressed="' + (on ? 'true' : 'false') + '">' +
            '<span>' + t.label + '</span>' +
            '<span class="text-sm font-extrabold">' + t.stateText + '</span>' +
          '</button>'
        );
      }).join('');

      mount.innerHTML =
        '<div class="khtn-lab-stage">' +
          '<div class="w-full">' + renderSvg(m) + '</div>' +
          '<div class="w-full khtn-lab-readout">' + m.advice + '</div>' +
        '</div>' +
        '<div class="khtn-lab-controls">' +
          '<div class="khtn-surface p-4 space-y-3">' +
            '<div class="text-sm font-extrabold" style="color: var(--page-accent);">1️⃣ Chọn bối cảnh thời gian trong ngày</div>' +
            '<div class="khtn-seg-group w-full justify-between" role="group" aria-label="Chọn thời điểm trong ngày">' + timeButtons + '</div>' +
          '</div>' +
          '<div class="khtn-surface p-4 space-y-2.5">' +
            '<div class="text-sm font-extrabold" style="color: var(--page-accent);">2️⃣ Bấm công tắc điều khiển thiết bị</div>' +
            '<div class="space-y-2">' + togglesHtml + '</div>' +
          '</div>' +
          '<div class="khtn-surface p-4 space-y-3">' +
            '<div class="text-sm font-extrabold" style="color: var(--page-accent);">3️⃣ Bảng thông số năng lượng sống</div>' +
            '<div class="grid grid-cols-2 gap-2.5">' +
              '<div class="khtn-surface-soft p-3">' +
                '<div class="text-sm khtn-muted font-semibold">Điện lưới đang dùng</div>' +
                '<div class="text-xl font-extrabold khtn-nums" style="color: var(--page-accent);">' + m.netGridW + ' W</div>' +
              '</div>' +
              '<div class="khtn-surface-soft p-3">' +
                '<div class="text-sm khtn-muted font-semibold">Ước tính / tháng</div>' +
                '<div class="text-xl font-extrabold khtn-nums">' + m.monthlyKwh + ' kWh</div>' +
              '</div>' +
              '<div class="khtn-surface-soft p-3">' +
                '<div class="text-sm khtn-muted font-semibold">Mức tiết kiệm</div>' +
                '<div class="text-xl font-extrabold khtn-nums" style="color: ' + (m.savePct >= 40 ? 'var(--ok)' : 'var(--active-beacon)') + ';">' + m.savePct + '%</div>' +
              '</div>' +
              '<div class="khtn-surface-soft p-3">' +
                '<div class="text-sm khtn-muted font-semibold">Thoáng &amp; Sáng</div>' +
                '<div class="text-base font-extrabold" style="color: ' + (m.comfortOk ? 'var(--ok)' : 'var(--active-beacon)') + ';">' + (m.comfortOk ? '✅ Đạt chuẩn' : '⚠️ Cần chỉnh') + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      mount.querySelectorAll('[data-lab-time]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          labState.time = btn.getAttribute('data-lab-time');
          renderLab();
        });
      });

      mount.querySelectorAll('[data-lab-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-lab-toggle');
          labState[key] = !labState[key];
          renderLab();
        });
      });
    }

    renderLab();
  };
})();
