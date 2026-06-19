const courses = [
  {
    title: "Python for Everybody - Full Beginner Course",
    provider: "freeCodeCamp",
    category: ["language", "beginner", "certificate"],
    level: "Beginner",
    duration: "4h 26m",
    views: "Python",
    link: "https://www.freecodecamp.org/learn/scientific-computing-with-python/",
    icon: "Py",
    thumb: "Python",
    tone: "tone-blue"
  },
  {
    title: "Java Programming and Software Engineering Fundamentals",
    provider: "Coursera / Duke University",
    category: ["language", "beginner", "certificate"],
    level: "Beginner",
    duration: "5 courses",
    views: "Java",
    link: "https://www.coursera.org/specializations/java-programming",
    icon: "Ja",
    thumb: "Java",
    tone: "tone-red"
  },
  {
    title: "CS50x: Introduction to Computer Science",
    provider: "Harvard University",
    category: ["language", "beginner", "certificate"],
    level: "Beginner",
    duration: "12 weeks",
    views: "C, Python, SQL",
    link: "https://cs50.harvard.edu/x/",
    icon: "CS",
    thumb: "CS50x",
    tone: "tone-ink"
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    provider: "freeCodeCamp",
    category: ["language", "web", "certificate"],
    level: "Beginner",
    duration: "300h",
    views: "JavaScript",
    link: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/",
    icon: "JS",
    thumb: "JavaScript",
    tone: "tone-yellow"
  },
  {
    title: "Responsive Web Design Certification",
    provider: "freeCodeCamp",
    category: ["web", "beginner", "certificate"],
    level: "Beginner",
    duration: "300h",
    views: "HTML, CSS",
    link: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
    icon: "HT",
    thumb: "HTML + CSS",
    tone: "tone-blue"
  },
  {
    title: "MDN Front-end Developer Curriculum",
    provider: "Mozilla Developer Network",
    category: ["web", "beginner", "project"],
    level: "Beginner",
    duration: "Self-paced",
    views: "Web platform",
    link: "https://developer.mozilla.org/en-US/curriculum/",
    icon: "MD",
    thumb: "Front-end",
    tone: "tone-gray"
  },
  {
    title: "React - The Official Tutorial and Learn Path",
    provider: "React",
    category: ["framework", "web", "project"],
    level: "Intermediate",
    duration: "Self-paced",
    views: "React",
    link: "https://react.dev/learn",
    icon: "Re",
    thumb: "React",
    tone: "tone-cyan"
  },
  {
    title: "Node.js and Express.js Full Course",
    provider: "freeCodeCamp",
    category: ["framework", "web", "project"],
    level: "Intermediate",
    duration: "8h 16m",
    views: "Backend",
    link: "https://www.youtube.com/watch?v=Oe421EPjeBE",
    icon: "No",
    thumb: "Node + Express",
    tone: "tone-green"
  },
  {
    title: "Django for Everybody Specialization",
    provider: "University of Michigan",
    category: ["framework", "web", "certificate"],
    level: "Intermediate",
    duration: "4 courses",
    views: "Python web",
    link: "https://www.coursera.org/specializations/django",
    icon: "Dj",
    thumb: "Django",
    tone: "tone-green"
  },
  {
    title: "Spring Boot Tutorial for Beginners",
    provider: "freeCodeCamp",
    category: ["framework", "web", "project"],
    level: "Intermediate",
    duration: "3h 12m",
    views: "Java backend",
    link: "https://www.youtube.com/watch?v=vtPkZShrvXQ",
    icon: "Sp",
    thumb: "Spring Boot",
    tone: "tone-green"
  },
  {
    title: "SQL and Relational Databases",
    provider: "Khan Academy",
    category: ["data", "beginner"],
    level: "Beginner",
    duration: "Self-paced",
    views: "SQL",
    link: "https://www.khanacademy.org/computing/computer-programming/sql",
    icon: "SQL",
    thumb: "SQL",
    tone: "tone-blue"
  },
  {
    title: "Machine Learning Specialization",
    provider: "DeepLearning.AI / Stanford Online",
    category: ["data", "certificate"],
    level: "Intermediate",
    duration: "3 courses",
    views: "AI",
    link: "https://www.coursera.org/specializations/machine-learning-introduction",
    icon: "AI",
    thumb: "Machine Learning",
    tone: "tone-lavender"
  },
  {
    title: "The Odin Project - Full Stack JavaScript",
    provider: "The Odin Project",
    category: ["web", "framework", "project"],
    level: "Intermediate",
    duration: "Self-paced",
    views: "Full stack",
    link: "https://www.theodinproject.com/paths/full-stack-javascript",
    icon: "OP",
    thumb: "Full Stack JS",
    tone: "tone-ink"
  },
  {
    title: "C++ Programming Course - Beginner to Advanced",
    provider: "freeCodeCamp",
    category: ["language", "project"],
    level: "Beginner",
    duration: "31h",
    views: "C++",
    link: "https://www.youtube.com/watch?v=8jLOx1hD3_o",
    icon: "C++",
    thumb: "C++",
    tone: "tone-gray"
  },
  {
    title: "Go Programming Language Tutorial",
    provider: "freeCodeCamp",
    category: ["language", "web"],
    level: "Beginner",
    duration: "6h 24m",
    views: "Go",
    link: "https://www.youtube.com/watch?v=YS4e4q9oBaU",
    icon: "Go",
    thumb: "Go",
    tone: "tone-cyan"
  },
  {
    title: "Rust Programming Course for Beginners",
    provider: "freeCodeCamp",
    category: ["language", "project"],
    level: "Beginner",
    duration: "13h",
    views: "Rust",
    link: "https://www.youtube.com/watch?v=BpPEoZW5IiY",
    icon: "Rs",
    thumb: "Rust",
    tone: "tone-red"
  },
  {
    title: "TypeScript Handbook and Beginner Path",
    provider: "Microsoft",
    category: ["language", "web"],
    level: "Intermediate",
    duration: "Self-paced",
    views: "TypeScript",
    link: "https://www.typescriptlang.org/docs/handbook/intro.html",
    icon: "TS",
    thumb: "TypeScript",
    tone: "tone-blue"
  },
  {
    title: "Angular Tutorial: Tour of Heroes",
    provider: "Angular",
    category: ["framework", "web", "project"],
    level: "Intermediate",
    duration: "Self-paced",
    views: "Angular",
    link: "https://angular.dev/tutorials/first-app",
    icon: "Ng",
    thumb: "Angular",
    tone: "tone-red"
  },
  {
    title: "Vue.js Official Guide",
    provider: "Vue",
    category: ["framework", "web", "project"],
    level: "Beginner",
    duration: "Self-paced",
    views: "Vue",
    link: "https://vuejs.org/guide/introduction.html",
    icon: "Vu",
    thumb: "Vue",
    tone: "tone-green"
  },
  {
    title: "Next.js Learn Course",
    provider: "Vercel",
    category: ["framework", "web", "project"],
    level: "Intermediate",
    duration: "16 chapters",
    views: "React framework",
    link: "https://nextjs.org/learn",
    icon: "Nx",
    thumb: "Next.js",
    tone: "tone-ink"
  },
  {
    title: "Svelte Tutorial",
    provider: "Svelte",
    category: ["framework", "web", "project"],
    level: "Beginner",
    duration: "Self-paced",
    views: "Svelte",
    link: "https://svelte.dev/tutorial/svelte/welcome-to-svelte",
    icon: "Sv",
    thumb: "Svelte",
    tone: "tone-red"
  },
  {
    title: "PHP Full Course for Beginners",
    provider: "freeCodeCamp",
    category: ["language", "web"],
    level: "Beginner",
    duration: "4h 36m",
    views: "PHP",
    link: "https://www.youtube.com/watch?v=OK_JCtrrv-c",
    icon: "PHP",
    thumb: "PHP",
    tone: "tone-lavender"
  },
  {
    title: "Laravel Bootcamp",
    provider: "Laravel",
    category: ["framework", "web", "project"],
    level: "Intermediate",
    duration: "Self-paced",
    views: "PHP framework",
    link: "https://bootcamp.laravel.com/",
    icon: "La",
    thumb: "Laravel",
    tone: "tone-red"
  },
  {
    title: "Ruby on Rails Getting Started",
    provider: "Ruby on Rails",
    category: ["framework", "web", "project"],
    level: "Beginner",
    duration: "Self-paced",
    views: "Ruby web",
    link: "https://guides.rubyonrails.org/getting_started.html",
    icon: "Rb",
    thumb: "Rails",
    tone: "tone-red"
  },
  {
    title: "C# Fundamentals for Absolute Beginners",
    provider: "Microsoft Learn",
    category: ["language", "beginner", "certificate"],
    level: "Beginner",
    duration: "Self-paced",
    views: "C#",
    link: "https://learn.microsoft.com/en-us/training/paths/get-started-c-sharp-part-1/",
    icon: "C#",
    thumb: "C#",
    tone: "tone-lavender"
  },
  {
    title: "ASP.NET Core Fundamentals",
    provider: "Microsoft Learn",
    category: ["framework", "web", "certificate"],
    level: "Intermediate",
    duration: "Self-paced",
    views: ".NET web",
    link: "https://learn.microsoft.com/en-us/training/paths/aspnet-core-minimal-api/",
    icon: ".N",
    thumb: "ASP.NET",
    tone: "tone-blue"
  },
  {
    title: "Kotlin Bootcamp for Programmers",
    provider: "Google Developers",
    category: ["language", "beginner"],
    level: "Beginner",
    duration: "Self-paced",
    views: "Kotlin",
    link: "https://developer.android.com/courses/kotlin-bootcamp/overview",
    icon: "Kt",
    thumb: "Kotlin",
    tone: "tone-lavender"
  },
  {
    title: "Swift Playgrounds and SwiftUI Tutorials",
    provider: "Apple Developer",
    category: ["language", "project"],
    level: "Beginner",
    duration: "Self-paced",
    views: "Swift",
    link: "https://developer.apple.com/tutorials/swiftui",
    icon: "Sw",
    thumb: "SwiftUI",
    tone: "tone-cyan"
  },
  {
    title: "Data Analysis with Python",
    provider: "freeCodeCamp",
    category: ["data", "certificate", "project"],
    level: "Intermediate",
    duration: "300h",
    views: "Pandas, NumPy",
    link: "https://www.freecodecamp.org/learn/data-analysis-with-python/",
    icon: "Da",
    thumb: "Data Analysis",
    tone: "tone-green"
  },
  {
    title: "Git and GitHub for Beginners",
    provider: "freeCodeCamp",
    category: ["beginner", "project"],
    level: "Beginner",
    duration: "1h 8m",
    views: "Developer tools",
    link: "https://www.youtube.com/watch?v=RGOj5yH7evk",
    icon: "Git",
    thumb: "Git + GitHub",
    tone: "tone-gray"
  },
  {
    title: "Docker Curriculum for Beginners",
    provider: "Docker",
    category: ["web", "project"],
    level: "Intermediate",
    duration: "Self-paced",
    views: "DevOps",
    link: "https://docker-curriculum.com/",
    icon: "Do",
    thumb: "Docker",
    tone: "tone-blue"
  },
  {
    title: "GraphQL Full Course",
    provider: "freeCodeCamp",
    category: ["web", "project"],
    level: "Intermediate",
    duration: "2h 7m",
    views: "APIs",
    link: "https://www.youtube.com/watch?v=ed8SzALpx1Q",
    icon: "GQ",
    thumb: "GraphQL",
    tone: "tone-lavender"
  }
];

