/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, TimelineEvent, Skill, Challenge } from './types';

export const STUDENT_INFO = {
  name: "Vũ Quốc Huy",
  studentId: "25024199",
  classId: "K70G-BE",
  major: "Công nghệ Sinh học",
  faculty: "Khoa Công nghệ Nông Nghiệp",
  university: "Trường Đại học Công nghệ – Đại học Quốc gia Hà Nội",
  hobbies: "Tìm hiểu những điều mới mẻ, đặc biệt là sự giao thoa giữa Khoa học sự sống và Công nghệ trí tuệ nhân tạo (AI/Biotech).",
  avatarUrl: "https://picsum.photos/seed/huyprofile/400/400", // Will be rendered with standard image patterns
  primaryGoal: "Trình bày thành quả học tập của học phần Nhập môn Công nghệ số và AI, đồng thời lưu giữ các sản phẩm số và giới thiệu năng lực định hướng cá nhân.",
  email: "25024199@vnu.edu.vn",
  facebook: "https://www.facebook.com/profile.php?id=61589318535690r",
  github: "https://github.com/Hayato232"
};

export const PORTFOLIO_OBJECTIVES = [
  {
    title: "Trình bày thành quả học tập",
    desc: "Trực quan hóa một cách sinh động toàn bộ bài tập lớn và dự án nhỏ trong môn Nhập môn Công nghệ số và AI."
  },
  {
    title: "Lưu giữ sản phẩm học thuật",
    desc: "Xây dựng một kho lưu trữ số hóa khoa học, bền vững, dễ dàng tra cứu cho các học phần tiếp theo."
  },
  {
    title: "Giới thiệu năng lực & định hướng",
    desc: "Chứng minh kỹ năng số hiện đại và xác định hướng đi nghiên cứu ứng dụng AI trong lĩnh vực Công nghệ Sinh học."
  }
];

