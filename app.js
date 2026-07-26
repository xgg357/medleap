// ===== MedLeap 医跃 - 数据与逻辑 =====

// ===== 30天冲刺学习计划 =====
const LEARNING_PLAN = {
  week1: {
    title: "第一周：AI基础概念入门",
    subtitle: "从零理解大模型与AI应用",
    days: [
      { day: 1, title: "什么是大模型？", desc: "理解LLM基本原理、GPT/Claude区别", tags: ["概念", "入门"], type: "video", duration: "1.5h", done: true },
      { day: 2, title: "Prompt Engineering入门", desc: "学会写好提示词，让AI听懂你", tags: ["概念", "实操"], type: "video", duration: "2h", done: true },
      { day: 3, title: "AI应用 vs AI算法 vs AI产品", desc: "搞懂三条赛道的区别与选择", tags: ["职业", "概念"], type: "reading", duration: "1h", done: true },
      { day: 4, title: "用AI学习AI", desc: "用Claude/ChatGPT作为学习助手", tags: ["方法", "实操"], type: "practice", duration: "2h", done: true },
      { day: 5, title: "RAG（检索增强生成）概念", desc: "理解医疗AI最常用的技术架构", tags: ["概念", "技术"], type: "video", duration: "1.5h", done: false },
      { day: 6, title: "Agent智能体概念", desc: "AI如何自主完成多步任务", tags: ["概念", "技术"], type: "video", duration: "1.5h", done: false },
      { day: 7, title: "第一周复盘+知识整理", desc: "整理笔记，标记疑问，规划下周", tags: ["复盘"], type: "review", duration: "1h", done: false }
    ]
  },
  week2: {
    title: "第二周：编程基础与API调用",
    subtitle: "Python入门+大模型API实战",
    days: [
      { day: 8, title: "Python环境搭建", desc: "安装Python、VS Code，写第一行代码", tags: ["编程", "实操"], type: "practice", duration: "2h", done: false },
      { day: 9, title: "Python基础语法", desc: "变量、条件、循环、函数", tags: ["编程"], type: "video", duration: "3h", done: false },
      { day: 10, title: "Python数据结构", desc: "列表、字典、字符串操作", tags: ["编程"], type: "video", duration: "3h", done: false },
      { day: 11, title: "调用OpenAI/Claude API", desc: "用Python调用大模型API", tags: ["实操", "API"], type: "practice", duration: "3h", done: false },
      { day: 12, title: "Prompt工程进阶", desc: "Few-shot、Chain-of-Thought等技巧", tags: ["实操", "进阶"], type: "practice", duration: "2h", done: false },
      { day: 13, title: "制作第一个AI对话Demo", desc: "做一个简易医疗问答机器人", tags: ["项目", "实操"], type: "project", duration: "3h", done: false },
      { day: 14, title: "第二周复盘+Demo优化", desc: "优化Demo，整理学习笔记", tags: ["复盘", "项目"], type: "review", duration: "2h", done: false }
    ]
  },
  week3: {
    title: "第三周：医疗AI项目实战",
    subtitle: "基于开源项目改造+原创Demo",
    days: [
      { day: 15, title: "研究医疗AI开源项目", desc: "精读ChatMed/DISC-MedLLM等项目", tags: ["开源", "研究"], type: "reading", duration: "2h", done: false },
      { day: 16, title: "RAG实战：医学知识库问答", desc: "用LangChain+向量数据库搭建RAG", tags: ["项目", "RAG"], type: "project", duration: "3h", done: false },
      { day: 17, title: "血透AI助手Demo", desc: "结合你的血透室经验做专科Demo", tags: ["项目", "医疗"], type: "project", duration: "3h", done: false },
      { day: 18, title: "AI文献分析工具", desc: "自动总结医学文献摘要", tags: ["项目", "工具"], type: "project", duration: "3h", done: false },
      { day: 19, title: "Demo功能完善", desc: "增加多轮对话、错误处理", tags: ["项目", "优化"], type: "project", duration: "3h", done: false },
      { day: 20, title: "项目文档撰写", desc: "为每个Demo写README和说明", tags: ["文档"], type: "writing", duration: "2h", done: false },
      { day: 21, title: "第三周复盘+作品集初稿", desc: "整理项目，规划作品集网页", tags: ["复盘", "作品集"], type: "review", duration: "2h", done: false }
    ]
  },
  week4: {
    title: "第四周：作品集包装+求职冲刺",
    subtitle: "个人网页+简历+面试准备",
    days: [
      { day: 22, title: "制作个人作品集网页", desc: "展示项目、经历、技能", tags: ["作品集", "前端"], type: "project", duration: "3h", done: false },
      { day: 23, title: "简历撰写与优化", desc: "突出医学背景+AI技能", tags: ["简历", "求职"], type: "writing", duration: "2h", done: false },
      { day: 24, title: "针对JD手搓Demo", desc: "选目标岗位，按JD做一个Demo", tags: ["求职", "项目"], type: "project", duration: "3h", done: false },
      { day: 25, title: "面试常见问题准备", desc: "AI岗面试题+医疗AI专项", tags: ["面试", "准备"], type: "reading", duration: "2h", done: false },
      { day: 26, title: "模拟面试练习", desc: "AI辅助模拟面试", tags: ["面试", "实操"], type: "practice", duration: "2h", done: false },
      { day: 27, title: "投递目标公司", desc: "批量投递+跟进", tags: ["求职"], type: "action", duration: "2h", done: false },
      { day: 28, title: "面试复盘+持续迭代", desc: "复盘面试表现，查漏补缺", tags: ["复盘", "面试"], type: "review", duration: "2h", done: false },
      { day: 29, title: "补充项目+持续投递", desc: "根据反馈补充作品", tags: ["求职", "项目"], type: "action", duration: "3h", done: false },
      { day: 30, title: "30天总结与下一步规划", desc: "复盘30天成果，制定后续计划", tags: ["复盘", "规划"], type: "review", duration: "1h", done: false }
    ]
  }
};

