export const profile = {
  firstName: 'Ajdin',
  lastName: 'Hukić',
  role: 'Unity Engineer',
  location: 'Zenica, Bosnia and Herzegovina',
  email: 'ajdinhukic007@gmail.com',
  phone: '+387 64 45 50 536',
  status: 'Open to work',
  resume: '/Ajdin_Hukic_resume.pdf',
  birthDate: import.meta.env.VITE_BIRTH_DATE,
  unitySince: '2017-12-01',
  headline:
    'I build games and live-ops features in Unity, from gameplay systems and shaders to the reward loops players come back for. Right now I build BestPlay at Bluetile, with Claude Code as part of my daily workflow.',
  socials: [
    { label: 'GitHub', url: 'https://github.com/AjdiNNN', icon: 'fa-brands fa-github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ajdin-huki%C4%87-720243203/', icon: 'fa-brands fa-linkedin-in' },
    { label: 'Instagram', url: 'https://www.instagram.com/hukicajdin/', icon: 'fa-brands fa-instagram' },
    { label: 'Sketchfab', url: 'https://sketchfab.com/ajdinnnn', icon: 'fa-solid fa-cube' },
  ],
}

export function yearsSince(dateString) {
  const start = new Date(dateString)
  if (Number.isNaN(start.getTime())) return null
  const today = new Date()
  let years = today.getFullYear() - start.getFullYear()
  const monthDifference = today.getMonth() - start.getMonth()
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < start.getDate())) years--
  return years
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'ai', label: 'AI workflow' },
  { id: 'skills', label: 'Skills' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    "I'm a Unity engineer from Zenica, Bosnia and Herzegovina. I've played games for as long as I can remember, and I've been making them for almost as long.",
    'I started out modding multiplayer games: running servers, writing server scripts, and making 3D models, maps and animations for mods. In primary school I competed in programming competitions and received the Golden Gear as one of the best technology students in the country. In high school I picked up Unity, 3D modelling and animation, and kept going.',
    'Today I build live-ops features for a rewards app on iOS and Android. I care most about what players feel: smooth animations, rewards that always arrive, and screens that look right in every language.',
  ],
  focus: ['Gameplay systems', 'Live-ops features', 'UI & animation', 'Editor tooling', 'Performance'],
}

