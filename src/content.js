const linkedin = 'https://www.linkedin.com/in/ali-hussain-kazmi-a62411227/'

export const profile = {
  name: 'Ali Hussain Kazmi',
  github: 'https://github.com/AliKazmi123',
  linkedin,
  recommendations: linkedin + 'details/recommendations/',
  email: 'alikazmi187248@gmail.com',
  resume: import.meta.env.BASE_URL + 'assets/Ali-Hussain-Kazmi-Resume.pdf',
}

export const projects = [
  {
    id: 'iota', name: 'Perto IOTA', category: 'IoT & AI', domain: 'Building management platform',
    summary: 'Connecting buildings and heating systems through real-time telemetry, two-way device control, and AI-assisted design.',
    contributions: [
      'Designed and implemented parts of the building management platform, working with stakeholders through production deployment.',
      'Integrated LoRaWAN heat and power meters through The Things Network. Decoded telemetry for live dashboards and implemented downlinks for device commands.',
      'Built BMS Creator to turn natural-language prompts into draft HVAC, heating flow, and wiring designs, along with an LLM-based optimization flowchart generator.',
      'Migrated the Laravel backend to Node.js, Express, Prisma, and PostgreSQL and tuned RDS with indexing and table partitioning.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL', 'AWS', 'LoRaWAN', 'Claude API'],
    url: 'https://perto.de/',
  },
  {
    id: 'flipsight', name: 'Flipsight', category: 'B2B SaaS', domain: 'Qualifications management',
    summary: 'A type-safe platform for managing workforce qualifications, supported by a reusable component library.',
    contributions: [
      'Developed product features in Next.js and TypeScript and delivered backend services with Node.js, tRPC, and Prisma.',
      'Created a shared Material UI component package and documented it in Storybook.',
      'Covered key flows with React Testing Library and Playwright and deployed services with Docker on AWS.',
    ],
    stack: ['Next.js', 'TypeScript', 'tRPC', 'Prisma', 'Storybook', 'Playwright'],
    url: 'https://flipsight.de/produkt/',
  },
  {
    id: 'vessel', name: 'Vessel Performance Manager', category: 'Maritime', domain: 'Fleet analytics',
    summary: 'Live vessel dashboards that put fuel consumption, speed over ground, and trim in one view.',
    contributions: [
      'Developed daily reporting and live sensor dashboards with React, Redux, and interactive charts.',
      'Built a trim visualization calculated from vessel sensor angles.',
      'Collaborated with data and backend engineers on deployments to on-premise vessel systems.',
    ],
    stack: ['React', 'Redux', 'Material UI', 'React Charts', 'Axios'],
    url: 'https://www.albis-mp.com/_files/ugd/5e155c_a858f8d7eebd4b4aa4afe54a6e93195b.pdf',
  },
  {
    id: 'crew', name: 'Crew Transfer System', category: 'Maritime', domain: 'Vessel operations',
    summary: 'Operational logs and automated summaries for crews working on offshore transfers.',
    contributions: [
      'Built interfaces for operational, incident, and weather logs.',
      'Automated summaries covering passenger transfers, turbine visits, and operational events such as pre-sail checks.',
    ],
    stack: ['React', 'Redux', 'Ant Design', 'PostgreSQL'],
    url: 'https://www.albis-mp.com/_files/ugd/5e155c_c26bbca6cf824045b1d2f51d860eee09.pdf',
  },
  {
    id: 'paaq', name: 'PAAQ', category: 'Mobile & Web', domain: 'Social Q&A',
    summary: 'A Q&A product connecting people with experts across different fields.',
    contributions: [
      'Built animations across the product.',
      'Integrated Contentful for editorial content, including news, FAQs, and articles.',
    ],
    stack: ['Next.js', 'TypeScript', 'Redux', 'Contentful', 'Node.js'],
    url: 'https://paaq.app/',
  },
  {
    id: 'diabetes', name: 'Defeat Diabetes', category: 'Mobile & Web', domain: 'Digital health',
    summary: 'Mobile and web product development for a health education program.',
    contributions: [
      'Maintained the React Native and web apps and shipped features across releases.',
      'Built Detox end-to-end automation for the marketing team.',
    ],
    stack: ['React Native', 'TypeScript', 'Firebase', 'Contentful', 'Detox'],
    url: 'https://www.defeatdiabetes.com.au/',
  },
  {
    id: 'rpa', name: 'Model Driven RPA Bot', category: 'Automation', domain: 'Robotic process automation',
    summary: 'A research prototype for modeling automation bots that can better tolerate changes in the interfaces they automate.',
    contributions: [
      'Researched why UI changes break traditional automation and helped design an abstraction layer to separate bot logic from interface details.',
      'Collaborated on a web interface for modeling bots with React, Node.js, and Express.',
      'Used Robot Framework in the prototype to demonstrate the model-driven automation workflow.',
    ],
    stack: ['React', 'Node.js', 'Robot Framework', 'Express'],
    url: profile.github + '/model-driven-RPA',
    linkLabel: 'View repository on GitHub',
  },
  {
    id: 'unilinq', name: 'Unilinq', category: 'Mobile & Web', domain: 'University communities',
    summary: 'A cross-platform app for Australian university students to join campus communities, find events, and chat with other members.',
    contributions: [
      'Built React Native screens and integrated Firebase Authentication.',
      'Implemented chat with text, media, and voice recordings, plus unread message counts and in-app and push notifications.',
      'Developed community and event flows, including joining and leaving communities and marking attendance at events.',
    ],
    stack: ['React Native', 'Firebase Authentication', 'Push notifications'],
  },
]

