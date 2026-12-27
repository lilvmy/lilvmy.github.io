// 中英文共用本文件。每对文字依次填写中文、英文。
// 在读生 year 是入学年，毕业生 year 是毕业年。按年份自动倒序。
type Text = [string, string];
export type Degree = "phd" | "master" | "bachelor";
type Base = { name: Text; year: number; degree: Degree };
type Student = Base & {
  field: Text;
  research: Text[];
  awards: Text[];
};
type Graduate = Base & { destination: Text };

// 请用真实资料替换以下模板。无记录时保留空数组 []。
export const students: Student[] = [
  // 博士生示例，删除下一行开头的 // 后即可编辑。
  // { name: ["姓名", "Name"], year: 2026, degree: "phd", field: ["方向", "Field"], research: [["项目或论文", "Project or paper"]], awards: [["奖项", "Award"]] },
  {
    name: ["徐康", "Kang Xu"], year: 2026, degree: "master",
    field: ["隐私计算", "Privacy Computing"],
    research: [],
    awards: [],
  },
  {
    name: ["施向阳", "Xiangyang Shi"], year: 2026, degree: "master",
    field: ["隐私计算", "Privacy Computing"],
    research: [],
    awards: [],
  },
  // 本科生使用 degree: "bachelor"。多项成果可写成 [["成果一","First result"],["成果二","Second result"]]。
  {
    name: ["卞睿", "Rui Bian"], year: 2025, degree: "bachelor",
    field: ["隐私计算", "Privacy Computing"],
    research: [],
    awards: [],
  },
  {
    name: ["仇思阳", "Siyang Qiu"], year: 2025, degree: "bachelor",
    field: ["隐私计算", "Privacy Computing"],
    research: [],
    awards: [],
  },
  {
    name: ["李婧卉", "Jinghui Li"], year: 2025, degree: "bachelor",
    field: ["隐私计算", "Privacy Computing"],
    research: [],
    awards: [],
  },
  {
    name: ["李婧甲", "Jingjia Li"], year: 2025, degree: "bachelor",
    field: ["密文检索", "Ciphertext Retrieval"],
    research: [],
    awards: [],
  },
  {
    name: ["黄政昭", "Zhengzhao Huang"], year: 2024, degree: "bachelor",
    field: ["密文检索", "Ciphertext Retrieval"],
    research: [],
    awards: [],
  },
];

export const alumni: Graduate[] = [
  {},
  //{
    //name: ["王五", "Wu Wang"], year: 2025, degree: "master",
    //destination: ["XX 科技公司", "XX Tech Company"],
  //},
];
