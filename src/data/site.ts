/**
 * All the content of the site lives in this file.
 * To update the portfolio, edit the values below; the components only handle layout.
 */

export const site = {
    name: 'Pouya Molaei',
    role: 'Full-stack developer',
    location: 'Toronto, ON',
    url: 'https://pouyainmotion.com',
    email: 'hello@pouyainmotion.com',
    description:
        'Full-stack developer in Toronto. Frontend roots in JavaScript and TypeScript, now building backend systems in Java and Spring and recording the process on YouTube.',
    links: {
        github: 'https://github.com/PooyaMolaei',
        linkedin: 'https://www.linkedin.com/in/pouyamolaei',
        youtube: 'https://www.youtube.com/@Pouyainmotion',
        apexSeries:
            'https://youtube.com/playlist?list=PLaEpjUpR_5fI&si=kL73CQYEgy4alar5',
    },
} as const;

export const navigation = [
    {label: 'Projects', href: '#projects'},
    {label: 'Skills', href: '#skills'},
    {label: 'Videos', href: '#videos'},
    {label: 'About', href: '#about'},
] as const;

export const hero = {
    headline:
        'I build software end to end, from the interface to the systems behind it.',
    intro: 'Frontend roots in JavaScript and TypeScript. Now building backend systems in Java and Spring, and recording the process on YouTube.',
    currentlyBuilding: [
        {name: 'Apex', summary: 'Core banking engine in Java, built on video'},
        {
            name: 'SkyLane',
            summary:
                'Drone traffic control system on Spring, Kafka and Kubernetes',
        },
    ],
} as const;

export type ProjectStatus = 'in-progress' | 'coming-soon';

export type Project = {
    title: string;
    status: ProjectStatus;
    summary: string;
    detail?: string;
    tags: string[];
    links: {label: string; href: string}[];
};

export const projects: Project[] = [
    {
        title: 'Apex core banking engine',
        status: 'in-progress',
        summary:
            'A core banking engine written in Java and developed in the open as a YouTube series, starting with a full tour of the codebase.',
        detail: 'A REST API for deposits, withdrawals, transfers and transaction history, secured with JWT authentication.',
        tags: [
            'Java 21',
            'Spring Boot',
            'Spring Security',
            'Spring Data JPA',
            'PostgreSQL',
            'JWT',
            'JUnit & Mockito',
            'Docker Compose',
            'GitHub Actions',
        ],
        links: [
            {
                label: 'View code',
                href: 'https://github.com/PooyaMolaei/apex-core-banking-engine',
            },
            {label: 'Watch the series', href: site.links.apexSeries},
        ],
    },
    {
        title: 'SkyLane',
        status: 'in-progress',
        summary:
            'A drone traffic control system: a full-scale Spring backend being built with event streaming, caching, security and AI features, containerised and designed to run on Kubernetes.',
        detail: 'Built in five planned stages, each reviewed and logged.',
        tags: [
            'Spring Boot',
            'Spring Security',
            'Spring AI',
            'jwt',
            'Oauth2',
            'roled-based access',
            'Kafka',
            'Redis',
            'Docker',
            'Kubernetes',
            'PostGIS',
            'Flyway',
            'Testcontainers',
        ],
        links: [
            {
                label: 'View code',
                href: 'https://github.com/PooyaMolaei/Skylane',
            },
        ],
    },
    {
        title: 'SkyLane Console',
        status: 'coming-soon',
        summary: 'The web frontend for SkyLane.',
        tags: [],
        links: [],
    },
];

export const skills = [
    {
        title: 'Frontend',
        note: 'Where I started, and still the part users see first.',
        items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML', 'CSS'],
    },
    {
        title: 'Backend',
        note: 'APIs, business logic and security.',
        items: [
            'Java',
            'Spring Boot',
            'Spring Security',
            'Node.js',
            'Express',
            'REST APIs',
        ],
    },
    {
        title: 'Infrastructure and data',
        note: 'Running services reliably once they are built.',
        items: ['Docker', 'Kubernetes', 'Kafka', 'Redis', 'Git'],
    },
] as const;

export const videos = {
    heading: 'I build in public',
    body: 'Apex is developed on camera, one video at a time. You can watch how I read a codebase, make design decisions and explain trade-offs, not just the finished result.',
} as const;

export const about = {
    heading: 'A frontend developer who went looking for the rest of the stack',
    paragraphs: [
        'I started on the frontend, building interfaces in JavaScript and TypeScript. That taught me to care about how software feels to the person using it.',
        "Now I'm going deep on the backend: Java, Spring and the infrastructure around them. I learn best by building real systems and explaining them, which is why Apex is recorded as a video series and SkyLane is built stage by stage.",
        'I also hold a diploma in cyber security, so authentication, access control and input validation are part of how I build from the start. Much of the Apex series is about exactly that: finding security flaws in my own code and fixing them on camera.',
        "I'm based in Toronto and looking for a full-stack role where I can own features from the database to the browser.",
    ],
    education: {
        credential: 'Diploma in Cyber Security',
        school: 'BrainStation',
        year: '2024',
    },
} as const;

export const contact = {
    heading: "Let's talk",
    body: 'Open to full-stack and back-end developer roles in Toronto or remote. The fastest way to reach me is email.',
} as const;