const youtubeVideoIds = {
  "Python for Everybody - Full Beginner Course": "rfscVS0vtbw",
  "Java Programming and Software Engineering Fundamentals": "eIrMbAQSU34",
  "CS50x: Introduction to Computer Science": "8mAITcNt710",
  "JavaScript Algorithms and Data Structures": "PkZNo7MFNFg",
  "Responsive Web Design Certification": "pQN-pnXPaVg",
  "MDN Front-end Developer Curriculum": "pQN-pnXPaVg",
  "React - The Official Tutorial and Learn Path": "bMknfKXIFA8",
  "Node.js and Express.js Full Course": "Oe421EPjeBE",
  "Django for Everybody Specialization": "F5mRW0jo-U4",
  "Spring Boot Tutorial for Beginners": "vtPkZShrvXQ",
  "SQL and Relational Databases": "HXV3zeQKqGY",
  "Machine Learning Specialization": "GwIo3gDZCVQ",
  "The Odin Project - Full Stack JavaScript": "nu_pCVPKzTk",
  "C++ Programming Course - Beginner to Advanced": "8jLOx1hD3_o",
  "Go Programming Language Tutorial": "YS4e4q9oBaU",
  "Rust Programming Course for Beginners": "BpPEoZW5IiY",
  "TypeScript Handbook and Beginner Path": "30LWjhZzg50",
  "Angular Tutorial: Tour of Heroes": "3qBXWUpoPHo",
  "Vue.js Official Guide": "FXpIoQ_rT_c",
  "Next.js Learn Course": "wm5gMKuwSYk",
  "Svelte Tutorial": "UGBJHYpHPvA",
  "PHP Full Course for Beginners": "OK_JCtrrv-c",
  "Laravel Bootcamp": "ImtZ5yENzgE",
  "Ruby on Rails Getting Started": "fmyvWz5TUWg",
  "C# Fundamentals for Absolute Beginners": "GhQdlIFylQ8",
  "ASP.NET Core Fundamentals": "BfEjDD8mWYg",
  "Kotlin Bootcamp for Programmers": "F9UC9DY-vIU",
  "Swift Playgrounds and SwiftUI Tutorials": "comQ1-x2a1Q",
  "Data Analysis with Python": "r-uOLxNrNk8",
  "Git and GitHub for Beginners": "RGOj5yH7evk",
  "Docker Curriculum for Beginners": "fqMOX6JJhGo",
  "GraphQL Full Course": "ed8SzALpx1Q"
};

