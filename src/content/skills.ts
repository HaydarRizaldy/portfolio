/**
 * Skills, certifications, languages — from the LinkedIn export ("Top skills",
 * Certifications, Languages sections) and the owner's CV (Dec 2026: tools,
 * extra certifications with issuers). Nothing added beyond that evidence.
 */
export const skillGroups = [
  {
    title: "Programming & Tools",
    items: ["Python", "SQL", "R", "Excel", "Tableau", "Power BI", "Git", "Docker", "Supabase", "Streamlit", "OpenCV", "Lark", "Vercel"],
  },
  { title: "Data Engineering", items: ["SQL", "Python", "Pipelines"] },
  { title: "Data Management", items: ["MDM", "Data Quality", "Governance"] },
  {
    title: "Reporting & Analysis",
    items: ["Excel", "Interactive HTML reports", "Dashboards"],
  },
] as const;

export const certifications = [
  "AI for Work & Career Readiness with Google AI Products — Hacktiv8 Indonesia",
  "Machine Learning for Beginners — Dicoding Indonesia",
  "Python Fundamentals for Data Science — DQLab",
  "Data Wrangling Python — DQLab",
  "Programming With Python — Dicoding Indonesia",
  "Basic Data Visualization — Dicoding Indonesia",
  "Certified Secure Computer User — EC-Council",
  "Mini Bootcamp DQLab × UMN “Kampus Merdeka”",
] as const;

export const languages = [
  "Indonesian — Native or bilingual",
  "English — Professional working",
] as const;
