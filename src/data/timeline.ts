import type { EducationItem, ExperienceItem } from "../types";

export const education: EducationItem[] = [
  {
    school: "North South University",
    credential: "B.Sc. in Computer Science & Engineering",
    period: "Graduated in 2026",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Educational Consultant",
    org: "Phoenix Post Graduation Academy",
    period: "2024 - 2025",
    points: ["Maintained the organization\u2019s website."],
  },
];

export const highlights = [
  {
    title: "Published research",
    detail:
      'Co-authored "Accident Prone Area Detection in Dhaka Metropolitan City Using Machine Learning Models," presented at the 5th International Conference, 2024.',
    link: "https://ieeexplore.ieee.org/document/10578490",
    linkLabel: "View on IEEE Xplore",
  },
  {
    title: "DB Hackathon \u2014 Database Design Challenge",
    detail: "NSU ACM Student Chapter, in collaboration with the BUET ESRD Lab.",
  },
  {
    title: "NSU Computer & Engineering Club",
    detail: "Former member (NSU CEC).",
  },
];
