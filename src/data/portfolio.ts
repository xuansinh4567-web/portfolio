export type Locale = 'en' | 'vi';
export type Theme = 'light' | 'dark';

export interface DialogueLine {
  who: 'coder' | 'bot';
  text: string;
}

export interface PyramidTier {
  num: string;
  label: string;
  short: string;
}

export interface ScreenshotItem {
  src: string;
  label: string;
  caption: string;
}

export interface StoryBlock {
  code: string;
  heading: string;
  points: string[];
}

export interface ProjectCaseStudy {
  index: string;
  slug: string;
  title: string;
  roleBadge: string;
  subtitle: string;
  stack: string[];
  repos: { label: string; url: string }[];
  screenshots: ScreenshotItem[];
  story: StoryBlock[];
}

export interface PortfolioContent {
  nav: {
    about: string;
    work: string;
    stack: string;
    contact: string;
    downloadCv: string;
  };
  hero: {
    kicker: string;
    name: string;
    headline: string;
    summary: string;
    meta: string;
    ctaPrimary: string;
    ctaCv: string;
    ctaGithub: string;
    sceneHint: string;
    coderName: string;
    botName: string;
    dialogue: DialogueLine[];
    pyramidTiers: PyramidTier[];
  };
  metrics: { value: string; suffix?: string; label: string }[];
  about: {
    sectionCode: string;
    title: string;
    subtitle: string;
    pillars: { num: string; title: string; body: string; highlight: string }[];
  };
  workHeader: {
    sectionCode: string;
    title: string;
    subtitle: string;
    galleryHint: string;
  };
  projects: ProjectCaseStudy[];
  stackSection: {
    sectionCode: string;
    title: string;
    subtitle: string;
    rows: { code: string; category: string; items: string[]; badge: string }[];
  };
  credentials: {
    sectionCode: string;
    eduTitle: string;
    eduMeta: string;
    honors: string[];
    certsHeading: string;
    certs: { title: string; issuer: string }[];
    contactHeading: string;
    availability: string;
    location: string;
    copyHint: string;
    copiedLabel: string;
    sendEmail: string;
  };
}

