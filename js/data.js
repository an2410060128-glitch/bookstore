const BOOKS_DATA = [
  {
    id: 1,
    title: "Nhà Giả Kim",
    author: "Paulo Coelho",
    price: 79000,
    priceFormatted: "79.000đ",
    category: "Văn học",
    coverTheme: { bg: "#1E3A8A", accent: "#F59E0B", sub: "#DBEAFE" },
    description:
      "Cuốn tiểu thuyết kinh điển kể về hành trình theo đuổi vận mệnh và giấc mơ của chàng chăn cừu Santiago từ Tây Ban Nha đến những kim tự tháp Ai Cập huyền bí."
  },
  {
    id: 2,
    title: "Đắc Nhân Tâm",
    author: "Dale Carnegie",
    price: 86000,
    priceFormatted: "86.000đ",
    category: "Kỹ năng",
    coverTheme: { bg: "#7C2D12", accent: "#FBBF24", sub: "#FFEDD5" },
    description:
      "Nghệ thuật thu phục lòng người và giao tiếp ứng xử sâu sắc, giúp bạn xây dựng mối quan hệ bền vững và tạo ảnh hưởng tích cực trong cuộc sống."
  },
  {
    id: 3,
    title: "Cha Giàu Cha Nghèo",
    author: "Robert Kiyosaki",
    price: 115000,
    priceFormatted: "115.000đ",
    category: "Kinh tế",
    coverTheme: { bg: "#3B0764", accent: "#EAB308", sub: "#F3E8FF" },
    description:
      "Những bài học thực tế về tư duy tài chính, phân biệt tài sản và tiêu sản, giúp thay đổi góc nhìn về tiền bạc và con đường hướng tới tự do tài chính."
  },
  {
    id: 4,
    title: "Tuổi Trẻ Đáng Giá Bao Nhiêu",
    author: "Rosie Nguyễn",
    price: 90000,
    priceFormatted: "90.000đ",
    category: "Kỹ năng",
    coverTheme: { bg: "#0F766E", accent: "#FDE047", sub: "#CCFBF1" },
    description:
      "Cẩm nang truyền cảm hứng cho người trẻ về việc học hỏi, trải nghiệm, đi nhiều hơn và mạnh dạn khám phá phiên bản tốt nhất của chính mình."
  },
  {
    id: 5,
    title: "Cây Cam Ngọt Của Tôi",
    author: "José Mauro",
    price: 108000,
    priceFormatted: "108.000đ",
    category: "Văn học",
    coverTheme: { bg: "#C2410C", accent: "#FEF08A", sub: "#FFEDD5" },
    description:
      "Câu chuyện cảm động và giàu chất thơ về cậu bé Zezé thông minh, nhạy cảm cùng tình bạn diệu kỳ với cây cam ngọt trong khu vườn nhỏ."
  },
  {
    id: 6,
    title: "Tâm Lý Học Về Tiền",
    author: "Morgan Housel",
    price: 149000,
    priceFormatted: "149.000đ",
    category: "Kinh tế",
    coverTheme: { bg: "#14532D", accent: "#86EFAC", sub: "#DCFCE7" },
    description:
      "19 câu chuyện ngắn sắc sảo khám phá cách con người suy nghĩ và hành xử với tiền bạc, cho thấy thành công tài chính phụ thuộc nhiều vào hành vi hơn là công thức."
  },
  {
    id: 7,
    title: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh",
    author: "Nguyễn Nhật Ánh",
    price: 125000,
    priceFormatted: "125.000đ",
    category: "Văn học",
    coverTheme: { bg: "#15803D", accent: "#FACC15", sub: "#FEF9C3" },
    description:
      "Bức tranh tuổi thơ trong trẻo, hồn nhiên nơi làng quê Việt Nam với những rung động đầu đời, tình anh em và bao ký ức dịu êm khó quên."
  },
  {
    id: 8,
    title: "Atomic Habits - Thay Đổi Tí Hon",
    author: "James Clear",
    price: 135000,
    priceFormatted: "135.000đ",
    category: "Kỹ năng",
    coverTheme: { bg: "#1E293B", accent: "#38BDF8", sub: "#E2E8F0" },
    description:
      "Phương pháp khoa học và thực tiễn giúp hình thành thói quen tốt, loại bỏ thói quen xấu thông qua những cải thiện nhỏ bé chỉ 1% mỗi ngày."
  }
];

const BOOK_CATEGORIES = ["Tất cả", "Văn học", "Kinh tế", "Kỹ năng"];
