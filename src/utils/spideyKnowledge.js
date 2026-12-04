const PORTFOLIO_CONTEXT = `
Manish Kumar S — Quality Assurance Engineer & Full-Stack Developer based in Chennai, Tamil Nadu, India.
Contact: manishbabloo31@gmail.com | +91 97919 18333 | LinkedIn: https://www.linkedin.com/in/manish-kumar-s-a4b5222ab/ | GitHub: https://github.com/manish-io31 | Resume PDF: /Manish_Kumar_S_Resume.pdf

Experience:
1. Quality Assurance Engineer at NerdyLabs Pvt. Ltd. (formerly MaghilHub India Pvt. Ltd., Jun 2026 – Present, Chennai):
   - AI Voice Ordering & Conversational IVR: Conducted E2E testing across 300+ call scenarios; tested Twilio telephony and Gemini Live API integrations, reporting 150+ issues on latency, voice consistency, and call handling.
   - AI Insight Bot & ETA Prediction: Validated web-scraped data pipelines, structured extraction, and generated business insights; tested AI Check-in Booking & ETA Prediction across 50+ scenarios, catching a critical section-availability logic defect.
   - Test Automation & API Validation: Built 60+ Playwright + TypeScript (POM) UI tests, cutting manual regression effort by ~75%; performed REST API testing on 75+ endpoints with Postman.
   - POS, KDS, Payments & JIRA: Executed E2E testing across POS, Merchant App, and KDS (200+ workflows), EOD reconciliation, and 4 payment modules; logged and tracked 400+ defects in JIRA (180 critical/high) across 4 release cycles.
2. Software Development Intern at NerdyLabs Pvt. Ltd. (Jan 2026 – May 2026, Chennai):
   - Developed the Reports module of the Merchant Portal using React.js, Next.js, TypeScript, SCSS, and Redux Saga (10 report types).
   - Built 30+ reusable chart and data-table components with flexible date-range filters.
   - Designed responsive mobile/desktop UIs, packaged an Android app via Capacitor, and supported NestJS API integration.
3. Front-End Developer Intern at Eagle Tech IT Solutions (Nov 2025 – Dec 2025, Chennai):
   - Built responsive HTML, CSS, and JavaScript web modules and handled cross-browser debugging and client requirements.

Projects:
- Srivari Enterprises Website (2026): Freelance full-stack business & cargo management website for industrial materials trading, commodity supply, interactive UI animations, and enquiry workflows.
- Eye Q — AI Web Application: AI-powered web app using React.js, TypeScript, and Next.js with responsive frontend architecture.
- Playwright POM Automation Suite: 60+ automated UI tests in Playwright + TypeScript + Page Object Model + Postman (~75% regression reduction).
- Merchant Portal Reports & Android: 10 merchant report types, 30+ reusable chart/table components, Redux Saga, SCSS, and Capacitor Android packaging.

Skills:
- Primary Tech Stack: Python, Java, TypeScript, JavaScript, SQL, React.js, Next.js, Node.js, NestJS, Playwright TS.
- Technical Skills: Playwright / POM, TypeScript / JS, React / Next.js, Postman / REST API, Gemini Live / OpenAI / Claude (Prompt Eng & LLM Automation), Tailwind CSS / HTML, Python / Java / SQL, Node.js / NestJS, Redux Saga / Capacitor, JIRA / Git / CI-CD.

Education:
- Loyola College, Chennai (2026 – 2028): Master of Business Administration (MBA) in Finance.
- Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology (2022 – 2026): B.Tech in Computer Science and Engineering (AI & Data Science).
`;

