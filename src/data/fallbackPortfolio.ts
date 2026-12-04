import { clamp, daysSince, getBirthdayStats } from '../lib/utils'
import type {
  AchievementCard,
  GithubProfile,
  PortfolioContent,
  QuestCard,
  QuestStatus,
  RepoSummary,
  SkillNode,
} from '../types/portfolio'

function buildSkillTree(): SkillNode[] {
  const groups = [
  [
    "languages",
    "Languages",
    "LANG",
    "The languages behind my coursework and public projects.",
    [
      [
        "csharp",
        "C#",
        "C#",
        "CV",
        "Used for the SQLite file reader and ASP.NET Core projects."
      ],
      [
        "python",
        "Python",
        "PY",
        "CV",
        "Used for the phishing analyser and League of Legends Discord bot."
      ],
      [
        "javascript",
        "JavaScript",
        "JS",
        "CV",
        "Used for DuoTrace's web interface and match-history Worker."
      ],
      [
        "java",
        "Java",
        "JV",
        "School",
        "Object-oriented programming and application development coursework."
      ],
      [
        "typescript",
        "TypeScript",
        "TS",
        "CV",
        "Used for the React components and data models in this portfolio."
      ]
    ]
  ],
  [
    "backend-data",
    "Backend and data",
    "DATA",
    "APIs, relational data, and the storage beneath them.",
    [
      [
        "aspnet-core",
        "ASP.NET Core",
        ".NET",
        "CV",
        "Building web applications and backend endpoints with C#."
      ],
      [
        "rest-apis",
        "REST APIs",
        "API",
        "CV",
        "Integrating Riot's API to retrieve and compare match histories."
      ],
      [
        "sql",
        "SQL",
        "SQL",
        "CV",
        "Working with queries, relational data, and database files."
      ],
      [
        "azure-sql",
        "Azure SQL",
        "AZSQL",
        "CV",
        "Relational database work with Azure SQL."
      ],
      [
        "sqlite",
        "SQLite",
        "DB",
        "Project work",
        "Reading B-trees, records, page bytes, and WAL data in the C# explorer."
      ]
    ]
  ],
  [
    "frontend",
    "Frontend",
    "UI",
    "Interfaces for the tools I build.",
    [
      [
        "react",
        "React",
        "RE",
        "CV",
        "The components, state, and interactions in this portfolio."
      ],
      [
        "html-css",
        "HTML/CSS",
        "WEB",
        "CV",
        "Responsive interfaces for DuoTrace and SQLite Under the Hood."
      ],
      [
        "tailwind",
        "Tailwind CSS",
        "TW",
        "Project work",
        "Styling the portfolio alongside its shared components and design tokens."
      ]
    ]
  ],
  [
    "cloud-tools",
    "Cloud and tools",
    "OPS",
    "Getting projects built, tested, and deployed.",
    [
      [
        "azure-app-services",
        "Azure App Services",
        "AZ",
        "CV",
        "Hosting and deploying web applications on Azure."
      ],
      [
        "docker",
        "Docker",
        "DK",
        "CV",
        "Containerising .NET applications for deployment."
      ],
      [
        "linux",
        "Linux",
        "LX",
        "CV",
        "Command-line development and deployment workflows."
      ],
      [
        "git-github",
        "Git/GitHub",
        "GIT",
        "CV",
        "Version control and public project repositories."
      ],
      [
        "ci-cd",
        "CI/CD pipelines",
        "CI",
        "CV",
        "GitHub Actions pipelines for automated tests and lint checks."
      ],
      [
        "cloudflare-workers",
        "Cloudflare Workers",
        "CF",
        "Project work",
        "The deployed Worker behind DuoTrace's Riot API requests."
      ]
    ]
  ],
  [
    "practices",
    "Practices",
    "CODE",
    "The checks and habits behind the code.",
    [
      [
        "unit-testing",
        "Unit testing",
        "TEST",
        "CV",
        "Testing the SQLite reader, match-history Worker, and phishing analyser."
      ],
      [
        "secure-coding",
        "Secure coding fundamentals",
        "SEC",
        "CV",
        "Input validation and offline email analysis without opening suspicious links."
      ],
      [
        "debugging",
        "Debugging",
        "DBG",
        "Project work",
        "Tracing storage and parsing problems down to records and raw bytes."
      ],
      [
        "oop",
        "Object-oriented programming",
        "OOP",
        "School",
        "Structuring application code with classes and clear responsibilities."
      ],
      [
        "caching",
        "Caching",
        "CACHE",
        "Project work",
        "Caching match data to reduce repeated external API requests."
      ],
      [
        "rate-limits",
        "Rate-limit handling",
        "RATE",
        "Project work",
        "Handling Riot API limits while fetching and comparing match histories."
      ]
    ]
  ]
] as const
  return groups.flatMap(([branch, name, icon, description, items]): SkillNode[] => [
    { id: branch, name, branch, kind: 'root', icon, description },
    ...items.map(([id, skillName, shortLabel, source, experience]): SkillNode => ({
      id, name: skillName, branch, kind: 'skill', icon: shortLabel, shortLabel,
      source, description: experience, experience, parentId: branch,
    })),
  ])
}