export const experience = [
  {
    company: 'Bluetile',
    product: 'BestPlay',
    role: 'Unity Engineer',
    period: 'Sep 2025 – Present',
    type: 'Full-time',
    mark: 'BP',
    current: true,
    summary:
      'BestPlay is a play-and-earn rewards app for iOS and Android: people earn cash and vouchers by playing games and completing tasks. I build live-ops features end to end on its Unity 6 / IL2CPP codebase, covering backend integration, native push notifications and the reward moments players see, plus the tools the team builds them with.',
    highlights: [
      {
        icon: 'fa-solid fa-sack-dollar',
        title: 'Cashpot live event',
        text: 'A recurring prize-pool event, end to end: event screens, progress with particle VFX, rewarded-ad boosters with pacing and cooldowns, a claim flow with cash flights, pushes and deep links. Events are re-themed remotely from theme packs, and an editor exporter gives the backend Theme Creator its live screen previews.',
      },
      {
        icon: 'fa-solid fa-ranking-star',
        title: 'Weekly leaderboards',
        text: 'API layer and system, avatar picker, animated medals and rank changes, a pinned user row that follows the scroll, result and claim popups, and new native Android push notification types.',
      },
      {
        icon: 'fa-solid fa-fire',
        title: 'Daily streaks & goals',
        text: 'A streak system with unlock timers, claim and recovery flows, cash and star rewards, push notifications, and home screen sections that can be A/B tested through Remote Config.',
      },
      {
        icon: 'fa-solid fa-coins',
        title: 'Reward pipeline rewrite',
        text: 'Rebuilt the coin reward queue and balance animations so the backend is the single source of truth. This removed duplicate, stuck and racing rewards across tasks, offerwalls, goals and ads.',
      },
      {
        icon: 'fa-solid fa-bolt',
        title: 'KTX2 image pipeline',
        text: 'A Cloud Run service (Node.js, Docker) converts every uploaded image to GPU-compressed KTX2. The client derives and decodes it, falls back to PNG when needed, and so downloads less and uses less memory for every remote image.',
      },
      {
        icon: 'fa-solid fa-wallet',
        title: 'Payouts & cashout',
        text: 'Tremendous payout integration, searchable payout options, PayPal flows, localized transaction history, and native iOS keyboard types with email autocomplete.',
      },
      {
        icon: 'fa-solid fa-gauge-high',
        title: 'Performance & polish',
        text: 'Smoother home scrolling and frame pacing, 120 Hz on Android, Android 16 KB page-size compliance, and a bottom navigation redesign A/B tested through Remote Config.',
      },
      {
        icon: 'fa-solid fa-screwdriver-wrench',
        title: 'Team tooling',
        text: 'Editor tools for the team: a backend response mocking window with shareable presets, a toolbar preset selector, and a text overflow checker for 30+ languages.',
      },
    ],
    tags: ['Unity 6', 'C#', 'IL2CPP', 'iOS', 'Android', 'Firebase', 'Remote Config', 'AppLovin MAX', 'DOTween', 'UniTask', 'GCP Cloud Run', 'Node.js', 'Claude Code'],
    link: { label: 'BestPlay on Google Play', url: 'https://play.google.com/store/apps/details?id=com.bestplay.app' },
  },
  {
    company: 'Rolla',
    role: 'Unity Engineer',
    period: 'Jun 2024 – Jun 2025',
    type: 'Full-time',
    logo: '/rollaapp_logo.jpg',
    summary: 'An open-world running and cycling game built on Unity DOTS.',
    points: [
      'Built custom rendering for vegetation and environments, raising visual quality without losing performance.',
      'Wrote shaders in Shader Graph and HLSL, and used Unity Profiler and Windows Performance Analyzer to improve frame rate and memory use.',
      'Worked on multiplayer: socket connections to backend services, plus the server connection and the display of other players.',
      'Automated build pipelines together with DevOps.',
    ],
    tags: ['Unity DOTS', 'HLSL', 'Shader Graph', 'Multiplayer', 'Profiling', 'CI/CD'],
    link: { label: 'rolla.app', url: 'https://www.rolla.app/' },
  },
  {
    company: 'Black Top Games',
    role: 'Unity Developer',
    period: 'Feb 2021 – May 2024',
    type: 'Part-time, full-time from Oct 2023 · Remote',
    mark: 'BT',
    summary: 'Gameplay, UI and multiplayer work across several titles.',
    points: [
      'Tycoon game: animated UI systems and a solid foundation for the game-mechanics calculations.',
      "Real-time multiplayer for a motion-controlled ball racing game, using Unity's new multiplayer stack and the device accelerometer.",
      'Internal tools that made work faster for artists, animators and the rest of the team.',
    ],
    tags: ['UI animation', 'Multiplayer', 'Motion controls', 'Editor tools'],
  },
  {
    company: 'Master Games Studio',
    role: 'Unity Developer',
    period: 'Dec 2017 – Sep 2020',
    type: 'Freelance',
    mark: 'MG',
    summary: 'Freelance work on mobile casual games.',
    points: [
      'Gameplay, touch controls and platform-specific optimisation for mobile casual games.',
      '3D modelling and UV mapping for game assets.',
    ],
    tags: ['Mobile', 'Casual games', '3D modelling'],
    link: { label: 'themastergames.com', url: 'https://themastergames.com/' },
  },
]