const KNOWLEDGE_ENTRIES = [
  {
    weight: 4,
    keywords: ["resume", "cv", "pdf", "download", "biodata"],
    includeResume: true,
    answer:
      "Here is Manish Kumar S's official résumé PDF! You can download it directly below or open the full PDF preview modal.",
  },
  {
    weight: 3,
    keywords: ["project", "projects", "srivari", "eye q", "eyeq", "built"],
    answer:
      "Manish's featured projects include: (1) Srivari Enterprises Website — freelance full-stack cargo & trading platform; (2) Eye Q — AI Web Application built with React, Next.js & TypeScript; (3) Playwright POM Automation Suite — 60+ E2E tests cutting regression by ~75%; and (4) Merchant Portal Reports & Android — 10 report types, 30+ reusable components, and Capacitor Android packaging.",
  },
  {
    weight: 3,
    keywords: [
      "automate",
      "automated",
      "automation",
      "nerdylabs",
      "playwright",
      "pom",
      "api",
      "postman",
      "jira",
      "voice",
      "ivr",
      "twilio",
      "gemini",
      "insight",
      "eta",
      "pos",
      "kds",
      "payment",
      "payments",
      "qa",
      "test",
      "testing",
      "bug",
      "defect",
      "defects",
    ],
    answer:
      "At NerdyLabs Pvt. Ltd. (Jun 2026 – Present), Manish automated 60+ UI tests using Playwright + TypeScript (Page Object Model), cutting manual regression effort by ~75%, and validated 75+ REST API endpoints with Postman. He also tested AI Voice Ordering & IVR across 300+ call scenarios (Gemini Live API & Twilio, 150+ issues logged), AI Insight Bot & ETA prediction (50+ scenarios), and POS/KDS/Payment workflows (200+ workflows, 400+ JIRA defects tracked).",
  },
  {
    weight: 3,
    keywords: [
      "intern",
      "internship",
      "experience",
      "work",
      "job",
      "career",
      "company",
      "eagle",
      "merchant",
      "report",
      "reports",
      "capacitor",
    ],
    answer:
      "Manish has 3 key roles: (1) QA Engineer at NerdyLabs (Jun 2026 – Present) leading Playwright automation, AI Voice/Gemini Live QA, API & POS/Payment testing; (2) Software Development Intern at NerdyLabs (Jan – May 2026) building 10 Merchant Portal report types & 30+ chart/table components in React, Next.js, TypeScript & Redux Saga plus Capacitor Android builds; and (3) Front-End Developer Intern at Eagle Tech IT Solutions (Nov – Dec 2025).",
  },
  {
    weight: 3,
    keywords: [
      "skill",
      "skills",
      "stack",
      "tech",
      "language",
      "languages",
      "react",
      "next",
      "node",
      "nest",
      "python",
      "java",
      "sql",
      "tailwind",
      "claude",
      "openai",
      "llm",
    ],
    answer:
      "Manish's core stack spans Playwright (TypeScript/POM), Postman & REST APIs, React.js, Next.js, Redux Saga, Tailwind CSS, Node.js, NestJS, Python, Java, SQL, Capacitor, JIRA, Git/CI-CD, and AI/LLM workflows with Gemini Live API, OpenAI, and Claude.",
  },
  {
    weight: 3,
    keywords: [
      "education",
      "college",
      "degree",
      "mba",
      "btech",
      "b.tech",
      "loyola",
      "vel tech",
      "veltech",
      "study",
      "academic",
    ],
    answer:
      "Manish is pursuing an MBA in Finance at Loyola College, Chennai (2026 – 2028), and completed his B.Tech in Computer Science & Engineering (AI & Data Science) at Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology (2022 – 2026).",
  },
  {
    weight: 3,
    keywords: [
      "contact",
      "email",
      "mail",
      "phone",
      "call",
      "reach",
      "linkedin",
      "github",
      "location",
      "chennai",
      "hire",
    ],
    answer:
      "You can reach Manish in Chennai, India at manishbabloo31@gmail.com or +91 97919 18333, connect on LinkedIn (linkedin.com/in/manish-kumar-s-a4b5222ab), or check his GitHub (github.com/manish-io31). You can also message him directly via the Contact form on this page!",
  },
  {
    weight: 1,
    keywords: [
      "who",
      "about",
      "manish",
      "summary",
      "introduce",
      "hello",
      "hi",
      "hey",
      "recruiter",
    ],
    answer:
      "Hey! I'm Spidey-Bot, Manish Kumar S's AI portfolio assistant. Manish is a QA Engineer & Full-Stack Developer in Chennai specializing in Playwright TypeScript automation, AI Voice Agents (Gemini Live & Twilio), REST APIs, and React/Next.js. Ask me about his NerdyLabs work, projects, skills, education, or résumé!",
  },
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesKeyword(text, kw) {
  return new RegExp(`\\b${escapeRegex(kw)}\\b`, "i").test(text);
}

function findGroundedReply(query) {
  const normalized = query.toLowerCase();
  const wantsResume = KNOWLEDGE_ENTRIES[0].keywords.some((k) =>
    matchesKeyword(normalized, k),
  );

  // If recruiter asks about both skills and education together, combine both answers cleanly
  const asksSkills = ["skill", "skills", "stack", "tech"].some((k) =>
    matchesKeyword(normalized, k),
  );
  const asksEducation = ["education", "college", "degree", "mba", "btech"].some(
    (k) => matchesKeyword(normalized, k),
  );
  if (asksSkills && asksEducation) {
    const skillsEntry = KNOWLEDGE_ENTRIES.find((e) =>
      e.keywords.includes("skills"),
    );
    const eduEntry = KNOWLEDGE_ENTRIES.find((e) =>
      e.keywords.includes("education"),
    );
    return {
      text: `${skillsEntry.answer} ${eduEntry.answer}`,
      includeResume: wantsResume,
    };
  }

  let bestEntry = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_ENTRIES) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (matchesKeyword(normalized, kw)) {
        score += entry.weight;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return {
      text: bestEntry.answer,
      includeResume: wantsResume || Boolean(bestEntry.includeResume),
    };
  }

  return {
    text: "I can help with anything on Manish Kumar S's portfolio — his NerdyLabs QA & Playwright automation work, AI Voice/Gemini Live testing, projects (Srivari Enterprises, Eye Q), skills, MBA/B.Tech education, contact info, or downloadable résumé PDF!",
    includeResume: wantsResume,
  };
}

/**
 * Resolve an answer from Gemini (when VITE_GEMINI_API_KEY is configured) with grounded fallback.
 */
export async function askSpideyBot(question) {
  const cleanQuestion = question.trim();
  const fallback = findGroundedReply(cleanQuestion);
  const geminiKey = import.meta.env.VITE_GEMINI_API_KEY || "";

  if (!geminiKey) {
    return fallback;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6500);

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are Spidey-Bot, a friendly, concise portfolio assistant for Manish Kumar S. Answer strictly using the facts below in 2-4 crisp sentences.\n\nPORTFOLIO FACTS:\n${PORTFOLIO_CONTEXT}\n\nRECRUITER QUESTION: ${cleanQuestion}`,
                },
              ],
            },
          ],
        }),
      },
    );
    const data = await res.json().catch(() => null);
    const aiText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
    if (!res.ok || !aiText) {
      return fallback;
    }
    return {
      text: aiText,
      includeResume: fallback.includeResume,
    };
  } catch {
    return fallback;
  } finally {
    clearTimeout(timeoutId);
  }
}
