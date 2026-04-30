// ─────────────────────────────────────────────────────────────────────────────
// src/content.js — Single source of truth for ALL portfolio content
// Edit only this file to update any text, links, images, or data on the site.
// ─────────────────────────────────────────────────────────────────────────────

// ── Src/assets imports (Vite processes these at build time) ──────────────────
import profileImg from './assets/DP.jpg'
// import resume     from './assets/Manoj_Kalasgonda_Resume.pdf' // Update this once uploaded
import photo1 from './assets/1.jpeg'
import photo2 from './assets/2.jpeg'
import photo3 from './assets/3.jpeg'
import photo5 from './assets/5.jpeg'

// ─────────────────────────────────────────────────────────────────────────────
// SITE — global info used in multiple places
// ─────────────────────────────────────────────────────────────────────────────
export const SITE = {
    name: 'Manoj Kalasgonda',
    logoText: 'Manoj.',
    email: 'manojkalasgonda@gmail.com', // Placeholder
    github: 'https://github.com/ManojK1405', // Placeholder
    linkedin: 'https://www.linkedin.com/in/manoj-kalasgonda/', // Placeholder
    instagram: 'https://www.instagram.com/manojkalasgonda', // Placeholder
    web3formsKey: 'e37a6ac1-322f-43bd-88d2-cbcb8c07bfe2',
}

