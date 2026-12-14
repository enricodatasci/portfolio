// ─────────────────────────────────────────────────────────────
//  Your portfolio content lives here. Edit this file only.
//  Source: Enrico Ong's résumé. Items marked "CONFIRM" were inferred
//  and should be checked before publishing.
//
//  PHOTOS: put image files in a "photos" folder next to index.html and
//  set `photo: "photos/2019-exchange.jpg"` on a timeline entry. Entries
//  with no photo show a plain date tile instead.
// ─────────────────────────────────────────────────────────────
window.PORTFOLIO = {
  profile: {
    name: "Enrico Ong",
    tagline: "Data Analyst · Statistical Data Science, UConn",
    heroName: "ENRICO",
    // Full URL to your résumé PDF. The Resume button stays hidden until this is set.
    resume: "", // shown large on the Home page only
    headline: "I’m a data analyst who likes digging into messy data, finding the story inside it, and turning it into something people can actually act on.\n\nStatistical Data Science student at UConn (minors in Economics and Mathematics), incoming Data Analytics Intern at Synchrony, and incoming Undergraduate Data Science Researcher at the UConn Institute of Sports Medicine. I build dashboards, SQL pipelines, and analyses across finance, operations, and sports, from cutting software licensing costs 18% at Putnam Plastics to a remittance cost analysis that uncovered hidden FX markups.\n\nI like explaining data to people who don’t live in it, because an insight only matters if someone uses it.",
    location: "",
    email: "enrico.ong.datasci@gmail.com",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/enricoong" },
      { label: "GitHub", url: "https://github.com/enricodatasci" }
    ],
    // Shown on the Story tab. CONFIRM: write this in your own voice.
    about: [
      "I was born in Olongapo, Philippines, and immigrated to the United States as a child. While learning English, I found a love for math, because numbers made sense in any language. I started school in San Diego, California, finished K-12 in Putnam, Connecticut, and then earned my Associate's in Liberal Arts and Sciences: Applied Statistics at Quinebaug Valley Community College (CT State Community College), where a statistics professor turned that childhood passion into a career path.",
      "Today I'm a first-generation college student studying Statistical Data Science at the University of Connecticut, minoring in Economics and Mathematics, with a 4.00 major GPA and an expected graduation in May 2028. This summer I'll join Synchrony as a Data Analytics Intern, and this spring I'll be an Undergraduate Data Science Researcher at the UConn Institute of Sports Medicine.",
      "Ambition is what drives me. I seek out problems I don't fully understand yet, ask a lot of questions, and keep going until the pieces fit and something real comes out of it."
    ],
    skills: ["Python", "SQL", "R", "Tableau", "Power BI", "pandas", "scikit-learn", "ggplot2", "Excel", "MySQL", "SQLite", "Git", "Jira"]
  },

  // Roles to pursue. CONFIRM: inferred from the résumé. Edit to your real targets.
  roles: [
    {
      title: "Data Analyst",
      focus: "Dashboards, SQL reporting and stakeholder insight",
      why: "This is where my experience is strongest: turning operational data into decisions."
    },
    {
      title: "Data Scientist",
      focus: "Statistics, modelling and research",
      why: "My statistics coursework and research placement build toward modelling work."
    },
    {
      title: "Business Intelligence Analyst",
      focus: "Tableau, Power BI and reporting pipelines",
      why: "I have built production dashboards and ETL checks in Tableau and SQL."
    },
    {
      title: "Data Engineer",
      focus: "Pipelines, SQL and data infrastructure",
      why: "I want to build the pipelines and data systems that analysts and scientists rely on. CONFIRM: your own goal."
    }
  ],

  // Work and research experience, newest first.
  // For upcoming items, leave `end` empty and use the season as `start`.
  experience: [
    {
      role: "Incoming Data Analytics Intern",
      org: "Synchrony Financial",
      start: "Summer 2027",
      end: "",
      summary: "Upcoming summer internship in data analytics.",
      highlights: []
    },
    {
      role: "Undergraduate Data Science Researcher",
      org: "UConn Institute of Sports Medicine",
      start: "Jan. 2027",
      end: "May 2027",
      summary: "Upcoming research placement.",
      highlights: []
    },
    {
      role: "Information Technology Analyst",
      org: "University of Connecticut",
      start: "Mar. 2026",
      end: "Present",
      summary: "Support knowledge base decisions and campus systems for the university.",
      highlights: [
        "Guide knowledge base decisions for 17+ campus departments with Tableau dashboards built from Jira data",
        "Secure UConn Athletics facilities by managing keycard access for 500+ athletes, coaches and staff",
        "Enable 50+ weekly knowledge base article updates with SQL queries that deliver stakeholder reports"
      ]
    },
    {
      role: "Business Systems Data Analyst",
      org: "Putnam Plastics",
      start: "May 2026",
      end: "Aug. 2026",
      summary: "Analytics and systems work for production and quality software.",
      highlights: [
        "Streamlined 5+ hours of weekly manual work with SQL-powered Tableau dashboards for production",
        "Cut ETQ licensing costs 18% in 8 weeks by analysing usage data in SQL and Excel to remove unused licenses",
        "Ensured zero production errors by stress-testing Python/SQL ETL pipelines in staging before live ETQ deployment"
      ]
    },
    {
      role: "Data Analyst Intern",
      org: "EDEN",
      start: "Aug. 2025",
      end: "Dec. 2025",
      summary: "Community housing research in Norwich, CT.",
      highlights: [
        "Surfaced housing inequality trends across 100+ households by cleaning and segmenting survey data in R and Excel",
        "Built 5+ reproducible stakeholder reports in R Markdown, visualising redlining against housing outcomes in ggplot2",
        "Informed local housing policy discussions by presenting R-driven redlining findings to community leaders"
      ]
    }
  ],

  // Projects. Only one is on the résumé. Add more here.
  projects: [
    {
      title: "Remittance Cost Analysis",
      year: "2026",
      summary: "Python/SQLite pipeline on 2,453 quotes from 25 providers and 4,000+ days of FX rates. SQL window functions and Tableau showed that hidden FX markups exceed fees, and the cheapest provider saves 6,500 PHP a year.",
      tags: ["Python", "SQL", "Tableau"],
      link: "https://github.com/enricodatasci"
    }
  ],

  // Featured work carousel on the Home page. Set image to "photos/..." to show a picture;
  // an empty image shows a labelled tile instead.
  featured: [
    { title: "Remittance Cost Analysis", meta: "Project · 2026", image: "photos/remittance.jpg", summary: "Found hidden FX markups across remittance providers.", detail: "A dashboard on what it really costs to send $200 from the U.S. to the Philippines, 2011 to Q1 2025.\n\nIt separates each provider's visible fee from the hidden exchange-rate markup. Wise and M.Lhuillier show the lowest full cost, while Pangea and WorldRemit hide over half of their costs in the exchange rate." },
    { title: "Statistical Analysis of NBA Player Performance", meta: "Research paper · 2026", image: "photos/nba-paper.png", paper: "photos/papers/nba", pages: 10, summary: "Compares linear and ridge regression to predict points per game from 2026 season stats for 100 NBA players.", detail: "Sports analytics has become increasingly important in professional basketball. This project uses points per game as the response variable and compares multiple linear regression with ridge regression when predictors are highly correlated.\n\nThe data are 2026 season per-game stats for 100 players from Basketball Reference, with minutes, field goal percentage, three-pointers, assists, rebounds and turnovers as predictors.\n\nThe analysis keeps only those variables, drops incomplete rows, and renames the field goal percentage column so it can be used in R. Each row is one player, so the model asks which offensive and playing-time statistics best explain how many points a player scores per game.\n\nThe paper fits a standard linear regression first, then a ridge regression that shrinks the coefficients. Ridge is used because some predictors are highly correlated, which can make ordinary regression coefficients unstable. The two models are compared on the same data." },
    { title: "Physical Activity and the Triglyceride-Glucose Index", meta: "Research paper · 2026", image: "photos/tyg-report.png", paper: "photos/papers/report", pages: 16, summary: "Reproduces a published NHANES study of activity patterns and the TyG index, then tests a model without diabetes to check for overadjustment.", detail: "A reproduction of the NHANES study that compared four leisure-time physical activity patterns with the triglyceride-glucose (TyG) index in US adults, 2007 to 2018.\n\nThe report reproduces the published nested regression models, then tests an alternative model that removes diabetes from the fully adjusted model to check for overadjustment.\n\nThe study uses six continuous NHANES cycles from 2007 to 2018, a survey of US adults that combines interviews, physical examinations and fasting lab tests. Physical activity is grouped into four patterns: inactive, insufficiently active, weekend warrior, and regularly active. The TyG index is calculated from fasting triglycerides and fasting glucose.\n\nAfter cleaning, the analytic sample has 11,668 adults, including 480 weekend warriors. Mean TyG is 8.70 in the inactive group and 8.47 in the regularly active group. This report has 480 weekend warriors and 1,784 insufficiently active adults, compared with 118 and 164 in the published study, so the report checks how the classification and exclusion rules drive those differences.\n\nThe rest of the report compares the published weighted regression models with the reproduction, checks the model assumptions, and proposes an alternative model that removes diabetes from the fully adjusted model to test for overadjustment." }
  ],

  // My life so far, one card per year, oldest first. Only years up to the current year are shown.
  // Each item is one line under that year.
  years: [
    { year: "2023–2025", items: ["Associate's in Applied Statistics, Quinebaug Valley Community College"] },
    { year: "2025", items: ["Data Analyst Intern, EDEN", "President, Pi Delta Psi"] },
    { year: "2026", items: ["IT Analyst, University of Connecticut", "Business Systems Data Analyst, Putnam Plastics", "Remittance Cost Analysis project"] }
  ],

  // Research and sources: papers, datasets, courses and certification material.
  // use: what it supported (e.g. "Remittance Cost Analysis", "AWS Cloud Practitioner").
  // Format: { use: "...", title: "...", url: "https://...", note: "optional" }
  sources: [
    { use: "AWS Certified Cloud Practitioner", title: "AWS Cloud Practitioner Essentials", url: "https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7", note: "AWS Skill Builder course" },
    { use: "", title: "AWS Certified Cloud Practitioner", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/", note: "Official certification page" },
    { use: "", title: "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02): Pass the Exam", url: "https://www.youtube.com/watch?v=7HKot-brXFE", note: "YouTube course" }
  ],

  // Life timeline for the Story tab, oldest first.
  // kind: "education" | "work" | "project" | "life"
  // photo: path to an image in the photos folder, or "" for a date tile.
  // CONFIRM: add earlier life events (childhood, hometown, moves) with photos.
  timeline: [
    { date: "2023–2025", kind: "education", title: "Associate's in Applied Statistics, Quinebaug Valley Community College", note: "Graduated from CT State Community College, Quinebaug Valley, where a statistics professor set me on this path.", photo: "" },
    { date: "2025", kind: "work", title: "Data Analyst Intern, EDEN", note: "Housing inequality research and policy reporting in R.", photo: "" },
    { date: "2025", kind: "life", title: "President, Pi Delta Psi", note: "Led chapter academics and membership; the chapter academic average rose 21%.", photo: "" },
    { date: "2026", kind: "work", title: "IT Analyst, UConn", note: "Tableau dashboards and keycard access management for campus systems.", photo: "" },
    { date: "2026", kind: "work", title: "Business Systems Data Analyst, Putnam Plastics", note: "SQL dashboards and ETQ licence work that cut costs 18%.", photo: "" },
    { date: "2026", kind: "project", title: "Remittance Cost Analysis", note: "Finding hidden FX markups across remittance providers.", photo: "" },
    { date: "2027", kind: "education", title: "Sports medicine research", note: "Upcoming research placement, January to May.", photo: "" },
    { date: "2027", kind: "work", title: "Data Analytics Intern, Synchrony", note: "Upcoming summer internship.", photo: "" },
    { date: "2028", kind: "education", title: "B.S. Statistical Data Science", note: "Expected graduation, May 2028.", photo: "" }
  ],

  // Next goals. horizon: "now" | "next" | "later" | "done"
  // CONFIRM: drafted from résumé milestones. Edit to your real goals.
  // Edit them on the page, then use "Copy goals as JSON" and paste the result here.
  goals: [
    {
      id: "g1",
      title: "Begin sports medicine research",
      horizon: "now",
      due: "2027-05-31",
      why: "Undergraduate data science research placement, January to May 2027.",
      steps: []
    },
    {
      id: "g2",
      title: "Earn AWS Certified Cloud Practitioner",
      horizon: "now",
      due: "2027-01-15",
      why: "Planned for winter break. CONFIRM: exact exam date.",
      steps: []
    },
    {
      id: "g3",
      title: "Pass the FINRA SIE exam",
      horizon: "next",
      due: "",
      why: "Securities credential for a finance-focused path. CONFIRM: target date.",
      steps: []
    },
    {
      id: "g4",
      title: "Build a Snowflake project on financial data",
      horizon: "next",
      due: "",
      why: "A finance-focused data project in Snowflake. CONFIRM: target date.",
      steps: []
    },
    {
      id: "g5",
      title: "Complete the Synchrony data analytics internship",
      horizon: "next",
      due: "2027-08-31",
      why: "Summer 2027 internship in data analytics.",
      steps: []
    },
    {
      id: "g6",
      title: "Earn AWS Certified Data Engineer, Associate",
      horizon: "later",
      due: "",
      why: "Follows the Snowflake project. CONFIRM: target date.",
      steps: []
    },
    {
      id: "g7",
      title: "Apply to graduate school",
      horizon: "later",
      due: "",
      why: "Planned after the AWS Data Engineer certification. CONFIRM: target date.",
      steps: []
    },
    {
      id: "g8",
      title: "Graduate with a B.S. in Statistical Data Science",
      horizon: "later",
      due: "2028-05-31",
      why: "Expected May 2028, with a 4.00 major GPA so far.",
      steps: []
    }
  ]
};