export const PORTFOLIO_DATA: Record<Locale, PortfolioContent> = {
  en: {
    nav: {
      about: '01. Profile',
      work: '02. Case Studies',
      stack: '03. Stack',
      contact: '04. Contact',
      downloadCv: '↓ CV.PDF',
    },
    hero: {
      kicker: 'JAVA DEVELOPER INTERN · HO CHI MINH CITY',
      name: 'Mai Xuân Sinh.',
      headline: 'Clean Java Backends, Solid Schemas & Practical AI.',
      summary:
        'Software Engineering student at FPT University focused on Core Java, OOP, Spring Boot, and turning messy real-world workflows into reliable web systems.',
      meta: 'FPT UNIVERSITY (2024–2028) · GPA 3.30/4.0 · CONSECUTIVE HONOR STUDENT',
      ctaPrimary: 'EXPLORE CASE STUDIES ↓',
      ctaCv: '↓ DOWNLOAD CV (PDF)',
      ctaGithub: 'GITHUB PROFILE ↗',
      sceneHint: 'DRAG TO ROTATE · CLICK A TIER TO INSPECT',
      coderName: 'Sinh',
      botName: 'Nexus AI',
      dialogue: [
        { who: 'coder', text: 'Nexus, a member wants Yoga at 7 PM in Room P102. Can I book it?' },
        { who: 'bot', text: 'Checking Coach × Room × Member… Coach Minh already teaches then. Conflict blocked.' },
        { who: 'coder', text: 'Good catch. Offer the next free slot and lock all three.' },
        { who: 'bot', text: '8 PM is free. Booked — voucher applied once, duplicate checkout prevented ✓' },
        { who: 'coder', text: 'Before I open the PR, run JUnit and SonarQube.' },
        { who: 'bot', text: 'All tests green. Quality gate passed, no critical issues.' },
        { who: 'coder', text: 'What if a member asks about the refund policy?' },
        { who: 'bot', text: 'I search the club docs with Vector RAG and cite the source. No guessing.' },
        { who: 'coder', text: 'Perfect. Migrate with Flyway and ship it.' },
        { who: 'bot', text: 'Schema migrated, deployed. See you next sprint, Sinh!' },
      ],
      pyramidTiers: [
        { num: '01', label: 'SQL Schema & Flyway', short: 'SQL · FLYWAY' },
        { num: '02', label: 'Core Java & Clean OOP', short: 'JAVA · OOP' },
        { num: '03', label: 'Spring Boot & JWT API', short: 'SPRING BOOT' },
        { num: '04', label: 'JUnit & SonarQube QA', short: 'JUNIT · SONAR' },
        { num: '05', label: 'Vector RAG & Cloud', short: 'RAG · CLOUD' },
      ],
    },
    metrics: [
      { value: '3.30', suffix: '/4.0', label: 'Cumulative GPA · Honor Student' },
      { value: '02', label: 'End-to-End Systems · Java & React' },
      { value: 'Grade A', label: 'OOP Programming Modules' },
      { value: '03', label: 'Verified Specializations' },
    ],
    about: {
      sectionCode: 'SECTION 01 // WHO I AM & HOW I WORK',
      title: 'Backend-First Mindset, Full-Stack Ownership.',
      subtitle: 'Short, honest snapshot of my role, engineering habits, and team experience.',
      pillars: [
        {
          num: '01',
          title: 'Who I Am',
          body: 'A Software Engineering undergraduate at FPT University HCMC (2024–2028) with a strong foundation in Object-Oriented Programming, Data Structures, and relational database modeling.',
          highlight: 'Consecutive Honor Student · A in OOP',
        },
        {
          num: '02',
          title: 'How I Engineer',
          body: 'I structure services with clear layered boundaries (Controller → Service → Repository), versioned Flyway SQL migrations, strict RBAC security, and static analysis.',
          highlight: 'JUnit 5 · SonarQube · SpotBugs · Snyk',
        },
        {
          num: '03',
          title: 'Team Experience',
          body: 'Working in 4-member agile teams, I owned payment edge cases, QR check-in workflows, OpenAPI 3.0 contracts, and cloud deployments on Supabase & Render.',
          highlight: 'Git PR Workflow · Code Review · Cloud Ops',
        },
      ],
    },
    workHeader: {
      sectionCode: 'SECTION 02 // REAL-WORLD CASE STUDIES',
      title: 'Problems Solved, Role & Lessons Learned.',
      subtitle: 'Click any screenshot to inspect full screen.',
      galleryHint: 'CLICK SCREENSHOT TO ENLARGE ↗',
    },
    projects: [
      {
        index: '01',
        slug: 'nexus-sports-center',
        title: 'Nexus Sports Center',
        roleBadge: 'FULL-STACK DEVELOPER · CORE WORKFLOWS OWNER · TEAM OF 4',
        subtitle:
          '360° operations platform connecting Members, Coaches, Receptionists, and Center Managers with online payment gateways, QR check-in, and an Agentic RAG AI assistant.',
        stack: [
          'Java 17/21',
          'Spring Boot 3',
          'Spring Security + JWT',
          'MySQL 8.4 + Flyway',
          'Vector RAG + Gemini',
          'VietQR / VNPay / MoMo',
          'React 19 + Redux',
        ],
        repos: [
          { label: 'GITHUB REPOSITORY ↗', url: 'https://github.com/DinDin2312/SWP391-team-4' },
        ],
        screenshots: [
          {
            src: '/images/sports-ai-rag.jpg',
            label: 'Nexus AI (RAG) & Class Booking',
            caption: 'Agentic RAG assistant citing policy docs and offering direct class enrollment inside chat.',
          },
          {
            src: '/images/sports-checkin.jpg',
            label: 'Receptionist Check-in Desk',
            caption: 'Real-time facility attendance dashboard & instant member package verification.',
          },
          {
            src: '/images/sports-qr.jpg',
            label: 'Member QR Pass Scanner',
            caption: 'Webcam / QR image pass verification and manual fallback pass code desk.',
          },
          {
            src: '/images/sports-hero.jpg',
            label: 'Nexus Sports Lab Landing',
            caption: 'Bilingual (EN/VI) member-facing storefront for packages, facilities, and schedules.',
          },
        ],
        story: [
          {
            code: '01 // THE PROBLEM',
            heading: 'What bottleneck did the project solve?',
            points: [
              'Scheduling chaos: Double-booked training rooms and overlapping coach slots.',
              'Front-desk queues: Slow manual attendance checks and manual bank-transfer verification.',
              'Cancellation friction & blind spots: No self-service refund/swap rules and unlinked trainee health metrics.',
            ],
          },
          {
            code: '02 // MY ROLE',
            heading: 'What did I build and own?',
            points: [
              'Core developer in a 4-student SWP391 team, bridging Spring Boot REST APIs with React & Redux workflows.',
              'Directly built QR check-in passes & scanner desk, checkout/voucher guards, 100% refund course cancellation, and 3-way schedule conflict locks.',
              'Enforced role-based security across reschedule, transfer (24h rule), and support workflows.',
            ],
          },
          {
            code: '03 // TECHNICAL SOLUTION',
            heading: 'How we engineered it',
            points: [
              '3-way conflict detection locking Coach × Room × Member simultaneously across recurring weekly series.',
              'Automated VietQR / VNPay / MoMo payment flows isolating pending checkouts from active shopping carts.',
              'Custom Vector RAG (Flyway V23 + VectorMath cosine search) grounding Gemini answers on 8 official club policy docs.',
            ],
          },
          {
            code: '04 // KEY TAKEAWAYS',
            heading: 'What I learned from building it',
            points: [
              'Preventing payment & voucher race conditions when users open multiple checkout tabs.',
              'Evolving a shared MySQL database safely through 36+ sequential Flyway migrations without breaking teammates’ branches.',
              'Designing RAG retrieval & deterministic parsers so AI assists real actions instead of hallucinating rules.',
            ],
          },
        ],
      },
      {
        index: '02',
        slug: 'go-with-bae',
        title: 'Go With Bae',
        roleBadge: 'BACKEND & DEPLOYMENT DEVELOPER · JAVA 21',
        subtitle:
          'Couple date-spot discovery, multi-criteria filtering, and collaborative voting web app engineered contract-first on Supabase PostgreSQL, Render, and Vercel.',
        stack: [
          'Java 21',
          'Spring Boot 4.1',
          'OpenAPI 3.0',
          'PostgreSQL (Supabase)',
          'Flyway',
          'React 19 + TypeScript',
          'Render + Vercel',
        ],
        repos: [
          { label: 'BACKEND REPO ↗', url: 'https://github.com/michaeltran8386/gowithbae-be' },
          { label: 'FRONTEND REPO ↗', url: 'https://github.com/michaeltran8386/gowithbae-fe' },
        ],
        screenshots: [
          {
            src: '/images/gowithbae-discover.jpg',
            label: 'Curated Date-Spot Discovery',
            caption: 'Multi-criteria venue search by mood, area, budget, and trending date ideas.',
          },
        ],
        story: [
          {
            code: '01 // THE PROBLEM',
            heading: 'What bottleneck did the project solve?',
            points: [
              'Couples spend too much time scrolling scattered reviews to find venues matching budget, area, and vibe.',
              'Planning together over chat lacks structured voting, shared shortlists, and calendar reminders.',
            ],
          },
          {
            code: '02 // MY ROLE',
            heading: 'What did I own?',
            points: [
              'Backend & Cloud Deployment Developer: owned collaborative choice voting, date plan scheduling (.ics & reminders), and venue support/reporting.',
              'Designed PostgreSQL schemas on Supabase, integrated cross-member modules, and configured production cloud deployment.',
            ],
          },
          {
            code: '03 // TECHNICAL SOLUTION',
            heading: 'How we engineered it',
            points: [
              'Contract-first API development: single openapi.yaml generating Spring Boot 4.1 Delegate interfaces and TypeScript client schemas.',
              '41-table PostgreSQL schema on Supabase managed via Flyway with Row-Level Security (RLS) lockdown.',
              'Deployed backend container to Render and frontend to Vercel with rewrite proxy rules for clean zero-CORS production routing.',
            ],
          },
          {
            code: '04 // KEY TAKEAWAYS',
            heading: 'What I learned from building it',
            points: [
              'Using OpenAPI 3.0 as a strict contract so Frontend and Backend developers work in parallel without payload mismatches.',
              'Managing cloud database pooling (Supabase Session Pooler), CORS headers, and production environment configuration on Render.',
            ],
          },
        ],
      },
    ],
    stackSection: {
      sectionCode: 'SECTION 03 // TECHNICAL ARSENAL',
      title: 'Core Engineering Stack.',
      subtitle: 'Focused on backend reliability, clean SQL, and automated code quality.',
      rows: [
        {
          code: '01',
          category: 'Languages & Backend',
          items: ['Java (Core, OOP, 17/21)', 'Spring Boot', 'Spring Security (JWT / OAuth2)', 'JPA / Hibernate', 'RESTful APIs', 'OpenAPI 3.0', 'C / C++', 'Maven'],
          badge: 'PRIMARY FOCUS',
        },
        {
          code: '02',
          category: 'Databases & Migration',
          items: ['PostgreSQL (Supabase)', 'MySQL', 'Microsoft SQL Server', 'Flyway DB Migration', 'Relational Schema Design'],
          badge: 'DATA LAYER',
        },
        {
          code: '03',
          category: 'Testing & Code Quality',
          items: ['JUnit 5', 'SonarQube', 'SpotBugs', 'Snyk Security', 'Clean Layered Architecture'],
          badge: 'QUALITY GATES',
        },
        {
          code: '04',
          category: 'Frontend & Cloud Ops',
          items: ['JavaScript / TypeScript', 'React', 'Redux', 'Bootstrap', 'Git & GitHub', 'Render', 'Vercel'],
          badge: 'FULL-STACK',
        },
      ],
    },
    credentials: {
      sectionCode: 'SECTION 04 // EDUCATION & DIRECT CONTACT',
      eduTitle: 'FPT University — B.S. in Software Engineering',
      eduMeta: '2024 – 2028 · HO CHI MINH CITY · GPA 3.30 / 4.0',
      honors: [
        'Consecutive Honor Student across semesters',
        'Achieved Grade A in Object-Oriented Programming (OOP) modules',
        'Languages: Vietnamese (Native) · English (Intermediate)',
      ],
      certsHeading: 'COMPLETED CERTIFICATIONS',
      certs: [
        { title: 'Data Structures and Algorithms', issuer: 'UC San Diego' },
        { title: 'Generative AI in Software Development', issuer: 'Amazon' },
        { title: 'Object-Oriented Programming in Java Specialization', issuer: 'Specialization' },
      ],
      contactHeading: 'DIRECT CONTACT',
      availability: 'Ready to contribute as a Java Developer Intern.',
      location: 'THU DUC, HO CHI MINH CITY, VIETNAM',
      copyHint: 'CLICK EMAIL TO COPY',
      copiedLabel: 'EMAIL COPIED TO CLIPBOARD ✓',
      sendEmail: 'SEND EMAIL ↗',
    },
  },
  vi: {
    nav: {
      about: '01. Giới Thiệu',
      work: '02. Dự Án',
      stack: '03. Công Nghệ',
      contact: '04. Liên Hệ',
      downloadCv: '↓ TẢI CV.PDF',
    },
    hero: {
      kicker: 'THỰC TẬP SINH JAVA BACKEND · TP. HỒ CHÍ MINH',
      name: 'Mai Xuân Sinh.',
      headline: 'Backend Java Chuẩn OOP, CSDL Chặt Chẽ & AI Thực Chiến.',
      summary:
        'Sinh viên Kỹ thuật Phần mềm Đại học FPT đam mê phát triển Backend với Core Java, Spring Boot, thiết kế CSDL quan hệ và giải quyết bài toán vận hành thực tế.',
      meta: 'ĐẠI HỌC FPT (2024–2028) · GPA 3.30/4.0 · SINH VIÊN GIỎI LIÊN TIẾP',
      ctaPrimary: 'XEM CHI TIẾT DỰ ÁN ↓',
      ctaCv: '↓ TẢI BẢN CV (PDF)',
      ctaGithub: 'TRANG GITHUB ↗',
      sceneHint: 'KÉO ĐỂ XOAY · BẤM TẦNG ĐỂ XEM',
      coderName: 'Sinh',
      botName: 'Nexus AI',
      dialogue: [
        { who: 'coder', text: 'Nexus ơi, hội viên muốn đặt Yoga 19h ở phòng P102, chốt được không?' },
        { who: 'bot', text: 'Đang kiểm tra HLV × Phòng × Học viên… HLV Minh đã có lớp giờ đó. Đã chặn trùng lịch.' },
        { who: 'coder', text: 'Chuẩn. Gợi ý khung giờ trống kế tiếp rồi khóa cả ba nhé.' },
        { who: 'bot', text: '20h còn trống. Đã đặt — voucher chỉ áp một lần, chặn thanh toán trùng ✓' },
        { who: 'coder', text: 'Trước khi mở PR, chạy JUnit với SonarQube giúp mình.' },
        { who: 'bot', text: 'Toàn bộ test xanh. Quality gate đạt, không có lỗi nghiêm trọng.' },
        { who: 'coder', text: 'Nếu hội viên hỏi chính sách hoàn tiền thì sao?' },
        { who: 'bot', text: 'Mình tra tài liệu nội quy bằng Vector RAG và trích nguồn rõ ràng. Không đoán bừa.' },
        { who: 'coder', text: 'Tuyệt. Migrate bằng Flyway rồi deploy thôi.' },
        { who: 'bot', text: 'Schema đã cập nhật, deploy xong. Hẹn gặp ở sprint sau nhé Sinh!' },
      ],
      pyramidTiers: [
        { num: '01', label: 'Thiết Kế SQL & Flyway', short: 'SQL · FLYWAY' },
        { num: '02', label: 'Core Java & Chuẩn OOP', short: 'JAVA · OOP' },
        { num: '03', label: 'Spring Boot & JWT API', short: 'SPRING BOOT' },
        { num: '04', label: 'Kiểm Thử JUnit & SonarQube', short: 'JUNIT · SONAR' },
        { num: '05', label: 'Vector RAG & Cloud Deploy', short: 'RAG · CLOUD' },
      ],
    },
    metrics: [
      { value: '3.30', suffix: '/4.0', label: 'GPA Tích Lũy · SV Giỏi Liên Tiếp' },
      { value: '02', label: 'Hệ Thống Thực Chiến · Java & React' },
      { value: 'Điểm A', label: 'Các Học Phần Lập Trình OOP' },
      { value: '03', label: 'Chứng Chỉ Chuyên Môn Quốc Tế' },
    ],
    about: {
      sectionCode: 'PHẦN 01 // TÔI LÀ AI & CÁCH LÀM VIỆC',
      title: 'Tư Duy Backend Vững Chắc, Chủ Động Toàn Luồng.',
      subtitle: 'Tóm tắt ngắn gọn về định hướng, thói quen kỹ thuật và trải nghiệm làm việc nhóm.',
      pillars: [
        {
          num: '01',
          title: 'Tôi Là Ai',
          body: 'Sinh viên ngành Kỹ thuật Phần mềm tại Đại học FPT TP.HCM (2024–2028), có nền tảng vững về Lập trình Hướng đối tượng (OOP), Cấu trúc dữ liệu & Giải thuật và thiết kế CSDL quan hệ.',
          highlight: 'Sinh viên Giỏi liên tiếp · Điểm A môn OOP',
        },
        {
          num: '02',
          title: 'Cách Tôi Viết Code',
          body: 'Tổ chức kiến trúc phân tầng rõ ràng (Controller → Service → Repository), quản lý phiên bản DB bằng Flyway, phân quyền JWT chặt chẽ và kiểm tra chất lượng tự động.',
          highlight: 'JUnit 5 · SonarQube · SpotBugs · Snyk',
        },
        {
          num: '03',
          title: 'Trải Nghiệm Thực Chiến',
          body: 'Làm việc trong nhóm 4 thành viên theo quy trình agile, mình trực tiếp xử lý luồng thanh toán, quét mã QR, thiết kế OpenAPI contract và đưa hệ thống lên Supabase, Render & Vercel.',
          highlight: 'Git Pull Request · Code Review · Triển Khai Cloud',
        },
      ],
    },
    workHeader: {
      sectionCode: 'PHẦN 02 // HỒ SƠ DỰ ÁN THỰC TẾ',
      title: 'Bài Toán Đặt Ra, Vai Trò & Bài Học Đúc Kết.',
      subtitle: 'Bấm vào bất kỳ ảnh màn hình nào để phóng to rõ nét.',
      galleryHint: 'BẤM VÀO ẢNH ĐỂ PHÓNG TO ↗',
    },
    projects: [
      {
        index: '01',
        slug: 'nexus-sports-center',
        title: 'Nexus Sports Center',
        roleBadge: 'FULL-STACK DEVELOPER · PHỤ TRÁCH NGHIỆP VỤ LÕI · NHÓM 4 NGƯỜI',
        subtitle:
          'Hệ thống quản lý trung tâm thể thao 360° kết nối Hội viên, HLV, Lễ tân và Quản lý; tích hợp thanh toán trực tuyến, quét QR Check-in và trợ lý ảo Agentic RAG AI.',
        stack: [
          'Java 17/21',
          'Spring Boot 3',
          'Spring Security + JWT',
          'MySQL 8.4 + Flyway',
          'Vector RAG + Gemini',
          'VietQR / VNPay / MoMo',
          'React 19 + Redux',
        ],
        repos: [
          { label: 'MÃ NGUỒN GITHUB ↗', url: 'https://github.com/DinDin2312/SWP391-team-4' },
        ],
        screenshots: [
          {
            src: '/images/sports-ai-rag.jpg',
            label: 'Trợ Lý Nexus AI (RAG) & Đặt Lớp',
            caption: 'Chatbot RAG trích dẫn đúng quy định trung tâm và cho phép bấm đăng ký lớp học ngay trong khung chat.',
          },
          {
            src: '/images/sports-checkin.jpg',
            label: 'Quầy Check-in Lễ Tân Thời Gian Thực',
            caption: 'Theo dõi lượt ra/vào phòng tập trực tiếp, kiểm tra trạng thái thẻ hội viên tức thì.',
          },
          {
            src: '/images/sports-qr.jpg',
            label: 'Trình Quét Thẻ QR Hội Viên',
            caption: 'Hỗ trợ quét QR bằng Webcam, tải ảnh mã QR hoặc nhập mã thẻ dự phòng tại quầy.',
          },
          {
            src: '/images/sports-hero.jpg',
            label: 'Trang Chủ Nexus Sports Lab',
            caption: 'Giao diện song ngữ (EN/VI) giới thiệu gói tập, cơ sở vật chất và lộ trình khóa học.',
          },
        ],
        story: [
          {
            code: '01 // BÀI TOÁN ĐẶT RA',
            heading: 'Dự án giải quyết nỗi đau gì?',
            points: [
              'Hỗn loạn lịch tập: Trùng phòng tập và chồng chéo ca dạy của Huấn luyện viên.',
              'Ùn tắc quầy lễ tân: Điểm danh thủ công và đối soát chuyển khoản chậm chạp.',
              'Khó hủy/đổi lớp & thiếu theo dõi sức khỏe: Không có cơ chế tự động hoàn tiền/đổi buổi và dữ liệu chấn thương tách rời khỏi lớp học.',
            ],
          },
          {
            code: '02 // VAI TRÒ CỦA TÔI',
            heading: 'Tôi đã trực tiếp xây dựng phần nào?',
            points: [
              'Thành viên nòng cốt trong nhóm 4 sinh viên đồ án SWP391, trực tiếp kết nối REST API Spring Boot với giao diện React/Redux.',
              'Trực tiếp xây dựng phân hệ Quét QR Check-in & thẻ QR, luồng giỏ hàng/voucher, hủy khóa học hoàn voucher 100% và khóa chống trùng lịch 3 chiều.',
              'Thiết lập phân quyền bảo mật cho đổi lịch dạy, chuyển nhượng gói tập (quy tắc 24h) và xử lý yêu cầu hỗ trợ.',
            ],
          },
          {
            code: '03 // GIẢI PHÁP KỸ THUẬT',
            heading: 'Cách nhóm giải quyết bằng công nghệ',
            points: [
              'Thuật toán kiểm tra trùng lịch 3 chiều khóa đồng thời HLV × Phòng × Học viên cho cả chuỗi lớp lặp hàng tuần.',
              'Tự động hóa thanh toán VietQR / VNPay / MoMo, tách riêng đơn chờ thanh toán khỏi giỏ hàng mới để chống lỗi trùng đơn.',
              'Xây dựng Vector RAG riêng (Flyway V23 + VectorMath cosine) giúp Gemini trả lời bám sát 8 tài liệu chính sách của trung tâm.',
            ],
          },
          {
            code: '04 // BÀI HỌC ĐÚC KẾT',
            heading: 'Tôi học được gì sau dự án?',
            points: [
              'Kinh nghiệm xử lý race-condition khi áp dụng voucher và thanh toán bất đồng bộ qua cổng thanh toán.',
              'Cách quản lý 36+ bản migration SQL bằng Flyway an toàn khi nhiều thành viên cùng sửa database.',
              'Cách kết hợp tìm kiếm Vector RAG với kiểm soát đầu ra để AI hỗ trợ nghiệp vụ chính xác, không bịa thông tin.',
            ],
          },
        ],
      },
      {
        index: '02',
        slug: 'go-with-bae',
        title: 'Go With Bae',
        roleBadge: 'BACKEND & DEPLOYMENT DEVELOPER · JAVA 21',
        subtitle:
          'Ứng dụng gợi ý địa điểm hẹn hò, lọc đa tiêu chí và bỏ phiếu chốt lịch hẹn chung, phát triển theo chuẩn OpenAPI Contract-First và triển khai trên Supabase, Render & Vercel.',
        stack: [
          'Java 21',
          'Spring Boot 4.1',
          'OpenAPI 3.0',
          'PostgreSQL (Supabase)',
          'Flyway',
          'React 19 + TypeScript',
          'Render + Vercel',
        ],
        repos: [
          { label: 'REPO BACKEND ↗', url: 'https://github.com/michaeltran8386/gowithbae-be' },
          { label: 'REPO FRONTEND ↗', url: 'https://github.com/michaeltran8386/gowithbae-fe' },
        ],
        screenshots: [
          {
            src: '/images/gowithbae-discover.jpg',
            label: 'Khám Phá & Gợi Ý Nơi Hẹn Hò',
            caption: 'Tìm kiếm địa điểm theo khu vực, ngân sách, chủ đề buổi hẹn và xu hướng nổi bật.',
          },
        ],
        story: [
          {
            code: '01 // BÀI TOÁN ĐẶT RA',
            heading: 'Dự án giải quyết vấn đề gì?',
            points: [
              'Các cặp đôi tốn nhiều thời gian lướt review rời rạc để tìm quán đúng ngân sách, khu vực và không gian mong muốn.',
              'Khó thống nhất địa điểm khi rủ nhau qua tin nhắn vì thiếu công cụ bỏ phiếu chung và nhắc lịch hẹn.',
            ],
          },
          {
            code: '02 // VAI TRÒ CỦA TÔI',
            heading: 'Tôi đã đảm nhận phần nào?',
            points: [
              'Backend & Deployment Developer: phụ trách luồng mời bình chọn địa điểm chung, lập kế hoạch buổi hẹn (xuất lịch .ics & lời nhắc) và báo cáo/hỗ trợ.',
              'Thiết kế schema PostgreSQL trên Supabase, tích hợp code giữa các thành viên và cấu hình đưa hệ thống lên Cloud.',
            ],
          },
          {
            code: '03 // GIẢI PHÁP KỸ THUẬT',
            heading: 'Kiến trúc & Triển khai',
            points: [
              'Phát triển Contract-First: dùng một file openapi.yaml duy nhất để sinh tự động khung Spring Boot 4.1 (Java 21) và kiểu dữ liệu TypeScript bên FE.',
              'Quản lý 41 bảng PostgreSQL trên Supabase qua Flyway kèm khóa bảo mật Row-Level Security (RLS).',
              'Triển khai Backend trên Render kết hợp Vercel Rewrite Proxy giúp gọi API mượt, xử lý gọn vấn đề CORS trên môi trường Production.',
            ],
          },
          {
            code: '04 // BÀI HỌC ĐÚC KẾT',
            heading: 'Tôi học được gì sau dự án?',
            points: [
              'Hiểu rõ sức mạnh của chuẩn OpenAPI 3.0 giúp FE và BE code song song mà không bị lệch cấu trúc JSON.',
              'Nắm vững cách cấu hình Connection Pooler (Supabase), bảo mật biến môi trường và vận hành dịch vụ thực tế trên Render & Vercel.',
            ],
          },
        ],
      },
    ],
    stackSection: {
      sectionCode: 'PHẦN 03 // NĂNG LỰC KỸ THUẬT',
      title: 'Công Nghệ Sử Dụng.',
      subtitle: 'Tập trung vào nền tảng Java Backend, thiết kế SQL chuẩn và kiểm định chất lượng code.',
      rows: [
        {
          code: '01',
          category: 'Ngôn Ngữ & Backend',
          items: ['Java (Core, OOP, 17/21)', 'Spring Boot', 'Spring Security (JWT / OAuth2)', 'JPA / Hibernate', 'RESTful APIs', 'OpenAPI 3.0', 'C / C++', 'Maven'],
          badge: 'TRỌNG TÂM',
        },
        {
          code: '02',
          category: 'Cơ Sở Dữ Liệu',
          items: ['PostgreSQL (Supabase)', 'MySQL', 'Microsoft SQL Server', 'Flyway Migration', 'Thiết Kế Schema Quan Hệ'],
          badge: 'DỮ LIỆU',
        },
        {
          code: '03',
          category: 'Kiểm Thử & Chất Lượng',
          items: ['JUnit 5', 'SonarQube', 'SpotBugs', 'Snyk Security', 'Kiến Trúc Phân Tầng Sạch'],
          badge: 'CHẤT LƯỢNG',
        },
        {
          code: '04',
          category: 'Frontend & Triển Khai',
          items: ['JavaScript / TypeScript', 'React', 'Redux', 'Bootstrap', 'Git & GitHub', 'Render', 'Vercel'],
          badge: 'FULL-STACK',
        },
      ],
    },
    credentials: {
      sectionCode: 'PHẦN 04 // HỌC VẤN & LIÊN HỆ TRỰC TIẾP',
      eduTitle: 'Đại học FPT — Kỹ thuật Phần mềm (Software Engineering)',
      eduMeta: '2024 – 2028 · TP. HỒ CHÍ MINH · GPA 3.30 / 4.0',
      honors: [
        'Danh hiệu Sinh viên Giỏi liên tiếp qua các học kỳ (Consecutive Honor Student)',
        'Đạt điểm A các học phần Lập trình Hướng đối tượng (OOP)',
        'Ngoại ngữ: Tiếng Việt (Bản ngữ) · Tiếng Anh (Trung cấp — đọc hiểu tài liệu kỹ thuật tốt)',
      ],
      certsHeading: 'CHỨNG CHỈ HOÀN THÀNH',
      certs: [
        { title: 'Data Structures and Algorithms', issuer: 'UC San Diego' },
        { title: 'Generative AI in Software Development', issuer: 'Amazon' },
        { title: 'Object-Oriented Programming in Java Specialization', issuer: 'Specialization' },
      ],
      contactHeading: 'LIÊN HỆ TUYỂN DỤNG',
      availability: 'Sẵn sàng tham gia thực tập vị trí Java Developer Intern.',
      location: 'THỦ ĐỨC, TP. HỒ CHÍ MINH',
      copyHint: 'BẤM VÀO EMAIL ĐỂ SAO CHÉP',
      copiedLabel: 'ĐÃ SAO CHÉP EMAIL ✓',
      sendEmail: 'GỬI EMAIL NGAY ↗',
    },
  },
};