// Work experience transcribed from the supplied résumé.
export const experience = [
  {
    company: 'Perto GmbH', role: 'Senior Software Developer', where: 'Berlin', period: 'Jul 2025 – Present', url: 'https://perto.de/',
    details: [
      'Team leadership: lead and mentor the software engineering team; own architecture, technical strategy and delivery of the Perto IOTA building management platform, aligning engineering goals with business objectives.',
      'End-to-end delivery: manage the full project lifecycle from requirement gathering with stakeholders to production deployment; stay hands-on on critical features and review code to keep quality and timelines on track.',
      'Backend migration: migrated the backend from Laravel / PHP to Node.js / Express with Prisma and PostgreSQL; tuned RDS PostgreSQL with indexing and table partitioning.',
      'AI features: built BMS Creator, which turns natural-language prompts into structured first-draft BMS designs (HVAC, heating flows, wiring diagrams), and an LLM-based flowchart generator that visualizes optimization paths.',
      'LLM & data: integrated Claude, OpenAI, DeepSeek and Whisper into internal tools and customer modules; built a web crawler that collects, cleans and structures external data.',
      'Tech: React, AngularJS, TypeScript, Node.js, Express, Prisma, PostgreSQL, Jest, Docker, AWS, LoRaWAN, TTN, Claude API, OpenAI',
    ],
  },
  {
    company: 'Perto GmbH', role: 'Software Developer', where: 'Berlin', period: 'Jun 2024 – Jun 2025', url: 'https://perto.de/',
    details: [
      'Cloud: run the AWS infrastructure (ECS, EC2, RDS, Load Balancer, CodeBuild, CodePipeline) with Docker-based CI/CD deployments.',
      'IoT: bring buildings and heating systems online by integrating LoRaWAN heat and power meters through The Things Network, with payload decoding, encryption / decryption and downlink (backchannel) commands from the dashboard to field devices.',
      'Dashboards: built live monitoring dashboards (AngularJS, later React + TypeScript) on a Node.js telemetry API.',
    ],
  },
  {
    company: 'Flipsight', role: 'Full Stack Developer (Part-time)', where: 'Berlin', period: 'Sep 2023 – May 2024', url: 'https://flipsight.de/',
    details: [
      'Built features for a B2B qualification management SaaS with Next.js, TypeScript and Material UI.',
      'Created a shared UI component package documented in Storybook and reused across the product.',
      'Developed backend services with Node.js, Express, tRPC, Prisma and PostgreSQL; deployed with Docker on AWS.',
      'Covered features with unit tests (React Testing Library) and end-to-end tests (Playwright).',
    ],
  },
  {
    company: 'Albis Marine Performance', role: 'React Developer (Part-time)', where: 'Hamburg', period: 'Nov 2022 – Aug 2023', url: 'https://www.albis-mp.com/',
    details: [
      'Built data-heavy dashboards for vessel performance and crew transfer products with React, Redux and Material UI.',
      'Visualized live sensor data (fuel consumption, speed over ground, trim angle) with interactive charts.',
      'Deployed to on-premise servers mirroring onboard vessel systems, working closely with data and backend engineers.',
    ],
  },
  {
    company: 'TxLabz', role: 'Software Engineer (React & React Native)', where: 'Pakistan', period: 'Jan 2022 – Sep 2022', url: 'https://www.txlabz.com/',
    details: [
      'Delivered multiple Next.js web apps and React Native mobile apps for international clients.',
      'Built backend APIs with Node.js, Express and PostgreSQL; automated mobile end-to-end testing with Detox.',
    ],
  },
  {
    company: 'Esource 42 Ltd', role: 'Full Stack Developer', where: 'Pakistan', period: 'Jan 2021 – Jan 2022', url: 'https://esource42.com/',
    details: [
      'Built web and mobile applications with Next.js, React Native, Node.js and Express.',
      'Designed REST APIs on PostgreSQL and integrated them with web and mobile clients.',
    ],
  },
]

export const skills = [
  { title: 'Frontend & mobile', tags: ['React', 'Next.js', 'TypeScript', 'React Native', 'AngularJS', 'TanStack Query', 'Redux', 'Zustand', 'Material UI', 'Storybook'] },
  { title: 'Backend & data', tags: ['Node.js', 'Express', 'tRPC', 'Prisma', 'PostgreSQL', 'MySQL', 'REST', 'WebSockets', 'Laravel', 'Firebase'] },
  { title: 'Cloud & quality', tags: ['AWS ECS', 'EC2', 'RDS', 'Docker', 'CI/CD', 'CodePipeline', 'Jest', 'Playwright', 'Detox', 'React Testing Library'] },
  { title: 'IoT & applied AI', tags: ['LoRaWAN', 'The Things Network', 'BMS', 'HVAC', 'Device Telemetry', 'Claude API', 'OpenAI API', 'DeepSeek', 'Whisper'] },
]

export const repositories = [
  { name: 'PERN-Prisma-Docker', language: 'TypeScript', description: 'PostgreSQL, Express, React, and Node.js with Prisma and Docker.' },
  { name: 'Frontend-Challenge', language: 'TypeScript', description: 'A frontend engineering exercise written in TypeScript.' },
  { name: 'MdRPA-Library', language: 'Robot Framework', description: 'Robot Framework library for model-driven process automation.' },
]