// ─────────────────────────────────────────────────────────────────────────────
// NAVBAR — navigation links
// ─────────────────────────────────────────────────────────────────────────────
export const NAV_LINKS = [
    { label: 'Home', href: '#top' },
    { label: 'About me', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact me', href: '#contact' },
]

// ─────────────────────────────────────────────────────────────────────────────
// HEADER — hero section
// ─────────────────────────────────────────────────────────────────────────────
export const HEADER = {
    greeting: "Hi! I'm Manoj Kalasgonda",
    headline: 'Full Stack Developer & AI Engineer.',
    bio: 'I build high-performance web applications and intelligent systems. Currently specializing in AI-driven platforms, RAG architectures, and modern full-stack development.',
    profileImg,
    resume: '#', // Placeholder
}

// ─────────────────────────────────────────────────────────────────────────────
// ABOUT — about section
// ─────────────────────────────────────────────────────────────────────────────
export const ABOUT = {
    bio: 'I am a software engineer focused on building robust, scalable applications that solve real-world problems. By integrating advanced AI agents and RAG pipelines into production-grade',

    // Photos shown in the scroll-driven strip
    photos: [photo1, photo2, photo3, photo5],

    // Three stat cards below the bio
    stats: [
        {
            name: 'Languages',
            icon1: '/assets/code-icon.png',
            icon2: '/assets/code-icon-dark.png',
            description: 'JavaScript, Python, Java, C++, SQL, HTML/CSS,TypeScript',
        },
        {
            name: 'Education',
            icon1: '/assets/edu-icon.png',
            icon2: '/assets/edu-icon-dark.png',
            description: 'B.Tech in Computer Engineering',
        },
        {
            name: 'Projects',
            icon1: '/assets/project-icon.png',
            icon2: '/assets/project-icon-dark.png',
            description: 'Specializing in AI-driven apps and high-fidelity web platforms',
        },
    ],

    // Tool icons row
    tools: [
        { name: 'Cursor', icon: '/assets/vscode.png' },
        { name: 'Antigravity AI', icon: '/assets/code-icon.png' },
        { name: 'Docker', icon: '/assets/dev-icon.png' },
        { name: 'PostgreSQL', icon: '/assets/mongodb.png' },
        { name: 'MongoDB', icon: '/assets/mongodb.png' },
        { name: 'Vercel', icon: '/assets/web-icon.png' },
        { name: 'Git', icon: '/assets/git.png' },
    ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SKILLS — skills section
// ─────────────────────────────────────────────────────────────────────────────
export const SKILLS = {
    subtitle: 'From building scalable software to training ML models — here is what I bring to the table.',
    items: [
        {
            name: 'Full Stack Engineering',
            icon: '/assets/mobile-icon.png',
            description: 'Building high-performance applications with React, Next.js, and Node.js. Expert in real-time systems, financial API integrations, and secure authentication.',
            skills: ['React', 'Next.js', 'Vite', 'Node.js', 'Express', 'TailwindCSS', 'PostgreSQL', 'MongoDB', 'WebSockets', 'OAuth 2.0 / JWT', 'Financial APIs'],
        },
        {
            name: 'AI & Machine Learning',
            icon: '/assets/web-icon.png',
            description: 'Developing intelligent systems including RAG pipelines, LLM orchestration (OpenAI/Gemini), and domain-specific models like FinBERT for financial sentiment analysis.',
            skills: ['Python', 'LangChain', 'OpenAI / Gemini', 'RAG Architecture', 'Vector Databases', 'Sentiment Analysis', 'FinBERT', 'LLM Orchestration'],
        },
        {
            name: 'System Design & Scaling',
            icon: '/assets/ui-icon.png',
            description: 'Designing robust architectures like AdAlchemist-js. Expert in scaling, distributed caching, and building fault-tolerant systems.',
            skills: ['Microservices', 'AdAlchemist-js', 'Load Balancing', 'Redis Caching', 'Database Sharding', 'Message Queues (Kafka)', 'Horizontal Scaling', 'High Availability', 'CDN', 'Rate Limiting'],
        },
        {
            name: 'Cloud Infrastructure & DevOps',
            icon: '/assets/graphics-icon.png',
            description: 'Deploying and managing production-grade applications on global infrastructure. Specialized in automated CI/CD pipelines, containerization, and serverless architectures.',
            skills: ['AWS / GCP', 'Docker', 'Kubernetes', 'CI/CD (GitHub Actions)', 'Vercel', 'Terraform', 'Serverless', 'Cloudflare', 'Monitoring (Datadog/Sentry)'],
        }
    ],
}

// ─────────────────────────────────────────────────────────────────────────────
// WORK — projects section
// ─────────────────────────────────────────────────────────────────────────────
export const WORK = {
    subtitle: 'Explore a collection of projects showcasing my expertise in AI, web development, and intelligent automation.',
    githubUrl: 'https://github.com/ManojK1405',
    projects: [
        {
            name: 'Ad-Alchemist',
            icon: '/assets/work-1.png',
            description: 'Next.js · AI Ads · AdAlchemist-js',
            detailedDescription: 'A high-performance AI-driven advertising and e-commerce platform. Built with the AdAlchemist-js architecture, it features dynamic content generation and real-time ad performance tracking.',
            tech: ['Next.js', 'AI', 'TailwindCSS', 'Node.js'],
            link: 'https://ad-alchemist.shop',
            linkLabel: 'Live →',
        },
        {
            name: 'EquiSense',
            icon: '/assets/work-2.png',
            description: 'RAG · Financial AI · React',
            detailedDescription: 'An institutional-grade stock market analysis platform. Features a RAG-powered AI research desk for real-time technical analysis, sentiment tracking, and investment strategy generation.',
            tech: ['React', 'Python', 'LangChain', 'Financial APIs'],
            link: 'https://equisense.shop',
            linkLabel: 'Live →',
        },
        {
            name: 'PathOracle',
            icon: '/assets/work-3.png',
            description: 'LLM · Career Roadmap · AI',
            detailedDescription: 'An intelligent career navigation system that uses Large Language Models to map skill gaps and generate personalized learning roadmaps for aspiring engineers.',
            tech: ['React', 'OpenAI', 'Node.js', 'PostgreSQL'],
            link: 'https://pathoracle.onrender.com',
            linkLabel: 'Live →',
        },
        {
            name: 'AI Recipe Generator',
            icon: '/assets/work-4.png',
            description: 'GPT-4 · Culinary AI · React',
            detailedDescription: 'A smart kitchen assistant that generates gourmet recipes based on user-provided ingredients. Uses fine-tuned models to ensure high-quality culinary suggestions.',
            tech: ['React', 'OpenAI API', 'TailwindCSS'],
            link: 'https://forgeflavor.vercel.app',
            linkLabel: 'Live →',
        },
        {
            name: 'Infinity Villas',
            icon: '/assets/work-1.png',
            description: 'Real Estate · Property Listing',
            detailedDescription: 'A modern real estate platform featuring high-fidelity property listings with 360-degree virtual tours and AI-powered recommendation engines for luxury villas and holiday homes.',
            tech: ['React', 'Next.js', 'MapBox', 'AI'],
            link: 'https://infinityvillas.vercel.app',
            linkLabel: 'Live →',
        },
    ],
}

// ─────────────────────────────────────────────────────────────────────────────
// HIGHLIGHTS — achievements
// ─────────────────────────────────────────────────────────────────────────────
export const HIGHLIGHTS = {
    subtitle: 'A snapshot of my technical activity, achievements, and contributions.',

    github: {
        profileUrl: 'https://github.com/manojkalasgonda',
        fallbackContributions: '150+ (90d)',
        fallbackCommits: '100 recent',
        fallbackStatus: 'Actively building and shipping new features.',
    },

    publications: [], // Clear Aditya's publications

    achievements: [
        {
            id: 'ai-innovation',
            title: 'Excellence in AI Innovation',
            period: '2025',
            description: 'Recognized for developing cutting-edge AI solutions in financial technology and career development.',
        },
        {
            id: 'full-stack-cert',
            title: 'Advanced Full-Stack Engineering',
            period: '2024',
            description: 'Completed comprehensive certification in building scalable, production-ready web applications.',
        }
    ],

    blog: {
        url: '#',
        displayUrl: 'medium.com/@manojkalasgonda',
        title: 'The Future of AI-Driven Web Architectures',
        description: 'Exploring how generative AI is reshaping the way we build and interact with modern web applications.',
        author: 'Manoj Kalasgonda',
    },
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPERIENCE — professional experience timeline
// ─────────────────────────────────────────────────────────────────────────────
export const EXPERIENCE = [
    {
        role: 'Software Engineer Intern',
        company: 'Tech Innovators',
        period: '2025 – Present',
        location: 'Remote',
        type: 'Internship',
        color: 'from-violet-500 to-purple-600',
        dot: 'bg-violet-500',
        points: [
            'Leading the development of AI-integrated features for enterprise-level web applications.',
            'Optimizing front-end performance and implementing scalable back-end microservices.',
        ],
        tags: ['React', 'Node.js', 'AI Integration', 'System Design'],
    },
]

// ─────────────────────────────────────────────────────────────────────────────
// CONTACT — contact section
// ─────────────────────────────────────────────────────────────────────────────
export const CONTACT = {
    subtitle: "I'd love to hear from you! If you have any questions, collaboration ideas, or opportunities, please use the form below.",
    formSubject: 'Manoj Kalasgonda Portfolio - New Submission',
    fromName: 'Portfolio Contact Form',
}