export const aiWorkflow = {
  intro:
    "At BestPlay, Claude Code is part of how I ship. I use it as a fast pair programmer that I direct and review: it reads the codebase, drives the Unity Editor and proposes changes. I own the design, read every diff, and check the result in the editor before it goes to review.",
  principles: [
    'Plans are approved before any file changes',
    'Small diffs, each one reviewed by me',
    'Verified in the live editor: compile, tests, screenshots',
    'Root causes fixed, not symptoms patched',
  ],
  practices: [
    {
      icon: 'fa-solid fa-book-open',
      title: 'Context as code',
      text: 'I write and maintain per-feature CLAUDE.md guides (Cashpot, Streak, Notifications), so the agent, and every new teammate, learns how a feature is wired and where it breaks before touching it.',
    },
    {
      icon: 'fa-brands fa-unity',
      title: 'An agent inside the Unity Editor',
      text: "Claude connects to the running editor over MCP and the Unity CLI. It inspects prefabs and scenes through Unity's own APIs, compiles, runs tests, enters Play Mode and captures screenshots to check UI changes.",
    },
    {
      icon: 'fa-brands fa-figma',
      title: 'Figma to Unity',
      text: 'The weekly leaderboard screens started as Figma designs turned into Unity UI prefabs through an MCP pipeline. I then refined layout, fonts and states by hand.',
    },
    {
      icon: 'fa-solid fa-users',
      title: 'A shared setup for the team',
      text: "I shared the Unity CLI skill and an allowlist of read-only commands with the team, so everyone's Claude Code drives the editor the same safe way.",
    },
    {
      icon: 'fa-solid fa-code-pull-request',
      title: 'Reviewed, then verified',
      text: 'Pull requests get an automated Claude review next to human review. For bugs, I have Claude list competing hypotheses and rule them out against logs and git history.',
    },
  ],
  tools: ['Claude Code', 'MCP', 'Unity CLI', 'Figma', 'GitHub Actions'],
}

export const unityExpertise = [
  {
    icon: 'fa-solid fa-tower-broadcast',
    title: 'Live-ops & monetization',
    text: 'Remote Config feature flags and A/B tests, rewarded ads with pacing, push notifications and deep links, and analytics events for every feature.',
  },
  {
    icon: 'fa-solid fa-globe',
    title: 'Open worlds & performance',
    text: 'Unity DOTS, custom vegetation and environment rendering, and profiling with Unity Profiler and Windows Performance Analyzer.',
  },
  {
    icon: 'fa-solid fa-network-wired',
    title: 'Multiplayer',
    text: 'Socket connections to backend services, server connection and player display, and real-time multiplayer with Unity networking.',
  },
  {
    icon: 'fa-solid fa-pen-nib',
    title: 'UI & animation',
    text: 'Animated UI systems, reward flows with particle feedback, and responsive layouts for every screen size and 30+ languages.',
  },
  {
    icon: 'fa-solid fa-burst',
    title: 'VFX & shaders',
    text: 'VFX Graph and particle systems, plus custom shaders in Shader Graph and HLSL.',
  },
  {
    icon: 'fa-solid fa-gamepad',
    title: 'Gameplay systems',
    text: 'Procedural 2D worlds with day/night cycles, hex-based turn-based strategy with procedural maps, inventories and accelerometer motion controls.',
  },
  {
    icon: 'fa-solid fa-gears',
    title: 'Tools & pipelines',
    text: 'Editor tools for artists, QA and developers, build automation with DevOps, and cloud services that feed the game its content.',
  },
  {
    icon: 'fa-solid fa-mobile-screen',
    title: 'Native mobile',
    text: 'iOS and Android plugins, custom notification layouts, native keyboards and autocomplete, IL2CPP and platform compliance.',
  },
]

