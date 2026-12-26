/**
 * assets/atlas-data.js — Cấu Hình Cây Tri Thức 3 Nhánh Sống & Quick Lesson Picker v4.3 (Công nghệ 6 · KNTT)
 * Chuẩn Global Skill sgk-to-web v4.3 + Atlas v4.3 Data-Driven:
 * - Nhánh B (section: 'core'): Đấu trường Tổng ôn 10đ (+ slot ghim đợt thi on-tap-<dot>.html)
 * - Nhánh A (section: 'subjects'): 4 Chương Công nghệ 6 × 4 chặng bất biến (#ly-thuyet | #lab | #tu-luan | #quiz)
 * - Nhánh C (comment mẫu sẵn sàng mở khi có chuyen-de-<slug>.html)
 * - lessonsIndex: 100% 14 bài SGK trỏ thẳng ?bai=N#ly-thuyet, đồng bộ dấu ✓ từ cả hk1Tasks['lesson-ch0X-idx'] lẫn visited[trackKey]
 */
window.SUBJECT_ATLAS_CONFIG = {
  subjectTitle: 'Công nghệ 6',
  subjectShort: 'Công nghệ 6',
  subjectClass: 'Lớp 6A03',
  currentSlug: 'cong-nghe-6',
  storagePrefix: 'cong_nghe_6',
  homeLabel: '🏠 Bản đồ tổng Công nghệ 6',
  sectionLabel: 'Cây Tri Thức Công nghệ 6',
  searchPlaceholder: 'Tìm chương, bài học...',
  searchModalPlaceholder: 'Gõ tên chương, số bài hoặc từ khóa không dấu (VD: den led, giat la, tu lanh)...',
  searchFootHint: 'Cây Tri Thức & 14 Bài học SGK Công nghệ 6 (KNTT)',
  searchFilters: [
    { key: 'all', label: 'Tất cả' },
    { key: 'core', label: '🏆 Ôn thi' },
    { key: 'interactive', label: '🧪 Lab & Quiz' }
  ],
  branchShortTitles: {
    'tong-on': 'Tổng ôn',
    'ch01-branch': 'Chương I',
    'ch02-branch': 'Chương II',
    'ch03-branch': 'Chương III',
    'ch04-branch': 'Chương IV'
  },
  flattenPagerFiles: [],

  /* Cây Tri Thức 3 Nhánh Sống (Sách 1 Tập — 4 Chương) */
  atlas: [
    /* ===== NHÁNH B: TỔNG ÔN & CÁC ĐỢT ÔN THI (section: 'core') ===== */
    {
      key: 'tong-on',
      section: 'core',
      title: 'Tổng ôn & Luyện thi',
      icon: '🏆',
      accent: 'var(--active-beacon)',
      items: [
        /* Slot ghim đợt thi mới khi có đề cương trường:
        {
          key: 'on-tap-hk1',
          title: 'Đợt thi Học kì I',
          href: 'on-tap-hk1.html',
          progType: 'exam-hk1',
          keywords: 'on tap de cuong hoc ki 1',
          children: [
            { title: '🏅 Chiến lược & Phản xạ 60s', href: 'on-tap-hk1.html#chien-luoc', trackKey: 'hk1-cl' },
            { title: '📝 Luyện đề cương 3 dạng', href: 'on-tap-hk1.html#trac-nghiem', trackKey: 'hk1-tn' },
            { title: '✍️ Tự luận & Flashcard', href: 'on-tap-hk1.html#tu-luan', trackKey: 'hk1-tl' },
            { title: '🎯 Phòng Thi thử 10đ', href: 'on-tap-hk1.html#thi-thu', trackKey: 'hk1-tt' }
          ]
        },
        */
        {
          key: 'dau-truong',
          title: 'Đấu trường Ôn thi 10đ',
          href: 'cong-nghe-tong-quan-on-thi.html',
          progType: 'exam-tong-on',
          keywords: 'tong on on thi phan xa 60s thi thu flashcard tu luan',
          children: [
            { title: '🏅 Chiến lược & Phản xạ 60s', href: 'cong-nghe-tong-quan-on-thi.html#chien-luoc', trackKey: 'ot-chien-luoc' },
            { title: '🃏 Che ô & Flashcard 4 Chương', href: 'cong-nghe-tong-quan-on-thi.html#flashcard', trackKey: 'ot-flashcard' },
            { title: '✍️ Tự luận tình huống barem', href: 'cong-nghe-tong-quan-on-thi.html#tu-luan', trackKey: 'ot-tu-luan' },
            { title: '📝 Phòng Thi Thử 20 câu (10đ)', href: 'cong-nghe-tong-quan-on-thi.html#thi-thu', trackKey: 'ot-thi-thu', progType: 'exam-tong-on' }
          ]
        }
      ]
    },

    /* ===== NHÁNH A: KHUNG SÁCH CỐ ĐỊNH — 4 CHƯƠNG (section: 'subjects') ===== */
    {
      key: 'ch01-branch',
      section: 'subjects',
      title: 'Chương I · Nhà ở',
      icon: '🏠',
      accent: 'var(--cn-ch1)',
      items: [
        {
          key: 'ch01',
          title: 'Chương I · Nhà ở (Bài 1–3)',
          href: 'chuong-01-nha-o.html',
          lessonId: 'ch01',
          keywords: 'chuong 1 nha o xay dung ngoi nha thong minh tiet kiem nang luong',
          children: [
            { title: '① Lý thuyết & Che ô', href: 'chuong-01-nha-o.html#ly-thuyet', trackKey: 'ch01-ly-thuyet' },
            { title: '② Lab Nhà thông minh', href: 'chuong-01-nha-o.html#lab', trackKey: 'ch01-lab' },
            { title: '③ Bẫy & Tự luận tình huống', href: 'chuong-01-nha-o.html#tu-luan', trackKey: 'ch01-tu-luan' },
            { title: '④ Thử thách 5 sao', href: 'chuong-01-nha-o.html#quiz', trackKey: 'ch01-quiz', lessonId: 'ch01' }
          ]
        }
      ]
    },
    {
      key: 'ch02-branch',
      section: 'subjects',
      title: 'Chương II · Thực phẩm',
      icon: '🥗',
      accent: 'var(--cn-ch2)',
      items: [
        {
          key: 'ch02',
          title: 'Chương II · Thực phẩm (Bài 4–6)',
          href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html',
          lessonId: 'ch02',
          keywords: 'chuong 2 bao quan che bien thuc pham dinh duong tu lanh thap dinh duong kcal',
          children: [
            { title: '① Lý thuyết & Che ô', href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html#ly-thuyet', trackKey: 'ch02-ly-thuyet' },
            { title: '② Lab Tủ lạnh & Dinh dưỡng', href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html#lab', trackKey: 'ch02-lab' },
            { title: '③ Bẫy & Tự luận tình huống', href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html#tu-luan', trackKey: 'ch02-tu-luan' },
            { title: '④ Thử thách 5 sao', href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html#quiz', trackKey: 'ch02-quiz', lessonId: 'ch02' }
          ]
        }
      ]
    },
    {
      key: 'ch03-branch',
      section: 'subjects',
      title: 'Chương III · Trang phục',
      icon: '👕',
      accent: 'var(--cn-ch3)',
      items: [
        {
          key: 'ch03',
          title: 'Chương III · Trang phục (Bài 7–9)',
          href: 'chuong-03-trang-phuc-va-thoi-trang.html',
          lessonId: 'ch03',
          keywords: 'chuong 3 trang phuc thoi trang vai soi phoi mau voc dang giat la ky hieu',
          children: [
            { title: '① Lý thuyết & Che ô', href: 'chuong-03-trang-phuc-va-thoi-trang.html#ly-thuyet', trackKey: 'ch03-ly-thuyet' },
            { title: '② Lab Phối đồ & Kí hiệu giặt', href: 'chuong-03-trang-phuc-va-thoi-trang.html#lab', trackKey: 'ch03-lab' },
            { title: '③ Bẫy & Tự luận tình huống', href: 'chuong-03-trang-phuc-va-thoi-trang.html#tu-luan', trackKey: 'ch03-tu-luan' },
            { title: '④ Thử thách 5 sao', href: 'chuong-03-trang-phuc-va-thoi-trang.html#quiz', trackKey: 'ch03-quiz', lessonId: 'ch03' }
          ]
        }
      ]
    },
    {
      key: 'ch04-branch',
      section: 'subjects',
      title: 'Chương IV · Đồ dùng điện',
      icon: '⚡',
      accent: 'var(--cn-ch4)',
      items: [
        {
          key: 'ch04',
          title: 'Chương IV · Đồ dùng điện (Bài 10–14)',
          href: 'chuong-04-do-dung-dien-trong-gia-dinh.html',
          lessonId: 'ch04',
          keywords: 'chuong 4 do dung dien den led noi com dien bep hong ngoai cong suat an toan dien',
          children: [
            { title: '① Lý thuyết & Che ô', href: 'chuong-04-do-dung-dien-trong-gia-dinh.html#ly-thuyet', trackKey: 'ch04-ly-thuyet' },
            { title: '② Lab Công suất & An toàn điện', href: 'chuong-04-do-dung-dien-trong-gia-dinh.html#lab', trackKey: 'ch04-lab' },
            { title: '③ Bẫy & Tự luận tình huống', href: 'chuong-04-do-dung-dien-trong-gia-dinh.html#tu-luan', trackKey: 'ch04-tu-luan' },
            { title: '④ Thử thách 5 sao', href: 'chuong-04-do-dung-dien-trong-gia-dinh.html#quiz', trackKey: 'ch04-quiz', lessonId: 'ch04' }
          ]
        }
      ]
    }

    /* ===== NHÁNH C: CHUYÊN ĐỀ MỞ RỘNG & GIẢI ĐÁP (Mở khi tạo ít nhất 1 trang chuyen-de-<slug>.html) =====
    ,{
      key: 'chuyen-de-mo-rong',
      section: 'subjects',
      title: 'Chuyên đề Mở rộng & Giải đáp',
      icon: '💡',
      accent: 'var(--accent)',
      items: [
        {
          key: 'cd-giat-la',
          title: 'Mẹo thuộc 15 kí hiệu giặt là',
          href: 'chuyen-de-ky-hieu-giat-la.html',
          trackKey: 'cd-giat-la',
          keywords: 'chuyen de ky hieu giat la nhan quan ao'
        }
      ]
    }
    */
  ],

  /* Chỉ mục sâu 100% — 14 Bài học SGK phục vụ Quick Lesson Picker v4.3 & Tìm nhanh Ctrl+K */
  lessonsIndex: [
    {
      id: 'cn6-b01', chId: 'ch01', cat: 'ch01', num: 'Bài 1', trackKey: 'cn6-b01',
      title: 'Bài 1. Khái quát về nhà ở',
      path: '🏠 Chương I · Nhà ở (SGK tr. 8–11)',
      chapter: 'Chương I · Nhà ở',
      pages: 'tr. 8–11',
      href: 'chuong-01-nha-o.html?bai=1#ly-thuyet',
      keywords: 'nha o vai tro cau tao mong san khung tuong mai cua khu vuc chuc nang gian nha kien truc nong thon thanh thi nha mat pho chung cu nha san nha noi'
    },
    {
      id: 'cn6-b02', chId: 'ch01', cat: 'ch01', num: 'Bài 2', trackKey: 'cn6-b02',
      title: 'Bài 2. Xây dựng nhà ở',
      path: '🏠 Chương I · Nhà ở (SGK tr. 12–15)',
      chapter: 'Chương I · Nhà ở',
      pages: 'tr. 12–15',
      href: 'chuong-01-nha-o.html?bai=2#ly-thuyet',
      keywords: 'xay dung nha o vat lieu go gach ngoi da thep cat xi mang vua be tong thiet ke thi cong tho hoan thien noi that ki su xay dung'
    },
    {
      id: 'cn6-b03', chId: 'ch01', cat: 'ch01', num: 'Bài 3', trackKey: 'cn6-b03',
      title: 'Bài 3. Ngôi nhà thông minh',
      path: '🏠 Chương I · Nhà ở (SGK tr. 16–19)',
      chapter: 'Chương I · Nhà ở',
      pages: 'tr. 16–19',
      href: 'chuong-01-nha-o.html?bai=3#ly-thuyet',
      keywords: 'ngoi nha thong minh smart home tu dong nhan lenh xu li chap hanh tien ich an ninh an toan tiet kiem nang luong mat troi gio camera cam bien tesla'
    },
    {
      id: 'cn6-b04', chId: 'ch02', cat: 'ch02', num: 'Bài 4', trackKey: 'cn6-b04',
      title: 'Bài 4. Thực phẩm và dinh dưỡng',
      path: '🥗 Chương II · Bảo quản & chế biến thực phẩm (SGK tr. 22–25)',
      chapter: 'Chương II · Thực phẩm',
      pages: 'tr. 22–25',
      href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html?bai=4#ly-thuyet',
      keywords: 'thuc pham dinh duong tinh bot duong xo carbohydrate dam protein beo lipid vitamin a b c d e chat khoang sat calcium iodine ngu coc bua an hop li uong nuoc'
    },
    {
      id: 'cn6-b05', chId: 'ch02', cat: 'ch02', num: 'Bài 5', trackKey: 'cn6-b05',
      title: 'Bài 5. Phương pháp bảo quản và chế biến thực phẩm',
      path: '🥗 Chương II · Bảo quản & chế biến thực phẩm (SGK tr. 26–32)',
      chapter: 'Chương II · Thực phẩm',
      pages: 'tr. 26–32',
      href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html?bai=5#ly-thuyet',
      keywords: 'bao quan che bien thuc pham an toan ve sinh lam lanh dong lanh tu lanh lam kho uop muoi luoc kho nuong ran chien tron hon hop muoi chua salad hoa qua nom rau muong dau bep'
    },
    {
      id: 'cn6-b06', chId: 'ch02', cat: 'ch02', num: 'Bài 6', trackKey: 'cn6-b06',
      title: 'Bài 6. Dự án: Bữa ăn kết nối yêu thương',
      path: '🥗 Chương II · Bảo quản & chế biến thực phẩm (SGK tr. 33–37)',
      chapter: 'Chương II · Thực phẩm',
      pages: 'tr. 33–37',
      href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html?bai=6#ly-thuyet',
      keywords: 'du an bua an ket noi yeu thuong thuc don kilocalo kcal nhu cau dinh duong thap dinh duong can doi 7 tang chi phi tai chinh'
    },
    {
      id: 'cn6-b07', chId: 'ch03', cat: 'ch03', num: 'Bài 7', trackKey: 'cn6-b07',
      title: 'Bài 7. Trang phục trong đời sống',
      path: '👕 Chương III · Trang phục & thời trang (SGK tr. 40–43)',
      chapter: 'Chương III · Trang phục',
      pages: 'tr. 40–43',
      href: 'chuong-03-trang-phuc-va-thoi-trang.html?bai=7#ly-thuyet',
      keywords: 'trang phuc vai tro phan loai dac diem chat lieu kieu dang mau sac hoa tiet vai soi thien nhien bong cotton to tam len hoa hoc nhan tao tong hop polyester soi pha nhan quan ao det lua'
    },
    {
      id: 'cn6-b08', chId: 'ch03', cat: 'ch03', num: 'Bài 8', trackKey: 'cn6-b08',
      title: 'Bài 8. Sử dụng và bảo quản trang phục',
      path: '👕 Chương III · Trang phục & thời trang (SGK tr. 44–50)',
      chapter: 'Chương III · Trang phục',
      pages: 'tr. 44–50',
      href: 'chuong-03-trang-phuc-va-thoi-trang.html?bai=8#ly-thuyet',
      keywords: 'lua chon su dung bao quan trang phuc voc dang ke doc ke ngang phoi mau vong mau sac do giat uot giat kho phoi say la ui ban la ki hieu giat la gap ao so mi'
    },
    {
      id: 'cn6-b09', chId: 'ch03', cat: 'ch03', num: 'Bài 9', trackKey: 'cn6-b09',
      title: 'Bài 9. Thời trang',
      path: '👕 Chương III · Trang phục & thời trang (SGK tr. 51–52)',
      chapter: 'Chương III · Trang phục',
      pages: 'tr. 51–52',
      href: 'chuong-03-trang-phuc-va-thoi-trang.html?bai=9#ly-thuyet',
      keywords: 'thoi trang mot thoi trang phong cach co dien the thao dan gian lang man nha thiet ke thoi trang'
    },
    {
      id: 'cn6-b10', chId: 'ch04', cat: 'ch04', num: 'Bài 10', trackKey: 'cn6-b10',
      title: 'Bài 10. Khái quát về đồ dùng điện trong gia đình',
      path: '⚡ Chương IV · Đồ dùng điện trong gia đình (SGK tr. 55–59)',
      chapter: 'Chương IV · Đồ dùng điện',
      pages: 'tr. 55–59',
      href: 'chuong-04-do-dung-dien-trong-gia-dinh.html?bai=10#ly-thuyet',
      keywords: 'do dung dien thong so ki thuat dien ap dinh muc 220v cong suat w dung tich nhan nang luong 5 sao vneep an toan dien tay uot but thu dien qua tai o cam nghe dien dan dung'
    },
    {
      id: 'cn6-b11', chId: 'ch04', cat: 'ch04', num: 'Bài 11', trackKey: 'cn6-b11',
      title: 'Bài 11. Đèn điện',
      path: '⚡ Chương IV · Đồ dùng điện trong gia đình (SGK tr. 60–63)',
      chapter: 'Chương IV · Đồ dùng điện',
      pages: 'tr. 60–63',
      href: 'chuong-04-do-dung-dien-trong-gia-dinh.html?bai=11#ly-thuyet',
      keywords: 'den dien bong den soi dot huynh quang compact led lumen lm edison duoi xoay duoi nganh tiet kiem dien gio trai dat'
    },
    {
      id: 'cn6-b12', chId: 'ch04', cat: 'ch04', num: 'Bài 12', trackKey: 'cn6-b12',
      title: 'Bài 12. Nồi cơm điện',
      path: '⚡ Chương IV · Đồ dùng điện trong gia đình (SGK tr. 64–67)',
      chapter: 'Chương IV · Đồ dùng điện',
      pages: 'tr. 64–67',
      href: 'chuong-04-do-dung-dien-trong-gia-dinh.html?bai=12#ly-thuyet',
      keywords: 'noi com dien nap noi van thoat hoi than noi noi nau chong dinh mam nhiet bo phan dieu khien so do khoi che do nau cook giu am warm dung tich lit coc gao'
    },
    {
      id: 'cn6-b13', chId: 'ch04', cat: 'ch04', num: 'Bài 13', trackKey: 'cn6-b13',
      title: 'Bài 13. Bếp hồng ngoại',
      path: '⚡ Chương IV · Đồ dùng điện trong gia đình (SGK tr. 68–71)',
      chapter: 'Chương IV · Đồ dùng điện',
      pages: 'tr. 68–71',
      href: 'chuong-04-do-dung-dien-trong-gia-dinh.html?bai=13#ly-thuyet',
      keywords: 'bep hong ngoai mat bep kinh chiu nhiet bang dieu khien than bep mam nhiet hong ngoai bep tu mam tu nhiet du ki su dien'
    },
    {
      id: 'cn6-b14', chId: 'ch04', cat: 'ch04', num: 'Bài 14', trackKey: 'cn6-b14',
      title: 'Bài 14. Dự án: An toàn và tiết kiệm điện năng trong gia đình',
      path: '⚡ Chương IV · Đồ dùng điện trong gia đình (SGK tr. 72–73)',
      chapter: 'Chương IV · Đồ dùng điện',
      pages: 'tr. 72–73',
      href: 'chuong-04-do-dung-dien-trong-gia-dinh.html?bai=14#ly-thuyet',
      keywords: 'du an an toan tiet kiem dien nang nang luong tai tao dien gio dien mat troi luat su dung nang luong tiet kiem hieu qua 50 2010 qh12'
    }
  ],

  /* Cầu nối liên chương (đúng định dạng { label, href } của atlas-nav.js) */
  crossLinks: {
    'chuong-01-nha-o.html': {
      label: '🔗 Sang Chương II: Gian bếp, Bảo quản & Chế biến thực phẩm',
      href: 'chuong-02-bao-quan-va-che-bien-thuc-pham.html'
    },
    'chuong-02-bao-quan-va-che-bien-thuc-pham.html': {
      label: '🔗 Sang Chương III: Trang phục & Thời trang',
      href: 'chuong-03-trang-phuc-va-thoi-trang.html'
    },
    'chuong-03-trang-phuc-va-thoi-trang.html': {
      label: '🔗 Sang Chương IV: Đồ dùng điện trong gia đình',
      href: 'chuong-04-do-dung-dien-trong-gia-dinh.html'
    },
    'chuong-04-do-dung-dien-trong-gia-dinh.html': {
      label: '🔗 Chinh phục Đấu trường Tổng ôn 10 điểm',
      href: 'cong-nghe-tong-quan-on-thi.html'
    },
    'cong-nghe-tong-quan-on-thi.html': {
      label: '🏠 Về Bản đồ tổng Công nghệ 6',
      href: 'index.html'
    }
  },

  autoCollapsePages: [],
  legacyHashMap: {}
};
