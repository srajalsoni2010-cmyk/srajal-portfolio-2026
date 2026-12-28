/**
 * ============================================================================
 * CENTRAL PORTFOLIO CONFIGURATION — SRAJAL SONI
 * ============================================================================
 * Edit this file to update personal details, availability, projects, skills,
 * internships, achievements, social links, and asset paths without modifying
 * any UI components.
 *
 * Guidelines for keeping content honest & accurate:
 * - Leave `email` blank ("") until you add the exact address from your resume.
 * - Keep incomplete projects with `isDraft: true` so they stay hidden from
 *   the public showcase until verified details are ready.
 * - Place real assets in `client/public/assets/...` matching the paths below.
 * ============================================================================
 */

export const portfolioConfig = {
  identity: {
    name: 'SRAJAL SONI',
    initials: 'SS',
    title: 'Product Engineer | Full-Stack Developer',
    heroRole: 'Product Engineer · Full-Stack Developer',
    tagline: 'From learning the fundamentals to building meaningful digital products.',
    location: 'Jabalpur, India',
    profilePhotoPath: '/assets/images/profile-photo.jpg',
    profilePhotoAlt: 'Portrait of Srajal Soni',
    availability: {
      isAvailable: true,
      label: 'Open to Internships & Full-Stack Roles',
    },
  },

  /**
   * Compact animated code block displayed in the Hero section.
   * Summarizes identity, focus, and discipline concisely.
   */
  heroCodeSnippet: {
    filename: 'srajal.profile.js',
    lines: [
      'const developer = {',
      '  name: "Srajal Soni",',
      '  role: "Product Engineer | Full-Stack Developer",',
      '  education: "B.Tech CSE (2024–2028) · Sem 5 · CGPA 7.85",',
      '  focus: ["Frontend Architecture", "Node.js", "Product Craft"],',
      '  athletics: ["3x National Kabaddi", "State-Level Swimmer"],',
      '  building: "CampusStay & full-stack fundamentals",',
      '};',
    ],
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ],

  about: {
    heading: 'Engineering with discipline, curiosity, and steady craft.',
    paragraphs: [
      'I am a Computer Science & Engineering undergraduate at Shri Ram Institute of Technology, Jabalpur (2024–2028), currently in my 3rd year, 5th semester. My path into software started with learning core programming fundamentals and steadily grew into designing and building end-to-end web applications.',
      'What draws me to full-stack development is the connection between clean user interfaces and dependable backend logic. I enjoy taking an everyday problem, breaking it down into clear data models and APIs, and shaping it into a practical digital product people can actually use.',
      'Outside of code, years of competing as a three-time National-level Kabaddi player and a State-level swimmer shaped how I work: stay calm under pressure, respect consistent daily practice, and keep improving one iteration at a time.',
    ],
    education: {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Shri Ram Institute of Technology, Jabalpur',
      duration: '2024–2028',
      currentYear: '3rd Year, 5th Semester',
      cgpa: '7.85',
    },
    timeline: [
      {
        period: '2024',
        title: 'Foundations in Computer Science',
        description:
          'Started B.Tech in Computer Science & Engineering at SRIT Jabalpur, building core programming and problem-solving fundamentals.',
      },
      {
        period: '2025 — Early 2026',
        title: 'Exploring Web & Full-Stack Systems',
        description:
          'Moved from static HTML/CSS layouts into JavaScript, React.js, Node.js, Express.js, MongoDB, and MySQL while experimenting with real-world ideas.',
      },
      {
        period: 'June — September 2026',
        title: 'Skill India · Virtual Data Analytics Internship',
        description:
          'Completed the Power BI Data Analytics Dashboard Internship in a virtual format, broadening my perspective on structured data and visual reporting.',
      },
      {
        period: 'November — December 2026',
        title: 'InternCircle · Full-Stack Web Development',
        description:
          'Completed a 1-month internship focusing practically on frontend development, with five assigned projects approved by a reviewer.',
      },
      {
        period: 'Present',
        title: 'Building CampusStay & Refining Craft',
        description:
          'Actively developing CampusStay and this editorial portfolio while sharpening full-stack architecture and seeking software engineering opportunities.',
      },
    ],
  },

  /**
   * Projects Data Structure
   * --------------------------------------------------------------------------
   * - Set `isDraft: true` for projects without verified details yet.
   * - Public views only render entries where `isDraft === false`.
   * - Never add fabricated screenshots, metrics, technologies, or URLs.
   */
  projects: [
    {
      id: 'campusstay',
      slug: 'campusstay',
      name: 'CampusStay',
      shortDescription:
        'A deployed Student Hostel Discovery & Management Platform connecting students with verified hostels, PGs, and rental rooms near their colleges.',
      status: 'Live & Deployed',
      isDraft: false,
      category: 'Student Hostel Discovery & Management Platform',
      problemStatement:
        'Students relocating for college often lack a centralized, trustworthy way to discover hostels and PGs near their campus, compare real room availability and distance, or communicate directly with verified property owners without intermediaries.',
      solution:
        'Built a three-role full-stack marketplace (Student, Hostel Owner, Super Admin) with Next.js 15 App Router, TypeScript, and Supabase. Students browse campus-adjacent listings on an interactive Leaflet + OpenStreetMap view and request bookings, owners manage private KYC verification, room tiers, and atomic booking decisions, and admins moderate approvals and audit logs.',
      features: [
        'Three-role access control (Student, Hostel Owner, Super Admin) enforced via Next.js middleware and PostgreSQL Row Level Security',
        'Campus-first property discovery with interactive Leaflet + OpenStreetMap view, Haversine distance sorting, and radius/college filters',
        'Student booking requests with live bed availability, lifecycle timeline, 48-hour cancellation policy, favorites, enquiries, reviews, and complaints',
        'Owner workspace featuring private KYC document uploads, draggable Leaflet pin picker with Nominatim geocoding, room inventory, and Recharts occupancy analytics',
        'Atomic booking acceptance via PostgreSQL RPC (accept_booking) to prevent double-booking',
        'Isolated Super Admin console for KYC signed-URL review, listing moderation, catalog management, and audit logs',
      ],
      technologies: [
        'Next.js 15',
        'React 19',
        'TypeScript',
        'Tailwind CSS',
        'Supabase (PostgreSQL + Auth + Storage)',
        'Leaflet + OpenStreetMap',
        'Zod',
        'React Hook Form',
        'Recharts',
        'Vitest',
      ],
      screenshots: [
        {
          src: '/assets/images/projects/campusstay/campusstay-home.png',
          alt: 'CampusStay landing page with campus search and discovery cards',
          caption: 'Landing page — Campus search bar, quick filters, and verified residence overview',
        },
        {
          src: '/assets/images/projects/campusstay/campusstay-discovery.png',
          alt: 'CampusStay stays discovery interface with multi-criteria filters and split map',
          caption: 'Discovery page (/stays) — College, budget, stay type, gender, and amenity filters',
        },
        {
          src: '/assets/images/projects/campusstay/campusstay-map.png',
          alt: 'CampusStay interactive OpenStreetMap Leaflet view centered on SRIT Jabalpur',
          caption: 'Interactive map view — Leaflet + OpenStreetMap split layout centered on SRIT (Jabalpur)',
        },
      ],
      architecture: {
        summary:
          'Full-stack Next.js App Router architecture backed by Supabase Auth, PostgreSQL with Row Level Security, and Storage.',
        nodes: [
          {
            id: 'client',
            layer: 'Frontend · Next.js 15 / React 19',
            title: 'Discovery UI & Role Dashboards',
            detail:
              'App Router pages for public discovery, Student, Owner, and Admin workflows using Tailwind CSS, Leaflet maps, React Hook Form + Zod, and Recharts.',
          },
          {
            id: 'middleware',
            layer: 'Middleware · src/middleware.ts',
            title: 'Session & Role Guard',
            detail:
              'Refreshes Supabase SSR auth cookies and enforces role-authorized routing across /student, /owner, and /admin prefixes.',
          },
          {
            id: 'api',
            layer: 'Server · Next.js Route Handlers',
            title: 'Validated API Layer (/api/*)',
            detail:
              'Handles Zod input validation, server-side ownership checks, rate-limited Nominatim geocoding proxy, and booking/moderation endpoints.',
          },
          {
            id: 'supabase',
            layer: 'Backend · Supabase Platform',
            title: 'PostgreSQL (RLS), Auth & Storage',
            detail:
              'Normalized schema with Row Level Security, atomic booking RPCs, public property-images bucket, and private owner-documents KYC bucket.',
          },
        ],
      },
      githubUrl: 'https://github.com/srajalsoni2010-cmyk/campusStay',
      liveDemoUrl: 'https://campus-stay-cdmo.vercel.app',
      results:
        'Live & Deployed on Vercel with full source code, SQL migrations, Vitest unit/security test suites on GitHub, and verified UI screenshots.',
    },
    {
      id: 'personal-portfolio',
      slug: 'personal-portfolio',
      name: 'Srajal Soni – Personal Portfolio',
      shortDescription:
        'A full-stack personal portfolio built with React.js, Vite, CSS, Node.js, Express.js, and Nodemailer (Gmail SMTP), deployed with Vercel (frontend) and Render (backend).',
      status: 'Live',
      isDraft: false,
      category: 'Full-Stack Web Application',
      problemStatement:
        'Generic developer templates often rely on inflated claims, hardcoded data, and non-functional contact forms. The goal was to design an honest, fast, recruiter-ready portfolio that separates content configuration from UI components and delivers real contact messages reliably.',
      solution:
        'Built a decoupled React.js + Vite frontend hosted on Vercel and connected via API rewrites to an Express.js backend on Render. All personal, project, skill, certification, and resume entries live in a centralized configuration file, while contact submissions pass server-side validation, honeypot spam checks, rate limiting, and Nodemailer Gmail SMTP delivery.',
      features: [
        'Centralized configuration layer for projects, skills, certifications, and resume assets',
        'Light and Dark theme switcher with localStorage persistence and reduced-motion accessibility support',
        'Interactive case-study pages with system architecture diagrams',
        'Certifications Gallery and compact Resume section with direct view and PDF download',
        'Express contact API with honeypot anti-spam, rate limiting, and Nodemailer Gmail SMTP delivery',
      ],
      technologies: [
        'React.js',
        'Vite',
        'CSS',
        'Node.js',
        'Express.js',
        'Nodemailer',
        'Gmail SMTP',
        'Vercel',
        'Render',
      ],
      screenshots: [],
      architecture: {
        summary:
          'Split production architecture with a React + Vite frontend on Vercel proxying /api requests to an Express.js backend on Render.',
        nodes: [
          {
            id: 'client',
            layer: 'Frontend · Vercel (React + Vite)',
            title: 'Portfolio SPA',
            detail: 'React Router, CSS theme tokens, centralized portfolioConfig.js, and /api rewrite proxy',
          },
          {
            id: 'api',
            layer: 'Backend · Render (Express 5)',
            title: 'Validation & Security Layer',
            detail: 'Helmet headers, CORS origin policy, IP rate limiter, honeypot & field validation',
          },
          {
            id: 'mail',
            layer: 'Email · Nodemailer',
            title: 'Gmail SMTP Delivery',
            detail: 'Authenticated TLS SMTP forwarding validated contact inquiries to inbox',
          },
          {
            id: 'db',
            layer: 'Optional Store · MongoDB',
            title: 'ContactMessage Schema',
            detail: 'Mongoose persistence when MONGODB_URI is configured in environment variables',
          },
        ],
      },
      githubUrl: 'https://github.com/srajalsoni2010-cmyk/srajal-portfolio-2026',
      liveDemoUrl: 'https://srajal-portfolio-2026.vercel.app',
      results:
        'Successfully deployed with the React frontend on Vercel and Express backend on Render, with verified /api/health and /api/contact proxy routing.',
    },
    {
      id: 'codesync-editor',
      slug: 'codesync-editor',
      name: 'CodeSync Editor',
      shortDescription: 'Details to be added.',
      status: 'Draft — Details to be added',
      isDraft: true,
      category: 'Draft',
      problemStatement: '',
      solution: '',
      features: [],
      technologies: [],
      screenshots: [],
      architecture: null,
      githubUrl: '',
      liveDemoUrl: '',
      results: '',
    },
    {
      id: 'todo-list',
      slug: 'todo-list',
      name: 'To-Do List',
      shortDescription: 'Project details and final status to be confirmed.',
      status: 'Draft — Details to be confirmed',
      isDraft: true,
      category: 'Draft',
      problemStatement: '',
      solution: '',
      features: [],
      technologies: [],
      screenshots: [],
      architecture: null,
      githubUrl: '',
      liveDemoUrl: '',
      results: '',
    },
  ],

  skills: [
    {
      category: 'Frontend',
      subtitle: 'Structure, styling, and interactive interfaces',
      items: [
        { name: 'HTML', iconKey: 'html', note: 'Semantic markup & accessibility' },
        { name: 'CSS', iconKey: 'css', note: 'Responsive layouts & grid systems' },
        { name: 'JavaScript', iconKey: 'javascript', note: 'ES6+ & client logic' },
        { name: 'React.js', iconKey: 'react', note: 'Component architecture & hooks' },
        { name: 'Tailwind CSS', iconKey: 'tailwind', note: 'Utility-first design systems' },
      ],
    },
    {
      category: 'Backend',
      subtitle: 'Server logic, APIs, and scripting',
      items: [
        { name: 'Node.js', iconKey: 'nodejs', note: 'Server-side JavaScript runtime' },
        { name: 'Express.js', iconKey: 'express', note: 'Routing, middleware & REST services' },
        { name: 'Python', iconKey: 'python', note: 'General programming & scripting' },
        { name: 'REST APIs', iconKey: 'api', note: 'Structured request/response design' },
      ],
    },
    {
      category: 'Database',
      subtitle: 'Document and relational data modeling',
      items: [
        { name: 'MongoDB', iconKey: 'mongodb', note: 'Document-oriented persistence' },
        { name: 'MySQL', iconKey: 'mysql', note: 'Relational schemas & SQL queries' },
      ],
    },
    {
      category: 'Tools',
      subtitle: 'Version control and modern engineering environments',
      items: [
        { name: 'Git', iconKey: 'git', note: 'Branching & version history' },
        { name: 'GitHub', iconKey: 'github', note: 'Repositories & collaboration' },
        { name: 'VS Code', iconKey: 'vscode', note: 'Primary code editor' },
        { name: 'Antigravity', iconKey: 'antigravity', note: 'Agentic development workspace' },
        { name: 'Replit', iconKey: 'replit', note: 'Cloud prototyping & sandboxes' },
        { name: 'Cursor', iconKey: 'cursor', note: 'AI-assisted code editing' },
      ],
    },
  ],

  experience: [
    {
      id: 'interncircle',
      organization: 'InternCircle',
      role: 'Full-Stack Web Development Intern',
      duration: '4 November 2026 – 5 December 2026',
      durationBadge: '1 Month',
      mode: 'Internship',
      practicalFocus: 'Frontend development',
      description:
        'Completed a one-month Full-Stack Web Development internship with a practical focus on frontend development. Delivered five assigned projects that were reviewed and approved by a reviewer.',
      highlights: [
        'Practical focus on frontend development workflows and UI implementation',
        'Five assigned projects completed and approved by a reviewer',
        'Completion certificate issued upon successful review',
      ],
      certificate: {
        available: true,
        title: 'InternCircle Completion Certificate',
        filePath: '/assets/certificates/InternCircle_Full_Stack_Web_Development_Certificate.webp',
        fileType: 'image', // 'pdf' or 'image'
        note: 'Five assigned projects approved by a reviewer.',
      },
    },
    {
      id: 'skill-india',
      organization: 'Skill India',
      role: 'Power BI Data Analytics Dashboard Internship',
      duration: 'June 2026 – September 2026',
      durationBadge: '4 Months',
      mode: 'Virtual',
      practicalFocus: 'Power BI Data Analytics',
      description:
        'Completed the Skill India Power BI Data Analytics Dashboard Internship in a virtual format from June 2026 to September 2026.',
      highlights: [
        'Mode: Virtual internship program',
        'Focus area: Power BI Data Analytics Dashboards',
      ],
      certificate: null,
      detailsPendingNote:
        'Additional resume details for this internship will be synced from the final uploaded resume PDF.',
    },
  ],

  achievements: [
    {
      id: 'kabaddi',
      category: 'Athletics · National',
      title: 'National-level Kabaddi Player',
      summary: 'Three-time National-level participation.',
      proofLabel: '3x National Participation',
      iconKey: 'trophy',
    },
    {
      id: 'swimming',
      category: 'Athletics · State',
      title: 'State-level Swimmer',
      summary: 'State-level swimming achievement.',
      proofLabel: 'State-Level Recognition',
      iconKey: 'medal',
    },
    {
      id: 'internship',
      category: 'Engineering · Credential',
      title: 'Internship Achievement',
      summary: 'Full-Stack Web Development Internship with InternCircle completion certificate.',
      proofLabel: 'Certificate Available · 5 Approved Projects',
      iconKey: 'award',
    },
  ],

  certifications: [
    {
      id: 'interncircle-fullstack',
      title: 'Fullstack Web Development — Certificate of Completion',
      issuer: 'InternCircle',
      date: '4 Nov 2026 – 5 Dec 2026 (Issued 5 Dec 2026)',
      duration: '1 Month',
      credentialDetail: '5 assigned projects approved by a reviewer · ID: IC-CERTIFICATE-2026-128172514EBE7545',
      imagePath: '/assets/certificates/InternCircle_Full_Stack_Web_Development_Certificate.webp',
      imageAlt: 'InternCircle Fullstack Web Development Certificate of Completion for Srajal Soni',
    },
    {
      id: 'skill-india-web-developer',
      title: 'Web Developer — Certificate of Participation',
      issuer: 'NASSCOM (IT-ITeS SSC) · Skill India Digital Hub',
      date: 'Completed Sep 12, 2026',
      duration: '1 Hour',
      credentialDetail: 'Online skilling course through Skill India Digital Hub',
      imagePath: '/assets/certificates/Skill_India_Web_Developer_Certificate.webp',
      imageAlt: 'Skill India Digital Hub and NASSCOM Web Developer Certificate for Srajal Soni',
    },
    {
      id: 'skill-india-power-bi',
      title: 'Mastering Power BI: Data Analysis and Dashboard Creation',
      issuer: 'PHN Technology Pvt. Ltd. · Skill India Digital Hub',
      date: 'Completed Sep 12, 2026',
      duration: '3 Hours',
      credentialDetail: 'Online skilling course through Skill India Digital Hub',
      imagePath: '/assets/certificates/Skill_India_Power_BI_Data_Analysis_Certificate.webp',
      imageAlt: 'Skill India Digital Hub and PHN Technology Power BI Certificate for Srajal Soni',
    },
  ],

  resume: {
    filePath: '/assets/resume/Srajal_Soni_Resume.pdf',
    fileName: 'Srajal_Soni_Resume.pdf',
    lastUpdatedLabel: 'Upload your resume PDF to client/public/assets/resume/Srajal_Soni_Resume.pdf',
  },

  contact: {
    /**
     * Add the exact email address from your resume here (e.g. "srajal...@gmail.com").
     * Keeping this empty ("") prevents displaying an unverified address.
     */
    email: '',
    linkedin: 'https://www.linkedin.com/in/srajal-soni-715952346/',
    github: 'https://github.com/srajalsoni2010-cmyk',
  },
};
