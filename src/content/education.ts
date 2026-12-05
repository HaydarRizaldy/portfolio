/**
 * Education — from the LinkedIn export.
 * PRD 11: Multimedia University must be presented as an exchange program,
 * not a separate degree. GPAs and courses from the owner's CV (Dec 2026).
 */
type EducationItem = {
  school: string;
  degree: string;
  period: string;
  gpa: string;
  detail?: string;
};

export const education: Record<"telkom" | "mmu", EducationItem> = {
  telkom: {
    school: "Telkom University",
    degree: "Bachelor's degree, Informatics",
    period: "Aug 2019 – Jan 2026",
    gpa: "3.77 / 4.00",
  },
  mmu: {
    school: "Multimedia University",
    degree: "International Student Exchange — Information Technology",
    period: "Jan 2022 – Jun 2022",
    gpa: "3.43 / 4.00",
    detail: "Courses: Technology Transfer, Business Intelligence",
  },
};