export const programmingLanguages = [
  { name: 'C#', icon: 'c-sharp', level: 'Expert', value: 90, note: 'My main language: years of Unity gameplay, tools and systems.' },
  { name: 'JavaScript', icon: 'javascript', level: 'Advanced', value: 80, note: 'From my first websites to Vue apps and Node services.' },
  { name: 'SQL', icon: 'sql', level: 'Advanced', value: 80, note: 'Complex queries, functions, triggers and routines.' },
  { name: 'Vue.js', icon: 'vue', level: 'Proficient', value: 65, note: 'In-game browser UIs for a RAGE:MP server, and this site.' },
  { name: 'PHP', icon: 'php', level: 'Proficient', value: 65, note: 'Game server panels and FlightPHP back ends.' },
  { name: 'Python', icon: 'pyhton', level: 'Proficient', value: 63, note: 'Scripts and tools, from hobby projects to university.' },
  { name: 'Java', icon: 'java', level: 'Intermediate', value: 55, note: 'OOP, JUnit and Selenium tests, Android apps at university.' },
  { name: 'Node.js', icon: 'node', level: 'Intermediate', value: 50, note: 'Server-side scripts for a GTA V multiplayer server.' },
  { name: 'C++', icon: 'c++', level: 'Familiar', value: 40, note: 'Courses and a year in high school, up to animated graphics.' },
  { name: 'C', icon: 'clang', level: 'Familiar', value: 40, note: 'Pointers, file I/O and the fundamentals at university.' },
  { name: 'Octave', icon: 'octave', level: 'Familiar', value: 35, note: 'Data processing for a machine learning course.' },
  { name: 'Go', icon: 'go', level: 'Familiar', value: 30, note: 'A small game for a programming languages course.' },
]

export const tools = [
  'Unity 6', 'IL2CPP', 'Unity DOTS', 'Shader Graph', 'HLSL', 'VFX Graph', 'Addressables', 'DOTween', 'UniTask',
  'Firebase', 'AppLovin MAX', 'Git', 'Docker', 'GCP Cloud Run', 'Claude Code', 'Figma',
]

export const education = [
  { school: 'International Burch University', degree: 'Bachelor of Information Technologies', period: '2020 – 2023', place: 'Sarajevo, BA' },
  { school: 'Prva Gimnazija', degree: 'Department of ICT', period: '2016 – 2020', place: 'Zenica, BA' },
]

export const spokenLanguages = [
  { name: 'Bosnian', level: 'Native', value: 100, note: 'My native language. I also understand the other languages of the former Yugoslavia.' },
  { name: 'English', level: 'Fluent', value: 90, note: 'Learned from age 9 through school, the web and games, then studied at an English-language university.' },
  { name: 'German', level: 'Intermediate · B1–B2', value: 40, note: 'Learned from age 11 through primary and high school.' },
]

export const portfolio = {
  rolla: {
    // "Rolla World (beta) - First test ride". Leave empty to show the project card instead.
    youtubeId: '5R2oEmsb8as',
    summary:
      'An open-world running and cycling game built on Unity DOTS. I worked on vegetation and environment rendering, shaders, performance, multiplayer and build automation.',
    url: 'https://www.rolla.app/',
    tags: ['Unity DOTS', 'HLSL', 'Shader Graph', 'Multiplayer'],
  },
  steamWidget: 'https://store.steampowered.com/widget/1555470/',
  sketchfab: [
    { title: 'Sink', id: '71ff5a9dc9b74f43923a88e1c5c03b8a' },
    { title: 'Kitchen element', id: '227f3481304148458212ce0f5fc579c5' },
    { title: 'Axe', id: '92b5ddbaf4164b7ea7529f3a318a9bea' },
    { title: 'Stove', id: 'd03c345ea1384673a2db555264b6dcb9' },
    { title: 'Chair', id: '40645c2236a244b0aa473254c45931c0' },
    { title: 'Table', id: '8e5bb57bbea846088b29641a2ce6c870' },
    { title: 'Dining table', id: 'ec1471e427564e1ab676b34ebe5019ab' },
    { title: 'Table', id: '73dc4f87b9e24f1d9782606e75351749' },
    { title: 'Futuristic shotgun', id: '67a4cb120eaa497a866fe074e78335c7' },
  ],
}
