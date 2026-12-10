export type Locale = 'en' | 'vi';
export type Theme = 'light' | 'dark';

export const EMAIL = 'xuansinh4567@gmail.com';
export const GITHUB_URL = 'https://github.com/xuansinh4567-web';
export const CV_URL = '/Mai_Xuan_Sinh_CV.pdf';
export const CV_FILENAME = 'Mai_Xuan_Sinh_CV.pdf';

/* ------------------------------------------------------------------ */
/* Projects: language-neutral metadata + per-locale copy               */
/* ------------------------------------------------------------------ */

export type CoverKind = 'collage' | 'image' | 'radar';
export type CardSize = 'xl' | 'lg' | 'md';

export interface ProjectMeta {
  slug: string;
  title: string;
  year: string;
  size: CardSize;
  cover: CoverKind;
  /** For 'collage' covers: phone screenshots laid over the first gallery image. */
  phones?: string[];
  stack: string[];
  live?: string;
  repos: { label: string; url: string }[];
  gallery: { src: string; portrait?: boolean }[];
}

export interface StoryBlock {
  heading: string;
  points: string[];
}

export interface ProjectCopy {
  tagline: string;
  context: string;
  role: string;
  summary: string;
  metrics: { value: string; label: string }[];
  captions: string[];
  story: StoryBlock[];
}

export const PROJECTS: ProjectMeta[] = [
  {
    slug: 'momo-mira',
    title: 'MoMo MIRA',
    year: '2026',
    size: 'xl',
    cover: 'collage',
    phones: ['/images/momo-confirm-police.jpg', '/images/momo-cooling.jpg'],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Gemini API', 'Supabase', 'Vitest', 'Docker'],
    live: 'https://momo-mira-copilot.vercel.app',
    repos: [{ label: 'GitHub', url: 'https://github.com/xuansinh4567-web/-momo-mira-copilot' }],
    gallery: [
      { src: '/images/momo-landing.jpg' },
      { src: '/images/momo-confirm-police.jpg', portrait: true },
      { src: '/images/momo-cooling.jpg', portrait: true },
      { src: '/images/momo-confirm-safe.jpg', portrait: true },
      { src: '/images/momo-admin.jpg' },
    ],
  },
  {
    slug: 'nexus-sports-center',
    title: 'Nexus Sports Center',
    year: '2026',
    size: 'lg',
    cover: 'image',
    stack: ['Java 17+', 'Spring Boot 4.1', 'Spring Security', 'MySQL 8 + Flyway', 'React 19', 'Gemini RAG', 'Docker + Caddy'],
    live: 'https://nexussport.duckdns.org/',
    repos: [{ label: 'GitHub', url: 'https://github.com/DinDin2312/SWP391-team-4' }],
    gallery: [
      { src: '/images/sports-ai-rag.jpg' },
      { src: '/images/sports-checkin.jpg' },
      { src: '/images/sports-qr.jpg' },
      { src: '/images/sports-hero.jpg' },
    ],
  },
  {
    slug: 'go-with-bae',
    title: 'GoWithBae',
    year: '2026',
    size: 'md',
    cover: 'collage',
    phones: ['/images/gowithbae-mobile.jpg'],
    stack: ['Java 21', 'Spring Boot 4.1', 'OpenAPI 3.0', 'PostgreSQL (Supabase)', 'Flyway', 'React 19 + TS', 'Render + Vercel'],
    live: 'https://gowithbae.vercel.app',
    repos: [
      { label: 'Backend', url: 'https://github.com/michaeltran8386/gowithbae-be' },
      { label: 'Frontend', url: 'https://github.com/michaeltran8386/gowithbae-fe' },
    ],
    gallery: [
      { src: '/images/gowithbae-home.jpg' },
      { src: '/images/gowithbae-mobile.jpg', portrait: true },
      { src: '/images/gowithbae-trending.jpg' },
    ],
  },
  {
    slug: 'dev-tech-radar',
    title: 'Dev Tech Radar',
    year: '2026',
    size: 'md',
    cover: 'radar',
    stack: ['TypeScript', 'Node.js 22', 'Gemini API', 'Telegram Bot API', 'GitHub Actions', 'Vitest'],
    repos: [{ label: 'GitHub', url: 'https://github.com/xuansinh4567-web/dev-tech-radar' }],
    gallery: [],
  },
  {
    slug: 'van-gogh-starry-night',
    title: 'Van Gogh: Starry Night',
    year: '2026',
    size: 'md',
    cover: 'image',
    stack: ['Three.js', 'WebGL / GLSL', 'GSAP', 'JavaScript', 'Vite'],
    live: 'https://van-gogh-starry-night.vercel.app',
    repos: [{ label: 'GitHub', url: 'https://github.com/xuansinh4567-web/van-gogh-starry-night' }],
    gallery: [{ src: '/images/vangogh-hero.jpg' }, { src: '/images/vangogh-gallery.jpg' }],
  },
];

/* ------------------------------------------------------------------ */
/* Localised page copy                                                 */
/* ------------------------------------------------------------------ */

