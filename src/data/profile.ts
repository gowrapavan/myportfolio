/**
 * Single source of truth for professional information.
 * Imported by the UI, SEO component, sitemap/JSON-LD and the chatbot Netlify Function.
 * Keep this file free of browser-only code (it is also bundled server-side).
 * Only put facts here that can be verified. No invented metrics.
 */
export const SITE_URL = 'https://gowrapavan.netlify.app';

export const profile = {
  name: 'Gowra Pavan Kumar',
  firstName: 'Pavan',
  headline: 'Full-Stack Developer | AI Automation Engineer | Product Builder',
  roleShort: 'Full-Stack Developer & AI Automation Engineer',
  location: 'Guntur, Andhra Pradesh, India',
  email: 'gowrapavankumar2004@gmail.com',
  phone: '+91 9642027908', // shown on the site only; deliberately NOT part of the chatbot context
  phoneHref: 'tel:+919642027908',
  summary:
    'I build and deploy complete web applications, and I automate the data and content workflows behind them with Python, GitHub Actions and LLM APIs. My work spans React/Next.js front ends, Supabase and REST back ends, scheduled data pipelines and AI-assisted tooling.',
  /** First-person intro shown on the home page. Every claim here is backed by src/data/projects.ts. */
  statement:
    'I build web apps and the automation behind them. My best-documented work is Goal4U, a football app fed by twelve scheduled GitHub Actions workflows I wrote, and an AI Twin you can ask about everything on this site.',
  /** Carried over from the v7 hero ("Available for new opportunities"). Owner: confirm or change. */
  availability: 'Open to freelance work, remote',
  experienceNote:
    'Independent projects since 2025 and freelance client work since early 2026. No full-time employment is claimed.',
  links: {
    portfolio: SITE_URL,
    github: 'https://github.com/gowrapavan',
    linkedin: 'https://www.linkedin.com/in/gowrapavan',
  },
  /** Shown in the Career section and given to the chatbot. */
  experience: [
    {
      title: 'Freelance Full-Stack Developer',
      org: 'Freelance clients',
      date: 'Early 2026 – Present',
      from: '2026-01',
      to: null as string | null,
      current: true,
      desc: 'Building full-stack web applications, scrapers, automation and API integrations for clients. Works in React, Next.js, Python and Supabase, with CI/CD through GitHub Actions.',
    },
    {
      title: 'Independent Product Developer',
      org: 'Personal projects',
      date: '2025 – Present',
      from: '2025-01',
      to: null as string | null,
      current: true,
      desc: 'Designing, building and shipping my own products, including Goal4U and its data pipeline, ZiloPlay, the AI Twin and the Gowra API.',
    },
    {
      title: 'AWS Cloud Banking Analytics',
      org: 'Virtual internship',
      date: 'Dec 2024 – Mar 2025',
      from: '2024-12',
      to: '2025-03' as string | null,
      current: false,
      desc: 'Explored cloud infrastructure and analytics tools, gaining hands-on experience with AWS services tailored for financial data processing.',
    },
  ],
  education: [
    { degree: 'B.Tech in Information Technology', school: 'Kallam Haranadhareddy Institute of Technology', years: '2021 – 2025', from: '2021-01', to: '2025-01' },
    { degree: 'Intermediate (MPC)', school: 'Narayana Junior College', years: '2019 – 2021', from: '2019-01', to: '2021-01' },
    { degree: 'CBSE – Class X', school: 'Dr. K.L.P Public School', years: '2019', from: '2019-01', to: '2019-07' },
  ],
  skills: {
    languages: ['JavaScript', 'TypeScript', 'Python'],
    frontend: ['React', 'Next.js', 'Vite', 'Tailwind CSS'],
    backend: ['Node.js', 'REST APIs', 'Supabase (PostgreSQL)', 'Netlify Functions'],
    automation: ['GitHub Actions', 'Playwright', 'Web scraping', 'Apify Actors', 'CI/CD'],
    ai: ['Groq', 'OpenAI', 'Gemini', 'Anthropic'],
    tools: ['Git & GitHub', 'Vite', 'Postman', 'Vercel', 'Netlify'],
    other: ['SEO optimization', 'OpenCV', 'YOLOv5'],
  },
  // Taken from the previous version of this site; keep only items the owner can document.
  credentials: [
    'Virtual internships: Google AI-ML, Salesforce Developer, Google Android Developer, AWS Cloud Banking Analytics (Dec 2024 – Mar 2025)',
    'Certifications: AWS Cloud Practitioner, Machine Learning with Python, Linux Essentials (NetAcad), Cybersecurity Essentials (Cisco), JavaScript Essentials 1',
  ],
} as const;