// ===== 开源项目推荐 =====
const OPEN_PROJECTS = [
  { name: "ChatMed", desc: "中文医疗问诊大模型，50万+问诊数据", tags: ["大模型", "问诊"], url: "https://github.com/michael-wzhu/ChatMed", difficulty: "入门", stars: "1.2k", category: "大模型" },
  { name: "DISC-MedLLM", desc: "复旦医疗健康对话大模型，智能问诊+病历结构化", tags: ["大模型", "复旦"], url: "https://github.com/FudanDISC/DISC-MedLLM", difficulty: "进阶", stars: "800+", category: "大模型" },
  { name: "HuatuoGPT", desc: "港中文深圳医疗大模型，问诊对话+医学知识问答", tags: ["大模型", "问诊"], url: "https://github.com/FreedomIntelligence/HuatuoGPT", difficulty: "进阶", stars: "1.5k", category: "大模型" },
  { name: "CareGPT", desc: "中文医疗大模型+工程化工具栈，含Demo和部署", tags: ["大模型", "部署"], url: "https://github.com/WangRongsheng/CareGPT", difficulty: "进阶", stars: "600+", category: "大模型" },
  { name: "PULSE", desc: "OpenMEDLab开源医疗大模型，覆盖问诊+报告解读", tags: ["大模型", "报告"], url: "https://github.com/openmedlab/PULSE", difficulty: "进阶", stars: "500+", category: "大模型" },
  { name: "BianQue", desc: "华南理工健康对话模型，强调多轮问诊+慢病管理", tags: ["大模型", "慢病"], url: "https://github.com/scutcyr/BianQue", difficulty: "进阶", stars: "400+", category: "大模型" },
  { name: "EasyLung", desc: "X光胸片AI识别肺炎，含网页+小程序+APP", tags: ["影像", "入门友好"], url: "https://github.com/TommyZihao/EasyLung", difficulty: "入门", stars: "300+", category: "影像AI" },
  { name: "medical-vlm", desc: "基于Qwen2.5-VL的医疗多模态诊断，CT/MRI/X光", tags: ["影像", "多模态"], url: "https://github.com/wocwo/medical-vlm", difficulty: "进阶", stars: "200+", category: "影像AI" },
  { name: "智能医疗助手系统", desc: "LangChain+Vue3智能医疗助手，AI问答+分导诊+RAG", tags: ["应用", "RAG"], url: "https://github.com/Kevin6giao/zhinengyiliao", difficulty: "进阶", stars: "150+", category: "应用系统" },
  { name: "MedChatAI", desc: "医疗智能对话，FastAPI+Vue3+Dify知识库+OCR", tags: ["应用", "全栈"], url: "https://github.com/huboyang040911/MedChatAI", difficulty: "进阶", stars: "100+", category: "应用系统" },
  { name: "guipei-medlift", desc: "AI驱动的规培医生病历辅助工具", tags: ["应用", "病历"], url: "https://github.com/liuguangyihuanchang/guipei-medlift", difficulty: "入门", stars: "50+", category: "应用系统" },
  { name: "村医AI", desc: "离线AI医疗助手，语音问诊+拍照识药+慢病管理", tags: ["应用", "离线"], url: "https://github.com/tongbao2/cunyi-ai", difficulty: "进阶", stars: "80+", category: "应用系统" }
];

// ===== 求职看板数据 =====
const JOBS = [
  { company: "零假设科技", title: "AI产品经理", salary: "20-35K", city: "上海", tags: ["GenAI", "医疗", "SaaS"], status: "interview", match: 78, jd: "基于客户需求设计GenAI产品方案，负责自研SaaS产品迭代，协调开发及医学团队", date: "07-25", note: "已一面，等二面通知" },
  { company: "森亿智能", title: "医疗产品经理", salary: "18-30K", city: "上海", tags: ["医院数据", "产品设计"], status: "applied", match: 72, jd: "参与医院数据类产品整体规划与设计，负责功能架构、界面体验及业务流程", date: "07-22", note: "已投递简历" },
  { company: "百度健康", title: "AI医疗应用开发", salary: "25-40K", city: "北京", tags: ["大模型", "应用开发", "Python"], status: "wishlist", match: 65, jd: "负责医疗AI应用的设计与开发，基于大模型构建医疗问答、辅助诊断等功能", date: "07-20", note: "需要补Python项目经验" },
  { company: "医联", title: "AI产品经理（医疗）", salary: "20-35K", city: "成都", tags: ["互联网医疗", "AI产品"], status: "applied", match: 80, jd: "负责互联网医疗AI产品规划，设计智能问诊、健康管理等产品功能", date: "07-18", note: "HR已读未回" },
  { company: "腾讯健康", title: "医疗AI应用工程师", salary: "30-50K", city: "深圳", tags: ["大厂", "RAG", "Agent"], status: "wishlist", match: 60, jd: "基于大模型开发医疗AI应用，包括RAG知识库、智能Agent、辅助诊断等", date: "07-15", note: "要求较高，作为冲刺目标" },
  { company: "平安好医生", title: "AI健康产品经理", salary: "18-28K", city: "深圳", tags: ["AI产品", "健康管理"], status: "rejected", match: 55, jd: "负责AI健康管理产品的设计与运营，推动AI技术在在线问诊中的应用", date: "07-10", note: "经验不匹配，需补项目" }
];