courses.forEach(course => {
  const videoId = youtubeVideoIds[course.title];
  if (videoId) {
    course.youtubeId = videoId;
    course.image = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    course.link = `https://www.youtube.com/watch?v=${videoId}`;
  }
});

const profileSamples = [
  {
    name: "Siva Kumar",
    bio: "Building a full-stack roadmap with Python, JavaScript, SQL, and project practice.",
    focus: "Full Stack",
    level: "Beginner",
    hours: "42h",
    goal: "Developer",
    note: "Recommended next step: complete Responsive Web Design, then start JavaScript projects."
  },
  {
    name: "Ananya Rao",
    bio: "Learning backend development through Java, Spring Boot, SQL, and API design.",
    focus: "Java",
    level: "Intermediate",
    hours: "67h",
    goal: "Backend",
    note: "Recommended next step: build one Spring Boot CRUD project and connect it to a database."
  },
  {
    name: "Rahul Mehta",
    bio: "Practicing front-end skills with HTML, CSS, JavaScript, React, and Next.js.",
    focus: "React",
    level: "Beginner",
    hours: "31h",
    goal: "Frontend",
    note: "Recommended next step: create a portfolio and deploy two responsive project pages."
  },
  {
    name: "Meera Sharma",
    bio: "Preparing for data roles with Python, SQL, data analysis, and machine learning.",
    focus: "Data + AI",
    level: "Intermediate",
    hours: "88h",
    goal: "Data Analyst",
    note: "Recommended next step: finish Python data analysis and publish a notebook project."
  }
];

