/**
 * Portfolio Configuration
 * Update this file to personalize your portfolio
 */

export const siteConfig = {
    name: 'Navjot Singh Saini',
    title: 'Full-Stack Developer',
    description: 'I build performant, scalable applications with clean architecture and thoughtful design.',
    email: 'navjotsinghaini718@email.com',
    location: 'Ambala Cantt, India',
    available: true, // Show "Available for work" badge
    website: 'www.navjotsingh.dev',
}

// EmailJS configuration — sign up at https://www.emailjs.com/
// 1. Create a service (connect your Gmail/email)
// 2. Create an email template with variables: {{from_name}}, {{from_email}}, {{message}}
// 3. Get your Public Key from Account > API Keys
export const emailjsConfig = {
    serviceId: 'service_p2oln92',     // e.g. 'service_xxxxxxx'
    templateId: 'template_6dvulsu',   // e.g. 'template_xxxxxxx'
    publicKey: 'ZvDJFOnEPt9RIrRkA',      // e.g. 'XXXXXXXXXXXXXXX'
}

export const socialLinks = {
    github: 'https://github.com/navjot0079',
    linkedin: 'https://linkedin.com/in/navjotfrontend/',
    twitter: 'https://twitter.com/NavjotS70127790',
    email: 'mailto:navjotsinghaini718@email.com',
    instagram: 'https://instagram.com/navjot_singh_24',
}

export const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Showcase', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Profiles', href: '#profiles' },
    { name: 'Contact', href: '#contact' },
]

export const heroContent = {
    greeting: 'Welcome to my portfolio',
    name: 'Navjot Singh Saini',
    roles: [
        'Full-Stack Developer',
        'Backend Engineer',
        'React Specialist',
        'System Architect',
        'Problem Solver',
    ],
    description: 'I build performant, scalable applications with clean architecture and thoughtful design. Let\'s create something remarkable.',
    cta: {
        projects: 'View Projects',
        resume: 'Download Resume',
        contact: 'Contact Me',
    },
}

export const aboutContent = {
    title: 'Building with purpose',
    paragraphs: [
        'I\'m a developer who thrives at the intersection of design and engineering. I don\'t just write code — I craft solutions that are performant, maintainable, and delightful to use.',
        'With a strong foundation in both frontend and backend technologies, I approach every project with a product mindset: understanding the problem deeply before writing a single line of code.',
        'My work spans from interactive web applications to scalable backend systems, always prioritizing clean architecture and real-world impact.',
    ],
    stats: [
        { value: '7+', label: 'Projects Completed' },
        { value: '10+', label: 'Technologies' },
        { value: '1', label: 'Years Experience' },
    ],
    traits: [
        {
            title: 'Team Leader',
            description: 'I believe in collaborative development and clear communication for project success.',
        },
        {
            title: 'Problem Solver',
            description: 'I approach challenges analytically, breaking down complex problems into manageable solutions.',
        },
        {
            title: 'Continuous Learner',
            description: 'Always exploring new technologies and methodologies to stay at the cutting edge.',
        },
    ],
}

export const certificates = [
    {
        id: 1,
        title: 'Full Stack Web Development',
        issuer: 'Udemy',
        date: '2025',
        image: '/certificates/Full-Stack.jpg',
    },
    {
        id: 2,
        title: 'Introductory to C Programming',
        issuer: 'Coursera',
        date: '2023',
        image: '/certificates/C-Programming.png',
    },
    {
        id: 3,
        title: 'Basic JavaScript',
        issuer: 'HackerRank',
        date: '2024',
        image: '/certificates/Javascript basic.png',
    },
    {
        id: 4,
        title: 'Introduction to UI/UX Design',
        issuer: 'Alison',
        date: '2024',
        image: '/certificates/UI_UX.jpeg',
    },
    {
        id: 5,
        title: 'Apply AI Analyze Customer Reviews',
        issuer: 'Cisco Networking Academy',
        date: '2025',
        image: '/certificates/apply-ai.png',
    },
    {
        id: 6,
        title: 'YUVA AI for All',
        issuer: 'TCS ion',
        date: '2026',
        image: '/certificates/Yuva_ai.png',
    },
    {
        id: 7,
        title: 'Prompt Engineering',
        issuer: 'Infosys Springboard',
        date: '2026',
        image: '/certificates/prompt.png',
    },
    {
        id: 8,
        title: 'Introduction to Modern AI',
        issuer: 'Cisco Networking Academy',
        date: '2025',
        image: '/certificates/modern-ai.png',
    },
    {
        id: 9,
        title: 'Ethical Hacking',
        issuer: 'Great Learning',
        date: '2023',
        image: '/certificates/ethical-hacking.png',
    },
]

export const techStackItems = [
    { name: 'HTML', color: '#E34F26' },
    { name: 'CSS', color: '#1572B6' },
    { name: 'JavaScript', color: '#F7DF1E' },
    { name: 'TypeScript', color: '#3178C6' },
    { name: 'React', color: '#61DAFB' },
    { name: 'Next.js', color: '#ffffff' },
    { name: 'Tailwind CSS', color: '#06B6D4' },
    { name: 'Vite', color: '#646CFF' },
    { name: 'Node.js', color: '#339933' },
    { name: 'Express', color: '#ffffff' },
    { name: 'MongoDB', color: '#47A248' },
    { name: 'PostgreSQL', color: '#4169E1' },
    { name: 'Redis', color: '#DC382D' },
    { name: 'Firebase', color: '#FFCA28' },
    { name: 'Docker', color: '#2496ED' },
    { name: 'Git', color: '#F05032' },
    { name: 'Python', color: '#3776AB' },
    { name: 'Vercel', color: '#ffffff' },
]