// ===== 知识库数据 =====
const KNOWLEDGE = [
  { title: "大模型基础概念笔记", preview: "LLM（Large Language Model）是通过海量文本数据训练的神经网络模型。核心原理是Transformer架构，通过自注意力机制理解上下文语义，生成连贯文本。GPT和Claude都是LLM的代表。", tags: ["AI基础", "概念"], date: "07-26", type: "note" },
  { title: "Prompt Engineering技巧总结", preview: "好的Prompt需要：明确角色设定、提供上下文、指定输出格式。常用技巧包括Few-shot（给几个例子）、Chain-of-Thought（让AI一步步思考）、角色扮演等。", tags: ["AI基础", "实操"], date: "07-25", type: "note" },
  { title: "RAG在医疗AI中的应用", preview: "RAG（检索增强生成）= 检索 + 生成。在医疗场景中，先从医学知识库检索相关文献/指南，再让大模型基于检索内容生成回答，大幅减少幻觉，提高准确性。", tags: ["技术", "医疗AI"], date: "07-24", type: "note" },
  { title: "血透患者AI管理方案构思", preview: "血透室临床痛点：1.患者依从性管理难 2.透析方案调整依赖经验 3.并发症预警不及时。AI可做：智能依从性提醒、透析方案推荐、并发症风险预测等。", tags: ["临床灵感", "血透", "AI机会"], date: "07-23", type: "idea" },
  { title: "Python API调用笔记", preview: "使用openai库调用API：client = OpenAI(api_key=...)，response = client.chat.completions.create(model=..., messages=...)。关键参数：temperature控制创造性，max_tokens限制长度。", tags: ["编程", "API"], date: "07-22", type: "note" },
  { title: "医疗AI公司调研", preview: "零假设科技：GenAI医疗SaaS；森亿智能：医院数据治理+AI；医联：互联网医院+AI诊疗；百度健康：搜索+问诊+AI；腾讯健康：医疗AI全链路。重点关注前两家。", tags: ["求职", "行业调研"], date: "07-21", type: "research" },
  { title: "Agent智能体学习笔记", preview: "Agent = 大模型 + 工具调用 + 记忆 + 规划。能让AI自主完成多步任务。医疗场景：AI助手自动查阅文献、分析症状、推荐方案、生成报告。", tags: ["技术", "Agent"], date: "07-20", type: "note" },
  { title: "科室分享：血透患者营养管理", preview: "文献来源：Kidney International 2025。关键发现：蛋白质摄入不足是血透患者预后差的独立危险因素。AI结合点：智能营养评估+个性化推荐。", tags: ["科室分享", "血透", "文献"], date: "07-19", type: "share" }
];

// ===== 文献数据 =====
const LITERATURE = [
  { title: "Artificial Intelligence in Hemodialysis: A Systematic Review", authors: "Zhang Y, et al.", journal: "Kidney International Reports", year: "2025", abstract: "本综述系统总结了AI在血液透析领域的应用，包括透析方案优化、并发症预测、患者预后评估等。深度学习模型在预测透析低血压方面达到AUC 0.85，显著优于传统方法。", tags: ["血透", "AI", "综述"] },
  { title: "Large Language Models for Clinical Decision Support in Nephrology", authors: "Li X, Wang H, et al.", journal: "Nature Medicine", year: "2025", abstract: "研究评估了GPT-4在肾脏病临床决策支持中的表现，在病历分析、诊断建议和治疗方案推荐方面达到初级肾内科医师水平，但在复杂病例中仍有局限。", tags: ["大模型", "肾脏病", "临床决策"] },
  { title: "AI-Powered Nutritional Management for Dialysis Patients", authors: "Chen L, et al.", journal: "American Journal of Kidney Diseases", year: "2025", abstract: "基于机器学习的营养评估系统，通过分析血透患者生化指标和饮食记录，实现个性化营养方案推荐，显著改善患者营养状态（P<0.01）。", tags: ["血透", "营养", "AI"] },
  { title: "Predictive Models for Hemodialysis Complications Using Deep Learning", authors: "Wang J, Liu Y, et al.", journal: "IEEE JBHI", year: "2025", abstract: "使用LSTM和Transformer模型预测血透患者心血管并发症，准确率达89.3%，可提前48小时预警，为临床干预争取时间窗口。", tags: ["血透", "并发症", "深度学习"] }
];

// ===== 快捷问题 =====
const QUICK_QUESTIONS = [
  "帮我找血透相关的最新AI文献",
  "解释一下RAG是什么",
  "帮我写一段调用AI API的Python代码",
  "我的医学背景怎么包装到简历里？",
  "今天的学习任务是什么？",
  "帮我生成一个血透AI助手的Demo思路"
];