const grid = document.querySelector("#courseGrid");
const searchInput = document.querySelector("#courseSearch");
const resultsText = document.querySelector("#resultsText");
const emptyState = document.querySelector("#emptyState");
const courseCount = document.querySelector("#courseCount");
const filterButtons = document.querySelectorAll("[data-filter]");
const sidebar = document.querySelector("#sidebar");
const menuToggle = document.querySelector(".menu-toggle");
const profileButton = document.querySelector("#profileButton");
const heroProfileButton = document.querySelector("#heroProfileButton");
const profileStrip = document.querySelector("#profile");
const profileModal = document.querySelector("#profileModal");
const closeProfile = document.querySelector("#closeProfile");

let activeFilter = "all";
let query = "";

function normalize(value) {
  return value.toLowerCase().trim();
}

function courseMatches(course) {
  const haystack = normalize([
    course.title,
    course.provider,
    course.level,
    course.views,
    course.category.join(" ")
  ].join(" "));
  const filterMatch = activeFilter === "all" || course.category.includes(activeFilter);
  const searchMatch = !query || haystack.includes(query);
  return filterMatch && searchMatch;
}

function createThumbnailUrl(course) {
  const palette = {
    "tone-ink": ["#050814", "#f8fafc", "#38bdf8"],
    "tone-blue": ["#0f2742", "#e0f2fe", "#38bdf8"],
    "tone-cyan": ["#0f2742", "#e0f2fe", "#38bdf8"],
    "tone-lavender": ["#1f1b45", "#e0e7ff", "#818cf8"],
    "tone-red": ["#3b1020", "#ffe4e6", "#fb7185"],
    "tone-green": ["#0f2f29", "#d1fae5", "#34d399"],
    "tone-yellow": ["#283044", "#f8fafc", "#fbbf24"],
    "tone-gray": ["#283044", "#f8fafc", "#94a3b8"]
  };
  const [background, foreground, accent] = palette[course.tone] || palette["tone-green"];
  const shorten = (value, max) => value.length > max ? `${value.slice(0, max - 1)}...` : value;
  const escapeSvg = value => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const title = escapeSvg(shorten(course.thumb, 18));
  const provider = escapeSvg(shorten(course.provider, 32));
  const topic = `${course.title} ${course.views} ${course.category.join(" ")}`.toLowerCase();
  const kind = topic.includes("sql") || topic.includes("database")
    ? "database"
    : topic.includes("machine") || topic.includes("ai") || topic.includes("data analysis") || topic.includes("pandas")
      ? "data"
      : topic.includes("docker") || topic.includes("git")
        ? "tools"
        : topic.includes("swift") || topic.includes("kotlin") || topic.includes("android")
          ? "mobile"
          : topic.includes("web") || topic.includes("react") || topic.includes("vue") || topic.includes("angular") || topic.includes("html") || topic.includes("css")
            ? "web"
            : "code";

  const codeScene = `
    <rect x="58" y="88" width="332" height="198" rx="18" fill="#050814" opacity=".92"/>
    <circle cx="88" cy="118" r="8" fill="${accent}"/>
    <circle cx="112" cy="118" r="8" fill="${foreground}" opacity=".55"/>
    <circle cx="136" cy="118" r="8" fill="${foreground}" opacity=".35"/>
    <rect x="84" y="154" width="112" height="12" rx="6" fill="${foreground}" opacity=".84"/>
    <rect x="84" y="184" width="224" height="12" rx="6" fill="${accent}" opacity=".9"/>
    <rect x="84" y="214" width="178" height="12" rx="6" fill="${foreground}" opacity=".65"/>
    <rect x="84" y="244" width="250" height="12" rx="6" fill="${foreground}" opacity=".42"/>
    <path d="M438 112h92l48 48v98a24 24 0 0 1-24 24H438a24 24 0 0 1-24-24V136a24 24 0 0 1 24-24z" fill="${foreground}" opacity=".16"/>
    <path d="M530 112v48h48" fill="none" stroke="${accent}" stroke-width="10"/>
    <path d="M462 198l-36 28 36 28M530 198l36 28-36 28" fill="none" stroke="${foreground}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
  `;

  const webScene = `
    <rect x="54" y="76" width="528" height="226" rx="22" fill="#050814" opacity=".92"/>
    <rect x="54" y="76" width="528" height="48" rx="22" fill="${foreground}" opacity=".14"/>
    <circle cx="88" cy="100" r="8" fill="${accent}"/>
    <circle cx="114" cy="100" r="8" fill="${foreground}" opacity=".55"/>
    <rect x="92" y="154" width="168" height="110" rx="14" fill="${accent}" opacity=".9"/>
    <rect x="286" y="154" width="224" height="18" rx="9" fill="${foreground}" opacity=".82"/>
    <rect x="286" y="190" width="182" height="14" rx="7" fill="${foreground}" opacity=".55"/>
    <rect x="286" y="222" width="230" height="14" rx="7" fill="${foreground}" opacity=".36"/>
    <rect x="286" y="254" width="110" height="28" rx="14" fill="${accent}"/>
  `;

  const databaseScene = `
    <ellipse cx="226" cy="110" rx="124" ry="36" fill="${accent}"/>
    <path d="M102 110v132c0 20 56 36 124 36s124-16 124-36V110" fill="${accent}" opacity=".86"/>
    <ellipse cx="226" cy="242" rx="124" ry="36" fill="${accent}"/>
    <path d="M102 154c0 20 56 36 124 36s124-16 124-36M102 198c0 20 56 36 124 36s124-16 124-36" fill="none" stroke="${foreground}" stroke-width="8" opacity=".72"/>
    <rect x="414" y="112" width="118" height="118" rx="18" fill="${foreground}" opacity=".16"/>
    <path d="M444 156h58M444 186h78M444 216h42" stroke="${foreground}" stroke-width="12" stroke-linecap="round"/>
  `;

  const dataScene = `
    <rect x="64" y="88" width="228" height="196" rx="20" fill="#050814" opacity=".92"/>
    <path d="M104 238l42-54 46 28 58-86" fill="none" stroke="${accent}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="146" cy="184" r="12" fill="${foreground}"/>
    <circle cx="192" cy="212" r="12" fill="${foreground}"/>
    <circle cx="250" cy="126" r="12" fill="${foreground}"/>
    <circle cx="442" cy="124" r="30" fill="${accent}"/>
    <circle cx="522" cy="184" r="30" fill="${foreground}" opacity=".75"/>
    <circle cx="420" cy="244" r="30" fill="${foreground}" opacity=".46"/>
    <path d="M466 142l32 24M498 198l-52 30" stroke="${foreground}" stroke-width="10" opacity=".7"/>
  `;

  const toolsScene = `
    <rect x="72" y="92" width="212" height="158" rx="20" fill="#050814" opacity=".92"/>
    <rect x="112" y="132" width="132" height="22" rx="11" fill="${accent}"/>
    <rect x="112" y="176" width="94" height="18" rx="9" fill="${foreground}" opacity=".7"/>
    <path d="M374 126l72-42 72 42v84l-72 42-72-42z" fill="${accent}" opacity=".92"/>
    <path d="M446 84v84M374 126l72 42 72-42M446 168v84" fill="none" stroke="${foreground}" stroke-width="9" opacity=".7"/>
    <path d="M170 282h300" stroke="${foreground}" stroke-width="14" stroke-linecap="round" opacity=".55"/>
  `;

  const mobileScene = `
    <rect x="220" y="58" width="190" height="252" rx="28" fill="#050814" stroke="${foreground}" stroke-width="8"/>
    <rect x="246" y="96" width="138" height="150" rx="14" fill="${accent}" opacity=".9"/>
    <circle cx="315" cy="276" r="12" fill="${foreground}" opacity=".72"/>
    <rect x="78" y="130" width="102" height="80" rx="18" fill="${foreground}" opacity=".16"/>
    <path d="M104 170h50M462 138h86M462 180h62M462 222h104" stroke="${foreground}" stroke-width="12" stroke-linecap="round" opacity=".68"/>
  `;

  const scenes = { code: codeScene, web: webScene, database: databaseScene, data: dataScene, tools: toolsScene, mobile: mobileScene };
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
      <rect width="640" height="360" fill="${background}"/>
      <circle cx="86" cy="76" r="54" fill="${accent}" opacity=".35"/>
      <circle cx="562" cy="284" r="74" fill="${foreground}" opacity=".08"/>
      ${scenes[kind]}
      <rect x="32" y="292" width="576" height="42" rx="21" fill="#050814" opacity=".72"/>
      <text x="54" y="320" fill="${foreground}" font-family="Roboto, Arial, sans-serif" font-size="22" font-weight="900">${title}</text>
      <text x="314" y="320" fill="${foreground}" opacity=".72" font-family="Roboto, Arial, sans-serif" font-size="16" font-weight="500">${provider}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function renderCourses() {
  const visibleCourses = courses.filter(courseMatches);

  grid.innerHTML = visibleCourses.map(course => {
    const imageUrl = course.image || createThumbnailUrl(course);
    return `
      <article class="course-card" data-course="${course.title}">
        <a class="thumb" href="${course.link}" target="_blank" rel="noopener" aria-label="Open ${course.title}">
          <span class="thumb-art ${course.tone}" role="img" aria-label="${course.thumb} course thumbnail">
            <span>${course.thumb}</span>
            <small>${course.provider}</small>
          </span>
          <img src="${imageUrl}" alt="${course.title} thumbnail" loading="lazy" onerror="this.classList.add('failed')">
          <span class="duration">${course.duration}</span>
        </a>
        <div class="course-body">
          <span class="course-icon">${course.icon}</span>
          <div class="course-info">
            <a class="course-title" href="${course.link}" target="_blank" rel="noopener">${course.title}</a>
            <p class="course-provider">${course.provider}</p>
            <p class="card-meta"><span>${course.views}</span><span aria-hidden="true">&middot;</span><span>${course.level}</span></p>
            <div class="card-footer">
              <span class="tag">${course.category.slice(0, 2).join(" / ")}</span>
              <a class="watch-link" href="${course.link}" target="_blank" rel="noopener">Watch</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  emptyState.hidden = visibleCourses.length > 0;
  courseCount.textContent = courses.length;
  resultsText.textContent = visibleCourses.length === courses.length
    ? `Showing all ${courses.length} courses`
    : `Showing ${visibleCourses.length} of ${courses.length} courses`;
}

function setActiveFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach(button => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
  renderCourses();
}

function openProfileModal() {
  const sample = profileSamples[Math.floor(Math.random() * profileSamples.length)];

  document.querySelector("#profileName").textContent = sample.name;
  document.querySelector("#profileBio").textContent = sample.bio;
  document.querySelector("#profileFocus").textContent = sample.focus;
  document.querySelector("#profileLevel").textContent = sample.level;
  document.querySelector("#profileHours").textContent = sample.hours;
  document.querySelector("#profileGoal").textContent = sample.goal;
  document.querySelector("#profileNote").textContent = sample.note;

  profileModal.hidden = false;
  closeProfile.focus();
}

function closeProfileModal() {
  profileModal.hidden = true;
  profileButton.focus();
}

filterButtons.forEach(button => {
  button.addEventListener("click", event => {
    const filter = event.currentTarget.dataset.filter;
    setActiveFilter(filter);
    sidebar.classList.remove("open");
  });
});

searchInput.addEventListener("input", event => {
  query = normalize(event.target.value);
  renderCourses();
});

document.querySelector(".search-form").addEventListener("submit", event => {
  event.preventDefault();
  renderCourses();
  document.querySelector("#courses").scrollIntoView({ behavior: "smooth", block: "start" });
});

menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

profileButton.addEventListener("click", openProfileModal);
heroProfileButton.addEventListener("click", openProfileModal);
profileStrip.addEventListener("click", openProfileModal);
profileStrip.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openProfileModal();
  }
});

closeProfile.addEventListener("click", closeProfileModal);
profileModal.addEventListener("click", event => {
  if (event.target === profileModal) {
    closeProfileModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !profileModal.hidden) {
    closeProfileModal();
  }
});

renderCourses();