export const projects = [
    {
        id: 1,
        title: 'ResumeAI',
        image: '', // Add your screenshot in public/projects/ and set e.g. '/projects/resumeai.png'
        shortDescription: 'AI-powered resume analyzer that scores resumes against job descriptions using Google Gemini for ATS feedback.',
        fullDescription: 'A full-stack AI-powered resume analyzer that scores your resume against any job description using Google Gemini and gives actionable feedback to beat ATS filters.',
        tech: ['React', 'FastAPI', 'Python', 'MongoDB', 'Google Gemini', 'Tailwind CSS'],
        features: [
            '0–100 ATS compatibility score against job descriptions',
            'Skill gap & missing keyword analysis',
            'AI-generated strengths, weaknesses & tailored suggestions',
            'Drag-and-drop PDF parsing with analysis history & JWT auth',
        ],
        liveUrl: 'https://resume-ai-qfdd.vercel.app/',
        githubUrl: 'https://github.com/navjot0079/ResumeAI',
        featured: true,
    },
    {
        id: 2,
        title: 'ScaleNest',
        image: '', // Add your screenshot in public/projects/ and set e.g. '/projects/scalenest.png'
        shortDescription: 'Production-ready multi-tenant SaaS platform for workspace, project, and Kanban task management.',
        fullDescription: 'ScaleNest is a production-ready multi-tenant SaaS platform built using the MERN stack, enabling teams to manage workspaces, projects, tasks, chats, and analytics with strict tenant data isolation.',
        tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Framer Motion'],
        features: [
            'Multi-tenant architecture with strict data isolation',
            'Role-based access control & workspace invite system',
            'Kanban-style project & task management with alerts',
            'Team chats, audit logs & interactive analytics',
        ],
        liveUrl: 'https://scale-nest-psi.vercel.app',
        githubUrl: 'https://github.com/navjot0079/ScaleNest',
        featured: true,
    },
    {
        id: 3,
        title: 'Wordle',
        image: '', // Add your screenshot in public/projects/ and set e.g. '/projects/wordle.png'
        shortDescription: 'Animated Wordle-style word guessing game with tile flip reveals, confetti celebrations, and persistent stats.',
        fullDescription: 'A sleek, animated Wordle-style word guessing game built with Next.js, React, TypeScript, and Tailwind CSS. Guess the hidden 5-letter word in 6 tries with smooth flip animations, confetti celebrations, and persistent player stats.',
        tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        features: [
            'Classic 6-try 5-letter word guessing gameplay',
            'Staggered tile flip animations & confetti celebrations',
            'On-screen virtual keyboard & physical keyboard support',
            'Persistent player statistics saved in localStorage',
        ],
        liveUrl: 'https://word-guessing-game-flax-pi.vercel.app/',
        githubUrl: 'https://github.com/navjot0079/Wordle',
        featured: true,
    },
]

export const experiences = [
    {
        id: 1,
        title: 'Tech Consultant',
        company: 'EY',
        period: '2026 — Present',
        description: 'Joined EY as a Tech Consultant, serving on client projects and continuously expanding engineering and consulting skills.',
        details: [
            'Serving on enterprise technology consulting projects and delivering scalable solutions',
            'Collaborating with cross-functional teams on architecture, implementation, and problem solving',
            'Continuously improving technical and consulting capabilities across modern stacks',
        ],
        technologies: ['Java', 'React', 'Node.js', 'SQL', 'Cloud & Consulting'],
    },
    {
        id: 2,
        title: 'Web Developer',
        company: 'ACM Club, Chitkara University',
        period: '2024 — 2025',
        description: 'Contributed to the frontend of a SaaS analytics platform.',
        details: [
            'Built reusable React components',
            'Implemented complex data visualizations',
            'Improved page load times by 40%',
        ],
        technologies: ['React', 'TypeScript', 'Redux', 'D3.js'],
    },
    {
        id: 3,
        title: 'Java Developer',
        company: 'Chitkara University',
        period: '2023 — 2026',
        description: 'Built strong problem-solving skills and coded extensively in Java, solving 500+ algorithmic problems on LeetCode.',
        details: [
            'Solved 500+ Data Structures & Algorithms problems on LeetCode in Java',
            'Mastered core OOP principles, Java Collections, trees, graphs, and dynamic programming',
            'Focused on clean code, edge-case handling, and time/space complexity optimization',
        ],
        technologies: ['Java', 'Data Structures', 'Algorithms', 'LeetCode', 'OOP'],
    },
]

export const education = {
    degree: 'Bachelor\'s Degree in Computer Science',
    school: 'Chitkara University',
    period: '2023 — 2027',
    description: 'Focused on software engineering, algorithms, and web technologies.',
}

export const profiles = [
    {
        name: 'GitHub',
        username: '@navjot0079',
        description: 'Open source contributions & projects',
        url: 'https://github.com/navjot0079',
    },
    {
        name: 'LinkedIn',
        username: 'Navjot Singh Saini',
        description: 'Professional network & experience',
        url: 'https://linkedin.com/in/navjotfrontend/',
    },
    {
        name: 'LeetCode',
        username: '@Navjot171693',
        description: '500+ problems solved',
        url: 'https://leetcode.com/navjot171693',
    },
    {
        name: 'Instagram',
        username: '@navjot_singh_24',
        description: 'Follow me',
        url: 'https://instagram.com/navjot_singh_24',
    },
    {
        name: 'HackerRank',
        username: '@navjotsinghsain1',
        description: '3-star badges in SQL & Problem Solving',
        url: 'https://www.hackerrank.com/profile/navjotsinghsain1',
    },
]
