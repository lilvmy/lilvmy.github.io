// 中英文页面共用。英文论文只填一次；如有不同译文，添加 titleEn、descEn。
export const scholarId = "AndU888AAAAJ";
type Entry = { date: string; title: string; desc: string; titleEn?: string; descEn?: string };
export type Paper = Entry & { url: string; badge?: string };
export type Patent = Entry & { badge: string; badgeEn?: string };

// 日期只用于排序和标示年份。新增记录建议用 YYYY-MM-DD。
// 同年先看论文类别，再按日期降序。同类别同日期保留原顺序。
// CCF-A 请添加 badge: "CCF-A"。desc 使用“作者 | 期刊”，姓名自动加粗。
export const papers: Paper[] = [
  {
    date: "2026",
    title: "Privacy-preserving medical image processing based on cryptographic primitives: A review of methods",
    desc: "Dong Li, Jiali Wei, Qingguo Lü, Junqing Le, et al. | 发表于Intelligent Oncology期刊",
    url: "https://doi.org/10.1016/j.intonc.2026.100083"
  },
  {
    date: "2026",
    title: "Three momentum-accelerated scaled gradient projection algorithms for constrained minimization problems with applications",
    desc: "Yujiang Zhou, Weizhu Wu, Huqiang Cheng, Hao Zhou, Dong Li, et al. | 发表于Circuits, Systems, and Signal Processing期刊 (JCR Q3)",
    url: "https://doi.org/10.1007/s00034-025-03435-9",
  },
  {
    date: "2026",
    title: "FSAT: A faster secure convolutional neural network inference framework with adversarial training in resource-constrained scenarios",
    desc: "Dong Li, Anupam Chattopadhyay, Qingguo Lü, Jiahui Wu, et al. | 发表于IEEE Transactions on Information Forensics and Security期刊 (JCR Q1)",
    url: "https://doi.org/10.1109/TIFS.2025.3650384",
    badge: "CCF-A"
  },
  {
    date: "2025",
    title: "Mimi: Dynamically secure multi-keyword retrieval scheme with two-factor verification",
    desc: "Dong Li, Anupam Chattopadhyay, Qianyu Li, Jiahui Wu, et al. | 发表于IEEE Transactions on Dependable and Secure Computing期刊 (JCR Q1)",
    url: "https://doi.org/10.1109/TDSC.2025.3642902",
    badge: "CCF-A"
  },
  {
    date: "2025",
    title: "Precise and privacy-preserving tampering detection model for document images",
    desc: "Bowen Xing, Junqing Le, Feifei Zhu, Dong Li, et al. | 发表于IEEE Transactions on Consumer Electronics期刊 (JCR Q1)",
    url: "https://doi.org/10.1109/TCE.2025.3621056",
  },
  {
    date: "2026",
    title: "CryptDNN: A fast privacy-preserving deep neural network inference architecture based on cloud-edge-client collaboration",
    desc: "Dong Li, Anupam Chattopadhyay, Qianyu Li, Qingguo Lü, et al. | 发表于IEEE Transactions on Network Science and Engineering期刊 (JCR Q1)",
    url: "https://doi.org/10.1109/TNSE.2025.3620373"
  },
  {
    date: "2025",
    title: "A faster privacy-preserving medical image diagnosis scheme with machine learning",
    desc: "Jiuhong Ran, Dong Li | 发表于Journal of Imaging Informatics in Medicine期刊 (JCR Q2)",
    url: "https://doi.org/10.1007/s10278-024-01384-4"
  },
  {
    date: "2026",
    title: "SecDV: A lightweight secure deep neural network inference service with dynamic verification",
    desc: "Dong Li, Anupam Chattopadhyay, Yang Zhou, Bowen Xing, et al. | 发表于IEEE Transactions on Network Science and Engineering期刊 (JCR Q1)",
    url: "https://doi.org/10.1109/TNSE.2025.3598578"
  },
  {
    date: "2025",
    title: "Q-DADAM: A quantized distributed online optimization algorithm with adaptive momentum",
    desc: "Yantao Li, Chen Chen, Keke Zhang, Dong Li, et al. | 发表于IEEE Transactions on Control of Network Systems期刊 (JCR Q1)",
    url: "https://doi.org/10.1109/TCNS.2025.3526555"
  },
  {
    date: "2024",
    title: "DynPen: Automated penetration testing in dynamic network scenarios using deep reinforcement learning",
    desc: "Qianyu Li, Ruipeng Wang, Dong Li, Fan Shi, et al. | 发表于IEEE Transactions on Information Forensics and Security期刊 (JCR Q1)",
    url: "https://doi.org/10.1109/TIFS.2024.3461950",
    badge: "CCF-A"
  },
  {
    date: "2024",
    title: "互联网自助医疗诊断中数据隐私保护方案研究",
    titleEn: "Study on Data Privacy-Preserving Scheme in Internet Self-Service Medical Diagnosis",
    descEn: "Jiuhong Ran, Dong Li | Journal of Medical Informatics",
    desc: "冉玖宏，李冬 | 医学信息学杂志",
    url: "https://doi.org/10.3969/j.issn.1673-6036.2024.05.011"
  },
  {
    date: "2024",
    title: "AVPMIR: Adaptive verifiable privacy-preserving medical image retrieval",
    desc: "Dong Li, Qingguo Lü, Xiaofeng Liao, Tao Xiang, et al. | 发表于IEEE Transactions on Dependable and Secure Computing期刊 (JCR Q1)",
    url: "https://doi.org/10.1109/TDSC.2024.3355223",
    badge: "CCF-A"
  },
  {
    date: "2024",
    title: "Pmir: an efficient privacy-preserving medical images search in cloud-assisted scenario",
    desc: "Dong Li, Yanling Wu, Qingguo Lü, Keke Zhang, et al. | 发表于Neural Computing and Applications期刊 (JCR Q3)",
    url: "https://doi.org/10.1007/s00521-023-09118-3"
  },
  {
    date: "2023",
    title: "An efficient privacy-preserving ranked multi-keyword retrieval for multiple data owners in outsourced cloud",
    desc: "Dong Li, Jiahui Wu, Junqing Le, Qingguo Lü, et al. |  发表于IEEE Transactions on Services Computing期刊 (JCR Q1)",
    url: "https://doi.org/10.1109/TSC.2023.3341799",
    badge: "CCF-A"
  },
  {
    date: "2023",
    title: "A novel privacy-preserving location-based services search scheme in outsourced cloud",
    desc: "Dong Li, Jiahui Wu, Junqing Le, Xiaofeng Liao, et al. | 发表于IEEE Transactions on Cloud Computing期刊 (JCR Q1)",
    url: "https://doi.org/10.1109/TCC.2021.3098420"
  },
  {
    date: "2020",
    title: "Privacy-preserving self-serviced medical diagnosis scheme based on secure multi-party computation",
    desc: "Dong Li, Xiaofeng Liao, Tao Xiang, Jiahui Wu, et al. | Computers & Security (JCR Q1)",
    url: "https://doi.org/10.1016/j.cose.2019.101701"
  }
];


export const patents: Patent[] = [
  // 取消下一行注释，填写真实信息。日期使用授权日或公开日。
  // { date: "YYYY-MM-DD", title: "专利名称", desc: "发明人 | 专利号", badge: "授权" },
];