function inferQuestStatus(repo: RepoSummary): QuestStatus {
  if (repo.size === 0) {
    return 'available'
  }

  if (daysSince(repo.pushedAt) <= 90) {
    return 'ongoing'
  }

  return 'completed'
}

function buildQuestFromRepo(repo: RepoSummary): QuestCard {
  const fallbackSummary =
    repo.size === 0
      ? 'Early-stage concept with the objective defined and the build still taking shape.'
      : 'Live repository pulled from GitHub.'

  return {
    id: String(repo.id),
    title: repo.name.replace(/-/g, ' '),
    summary: repo.description ?? fallbackSummary,
    status: inferQuestStatus(repo),
    level: clamp(Math.round(Math.max(repo.size, 180) / 520), 1, 10),
    stack: [repo.language, repo.homepage ? 'Deployed' : null, repo.fork ? 'Collaboration' : null]
      .filter(Boolean)
      .slice(0, 4) as string[],
    repoUrl: repo.url,
    liveUrl: repo.homepage || undefined,
    xp: clamp(Math.round(Math.max(repo.size, 120) / 22), 25, 320),
    updatedAt: repo.pushedAt,
    source: 'github',
  }
}

function buildFallbackQuests(github: GithubProfile | null): QuestCard[] {
  if (github?.repos.length) {
    return github.repos
      .filter((repo) => !repo.archived)
      .map(buildQuestFromRepo)
  }

  return [
    {
      id: 'community-safety-app',
      title: 'Community Safety App',
      summary:
        'A public-safety concept focused on helping people feel more informed, aware, and connected.',
      status: 'available',
      level: 5,
      stack: ['Planning', 'Product Thinking'],
      repoUrl: 'https://github.com/wrenchfry/Community-Safety-App',
      xp: 180,
      source: 'github',
    },
  ]
}

function buildAchievements(): AchievementCard[] {
  return [
    {
      id: 'third-year-milestone',
      title: 'Application Development studies',
      issuer: 'IIE Emeris',
      earnedAt: '2024 to 2025',
      summary:
        'Studied toward a Bachelor of Computer and Information Sciences in Application Development.',
      icon: 'AC',
    },
    {
      id: 'portfolio-launch',
      title: 'SQLite Under the Hood',
      issuer: 'C# project',
      earnedAt: '2026',
      summary:
        'Built a reader that connects SQL results to B-tree pages, records, and raw bytes.',
      icon: 'PF',
    },
    {
      id: 'gap-year',
      title: 'Taking a gap year',
      issuer: 'Personal',
      earnedAt: '2026',
      summary:
        'Spending time on backend development, cloud deployment, and security fundamentals.',
      icon: 'PR',
    },
    {
      id: 'twentieth-birthday',
      title: 'Turned 20',
      issuer: 'Personal',
      earnedAt: '26 May 2026',
      summary: '',
      icon: 'LV',
    },
  ]
}

export function buildFallbackPortfolio(github: GithubProfile | null): PortfolioContent {
  const birthday = getBirthdayStats('2006-05-26')
  return {
    profile: {
      name: 'Lesego Sindani',
      handle: '@wrenchfry',
      role: 'Software developer from South Africa.',
      headline:
        "I'm a computer science student on a gap year. Outside of programming, I enjoy fencing, art, literature, films, and gaming.",
      bio: [
        "I'm studying application development and currently taking a gap year to work on personal projects.",
        'Outside programming, I enjoy fencing, art, literature, films, and gaming.',
      ],
      location: github?.location || 'South Africa',
      email: 'lesegoindani@gmail.com',
      githubUsername: github?.login || 'wrenchfry',
      githubUrl: github?.htmlUrl || 'https://github.com/wrenchfry',
      birthDate: '2006-05-26',
      availability: 'Open to junior roles, internships, freelance work, and collaborations.',
      stats: {
        hp: 92,
        xp: birthday.xpProgress,
        level: Math.min(birthday.age, 200),
      },
      tags: [
        'Interactive Frontends',
        'API-Driven Apps',
        'Cloud Learning',
        'Product Thinking',
        'Practical Problem Solving',
        'Playful Visual Design',
      ],
    },
    skills: buildSkillTree(),
    quests: buildFallbackQuests(github),
    achievements: buildAchievements(),
  }
}