export const EDUCATION_TIMELINE: TimelineEvent[] = [
  {
    period: "2025 - Nay",
    title: "Sinh viên ngành Công nghệ Sinh học (Biotechnology)",
    location: "Trường Đại học Công nghệ - ĐHQGHN",
    description: "Bắt đầu hành trình học tập đại học chuyên sâu, tiếp thu kiến thức nền tảng về Sinh học phân tử, Hóa sinh kết hợp với các môn công nghệ số hiện đại.",
    type: "education"
  },
  {
    period: "Mục tiêu Năm 2",
    title: "Đạt Học bổng khuyến khích học tập",
    location: "UET - VNU",
    description: "Phấn đấu điểm GPA xuất sắc trong học phần chuyên ngành và rèn luyện kỹ năng số để đạt học bổng khuyến khích loại Giỏi của nhà trường.",
    type: "goal"
  },
  {
    period: "Giai đoạn Nghiên cứu",
    title: "Công bố bài báo Khoa học",
    location: "Tạp chí Khoa học Uy tín",
    description: "Được ghi tên tham gia đồng tác giả hoặc tác giả chính của một bài báo nghiên cứu khoa học chuyên sâu được đăng tải trên tạp chí khoa học uy tín trong nước hoặc quốc tế.",
    type: "goal"
  },
  {
    period: "Tương lai gần",
    title: "Học lên bậc Cao học (Thạc sĩ)",
    location: "Trong nước hoặc Liên kết Quốc tế",
    description: "Định hướng phát triển học thuật dài hạn, tiếp tục học lên bậc Thạc sĩ để nghiên cứu sâu về Tin sinh học (Bioinformatics) và Mô hình hóa Protein bằng AI.",
    type: "goal"
  },
  {
    period: "Định hướng Nghề nghiệp",
    title: "Nghiên cứu khoa học chuyên sâu",
    location: "Viện nghiên cứu & Doanh nghiệp công nghệ sinh học",
    description: "Trở thành Chuyên gia nghiên cứu R&D, ứng dụng AI để giải mã trình tự gene thế hệ mới, tối ưu hóa các chế phẩm sinh học phục vụ nông nghiệp và y tế.",
    type: "milestone"
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "project-1",
    title: "Các thao tác cơ bản với tệp tin và thư mục",
    objective: " Rèn luyện kỹ năng tạo, đổi tên, sao chép, di chuyển, xóa tệp tin và thư mục một cách thành thạo trên hệ điều hành Windows (có thể điều chỉnh cho macOS/Linux).",
    shortDescription: "Xây dựng kiến trúc thư mục học thuật trực tuyến và lưu trữ dữ liệu nghiên cứu sinh học khoa học.",
    process: [
      "Mở File Explorer: Nhấn tổ hợp phím Windows + E hoặc nhấp vào biểu tượng thư mục màu vàng trên thanh tác vụ.",
      "Truy cập ổ đĩa/thư mục: Ở cột bên trái, nhấp vào This PC, sau đó nhấp đúp vào một ổ đĩa không phải ổ hệ thống (ví dụ: ổ D: hoặc E:). Nếu chỉ có ổ C:, hãy vào thư mục Documents",
      "Tạo thư mục mới: Nhấp chuột phải vào một khoảng trống -> chọn New -> Folder. Đặt tên thư mục là ThucHanh_hotensinhvien (ví dụ: ThucHanh_NguyenVanA). Nhấn Enter.",
      "Vào thư mục vừa tạo: Nhấp đúp vào thư mục ThucHanh_NguyenVanA.",
      "Tạo tệp tin văn bản: Nhấp chuột phải vào khoảng trống -> New -> Text Document. Đặt tên là GhiChu.txt. Nhấn Enter.",
      "Đổi tên tệp tin: Nhấp chuột phải vào tệp GhiChu.txt -> chọn Rename. Đổi tên thành GhiChuQuanTrong.txt. Nhấn Enter.",
      "Tạo thư mục con: Trong thư mục ThucHanh_NguyenVanA, nhấp chuột phải -> New -> Folder. Đặt tên là TaiLieu.",
          "Sao chép tệp tin (Copy & Paste):",
          "Nhấp chuột phải vào tệp GhiChuQuanTrong.txt -> chọn Copy (hoặc chọn tệp rồi nhấn Ctrl + C).",
          "Nhấp đúp vào thư mục TaiLieu, nhấp chuột phải vào khoảng trống bên trong -> chọn Paste (hoặc nhấn Ctrl + V). Bây giờ bạn có một bản sao của tệp trong thư mục TaiLieu.",
          "Di chuyển tệp tin (Cut & Paste):",
          "Quay lại thư mục ThucHanh_NguyenVanA. Tạo một tệp mới tên là DiChuyen.txt.",
          "Nhấp chuột phải vào tệp DiChuyen.txt -> chọn Cut (hoặc chọn tệp rồi nhấn Ctrl + X).",
          "Nhấp đúp vào thư mục TaiLieu, nhấp chuột phải vào khoảng trống -> chọn Paste (hoặc nhấn Ctrl + V). Tệp gốc đã biến mất khỏi vị trí cũ và chỉ còn ở vị trí mới.",
      "Xóa tệp tin: Trong thư mục TaiLieu, nhấp chuột phải vào tệp GhiChuQuanTrong.txt -> chọn Delete. Tệp sẽ được chuyển vào Thùng rác (Recycle Bin).",
      "Xóa vĩnh viễn: Chọn tệp DiChuyen.txt, nhấn giữ phím Shift và nhấn phím Delete. Một cảnh báo sẽ hiện ra. Nếu đồng ý, tệp sẽ bị xóa vĩnh viễn mà không qua Thùng rác.",
      "Khôi phục từ Thùng rác (Tùy chọn): Tìm biểu tượng Recycle Bin trên màn hình nền, nhấp đúp để mở. Tìm tệp GhiChuQuanTrong.txt đã xóa, nhấp chuột phải vào nó và chọn Restore. Tệp sẽ quay trở lại vị trí ban đầu."
    ],
    screenshots: [
      { url: "Screenshot 2026-06-08 030800.jpg", caption: "Thư mục TaiLieu" },
      { url: "Screenshot 2026-06-08 030926.jpg", caption: "Các file trong thư mục tài liệu đã bị xóa và đưa vào Recycle" }
    ],
    googleDocsUrl: "https://docs.google.com/document/d/1FZ7tZ3u3EH8p6t8BKXlGxOoIViu1MkiLK2J0NK72MAs/edit?tab=t.0",
    category: "Quản lý dữ liệu số",
    iconName: "FolderOpen"
  },
  {
    id: "project-2",
    title: "Tìm kiếm & đánh giá thông tin học thuật",
    objective: "Thành thạo kỹ thuật khai thác cơ sở dữ liệu học thuật quốc tế (Google Scholar, PubMed, ScienceDirect) và thẩm định chất lượng bài báo nghiên cứu.",
    shortDescription: "Phương pháp tra cứu tài liệu chuyên ngành Công nghệ Sinh học sử dụng toán tử Boolean và xếp hạng nguồn uy tín.",
    process: [
      "Xây dựng từ khóa tìm kiếm: Xác định các từ khóa cốt lõi (e.g., 'CRISPR-Cas9', 'AI in protein folding') kết hợp toán tử AND, OR, NOT.",
      "Lọc và chọn lọc nâng cao: Giới hạn thời gian xuất bản trong 5 năm gần đây, phân theo loại hình (Review, Research Article).",
      "Đánh giá độ uy tín bài viết: Kiểm tra chỉ số ảnh hưởng (Impact Factor - IF) của tạp chí, chỉ số trích dẫn H-index của tác giả và độ tin cậy của phương pháp.",
      "Quản lý trích dẫn: Trích xuất file định dạng BibTeX/RIS, đưa vào phần mềm quản lý (Mendeley/Zotero) để tự động xuất thư mục tài liệu tham khảo."
    ],
    screenshots: [
      { url: "https://picsum.photos/seed/search1/800/500", caption: "Cú pháp tìm kiếm nâng cao kết hợp toán tử Boolean triển khai trên PubMed" },
      { url: "https://picsum.photos/seed/search2/800/500", caption: "Mô phỏng bảng so sánh, xếp hạng chất lượng nguồn tài liệu học thuật theo chuẩn quốc tế" }
    ],
    googleDocsUrl: "https://docs.google.com/document/d/1_placeholder_project4/edit?usp=sharing",
    category: "Nghiên cứu học thuật",
    iconName: "Search"
  },
  {
    id: "project-3",
    title: "Viết Prompt hiệu quả với AI",
    objective: "Áp dụng các kỹ thuật Prompt Engineering nâng cao để khai thác hiệu quả các mô hình ngôn ngữ lớn (LLM) như Google Gemini trong phân tích thông tin y sinh học.",
    shortDescription: "Xây dựng bộ thư viện Prompt mẫu ứng dụng trong việc tổng hợp tài liệu y sinh và tối ưu hóa giải trình tự gen.",
    process: [
      "Khảo sát các cấu trúc Prompt chuẩn: Nghiên cứu các mô hình cấu trúc như CREATE (Context, Role, Action, Target, Example) và FEW-SHOT prompting.",
      "Thiết lập bối cảnh chuyên biệt: Định hình vai trò của LLM (ví dụ: 'Đóng vai nhà nghiên cứu di truyền học sinh học phân tử bậc cao...').",
      "Tinh chỉnh phản hồi thử nghiệm: Điều chỉnh tham số nhiệt độ sáng tạo (temperature) và các ràng buộc đầu ra để thu được kết quả chính xác.",
      "Xây dựng bộ cẩm nang Prompt: Lưu trữ các prompt tối ưu cho công việc tóm tắt bài báo, viết code phân tích dữ liệu r, và phiên dịch thuật ngữ chuyên ngành."
    ],
    screenshots: [
      { url: "Screenshot 2026-06-08 031930.jpg", caption: "Câu Promt chưa tối ưu" },
      { url: "Screenshot 2026-06-08 031946.jpg", caption: "Câu Promt đã được tối ưu" }
    ],
    googleDocsUrl: "https://docs.google.com/document/d/1tV-2KGnb1ZartuX-YeSk7oVMgQSnJPh26IV9USk36b0/edit?tab=t.0#heading=h.2y0qlzqve8cx",
    category: "Prompt Engineering",
    iconName: "MessageSquareCode"
  },
  {
    id: "project-4",
    title: "Hợp tác trực tuyến trong dự án nhóm",
    objective: "Thống nhất quy trình làm việc nhóm trực tuyến đồng bộ và không đồng bộ, ứng dụng các công cụ cộng tác trực tuyến để thiết kế dự án nhóm.",
    shortDescription: "Tối ưu hóa năng suất thảo luận và phân chia trách nhiệm bài viết nhóm bằng bộ công cụ điện toán đám mây.",
    process: [
      "Phân chia luồng công việc trên Trello: Thiết lập bảng Kanban số với các cột To Do, In Progress, Review, Done để theo dõi trực quan.",
      "Tổ chức họp trực tuyến (Google Meet): Sử dụng bổ trợ ghi chép tự động để tạo văn bản tóm tắt nội dung cuộc họp chính thức.",
      "Đồng soạn thảo tài liệu (Google Docs): Ghi chú chéo, phản biện trực tiếp bằng comment và lưu vết các phiên bản thay đổi lịch sử cấu trúc bài viết.",
      "Đồng bộ hóa giao tiếp: Thiết lập nhóm trò chuyện để cập nhật tiến độ công việc hàng ngày, xử lý các nút thắt kỹ thuật nhanh chóng."
    ],
    screenshots: [
      { url: "https://picsum.photos/seed/team1/800/500", caption: "Bảng quản trị Kanban phân chia công việc chi tiết giữa các thành viên lớp K70G-BE" },
      { url: "https://picsum.photos/seed/team2/800/500", caption: "Giao diện Google Docs đồng tác giả với những phản biện và chú thích mang tính chuyên môn" }
    ],
    googleDocsUrl: "https://docs.google.com/document/d/1_placeholder_project4/edit?usp=sharing",
    category: "Kỹ năng làm việc nhóm",
    iconName: "Users"
  },
  {
    id: "project-5",
    title: "Sáng tạo nội dung với AI",
    objective: "Ứng dụng các công cụ Trí tuệ nhân tạo tạo sinh (Generative AI) để tự động hóa thiết kế hình ảnh minh họa cấu trúc tế bào sinh học và chuẩn bị slide thuyết trình.",
    shortDescription: "Sử dụng AI hỗ trợ xây dựng kịch bản, minh họa đồ họa sinh học phân tử 3D và trực quan hóa dữ liệu thuyết trình.",
    process: [
      "Lập kịch bản nội dung: Biên tập nội dung cốt lõi của bài học thuyết trình về ứng dụng của công nghệ vi tảo.",
      "Tạo hình ảnh khoa học bằng AI: Sử dụng các mô hình tạo ảnh sinh học chất lượng, mô tả cấu trúc DNA phức tạp chân thực làm slide học tập.",
      "Tạo Slide thuyết trình thông minh: Sử dụng AI thiết kế bố cục slide tự động, tinh chỉnh nội dung và căn chỉnh màu sắc theo hướng khoa học.",
      "Biên tập và xuất bản: Tổng hợp tài nguyên, lồng tiếng thuyết minh và trình chiếu sản phẩm trước lớp học thu hút phản hồi tích cực."
    ],
    screenshots: [
      { url: "https://picsum.photos/seed/creative1/800/500", caption: "Hình ảnh 3D mô phỏng cấu trúc protein phức tạp được tinh chỉnh qua công cụ thiết kế AI" },
      { url: "https://picsum.photos/seed/creative2/800/500", caption: "Nội dung slide thuyết trình trực quan chứa các infographic hỗ trợ bởi Canva AI" }
    ],
    googleDocsUrl: "https://docs.google.com/document/d/1_placeholder_project5/edit?usp=sharing",
    category: "Sáng tạo nội dung số",
    iconName: "Sparkles"
  },
  {
    id: "project-6",
    title: "AI có trách nhiệm trong học tập & nghiên cứu",
    objective: "Xác lập triết lý sử dụng AI an toàn, chống đạo văn, rèn luyện tư duy phản biện để phát hiện lỗi ảo giác của AI và thực hành trích dẫn khoa học có đạo đức.",
    shortDescription: "Nguyên tắc liêm chính học thuật thế kỷ 21 khi thực thi bài nghiên cứu khoa học dưới sự trợ giúp của AI.",
    process: [
      "Tìm hiểu đạo đức AI: Học hỏi 6 nguyên tắc cốt lõi về AI có trách nhiệm (Công bằng, Minh bạch, Bảo mật, Đạo đức, Trách nhiệm giải trình).",
      "Kiểm chứng dữ liệu (Fact-checking): Luôn đối chiếu bất kỳ thông tin học thuật nào do AI cung cấp với bài báo gốc đã xuất bản.",
      "Trích nguồn chi tiết và minh bạch: Ghi nhận sự hỗ trợ của các mô hình ngôn ngữ lớn (LLM) trong lời cảm ơn hoặc phương pháp nghiên cứu theo đúng chuẩn quy chuẩn.",
      "Soạn thảo Quy ước cá nhân: Thiết lập bộ nguyên tắc riêng về giới hạn quyền truy cập của AI đối với các ý tưởng nghiên cứu chưa công bố."
    ],
    screenshots: [
      { url: "https://picsum.photos/seed/ethics1/800/500", caption: "Báo cáo kiểm soát đạo văn và bản kê chi tiết việc sử dụng AI trong bài luận" },
      { url: "https://picsum.photos/seed/ethics2/800/500", caption: "Quy chuẩn trích dẫn AI trong bài báo nghiên cứu được nhà trường phê duyệt nghiêm ngặt" }
    ],
    googleDocsUrl: "https://docs.google.com/document/d/1_placeholder_project6/edit?usp=sharing",
    category: "Đạo đức công nghệ số",
    iconName: "ShieldCheck"
  }
];