// ===== AI回复模拟 =====
const AI_RESPONSES = {
  "帮我找血透相关的最新AI文献": "为你找到4篇血透+AI相关文献：\n\n1. 《AI在血液透析中的系统综述》- Kidney International Reports 2025\n   核心发现：AI在透析方案优化、并发症预测方面已达实用水平\n\n2. 《大模型在肾脏病临床决策中的应用》- Nature Medicine 2025\n   核心发现：GPT-4在病历分析方面达初级肾内科医师水平\n\n3. 《血透患者AI营养管理》- AJKD 2025\n   核心发现：ML个性化营养推荐显著改善患者预后\n\n4. 《深度学习预测血透并发症》- IEEE JBHI 2025\n   核心发现：Transformer可提前48h预警心血管并发症\n\n要我帮你总结某篇文献，或者直接生成PPT吗？",
  "解释一下RAG是什么": "RAG = Retrieval-Augmented Generation（检索增强生成）\n\n用最简单的话说：\n\n1. 先查资料：用户提问后，系统先从知识库（比如医学文献库）中检索相关内容\n\n2. 再回答：把检索到的资料 + 用户问题一起给大模型，让大模型基于资料生成回答\n\n为什么重要？\n- 减少AI幻觉（胡说八道）\n- 可以回答最新、最专业的问题\n- 医疗AI几乎都用这个架构\n\n你的医疗场景示例：\n患者问「血透患者蛋白质摄入多少合适」→ RAG先检索最新指南 → AI基于指南生成准确回答\n\n第16天会实战搭建RAG系统，到时候你会真正理解它！",
  "帮我写一段调用AI API的Python代码": "当然！这是用Python调用大模型API的基础代码：\n\n```python\nfrom openai import OpenAI\n\nclient = OpenAI(\n    api_key=\"你的API密钥\",\n    base_url=\"https://api.openai.com/v1\"\n)\n\nresponse = client.chat.completions.create(\n    model=\"gpt-4\",\n    messages=[\n        {\"role\": \"system\", \"content\": \"你是一个专业的医疗AI助手\"},\n        {\"role\": \"user\", \"content\": \"血透患者每天蛋白质摄入推荐量是多少？\"}\n    ],\n    temperature=0.7\n)\n\nprint(response.choices[0].message.content)\n```\n\n关键参数：\n- model：选择模型（gpt-4/claude等）\n- temperature：0=严谨，1=创意\n- messages：对话历史\n\n建议你第11天跟着这个代码实操一遍！",
  "我的医学背景怎么包装到简历里？": "你的医学背景是最大差异化优势！建议这样包装：\n\n核心定位：医学+AI复合型人才\n\n简历亮点写法：\n\n1. 专业背景\n「内分泌与肾病学专硕，3年临床经验，深度理解医疗场景与临床需求」\n\n2. 临床+AI结合经历\n「负责科室AI辅助文献分析与PPT制作，将文献调研效率提升300%」\n\n3. AI项目经验\n「独立开发血透AI助手Demo，基于RAG架构实现血透患者智能问答」\n\n4. 求职意向\n「寻求医疗AI产品/应用方向岗位，发挥医学+AI跨界优势」\n\n关键原则：把临床经验转化为「理解用户需求」的能力，这在AI产品岗极其稀缺！",
  "今天的学习任务是什么？": "今天是冲刺第5天！\n\n今日任务：\n\n1. RAG（检索增强生成）概念\n   类型：视频学习 | 预计1.5h\n   要点：理解RAG为什么是医疗AI最常用架构\n\n2. 补充：阅读知识库中的「RAG在医疗AI中的应用」笔记\n\n进度：30天计划已完成4天（13.3%）\n本周主题：AI基础概念入门\n\n加油！理解RAG对你后面做血透AI助手Demo非常关键！",
  "帮我生成一个血透AI助手的Demo思路": "基于你的血透室经验，这是一个很有竞争力的Demo方向！\n\n血透AI助手 Demo方案\n\n核心功能：\n1. 血透患者智能问答（基于RAG）\n   - 透析方案咨询\n   - 饮食营养建议\n   - 用药指导\n\n2. 并发症风险预警\n   - 输入患者基本信息+检验指标\n   - AI评估低血压/感染等风险\n\n3. 透析记录智能分析\n   - 上传透析记录单\n   - AI自动提取关键指标+趋势分析\n\n技术架构：\n- 前端：Streamlit（简单快速）\n- 后端：Python + LangChain\n- 知识库：血透指南+文献向量化\n- 大模型：GPT-4 / Claude API\n\n竞争优势：\n你有真实血透室经验，知道患者和护士真正需要什么——这是纯技术背景的人做不到的！\n\n建议第17天开始做，先用最简版本跑通，再逐步迭代。"
};

// ===== 全局状态 =====
let currentWeek = 'week1';
let currentTag = 'all';

// ===== 页面切换 =====
function switchPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + pageId).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  var navEl = document.querySelector('.nav-item[data-page="' + pageId + '"]');
  if (navEl) navEl.classList.add('active');
  window.scrollTo(0, 0);
}

// ===== 冲刺看板 =====
function renderDashboard() {
  var today = new Date();
  var startDate = new Date('2026-07-22');
  var dayDiff = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
  var currentDay = Math.max(1, Math.min(30, dayDiff));
  var progress = Math.round((currentDay / 30) * 100);

  document.getElementById('countdown-day').textContent = currentDay;
  document.getElementById('hero-progress-fill').style.width = progress + '%';
  document.getElementById('hero-progress-percent').textContent = progress + '%';

  var dayData = null;
  for (var wk in LEARNING_PLAN) {
    var found = LEARNING_PLAN[wk].days.find(function(d) { return d.day === currentDay; });
    if (found) { dayData = found; break; }
  }

  var todayTasksEl = document.getElementById('today-tasks');
  if (dayData) {
    todayTasksEl.innerHTML =
      '<div class="task-item" onclick="toggleTask(this)">' +
        '<div class="task-priority priority-high"></div>' +
        '<div class="task-checkbox" onclick="event.stopPropagation(); toggleCheckbox(this, this.parentElement)"></div>' +
        '<div class="task-content">' +
          '<div class="task-title">' + dayData.title + '</div>' +
          '<div class="task-meta">' +
            '<span>第' + dayData.day + '天</span>' +
            '<span>' + dayData.duration + '</span>' +
            '<span>' + dayData.type + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="task-item" onclick="toggleTask(this)">' +
        '<div class="task-priority priority-medium"></div>' +
        '<div class="task-checkbox" onclick="event.stopPropagation(); toggleCheckbox(this, this.parentElement)"></div>' +
        '<div class="task-content">' +
          '<div class="task-title">复习昨日笔记</div>' +
          '<div class="task-meta"><span>30min</span><span>复习</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="task-item" onclick="toggleTask(this)">' +
        '<div class="task-priority priority-low"></div>' +
        '<div class="task-checkbox" onclick="event.stopPropagation(); toggleCheckbox(this, this.parentElement)"></div>' +
        '<div class="task-content">' +
          '<div class="task-title">记录一个临床AI灵感</div>' +
          '<div class="task-meta"><span>15min</span><span>灵感</span></div>' +
        '</div>' +
      '</div>';
  }
}

