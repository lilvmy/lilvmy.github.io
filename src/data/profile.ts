// 首页中英文共用。文字可直接写字符串，或写成 [中文, 英文]。
export type Text = string | [string, string];
export const profile = {
  name: ["李冬", "Dong Li"] as Text,
  avatar: "/ld.jpg",
  affiliation: ["暨南大学网络空间安全学院", "College of Cyber Security, Jinan University"] as Text,
  position: ["青蓝学者", "Qinglan Scholar"] as Text,
  email: "lilvmy@163.com",
  github: "https://github.com/lilvmy",
  scholar: "https://scholar.google.com/citations?user=AndU888AAAAJ",
};

// 每一对文字是一段简介。
export const bio: Text[] = [
  [
    "我目前是暨南大学网络空间安全学院教师、青蓝学者。2026 年获重庆大学工学博士学位，导师为廖晓峰教授（IEEE、AAIA、AIIA Fellow，长江学者特聘教授，CPS 教育部重点实验室主任）。曾赴新加坡南洋理工大学进行博士联合培养，合作导师为 Anupam Chattopadhyay 教授（世界科学院院士、IEEE Senior Member）。",
    "I am a faculty member and Qinglan Scholar at the College of Cyber Security, Jinan University. I received my Ph.D. in Engineering from Chongqing University in 2026 under the supervision of Prof. Xiaofeng Liao, a Fellow of IEEE, AAIA and AIIA, a Changjiang Distinguished Professor, and Director of the Ministry of Education Key Laboratory of CPS. I was also a visiting ph. D. student at Nanyang Technological University, Singapore, working with Prof. Anupam Chattopadhyay, a Fellow of The World Academy of Sciences and a Senior Member of IEEE."
  ],
  [
    "我的研究方向包括密文检索、隐私计算和分布式机器学习安全。已在 IEEE TIFS、TDSC、TSC、TCE、TCC、TCNS、TNSE 等国际期刊及会议发表论文 15 余篇，其中 IEEE Transactions 系列论文 10 余篇，以第一作者、通信作者等主要作者身份发表论文 10 余篇。申请国家发明专利 6 余项。",
    "My research focuses on encrypted search, privacy-preserving computation and security in distributed machine learning. I have published more than 15 journal and conference papers, including over 10 in the IEEE Transactions series. My publications include work in IEEE TIFS, TDSC, TSC, TCE, TCC, TCNS and TNSE. I have been a lead author, including as first or corresponding author, on more than 10 papers and have filed more than six Chinese invention patent applications."
  ],
  [
    "担任 CMC – Computers, Materials & Continua 客座编辑，长期为 IEEE TIFS、TPDS、TDSC、TCC、TCE、TNSE 和 NCAA 等期刊审稿。",
    "I serve as a guest editor for CMC – Computers, Materials & Continua and regularly review for IEEE TIFS, TPDS, TDSC, TCC, TCE, TNSE and NCAA."
  ],
  [
    "主持重庆市研究生科研创新项目，作为项目骨干参与国家重点研发计划项目课题、国家自然科学基金重点项目和面上项目，以及百万级横向项目等。",
    "I led a Chongqing Graduate Research and Innovation Project. As a key team member, I have contributed to a subproject of the National Key R&D Program of China, Key and General Program projects funded by the National Natural Science Foundation of China, and industry-sponsored projects with million-yuan budgets."
  ],
];

type Experience = {
  org: Text;
  detail: Text;
  start: string;
  end: string | null;
};

export const experience: { heading: Text; entries: Experience[] }[] = [
  {
    heading: ["教育经历", "Education"],
    entries: [
      {
        org: ["重庆大学", "Chongqing University"],
        detail: [
          "计算机科学与技术（博士）｜导师：廖晓峰教授",
          "Ph.D. in Computer Science and Technology | Supervisor: Prof. Xiaofeng Liao"
        ],
        start: "2022.09",
        end: "2026.06",
      },
      {
        org: ["西南大学", "Southwest University"],
        detail: [
          "信号与信息处理（硕士）｜导师：廖晓峰教授",
          "Master’s in Signal and Information Processing | Supervisor: Prof. Xiaofeng Liao"
        ],
        start: "2018.09",
        end: "2021.06",
      },
    ],
  },
  {
    heading: ["海外经历", "Overseas Experience"],
    entries: [
      {
        org: ["新加坡南洋理工大学", "Nanyang Technological University"],
        detail: [
          "计算机科学与技术（联合培养博士）｜导师：Anupam Chattopadhyay教授",
          "Joint Ph.D. Training in Computer Science and Technology | Supervisor: Prof. Anupam Chattopadhyay"
        ],
        start: "2023.10",
        end: "2025.01",
      },
    ],
  },
  { heading:["工作经历","Work Experience"], entries:[
    {org:["瓜子二手车","Guazi"],detail:["后端研发工程师（技术部）","Backend Software Engineer, Technology Department"],start:"2021.07",end:"2022.08"},
  ]},
];

// 按录入顺序倒序展示。新动态追加到数组末尾，只有最新一条显示 NEW。
// 普通动态也可以仅填 { title: ["中文标题", "English title"], url: "..." }。
type Update = { img?:string; url?:string; desc?:Text } & (
  { title:Text } | { paper:string; journal:string; year:number; ranking:Text }
);
const tdsc = "IEEE Transactions on Dependable and Secure Computing";
const tnse = "IEEE Transactions on Network Science and Engineering";
const tifs = "IEEE Transactions on Information Forensics and Security";
const top1:Text = ["CCF-A, JCR Q1, 中科院1区Top", "CCF-A, JCR Q1, CAS Q1 Top"];
const top2:Text = ["CCF-A, JCR Q1, 中科院2区Top", "CCF-A, JCR Q1, CAS Q2 Top"];
const q2:Text = ["JCR Q1, 中科院2区", "JCR Q1, CAS Q2"];
export const newsList: Update[] = [
  {paper:"AVPMIR",journal:tdsc,year:2024,ranking:top2,img:"/AVPMIR.png",url:"h ttps://ieeexplore.ieee.org/document/10401955/"},
  {paper:"SecDV",journal:tnse,year:2026,ranking:q2,img:"/SecDV.png",url:"https://ieeexplore.ieee.org/document/11123773/"},
  {paper:"CryptDNN",journal:tnse,year:2026,ranking:q2,img:"/CryptDNN.png",url:"https://doi.org/10.1109/TNSE.2025.3620373"},
  {paper:"Mimi",journal:tdsc,year:2025,ranking:top2,img:"/Mimi.png",url:"https://ieeexplore.ieee.org/document/11297779/"},
  {paper:"FSAT",journal:tifs,year:2026,ranking:top1,img:"/FSAT.png",url:"https://ieeexplore.ieee.org/document/11322760/"},
];
