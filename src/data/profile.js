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
    'I build games and live-ops features in Unity, from gameplay systems and shaders to the reward loops players come back for. Right now I build BestPlay at Bluetile.',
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
  { id: 'skills', label: 'Skills' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    "I'm a Unity engineer from Zenica, Bosnia and Herzegovina. I've played games for as long as I can remember, and I've been making them for almost as long.",
    'I started out modding multiplayer games: running servers, writing server scripts, and making 3D models, maps and animations for mods. In primary school I competed in programming competitions and received the Golden Gear as one of the best technology students in the country. In high school I picked up Unity, 3D modelling and animation, and kept going.',
    'Today I build live-ops features for BestPlay, the rewards app and companion app for Bluetile games. I care most about what players feel: smooth animations, rewards that always arrive, and screens that look right in every language.',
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
      'BestPlay is a rewards app and the companion app for Bluetile games, on Android and iOS (where it ships as Playtest Pro). I work across its Unity / IL2CPP client: features end to end, backend integration, native plugins, performance and editor tooling.',
    highlights: [
      {
        icon: 'fa-solid fa-server',
        title: 'Server-driven features',
        text: 'Time-limited events and progression systems built end to end: REST API integration, lifecycles modelled as state machines, configuration through Remote Config, runtime-downloaded themes with localization overrides, push notifications and deep-link routing.',
      },
      {
        icon: 'fa-solid fa-layer-group',
        title: 'Reward & animation pipeline',
        text: 'Re-architected the reward pipeline around the backend as the single source of truth: an async queue with idempotent claims, ordered animation playback, and race-free handling of coroutines, app resume and screen changes.',
      },
      {
        icon: 'fa-solid fa-table-list',
        title: 'UI engineering',
        text: 'Pooled scroll lists with pinned rows, animated counters and transitions, particle-driven UI feedback with UIParticle and DOTween, and layouts that hold up across device sizes, safe areas and languages.',
      },
      {
        icon: 'fa-solid fa-file-image',
        title: 'Texture compression pipeline',
        text: 'Server-side KTX2 (Basis Universal) compression for remote images on a containerized Node.js service, with client-side transcoding, caching, HTTP revalidation and PNG fallback. Smaller downloads and less GPU memory.',
      },
      {
        icon: 'fa-solid fa-mobile-screen',
        title: 'Native iOS & Android',
        text: "iOS: an Objective-C plugin that swizzles UIKit's first-responder flow for native keyboard types and autofill, a UNUserNotificationCenter delegate for foreground pushes, and rich localized pushes in a Swift Notification Service Extension. Android: custom notification layouts in a native plugin and 16 KB page-size compliance.",
      },
      {
        icon: 'fa-solid fa-plug',
        title: 'Third-party integrations',
        text: 'Payout provider integrations end to end: API flows, web-based account linking, searchable provider lists and localized transaction history.',
      },
      {
        icon: 'fa-solid fa-gauge-high',
        title: 'Performance',
        text: 'Frame pacing and smoother scrolling, sprite atlasing, and culling so only what is on screen animates.',
      },
      {
        icon: 'fa-solid fa-screwdriver-wrench',
        title: 'Editor tooling',
        text: 'Unity editor tools for the team: a mock-server window that intercepts and merges backend responses with shareable presets, toolbar utilities, a localization overflow checker, and a UI exporter that renders layered screens for a web preview tool. Editor automation with Claude Code over MCP.',
      },
    ],
    tags: ['Unity', 'C#', 'IL2CPP', 'iOS', 'Android', 'Firebase', 'Remote Config', 'REST', 'UniTask', 'DOTween', 'Node.js', 'Docker', 'KTX2'],
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.bestplay.app', icon: 'fa-brands fa-google-play' },
      { label: 'App Store', url: 'https://apps.apple.com/app/playtest-pro-by-bestplay/id6503697761', icon: 'fa-brands fa-app-store-ios' },
    ],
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
    links: [{ label: 'rolla.app', url: 'https://www.rolla.app/', icon: 'fa-solid fa-arrow-up-right-from-square' }],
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
    links: [{ label: 'themastergames.com', url: 'https://themastergames.com/', icon: 'fa-solid fa-arrow-up-right-from-square' }],
  },
]

export const unityExpertise = [
  {
    icon: 'fa-solid fa-tower-broadcast',
    title: 'Live-ops & monetization',
    text: 'Server-driven features, Remote Config flags and A/B tests, ad mediation, push notifications, deep links and analytics instrumentation.',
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
    text: 'Animated UI systems, particle-driven feedback, pooled scroll lists, and responsive layouts for every screen size and language.',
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
  'Unity', 'IL2CPP', 'Unity DOTS', 'Shader Graph', 'HLSL', 'VFX Graph', 'Addressables', 'DOTween', 'UniTask',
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
  // Each project gets a tab. A project with a youtubeId shows the video, otherwise a project card.
  projects: [
    {
      id: 'bestplay',
      title: 'BestPlay',
      tab: 'BestPlay',
      image: '/bestplay_logo.png',
      platform: 'Android · Google Play',
      summary:
        'A rewards app and the companion app for Bluetile games. I work on its Unity / IL2CPP client: server-driven features, the reward and animation pipeline, native Android plugins, performance and editor tooling.',
      tags: ['Unity', 'C#', 'IL2CPP', 'Android', 'Firebase'],
      link: { label: 'View on Google Play', url: 'https://play.google.com/store/apps/details?id=com.bestplay.app', icon: 'fa-brands fa-google-play' },
    },
    {
      id: 'playtestpro',
      title: 'Playtest Pro by BestPlay',
      tab: 'Playtest Pro',
      image: '/playtestpro_logo.jpg',
      platform: 'iOS · App Store',
      summary:
        "The iOS release of BestPlay, built from the same Unity codebase. My iOS work goes into the native layer: an Objective-C plugin that swizzles UIKit's first-responder flow so Unity text fields get native keyboard types and autofill, thread-safe with os_unfair_lock; a UNUserNotificationCenter delegate that controls how pushes are presented while the app is open and hands their data to Unity; rich, localized notification types in a Swift Notification Service Extension; and Xcode post-build processing.",
      tags: ['Unity', 'C#', 'iOS', 'Objective-C', 'Swift', 'UIKit', 'UserNotifications'],
      link: { label: 'View on the App Store', url: 'https://apps.apple.com/app/playtest-pro-by-bestplay/id6503697761', icon: 'fa-brands fa-app-store-ios' },
    },
    {
      id: 'rolla',
      title: 'Rolla World',
      tab: 'Rolla',
      image: '/rollaapp_logo.jpg',
      // "Rolla World (beta) - First test ride". Leave empty to show the project card instead.
      youtubeId: '5R2oEmsb8as',
      summary:
        'An open-world running and cycling game built on Unity DOTS. I worked on vegetation and environment rendering, shaders, performance, multiplayer and build automation.',
      tags: ['Unity DOTS', 'HLSL', 'Shader Graph', 'Multiplayer'],
      link: { label: 'Visit rolla.app', url: 'https://www.rolla.app/', icon: 'fa-solid fa-arrow-up-right-from-square' },
    },
  ],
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
