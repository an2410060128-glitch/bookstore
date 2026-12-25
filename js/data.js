const BOOKS_DATA = [
  {
    id: 1,
    title: "Nhà Giả Kim",
    author: "Paulo Coelho",
    price: 79000,
    priceFormatted: "79.000đ",
    category: "Văn học",
    language: "Tiếng Việt",
    inStock: true,
    stockCount: 24,
    coverVariant: "alchemist-illustrated",
    coverTheme: { bg: "#1E3A8A", accent: "#F59E0B", sub: "#DBEAFE" },
    description:
      "Cuốn tiểu thuyết kinh điển kể về hành trình theo đuổi vận mệnh và giấc mơ của chàng chăn cừu Santiago từ Tây Ban Nha đến những kim tự tháp Ai Cập huyền bí.",
    fullDescription: [
      "Santiago, một chàng chăn cừu ở Tây Ban Nha, nhiều lần mơ thấy kho báu bên những kim tự tháp Ai Cập. Cậu rời quê nhà để đi tìm kho báu, băng qua sa mạc và gặp những người giúp cậu nhìn lại điều mình thật sự mong muốn.",
      "Qua hành trình của Santiago, Paulo Coelho kể một câu chuyện giản dị về lòng can đảm để theo đuổi ước mơ, lắng nghe chính mình và nhận ra những điều quý giá ngay trên đường đi."
    ],
    rating: 4.8,
    reviewCount: 24,
    ratingBreakdown: { 5: 20, 4: 3, 3: 1, 2: 0, 1: 0 },
    reviews: [
      {
        author: "Minh Anh",
        date: "12/12/2026",
        rating: 5,
        comment:
          "Một cuốn sách ngắn nhưng đáng đọc chậm. Mình thích nhất những đoạn Santiago học cách lắng nghe bản thân giữa sa mạc."
      },
      {
        author: "Hoàng Nam",
        date: "05/12/2026",
        rating: 4,
        comment:
          "Lối kể giản dị, dễ đọc. Mình thích hành trình của Santiago hơn những đoạn bàn về số phận."
      }
    ]
  },
  {
    id: 2,
    title: "Đắc Nhân Tâm",
    author: "Dale Carnegie",
    price: 86000,
    priceFormatted: "86.000đ",
    category: "Kỹ năng",
    language: "Tiếng Việt",
    inStock: true,
    stockCount: 37,
    coverTheme: { bg: "#7C2D12", accent: "#FBBF24", sub: "#FFEDD5" },
    description:
      "Nghệ thuật thu phục lòng người và giao tiếp ứng xử sâu sắc, giúp bạn xây dựng mối quan hệ bền vững và tạo ảnh hưởng tích cực trong cuộc sống.",
    fullDescription: [
      "Đắc Nhân Tâm là cuốn sách kinh điển về nghệ thuật giao tiếp và ứng xử, mang đến những nguyên tắc thiết thực để thấu hiểu người khác và xây dựng sự tin tưởng bền lâu.",
      "Mỗi chương đều đi kèm ví dụ đời thường dễ áp dụng trong công việc, học tập và cuộc sống hàng ngày."
    ],
    rating: 4.7,
    reviewCount: 18,
    ratingBreakdown: { 5: 13, 4: 4, 3: 1, 2: 0, 1: 0 },
    reviews: [
      {
        author: "Thu Hà",
        date: "10/12/2026",
        rating: 5,
        comment:
          "Sách có nhiều bài học giao tiếp rất dễ áp dụng khi làm việc nhóm."
      }
    ]
  },
  {
    id: 3,
    title: "Cha Giàu Cha Nghèo",
    author: "Robert Kiyosaki",
    price: 115000,
    priceFormatted: "115.000đ",
    category: "Kinh tế",
    language: "Tiếng Việt",
    inStock: true,
    stockCount: 12,
    coverTheme: { bg: "#3B0764", accent: "#EAB308", sub: "#F3E8FF" },
    description:
      "Những bài học thực tế về tư duy tài chính, phân biệt tài sản và tiêu sản, giúp thay đổi góc nhìn về tiền bạc và con đường hướng tới tự do tài chính.",
    fullDescription: [
      "Thông qua câu chuyện so sánh góc nhìn của hai người cha, Robert Kiyosaki giúp người đọc hiểu rõ cách đồng tiền vận hành và tầm quan trọng của giáo dục tài chính cá nhân.",
      "Cuốn sách khơi gợi tư duy chủ động học hỏi, tích lũy tài sản và đưa ra quyết định tài chính sáng suốt hơn."
    ],
    rating: 4.6,
    reviewCount: 15,
    ratingBreakdown: { 5: 10, 4: 4, 3: 1, 2: 0, 1: 0 },
    reviews: [
      {
        author: "Quốc Bảo",
        date: "08/12/2026",
        rating: 5,
        comment:
          "Đọc xong mình thay đổi hẳn cách nhìn về tài sản và tiêu sản."
      }
    ]
  },
  {
    id: 4,
    title: "Tuổi Trẻ Đáng Giá Bao Nhiêu",
    author: "Rosie Nguyễn",
    price: 90000,
    priceFormatted: "90.000đ",
    category: "Kỹ năng",
    language: "Tiếng Việt",
    inStock: true,
    stockCount: 18,
    coverTheme: { bg: "#0F766E", accent: "#FDE047", sub: "#CCFBF1" },
    description:
      "Cẩm nang truyền cảm hứng cho người trẻ về việc học hỏi, trải nghiệm, đi nhiều hơn và mạnh dạn khám phá phiên bản tốt nhất của chính mình.",
    fullDescription: [
      "Cuốn sách chia sẻ chân thành những trải nghiệm học tập, làm việc và xê dịch của tác giả, dành cho những ai đang tìm hướng đi trong những năm tháng tuổi trẻ.",
      "Với giọng văn gần gũi, sách khuyến khích bạn đọc rèn luyện kỷ luật, mở rộng thế giới quan và trân trọng từng cơ hội."
    ],
    rating: 4.5,
    reviewCount: 12,
    ratingBreakdown: { 5: 7, 4: 4, 3: 1, 2: 0, 1: 0 },
    reviews: [
      {
        author: "Lan Chi",
        date: "02/12/2026",
        rating: 4,
        comment:
          "Rất hợp cho sinh viên đọc để có thêm động lực tự học và trải nghiệm."
      }
    ]
  },
  {
    id: 5,
    title: "Cây Cam Ngọt Của Tôi",
    author: "José Mauro",
    price: 108000,
    priceFormatted: "108.000đ",
    category: "Văn học",
    language: "Tiếng Việt",
    inStock: true,
    stockCount: 20,
    coverTheme: { bg: "#C2410C", accent: "#FEF08A", sub: "#FFEDD5" },
    description:
      "Câu chuyện cảm động và giàu chất thơ về cậu bé Zezé thông minh, nhạy cảm cùng tình bạn diệu kỳ với cây cam ngọt trong khu vườn nhỏ.",
    fullDescription: [
      "Dưới góc nhìn hồn nhiên của cậu bé năm tuổi Zezé, cuốn sách khắc họa thế giới tuổi thơ vừa tươi đẹp vừa nhiều nỗi niềm sâu lắng.",
      "Những trang viết giản dị nhưng giàu cảm xúc khiến người đọc nhớ mãi về lòng nhân hậu và sự thấu hiểu."
    ],
    rating: 4.9,
    reviewCount: 21,
    ratingBreakdown: { 5: 19, 4: 2, 3: 0, 2: 0, 1: 0 },
    reviews: [
      {
        author: "Ngọc Trâm",
        date: "14/12/2026",
        rating: 5,
        comment:
          "Một câu chuyện rất dịu dàng và cảm động, đọc xong vẫn thấy bồi hồi."
      }
    ]
  },
  {
    id: 6,
    title: "Tâm Lý Học Về Tiền",
    author: "Morgan Housel",
    price: 149000,
    priceFormatted: "149.000đ",
    category: "Kinh tế",
    language: "Tiếng Việt",
    inStock: true,
    stockCount: 16,
    coverTheme: { bg: "#14532D", accent: "#86EFAC", sub: "#DCFCE7" },
    description:
      "19 câu chuyện ngắn sắc sảo khám phá cách con người suy nghĩ và hành xử với tiền bạc, cho thấy thành công tài chính phụ thuộc nhiều vào hành vi hơn là công thức.",
    fullDescription: [
      "Morgan Housel dẫn dắt người đọc qua 19 bài học ngắn gọn nhưng sâu sắc về tâm lý, thói quen và những yếu tố bất ngờ tác động đến quyết định tài chính.",
      "Thay vì công thức khô khan, cuốn sách giúp bạn xây dựng tư duy bình tĩnh và bền vững với tiền bạc."
    ],
    rating: 4.8,
    reviewCount: 19,
    ratingBreakdown: { 5: 15, 4: 4, 3: 0, 2: 0, 1: 0 },
    reviews: [
      {
        author: "Đức Anh",
        date: "09/12/2026",
        rating: 5,
        comment:
          "Mỗi chương đều súc tích, dễ hiểu và mang lại góc nhìn rất thực tế."
      }
    ]
  },
  {
    id: 7,
    title: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh",
    author: "Nguyễn Nhật Ánh",
    price: 125000,
    priceFormatted: "125.000đ",
    category: "Văn học",
    language: "Tiếng Việt",
    inStock: true,
    stockCount: 22,
    coverTheme: { bg: "#15803D", accent: "#FACC15", sub: "#FEF9C3" },
    description:
      "Bức tranh tuổi thơ trong trẻo, hồn nhiên nơi làng quê Việt Nam với những rung động đầu đời, tình anh em và bao ký ức dịu êm khó quên.",
    fullDescription: [
      "Tác phẩm tái hiện khung cảnh làng quê yên bình qua câu chuyện của hai anh em Thiều và Tường cùng những người bạn nhỏ.",
      "Giọng văn trong sáng, ấm áp của Nguyễn Nhật Ánh đưa người đọc trở về với những kỷ niệm tuổi thơ giản dị."
    ],
    rating: 4.7,
    reviewCount: 16,
    ratingBreakdown: { 5: 12, 4: 3, 3: 1, 2: 0, 1: 0 },
    reviews: [
      {
        author: "Phương Linh",
        date: "01/12/2026",
        rating: 5,
        comment:
          "Đọc lại vẫn thấy nhẹ nhàng và gợi nhớ nhiều kỷ niệm tuổi thơ."
      }
    ]
  },
  {
    id: 8,
    title: "Atomic Habits - Thay Đổi Tí Hon",
    author: "James Clear",
    price: 135000,
    priceFormatted: "135.000đ",
    category: "Kỹ năng",
    language: "Tiếng Việt",
    inStock: true,
    stockCount: 28,
    coverTheme: { bg: "#1E293B", accent: "#38BDF8", sub: "#E2E8F0" },
    description:
      "Phương pháp khoa học và thực tiễn giúp hình thành thói quen tốt, loại bỏ thói quen xấu thông qua những cải thiện nhỏ bé chỉ 1% mỗi ngày.",
    fullDescription: [
      "James Clear phân tích cơ chế vận hành của thói quen thông qua bốn bước đơn giản: gợi ý, khao khát, phản hồi và phần thưởng.",
      "Sách cung cấp hệ thống công cụ rõ ràng giúp bạn tạo ra những thay đổi bền vững từ những hành động nhỏ nhất mỗi ngày."
    ],
    rating: 4.9,
    reviewCount: 26,
    ratingBreakdown: { 5: 23, 4: 3, 3: 0, 2: 0, 1: 0 },
    reviews: [
      {
        author: "Gia Huy",
        date: "15/12/2026",
        rating: 5,
        comment:
          "Sách cực kỳ thực tế, giúp mình duy trì thói quen đọc sách mỗi tối."
      }
    ]
  }
];

const BOOK_CATEGORIES = ["Tất cả", "Văn học", "Kinh tế", "Kỹ năng"];
