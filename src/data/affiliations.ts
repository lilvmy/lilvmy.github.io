// 中英文共用。category 使用 学术组织、企业兼职、期刊编辑。
// 日期写 YYYY-MM。end 为 null 表示至今。英文和链接可选。
export type Affiliation = {
  category: "学术组织" | "企业兼职" | "期刊编辑";
  title: string;
  titleEn?: string;
  organization: string;
  organizationEn?: string;
  description?: string;
  descriptionEn?: string;
  start: string;
  end?: string | null;
  link?: string | null;
};

export const affiliations: Affiliation[] = [
  {
    category: "学术组织",
    title: "会员（Member）",
    titleEn: "Member",
    organization: "IEEE",
    description: "电气与电子工程师协会",
    descriptionEn: "Institute of Electrical and Electronics Engineers",
    start: "2026-12",
    end: null,
    link: "https://ieeexplore.ieee.org/Xplore/home.jsp",
  },
  {
    category: "企业兼职",
    title: "技术顾问",
    titleEn: "Technical Advisor",
    organization: "天津犀牛华安科技有限公司",
    description: "Technical Advisor",
    descriptionEn: "",
    start: "2026-11",
    end: "2031-11",
    link: "http://xngenius.com/",
  },
  {
    category: "期刊编辑",
    title: "客座编辑（Guest Editor）",
    titleEn: "Guest Editor",
    organization: "CMC – Computers, Materials & Continua",
    description: "Special Issue · 专刊——Optimization and Security of Distributed Machine Learning",
    descriptionEn: "Special Issue – Optimization and Security of Distributed Machine Learning",
    start: "2026-03",
    end: "2027-03",
    link: "https://www.techscience.com/cmc",
  },
];