function toggleTask(el) {
  el.classList.toggle('completed');
}

function toggleCheckbox(checkbox, taskItem) {
  checkbox.classList.toggle('checked');
  taskItem.classList.toggle('completed');
  if (checkbox.classList.contains('checked')) {
    showToast('完成一个任务！继续加油！');
    celebrate();
  }
}

// ===== 学习中心 =====
function renderLearningCenter(week) {
  currentWeek = week || currentWeek;
  var weekData = LEARNING_PLAN[currentWeek];

  document.querySelectorAll('.week-tab').forEach(function(t) { t.classList.remove('active'); });
  var activeTab = document.querySelector('.week-tab[data-week="' + currentWeek + '"]');
  if (activeTab) activeTab.classList.add('active');

  document.getElementById('week-title').textContent = weekData.title;
  document.getElementById('week-subtitle').textContent = weekData.subtitle;

  var pathEl = document.getElementById('learning-path');
  var typeIcons = { video: '🎥', reading: '📖', practice: '💻', project: '🚀', review: '📝', writing: '✍️', action: '🎯' };

  pathEl.innerHTML = weekData.days.map(function(day) {
    var dotClass = 'locked';
    var dotContent = day.day;
    if (day.done) { dotClass = 'done'; dotContent = '✓'; }
    else if (day.day <= 5) { dotClass = 'current'; dotContent = day.day; }

    return '<div class="path-item">' +
      '<div class="path-line"></div>' +
      '<div class="path-dot ' + dotClass + '">' + dotContent + '</div>' +
      '<div class="path-content">' +
        '<div class="path-title">' + (typeIcons[day.type] || '📚') + ' 第' + day.day + '天：' + day.title + '</div>' +
        '<div class="path-desc">' + day.desc + '</div>' +
        '<div class="path-tags">' +
          '<span class="tag tag-primary">' + day.duration + '</span>' +
          day.tags.map(function(t) { return '<span class="tag tag-secondary">' + t + '</span>'; }).join('') +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

// ===== 开源项目 =====
function renderProjects() {
  var el = document.getElementById('project-list');
  var categories = ['大模型', '影像AI', '应用系统'];
  var catIcons = { '大模型': '🧠', '影像AI': '🔬', '应用系统': '🏥' };
  var catColors = { '大模型': 'rgba(255,107,107,0.1)', '影像AI': 'rgba(78,205,196,0.12)', '应用系统': 'rgba(255,230,109,0.15)' };
  var html = '';
  categories.forEach(function(cat) {
    var projects = OPEN_PROJECTS.filter(function(p) { return p.category === cat; });
    if (projects.length === 0) return;
    html += '<div style="margin:16px 0 8px;font-size:14px;font-weight:700;color:var(--text-secondary)">📁 ' + cat + '</div>';
    html += projects.map(function(p) {
      return '<div class="resource-card" onclick="openProject(\'' + p.url + '\')">' +
        '<div class="resource-icon" style="background:' + catColors[cat] + '">' + catIcons[cat] + '</div>' +
        '<div class="resource-info">' +
          '<div class="resource-name">' + p.name + ' <span class="tag tag-success" style="margin-left:4px">' + p.difficulty + '</span></div>' +
          '<div class="resource-meta">⭐ ' + p.stars + ' · ' + p.desc + '</div>' +
        '</div>' +
        '<div style="font-size:18px;color:var(--text-light)">›</div>' +
      '</div>';
    }).join('');
  });
  el.innerHTML = html;
}

function openProject(url) {
  window.open(url, '_blank');
}

// ===== 知识库 =====
function renderKnowledge(tag) {
  currentTag = tag || 'all';
  document.querySelectorAll('.tag-cloud .tag').forEach(function(t) { t.classList.remove('active'); });
  var sel = currentTag !== 'all' ? '.tag-cloud .tag[data-tag="' + currentTag + '"]' : '.tag-cloud .tag[data-tag="all"]';
  var activeTag = document.querySelector(sel);
  if (activeTag) activeTag.classList.add('active');

  var items = KNOWLEDGE;
  if (currentTag !== 'all') {
    items = KNOWLEDGE.filter(function(k) { return k.tags.indexOf(currentTag) >= 0; });
  }

  var typeIcons = { note: '📝', idea: '💡', research: '🔍', share: '🎤' };
  var el = document.getElementById('knowledge-list');
  el.innerHTML = items.map(function(k) {
    return '<div class="knowledge-card" onclick="openKnowledge(\'' + k.title.replace(/'/g, "\\'") + '\')">' +
      '<div class="kc-title">' + (typeIcons[k.type] || '📄') + ' ' + k.title + '</div>' +
      '<div class="kc-preview">' + k.preview + '</div>' +
      '<div class="kc-tags">' +
        k.tags.map(function(t) { return '<span class="tag tag-secondary">' + t + '</span>'; }).join('') +
      '</div>' +
      '<div class="kc-meta">' +
        '<span>📅 ' + k.date + '</span>' +
        '<span>点击查看 ›</span>' +
      '</div>' +
    '</div>';
  }).join('');
}

function openKnowledge(title) {
  var item = KNOWLEDGE.find(function(k) { return k.title === title; });
  if (!item) return;
  showModal();
  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-body').innerHTML =
    '<div style="margin-bottom:12px">' +
      item.tags.map(function(t) { return '<span class="tag tag-secondary" style="margin-right:4px">' + t + '</span>'; }).join('') +
      '<span class="text-xs text-light" style="margin-left:8px">📅 ' + item.date + '</span>' +
    '</div>' +
    '<div style="font-size:14px;line-height:1.8;color:var(--text-primary)">' + item.preview + '</div>' +
    '<div style="margin-top:16px;display:flex;gap:8px">' +
      '<button class="btn btn-primary btn-sm" onclick="showToast(\'已复制到剪贴板\')">📋 复制</button>' +
      '<button class="btn btn-outline btn-sm" onclick="showToast(\'已导出为Markdown\')">📥 导出</button>' +
      '<button class="btn btn-outline btn-sm" onclick="showToast(\'AI总结已生成\')">🤖 AI总结</button>' +
    '</div>';
}

// ===== 文献工坊 =====
function searchLiterature() {
  var keyword = document.getElementById('lit-search').value.trim() || '血透 AI';
  showToast('正在搜索「' + keyword + '」相关文献...');

  setTimeout(function() {
    var kw = keyword.toLowerCase();
    var filtered = LITERATURE.filter(function(l) {
      return l.title.toLowerCase().indexOf(kw) >= 0 ||
        l.tags.some(function(t) { return t.indexOf(keyword) >= 0; }) ||
        l.abstract.toLowerCase().indexOf(kw) >= 0;
    });

    var results = filtered.length > 0 ? filtered : LITERATURE;
    var el = document.getElementById('lit-results');
    el.innerHTML =
      '<div style="margin:16px;font-size:14px;color:var(--text-secondary)">🔍 找到 <strong style="color:var(--primary)">' + results.length + '</strong> 篇相关文献</div>' +
      results.map(function(l) {
        return '<div class="literature-card">' +
          '<div class="lit-title">' + l.title + '</div>' +
          '<div class="lit-authors">' + l.authors + ' · ' + l.journal + ' · ' + l.year + '</div>' +
          '<div class="lit-abstract">' + l.abstract + '</div>' +
          '<div class="kc-tags" style="margin-bottom:8px">' +
            l.tags.map(function(t) { return '<span class="tag tag-info">' + t + '</span>'; }).join('') +
          '</div>' +
          '<div class="lit-actions">' +
            '<button class="btn btn-primary btn-sm" onclick="generatePPT(\'' + l.title.replace(/'/g, "\\'") + '\')">📊 生成PPT</button>' +
            '<button class="btn btn-outline btn-sm" onclick="showToast(\'AI深度总结已生成\')">🤖 深度总结</button>' +
            '<button class="btn btn-outline btn-sm" onclick="showToast(\'已收藏到知识库\')">⭐ 收藏</button>' +
          '</div>' +
        '</div>';
      }).join('');
  }, 800);
}

function generatePPT(title) {
  showToast('正在生成PPT大纲...');
  setTimeout(function() {
    showModal();
    document.getElementById('modal-title').textContent = '📊 PPT大纲已生成';
    document.getElementById('modal-body').innerHTML =
      '<div style="font-size:14px;line-height:1.8">' +
        '<p style="font-weight:700;margin-bottom:8px">基于文献：' + title + '</p>' +
        '<hr style="border:none;border-top:1px solid var(--border);margin:12px 0">' +
        '<p style="font-weight:600;color:var(--primary)">📋 PPT结构（共8页）</p>' +
        '<ol style="margin:8px 0 8px 20px;color:var(--text-secondary)">' +
          '<li>封面：文献标题+汇报人</li>' +
          '<li>研究背景与目的</li>' +
          '<li>研究方法</li>' +
          '<li>核心发现（1）</li>' +
          '<li>核心发现（2）</li>' +
          '<li>临床意义与讨论</li>' +
          '<li>AI结合点分析</li>' +
          '<li>总结与展望</li>' +
        '</ol>' +
        '<hr style="border:none;border-top:1px solid var(--border);margin:12px 0">' +
        '<p style="font-size:13px;color:var(--text-light)">📎 引用文献将自动附在最后一页</p>' +
      '</div>' +
      '<div style="margin-top:16px">' +
        '<button class="btn btn-primary btn-sm w-full" onclick="closeModal();showToast(\'PPT已生成，可下载使用\')">✅ 确认生成PPT</button>' +
      '</div>';
  }, 1000);
}

// ===== 求职中心 =====
function renderJobs() {
  var funnel = { wishlist: 0, applied: 0, interview: 0, offer: 0, rejected: 0 };
  JOBS.forEach(function(j) { funnel[j.status]++; });
  var statusLabels = { wishlist: '意向', applied: '已投', interview: '面试', offer: 'Offer', rejected: '被拒' };

  document.getElementById('job-funnel').innerHTML = Object.keys(funnel).map(function(k) {
    return '<div class="funnel-stage">' +
      '<div class="funnel-num">' + funnel[k] + '</div>' +
      '<div class="funnel-label">' + statusLabels[k] + '</div>' +
      '<div class="funnel-bar" style="opacity:' + (funnel[k] > 0 ? 0.8 : 0.2) + '"></div>' +
    '</div>';
  }).join('');

  var matchColors = ['var(--danger)', 'var(--warning)', '#FFA726', 'var(--success)', 'var(--success)'];

  document.getElementById('job-list').innerHTML = JOBS.map(function(j) {
    var matchColor = matchColors[Math.floor(j.match / 20)] || 'var(--success)';
    return '<div class="job-card" onclick="openJob(\'' + j.company + '\')">' +
      '<div class="job-header">' +
        '<div style="flex:1">' +
          '<div class="job-title">' + j.title + '</div>' +
          '<div class="job-company">' + j.company + ' · ' + j.city + ' · ' + j.salary + '</div>' +
        '</div>' +
        '<div class="match-ring" style="background:' + matchColor + '">' + j.match + '%</div>' +
      '</div>' +
      '<div class="job-tags">' +
        j.tags.map(function(t) { return '<span class="tag tag-primary">' + t + '</span>'; }).join('') +
      '</div>' +
      '<div class="job-footer">' +
        '<span>📅 ' + j.date + '</span>' +
        '<span class="job-status status-' + j.status + '">' + statusLabels[j.status] + '</span>' +
      '</div>' +
    '</div>';
  }).join('');
}

function openJob(company) {
  var job = JOBS.find(function(j) { return j.company === company; });
  if (!job) return;
  showModal();
  document.getElementById('modal-title').textContent = job.title + ' - ' + job.company;
  document.getElementById('modal-body').innerHTML =
    '<div style="margin-bottom:12px;display:flex;gap:6px;flex-wrap:wrap">' +
      job.tags.map(function(t) { return '<span class="tag tag-primary">' + t + '</span>'; }).join('') +
      '<span class="tag tag-success">' + job.salary + '</span>' +
      '<span class="tag tag-info">' + job.city + '</span>' +
    '</div>' +
    '<div style="font-size:14px;line-height:1.8">' +
      '<p style="font-weight:600;margin-bottom:6px">📌 岗位描述：</p>' +
      '<p style="color:var(--text-secondary);margin-bottom:12px">' + job.jd + '</p>' +
      '<p style="font-weight:600;margin-bottom:6px">📊 匹配度分析：</p>' +
      '<div class="progress-bar" style="margin-bottom:6px"><div class="progress-fill" style="width:' + job.match + '%"></div></div>' +
      '<p style="color:var(--text-secondary);font-size:13px">当前匹配度 ' + job.match + '%</p>' +
      '<p style="font-weight:600;margin:12px 0 6px">💡 提升建议：</p>' +
      '<ul style="color:var(--text-secondary);margin-left:16px;font-size:13px">' +
        '<li>补充' + (job.tags.indexOf('Python') >= 0 ? 'Python项目' : 'AI应用') + '经验</li>' +
        '<li>突出医学背景与岗位的关联性</li>' +
        '<li>准备针对该岗位JD的Demo</li>' +
      '</ul>' +
      '<p style="font-weight:600;margin:12px 0 6px">📝 备注：</p>' +
      '<p style="color:var(--text-secondary);font-size:13px">' + job.note + '</p>' +
    '</div>' +
    '<div style="margin-top:16px;display:flex;gap:8px">' +
      '<button class="btn btn-primary btn-sm" onclick="showToast(\'已跳转到投递页面\')">📤 去投递</button>' +
      '<button class="btn btn-outline btn-sm" onclick="showToast(\'JD分析报告已生成\')">🤖 AI分析JD</button>' +
      '<button class="btn btn-outline btn-sm" onclick="showToast(\'简历已针对该岗位优化\')">📄 适配简历</button>' +
    '</div>';
}

// ===== AI助手 =====
function sendMessage(text) {
  var input = document.getElementById('chat-input');
  var msg = text || input.value.trim();
  if (!msg) return;

  addMessage('user', msg);
  input.value = '';

  setTimeout(function() {
    var reply = AI_RESPONSES[msg];
    if (!reply) {
      if (msg.indexOf('文献') >= 0 || msg.indexOf('论文') >= 0) {
        reply = '我来帮你查找相关文献！请在「文献工坊」页面输入关键词，我会自动检索、总结并生成PPT。\n\n你关注的方向是「血透」相关吗？我可以直接帮你搜索血透+AI的最新文献。';
      } else if (msg.indexOf('学习') >= 0 || msg.indexOf('计划') >= 0) {
        reply = '你目前在30天冲刺的第5天！\n\n本周主题：AI基础概念入门\n今日任务：学习RAG（检索增强生成）概念\n\n建议学习顺序：\n1. 先看RAG概念视频（1.5h）\n2. 阅读知识库中的RAG笔记\n3. 在AI助手里问我任何不理解的地方\n\n有什么具体问题随时问我！';
      } else if (msg.indexOf('血透') >= 0 || msg.indexOf('肾') >= 0) {
        reply = '血透是你最大的专业优势！建议你把这些临床经验转化为AI应用：\n\n1. 血透患者智能问答系统\n2. 透析方案AI推荐\n3. 并发症预警模型\n4. 患者依从性管理\n\n这些都可以作为你的作品集项目。要我帮你详细规划某个方向吗？';
      } else if (msg.indexOf('简历') >= 0 || msg.indexOf('求职') >= 0) {
        reply = '求职方面，你的核心优势是「医学背景+AI技能」的复合定位。\n\n建议：\n1. 简历突出临床经验转化为AI应用的能力\n2. 作品集展示血透AI助手Demo\n3. 针对目标JD定制化准备\n\n去「求职中心」看看目标岗位的匹配度分析吧！';
      } else {
        reply = '好问题！让我帮你分析一下：\n\n' + msg + '\n\n这个问题涉及到你在学习过程中需要掌握的关键点。建议你：\n1. 先在「学习中心」找到对应的学习资源\n2. 把关键点记录到「知识库」\n3. 有不懂的随时来问我\n\n你具体想了解哪个方面？我可以给你更详细的解答。';
      }
    }
    addMessage('ai', reply);
  }, 600);
}

function addMessage(type, text) {
  var messages = document.getElementById('chat-messages');
  var avatar = type === 'ai' ? '🤖' : '😊';
  var formattedText = text.replace(/\n/g, '<br>');
  messages.innerHTML +=
    '<div class="message ' + type + '">' +
      '<div class="message-avatar">' + avatar + '</div>' +
      '<div class="message-bubble">' + formattedText + '</div>' +
    '</div>';
  messages.scrollTop = messages.scrollHeight;
}

// ===== 模态弹窗 =====
function showModal() {
  document.getElementById('universal-modal').classList.add('show');
}

function closeModal() {
  document.getElementById('universal-modal').classList.remove('show');
}

// ===== Toast提示 =====
function showToast(msg) {
  var toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(function() { toast.classList.remove('show'); }, 2000);
}

// ===== 庆祝动画 =====
function celebrate() {
  var colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#6BCF7F', '#4FC3F7'];
  for (var i = 0; i < 15; i++) {
    var particle = document.createElement('div');
    particle.className = 'celebrate-particle';
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.left = (Math.random() * 100) + '%';
    particle.style.top = (Math.random() * 50 + 30) + '%';
    particle.style.animationDelay = (Math.random() * 0.3) + 's';
    document.body.appendChild(particle);
    setTimeout(function(p) { return function() { p.remove(); }; }(particle), 1000);
  }
}

// ===== 添加灵感 =====
function addInspiration() {
  showModal();
  document.getElementById('modal-title').textContent = '💡 记录临床AI灵感';
  document.getElementById('modal-body').innerHTML =
    '<div style="margin-bottom:12px">' +
      '<label style="font-size:13px;color:var(--text-secondary);margin-bottom:6px;display:block">灵感标题</label>' +
      '<input class="input-box" placeholder="例如：血透患者智能营养推荐">' +
    '</div>' +
    '<div style="margin-bottom:12px">' +
      '<label style="font-size:13px;color:var(--text-secondary);margin-bottom:6px;display:block">临床痛点</label>' +
      '<textarea class="input-box" rows="3" placeholder="描述你在临床工作中遇到的问题..."></textarea>' +
    '</div>' +
    '<div style="margin-bottom:16px">' +
      '<label style="font-size:13px;color:var(--text-secondary);margin-bottom:6px;display:block">AI解决方案</label>' +
      '<textarea class="input-box" rows="3" placeholder="AI可以怎么解决这个问题？"></textarea>' +
    '</div>' +
    '<button class="btn btn-primary btn-block" onclick="closeModal();showToast(\'灵感已保存到知识库！💡\');celebrate()">💾 保存灵感</button>';
}

// ===== 添加求职卡片 =====
function addJob() {
  showModal();
  document.getElementById('modal-title').textContent = '➕ 添加目标岗位';
  document.getElementById('modal-body').innerHTML =
    '<div style="margin-bottom:12px">' +
      '<label style="font-size:13px;color:var(--text-secondary);margin-bottom:6px;display:block">公司名称</label>' +
      '<input class="input-box" placeholder="例如：零假设科技">' +
    '</div>' +
    '<div style="margin-bottom:12px">' +
      '<label style="font-size:13px;color:var(--text-secondary);margin-bottom:6px;display:block">岗位名称</label>' +
      '<input class="input-box" placeholder="例如：AI产品经理">' +
    '</div>' +
    '<div style="margin-bottom:12px">' +
      '<label style="font-size:13px;color:var(--text-secondary);margin-bottom:6px;display:block">薪资范围</label>' +
      '<input class="input-box" placeholder="例如：20-35K">' +
    '</div>' +
    '<div style="margin-bottom:12px">' +
      '<label style="font-size:13px;color:var(--text-secondary);margin-bottom:6px;display:block">城市</label>' +
      '<input class="input-box" placeholder="例如：上海">' +
    '</div>' +
    '<div style="margin-bottom:16px">' +
      '<label style="font-size:13px;color:var(--text-secondary);margin-bottom:6px;display:block">岗位JD</label>' +
      '<textarea class="input-box" rows="4" placeholder="粘贴岗位描述..."></textarea>' +
    '</div>' +
    '<button class="btn btn-primary btn-block" onclick="closeModal();showToast(\'岗位已添加！AI正在分析匹配度...\')">💾 保存岗位</button>';
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', function() {
  renderDashboard();
  renderLearningCenter('week1');
  renderProjects();
  renderKnowledge('all');
  renderJobs();
  searchLiterature();

  addMessage('ai', '你好！我是你的AI学习助手 🤖\n\n我是「医跃 MedLeap」平台内置的AI，专门帮你：\n- 🔍 查找和总结医学文献\n- 📚 解答AI学习中的疑问\n- 💡 把临床痛点转化为AI应用思路\n- 📝 辅助简历和面试准备\n\n有什么问题尽管问我！');

  document.getElementById('universal-modal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });

  // 初始化快捷问题
  var quickEl = document.getElementById('quick-questions');
  if (quickEl) {
    quickEl.innerHTML = QUICK_QUESTIONS.map(function(q) {
      return '<span class="quick-q" onclick="sendMessage(\'' + q.replace(/'/g, "\\'") + '\')">' + q + '</span>';
    }).join('');
  }

  // 更新状态栏时间
  function updateTime() {
    var now = new Date();
    var h = String(now.getHours()).padStart(2, '0');
    var m = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('status-time').textContent = h + ':' + m;
  }
  updateTime();
  setInterval(updateTime, 60000);
});
