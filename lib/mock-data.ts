// ─── Interfaces ───────────────────────────────────────────────────────────────

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Remote" | "Hybrid" | "On-site";
  industry: "Tech" | "NGO" | "Finance" | "Healthcare" | "Media";
  salary: string;
  description: string;
  postedDate: string;
  duration: string;
  isPaid: boolean;
  requirements: string[];
}

export interface Skill {
  name: string;
  level: "beginner" | "intermediate" | "expert";
  category: "Technical" | "Soft Skills" | "Languages";
}

export interface InternshipHistory {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
  skills: string[];
}

export interface Recommendation {
  from: string;
  role: string;
  company: string;
  date: string;
  letter: string;
}

export interface Badge {
  name: string;
  icon: string;
  rarity: "common" | "rare" | "legendary";
  description: string;
}

export interface InternProfile {
  username: string;
  name: string;
  avatar: string;
  title: string;
  location: string;
  bio: string;
  skills: Skill[];
  internships: InternshipHistory[];
  recommendations: Recommendation[];
  badges: Badge[];
  skillCoins: number;
  socialLinks: { linkedin?: string; github?: string; portfolio?: string };
  profileCompletion: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

export interface ShopItem {
  id: string;
  name: string;
  category: "theme" | "badge" | "border" | "layout";
  description: string;
  price: number;
  preview: string;
  rarity: "common" | "rare" | "legendary";
}

// ─── Jobs ─────────────────────────────────────────────────────────────────────

export const jobs: Job[] = [
  {
    id: "job-001",
    title: "Frontend Developer Intern",
    company: "Vercel Labs",
    location: "San Francisco, CA",
    type: "Remote",
    industry: "Tech",
    salary: "$25–$30/hr",
    description:
      "Join our frontend team to build next-generation web experiences using React, Next.js, and TypeScript. You'll work alongside senior engineers on real product features shipped to millions of users.",
    postedDate: "2026-04-14",
    duration: "3-6 months",
    isPaid: true,
    requirements: [
      "Proficiency in React and TypeScript",
      "Familiarity with Next.js and Tailwind CSS",
      "Understanding of REST APIs and async JavaScript",
      "Strong communication skills and team player mindset",
    ],
  },
  {
    id: "job-002",
    title: "Machine Learning Intern",
    company: "Anthropic",
    location: "New York, NY",
    type: "Hybrid",
    industry: "Tech",
    salary: "$35–$45/hr",
    description:
      "Work on cutting-edge AI safety research and help build reliable, interpretable machine learning systems. You'll run experiments, analyze model behavior, and contribute to internal tooling.",
    postedDate: "2026-04-10",
    duration: "6-12 months",
    isPaid: true,
    requirements: [
      "Strong foundation in Python and PyTorch or TensorFlow",
      "Coursework in machine learning or statistics",
      "Experience with Jupyter notebooks and data analysis",
      "Passion for AI safety and responsible AI development",
    ],
  },
  {
    id: "job-003",
    title: "DevOps & Cloud Intern",
    company: "Stripe",
    location: "Dublin, Ireland",
    type: "On-site",
    industry: "Tech",
    salary: "€22–€28/hr",
    description:
      "Support our infrastructure team in managing Kubernetes clusters, CI/CD pipelines, and observability tooling at global scale. Great exposure to production systems handling billions of API calls.",
    postedDate: "2026-04-08",
    duration: "3-6 months",
    isPaid: true,
    requirements: [
      "Familiarity with Docker and Kubernetes basics",
      "Experience with Linux command line",
      "Knowledge of CI/CD concepts (GitHub Actions, Jenkins)",
      "Interest in reliability engineering and observability",
    ],
  },
  {
    id: "job-004",
    title: "Product Design Intern",
    company: "Figma",
    location: "Austin, TX",
    type: "Hybrid",
    industry: "Tech",
    salary: "$28–$32/hr",
    description:
      "Collaborate with our product design team to craft intuitive interfaces for designers worldwide. You'll participate in user research, create wireframes and prototypes, and ship polished UI components.",
    postedDate: "2026-04-12",
    duration: "3-6 months",
    isPaid: true,
    requirements: [
      "Proficiency in Figma for prototyping and design",
      "Portfolio demonstrating UX thinking and visual craft",
      "Understanding of accessibility and design systems",
      "Excellent visual communication skills",
    ],
  },
  {
    id: "job-005",
    title: "Community Outreach Intern",
    company: "UNICEF Innovation",
    location: "Geneva, Switzerland",
    type: "On-site",
    industry: "NGO",
    salary: "Stipend: $800/mo",
    description:
      "Support field programs connecting underserved youth with digital literacy resources. You'll coordinate with local partner organizations, draft reports for donors, and help facilitate community workshops.",
    postedDate: "2026-04-06",
    duration: "6-12 months",
    isPaid: true,
    requirements: [
      "Fluency in English; French or Spanish is a plus",
      "Experience with community organizing or volunteering",
      "Strong written communication and report writing",
      "Passion for international development and equity",
    ],
  },
  {
    id: "job-006",
    title: "Research & Advocacy Intern",
    company: "Amnesty International",
    location: "London, UK",
    type: "Hybrid",
    industry: "NGO",
    salary: "Unpaid (travel covered)",
    description:
      "Assist researchers in documenting human rights violations, analyzing policy documents, and preparing briefings for advocacy campaigns. A meaningful experience for anyone pursuing international law or policy.",
    postedDate: "2026-04-01",
    duration: "1-3 months",
    isPaid: false,
    requirements: [
      "Background in law, political science, or human rights",
      "Analytical research and writing skills",
      "Ability to handle sensitive materials with discretion",
      "Knowledge of international human rights frameworks",
    ],
  },
  {
    id: "job-007",
    title: "Investment Banking Intern",
    company: "Goldman Sachs",
    location: "New York, NY",
    type: "On-site",
    industry: "Finance",
    salary: "$40–$50/hr",
    description:
      "Rotate through M&A and capital markets teams, building financial models, preparing pitch books, and supporting deal execution. Highly competitive program with full-time offer potential.",
    postedDate: "2026-04-05",
    duration: "3-6 months",
    isPaid: true,
    requirements: [
      "Pursuing a degree in Finance, Economics, or related field",
      "Strong Excel and financial modeling fundamentals",
      "Understanding of capital markets and corporate valuation",
      "Exceptional attention to detail and work ethic",
    ],
  },
  {
    id: "job-008",
    title: "FinTech Product Intern",
    company: "Revolut",
    location: "Kraków, Poland",
    type: "Hybrid",
    industry: "Finance",
    salary: "€18–€24/hr",
    description:
      "Help define and ship features for Revolut's consumer app used by 40M+ customers. Work closely with product managers, designers, and engineers to bring new financial tools to life.",
    postedDate: "2026-04-11",
    duration: "3-6 months",
    isPaid: true,
    requirements: [
      "Analytical mindset with SQL or data analysis skills",
      "Experience with product management or business analysis",
      "Curiosity about fintech trends and consumer finance",
      "Comfortable working in a fast-paced agile environment",
    ],
  },
  {
    id: "job-009",
    title: "Clinical Research Intern",
    company: "Mayo Clinic",
    location: "Rochester, MN",
    type: "On-site",
    industry: "Healthcare",
    salary: "$18–$22/hr",
    description:
      "Assist clinical research coordinators in managing oncology trials. Responsibilities include patient data entry, regulatory document preparation, and supporting IRB submissions.",
    postedDate: "2026-04-03",
    duration: "6-12 months",
    isPaid: true,
    requirements: [
      "Pursuing a degree in Biology, Nursing, or Pre-Med",
      "Attention to detail and comfort with medical terminology",
      "Familiarity with HIPAA and research ethics",
      "Strong organizational and time management skills",
    ],
  },
  {
    id: "job-010",
    title: "Health Tech Product Intern",
    company: "Epic Systems",
    location: "Madison, WI",
    type: "On-site",
    industry: "Healthcare",
    salary: "$20–$26/hr",
    description:
      "Work on our electronic health records platform used by 250M+ patient records. You'll assist product teams in improving clinical workflows, usability testing, and writing technical documentation.",
    postedDate: "2026-04-09",
    duration: "3-6 months",
    isPaid: true,
    requirements: [
      "Interest in healthcare IT and clinical workflows",
      "Strong written and verbal communication",
      "Ability to learn proprietary software quickly",
      "Background in informatics, HCI, or healthcare a plus",
    ],
  },
  {
    id: "job-011",
    title: "Digital Content Intern",
    company: "The Atlantic",
    location: "Washington, DC",
    type: "Hybrid",
    industry: "Media",
    salary: "$16–$20/hr",
    description:
      "Support our editorial team in producing digital content including articles, newsletters, and social media posts. You'll pitch story ideas, conduct interviews, and learn the full editorial workflow.",
    postedDate: "2026-04-07",
    duration: "1-3 months",
    isPaid: true,
    requirements: [
      "Strong writing and editing skills",
      "Familiarity with CMS platforms (WordPress, Contentful)",
      "Understanding of SEO and digital audience metrics",
      "Passion for long-form journalism and ideas",
    ],
  },
  {
    id: "job-012",
    title: "Video Production Intern",
    company: "Netflix Creative Studio",
    location: "Los Angeles, CA",
    type: "On-site",
    industry: "Media",
    salary: "$22–$28/hr",
    description:
      "Join the post-production team supporting original content workflows. You'll assist with footage organization, color grading prep, subtitle QC, and coordinating between departments during production sprints.",
    postedDate: "2026-04-13",
    duration: "3-6 months",
    isPaid: true,
    requirements: [
      "Experience with Adobe Premiere Pro or DaVinci Resolve",
      "Understanding of post-production workflows",
      "Detail-oriented with strong file management habits",
      "Enthusiasm for storytelling and visual media",
    ],
  },
];

// ─── Intern Profiles ──────────────────────────────────────────────────────────

export const internProfiles: InternProfile[] = [
  {
    username: "alex-chen",
    name: "Alex Chen",
    avatar: "https://i.pravatar.cc/150?img=3",
    title: "Full-Stack Developer",
    location: "San Francisco, CA",
    bio: "Computer Science junior at UC Berkeley passionate about building products that make education more accessible. I love hackathons, open-source contributions, and teaching kids to code on weekends.",
    skills: [
      { name: "React", level: "expert", category: "Technical" },
      { name: "TypeScript", level: "expert", category: "Technical" },
      { name: "Node.js", level: "intermediate", category: "Technical" },
      { name: "PostgreSQL", level: "intermediate", category: "Technical" },
      { name: "Python", level: "beginner", category: "Technical" },
      { name: "Problem Solving", level: "expert", category: "Soft Skills" },
      { name: "Team Collaboration", level: "expert", category: "Soft Skills" },
      { name: "English", level: "expert", category: "Languages" },
      { name: "Mandarin", level: "intermediate", category: "Languages" },
    ],
    internships: [
      {
        company: "Vercel Labs",
        role: "Frontend Developer Intern",
        startDate: "Jun 2025",
        endDate: "Sep 2025",
        description:
          "Rebuilt the dashboard analytics module in Next.js 14, reducing load time by 40%. Collaborated with the design system team to create 12 reusable Radix UI components now used across three products.",
        skills: ["Next.js", "TypeScript", "Radix UI", "Vercel Analytics"],
      },
      {
        company: "EdTech Startup — Tutor.AI",
        role: "Software Engineering Intern",
        startDate: "Jan 2025",
        endDate: "May 2025",
        description:
          "Built real-time quiz features using WebSockets and integrated OpenAI APIs for adaptive learning paths. Onboarded 2 junior interns and led daily standups.",
        skills: ["React", "WebSockets", "OpenAI API", "Redis"],
      },
    ],
    recommendations: [
      {
        from: "Sarah Mitchell",
        role: "Engineering Manager",
        company: "Vercel Labs",
        date: "Sep 2025",
        letter:
          "Alex is one of the most self-directed interns I've had the pleasure of mentoring. Within two weeks, they had a full grasp of our codebase and were already proposing architectural improvements. Their communication in cross-functional reviews was clear, confident, and always backed by data. I would hire Alex full-time without hesitation.",
      },
    ],
    badges: [
      { name: "Top Performer", icon: "🏆", rarity: "legendary", description: "Awarded to the top 1% of interns on the platform" },
      { name: "Fast Learner", icon: "⚡", rarity: "rare", description: "Completed 5 skill assessments in under a week" },
      { name: "Community Star", icon: "⭐", rarity: "common", description: "Helped 10+ peers on the platform forum" },
    ],
    skillCoins: 1240,
    socialLinks: { linkedin: "#", github: "#", portfolio: "#" },
    profileCompletion: 95,
  },
  {
    username: "priya-sharma",
    name: "Priya Sharma",
    avatar: "https://i.pravatar.cc/150?img=5",
    title: "UX Designer & Researcher",
    location: "London, UK",
    bio: "Design student at Central Saint Martins blending visual craft with user empathy. I specialize in accessible, inclusive design systems and love bridging the gap between research insights and pixel-perfect interfaces.",
    skills: [
      { name: "Figma", level: "expert", category: "Technical" },
      { name: "User Research", level: "expert", category: "Technical" },
      { name: "Prototyping", level: "expert", category: "Technical" },
      { name: "HTML/CSS", level: "intermediate", category: "Technical" },
      { name: "Accessibility (WCAG)", level: "intermediate", category: "Technical" },
      { name: "Storytelling", level: "expert", category: "Soft Skills" },
      { name: "Facilitation", level: "intermediate", category: "Soft Skills" },
      { name: "English", level: "expert", category: "Languages" },
      { name: "Hindi", level: "expert", category: "Languages" },
    ],
    internships: [
      {
        company: "Figma",
        role: "Product Design Intern",
        startDate: "Jul 2025",
        endDate: "Oct 2025",
        description:
          "Redesigned the component properties panel, reducing the time-to-configure for new users by 28% (validated by usability testing). Presented findings to the VP of Design and shipped the feature to beta.",
        skills: ["Figma", "Usability Testing", "Interaction Design", "Design Systems"],
      },
    ],
    recommendations: [
      {
        from: "David Park",
        role: "Head of Design",
        company: "Figma",
        date: "Oct 2025",
        letter:
          "Priya approaches design problems with a level of rigor and empathy that is rare even in experienced designers. Her research methodology during the component panel project set a new standard for how we run usability sessions. She advocates passionately for accessibility and brings everyone along with her clear reasoning. An outstanding intern.",
      },
    ],
    badges: [
      { name: "Design Wizard", icon: "🎨", rarity: "legendary", description: "Created a viral design resource used by 500+ designers" },
      { name: "Accessibility Champion", icon: "♿", rarity: "rare", description: "Completed all accessibility certification modules" },
      { name: "First Internship", icon: "🚀", rarity: "common", description: "Completed your first internship through the platform" },
    ],
    skillCoins: 980,
    socialLinks: { linkedin: "#", portfolio: "#" },
    profileCompletion: 88,
  },
  {
    username: "marcus-johnson",
    name: "Marcus Johnson",
    avatar: "https://i.pravatar.cc/150?img=12",
    title: "Data Analyst & Finance Enthusiast",
    location: "Chicago, IL",
    bio: "Finance and Statistics double major at University of Chicago. I'm fascinated by the intersection of quantitative analysis and real-world decision making — especially in emerging markets and ESG investing.",
    skills: [
      { name: "Python (Pandas, NumPy)", level: "expert", category: "Technical" },
      { name: "SQL", level: "expert", category: "Technical" },
      { name: "Excel / VBA", level: "expert", category: "Technical" },
      { name: "Tableau", level: "intermediate", category: "Technical" },
      { name: "Financial Modeling", level: "intermediate", category: "Technical" },
      { name: "Critical Thinking", level: "expert", category: "Soft Skills" },
      { name: "Presentation Skills", level: "intermediate", category: "Soft Skills" },
      { name: "English", level: "expert", category: "Languages" },
      { name: "French", level: "beginner", category: "Languages" },
    ],
    internships: [
      {
        company: "Goldman Sachs",
        role: "Investment Banking Summer Analyst",
        startDate: "Jun 2025",
        endDate: "Aug 2025",
        description:
          "Built DCF and LBO models for two live M&A transactions in the Consumer & Retail sector. Prepared a 40-slide pitch book presented to the client's board. Received a return offer for the full-time analyst program.",
        skills: ["Financial Modeling", "Excel", "PowerPoint", "Bloomberg Terminal"],
      },
    ],
    recommendations: [
      {
        from: "Jennifer Walsh",
        role: "Vice President, M&A",
        company: "Goldman Sachs",
        date: "Aug 2025",
        letter:
          "Marcus stood out immediately for his ability to turn complex data into clear narratives under tight deadlines. His LBO model for the retail transaction had zero errors on review — remarkable for an intern. He is driven, intellectually curious, and a pleasure to work with. He has a bright future in finance.",
      },
    ],
    badges: [
      { name: "Number Cruncher", icon: "📊", rarity: "rare", description: "Built 10+ financial models shared in the community" },
      { name: "Rising Star", icon: "🌟", rarity: "rare", description: "Top-rated intern by employer on the platform" },
      { name: "Networker", icon: "🤝", rarity: "common", description: "Connected with 50+ professionals via the platform" },
    ],
    skillCoins: 760,
    socialLinks: { linkedin: "#", github: "#" },
    profileCompletion: 82,
  },
  {
    username: "sofia-ramirez",
    name: "Sofia Ramirez",
    avatar: "https://i.pravatar.cc/150?img=9",
    title: "NGO Program Coordinator",
    location: "Mexico City, Mexico",
    bio: "International Development student at Sciences Po Paris. I've worked across three continents on education equity and climate resilience projects. Committed to human-centered approaches in global development.",
    skills: [
      { name: "Program Coordination", level: "expert", category: "Technical" },
      { name: "Grant Writing", level: "intermediate", category: "Technical" },
      { name: "Data Collection & Analysis", level: "intermediate", category: "Technical" },
      { name: "M&E Frameworks", level: "beginner", category: "Technical" },
      { name: "Cross-Cultural Communication", level: "expert", category: "Soft Skills" },
      { name: "Leadership", level: "intermediate", category: "Soft Skills" },
      { name: "English", level: "expert", category: "Languages" },
      { name: "Spanish", level: "expert", category: "Languages" },
      { name: "French", level: "intermediate", category: "Languages" },
    ],
    internships: [
      {
        company: "UNICEF Innovation",
        role: "Community Outreach Intern",
        startDate: "Feb 2025",
        endDate: "Aug 2025",
        description:
          "Coordinated digital literacy workshops reaching 1,200+ youth across 4 municipalities in partnership with local schools and NGOs. Authored a 25-page impact report presented to Geneva headquarters.",
        skills: ["Program Management", "Workshop Facilitation", "Report Writing", "Stakeholder Coordination"],
      },
    ],
    recommendations: [
      {
        from: "Dr. Amara Diallo",
        role: "Regional Director",
        company: "UNICEF Innovation",
        date: "Aug 2025",
        letter:
          "Sofia brought exceptional energy and cultural sensitivity to our work in Latin America. She coordinated complex multi-stakeholder partnerships with a maturity beyond her years. Her impact report is now used as a template for other regional offices. I strongly recommend her for any role requiring both strategic thinking and grassroots execution.",
      },
    ],
    badges: [
      { name: "Global Citizen", icon: "🌍", rarity: "legendary", description: "Completed internships on 3+ continents" },
      { name: "Impact Maker", icon: "💚", rarity: "rare", description: "Projects impacted 1000+ people in underserved communities" },
      { name: "Multilingual", icon: "🗣️", rarity: "rare", description: "Listed fluency in 3+ languages on profile" },
    ],
    skillCoins: 1100,
    socialLinks: { linkedin: "#", portfolio: "#" },
    profileCompletion: 91,
  },
  {
    username: "james-okafor",
    name: "James Okafor",
    avatar: "https://i.pravatar.cc/150?img=15",
    title: "Healthcare & Clinical Research",
    location: "Houston, TX",
    bio: "Pre-med student at Rice University with a passion for clinical innovation and health equity. Outside the lab, I mentor first-generation college students and run a health awareness podcast.",
    skills: [
      { name: "Clinical Research Protocols", level: "intermediate", category: "Technical" },
      { name: "SPSS / R", level: "intermediate", category: "Technical" },
      { name: "Medical Terminology", level: "expert", category: "Technical" },
      { name: "HIPAA Compliance", level: "intermediate", category: "Technical" },
      { name: "Patient Communication", level: "expert", category: "Soft Skills" },
      { name: "Empathy & Active Listening", level: "expert", category: "Soft Skills" },
      { name: "English", level: "expert", category: "Languages" },
      { name: "Yoruba", level: "intermediate", category: "Languages" },
    ],
    internships: [
      {
        company: "Mayo Clinic",
        role: "Clinical Research Intern",
        startDate: "May 2025",
        endDate: "Nov 2025",
        description:
          "Supported the oncology trials team in managing IRB documentation for Phase II studies. Conducted structured patient interviews and maintained 100% data accuracy across 3 active trials.",
        skills: ["IRB Documentation", "Patient Interviewing", "REDCap", "HIPAA Compliance"],
      },
    ],
    recommendations: [
      {
        from: "Dr. Linda Chen",
        role: "Principal Investigator",
        company: "Mayo Clinic",
        date: "Nov 2025",
        letter:
          "James is a rare combination of scientific rigor and genuine compassion. His attention to regulatory detail kept our trials on track through two complex amendments. Beyond the technical work, patients consistently asked for James by name — a testament to his bedside manner. He will be an exceptional physician and researcher.",
      },
    ],
    badges: [
      { name: "Healer's Path", icon: "🩺", rarity: "rare", description: "Completed a clinical internship in a top-tier medical institution" },
      { name: "Mentor Heart", icon: "❤️", rarity: "rare", description: "Mentored 5+ students through the platform" },
      { name: "First Internship", icon: "🚀", rarity: "common", description: "Completed your first internship through the platform" },
    ],
    skillCoins: 640,
    socialLinks: { linkedin: "#" },
    profileCompletion: 79,
  },
  {
    username: "emma-walsh",
    name: "Emma Walsh",
    avatar: "https://i.pravatar.cc/150?img=20",
    title: "Journalist & Content Creator",
    location: "Dublin, Ireland",
    bio: "Journalism and Media Studies student at Trinity College Dublin. I tell stories that matter — from investigative pieces on tech monopolies to documentary short films. Currently building my portfolio in digital and multimedia journalism.",
    skills: [
      { name: "Investigative Journalism", level: "expert", category: "Technical" },
      { name: "Video Editing (Premiere Pro)", level: "intermediate", category: "Technical" },
      { name: "SEO & Content Strategy", level: "intermediate", category: "Technical" },
      { name: "CMS (WordPress, Contentful)", level: "expert", category: "Technical" },
      { name: "Storytelling", level: "expert", category: "Soft Skills" },
      { name: "Interview Techniques", level: "expert", category: "Soft Skills" },
      { name: "English", level: "expert", category: "Languages" },
      { name: "Irish (Gaeilge)", level: "beginner", category: "Languages" },
    ],
    internships: [
      {
        company: "The Atlantic",
        role: "Digital Content Intern",
        startDate: "Mar 2025",
        endDate: "Jun 2025",
        description:
          "Pitched and produced 8 published articles across the Technology and Society verticals. One piece on algorithmic bias in hiring was shared 12,000 times on social media and featured in the weekly newsletter.",
        skills: ["Article Writing", "SEO", "WordPress", "Social Media Analytics"],
      },
    ],
    recommendations: [
      {
        from: "Tom Briggs",
        role: "Senior Editor, Technology",
        company: "The Atlantic",
        date: "Jun 2025",
        letter:
          "Emma arrived as an intern and left as a contributor. Her piece on hiring algorithms was among the most-shared articles we published that quarter. She has a natural instinct for finding the story within the data and the empathy to tell it responsibly. Any newsroom would be lucky to have her.",
      },
    ],
    badges: [
      { name: "Storyteller", icon: "✍️", rarity: "rare", description: "Published 5+ articles featured in major outlets" },
      { name: "Viral Post", icon: "📢", rarity: "legendary", description: "A piece reached 10,000+ shares on social media" },
      { name: "Community Star", icon: "⭐", rarity: "common", description: "Helped 10+ peers on the platform forum" },
    ],
    skillCoins: 870,
    socialLinks: { linkedin: "#", portfolio: "#" },
    profileCompletion: 86,
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: "t-01",
    quote: "Carrierra connected me with my dream role at Vercel within three weeks. The AI resume tips alone are worth it.",
    name: "Alex Chen",
    role: "Frontend Intern",
    company: "Vercel Labs",
    avatar: "https://i.pravatar.cc/150?img=3",
  },
  {
    id: "t-02",
    quote: "I never thought I'd land a Goldman Sachs internship as a first-gen student. The platform's coaching resources changed everything.",
    name: "Marcus Johnson",
    role: "Investment Banking Analyst",
    company: "Goldman Sachs",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: "t-03",
    quote: "The AI tutor helped me prep for my product design case studies. I aced all three rounds and got the Figma offer.",
    name: "Priya Sharma",
    role: "Product Design Intern",
    company: "Figma",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    id: "t-04",
    quote: "As an international student, I struggled to stand out. Carrierra's profile tools gave me the edge I needed.",
    name: "Sofia Ramirez",
    role: "Community Outreach Intern",
    company: "UNICEF Innovation",
    avatar: "https://i.pravatar.cc/150?img=9",
  },
  {
    id: "t-05",
    quote: "The quiz generator is actually fun. I used it to prep for my clinical research certification and passed on the first try.",
    name: "James Okafor",
    role: "Clinical Research Intern",
    company: "Mayo Clinic",
    avatar: "https://i.pravatar.cc/150?img=15",
  },
  {
    id: "t-06",
    quote: "My article on hiring algorithms went viral. The platform's digital portfolio made it easy to showcase that work to future employers.",
    name: "Emma Walsh",
    role: "Digital Content Intern",
    company: "The Atlantic",
    avatar: "https://i.pravatar.cc/150?img=20",
  },
  {
    id: "t-07",
    quote: "I got three interview invites in my first week. The job matching algorithm is surprisingly accurate for niche NGO roles.",
    name: "Yasmine Ouali",
    role: "Policy Research Intern",
    company: "Amnesty International",
    avatar: "https://i.pravatar.cc/150?img=25",
  },
  {
    id: "t-08",
    quote: "The homework helper explained calculus better than my professor. I went from failing to top of my class in one semester.",
    name: "Kai Nakamura",
    role: "Engineering Student",
    company: "Tokyo University",
    avatar: "https://i.pravatar.cc/150?img=33",
  },
  {
    id: "t-09",
    quote: "Our company has hired 6 interns from Carrierra. The quality is consistently outstanding and the platform makes posting so easy.",
    name: "Rachel Torres",
    role: "Head of Talent",
    company: "Stripe",
    avatar: "https://i.pravatar.cc/150?img=44",
  },
  {
    id: "t-10",
    quote: "The recommendation letter system is genius. Having verified letters right on my profile gave me instant credibility.",
    name: "Liam Brennan",
    role: "Data Engineering Intern",
    company: "Shopify",
    avatar: "https://i.pravatar.cc/150?img=51",
  },
  {
    id: "t-11",
    quote: "I used the AI tutor every night during finals week. It never got impatient and always explained things a different way when I was stuck.",
    name: "Amara Diallo",
    role: "Biology Student",
    company: "University of Cape Town",
    avatar: "https://i.pravatar.cc/150?img=56",
  },
  {
    id: "t-12",
    quote: "Switching from engineering to UX felt impossible. The learning hub gave me a structured path and the confidence to make the leap.",
    name: "Sam Lee",
    role: "UX Intern",
    company: "Adobe",
    avatar: "https://i.pravatar.cc/150?img=60",
  },
  {
    id: "t-13",
    quote: "The SkillCoins system is so motivating. I completed my whole profile just to unlock the premium portfolio theme.",
    name: "Nadia Kovač",
    role: "Marketing Intern",
    company: "Spotify",
    avatar: "https://i.pravatar.cc/150?img=63",
  },
  {
    id: "t-14",
    quote: "I'm a non-native English speaker. The AI tutor helped me write my cover letters and now I sound like a native. Got three offers!",
    name: "Wei Zhang",
    role: "Software Engineering Intern",
    company: "ByteDance",
    avatar: "https://i.pravatar.cc/150?img=67",
  },
  {
    id: "t-15",
    quote: "The internship timeline on profiles is a beautiful touch. Employers can see your whole journey at a glance.",
    name: "Isabel Ferreira",
    role: "Product Manager Intern",
    company: "Nubank",
    avatar: "https://i.pravatar.cc/150?img=70",
  },
  {
    id: "t-16",
    quote: "I posted a healthcare internship and had 40 qualified applicants within 48 hours. Far better quality than LinkedIn.",
    name: "Dr. Kim Park",
    role: "Research Director",
    company: "Johns Hopkins",
    avatar: "https://i.pravatar.cc/150?img=47",
  },
  {
    id: "t-17",
    quote: "The platform genuinely cares about outcomes, not just sign-ups. The support team answered my questions on a Sunday.",
    name: "Tomas Novak",
    role: "DevOps Intern",
    company: "Cloudflare",
    avatar: "https://i.pravatar.cc/150?img=36",
  },
  {
    id: "t-18",
    quote: "Quiz Generator saved my GRE prep. I generated 100+ custom questions on quantitative reasoning and felt completely prepared.",
    name: "Fatima Al-Rashid",
    role: "Graduate Applicant",
    company: "MIT",
    avatar: "https://i.pravatar.cc/150?img=29",
  },
  {
    id: "t-19",
    quote: "The badges on my profile are conversation starters in every interview. Employers are always curious about the 'Top Performer' badge.",
    name: "Chris Obi",
    role: "Finance Intern",
    company: "Revolut",
    avatar: "https://i.pravatar.cc/150?img=18",
  },
  {
    id: "t-20",
    quote: "As a career counselor I recommend Carrierra to every student. It's the most complete platform I've seen for early careers.",
    name: "Sandra Müller",
    role: "Career Counselor",
    company: "Humboldt University",
    avatar: "https://i.pravatar.cc/150?img=42",
  },
];

// ─── Shop Items ───────────────────────────────────────────────────────────────

export const shopItems: ShopItem[] = [
  {
    id: "shop-001",
    name: "Midnight Indigo",
    category: "theme",
    description: "A deep, atmospheric dark theme with indigo accents and subtle star-field animations.",
    price: 300,
    preview: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
    rarity: "rare",
  },
  {
    id: "shop-002",
    name: "Aurora Borealis",
    category: "theme",
    description: "Stunning northern-lights gradient that shifts between teal, purple, and gold across your profile.",
    price: 500,
    preview: "linear-gradient(135deg, #43cea2, #185a9d, #c471ed)",
    rarity: "legendary",
  },
  {
    id: "shop-003",
    name: "Clean Slate",
    category: "theme",
    description: "Minimalist white and gray with crisp typography — the classic professional look.",
    price: 100,
    preview: "linear-gradient(135deg, #f8fafc, #e2e8f0)",
    rarity: "common",
  },
  {
    id: "shop-004",
    name: "Sunset Gradient",
    category: "theme",
    description: "Warm coral-to-orange gradient that gives your profile a warm, creative energy.",
    price: 250,
    preview: "linear-gradient(135deg, #f093fb, #f5576c, #fda085)",
    rarity: "rare",
  },
  {
    id: "shop-005",
    name: "Neon Hacker",
    category: "theme",
    description: "Dark terminal-style theme with neon green code-rain effect for developer portfolios.",
    price: 400,
    preview: "linear-gradient(135deg, #0a0a0a, #001a00)",
    rarity: "rare",
  },
  {
    id: "shop-006",
    name: "Ocean Breeze",
    category: "theme",
    description: "Soft, calming coastal blues and sandy neutrals. Perfect for creative and healthcare profiles.",
    price: 200,
    preview: "linear-gradient(135deg, #667eea, #764ba2, #f093fb)",
    rarity: "common",
  },
  {
    id: "shop-007",
    name: "Diamond Border",
    category: "border",
    description: "Animated diamond-shimmer border that cycles through platinum and silver hues around your avatar.",
    price: 350,
    preview: "#e2e8f0",
    rarity: "legendary",
  },
  {
    id: "shop-008",
    name: "Rainbow Ring",
    category: "border",
    description: "Rotating rainbow gradient border — stand out with every color of the spectrum.",
    price: 275,
    preview: "linear-gradient(90deg, #ff0080, #ff8c00, #ffe100, #00ff00, #0088ff, #8b00ff)",
    rarity: "rare",
  },
  {
    id: "shop-009",
    name: "Gold Frame",
    category: "border",
    description: "Classic gold-shimmer border marking you as a premium member of the community.",
    price: 450,
    preview: "linear-gradient(135deg, #f6d365, #fda085)",
    rarity: "legendary",
  },
  {
    id: "shop-010",
    name: "Sidebar Layout",
    category: "layout",
    description: "Moves your skills and badges to a sticky left sidebar, giving your timeline more room to shine.",
    price: 150,
    preview: "#6366f1",
    rarity: "common",
  },
  {
    id: "shop-011",
    name: "Bento Grid Layout",
    category: "layout",
    description: "Redesigns your profile as a stunning bento-style grid — modern, editorial, and eye-catching.",
    price: 350,
    preview: "#8b5cf6",
    rarity: "rare",
  },
  {
    id: "shop-012",
    name: "Verified Elite",
    category: "badge",
    description: "A special badge that marks you as a top-verified member of the Carrierra community.",
    price: 600,
    preview: "#6366f1",
    rarity: "legendary",
  },
];