export const SKILLS_DATA: Skill[] = [
  {
    name: "Kỹ năng tìm kiếm thông tin",
    description: "Khai thác tối đa tiềm năng của toán tử nâng cao trên Google, Bing và các cổng dữ liệu mở.",
    level: "Thành thạo"
  },
  {
    name: "Kỹ năng đánh giá nguồn học thuật",
    description: "Phân bổ, kiểm chứng chất lượng và đo lường độ tin cậy của bài báo trên PubMed, Scopus, Google Scholar.",
    level: "Thành thạo"
  },
  {
    name: "Kỹ năng Prompt Engineering",
    description: "Thiết lập cấu trúc Prompt thông minh, đa ngữ cảnh, Few-Shot và Chain-of-Thought trên các LLM hàng đầu.",
    level: "Thành thạo"
  },
  {
    name: "Kỹ năng làm việc nhóm trực tuyến",
    description: "Sử dụng hiệu quả các nền tảng Kanban (Trello/Asana), Google Suite và các liên kết tích hợp Slack.",
    level: "Khá"
  },
  {
    name: "Kỹ năng sử dụng AI tạo sinh",
    description: "Vận dụng linh hoạt Gemini, Canva AI, Midjourney phục vụ thiết kế ấn phẩm và kịch bản khoa học.",
    level: "Khá"
  },
  {
    name: "Kỹ năng sử dụng AI có trách nhiệm",
    description: "Cam kết liêm chính học thuật, thấu hiểu bảo mật thông tin, hạn chế tối đa sai lệch của dữ liệu y sinh.",
    level: "Thành thạo"
  }
];