export interface PortfolioContent {
  nav: { about: string; work: string; stack: string; contact: string; cv: string };
  hero: {
    status: string;
    greeting: string;
    name: string;
    role: string;
    summary: string;
    ctaWork: string;
    ctaCv: string;
    ctaGithub: string;
    spec: { k: string; v: string }[];
  };
  stats: { value: string; label: string }[];
  about: {
    eyebrow: string;
    title: string;
    cards: { title: string; body: string; tags: string[] }[];
  };
  work: {
    eyebrow: string;
    title: string;
    subtitle: string;
    featured: string;
    caseStudy: string;
    live: string;
    close: string;
    stackLabel: string;
    galleryLabel: string;
  };
  projects: Record<string, ProjectCopy>;
  stack: {
    eyebrow: string;
    title: string;
    groups: { title: string; note: string; items: string[] }[];
  };
  journey: {
    eyebrow: string;
    title: string;
    eduTitle: string;
    eduMeta: string;
    honors: string[];
    certsTitle: string;
    certs: { title: string; issuer: string }[];
    langTitle: string;
    langs: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    copy: string;
    copied: string;
    email: string;
    location: string;
  };
  footer: string;
}

export const PORTFOLIO_DATA: Record<Locale, PortfolioContent> = {
  en: {
    nav: { about: 'About', work: 'Projects', stack: 'Stack', contact: 'Contact', cv: 'Download CV' },
    hero: {
      status: 'Open to Software Engineer Internships · 2026',
      greeting: "Hi, I'm",
      name: 'Mai Xuân Sinh',
      role: 'Java Backend & Full-Stack Developer',
      summary:
        'Software Engineering student at FPT University HCMC. I turn messy real-world workflows into reliable web systems: clean Spring Boot & TypeScript APIs, solid relational schemas, and practical AI with safe fallbacks.',
      ctaWork: 'View projects',
      ctaCv: 'Download CV',
      ctaGithub: 'GitHub',
      spec: [
        { k: 'Role', v: 'Software Engineer Intern' },
        { k: 'Focus', v: 'Java Backend · Full-Stack' },
        { k: 'Core', v: 'Java, Spring Boot, TypeScript, React' },
        { k: 'Data', v: 'PostgreSQL, MySQL, Flyway' },
        { k: 'School', v: 'FPT University HCMC, 2024–2028' },
        { k: 'Based in', v: 'Ho Chi Minh City, Vietnam' },
      ],
    },
    stats: [
      { value: '3.30/4.0', label: 'GPA · Consecutive honor student' },
      { value: '5', label: 'Shipped projects · 4 live demos' },
      { value: '≥95%', label: 'CI test-coverage gate (Nexus)' },
      { value: '3', label: 'Completed specializations' },
    ],
    about: {
      eyebrow: 'About me',
      title: 'Backend-first mindset, full-stack ownership.',
      cards: [
        {
          title: 'Who I am',
          body: 'An FPT University Software Engineering undergraduate (2024–2028) with strong OOP, data-structure and relational-modelling foundations, now building across Java and TypeScript.',
          tags: ['Honor student', 'Grade A in OOP'],
        },
        {
          title: 'How I engineer',
          body: 'Layered services (Controller → Service → Repository), contract-first APIs with OpenAPI, versioned Flyway migrations, role-based security and automated quality gates.',
          tags: ['OpenAPI', 'Flyway', 'RBAC', 'CI gates'],
        },
        {
          title: 'Team experience',
          body: 'Shipped with 3–4 person teams through Git PR workflows and code review: payments, QR check-in, contract-first integration, cloud deployment and a fintech contest entry.',
          tags: ['Agile', 'Code review', 'Cloud ops'],
        },
        {
          title: 'Practical AI',
          body: 'I use LLMs where they help and keep decisions deterministic: Vector RAG grounded on real docs, structured Gemini output, guardrails and rule-based fallbacks.',
          tags: ['Vector RAG', 'Gemini', 'Guardrails'],
        },
      ],
    },
    work: {
      eyebrow: 'Selected work',
      title: 'Projects I built and shipped.',
      subtitle: 'Open any card for the full case study: the problem, what was built, the engineering decisions and what I learned.',
      featured: 'Featured',
      caseStudy: 'Case study',
      live: 'Live demo',
      close: 'Close',
      stackLabel: 'Tech stack',
      galleryLabel: 'Screenshots',
    },
    projects: {
      'momo-mira': {
        tagline: 'AI payment co-pilot & anti-scam shield',
        context: 'MoMo Tech Contest 2026 · Team VeryHuman (3 members)',
        role: 'Full-Stack Developer',
        summary:
          'A dual-surface fintech workspace: a wallet (/app) that checks the recipient and warns about scams within 10 seconds before the Confirm button, plus a Fraud/SecOps console (/admin) synced with it in real time.',
        metrics: [
          { value: '<10s', label: 'Pre-transfer risk check' },
          { value: '0%', label: 'False alarms on 150 legit transfers' },
          { value: '103', label: 'Automated tests · 300 risk scenarios' },
        ],
        captions: [
          'Pitch landing page: “10 seconds before money leaves the wallet”.',
          'Transfer confirmation: MIRA flags an impersonation scam with evidence.',
          '15-second cooling lock before a high-risk transfer can proceed.',
          'Safe recipient: verified account, no friction for the user.',
          'Risk Ops console: account monitoring, SIMO blacklist, reports & audit log.',
        ],
        story: [
          {
            heading: 'The problem',
            points: [
              'Scammers impersonate police, officials or delivery staff and push victims to transfer into “holding accounts” or mule wallets.',
              'Victims usually realise only after the money has left, and risk teams lack a live feedback loop from user reports.',
            ],
          },
          {
            heading: 'What we built',
            points: [
              'Wallet surface (/app): recipient verification, impersonation / name-mismatch / mule-account / SIMO-blacklist detection and a 15-second cooling lock right before Confirm.',
              'MIRA assistant: natural chat & voice payment commands, plus scanning of suspicious messages and links.',
              'Risk Ops console (/admin): 3-role RBAC (Security Admin, Risk Analyst, Support Agent), blacklist/whitelist synced back to the wallet, community reports and an audit log.',
            ],
          },
          {
            heading: 'Engineering decisions',
            points: [
              'Hybrid AI core: a deterministic TypeScript risk engine scores 0–100 in under 10 ms; Gemini only explains the evidence, with a rule-based fallback in under 50 ms.',
              'Input/output guardrails against prompt injection, PII and API-key masking, HMAC session cookies.',
              'Dual-store sync (localStorage + BroadcastChannel + server API) keeps /app and /admin consistent even on serverless hosting.',
            ],
          },
          {
            heading: 'What I learned',
            points: [
              'Let rules make the decision and let the LLM explain it: no hallucinated verdicts on people’s money.',
              'Encode fraud and legitimate scenarios as test fixtures so every rule change is measured against both.',
            ],
          },
        ],
      },
      'nexus-sports-center': {
        tagline: 'Multi-role sports-center ERP with an Agentic RAG assistant',
        context: 'SWP391 team project · Team of 4',
        role: 'Full-Stack Developer · Core workflows owner',
        summary:
          'An end-to-end operations platform for Managers, Receptionists, Coaches and Members: conflict-free scheduling, multi-gateway payments, QR check-in and a RAG assistant that can act inside chat.',
        metrics: [
          { value: '4', label: 'Roles + public guest site' },
          { value: 'V1→V36', label: 'Flyway migrations' },
          { value: '≥95%', label: 'Coverage gate in CI' },
        ],
        captions: [
          'Nexus AI (RAG) cites policy docs and lets members enrol directly in chat.',
          'Receptionist check-in desk with real-time attendance and package verification.',
          'Member QR pass scanner: webcam, image upload or manual pass code.',
          'Bilingual (EN/VI) member-facing storefront for packages and schedules.',
        ],
        story: [
          {
            heading: 'The problem',
            points: [
              'Double-booked rooms and overlapping coach slots.',
              'Front-desk queues from manual attendance and bank-transfer verification.',
              'No self-service rules for cancellation, refunds or class swaps.',
            ],
          },
          {
            heading: 'My role',
            points: [
              'Core developer bridging Spring Boot REST APIs with the React frontend.',
              'Built the QR check-in passes & scanner desk, checkout/voucher guards, full-refund course cancellation and the 3-way schedule conflict lock.',
              'Enforced role-based security across reschedule, transfer (24-hour rule) and support workflows.',
            ],
          },
          {
            heading: 'Engineering decisions',
            points: [
              '3-way conflict detection locking Coach × Room × Member across recurring weekly series.',
              'PayOS / VietQR / VNPay / MoMo flows that isolate pending checkouts from active carts.',
              'Custom Vector RAG (cosine search) grounding Gemini answers on the club’s policy documents.',
              'Docker Compose + Caddy auto-HTTPS deployment, with JaCoCo coverage gates in GitHub Actions.',
            ],
          },
          {
            heading: 'What I learned',
            points: [
              'Preventing voucher and payment race conditions when users open several checkout tabs.',
              'Evolving a shared MySQL schema through 36 sequential Flyway migrations without breaking teammates’ branches.',
              'Designing retrieval and deterministic parsers so AI assists real actions instead of inventing rules.',
            ],
          },
        ],
      },
      'go-with-bae': {
        tagline: 'Contract-first date-spot discovery platform',
        context: 'Team project · Spring Boot 4 / Java 21',
        role: 'Backend, Integration & UI',
        summary:
          'Couples discover venues by area, budget and mood, shortlist together and vote on a plan. One OpenAPI contract drives both the Spring Boot backend and the typed React client.',
        metrics: [
          { value: '1', label: 'OpenAPI contract for FE + BE' },
          { value: '41', label: 'PostgreSQL tables via Flyway' },
          { value: '35', label: 'Functional requirements in the contract' },
        ],
        captions: [
          'Home: “The perfect date, all it takes is GoWithBae”, with search and themed categories.',
          'Mobile layout with bottom navigation, built for planning on the go.',
          'Trending venues with price, area and tags, plus the “Let GoWithBae decide” matcher.',
        ],
        story: [
          {
            heading: 'The problem',
            points: [
              'Couples waste time scrolling scattered reviews to find venues that fit budget, area and vibe.',
              'Planning over chat lacks shared shortlists, structured voting and reminders.',
            ],
          },
          {
            heading: 'My role',
            points: [
              'Owned collaborative voting, date-plan scheduling (.ics export & reminders) and venue support/reporting with authenticated attachments.',
              'Designed PostgreSQL schemas on Supabase, integrated teammates’ modules and configured production deployment.',
            ],
          },
          {
            heading: 'Engineering decisions',
            points: [
              'A single openapi.yaml generates Spring Boot delegate interfaces and typed openapi-fetch clients for React 19.',
              'Flyway-managed schema with Row-Level Security on Supabase; integration tests run against real Postgres.',
              'Backend on Render, frontend on Vercel with rewrite proxy rules for clean, CORS-free routing.',
            ],
          },
          {
            heading: 'What I learned',
            points: [
              'A strict API contract lets frontend and backend work in parallel without payload mismatches.',
              'Connection pooling, environment secrets and production configuration on managed cloud services.',
            ],
          },
        ],
      },
      'dev-tech-radar': {
        tagline: 'Autonomous daily AI news pipeline',
        context: 'Personal project · Creator & maintainer',
        role: 'Solo developer',
        summary:
          'Every morning at 07:00 (ICT) GitHub Actions collects trending repos, Hacker News, Hugging Face papers and Reddit, summarises them in Vietnamese with Gemini and delivers a digest to Telegram, at zero cost.',
        metrics: [
          { value: '07:00', label: 'Daily cron via GitHub Actions' },
          { value: '4+', label: 'Sources with fallbacks' },
          { value: '$0', label: 'Running cost' },
        ],
        captions: [],
        story: [
          {
            heading: 'The problem',
            points: [
              'Keeping up with tech news means checking many sites every day, mostly in English and full of repeats.',
            ],
          },
          {
            heading: 'What I built',
            points: [
              'Pluggable sources (GitHub Search, HN Algolia → Firebase fallback, Hugging Face Daily Papers, Reddit JSON → RSS fallback) behind one NewsSource interface.',
              'Gemini returns structured JSON in Vietnamese: what it is and why it matters for developers.',
              'Telegram delivery with full HTML escaping and smart chunking under the 4,096-character limit.',
            ],
          },
          {
            heading: 'Engineering decisions',
            points: [
              'Per-source fault isolation: one blocked source never stops the digest.',
              'URL normalisation (strip utm_*, trailing slashes) and an auto-committed sent_history.json prevent duplicates.',
              'Dry-run mode and Vitest unit tests for safe local iteration.',
            ],
          },
        ],
      },
      'van-gogh-starry-night': {
        tagline: 'Immersive WebGL & GSAP tribute',
        context: 'Personal creative-coding project',
        role: 'Solo developer',
        summary:
          'A scroll-driven journey through Vincent van Gogh’s paintings, life and legacy, with custom shader transitions, particle choreography and an ambient soundtrack.',
        metrics: [
          { value: '12', label: 'Paintings in the virtual museum' },
          { value: 'GLSL', label: 'Custom shader transitions' },
          { value: 'GSAP', label: 'Scroll choreography' },
        ],
        captions: [
          'Opening scene: animated Starry Night sky and title typography.',
          '“Twelve windows into Vincent”: the virtual museum gallery.',
        ],
        story: [
          {
            heading: 'What it is',
            points: [
              'An interactive tribute that turns a biography into a museum walk: paintings, life chapters, legacy and an epilogue.',
            ],
          },
          {
            heading: 'How it is built',
            points: [
              'Three.js / WebGL scenes with custom GLSL shader transitions between paintings.',
              'GSAP scroll-triggered choreography, particles and an optional ambient soundtrack.',
              'A loading pipeline that preloads textures and audio before the experience starts.',
            ],
          },
        ],
      },
    },
    stack: {
      eyebrow: 'Toolbox',
      title: 'Technologies I work with.',
      groups: [
        { title: 'Backend', note: 'Primary focus', items: ['Java (Core, OOP, 17/21)', 'Spring Boot', 'Spring Security · JWT', 'JPA / Hibernate', 'REST · OpenAPI 3.0', 'Node.js · Express', 'Maven'] },
        { title: 'Frontend', note: 'Full-stack', items: ['TypeScript', 'React 19', 'Next.js', 'Redux', 'Tailwind CSS', 'Three.js · GSAP'] },
        { title: 'Data', note: 'Schema first', items: ['PostgreSQL · Supabase', 'MySQL', 'SQL Server', 'SQLite', 'Flyway migrations'] },
        { title: 'AI', note: 'With fallbacks', items: ['Gemini API', 'Vector RAG', 'Structured output', 'Guardrails'] },
        { title: 'Quality & DevOps', note: 'Ship safely', items: ['JUnit 5 · JaCoCo', 'Vitest', 'Playwright', 'SonarQube', 'Docker', 'GitHub Actions', 'Vercel · Render'] },
      ],
    },
    journey: {
      eyebrow: 'Education',
      title: 'Learning in public, one shipped project at a time.',
      eduTitle: 'FPT University HCMC',
      eduMeta: 'B.S. Software Engineering · 2024 – 2028 · GPA 3.30 / 4.0',
      honors: ['Consecutive honor student across semesters', 'Grade A in Object-Oriented Programming modules', 'MoMo Tech Contest 2026 participant'],
      certsTitle: 'Certifications',
      certs: [
        { title: 'Object-Oriented Programming in Java Specialization', issuer: 'Coursera' },
        { title: 'Data Structures and Algorithms', issuer: 'UC San Diego' },
        { title: 'Generative AI in Software Development', issuer: 'Amazon' },
      ],
      langTitle: 'Languages',
      langs: 'Vietnamese (native) · English (intermediate, comfortable with technical docs)',
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's build something reliable together.",
      body: "I'm looking for a Software Engineer internship in Java Backend or Full-Stack development. The fastest way to reach me is email.",
      copy: 'Copy email',
      copied: 'Copied!',
      email: 'Send email',
      location: 'Thu Duc, Ho Chi Minh City, Vietnam',
    },
    footer: 'Designed & built by Mai Xuân Sinh with React, TypeScript and Vite.',
  },

  vi: {
    nav: { about: 'Giới thiệu', work: 'Dự án', stack: 'Công nghệ', contact: 'Liên hệ', cv: 'Tải CV' },
    hero: {
      status: 'Đang tìm vị trí Thực tập Kỹ sư Phần mềm · 2026',
      greeting: 'Xin chào, mình là',
      name: 'Mai Xuân Sinh',
      role: 'Lập trình viên Java Backend & Full-Stack',
      summary:
        'Sinh viên Kỹ thuật Phần mềm Đại học FPT TP.HCM. Mình biến những quy trình rối rắm ngoài đời thực thành hệ thống web đáng tin cậy: API Spring Boot & TypeScript gọn gàng, CSDL quan hệ chặt chẽ và AI thực tế có cơ chế dự phòng an toàn.',
      ctaWork: 'Xem dự án',
      ctaCv: 'Tải CV',
      ctaGithub: 'GitHub',
      spec: [
        { k: 'Vị trí', v: 'Thực tập Kỹ sư Phần mềm' },
        { k: 'Hướng', v: 'Java Backend · Full-Stack' },
        { k: 'Cốt lõi', v: 'Java, Spring Boot, TypeScript, React' },
        { k: 'Dữ liệu', v: 'PostgreSQL, MySQL, Flyway' },
        { k: 'Trường', v: 'Đại học FPT TP.HCM, 2024–2028' },
        { k: 'Nơi ở', v: 'TP. Hồ Chí Minh, Việt Nam' },
      ],
    },
    stats: [
      { value: '3.30/4.0', label: 'GPA · Sinh viên giỏi liên tiếp' },
      { value: '5', label: 'Dự án đã hoàn thiện · 4 bản demo' },
      { value: '≥95%', label: 'Ngưỡng test coverage trong CI (Nexus)' },
      { value: '3', label: 'Chứng chỉ chuyên môn' },
    ],
    about: {
      eyebrow: 'Về mình',
      title: 'Tư duy Backend vững, làm chủ toàn bộ luồng.',
      cards: [
        {
          title: 'Mình là ai',
          body: 'Sinh viên Kỹ thuật Phần mềm Đại học FPT (2024–2028), nền tảng vững về OOP, cấu trúc dữ liệu và thiết kế CSDL quan hệ; hiện phát triển cả Java lẫn TypeScript.',
          tags: ['SV giỏi liên tiếp', 'Điểm A môn OOP'],
        },
        {
          title: 'Cách mình làm',
          body: 'Kiến trúc phân tầng (Controller → Service → Repository), API contract-first với OpenAPI, quản lý phiên bản DB bằng Flyway, phân quyền theo vai trò và kiểm định chất lượng tự động.',
          tags: ['OpenAPI', 'Flyway', 'RBAC', 'CI gate'],
        },
        {
          title: 'Làm việc nhóm',
          body: 'Phát triển cùng nhóm 3–4 người qua quy trình Pull Request và code review: thanh toán, check-in QR, tích hợp contract-first, triển khai cloud và một bài dự thi fintech.',
          tags: ['Agile', 'Code review', 'Cloud'],
        },
        {
          title: 'AI thực tế',
          body: 'Dùng LLM đúng chỗ, giữ phần quyết định có tính xác định: Vector RAG bám tài liệu thật, Gemini trả về dữ liệu có cấu trúc, guardrails và cơ chế dự phòng theo luật.',
          tags: ['Vector RAG', 'Gemini', 'Guardrails'],
        },
      ],
    },
    work: {
      eyebrow: 'Dự án tiêu biểu',
      title: 'Những sản phẩm mình đã xây dựng.',
      subtitle: 'Bấm vào thẻ bất kỳ để xem chi tiết: bài toán, giải pháp, quyết định kỹ thuật và bài học rút ra.',
      featured: 'Nổi bật',
      caseStudy: 'Xem chi tiết',
      live: 'Bản demo',
      close: 'Đóng',
      stackLabel: 'Công nghệ',
      galleryLabel: 'Ảnh chụp màn hình',
    },
    projects: {
      'momo-mira': {
        tagline: 'Trợ lý thanh toán AI & lá chắn chống lừa đảo',
        context: 'MoMo Tech Contest 2026 · Team VeryHuman (3 thành viên)',
        role: 'Full-Stack Developer',
        summary:
          'Không gian làm việc fintech hai mặt: Ví (/app) kiểm tra người nhận và cảnh báo lừa đảo trong 10 giây ngay trước nút Xác nhận, cùng bảng điều phối Fraud/SecOps (/admin) đồng bộ theo thời gian thực.',
        metrics: [
          { value: '<10s', label: 'Kiểm tra rủi ro trước khi chuyển' },
          { value: '0%', label: 'Báo nhầm trên 150 giao dịch hợp lệ' },
          { value: '103', label: 'Test tự động · 300 kịch bản rủi ro' },
        ],
        captions: [
          'Trang giới thiệu: “10 giây trước khi tiền rời ví”.',
          'Màn hình xác nhận: MIRA phát hiện mạo danh cơ quan kèm bằng chứng.',
          'Khóa chờ 15 giây trước giao dịch rủi ro cao.',
          'Người nhận an toàn: xác thực xong, không làm phiền người dùng.',
          'Bảng Risk Ops: giám sát tài khoản, Blacklist SIMO, báo cáo & nhật ký audit.',
        ],
        story: [
          {
            heading: 'Bài toán',
            points: [
              'Kẻ gian mạo danh công an, cơ quan nhà nước hay shipper, dụ nạn nhân chuyển tiền vào “tài khoản tạm giữ” hoặc ví trung gian.',
              'Nạn nhân thường chỉ nhận ra khi tiền đã đi, còn đội rủi ro thiếu kênh phản hồi trực tiếp từ báo cáo người dùng.',
            ],
          },
          {
            heading: 'Sản phẩm của đội',
            points: [
              'Ví (/app): xác thực người nhận, phát hiện mạo danh / lệch tên / ví gom tiền / Blacklist SIMO và khóa chờ 15 giây ngay trước nút Xác nhận.',
              'Trợ lý MIRA: ra lệnh chuyển tiền tự nhiên bằng chat & giọng nói, quét tin nhắn và đường link lừa đảo.',
              'Bảng Risk Ops (/admin): RBAC 3 vai trò (Security Admin, Risk Analyst, Support Agent), Blacklist/Whitelist đồng bộ ngược về ví, báo cáo cộng đồng và nhật ký audit.',
            ],
          },
          {
            heading: 'Quyết định kỹ thuật',
            points: [
              'Lõi AI lai: Risk Engine TypeScript xác định chấm điểm 0–100 dưới 10 ms; Gemini chỉ diễn giải bằng chứng, có fallback theo luật dưới 50 ms.',
              'Guardrails đầu vào/đầu ra chống prompt injection, che PII & API key, session cookie ký HMAC.',
              'Đồng bộ hai kho (localStorage + BroadcastChannel + Server API) giữ /app và /admin nhất quán kể cả trên serverless.',
            ],
          },
          {
            heading: 'Bài học',
            points: [
              'Để luật ra quyết định, để LLM giải thích: không có phán quyết “ảo giác” trên tiền của người dùng.',
              'Mã hóa kịch bản lừa đảo và hợp lệ thành bộ test để mọi thay đổi luật đều được đo trên cả hai phía.',
            ],
          },
        ],
      },
      'nexus-sports-center': {
        tagline: 'ERP trung tâm thể thao đa vai trò với trợ lý Agentic RAG',
        context: 'Đồ án SWP391 · Nhóm 4 người',
        role: 'Full-Stack Developer · Phụ trách nghiệp vụ lõi',
        summary:
          'Nền tảng vận hành trọn vẹn cho Quản lý, Lễ tân, HLV và Hội viên: xếp lịch không trùng, thanh toán đa cổng, check-in QR và trợ lý RAG thao tác ngay trong khung chat.',
        metrics: [
          { value: '4', label: 'Vai trò + trang khách vãng lai' },
          { value: 'V1→V36', label: 'Flyway migrations' },
          { value: '≥95%', label: 'Ngưỡng coverage trong CI' },
        ],
        captions: [
          'Nexus AI (RAG) trích dẫn nội quy và cho phép đăng ký lớp ngay trong chat.',
          'Quầy check-in lễ tân: theo dõi ra/vào và kiểm tra gói tập tức thì.',
          'Quét thẻ QR hội viên bằng webcam, tải ảnh hoặc nhập mã dự phòng.',
          'Trang chủ song ngữ (EN/VI) giới thiệu gói tập và lịch học.',
        ],
        story: [
          {
            heading: 'Bài toán',
            points: [
              'Trùng phòng tập và chồng chéo ca dạy của huấn luyện viên.',
              'Ùn tắc quầy lễ tân vì điểm danh và đối soát chuyển khoản thủ công.',
              'Không có cơ chế tự phục vụ cho hủy lớp, hoàn tiền hay đổi buổi.',
            ],
          },
          {
            heading: 'Vai trò của mình',
            points: [
              'Thành viên nòng cốt, kết nối REST API Spring Boot với giao diện React.',
              'Trực tiếp xây dựng thẻ & quầy quét QR check-in, chặn lỗi giỏ hàng/voucher, hủy khóa học hoàn 100% và khóa chống trùng lịch 3 chiều.',
              'Phân quyền bảo mật cho đổi lịch dạy, chuyển nhượng gói tập (quy tắc 24h) và xử lý yêu cầu hỗ trợ.',
            ],
          },
          {
            heading: 'Quyết định kỹ thuật',
            points: [
              'Kiểm tra trùng lịch 3 chiều khóa đồng thời HLV × Phòng × Học viên cho cả chuỗi lớp lặp hàng tuần.',
              'Luồng PayOS / VietQR / VNPay / MoMo tách đơn chờ thanh toán khỏi giỏ hàng mới để chống trùng đơn.',
              'Vector RAG tự xây (cosine search) giúp Gemini trả lời bám sát tài liệu chính sách của trung tâm.',
              'Triển khai Docker Compose + Caddy auto-HTTPS, ngưỡng coverage JaCoCo trong GitHub Actions.',
            ],
          },
          {
            heading: 'Bài học',
            points: [
              'Xử lý race-condition khi áp voucher và thanh toán lúc người dùng mở nhiều tab.',
              'Quản lý an toàn 36 bản migration Flyway khi nhiều thành viên cùng sửa database.',
              'Thiết kế truy xuất và parser xác định để AI hỗ trợ nghiệp vụ thật, không bịa quy định.',
            ],
          },
        ],
      },
      'go-with-bae': {
        tagline: 'Nền tảng gợi ý địa điểm hẹn hò theo chuẩn contract-first',
        context: 'Dự án nhóm · Spring Boot 4 / Java 21',
        role: 'Backend, Tích hợp & UI',
        summary:
          'Các cặp đôi tìm địa điểm theo khu vực, ngân sách, không khí, cùng lập danh sách và bỏ phiếu chốt lịch. Một file OpenAPI duy nhất sinh code cho cả backend Spring Boot lẫn client React.',
        metrics: [
          { value: '1', label: 'OpenAPI contract cho FE + BE' },
          { value: '41', label: 'Bảng PostgreSQL qua Flyway' },
          { value: '35', label: 'Yêu cầu chức năng trong contract' },
        ],
        captions: [
          'Trang chủ: “Buổi hẹn hoàn hảo chỉ cần GoWithBae”, kèm tìm kiếm và gợi ý theo chủ đề.',
          'Giao diện mobile với thanh điều hướng dưới, tiện lên kế hoạch mọi lúc.',
          'Địa điểm đang hot kèm giá, khu vực, nhãn và tính năng “Để GoWithBae quyết giúp”.',
        ],
        story: [
          {
            heading: 'Bài toán',
            points: [
              'Các cặp đôi mất nhiều thời gian lướt review rời rạc để tìm quán hợp ngân sách, khu vực và không gian.',
              'Rủ nhau qua tin nhắn thiếu danh sách chung, bỏ phiếu có cấu trúc và nhắc lịch.',
            ],
          },
          {
            heading: 'Vai trò của mình',
            points: [
              'Phụ trách bỏ phiếu chọn địa điểm chung, lập kế hoạch hẹn (xuất .ics & nhắc lịch) và hỗ trợ/báo cáo kèm tệp đính kèm có xác thực.',
              'Thiết kế schema PostgreSQL trên Supabase, tích hợp module giữa các thành viên và cấu hình triển khai production.',
            ],
          },
          {
            heading: 'Quyết định kỹ thuật',
            points: [
              'Một file openapi.yaml sinh delegate interface cho Spring Boot và client openapi-fetch có kiểu cho React 19.',
              'Schema quản lý bằng Flyway, bật Row-Level Security trên Supabase; integration test chạy trên Postgres thật.',
              'Backend trên Render, frontend trên Vercel với rewrite proxy, gọi API gọn gàng không lỗi CORS.',
            ],
          },
          {
            heading: 'Bài học',
            points: [
              'Contract API chặt chẽ giúp FE và BE code song song mà không lệch cấu trúc JSON.',
              'Connection pooling, bảo mật biến môi trường và cấu hình production trên dịch vụ cloud.',
            ],
          },
        ],
      },
      'dev-tech-radar': {
        tagline: 'Pipeline tin công nghệ tự động mỗi ngày',
        context: 'Dự án cá nhân · Tác giả & duy trì',
        role: 'Tự phát triển',
        summary:
          'Đúng 07:00 sáng mỗi ngày, GitHub Actions gom repo đang hot, Hacker News, paper Hugging Face và Reddit, tóm tắt bằng tiếng Việt qua Gemini rồi gửi bản tin về Telegram, hoàn toàn miễn phí.',
        metrics: [
          { value: '07:00', label: 'Chạy hằng ngày bằng GitHub Actions' },
          { value: '4+', label: 'Nguồn tin có dự phòng' },
          { value: '$0', label: 'Chi phí vận hành' },
        ],
        captions: [],
        story: [
          {
            heading: 'Bài toán',
            points: ['Theo dõi tin công nghệ nghĩa là mỗi ngày phải lướt nhiều trang, phần lớn bằng tiếng Anh và trùng lặp.'],
          },
          {
            heading: 'Mình đã xây dựng',
            points: [
              'Các nguồn tin dạng plugin (GitHub Search, HN Algolia → fallback Firebase, Hugging Face Daily Papers, Reddit JSON → fallback RSS) chung một interface NewsSource.',
              'Gemini trả về JSON có cấu trúc bằng tiếng Việt: nó là gì và vì sao dev nên quan tâm.',
              'Gửi Telegram với escape HTML đầy đủ và tự chia tin dưới giới hạn 4.096 ký tự.',
            ],
          },
          {
            heading: 'Quyết định kỹ thuật',
            points: [
              'Cô lập lỗi từng nguồn: một nguồn bị chặn không làm hỏng cả bản tin.',
              'Chuẩn hóa URL (bỏ utm_*, dấu / cuối) và tự commit sent_history.json để không gửi trùng.',
              'Chế độ dry-run và unit test Vitest để thử nghiệm an toàn trên máy.',
            ],
          },
        ],
      },
      'van-gogh-starry-night': {
        tagline: 'Trang tưởng niệm tương tác bằng WebGL & GSAP',
        context: 'Dự án creative coding cá nhân',
        role: 'Tự phát triển',
        summary:
          'Hành trình cuộn trang qua tranh, cuộc đời và di sản của Vincent van Gogh, với hiệu ứng chuyển cảnh shader tự viết, hạt chuyển động và nhạc nền.',
        metrics: [
          { value: '12', label: 'Bức tranh trong bảo tàng ảo' },
          { value: 'GLSL', label: 'Shader chuyển cảnh tự viết' },
          { value: 'GSAP', label: 'Dàn dựng theo cuộn trang' },
        ],
        captions: [
          'Cảnh mở đầu: bầu trời Starry Night chuyển động cùng typography.',
          '“Twelve windows into Vincent”: phòng tranh trong bảo tàng ảo.',
        ],
        story: [
          {
            heading: 'Dự án là gì',
            points: ['Một trang tưởng niệm tương tác biến tiểu sử thành chuyến dạo bảo tàng: tranh, các chặng đời, di sản và lời kết.'],
          },
          {
            heading: 'Cách xây dựng',
            points: [
              'Cảnh Three.js / WebGL với shader GLSL tự viết để chuyển giữa các bức tranh.',
              'GSAP điều khiển chuyển động theo cuộn trang, hiệu ứng hạt và nhạc nền tùy chọn.',
              'Màn hình tải trước texture và âm thanh trước khi trải nghiệm bắt đầu.',
            ],
          },
        ],
      },
    },
    stack: {
      eyebrow: 'Công cụ',
      title: 'Công nghệ mình sử dụng.',
      groups: [
        { title: 'Backend', note: 'Trọng tâm', items: ['Java (Core, OOP, 17/21)', 'Spring Boot', 'Spring Security · JWT', 'JPA / Hibernate', 'REST · OpenAPI 3.0', 'Node.js · Express', 'Maven'] },
        { title: 'Frontend', note: 'Full-stack', items: ['TypeScript', 'React 19', 'Next.js', 'Redux', 'Tailwind CSS', 'Three.js · GSAP'] },
        { title: 'Dữ liệu', note: 'Schema trước', items: ['PostgreSQL · Supabase', 'MySQL', 'SQL Server', 'SQLite', 'Flyway migrations'] },
        { title: 'AI', note: 'Luôn có dự phòng', items: ['Gemini API', 'Vector RAG', 'Structured output', 'Guardrails'] },
        { title: 'Chất lượng & DevOps', note: 'Ship an toàn', items: ['JUnit 5 · JaCoCo', 'Vitest', 'Playwright', 'SonarQube', 'Docker', 'GitHub Actions', 'Vercel · Render'] },
      ],
    },
    journey: {
      eyebrow: 'Học vấn',
      title: 'Học qua từng sản phẩm được đưa vào sử dụng.',
      eduTitle: 'Đại học FPT TP.HCM',
      eduMeta: 'Kỹ thuật Phần mềm · 2024 – 2028 · GPA 3.30 / 4.0',
      honors: ['Sinh viên giỏi liên tiếp qua các học kỳ', 'Điểm A các học phần Lập trình Hướng đối tượng', 'Tham gia MoMo Tech Contest 2026'],
      certsTitle: 'Chứng chỉ',
      certs: [
        { title: 'Object-Oriented Programming in Java Specialization', issuer: 'Coursera' },
        { title: 'Data Structures and Algorithms', issuer: 'UC San Diego' },
        { title: 'Generative AI in Software Development', issuer: 'Amazon' },
      ],
      langTitle: 'Ngoại ngữ',
      langs: 'Tiếng Việt (bản ngữ) · Tiếng Anh (trung cấp, đọc tốt tài liệu kỹ thuật)',
    },
    contact: {
      eyebrow: 'Liên hệ',
      title: 'Cùng xây dựng thứ gì đó đáng tin cậy nhé.',
      body: 'Mình đang tìm vị trí thực tập Kỹ sư Phần mềm mảng Java Backend hoặc Full-Stack. Cách nhanh nhất để liên hệ là qua email.',
      copy: 'Sao chép email',
      copied: 'Đã sao chép!',
      email: 'Gửi email',
      location: 'Thủ Đức, TP. Hồ Chí Minh, Việt Nam',
    },
    footer: 'Thiết kế & phát triển bởi Mai Xuân Sinh với React, TypeScript và Vite.',
  },
};
