export type Skill = {
  name: string;
  icon: string;
  iconDark?: string;
  description: string;
  descriptionVi: string;
};

export const skillCategoriesVi: Record<string, string> = {
  Programming: "Lập trình",
  Linux: "Linux",
  "Networking & Analysis": "Mạng và phân tích",
  "Dev Tools": "Công cụ phát triển",
};

export const skillsData: Record<string, Skill[]> = {
  Programming: [
    {
      name: "Python",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      description: "Python is a high-level, general-purpose programming language known for readable syntax and a broad ecosystem spanning automation, data, web development, and cybersecurity.",
      descriptionVi: "Python là ngôn ngữ lập trình bậc cao, đa dụng, có cú pháp dễ đọc và hệ sinh thái phong phú cho tự động hóa, xử lý dữ liệu, phát triển web và an ninh mạng.",
    },
    /*{
      name: "SQL",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      description: "SQL is a declarative language for storing, querying, and managing data in relational databases such as PostgreSQL, MySQL, and SQLite.",
      descriptionVi: "SQL là ngôn ngữ khai báo dùng để lưu trữ, truy vấn và quản lý dữ liệu trong cơ sở dữ liệu quan hệ.",
    },
    {
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      description: "JavaScript is the core scripting language of the web for dynamic browser interfaces and server-side runtimes such as Node.js.",
      descriptionVi: "JavaScript là ngôn ngữ kịch bản cốt lõi của web, dùng để tạo giao diện tương tác trong trình duyệt và chạy phía máy chủ với các môi trường như Node.js.",
    },*/
    {
      name: "TypeScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      description: "TypeScript extends JavaScript with static types for improved tooling, clarity, and reliability.",
      descriptionVi: "TypeScript mở rộng JavaScript với kiểu tĩnh, giúp mã dễ đọc và tin cậy hơn, đồng thời hỗ trợ tốt hơn cho các công cụ phát triển.",
    },
    {
      name: "Rust",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg",
      iconDark: "https://cdn.simpleicons.org/rust/white",
      description: "Rust is a systems programming language focused on performance, memory safety, and concurrency through its ownership model without requiring a garbage collector.",
      descriptionVi: "Rust là ngôn ngữ lập trình hệ thống chú trọng hiệu năng, an toàn bộ nhớ và khả năng xử lý đồng thời. Rust dùng mô hình sở hữu để quản lý bộ nhớ mà không cần bộ thu gom rác.",
    },
    {
      name: "Nix",
      icon: "https://cdn.simpleicons.org/nixos/5277C3",
      description: "Nix is a functional language and package manager for defining reproducible builds and development environments.",
      descriptionVi: "Nix là ngôn ngữ hàm và trình quản lý gói dùng để mô tả quy trình dựng phần mềm và môi trường phát triển có thể tái tạo.",
    },
    {
      name: "SQL",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      description: "SQL is a declarative language for storing, querying, and managing data in relational databases such as PostgreSQL, MySQL, and SQLite.",
      descriptionVi: "SQL là ngôn ngữ khai báo dùng để lưu trữ, truy vấn và quản lý dữ liệu trong cơ sở dữ liệu quan hệ.",
    }
  ],
  Linux: [
    {
      name: "Linux",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
      description: "Linux is an open-source, Unix-like operating-system kernel that powers a wide range of servers, cloud platforms, embedded devices, and desktop distributions.",
      descriptionVi: "Linux là nhân hệ điều hành mã nguồn mở kiểu Unix, được dùng trên máy chủ, nền tảng đám mây, thiết bị nhúng và các bản phân phối cho máy tính cá nhân.",
    },
    {
      name: "NixOS",
      icon: "https://cdn.simpleicons.org/nixos/5277C3",
      description: "NixOS is a Linux distribution whose system configuration and package management are built around Nix.",
      descriptionVi: "NixOS là bản phân phối Linux dùng Nix để cấu hình hệ thống và quản lý gói.",
    },
    {
      name: "Bash",
      icon: "https://cdn.simpleicons.org/gnubash",
      description: "Bash is a command-line shell and scripting language widely used on Unix-like systems to combine commands, automate workflows, and manage environments.",
      descriptionVi: "Bash là trình thông dịch dòng lệnh và ngôn ngữ kịch bản phổ biến trên các hệ thống kiểu Unix, dùng để kết hợp lệnh, tự động hóa công việc và quản lý môi trường.",
    },
  ],
  "Networking & Analysis": [
    {
      name: "Packet Tracer",
      icon: "https://cdn.simpleicons.org/cisco",
      description: "Cisco Packet Tracer is a visual network-simulation tool for building virtual topologies and practicing device configuration without dedicated physical hardware.",
      descriptionVi: "Cisco Packet Tracer là công cụ mô phỏng mạng trực quan để xây dựng sơ đồ mạng ảo và thực hành cấu hình mà không cần thiết bị thật.",
    },
    {
      name: "YARA",
      icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23e11d48' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1'/%3E%3Cpath d='M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1'/%3E%3C/svg%3E",
      description: "YARA is a pattern-matching tool for identifying and classifying malware through rule-based signatures, commonly combined with hash matching for layered detection.",
      descriptionVi: "YARA là công cụ so khớp mẫu dùng quy tắc để nhận diện và phân loại mã độc. YARA thường được kết hợp với so khớp mã băm để phát hiện qua nhiều lớp.",
    },
    {
      name: "Wireshark",
      icon: "https://cdn.simpleicons.org/wireshark",
      description: "Wireshark is a widely used network packet analyzer that captures and dissects traffic in real time for troubleshooting, protocol analysis, and security investigation",
      descriptionVi: "Wireshark là công cụ bắt và phân tích gói tin theo thời gian thực để chẩn đoán sự cố, phân tích giao thức và điều tra bảo mật.",
    }
  ],
  "Dev Tools": [
    {
      name: "Git",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      description: "Git is a distributed version-control system that records source-code history and supports parallel development through branches, merges, and local repositories.",
      descriptionVi: "Git là hệ thống quản lý phiên bản phân tán, ghi lại lịch sử mã nguồn và hỗ trợ phát triển song song qua việc tạo và hợp nhất nhánh.",
    },
    {
      name: "GitHub",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      iconDark: "https://cdn.simpleicons.org/github/white",
      description: "GitHub is a cloud platform built around Git for hosting repositories, reviewing code, tracking work, publishing documentation, and collaborating on software.",
      descriptionVi: "GitHub là nền tảng đám mây dựa trên Git để lưu trữ kho mã nguồn, cộng tác phát triển phần mềm, theo dõi công việc, xuất bản tài liệu và quản lý quy trình phát triển.",
    },
    {
      name: "Docker",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      description: "Docker is a containerization platform that packages applications with dependencies into isolated, portable containers for consistent deployment across environments.",
      descriptionVi: "Docker đóng gói ứng dụng cùng các thành phần phụ thuộc vào container độc lập, giúp triển khai nhất quán trên nhiều môi trường.",
    },
    /*{
      name: "Selenium",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/selenium/selenium-original.svg",
      description: "Selenium is a browser-automation framework for controlling web browsers programmatically, widely used for testing and dynamic web crawling.",
      descriptionVi: "Selenium là bộ công cụ tự động hóa trình duyệt bằng mã, thường dùng để kiểm thử và thu thập dữ liệu từ các trang web động.",
    },*/
  ],
};