export const CHALLENGES_DATA: Challenge[] = [
  {
    title: "Tiếp cận cơ sở khoa học y sinh quốc tế",
    difficulty: "Tài liệu học thuật đa số bằng tiếng Anh học thuật cao cấp và nhiều khái niệm sinh học phân tử xa lạ.",
    solution: "Sử dụng AI kết hợp Từ điển đa ngữ để giải nghĩa thuật ngữ, song song đó là lọc các bài báo dạng tổng quan (Review Article) để đọc trước.",
    impact: "Tăng 150% tốc độ đọc hiểu báo chí nước ngoài, làm chủ phương pháp đọc nhanh."
  },
  {
    title: "Kiểm soát ảo giác (Hallucination) từ AI",
    difficulty: "Một số mô hình ngôn ngữ lớn tự bịa ra các liên kết nguồn và tài liệu nghiên cứu không có thật khi hỏi sâu.",
    solution: "Tuyệt đối không dùng trực tiếp nguồn do AI đề xuất. Luôn sử dụng Google Scholar và DOI index để xác minh thủ công bài báo gốc.",
    impact: "Đảm bảo tính chính xác học thuật của 100% các dữ liệu tham khảo trong khóa học."
  },
  {
    title: "Sự phân tán công việc khi làm nhóm online",
    difficulty: "Các thành viên bị lệch giờ sinh hoạt, khó tương tác trực tiếp hoặc quên cập nhật tiến trình công việc.",
    solution: "Thiết lập quy tắc cập nhật trạng thái Trello định kỳ vào 21h hàng ngày và áp dụng họp nhanh dưới 15 phút.",
    impact: "Tối ưu hóa năng suất nhóm, hoàn thành sớm dự án nhóm trước thời hạn 2 ngày."
  }
];
