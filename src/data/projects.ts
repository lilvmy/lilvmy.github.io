// 两种语言共用。每对文字先中文、后英文，也可先只填一个字符串。
// 金额用万元，月份用 YYYY.MM，项目编号用字符串。结题状态按实际情况填写。
export type Text = string | [string, string];
export type Project = {
  category: "national" | "regional" | "industry" | "teaching";
  role: "lead" | "member";
  id: string;
  source: Text;
  title: Text;
  start: string;
  end: string;
  amount: number | null;
  status: "completed" | "ongoing" | "approved";
};

export const projects: Project[] = [
  {
    category: "national", role: "member", id: "61932006",
    source: ["国家自然科学基金重点项目", "Key Program, National Natural Science Foundation of China"],
    title: ["移动社会媒体大数据共享交换中的隐私保护研究", "Privacy Protection in the Sharing and Exchange of Mobile Social Media Big Data"],
    start: "2020.01", end: "2024.12", amount: 299.00, status: "completed",
  },
  {
    category: "national", role: "member", id: "61772434",
    source: ["国家自然科学基金面上项目", "General Program, National Natural Science Foundation of China"],
    title: ["基于完全自治的个人数据交易的隐私保护机制研究", "Privacy Protection Mechanisms for Fully Autonomous Personal Data Trading"],
    start: "2018.01", end: "2021.12", amount: 60.00, status: "completed",
  },
  {
    category: "regional", role: "lead", id: "CYB25038",
    source: ["重庆市研究生科研创新项目", "Chongqing Graduate Research and Innovation Program"],
    title: ["面向教育大数据高效的隐私保护分布式机器学习算法研究", "Efficient Privacy-Preserving Distributed Machine Learning Algorithms for Educational Big Data"],
    start: "2025.05", end: "2026.04", amount: 1.00, status: "completed",
  },
  {
    category: "teaching", role: "lead", id: "55543059",
    source: ["暨大-华为智能基座2.0项目建设课程", 'Courses Developed for the Jinan University–Huawei "Intelligent Base 2.0" Project'],
    title: ["操作系统原理实验", "Operating System Principles Experiments"],
    start: "2025.09", end: "至今", amount: 2.00, status: "ongoing",
  },
];   