/**
 * Pavan's own answers to the questions visitors ask the AI Twin that no project or post can answer
 * (how he works, what he is improving, where he is heading). They are given to the chatbot as "in his own words".
 * Nothing here is shown on the page, and the chatbot never invents what is left empty.
 * To keep every chat request small, only the notes that match the visitor's question are sent (see ownerNotesFor);
 * the keys in CORE_NOTES are always sent.
 */
export const ownerNotes: Record<string, string> = {
  // ----- about him -----
  interests: "I enjoy building independent products, experimenting with AI agents and automation, exploring new technologies and working on scientific ideas. I'm particularly interested in turning complex technical concepts into practical applications.",
  buildStyle: "Both. Starting from scratch gives me freedom to design the architecture properly, but I also enjoy improving existing applications because solving real-world problems and making products more usable is equally interesting.",
  growthAreas: "Right now I'm improving how I build reliable AI-powered systems, agentic workflows, backend architecture and production-level software engineering. I'm still improving my system design, production-scale engineering and managing complex projects with better prioritization.",
  goals: 'To become an AI-native product engineer who can independently design, build and ship complete products, from architecture to deployment, and to contribute to technically meaningful research.',
  workStyle: 'Curious, persistent, solution-oriented.',
  personality: "I enjoy solving difficult problems and learning by building real applications. I care about the quality of what I build, and I'd rather spend time finding a proper solution than deliver something that only looks finished.",
  clientShouldKnow: "I'm genuinely curious about the problems behind the requirements, not just the implementation. I like understanding why something needs to exist, challenging inefficient approaches and finding better ways to solve the problem.",
  // ----- how he works -----
  aiWorkflow: "I work with ChatGPT, Claude, Gemini and other LLM APIs. I use AI for architecture discussions, debugging, code reviews, exploring solutions, documentation and test generation, and I also integrate LLMs directly into applications. I don't blindly trust generated code: I review the logic, check dependencies and security implications, test edge cases, run the application and validate the output, and for important functionality I write or run automated tests.",
  workProcess: "I first understand the client's actual problem and requirements, then clarify scope, discuss the approach and estimate, break the work into milestones, build and test each part, share progress, collect feedback, and deliver the tested solution with relevant documentation.",
  communication: "Direct and transparent communication by email or the client's preferred platform. I share meaningful progress updates, explain blockers early, and communicate whenever a requirement or timeline changes.",
  projectFit: 'I prefer AI automation, web scraping, browser automation, full-stack applications, API integrations, AI-powered products and backend systems. I would avoid unrealistic deadlines, unclear requirements, unethical automation, misleading practices, and work without a clear agreement on scope and payment.',
  howToStart: "Email me a short description of the problem, expected outcome, relevant links or references, preferred timeline and approximate budget. I'll review it and reply with questions or a proposed approach.",
  // ----- business (always sent) -----
  availability: 'Available for freelance work, working remotely from India.',
  rate: '$15 USD per hour (negotiable depending on scope and complexity). Also open to fixed-price projects depending on scope, complexity and deliverables.',
  hoursPerWeek: 'About 30 to 40 hours per week.',
  startTime: 'Can generally start within a week, depending on current project commitments and the scope of the new project.',
  workingHours: 'Based in India (IST, UTC+5:30). Flexible with scheduling and can arrange reasonable overlap with European and US working hours.',
  payment: 'Currently accepts UPI and bank transfers. International payment arrangements can be discussed before a project starts.',
  // ----- proof -----
  proudestProject: "AI Clip Studio. I'm proud of the engineering involved in bringing together video processing, transcription, editing workflows, backend services and a structured SaaS architecture. It represents my interest in building complete products rather than isolated features.",
  projectRoles: 'PNP: a full-stack e-commerce app with Next.js, Supabase, Zustand and role-based access control, built together with Ch. Mohith Sankar. AI Twin: an AI-powered portfolio assistant using Groq and Supabase, connected to my profile, projects, posts and development logs. AI Developer Logger: an automated development-logging pipeline using GitHub Actions, Groq and Supabase. Hand Gesture Recognition: a computer-vision project using YOLOv5. I describe these as actual engineering work rather than claiming unverified performance metrics.',
  usersAndTraffic: 'There are no verified public user or traffic numbers to quote. Describe projects by what they actually do, never by invented adoption metrics.',
};

