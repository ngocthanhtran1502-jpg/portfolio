export type Profile = {
  fullName: string;
  studentId: string;
  className: string;
  subtitle: string;
  greeting: string;
  location: string;
  phone: string;
  email: string;
  linkedinLabel: string;
  linkedinUrl: string;
  githubUsername: string;
  avatar: string;
  bio: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  role: string;
  period: string;
  tags: string[];
  highlights: string[];
  repoUrl?: string;
};

export const profile: Profile = {
  fullName: "Trần Thanh Ngọc",
  studentId: "23130178",
  className: "23VLTH",
  subtitle: "Physics Student | VNUHCM - University of Science.",
  greeting: "HI, HAVE A NICE DAY",
  location: "TP. Hồ Chí Minh",
  phone: "0566932962",
  email: "ngocthanhtran1502@gmail.com",
  linkedinLabel: "Thanh Ngoc Tran",
  linkedinUrl: "https://www.linkedin.com/in/thanh-ngoc-tran",
  githubUsername: "ngocthanhtran1502-jpg",
  avatar: "/me.jpg",
  bio: "Sinh viên ngành Vật lý học (chuyên ngành Vật lý Tin học) tại Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM. Quan tâm đến Bảo mật phần cứng (Hardware Security), thiết kế vi mạch số (Verilog/FPGA), hệ thống nhúng IoT và xử lý tín hiệu/dữ liệu bằng Python.",
};

export const projects: Project[] = [
  {
    slug: "lung-cancer-ml",
    title: "Dự đoán sàng lọc tế bào ung thư phổi bằng Machine Learning",
    summary:
      "Trực tiếp quản lý kiểm thử (Testing) trên tập dữ liệu thực, đánh giá chéo các thuật toán học máy.",
    description:
      "Xây dựng quy trình tiền xử lý dữ liệu y sinh, thiết kế kịch bản kiểm thử độ tin cậy mô hình và thực hiện đánh giá chéo (Cross-Validation) giữa nhiều thuật toán phân loại nhằm hỗ trợ sàng lọc sớm nguy cơ ung thư phổi.",
    role: "Kiểm thử mô hình & Đánh giá dữ liệu",
    period: "2026",
    tags: ["python", "machine-learning", "data"],
    highlights: [
      "Chuẩn hóa dữ liệu đầu vào, xử lý mất cân bằng lớp và kiểm tra rò rỉ dữ liệu (Data Leakage).",
      "So sánh các chỉ số Precision, Recall, F1-Score và ROC-AUC trên nhiều bộ phân loại.",
      "Tự động hóa báo cáo kết quả thực nghiệm phục vụ đối chiếu mô hình.",
    ],
  },
  {
    slug: "smart-port-iot",
    title: "Kho Cảng Thông Minh (IoT System)",
    summary:
      "Khảo sát, thiết kế, lựa chọn phần cứng và lắp ráp, xử lý mạch thực tế cho hệ thống giám sát kho cảng.",
    description:
      "Thiết kế mô hình vật lý kích thước 40 cm × 60 cm và lập trình Node 1 cho hệ thống giám sát rủi ro kho cảng thông minh sử dụng ESP32, cảm biến siêu âm HC-SR04, nhiệt ẩm DHT11, quang trở LDR, động cơ servo SG90, relay và đồng bộ dữ liệu qua ThingsBoard MQTT/RPC.",
    role: "Thiết kế phần cứng & Lập trình nhúng ESP32",
    period: "07/2026",
    tags: ["iot", "hardware", "c++"],
    highlights: [
      "Tích hợp đa cảm biến môi trường và khoảng cách trên vi điều khiển ESP32.",
      "Truyền dữ liệu thời gian thực qua giao thức MQTT và điều khiển thiết bị chấp hành từ xa bằng RPC.",
      "Hiển thị cảnh báo tại chỗ qua màn hình LCD 1602 và tự động kích hoạt relay bảo vệ.",
    ],
  },
  {
    slug: "food-db-oop",
    title: "Quản lý Cơ sở dữ liệu Món ăn (OOP)",
    summary:
      "Xây dựng cơ sở dữ liệu kèm chức năng quản lý món ăn, phụ trách module Thời gian & Bảo quản.",
    description:
      "Ứng dụng lập trình hướng đối tượng (C++) để tổ chức danh mục thực phẩm, theo dõi hạn sử dụng, phân loại điều kiện bảo quản và cảnh báo tự động các nguyên liệu sắp hết hạn.",
    role: "Phát triển module Thời gian & Bảo quản",
    period: "2025",
    tags: ["oop", "database", "c++"],
    highlights: [
      "Thiết kế lớp đối tượng chuẩn hóa cho thời gian lưu trữ và điều kiện nhiệt độ bảo quản.",
      "Xây dựng bộ lọc truy vấn nhanh các nhóm thực phẩm cần ưu tiên sử dụng.",
      "Đảm bảo tính đóng gói và dễ mở rộng khi tích hợp thêm nhóm dữ liệu mới.",
    ],
  },
  {
    slug: "vehicle-counter-circuit",
    title: "Mạch đếm xe ra vào kết hợp chuông và đèn LED",
    summary:
      "Thiết kế sơ đồ nguyên lý phần cứng, lập trình hệ thống cảnh báo khi đạt giới hạn chỗ chứa.",
    description:
      "Thiết kế mạch điện tử số đếm lượt phương tiện ra vào theo thời gian thực, hiển thị trạng thái chỗ trống và kích hoạt tín hiệu còi/đèn LED khi bãi đỗ đạt ngưỡng tối đa.",
    role: "Thiết kế nguyên lý & Lắp ráp mạch",
    period: "2025",
    tags: ["hardware", "embedded", "circuits"],
    highlights: [
      "Phân biệt hướng di chuyển ra/vào dựa trên thứ tự kích hoạt cặp cảm biến.",
      "Chống dội tín hiệu phần cứng giúp bộ đếm hoạt động ổn định trong môi trường thực.",
      "Tự động phát cảnh báo âm thanh và ánh sáng khi đạt giới hạn sức chứa.",
    ],
  },
  {
    slug: "mall-customer-kmeans",
    title: "Phân nhóm khách hàng trung tâm thương mại (K-Means)",
    summary:
      "Thiết lập không gian siêu tham số (Hyperparameter search space) và tích hợp phân tích tự động.",
    description:
      "Ứng dụng thuật toán phân cụm K-Means kết hợp phương pháp Elbow và Silhouette Score để tìm số cụm tối ưu, từ đó phân tích hành vi tiêu dùng của từng nhóm khách hàng.",
    role: "Tối ưu siêu tham số & Trực quan hóa",
    period: "2026",
    tags: ["python", "machine-learning", "data"],
    highlights: [
      "Xây dựng lưới tìm kiếm siêu tham số tự động chọn cấu hình phân cụm tối ưu.",
      "Trực quan hóa phân bố cụm khách hàng theo thu nhập và điểm chi tiêu.",
      "Đề xuất đặc trưng nhận diện cho từng phân khúc khách hàng mục tiêu.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllTags(): string[] {
  return Array.from(new Set(projects.flatMap((project) => project.tags)));
}