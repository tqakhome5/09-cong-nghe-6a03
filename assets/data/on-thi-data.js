/**
 * assets/data/on-thi-data.js — Dữ liệu Đấu Trường Tổng Ôn Công nghệ 6 (10 điểm)
 * Phủ chuẩn 100% 4 Chương SGK Công nghệ 6 (Kết nối tri thức với cuộc sống) · Lớp 6A03
 * Gồm:
 *  - 24 câu Đấu Phản xạ 60s (6 câu/Chương)
 *  - 10 hàng Bảng Quy tắc Vàng Che ô (4 Chương)
 *  - 12 thẻ Flashcard Tình huống Gia đình (3 thẻ/Chương)
 *  - 6 bài Tự luận Tình huống Barem mở từng bước
 *  - 20 câu Phòng Thi Thử (5 câu/Chương: 12 Trắc nghiệm · 4 Đúng/Sai · 4 Điền khuyết chạm-điền)
 *  - 5 mục Checklist 5 phút trước giờ thi
 */
(function () {
  'use strict';

  window.CN6_EXAM_DATA = {
    principlesSummary: {
      title: 'Nguyên lý gốc Tổng hợp 4 Chương — Công nghệ 6',
      lead:
        'Toàn bộ 4 chương Công nghệ 6 xoay quanh một <strong>Nguyên lý</strong> xuyên suốt: <em>Sống khoa học, an toàn và tiết kiệm trong chính ngôi nhà của mình</em> — từ <strong>Xây nhà &amp; Nhà thông minh</strong> (Ch.I) → <strong>Ăn đủ chất, giữ thực phẩm sạch</strong> (Ch.II) → <strong>Mặc hài hoà, giặt là đúng nhãn</strong> (Ch.III) → <strong>Dùng điện đúng 220 V – W, ưu tiên LED &amp; an toàn</strong> (Ch.IV).',
      pillars: [
        {
          ch: 'ch01',
          icon: '🏠',
          label: 'Ch.I · Nhà ở',
          rule: 'Thiết kế → Thi công thô → Hoàn thiện; nhà thông minh chạy theo chu trình Nhận lệnh → Xử lí → Chấp hành.'
        },
        {
          ch: 'ch02',
          icon: '🥗',
          label: 'Ch.II · Thực phẩm',
          rule: 'Đủ 5 nhóm chất (1 bữa = 1/3 kcal/ngày), bảo quản chặn vi khuẩn (mát 1–7°C, đông <0°C), chế biến đảm bảo ATVSTP.'
        },
        {
          ch: 'ch03',
          icon: '👕',
          label: 'Ch.III · Trang phục',
          rule: 'Chọn đúng nhóm vải, hợp vóc dáng & vòng 12 màu; bảo quản chuẩn 15 kí hiệu giặt, tẩy, phơi sấy, là ủi.'
        },
        {
          ch: 'ch04',
          icon: '⚡',
          label: 'Ch.IV · Đồ dùng điện',
          rule: 'Cắm đúng điện áp 220 V, chọn công suất W & nhãn 5 sao/LED tiết kiệm, luôn giữ khô ráo và không quá tải ổ cắm.'
        }
      ],
      ttsText:
        'Nguyên lý gốc tổng hợp bốn chương Công nghệ 6: Sống khoa học, an toàn và tiết kiệm trong chính ngôi nhà của mình. Chương một Nhà ở: xây dựng theo ba bước thiết kế, thi công thô, hoàn thiện; ngôi nhà thông minh vận hành theo chu trình nhận lệnh, xử lí, chấp hành giúp tiện ích, an ninh và tiết kiệm năng lượng. Chương hai Thực phẩm: ăn cân đối đủ năm nhóm chất với mỗi bữa bằng một phần ba nhu cầu kilocalo cả ngày, bảo quản ngăn mát từ một đến bảy độ C và ngăn đông dưới không độ C để chặn vi khuẩn, chế biến an toàn vệ sinh thực phẩm. Chương ba Trang phục: phân biệt ba nhóm vải, phối đồ hợp vóc dáng và vòng mười hai màu, bảo quản đúng mười lăm kí hiệu giặt là trên nhãn. Chương bốn Đồ dùng điện: sử dụng đúng điện áp hai trăm hai mươi vôn, chọn bóng đèn LED cùng nhãn năng lượng năm sao để tiết kiệm điện và tuyệt đối đặt an toàn điện lên hàng đầu.'
    },

    chapters: [
      {
        id: 'ch01',
        code: 'Chương I',
        short: 'Ch.I',
        title: 'Nhà ở (Bài 1–3)',
        icon: '🏠',
        accent: 'var(--cn-ch1)',
        accentSoft: 'var(--cn-ch1-soft)',
        href: 'chuong-01-nha-o.html#ly-thuyet',
        focus: '5 kiến trúc VN · Vữa vs Bê tông · 3 bước xây nhà · Chu trình Nhà thông minh & Tiết kiệm năng lượng'
      },
      {
        id: 'ch02',
        code: 'Chương II',
        short: 'Ch.II',
        title: 'Bảo quản & Chế biến thực phẩm (Bài 4–6)',
        icon: '🥗',
        accent: 'var(--cn-ch2)',
        accentSoft: 'var(--cn-ch2-soft)',
        href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html#ly-thuyet',
        focus: '5 nhóm chất · Vitamin A–E, Sắt/Calcium/Iodine · Ngăn mát 1–7°C / Đông <0°C · 6 cách chế biến · 1/3 kcal'
      },
      {
        id: 'ch03',
        code: 'Chương III',
        short: 'Ch.III',
        title: 'Trang phục & Thời trang (Bài 7–9)',
        icon: '👕',
        accent: 'var(--cn-ch3)',
        accentSoft: 'var(--cn-ch3-soft)',
        href: 'chuong-03-trang-phuc-va-thoi-trang.html#ly-thuyet',
        focus: '3 nhóm vải (Nhân tạo vs Tổng hợp) · Bảng 8.1 vóc dáng · Vòng 12 màu · 15 kí hiệu giặt là · 4 phong cách'
      },
      {
        id: 'ch04',
        code: 'Chương IV',
        short: 'Ch.IV',
        title: 'Đồ dùng điện trong gia đình (Bài 10–14)',
        icon: '⚡',
        accent: 'var(--cn-ch4)',
        accentSoft: 'var(--cn-ch4-soft)',
        href: 'chuong-04-do-dung-dien-trong-gia-dinh.html#ly-thuyet',
        focus: '220 V – W · Nhãn 5 sao · Lumen & LED 5 W vs Sợi đốt 40 W · Nồi cơm điện · Bếp hồng ngoại · An toàn điện'
      }
    ],

    /* =========================================================================
     * 1. ĐẤU PHẢN XẠ 60 GIÂY — ĐÚNG 24 CÂU SIÊU TỐC (6 CÂU / CHƯƠNG)
     * ========================================================================= */
    reflexQuestions: [
      /* --- Chương I (6 câu) --- */
      {
        id: 'rx01',
        ch: 'ch01',
        tag: 'Ch.I · 3 bước xây nhà',
        q: 'Quy trình xây dựng nhà ở gồm 3 bước chính theo đúng thứ tự nào?',
        opts: [
          'Thiết kế → Thi công thô → Hoàn thiện',
          'Thi công thô → Thiết kế → Hoàn thiện',
          'Thiết kế → Hoàn thiện → Thi công thô',
          'Hoàn thiện → Thi công thô → Thiết kế'
        ],
        ans: 0,
        takeaway: 'Luôn nhớ 3 bước chuẩn: Thiết kế → Thi công thô → Hoàn thiện.'
      },
      {
        id: 'rx02',
        ch: 'ch01',
        tag: 'Ch.I · Vật liệu xây dựng',
        q: 'Trộn hỗn hợp nào sau đây tạo thành bê tông dùng đổ móng, cột, sàn?',
        opts: [
          'Cát + Xi măng + Nước',
          'Đá nhỏ + Cát + Xi măng + Nước',
          'Gạch + Đất sét + Nước',
          'Vôi + Cát + Đá dăm'
        ],
        ans: 1,
        takeaway: 'Vữa = Cát + Xi măng + Nước; Bê tông thêm Đá nhỏ để chịu lực.'
      },
      {
        id: 'rx03',
        ch: 'ch01',
        tag: 'Ch.I · Nhà thông minh',
        q: 'Ngôi nhà thông minh vận hành tự động theo chu trình 3 khâu nào?',
        opts: [
          'Phát điện → Lưu trữ → Chiếu sáng',
          'Nhận lệnh → Xử lí → Chấp hành',
          'Thiết kế → Lắp đặt → Vận hành',
          'Cấp nguồn → Đóng ngắt → Cảnh báo'
        ],
        ans: 1,
        takeaway: 'Chu trình gốc nhà thông minh: Nhận lệnh → Xử lí → Chấp hành.'
      },
      {
        id: 'rx04',
        ch: 'ch01',
        tag: 'Ch.I · Kiến trúc vùng miền',
        q: 'Kiểu nhà ở Việt Nam đặt trên hệ thống phao nổi thích ứng vùng sông nước là kiểu nào?',
        opts: ['Nhà sàn', 'Nhà mặt phố', 'Nhà nổi', 'Nhà chung cư'],
        ans: 2,
        takeaway: 'Nhà nổi có phao dưới sàn giúp nâng lên hạ xuống theo mực nước sông.'
      },
      {
        id: 'rx05',
        ch: 'ch01',
        tag: 'Ch.I · Thi công vs Hoàn thiện',
        q: 'Công việc "Sơn tường nhà và lắp đặt thiết bị điện, nước" thuộc bước nào khi xây nhà?',
        opts: ['Bước Thiết kế', 'Bước Thi công thô', 'Bước Hoàn thiện', 'Bước Bảo trì'],
        ans: 2,
        takeaway: 'Trát, lát nền, sơn tường và lắp thiết bị điện nước thuộc bước Hoàn thiện.'
      },
      {
        id: 'rx06',
        ch: 'ch01',
        tag: 'Ch.I · Tiết kiệm năng lượng',
        q: 'Đâu là 3 đặc điểm nổi bật của ngôi nhà thông minh theo SGK?',
        opts: [
          'Rộng lớn, đắt tiền và nhiều tầng',
          'Tiện ích, an ninh – an toàn và tiết kiệm năng lượng',
          'Xây bằng gỗ, gần sông và nhiều cửa sổ',
          'Tự xây dựng, không dùng điện và không cần bảo dưỡng'
        ],
        ans: 1,
        takeaway: '3 đặc điểm nhà thông minh: Tiện ích · An ninh, an toàn · Tiết kiệm năng lượng.'
      },

      /* --- Chương II (6 câu) --- */
      {
        id: 'rx07',
        ch: 'ch02',
        tag: 'Ch.II · Ngăn mát tủ lạnh',
        q: 'Phương pháp làm lạnh trong ngăn mát tủ lạnh duy trì mức nhiệt độ nào?',
        opts: ['1–7°C (giữ 3–7 ngày)', '15–20°C (giữ 1 tháng)', 'Dưới 0°C (giữ 6 tháng)', 'Trên 30°C (giữ 1 ngày)'],
        ans: 0,
        takeaway: 'Làm lạnh (ngăn mát) ở 1–7°C giữ thực phẩm tươi khoảng 3–7 ngày.'
      },
      {
        id: 'rx08',
        ch: 'ch02',
        tag: 'Ch.II · Ngăn đông tủ lạnh',
        q: 'Để bảo quản thịt, cá sống được vài tuần đến vài tháng cần đặt ở mức nhiệt độ nào?',
        opts: ['5–10°C', '1–7°C', 'Dưới 0°C (đông lạnh)', 'Nhiệt độ phòng'],
        ans: 2,
        takeaway: 'Đông lạnh dưới 0°C đóng băng nước, ngăn vi khuẩn phát triển nhiều tuần đến vài tháng.'
      },
      {
        id: 'rx09',
        ch: 'ch02',
        tag: 'Ch.II · 5 nhóm chất',
        q: 'Nhóm thực phẩm nào cung cấp nguồn năng lượng chủ yếu cho mọi hoạt động và hỗ trợ tiêu hoá?',
        opts: [
          'Nhóm giàu tinh bột, đường và chất xơ',
          'Nhóm giàu chất khoáng',
          'Nhóm giàu vitamin',
          'Nước tinh khiết'
        ],
        ans: 0,
        takeaway: 'Carbohydrate (tinh bột, đường, chất xơ) cấp năng lượng chính và hỗ trợ tiêu hoá.'
      },
      {
        id: 'rx10',
        ch: 'ch02',
        tag: 'Ch.II · Chất khoáng',
        q: 'Chất khoáng nào giúp cấu tạo hormone tuyến giáp, phòng bệnh bướu cổ?',
        opts: ['Sắt (Iron)', 'Calcium', 'Iodine', 'Vitamin C'],
        ans: 2,
        takeaway: 'Iodine tạo hormone tuyến giáp (phòng bướu cổ); Sắt tạo hồng cầu; Calcium tạo xương răng.'
      },
      {
        id: 'rx11',
        ch: 'ch02',
        tag: 'Ch.II · Công thức kcal',
        q: 'Khi thiết kế thực đơn gia đình, nhu cầu năng lượng của 1 bữa ăn chính bằng bao nhiêu nhu cầu cả ngày?',
        opts: ['Bằng 1/2 nhu cầu cả ngày', 'Bằng 1/3 nhu cầu cả ngày', 'Bằng 1/4 nhu cầu cả ngày', 'Bằng đúng cả ngày'],
        ans: 1,
        takeaway: 'Công thức vàng Bài 6: Nhu cầu 1 bữa ăn chính = 1/3 tổng kcal cả ngày.'
      },
      {
        id: 'rx12',
        ch: 'ch02',
        tag: 'Ch.II · Chế biến thực phẩm',
        q: 'Cặp phương pháp chế biến thực phẩm nào KHÔNG sử dụng nhiệt?',
        opts: [
          'Luộc và Kho',
          'Nướng và Rán',
          'Trộn hỗn hợp và Muối chua',
          'Hấp và Xào'
        ],
        ans: 2,
        takeaway: 'Không nhiệt: Trộn hỗn hợp, Muối chua; Có nhiệt: Luộc, Kho, Nướng, Rán.'
      },

      /* --- Chương III (6 câu) --- */
      {
        id: 'rx13',
        ch: 'ch03',
        tag: 'Ch.III · 3 nhóm vải',
        q: 'Vải sợi nhân tạo (viscose, acetate) có nguồn gốc và đặc tính nào sau đây?',
        opts: [
          'Từ dầu mỏ — hút ẩm thấp, mặc bí nóng',
          'Từ gỗ, tre, nứa — hút ẩm cao, thoáng mát, ít nhàu',
          'Từ kén tằm — giữ nhiệt tốt nhưng dễ nhàu',
          'Từ lông cừu — dày nặng, chỉ mặc mùa đông'
        ],
        ans: 1,
        takeaway: 'Vải sợi nhân tạo làm từ gỗ, tre, nứa nên hút ẩm cao, thoáng mát và ít nhàu.'
      },
      {
        id: 'rx14',
        ch: 'ch03',
        tag: 'Ch.III · Nhược điểm vải tổng hợp',
        q: 'Áo làm từ 100% Polyester (vải sợi tổng hợp từ than đá, dầu mỏ) có hạn chế lớn nhất là gì?',
        opts: [
          'Rất dễ nhàu nát và nhanh rách',
          'Hút ẩm thấp nên mặc bí, nóng vào mùa hè',
          'Phải giặt khô hoàn toàn mới sạch',
          'Không thể nhuộm được màu sắc tươi sáng'
        ],
        ans: 1,
        takeaway: 'Vải sợi tổng hợp bền, không nhàu nhưng hút ẩm thấp nên mặc bí nóng.'
      },
      {
        id: 'rx15',
        ch: 'ch03',
        tag: 'Ch.III · Vóc dáng Bảng 8.1',
        q: 'Kiểu kẻ sọc dọc mảnh, màu tối sẫm, hoa văn nhỏ tạo hiệu ứng thẩm mĩ nào?',
        opts: [
          'Tạo cảm giác người béo ra, thấp xuống',
          'Tạo cảm giác người gầy đi và cao lên',
          'Chỉ hợp với người rất cao gầy',
          'Không tạo hiệu ứng vóc dáng'
        ],
        ans: 1,
        takeaway: 'Dọc – Tối – Nhỏ giúp trông gọn cao; Ngang – Sáng – To giúp trông đầy đặn hơn.'
      },
      {
        id: 'rx16',
        ch: 'ch03',
        tag: 'Ch.III · Kí hiệu giặt là',
        q: 'Trên nhãn quần áo có kí hiệu vòng tròn bên trong ghi chữ P. Ý nghĩa đúng là gì?',
        opts: ['Phơi bằng mắc áo', 'Nên giặt khô', 'Phơi trên mặt phẳng', 'Không được là ủi'],
        ans: 1,
        takeaway: 'Vòng tròn chữ P = Nên giặt khô (dành cho len, tơ tằm, da, lông vũ).'
      },
      {
        id: 'rx17',
        ch: 'ch03',
        tag: 'Ch.III · Nhiệt độ bàn là',
        q: 'Kí hiệu hình chiếc bàn là có 2 dấu chấm ở giữa quy định mức nhiệt tối đa bao nhiêu?',
        opts: ['Không là quá 110°C', 'Không là quá 150°C', 'Không là quá 200°C', 'Không được là ủi'],
        ans: 1,
        takeaway: 'Mẹo nhớ chấm bàn là: 1 chấm ≤ 110°C · 2 chấm ≤ 150°C · 3 chấm ≤ 200°C.'
      },
      {
        id: 'rx18',
        ch: 'ch03',
        tag: 'Ch.III · 4 bước bảo quản',
        q: 'Quy trình bảo quản trang phục gồm 4 công việc chính theo đúng thứ tự nào?',
        opts: [
          'Làm khô → Làm sạch → Cất giữ → Làm phẳng',
          'Làm sạch → Làm khô → Làm phẳng → Cất giữ',
          'Làm phẳng → Làm sạch → Làm khô → Cất giữ',
          'Cất giữ → Làm sạch → Làm phẳng → Làm khô'
        ],
        ans: 1,
        takeaway: '4 bước bảo quản trang phục: Làm sạch → Làm khô → Làm phẳng → Cất giữ.'
      },

      /* --- Chương IV (6 câu) --- */
      {
        id: 'rx19',
        ch: 'ch04',
        tag: 'Ch.IV · Thông số định mức',
        q: 'Trên nhãn đồ dùng điện ghi "220 V – 700 W". Con số 700 W cho biết đại lượng nào?',
        opts: [
          'Điện áp định mức của mạng điện',
          'Công suất định mức (mức tiêu thụ điện)',
          'Dung tích lòng nồi chứa gạo',
          'Độ sáng phát ra của thiết bị'
        ],
        ans: 1,
        takeaway: 'V (Vôn) là điện áp định mức (VN là 220 V); W (Oát) là công suất tiêu thụ điện.'
      },
      {
        id: 'rx20',
        ch: 'ch04',
        tag: 'Ch.IV · Độ sáng Lumen',
        q: 'Đơn vị đo độ sáng phát ra từ một bóng đèn điện là gì?',
        opts: ['Vôn (V)', 'Oát (W)', 'Lumen (lm)', 'Lít (L)'],
        ans: 2,
        takeaway: 'Lumen (lm) đo độ sáng của đèn; đừng nhầm với Watt (W) là công suất điện!'
      },
      {
        id: 'rx21',
        ch: 'ch04',
        tag: 'Ch.IV · So sánh LED vs Sợi đốt',
        q: 'Ở cùng độ sáng 400 lm, thay bóng sợi đốt 40 W bằng bóng đèn LED nào giúp tiết kiệm gấp 8 lần điện?',
        opts: ['Bóng LED 25 W', 'Bóng LED 12 W', 'Bóng LED 9 W', 'Bóng LED 5 W'],
        ans: 3,
        takeaway: 'Ở 400 lm: Sợi đốt 40 W · Compact 9 W · LED chỉ 5 W (tiết kiệm gấp 8 lần!).'
      },
      {
        id: 'rx22',
        ch: 'ch04',
        tag: 'Ch.IV · Nồi cơm điện',
        q: 'Khi cơm trong nồi cơm điện đã cạn nước và chín, bộ phận điều khiển tự động chuyển sang chế độ nào?',
        opts: [
          'Tăng nhiệt độ cực đại để cơm cháy giòn',
          'Chế độ Giữ ấm (Warm) với nhiệt lượng nhỏ hơn',
          'Ngắt điện vĩnh viễn và mở bật nắp nồi',
          'Chuyển sang chế độ nấu lẩu'
        ],
        ans: 1,
        takeaway: 'Nồi cơm điện có 2 chế độ: Nấu (Cook) và tự chuyển Giữ ấm (Warm) khi cơm chín.'
      },
      {
        id: 'rx23',
        ch: 'ch04',
        tag: 'Ch.IV · Bếp hồng ngoại',
        q: 'Bộ phận trực tiếp phát sáng đỏ và toả nhiệt xuyên qua mặt kính bếp hồng ngoại là bộ phận nào?',
        opts: ['Mâm từ cảm ứng', 'Mâm nhiệt hồng ngoại', 'Sợi đốt vonfram', 'Van thoát hơi'],
        ans: 1,
        takeaway: 'Bếp hồng ngoại dùng Mâm nhiệt hồng ngoại (đừng nhầm mâm từ của bếp từ!).'
      },
      {
        id: 'rx24',
        ch: 'ch04',
        tag: 'Ch.IV · An toàn điện',
        q: 'Khi tay vừa rửa rau còn ướt mà cần cắm phích nồi cơm điện, em phải làm gì trước tiên?',
        opts: [
          'Cắm thật nhanh để không bị điện giật',
          'Lau thật khô tay và kiểm tra phích cắm, mặt bàn khô ráo rồi mới cắm',
          'Nhờ em nhỏ đứng chân trần cắm hộ',
          'Dùng khăn ướt bọc vào phích cắm'
        ],
        ans: 1,
        takeaway: 'Nước dẫn điện rất mạnh: tuyệt đối không cắm điện hay bật công tắc khi tay ướt.'
      }
    ],

    /* =========================================================================
     * 2. BẢNG QUY TẮC VÀNG 4 CHƯƠNG (10 HÀNG — CHẾ ĐỘ CHE Ô ACTIVE RECALL)
     * ========================================================================= */
    goldenRulesTable: [
      {
        ch: 'ch01',
        chLabel: 'Ch.I',
        topic: '5 Kiến trúc nhà ở Việt Nam',
        rule: 'Nhà nông thôn (3–5 gian, sân vườn) · Nhà mặt phố (hẹp ngang, nhiều tầng) · Chung cư (nhiều căn hộ chung hạ tầng) · Nhà sàn (cột cao vùng núi tránh thú/ẩm) · Nhà nổi (phao nâng vùng sông nước).',
        trap: 'Nhớ gắn mỗi kiểu nhà với đặc điểm địa lí – khí hậu từng vùng.'
      },
      {
        ch: 'ch01',
        chLabel: 'Ch.I',
        topic: 'Vữa, Bê tông & 3 Bước xây nhà',
        rule: 'Vữa = Cát + Xi măng + Nước; Bê tông = Đá nhỏ + Cát + Xi măng + Nước. Quy trình 3 bước: (1) Thiết kế → (2) Thi công thô (móng, khung, tường, mái) → (3) Hoàn thiện (trát, lát, sơn, lắp điện nước).',
        trap: 'Đừng xếp sơn tường hay lắp thiết bị điện vào Thi công thô!'
      },
      {
        ch: 'ch01',
        chLabel: 'Ch.I',
        topic: 'Ngôi nhà thông minh & Tiết kiệm',
        rule: 'Chu trình 3 bước: Nhận lệnh → Xử lí → Chấp hành. 3 đặc điểm: Tiện ích · An ninh, an toàn · Tiết kiệm năng lượng (tận dụng nắng, gió, pin mặt trời, tắt thiết bị khi không dùng).',
        trap: 'Nhà thông minh chỉ thật sự tiết kiệm khi cài đặt hợp lí và dùng thiết bị tiết kiệm điện.'
      },
      {
        ch: 'ch02',
        chLabel: 'Ch.II',
        topic: '5 Nhóm chất, Vitamin & Chất khoáng',
        rule: 'Tinh bột–đường–xơ (năng lượng chính), Đạm (xây cơ thể), Béo (mỡ bảo vệ, chuyển hoá vitamin), Vitamin (A sáng mắt · B thần kinh · C bền mạch · D+Calcium xương · E da), Khoáng (Sắt hồng cầu · Iodine tuyến giáp).',
        trap: '3 bữa chính cách 4–5 giờ (bữa sáng quan trọng nhất), uống 1,5–2 L nước/ngày.'
      },
      {
        ch: 'ch02',
        chLabel: 'Ch.II',
        topic: 'Bảo quản & 6 Cách chế biến thực phẩm',
        rule: 'Bảo quản: Làm lạnh 1–7°C (3–7 ngày) · Đông lạnh <0°C (vài tuần–vài tháng) · Làm khô · Ướp muối. Chế biến: Có nhiệt (Luộc, Kho, Nướng, Rán) vs Không nhiệt (Trộn hỗn hợp, Muối chua).',
        trap: 'Không ăn nhiều đồ rán/nướng cháy (béo phì, tim mạch, ung thư tiêu hoá); tách riêng đồ sống–chín.'
      },
      {
        ch: 'ch02',
        chLabel: 'Ch.II',
        topic: 'Tháp dinh dưỡng 7 tầng & Công thức 1/3 kcal',
        rule: 'Đáy ăn đủ: Lương thực 12 kg/tháng, Rau 10 kg; Đỉnh hạn chế: Muối <300 g, Đường <500 g, Dầu mỡ 600 g. Công thức: Nhu cầu 1 bữa = Tổng kcal cả ngày : 3 (Bảng 6.1 & 6.2 tính theo 100 g).',
        trap: 'Quên chia 3 cho 1 bữa hoặc quên nhân tỉ lệ khối lượng (VD: 300 g = 3 × mức 100 g).'
      },
      {
        ch: 'ch03',
        chLabel: 'Ch.III',
        topic: '3 Nhóm vải chính',
        rule: 'Thiên nhiên (bông/cotton, tơ tằm, len: thoáng mát nhưng dễ nhàu) · Hoá học gồm Nhân tạo (gỗ/tre/nứa: hút ẩm cao, ít nhàu) & Tổng hợp (than đá/dầu mỏ: bền, không nhàu nhưng bí) · Sợi pha (gộp ưu điểm).',
        trap: 'Tuyệt đối KHÔNG gộp vải sợi nhân tạo thành "bí nóng" như vải sợi tổng hợp!'
      },
      {
        ch: 'ch03',
        chLabel: 'Ch.III',
        topic: 'Vóc dáng, Vòng 12 màu & 15 Kí hiệu giặt là',
        rule: 'Cao gầy chọn Sáng–Ngang–Hoa to–Tay bồng; Thấp đầy chọn Tối–Dọc–Hoa nhỏ–Vừa vặn. Phối màu: cùng sắc độ, đối nhau, cạnh nhau (Trắng/Đen hợp mọi màu). P = Giặt khô; Bàn là 1/2/3 chấm = 110 / 150 / 200°C.',
        trap: 'Chữ P là Giặt khô (không phải Phơi); số chấm bàn là tăng từ thấp (110°C) lên cao (200°C).'
      },
      {
        ch: 'ch04',
        chLabel: 'Ch.IV',
        topic: 'Thông số 220 V – W, Nhãn 5 sao & Bảng Lumen',
        rule: 'Mạng điện VN: 220 V. Công suất W đo điện tiêu thụ; Nhãn VNEEP nhiều sao hơn tiết kiệm hơn. Ở 400 lm: Sợi đốt 40 W · Compact 9 W · LED chỉ 5 W (ở 220 lm: 25/6/3 W; ở 700 lm: 60/12/7 W).',
        trap: 'Đừng nhầm Lumen (độ sáng) với Watt (công suất điện)!'
      },
      {
        ch: 'ch04',
        chLabel: 'Ch.IV',
        topic: 'Nồi cơm điện, Bếp hồng ngoại & An toàn điện',
        rule: 'Nồi cơm: 1 L (2–4 người), 1,8–2 L (4–6 người), 2–2,5 L (6–8 người); tự chuyển Cook → Warm. Bếp hồng ngoại: mâm nhiệt đỏ, tắt sớm tận dụng nhiệt dư, không chạm mặt kính nóng. An toàn: tay khô, không quá tải ổ cắm, ngắt điện khi sửa.',
        trap: 'Bếp hồng ngoại dùng mâm nhiệt hồng ngoại (khác mâm từ của bếp từ); lau khô đáy ngoài lòng nồi cơm trước khi nấu.'
      }
    ],

    /* =========================================================================
     * 3. 12 THẺ FLASHCARD TÌNH HUỐNG GIA ĐÌNH (3 THẺ / CHƯƠNG)
     * ========================================================================= */
    flashcards: [
      /* --- Chương I (3 thẻ) --- */
      {
        id: 'fc01',
        ch: 'ch01',
        chLabel: 'Chương I',
        tag: 'Ch.I · Kiến trúc & Vật liệu',
        front: 'Nhà bác của Khải sống ở vùng núi Tây Bắc nhiều sương ẩm và địa hình dốc. Kiểu nhà truyền thống nào phù hợp nhất và vì sao?',
        hint: 'Nghĩ đến kiểu nhà có sàn cao khỏi mặt đất bằng hệ cột chắc chắn.',
        keywords: 'Nhà sàn · Sàn cao trên cột · Tránh ẩm ướt, thú dữ & tận dụng khoảng trống bên dưới',
        answer: 'Phù hợp nhất là <strong>nhà sàn</strong> (thường dùng gỗ, tre, nứa hoặc kết hợp bê tông cốt thép). Sàn nhà nâng cao trên hệ cột giúp thích nghi địa hình dốc, chống ẩm ướt, tránh côn trùng/thú dữ và tạo không gian bên dưới để sinh hoạt hoặc cất nông cụ.',
        tts: 'Phù hợp nhất là nhà sàn. Sàn nhà nâng cao trên hệ cột giúp thích nghi địa hình dốc vùng núi, chống ẩm ướt, tránh thú dữ và tận dụng không gian bên dưới.'
      },
      {
        id: 'fc02',
        ch: 'ch01',
        chLabel: 'Chương I',
        tag: 'Ch.I · 3 Bước xây nhà',
        front: 'Chú thợ xây đang làm 3 việc: (1) Đổ cột bê tông, (2) Vẽ bản vẽ mặt bằng, (3) Lát gạch nền và sơn tường. Hãy xếp mỗi việc vào đúng bước xây dựng nhà ở.',
        hint: 'Nhớ đúng 3 tên bước: Thiết kế · Thi công thô · Hoàn thiện.',
        keywords: '(2) Thiết kế → (1) Thi công thô → (3) Hoàn thiện',
        answer: '<strong>(2) Vẽ bản vẽ mặt bằng</strong> thuộc bước <strong>Thiết kế</strong> → <strong>(1) Đổ cột bê tông</strong> thuộc bước <strong>Thi công thô</strong> → <strong>(3) Lát gạch nền và sơn tường</strong> thuộc bước <strong>Hoàn thiện</strong>.',
        tts: 'Vẽ bản vẽ mặt bằng thuộc bước Thiết kế. Đổ cột bê tông thuộc bước Thi công thô. Lát gạch nền và sơn tường thuộc bước Hoàn thiện.'
      },
      {
        id: 'fc03',
        ch: 'ch01',
        chLabel: 'Chương I',
        tag: 'Ch.I · Nhà thông minh',
        front: 'Khi Khải bước vào hành lang tối, đèn tự sáng; rời đi 1 phút đèn tự tắt. Hãy chỉ ra đúng 3 khâu trong chu trình điều khiển ngôi nhà thông minh ở tình huống này.',
        hint: 'Tách rõ: Bộ phận cảm nhận → Bộ phận suy luận → Thiết bị thực hiện.',
        keywords: 'Nhận lệnh (cảm biến) → Xử lí (bộ điều khiển trung tâm) → Chấp hành (đèn bật/tắt)',
        answer: '<strong>1) Nhận lệnh:</strong> Cảm biến chuyển động &amp; ánh sáng phát hiện Khải bước vào hành lang tối. <strong>2) Xử lí:</strong> Bộ điều khiển trung tâm phân tích tín hiệu. <strong>3) Chấp hành:</strong> Gửi lệnh đóng mạch bật đèn sáng và tự ngắt sau 1 phút không có người.',
        tts: 'Khâu một Nhận lệnh: cảm biến chuyển động và ánh sáng phát hiện người bước vào. Khâu hai Xử lí: bộ điều khiển trung tâm phân tích tín hiệu. Khâu ba Chấp hành: bật đèn sáng và tự tắt khi rời đi.'
      },

      /* --- Chương II (3 thẻ) --- */
      {
        id: 'fc04',
        ch: 'ch02',
        chLabel: 'Chương II',
        tag: 'Ch.II · Nhóm chất & Vitamin',
        front: 'Buổi tối Khải hay mỏi mắt khi đọc sách, còn em gái đang tuổi phát triển chiều cao. Nên ưu tiên bổ sung loại Vitamin và Chất khoáng nào, từ thực phẩm gì?',
        hint: 'Tra lại Bảng 4.1 (mắt sáng, phát triển xương) và Bảng 4.2 (xương răng chắc khoẻ).',
        keywords: 'Vitamin A (sáng mắt) · Vitamin D + Calcium (xương chắc khoẻ)',
        answer: 'Giúp sáng mắt chọn thực phẩm giàu <strong>Vitamin A</strong> (cà rốt, ớt chuông, trứng, dầu cá, bơ). Giúp phát triển chiều cao, xương chắc khoẻ kết hợp <strong>Vitamin D</strong> (sữa, trứng, nấm, dầu cá) cùng <strong>Calcium</strong> (sữa, hải sản, rau xanh).',
        tts: 'Để sáng mắt cần bổ sung Vitamin A từ cà rốt, trứng, dầu cá. Để xương phát triển chắc khoẻ cần kết hợp Vitamin D cùng chất khoáng Calcium từ sữa, hải sản, trứng và rau xanh.'
      },
      {
        id: 'fc05',
        ch: 'ch02',
        chLabel: 'Chương II',
        tag: 'Ch.II · Bảo quản tủ lạnh',
        front: 'Mẹ vừa đi chợ mua 1 kg thịt lợn (dùng dần trong 2 tuần) và 2 bó rau cải (ăn trong 3 ngày). Em xếp chúng vào ngăn nào của tủ lạnh, ở nhiệt độ bao nhiêu?',
        hint: 'Phân biệt rõ Làm lạnh (3–7 ngày) và Đông lạnh (vài tuần–vài tháng) + bọc kín chống nhiễm khuẩn chéo.',
        keywords: 'Thịt: Ngăn đông (<0°C) · Rau cải: Ngăn mát (1–7°C) · Đựng hộp/túi riêng',
        answer: '<strong>Thịt lợn (dùng 2 tuần):</strong> Sơ chế sạch, chia phần bỏ hộp kín cất <strong>ngăn đông (&lt;0°C)</strong>. <strong>Rau cải (ăn trong 3 ngày):</strong> Nhặt bỏ lá úa, để ráo, bọc túi sạch cất <strong>ngăn mát (1–7°C)</strong>, tách riêng hẳn khu thực phẩm sống và đồ chín.',
        tts: 'Thịt lợn dùng hai tuần phải bọc kín cất ngăn đông dưới không độ C. Rau cải ăn trong ba ngày để ráo bọc sạch cất ngăn mát từ một đến bảy độ C, luôn tách riêng thực phẩm sống và chín.'
      },
      {
        id: 'fc06',
        ch: 'ch02',
        chLabel: 'Chương II',
        tag: 'Ch.II · Thói quen & Chế biến',
        front: 'Tại sao chuyên gia dinh dưỡng khuyên không nên ăn thường xuyên món rán ngập dầu, món nướng cháy sém và không vừa ăn vừa xem ti vi?',
        hint: 'Gắn với cảnh báo sức khoẻ Bài 5 (tr. 29) và 4 thói quen ăn uống khoa học Bài 4.',
        keywords: 'Rán/Nướng nhiều: béo phì, tim mạch, ung thư tiêu hoá · Xem TV: ăn mất tập trung, hại dạ dày',
        answer: '<strong>Món rán, nướng thường xuyên</strong> nạp quá nhiều chất béo hoặc chất biến đổi khi cháy sém → tăng nguy cơ <strong>béo phì, bệnh tim mạch, ung thư đường tiêu hoá</strong>. <strong>Xem ti vi khi ăn</strong> làm mất tập trung, nhai không kĩ, giảm tiết dịch vị nên dễ đau dạ dày và khó kiểm soát lượng ăn.',
        tts: 'Ăn nhiều đồ rán, nướng dễ gây béo phì, bệnh tim mạch và ung thư đường tiêu hoá. Vừa ăn vừa xem ti vi làm mất tập trung, nhai không kĩ, không tốt cho hệ tiêu hoá.'
      },

      /* --- Chương III (3 thẻ) --- */
      {
        id: 'fc07',
        ch: 'ch03',
        chLabel: 'Chương III',
        tag: 'Ch.III · Chọn chất liệu vải',
        front: 'Khải chọn áo đồng phục mặc cả ngày mùa hè giữa 2 nhãn: Áo A (100% Polyester) và Áo B (80% Cotton – 20% Polyester). Nên chọn áo nào và vì sao?',
        hint: 'So sánh độ thấm hút mồ hôi và độ ít nhàu của vải sợi tổng hợp với vải sợi pha.',
        keywords: 'Chọn Áo B (Vải sợi pha) · Thoáng mát thấm mồ hôi (80% Cotton) + bền, ít nhàu (20% Polyester)',
        answer: 'Chọn <strong>Áo B (80% Cotton – 20% Polyester · vải sợi pha)</strong>. Vì 80% sợi bông giúp thấm hút mồ hôi tốt, mặc thoáng mát ngày hè, đồng thời 20% sợi polyester giúp áo bền, giữ dáng và ít nhàu hơn cotton thuần. Áo A (100% vải sợi tổng hợp) hút ẩm thấp nên mặc rất bí nóng.',
        tts: 'Nên chọn áo B tám mươi phần trăm cotton hai mươi phần trăm polyester thuộc vải sợi pha vì vừa thấm hút mồ hôi thoáng mát lại bền và ít nhàu, còn áo A một trăm phần trăm polyester mặc mùa hè rất bí nóng.'
      },
      {
        id: 'fc08',
        ch: 'ch03',
        chLabel: 'Chương III',
        tag: 'Ch.III · Phối đồ & Vóc dáng',
        front: 'Bạn Nam có vóc dáng hơi thấp và đầy đặn, muốn chọn bộ đồ đi dự lễ khai giảng. Nên chọn màu sắc, hoạ tiết và kiểu dáng như thế nào?',
        hint: 'Áp dụng Bảng 8.1 hiệu ứng "gầy đi, cao lên" và nguyên tắc phối màu vòng 12 màu.',
        keywords: 'Màu tối/trung tính · Kẻ sọc dọc hoặc trơn/hoa nhỏ · Dáng vừa vặn, vải mềm mịn',
        answer: 'Theo Bảng 8.1, Nam nên chọn trang phục <strong>màu tối hoặc trung tính</strong> (xanh tím than, đen, trắng–xanh đậm), <strong>vải trơn hoặc kẻ sọc dọc mảnh</strong>, chất vải mềm vừa vặn cơ thể; tránh áo kẻ ngang bản to, tay bồng hay màu quá chói để tạo cảm giác <strong>gọn gàng và cao hơn</strong>.',
        tts: 'Bạn Nam dáng thấp đầy đặn nên chọn quần áo màu tối hoặc trung tính, vải trơn hay kẻ sọc dọc mảnh, dáng vừa vặn để trông gọn gàng và cao hơn, tránh kẻ ngang to.'
      },
      {
        id: 'fc09',
        ch: 'ch03',
        chLabel: 'Chương III',
        tag: 'Ch.III · Kí hiệu giặt là Bảng 8.2',
        front: 'Nhãn áo len của Khải có 4 kí hiệu: [Bàn tay trong chậu], [Tam giác gạch chéo], [Hình vuông có gạch ngang ở giữa], [Bàn là 1 chấm]. Em hướng dẫn cả nhà giặt–phơi–là ra sao?',
        hint: 'Giải mã lần lượt: Giặt → Tẩy → Phơi → Là ủi.',
        keywords: 'Chỉ giặt tay · Không tẩy · Phơi trên mặt phẳng · Là không quá 110°C',
        answer: '<strong>1) Chỉ giặt bằng tay</strong> nhẹ nhàng (không cho máy giặt vắt mạnh); <strong>2) Không được dùng chất tẩy</strong>; <strong>3) Phơi trải trên mặt phẳng</strong> (tránh treo mắc làm giãn chảy áo len); <strong>4) Nếu là chỉ chỉnh nhiệt độ không quá 110°C</strong>.',
        tts: 'Áo len này chỉ giặt bằng tay, không được dùng chất tẩy, phơi trải trên mặt phẳng để không bị giãn áo, và chỉ là ở nhiệt độ không quá một trăm mười độ C.'
      },

      /* --- Chương IV (3 thẻ) --- */
      {
        id: 'fc10',
        ch: 'ch04',
        chLabel: 'Chương IV',
        tag: 'Ch.IV · Thông số & Nhãn năng lượng',
        front: 'Gia đình mua quạt máy mới thấy 2 mẫu cùng chạy 220 V – 46 W, nhưng Mẫu 1 có Nhãn năng lượng 5 sao, Mẫu 2 có 2 sao. Con số 220 V, 46 W và 5 sao có ý nghĩa gì?',
        hint: 'Phân biệt điện áp định mức, công suất định mức và khẩu hiệu nhãn so sánh VNEEP.',
        keywords: '220 V: Điện áp định mức VN · 46 W: Công suất định mức · 5 sao: Tiết kiệm điện tối ưu',
        answer: '<strong>220 V</strong> là điện áp định mức phù hợp mạng điện sinh hoạt Việt Nam; <strong>46 W</strong> là công suất tiêu thụ điện định mức; <strong>Nhãn năng lượng 5 sao</strong> (<em>Nhiều sao hơn – Tiết kiệm hơn</em>) cho biết Mẫu 1 có hiệu suất chuyển hoá cao và tiết kiệm điện hơn Mẫu 2.',
        tts: 'Hai trăm hai mươi vôn là điện áp định mức của Việt Nam, bốn mươi sáu oát là công suất tiêu thụ điện, còn nhãn năng lượng năm sao chứng tỏ mẫu một tiết kiệm điện hơn hẳn mẫu hai.'
      },
      {
        id: 'fc11',
        ch: 'ch04',
        chLabel: 'Chương IV',
        tag: 'Ch.IV · Bếp hồng ngoại',
        front: 'Mẹ vừa tắt bếp hồng ngoại sau khi nấu canh, em thấy mặt kính vẫn ửng đỏ. Em cần lưu ý 2 điều gì để vừa an toàn vừa tiết kiệm điện?',
        hint: 'Nhớ đặc tính nhiệt dư trên mặt kính chịu nhiệt của bếp hồng ngoại (Bài 13).',
        keywords: 'Không chạm tay/lau nước lạnh mặt kính nóng · Tắt bếp trước vài phút tận dụng nhiệt dư',
        answer: '<strong>1) Về an toàn:</strong> Tuyệt đối <strong>không chạm tay lên mặt bếp</strong> hay dội nước lạnh lên kính khi vừa tắt vì bề mặt vẫn rất nóng dễ gây bỏng và nứt kính (chờ nguội hẳn mới lau bằng khăn mềm). <strong>2) Về tiết kiệm điện:</strong> Nên <strong>tắt bếp trước khi món chín hẳn vài phút</strong> để tận dụng lượng nhiệt dư trên mặt bếp.',
        tts: 'Về an toàn, tuyệt đối không chạm tay lên mặt bếp hồng ngoại khi vừa tắt vì vẫn rất nóng dễ gây bỏng. Về tiết kiệm điện, hãy tắt bếp trước khi món chín hẳn vài phút để tận dụng nhiệt dư.'
      },
      {
        id: 'fc12',
        ch: 'ch04',
        chLabel: 'Chương IV',
        tag: 'Ch.IV · Nồi cơm & An toàn ổ cắm',
        front: 'Nồi cơm điện vừa vo gạo xong còn ướt mặt ngoài lòng nồi, lại cắm chung ổ kéo dài với bếp hồng ngoại và ấm siêu tốc. Hãy chỉ ra 2 nguy cơ mất an toàn ở đây!',
        hint: 'Kiểm tra lưu ý nấu cơm Bài 12 và Hình 10.5 Bài 10.',
        keywords: '1) Đáy ngoài ướt → rò điện, hỏng mâm nhiệt · 2) Cắm chung 3 thiết bị công suất lớn → quá tải, chập cháy',
        answer: '<strong>Nguy cơ 1:</strong> Lòng nồi ướt mặt ngoài đặt lên mâm nhiệt dễ gây <strong>rò điện, chập cháy và giảm tuổi thọ mâm nhiệt</strong> → phải lau khô hoàn toàn mặt ngoài trước khi đặt vào thân nồi. <strong>Nguy cơ 2:</strong> Cắm chung 3 thiết bị toả nhiệt công suất lớn trên 1 ổ kéo dài gây <strong>quá tải, nóng chảy dây, cháy nổ</strong> → phải cắm riêng ổ tường chịu tải.',
        tts: 'Nguy cơ thứ nhất là đáy ngoài lòng nồi còn ướt dễ làm rò điện và hỏng mâm nhiệt nên phải lau thật khô. Nguy cơ thứ hai là cắm chung ba thiết bị công suất lớn vào một ổ kéo dài gây quá tải và cháy nổ.'
      }
    ],

    /* =========================================================================
     * 4. 6 BÀI TỰ LUẬN TÌNH HUỐNG ĐIỂN HÌNH (PHỦ ĐỦ 4 CHƯƠNG · BAREM 10 ĐIỂM)
     * ========================================================================= */
    essays: [
      {
        id: 'es01',
        ch: 'ch01',
        chLabel: 'Chương I',
        badge: 'Câu 1 · Ch.I · Nhà thông minh & Tiết kiệm (9–10đ)',
        title: 'Phân tích tranh luận của bạn Huy ("Nhà thông minh biết người ở đâu để bật, tắt điện nên rất tiết kiệm") và bạn Lan ("Lắp nhiều thiết bị điện nên không tiết kiệm"), đồng thời nêu 4 biện pháp tiết kiệm năng lượng cho ngôi nhà gia đình em.',
        hint: 'Phân tích công bằng cả điểm đúng lẫn điểm cần lưu ý của Huy và Lan trước khi chốt kết luận, sau đó liệt kê 4 biện pháp cụ thể (ánh sáng tự nhiên, thiết bị tiết kiệm, ngắt nguồn, năng lượng tái tạo).',
        steps: [
          '<strong>Bước 1 — Nhận xét ý kiến bạn Huy (Đúng ở cơ chế cốt lõi):</strong> Bạn Huy có cơ sở vì cảm biến chuyển động và ánh sáng giúp đèn, điều hoà chỉ hoạt động khi có người và đúng nhu cầu, loại bỏ lãng phí do quên tắt điện.',
          '<strong>Bước 2 — Nhận xét ý kiến bạn Lan (Cảnh báo điểm cần tránh):</strong> Cảm biến và bộ điều khiển trung tâm đúng là có tiêu thụ điện chờ (nhưng rất nhỏ); nhà thông minh chỉ tốn điện nếu lắp tràn lan thiết bị giải trí không cần thiết hoặc cài đặt sai.',
          '<strong>Bước 3 — Chốt kết luận 10 điểm:</strong> Ý kiến <strong>bạn Huy thuyết phục hơn</strong>: khi chọn thiết bị dán nhãn tiết kiệm điện, cài đặt hợp lí và kết hợp năng lượng tái tạo thì ngôi nhà thông minh tiết kiệm điện lâu dài.',
          '<strong>Bước 4 — 4 biện pháp tiết kiệm năng lượng cho nhà ở:</strong> (1) Mở cửa sổ, giếng trời đón ánh sáng và gió tự nhiên; (2) Tắt đèn, quạt, rút thiết bị khi ra khỏi phòng; (3) Dùng bóng đèn LED và đồ dùng nhãn năng lượng 5 sao; (4) Tận dụng năng lượng mặt trời (bình nước nóng, pin mặt trời) và chọn vật liệu mái cách nhiệt.'
        ],
        tts: 'Câu tự luận một: Bạn Huy nói đúng ở cơ chế cảm biến tự tắt mở tránh quên tắt điện; bạn Lan nhắc đúng nguy cơ nếu lắp quá nhiều thiết bị không cần thiết. Kết luận bạn Huy thuyết phục hơn nếu biết chọn thiết bị tiết kiệm và cài đặt hợp lí. Bốn biện pháp tiết kiệm năng lượng: tận dụng ánh sáng gió tự nhiên, tắt thiết bị khi rời phòng, dùng đèn LED nhãn năm sao, và tận dụng năng lượng mặt trời.'
      },
      {
        id: 'es02',
        ch: 'ch02',
        chLabel: 'Chương II',
        badge: 'Câu 2 · Ch.II · Bảo quản thực phẩm & ATVSTP',
        title: 'Trình bày cách bảo quản phù hợp trong gia đình cho thịt, cá tươi và rau củ quả để giữ lâu mà vẫn tươi ngon; nêu 4 nguyên tắc đảm bảo an toàn vệ sinh thực phẩm (ATVSTP) khi bảo quản và chế biến.',
        hint: 'Ghi rõ nhiệt độ ngăn mát (1–7°C) và ngăn đông (<0°C), thời gian bảo quản, cách sơ chế đóng gói và đủ 4 nguyên tắc sạch–đậy–rửa–tách riêng sống chín.',
        steps: [
          '<strong>Bước 1 — Bảo quản thịt, cá tươi:</strong> Nếu dùng trong <strong>1–2 ngày</strong> thì rửa sạch, để ráo, bọc kín hoặc đựng hộp riêng cất ở <strong>ngăn mát (1–7°C)</strong>; nếu dự trữ <strong>vài tuần đến vài tháng</strong> thì chia khẩu phần vừa bữa, bọc kín chống mất nước và cấp đông ở <strong>ngăn đông (&lt;0°C)</strong> (ngoài ra có thể phơi khô hoặc ướp muối tuỳ món).',
          '<strong>Bước 2 — Bảo quản rau củ quả:</strong> Nhặt bỏ lá dập úa, giữ khô ráo (không để đọng nước làm nhanh thối), xếp túi sạch hoặc hộp thoáng khí đặt ở <strong>ngăn mát tủ lạnh (1–7°C)</strong> trong khoảng <strong>3–7 ngày</strong>.',
          '<strong>Bước 3 — 4 nguyên tắc đảm bảo ATVSTP trong bếp gia đình:</strong> (1) Giữ khu vực bảo quản, chế biến sạch sẽ và che đậy thức ăn tránh bụi, côn trùng; (2) Rửa tay bằng xà phòng và rửa thực phẩm thật sạch trước khi nấu; (3) Để riêng thực phẩm sống và thực phẩm chín (trong cả tủ lạnh lẫn bàn bếp); (4) Dùng riêng dao, thớt, dụng cụ cho thực phẩm sống và chín, ăn chín uống sôi.'
        ],
        tts: 'Câu tự luận hai: Thịt cá dùng ngay cất ngăn mát một đến bảy độ C, để lâu vài tuần cất ngăn đông dưới không độ C trong hộp kín. Rau củ quả nhặt sạch để ráo cất ngăn mát một đến bảy độ C trong ba đến bảy ngày. Bốn nguyên tắc an toàn vệ sinh thực phẩm: giữ bếp sạch che đậy kĩ, rửa tay sạch trước khi nấu, tách riêng thực phẩm sống và chín, dùng riêng dao thớt cho đồ sống và đồ chín.'
      },
      {
        id: 'es03',
        ch: 'ch02',
        chLabel: 'Chương II',
        badge: 'Câu 3 · Ch.II · Tính 1/3 kcal & Thực đơn 4 người (9–10đ)',
        title: 'Gia đình Khải có 4 người: Bố 40 tuổi, Mẹ 38 tuổi, Khải (Nam, 11 tuổi) và Em gái 8 tuổi. Dựa vào Bảng 6.1 & Bảng 6.2 SGK, hãy tính nhu cầu kcal cho 1 bữa ăn chính và lên thực đơn 6 phần cân đối đáp ứng sát nhu cầu đó.',
        hint: 'Tra từng người theo Bảng 6.1 → cộng tổng cả ngày → chia 3 cho 1 bữa → chọn khối lượng món ở Bảng 6.2 (tính theo 100 g) và cộng kiểm tra.',
        steps: [
          '<strong>Bước 1 — Tra nhu cầu cả ngày theo Bảng 6.1 SGK:</strong> Bố (Nam 31–60 tuổi) = <strong>2634 kcal</strong>; Mẹ (Nữ 31–60 tuổi) = <strong>2212 kcal</strong>; Khải (Nam 10–12 tuổi) = <strong>2110 kcal</strong>; Em gái (7–9 tuổi) = <strong>1825 kcal</strong>.',
          '<strong>Bước 2 — Tính nhu cầu năng lượng cho 1 bữa ăn chính (= 1/3 ngày):</strong> Tổng nhu cầu 1 ngày = 2634 + 2212 + 2110 + 1825 = <strong>8781 kcal</strong> → Nhu cầu 1 bữa chính = 8781 : 3 = <strong>2927 kcal</strong>.',
          '<strong>Bước 3 — Lập thực đơn đủ 6 phần theo Bảng 6.2 (kcal/100 g):</strong> Cơm gạo tẻ 400 g (4 × 344 = <strong>1376 kcal</strong>) + Thịt kho trứng 300 g (3 × 252 = <strong>756 kcal</strong>) + Cá chuối kho 200 g (2 × 162 = <strong>324 kcal</strong>) + Canh rau ngót thịt băm 200 g (2 × 116 = <strong>232 kcal</strong>) + Rau muống luộc 300 g (3 × 23 = <strong>69 kcal</strong>) + Nước tương 50 g (0,5 × 40 = <strong>20 kcal</strong>) + Đu đủ tráng miệng 400 g (4 × 35 = <strong>140 kcal</strong>).',
          '<strong>Bước 4 — Đối chiếu &amp; kết luận:</strong> Tổng thực đơn = <strong>2917 kcal</strong> (chỉ lệch 10 kcal so với 2927 kcal), đầy đủ 5 nhóm chất dinh dưỡng theo Tháp dinh dưỡng 7 tầng.'
        ],
        tts: 'Câu tự luận ba: Tra Bảng 6.1 được tổng một ngày của bốn người là tám nghìn bảy trăm tám mươi mốt kilocalo. Chia ba ra nhu cầu một bữa ăn chính là hai nghìn chín trăm hai mươi bảy kilocalo. Thực đơn sáu phần gồm cơm trắng, thịt kho trứng, cá kho, canh rau ngót, rau muống luộc, nước tương và đu đủ đạt hai nghìn chín trăm mười bảy kilocalo, vừa sát nhu cầu vừa đủ năm nhóm chất.'
      },
      {
        id: 'es04',
        ch: 'ch03',
        chLabel: 'Chương III',
        badge: 'Câu 4 · Ch.III · Chất liệu vải & Phối đồ theo vóc dáng',
        title: 'a) Đọc 3 nhãn thành phần vải: (1) 100% Polyester, (2) 80% Cotton – 20% Polyester, (3) 100% Cotton và chọn chất liệu tốt nhất cho áo đi học mùa hè. b) Tư vấn phối trang phục đi học và dự tiệc cho một bạn có vóc dáng cao gầy theo Bảng 8.1 và Vòng 12 màu.',
        hint: 'Phần (a) gọi tên đúng 3 nhóm vải rồi cân bằng thoáng mát + ít nhàu; Phần (b) áp dụng hiệu ứng làm đầy đặn (màu sáng, kẻ ngang/hoa to, tay bồng) và 1 quy tắc phối màu chuẩn.',
        steps: [
          '<strong>Bước 1 — Phân loại 3 nhãn vải:</strong> (1) 100% Polyester là <strong>vải sợi tổng hợp</strong> (bền, không nhàu nhưng bí nóng); (2) 80% Cotton – 20% Polyester là <strong>vải sợi pha</strong>; (3) 100% Cotton là <strong>vải sợi thiên nhiên</strong> (rất thoáng mát nhưng dễ nhàu).',
          '<strong>Bước 2 — Chốt vải mặc đi học mùa hè:</strong> Chọn mẫu <strong>(2) 80% Cotton – 20% Polyester</strong> vì tỉ lệ bông cao đảm bảo thấm mồ hôi mát mẻ, còn 20% polyester giúp áo đứng phom, bền đẹp và ít nhàu suốt buổi học.',
          '<strong>Bước 3 — Tư vấn trang phục đi học cho bạn cao gầy:</strong> Mặc đồng phục gọn gàng, chọn áo sơ mi trắng hoặc màu sáng vừa rộng nhẹ (không quá bó sát), quần/váy trung tính (xanh tím than, kem) dễ vận động và lịch sự.',
          '<strong>Bước 4 — Tư vấn trang phục dự tiệc theo Bảng 8.1 &amp; Vòng 12 màu:</strong> Ưu tiên <strong>màu sáng tươi</strong> (kem, vàng nhạt, hồng phấn), vải hơi cứng dày, kiểu <strong>kẻ ngang hoặc hoa to, tay bồng nhẹ</strong> để trông đầy đặn cân đối hơn; phối màu theo nguyên tắc <strong>cùng sắc độ</strong>, <strong>cạnh nhau</strong> hoặc <strong>đối nhau</strong> (ví dụ áo hoa xanh–vàng đi cùng quần/váy trơn màu xanh hoặc trắng).'
        ],
        tts: 'Câu tự luận bốn: Mẫu tám mươi phần trăm cotton hai mươi phần trăm polyester là vải sợi pha, tốt nhất cho áo đi học mùa hè vì vừa thoáng mát vừa ít nhàu. Với bạn dáng cao gầy đi dự tiệc, chọn màu sáng, vải hơi dày, kẻ ngang hoặc hoa to, tay bồng nhẹ để trông đầy đặn hơn, và phối vải hoa với vải trơn trùng màu theo vòng mười hai màu.'
      },
      {
        id: 'es05',
        ch: 'ch03',
        chLabel: 'Chương III',
        badge: 'Câu 5 · Ch.III · Giải mã 5 kí hiệu giặt, tẩy, sấy, là ủi',
        title: 'Giải mã đầy đủ 5 kí hiệu bảo quản trên nhãn quần áo (SGK tr. 49): (1) Chậu nước ghi 40°, (2) Tam giác gạch chéo, (3) Hình vuông chứa vòng tròn gạch chéo, (4) Bàn là có 1 dấu chấm, (5) Vòng tròn ghi chữ P; và nêu cách chăm sóc đúng khi gặp từng kí hiệu.',
        hint: 'Đọc chuẩn tên từng kí hiệu theo Bảng 8.2 và gắn liền thao tác thực tế để quần áo không bị co giãn, bạc màu hay cháy vải.',
        steps: [
          '<strong>Bước 1 — (1) Chậu nước ghi 40°:</strong> Ý nghĩa là <strong>không giặt trong nước nóng quá 40°C</strong> → chỉ giặt bằng nước lạnh hoặc nước ấm nhẹ để giữ màu sắc và không làm co sợi vải.',
          '<strong>Bước 2 — (2) Tam giác gạch chéo:</strong> Ý nghĩa là <strong>không được dùng chất tẩy</strong> → tuyệt đối không đổ thuốc tẩy trắng mạnh (như Javel) gây mục vải và loang màu.',
          '<strong>Bước 3 — (3) Hình vuông chứa vòng tròn gạch chéo:</strong> Ý nghĩa là <strong>không sấy khô bằng máy sấy</strong> → sau khi giặt hãy vắt nhẹ và phơi khô tự nhiên nơi râm thoáng gió.',
          '<strong>Bước 4 — (4) Bàn là có 1 dấu chấm:</strong> Ý nghĩa là <strong>không là (ủi) ở nhiệt độ quá 110°C</strong> → vặn bàn là ở mức nhiệt thấp nhất (phù hợp vải nhạy nhiệt như tơ tằm, len, tổng hợp mỏng).',
          '<strong>Bước 5 — (5) Vòng tròn ghi chữ P:</strong> Ý nghĩa là <strong>nên giặt khô</strong> → với các trang phục đặc biệt như áo khoác dạ, len cao cấp, lông vũ, da nên mang giặt khô bằng dung môi chuyên dụng thay vì giặt nước.'
        ],
        tts: 'Câu tự luận năm: Chậu nước bốn mươi độ là không giặt nước quá bốn mươi độ C. Tam giác gạch chéo là không được tẩy. Hình vuông chứa vòng tròn gạch chéo là không sấy máy. Bàn là một chấm là không là quá một trăm mười độ C. Vòng tròn chữ P là nên giặt khô.'
      },
      {
        id: 'es06',
        ch: 'ch04',
        chLabel: 'Chương IV',
        badge: 'Câu 6 · Ch.IV · Đổi bóng LED, Tính tiền điện & Xử lí An toàn (9–10đ)',
        title: 'a) Phòng học của Khải đang dùng bóng sợi đốt 220 V – 40 W (độ sáng 400 lm), bật trung bình 5 giờ/ngày. Căn cứ bảng Lumen SGK, nên thay bằng bóng đèn nào? Tính lượng điện (kWh) và tiền điện tiết kiệm được trong 30 ngày (giả sử giá điện 2.500 đồng/kWh). b) Nêu cách xử lí an toàn khi thấy ổ cắm bị chập tia lửa hoặc tay đang ướt cần bật điện.',
        hint: 'Tra bảng 400 lm (LED 5 W) → Tính công suất giảm (40 − 5 = 35 W = 0,035 kW) → Nhân 5 giờ × 30 ngày → Nhân đơn giá 2.500 đ/kWh. Phần (b) giữ nguyên tắc Ngắt cầu dao nguồn trước, không chạm trực tiếp.',
        steps: [
          '<strong>Bước 1 — Chọn bóng thay thế tối ưu (ở cùng độ sáng 400 lm):</strong> Theo bảng thông số Bài 11 SGK, để giữ nguyên độ sáng <strong>400 lm</strong> bảo vệ mắt, nên thay bóng sợi đốt 40 W bằng <strong>bóng đèn LED 220 V – 5 W</strong> (tiết kiệm công suất gấp <strong>8 lần</strong>, ít toả nhiệt và tuổi thọ cao).',
          '<strong>Bước 2 — Tính điện năng tiết kiệm trong 30 ngày:</strong> Công suất tiết kiệm được mỗi giờ = 40 W − 5 W = <strong>35 W = 0,035 kW</strong>. Tổng thời gian bật 30 ngày = 5 giờ × 30 = <strong>150 giờ</strong>. Điện năng tiết kiệm = 0,035 kW × 150 giờ = <strong>5,25 kWh</strong> (5,25 số điện) chỉ riêng 1 bóng đèn!',
          '<strong>Bước 3 — Tính số tiền điện tiết kiệm (với 2.500 đ/kWh):</strong> Tiền tiết kiệm trong 30 ngày = 5,25 × 2.500 = <strong>13.125 đồng/tháng</strong> (nếu cả nhà thay 10 bóng tương tự sẽ tiết kiệm hơn <strong>131.000 đồng/tháng</strong> và hơn 1,5 triệu đồng/năm).',
          '<strong>Bước 4 — Xử lí an toàn khi chập điện hoặc tay ướt:</strong> Khi thấy ổ cắm bốc khói, bắn tia lửa: <strong>lập tức hô báo người lớn và ngắt cầu dao (aptomat) tổng</strong>, tuyệt đối không dùng tay trần rút phích và không tạt nước vào lửa điện. Khi tay ướt: <strong>lau thật khô tay và đi dép cách điện</strong> trước khi chạm công tắc hay phích cắm.'
        ],
        tts: 'Câu tự luận sáu: Ở độ sáng bốn trăm lumen, thay bóng sợi đốt bốn mươi oát bằng bóng đèn LED năm oát giảm được ba mươi lăm oát, tiết kiệm gấp tám lần. Bật năm giờ mỗi ngày trong ba mươi ngày tiết kiệm được năm phẩy hai lăm ki-lô-oát giờ, tương đương mười ba nghìn một trăm hai mươi lăm đồng một bóng mỗi tháng. Khi ổ cắm chập điện phải lập tức báo người lớn ngắt cầu dao tổng, không tạt nước; còn khi tay ướt phải lau thật khô tay trước khi chạm công tắc.'
      }
    ],

    /* =========================================================================
     * 5. PHÒNG THI THỬ 20 CÂU (THANG 10 ĐIỂM · 0,5Đ/CÂU · 5 CÂU / CHƯƠNG)
     *    - Câu 1–12: Trắc nghiệm 4 lựa chọn (3 câu/Chương)
     *    - Câu 13–16: Đúng / Sai nhận định bẫy từ tuyệt đối (1 câu/Chương)
     *    - Câu 17–20: Điền khuyết chạm-điền có 2 từ nhiễu (1 câu/Chương)
     * ========================================================================= */
    mockExam: [
      /* --- PHẦN A: 12 CÂU TRẮC NGHIỆM 4 LỰA CHỌN (Câu 1–12) --- */
      {
        id: 'ex01',
        type: 'mcq',
        ch: 'ch01',
        tag: 'Trắc nghiệm · Chương I',
        q: 'Bộ phận nào của ngôi nhà nằm sâu dưới mặt đất, có nhiệm vụ chống đỡ toàn bộ tải trọng các bộ phận phía trên?',
        opts: ['Sàn nhà', 'Móng nhà', 'Khung nhà', 'Mái nhà'],
        ans: 1,
        exp: 'Móng nhà nằm sâu dưới mặt đất, làm nền chịu lực nâng đỡ toàn bộ ngôi nhà.'
      },
      {
        id: 'ex02',
        type: 'mcq',
        ch: 'ch01',
        tag: 'Trắc nghiệm · Chương I',
        q: 'Trong 5 công việc xây nhà: (a) Trộn vữa, (b) Lắp thiết bị điện, (c) Xây tường, (d) Sơn tường, (e) Vẽ bản thiết kế, thứ tự thực hiện đúng là:',
        opts: [
          '(e) → (a) → (c) → (d) → (b)',
          '(a) → (c) → (e) → (d) → (b)',
          '(e) → (d) → (a) → (c) → (b)',
          '(e) → (c) → (b) → (a) → (d)'
        ],
        ans: 0,
        exp: 'Đúng 3 bước SGK: Thiết kế (e) → Thi công thô (a, c) → Hoàn thiện (d, b).'
      },
      {
        id: 'ex03',
        type: 'mcq',
        ch: 'ch01',
        tag: 'Trắc nghiệm · Chương I',
        q: 'Hệ thống nào trong ngôi nhà thông minh giúp phát hiện người lạ đột nhập, cảnh báo rò khí gas và gửi tin nhắn về điện thoại chủ nhà?',
        opts: [
          'Hệ thống giải trí',
          'Hệ thống chiếu sáng',
          'Hệ thống an ninh, an toàn',
          'Hệ thống kiểm soát nhiệt độ'
        ],
        ans: 2,
        exp: 'Camera, khoá cửa thông minh, cảm biến khói/gas thuộc Hệ thống an ninh, an toàn (Hình 3.1).'
      },
      {
        id: 'ex04',
        type: 'mcq',
        ch: 'ch02',
        tag: 'Trắc nghiệm · Chương II',
        q: 'Bữa cơm nào sau đây đảm bảo tiêu chí bữa ăn hợp lí, cân đối đủ các nhóm chất dinh dưỡng nhất?',
        opts: [
          'Cơm trắng, rau muống xào, mướp xào giá, canh su hào',
          'Cơm trắng, trứng rán, tôm rang, canh cá chua',
          'Cơm trắng, thịt kho, canh cua rau mồng tơi mướp, rau muống xào',
          'Khoai tây chiên, gà rán và nước ngọt có gas'
        ],
        ans: 2,
        exp: 'Bữa 3 đủ cả tinh bột (cơm), đạm–béo–calcium (thịt kho, cua), chất xơ–vitamin (mồng tơi, mướp, rau muống).'
      },
      {
        id: 'ex05',
        type: 'mcq',
        ch: 'ch02',
        tag: 'Trắc nghiệm · Chương II',
        q: 'Món nộm rau muống tôm thịt và salad hoa quả được chế biến theo phương pháp nào?',
        opts: [
          'Phương pháp luộc (có sử dụng nhiệt)',
          'Phương pháp trộn hỗn hợp (không sử dụng nhiệt)',
          'Phương pháp muối chua (lên men vi sinh)',
          'Phương pháp kho (có sử dụng nhiệt)'
        ],
        ans: 1,
        exp: 'Salad hoa quả và nộm rau muống tôm thịt thuộc phương pháp trộn hỗn hợp không dùng nhiệt.'
      },
      {
        id: 'ex06',
        type: 'mcq',
        ch: 'ch02',
        tag: 'Trắc nghiệm · Chương II',
        q: 'Theo Bảng 6.1 SGK, tổng nhu cầu năng lượng 1 ngày của gia đình 4 người là 8.400 kcal. Nhu cầu năng lượng cần thiết cho 1 bữa trưa khoảng bao nhiêu?',
        opts: ['8.400 kcal', '4.200 kcal', '2.800 kcal', '1.400 kcal'],
        ans: 2,
        exp: 'Nhu cầu năng lượng 1 bữa chính bằng 1/3 nhu cầu cả ngày: 8.400 : 3 = 2.800 kcal.'
      },
      {
        id: 'ex07',
        type: 'mcq',
        ch: 'ch03',
        tag: 'Trắc nghiệm · Chương III',
        q: 'Nhãn áo ghi "65% Cotton – 35% Polyester". Chiếc áo này được may từ nhóm vải nào?',
        opts: ['Vải sợi thiên nhiên', 'Vải sợi nhân tạo', 'Vải sợi tổng hợp', 'Vải sợi pha'],
        ans: 3,
        exp: 'Kết hợp từ 2 loại sợi trở lên (bông tự nhiên + polyester tổng hợp) gọi là vải sợi pha.'
      },
      {
        id: 'ex08',
        type: 'mcq',
        ch: 'ch03',
        tag: 'Trắc nghiệm · Chương III',
        q: 'Khải mặc áo sơ mi trắng in hoạ tiết hoa lá xanh dương và vàng. Cách chọn quần nào sau đây đúng nguyên tắc phối trang phục?',
        opts: [
          'Quần vải trơn màu xanh dương hoặc màu đen',
          'Quần kẻ ca rô đỏ trắng bản to',
          'Quần kẻ sọc dọc nhiều màu sặc sỡ',
          'Quần in hoạ tiết hình học màu tím'
        ],
        ans: 0,
        exp: 'Vải hoa hợp với vải trơn có màu trùng 1 màu chính trên vải hoa (xanh dương) hoặc màu đen trung tính.'
      },
      {
        id: 'ex09',
        type: 'mcq',
        ch: 'ch03',
        tag: 'Trắc nghiệm · Chương III',
        q: 'Trang phục áo dài cách tân có hoạ tiết hoa sen, trống đồng thể hiện rõ nhất phong cách thời trang nào?',
        opts: ['Phong cách cổ điển', 'Phong cách thể thao', 'Phong cách dân gian', 'Phong cách lãng mạn'],
        ans: 2,
        exp: 'Phong cách dân gian nổi bật với kiểu dáng, hoa văn mang đậm bản sắc truyền thống dân tộc.'
      },
      {
        id: 'ex10',
        type: 'mcq',
        ch: 'ch04',
        tag: 'Trắc nghiệm · Chương IV',
        q: 'Theo Bảng 12.1 SGK, gia đình có 4–6 người ăn nên chọn nồi cơm điện có dung tích khoảng bao nhiêu?',
        opts: ['0,5 – 0,8 L', '1,0 L', '1,8 – 2,0 L', '5,0 – 10 L'],
        ans: 2,
        exp: 'Bảng 12.1 SGK tr. 66: Nồi dung tích 1,8–2,0 L nấu 8–12 cốc gạo, phù hợp gia đình 4–6 người.'
      },
      {
        id: 'ex11',
        type: 'mcq',
        ch: 'ch04',
        tag: 'Trắc nghiệm · Chương IV',
        q: 'Ở cùng mức độ sáng 700 Lumen (lm), loại bóng đèn nào tiêu thụ điện năng ít nhất?',
        opts: [
          'Bóng đèn sợi đốt 60 W',
          'Bóng đèn compact 12 W',
          'Bóng đèn LED 7 W',
          'Cả ba loại tốn điện như nhau vì cùng 700 lm'
        ],
        ans: 2,
        exp: 'Bảng độ sáng tr. 62: Ở 700 lm, bóng LED chỉ tiêu thụ 7 W (so với Compact 12 W và Sợi đốt 60 W).'
      },
      {
        id: 'ex12',
        type: 'mcq',
        ch: 'ch04',
        tag: 'Trắc nghiệm · Chương IV',
        q: 'Nếu mang một chiếc nồi cơm điện nội địa ghi "110 V – 600 W" cắm trực tiếp vào ổ điện 220 V ở Việt Nam thì điều gì xảy ra?',
        opts: [
          'Nồi chạy êm hơn và tiết kiệm nửa tiền điện',
          'Nồi bị quá điện áp, cháy hỏng ngay và rất nguy hiểm',
          'Nồi tự động chuyển sang chế độ giữ ấm 220 V',
          'Nồi không sáng đèn nhưng cơm vẫn chín bình thường'
        ],
        ans: 1,
        exp: 'Điện áp nguồn 220 V cao gấp đôi điện áp định mức 110 V sẽ làm cháy hỏng đồ dùng điện và gây mất an toàn.'
      },

      /* --- PHẦN B: 4 CÂU ĐÚNG / SAI NHẬN ĐỊNH (Bẫy từ tuyệt đối · Câu 13–16) --- */
      {
        id: 'ex13',
        type: 'tf',
        ch: 'ch01',
        tag: 'Đúng / Sai · Chương I',
        q: 'Nhận định: "Mọi ngôi nhà thông minh luôn luôn tự động tiết kiệm điện hơn nhà thường dù lắp đặt và bật tràn lan tất cả các thiết bị giải trí cả ngày."',
        opts: ['Đúng', 'Sai'],
        ans: 1,
        exp: 'SAI — Bẫy từ tuyệt đối "luôn luôn"! Nhà thông minh chỉ tiết kiệm điện khi chọn thiết bị hiệu suất cao, cài đặt cảm biến hợp lí và người dùng có ý thức tiết kiệm.'
      },
      {
        id: 'ex14',
        type: 'tf',
        ch: 'ch02',
        tag: 'Đúng / Sai · Chương II',
        q: 'Nhận định: "Ngăn mát tủ lạnh ở mức 1–7°C có thể giữ thực phẩm tươi ngon trong 3–7 ngày, nhưng không thể tiêu diệt hết hoàn toàn mọi vi khuẩn gây hại."',
        opts: ['Đúng', 'Sai'],
        ans: 0,
        exp: 'ĐÚNG — Làm lạnh ở 1–7°C chỉ ức chế, làm chậm sự phát triển của vi khuẩn chứ không diệt hết vi khuẩn; vì vậy vẫn cần rửa sạch, tách sống–chín và nấu chín kĩ.'
      },
      {
        id: 'ex15',
        type: 'tf',
        ch: 'ch03',
        tag: 'Đúng / Sai · Chương III',
        q: 'Nhận định: "Tất cả các loại vải sợi hoá học đều có nhược điểm hút ẩm thấp và mặc bí nóng vào mùa hè."',
        opts: ['Đúng', 'Sai'],
        ans: 1,
        exp: 'SAI — Bẫy gộp chung! Vải sợi hoá học gồm 2 loại: vải sợi nhân tạo (từ gỗ, tre, nứa) có độ hút ẩm cao, mặc rất thoáng mát; chỉ vải sợi tổng hợp (từ than đá, dầu mỏ) mới hút ẩm thấp và bí nóng.'
      },
      {
        id: 'ex16',
        type: 'tf',
        ch: 'ch04',
        tag: 'Đúng / Sai · Chương IV',
        q: 'Nhận định: "Có thể tắt bếp hồng ngoại trước khi món ăn chín hẳn vài phút để tận dụng nhiệt dư trên mặt bếp, nhưng tuyệt đối không được chạm tay lên mặt bếp khi vừa tắt."',
        opts: ['Đúng', 'Sai'],
        ans: 0,
        exp: 'ĐÚNG — Mặt kính bếp hồng ngoại tích nhiệt rất cao sau khi tắt, giúp tiết kiệm điện bằng nhiệt dư nhưng rất dễ gây bỏng nếu chạm tay vào.'
      },

      /* --- PHẦN C: 4 CÂU ĐIỀN KHUYẾT CHẠM-ĐIỀN (CÓ 2 TỪ NHIỄU · Câu 17–20) --- */
      {
        id: 'ex17',
        type: 'fill',
        ch: 'ch01',
        tag: 'Điền khuyết · Chương I',
        q: 'Chạm chọn 2 từ đúng (trong 4 thẻ có 2 từ nhiễu) để hoàn thành quy tắc Chương I:',
        parts: [
          'Khi xây dựng nhà ở, hỗn hợp gồm cát, xi măng và nước tạo thành ',
          ', còn khi bổ sung thêm ',
          ' sẽ tạo thành bê tông dùng đổ móng, cột, sàn chịu lực.'
        ],
        blanks: ['vữa xây dựng', 'đá nhỏ'],
        bank: ['vữa xây dựng', 'đá nhỏ', 'thạch cao', 'sơn lót'],
        exp: 'Vữa = Cát + Xi măng + Nước; Bê tông = Đá nhỏ + Cát + Xi măng + Nước.'
      },
      {
        id: 'ex18',
        type: 'fill',
        ch: 'ch02',
        tag: 'Điền khuyết · Chương II',
        q: 'Chạm chọn 2 từ đúng (trong 4 thẻ có 2 từ nhiễu) để hoàn thành quy tắc Chương II:',
        parts: [
          'Để xương và răng phát triển chắc khoẻ, cơ thể cần kết hợp chất khoáng Calcium với ',
          '; còn để phòng bệnh bướu cổ và cấu tạo hormone tuyến giáp, cơ thể cần chất khoáng ',
          '.'
        ],
        blanks: ['Vitamin D', 'Iodine'],
        bank: ['Vitamin D', 'Iodine', 'Vitamin C', 'Sắt'],
        exp: 'Bảng 4.1 & 4.2 SGK: Vitamin D kết hợp Calcium phát triển xương; Iodine cấu tạo hormone tuyến giáp phòng bướu cổ.'
      },
      {
        id: 'ex19',
        type: 'fill',
        ch: 'ch03',
        tag: 'Điền khuyết · Chương III',
        q: 'Chạm chọn 2 từ đúng (trong 4 thẻ có 2 từ nhiễu) để hoàn thành quy tắc Chương III:',
        parts: [
          'Trên nhãn quần áo (Bảng 8.2), kí hiệu vòng tròn ghi chữ P có nghĩa là ',
          ', còn kí hiệu bàn là có 3 dấu chấm quy định không là ở nhiệt độ quá ',
          '.'
        ],
        blanks: ['nên giặt khô', '200°C'],
        bank: ['nên giặt khô', '200°C', 'phơi mắc áo', '110°C'],
        exp: 'Vòng tròn chữ P = Nên giặt khô; Bàn là 1/2/3 chấm tương ứng 110°C / 150°C / 200°C.'
      },
      {
        id: 'ex20',
        type: 'fill',
        ch: 'ch04',
        tag: 'Điền khuyết · Chương IV',
        q: 'Chạm chọn 2 từ đúng (trong 4 thẻ có 2 từ nhiễu) để hoàn thành quy tắc Chương IV:',
        parts: [
          'Trên bóng đèn điện, độ sáng phát ra được đo bằng đơn vị ',
          '; còn khi mua thiết bị tiết kiệm điện, ta ưu tiên Nhãn năng lượng so sánh có càng nhiều ',
          ' càng tốt.'
        ],
        blanks: ['Lumen (lm)', 'sao (tối đa 5 sao)'],
        bank: ['Lumen (lm)', 'sao (tối đa 5 sao)', 'Vôn (V)', 'cốc gạo'],
        exp: 'Độ sáng đo bằng Lumen (lm); Nhãn năng lượng VNEEP mang khẩu hiệu "Nhiều sao hơn – Tiết kiệm hơn" (1–5 sao).'
      }
    ],

    /* =========================================================================
     * 6. CHECKLIST 5 PHÚT TRƯỚC GIỜ KIỂM TRA
     * ========================================================================= */
    checklist: [
      {
        id: 'chk01',
        text: 'Thuộc chắc 3 bước xây nhà (Thiết kế → Thi công thô → Hoàn thiện), công thức Vữa/Bê tông và chu trình Nhận lệnh → Xử lí → Chấp hành.'
      },
      {
        id: 'chk02',
        text: 'Nhớ nhiệt độ tủ lạnh (Ngăn mát 1–7°C · Ngăn đông <0°C), 5 nhóm chất, Vitamin A–E, Sắt/Calcium/Iodine và công thức 1 bữa = 1/3 kcal cả ngày.'
      },
      {
        id: 'chk03',
        text: 'Phân biệt rạch ròi Vải sợi nhân tạo (thoáng, từ gỗ/tre) vs Vải sợi tổng hợp (bí, từ dầu mỏ), thuộc hiệu ứng sọc dọc/ngang và kí hiệu P, 1/2/3 chấm bàn là.'
      },
      {
        id: 'chk04',
        text: 'Phân biệt điện áp 220 V, công suất W, độ sáng Lumen (lm); nhớ mốc 400 lm (Sợi đốt 40 W · Compact 9 W · LED 5 W) và Bảng 12.1 dung tích nồi cơm.'
      },
      {
        id: 'chk05',
        text: 'Soi kĩ bẫy từ tuyệt đối ("luôn luôn", "tất cả", "mọi") trong câu Đúng/Sai và trình bày Tự luận đủ từng bước, có kết luận kèm giải thích thực tế.'
      }
    ]
  };
})();