/** Always sent, because business questions are the most common and must never be answered from guesswork. */
const CORE_NOTES = ['availability', 'rate', 'hoursPerWeek', 'startTime', 'workingHours', 'payment'];

/** Which words in a visitor's question bring which notes into the prompt. */
const NOTE_TOPICS: Record<string, RegExp> = {
  interests: /interest|enjoy|hobb|passion|free time|outside (of )?work|for fun|learn|explor|science|scientific/i,
  buildStyle: /scratch|existing|improv|from the ground|approach|prefer|style|rebuild|refactor/i,
  growthAreas: /improv|learning|weak|not good|growth|grow|skill|strength|better at|develop/i,
  goals: /goal|future|years|become|career|aspir|plan|dream|vision|research/i,
  workStyle: /personal|attitude|work ethic|character|what is he like|who is he|describe|colleague|three words|mindset|like to work/i,
  personality: /personal|attitude|work ethic|character|what is he like|who is he|describe|mindset|like to work|curious|passion|care/i,
  clientShouldKnow: /why (should|would|hire|choose)|stand out|unique|different|special|should (i|we) hire|worth|know about him|best thing/i,
  aiWorkflow: /\bai\b|chatgpt|claude|gemini|copilot|assistant|llm|generated|trust|review|quality|test/i,
  workProcess: /process|workflow|how (do|does) (you|he) work|start a project|deliver|milestone|scope|estimate|steps|first message|onboard/i,
  communication: /communicat|update|report|progress|email|slack|keep me|check.?in|meeting|call/i,
  projectFit: /kind of project|type of project|turn down|avoid|accept|decline|refuse|specialis|specializ|good fit|what (do|does) (you|he) (do|take)|services|offer/i,
  howToStart: /start|begin|hire|contact|brief|engage|get in touch|proposal|next step|reach|quote|budget/i,
  proudestProject: /proud|best (project|work)|favou?rite|highlight|flagship|biggest|most (impressive|complex)|clip studio/i,
  projectRoles: /\bpnp\b|ai twin|logger|gesture|your part|his part|role|contribut|result|outcome|built|worked on/i,
  usersAndTraffic: /user|traffic|adoption|metric|customer|feedback|number|visitors|scale|how many|revenue/i,
};

/** The owner notes to send for this question: the core business notes plus any whose topic words appear in the question. */
export function ownerNotesFor(question: string, notes: Record<string, string> = ownerNotes): string {
  const keys = Object.keys(notes).filter((k) => notes[k]?.trim() && (CORE_NOTES.includes(k) || NOTE_TOPICS[k]?.test(question)));
  return keys.map((k) => `IN HIS OWN WORDS (${k}): ${notes[k].trim()}`).join('\n');
}

/** Plain-text profile used as chatbot context (server side). */
export const profileContext = (): string => `
NAME: ${profile.name}
POSITIONING: ${profile.headline}
LOCATION: ${profile.location}
TIMEZONE: India Standard Time (UTC+5:30), from his location
SUMMARY: ${profile.summary}
EXPERIENCE NOTE: ${profile.experienceNote}
EDUCATION (finished unless it says in progress): ${profile.education.map(e => `${e.degree}, ${e.school} (${e.years}${Number(e.to.slice(0, 4)) <= new Date().getFullYear() ? ', completed' : ', in progress'})`).join('; ')}
SKILLS: ${Object.entries(profile.skills).map(([k, v]) => `${k}: ${v.join(', ')}`).join(' | ')}
AI SERVICES HE HAS WORKED WITH: ${profile.skills.ai.join(', ')}. Documented uses: Groq powers this AI Twin, with Google Gemini as a backup, and an LLM summarises each push to main in the AI Developer Logger. How he uses AI assistants such as Claude, Gemini or ChatGPT in his day-to-day coding is not documented.
WORK: ${profile.experience.map(e => `${e.title}, ${e.org} (${e.date})`).join('; ')}
CREDENTIALS: ${profile.credentials.join(' ')}
LINKS: GitHub ${profile.links.github}; LinkedIn ${profile.links.linkedin}; Portfolio ${profile.links.portfolio}
EMAIL: ${profile.email}
`.trim();
