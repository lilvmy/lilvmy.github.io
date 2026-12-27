// 中英文页面共用。year 为获得年份，同年按录入顺序展示。
// level 取 national（国家级）、regional（省部级）、university（校级）。
export type Honor = {
  level: "national" | "regional" | "university";
  year: number;
  zh: string;
  en?: string;
};

export const honors: Honor[] = [
  {
    level: "national", year: 2024,
    zh: "博士生国家奖学金",
    en: "National Scholarship for Doctoral Students",
  },
  {
    level: "national", year: 2023,
    zh: "国家留学基金委资助赴新加坡南洋理工大学联合培养",
    en: "China Scholarship Council Funding for Joint Doctoral Training at Nanyang Technological University, Singapore",
  },
  // { level: "regional", year: 2026, zh: "奖项名称", en: "Award name" },
  {
    level: "university", year: 2025,
    zh: "比亚迪奖学金",
    en: "BYD Scholarship",
  },
  {
    level: "university", year: 2025,
    zh: "优秀毕业生",
    en: "Outstanding Graduate",
  },
  {
    level: "university", year: 2024,
    zh: "科技学术创新先进个人",
    en: "Individual Award for Excellence in Scientific and Academic Innovation",
  },
];
