// EN / 中文 language switch.
// English is the page's own text. Every element that has a Chinese version carries
// data-i18n="key"; the Chinese HTML for that key lives in ZH below.
// To add or edit a translation: give the element a data-i18n key in index.html,
// then add the same key here. Keys without an entry simply stay in English.
(function () {
  const ZH = {
    // ---- navigation
    "nav.intro": "简介",
    "nav.formal": "正式项目",
    "nav.rm": "RM 机器人设计",
    "nav.explore": "其他探索",
    "nav.gallery": "回忆相册",
    "nav.hobbies": "兴趣爱好",
    "nav.focus": "近期在做",

    // ---- intro
    "a001": "家乡", // Hometown
    "a002": "中国 安徽 铜陵", // Tongling, Anhui, CHINA
    "in.role": "机器人系统：从机械与硬件设计、控制，到机器人学习",
    "in.bio": "我在卡尔斯鲁厄理工学院（KIT）读机电一体化与信息技术硕士，把自己定位为全栈的机器人系统工程师：设计机构、选型并接好硬件、写控制软件，最后在真实机器人上验证。我最扎实的基础是结构设计——画得出来的东西，我就做得出来。目前我在 KIT 工程信息管理研究所（IMI）的 MAIRO 实验室担任 HiWi（学生研究助理），同时负责开源机械臂项目 Remibot，并在这个基础上往机器人学习方向走。",
    "in.link.handbook": "Remibot 实验手册",
    "a125": "教育经历", // Education
    "a071": "机电一体化与信息技术 硕士（M.Sc.）",
    "a072": "卡尔斯鲁厄理工学院（KIT）",
    "a073": "机械电子工程 学士（B.Eng.）",
    "a074": "重庆大学",
    "a126": "联系方式", // Contact
    "ct.private": "私人邮箱",
    "ct.uni": "学校邮箱",

    // ---- Remibot
    "rb.kicker": "精选项目",
    "rb.link.site": "项目网站",
    "rb.link.site.sub": "实验手册",
    "rb.link.code.sub": "源代码",
    "rb.lead": "一台紧凑的厨房助手机械臂。我带着它从一学期的课程项目，一路做成了开源的机器人学习平台。",
    "rb.hero.cap": "在实机上回放拖动示教的轨迹，2026 年 12 月",
    "rb.type": "学生项目 · KIT MAIRO 实验室",
    "rb.time": "2026 夏季学期 – 至今",
    "rb.title": "从嵌入电磁灶的搅拌臂，到机器人学习平台",
    "rb.summary": "Remibot 起源于 E.G.O. 提出的企业课题：把一台机械臂装进电磁灶。机械臂的设计、硬件选型和控制软件由我完成。课程结束后，我把它留作自己的项目，正在把它做成一个文档完整的小平台，用来做带重力补偿的拖动示教和模仿学习。",
    "rb.role.k": "角色",
    "rb.role.v": "项目负责人——机械设计、硬件、软件",
    "rb.stack.k": "技术栈",
    "rb.sup": "指导：",
    "rb.team": "组员：",
    "rb.m.stir": "台架上的搅拌动作（2026 夏季学期）",
    "rb.m.drag": "带重力补偿的拖动示教",
    "rb.m.stow": "折叠外形 291 × 80 mm，可放进灶台 300 × 80 mm 的槽",
    "rb.m.print": "分体打印的连杆与嵌件",
    "rb.m.six": "六轴设计与新夹爪",
    "rb.m.grip": "舵机夹爪爆炸图",
    "rb.m.console": "上位机：状态控制、实时 3D 机械臂、力矩表与状态图",
    "rb.m.bench": "手柄键位：手动关节控制与自动搅拌",

    // ---- formal projects
    "a127": "正式项目", // Formal Projects
    "a075": "大学、实习、竞赛与合作中完成的工程项目，机械部分的职责边界清晰。",
    "a005": "绳驱外骨骼", // Cable-Driven Exosuit
    "a006": "带欠驱动夹爪的紧凑型系缆水下机器人",
    "a007": "NW 型行星减速关节模组（实习）",
    "a008": "变刚度四指夹爪",
    "a009": "合作者：",
    "a010": "合作公司：",
    "a011": "合作者：",
    "a076": "创业项目",
    "a077": "2026.01 – 2026.03",
    "a078": "为软体下肢外骨骼测试开发的上身绳驱驱动单元，驱动布局经过多轮迭代重新设计。",
    "a044": "<strong>项目内容：</strong>用于软体下肢外骨骼测试的上身绳驱驱动单元，经历了两代设计迭代。",
    "a045": "<strong>我的工作：</strong>设计了第一代卷筒方案和第二代链传动转绳方案，并加入了基于丝杠的行程与张紧补偿机构。",
    "a046": "<strong>解决的工程问题：</strong>解决了原卷筒方案的脱绳问题，并优化出绳角度，避免 Bowden 管在受拉时承受过大的弯曲应力。",
    "a047": "<strong>使用工具：</strong>Fusion 360",
    "a024": "上身驱动单元（v2）",
    "a025": "绳索摩擦测试（v1）",
    "a026": "行走测试（v1）",
    "a079": "国家级大学生创新训练项目",
    "a080": "2021.06 – 2022.12",
    "a081": "紧凑型系缆水下机器人平台，集成推进、密封接口、嵌入式电子和欠驱动夹爪，用于受控抓取测试。",
    "a048": "<strong>项目内容：</strong>一台紧凑型系缆水下机器人，具备推进、嵌入式电子、密封接口和欠驱动夹爪，用于受控抓取测试。",
    "a049": "<strong>我的工作：</strong>完成整机机械布局设计，包括机身结构、舱体与密封接口以及夹爪集成。",
    "a050": "<strong>解决的工程问题：</strong>在紧凑的水下平台中集成欠驱动夹爪，同时兼顾内部布置、密封和前端布局约束。",
    "a051": "<strong>使用工具：</strong>SolidWorks",
    "a027": "系统架构",
    "a028": "欠驱动夹爪设计",
    "a029": "密封与内部布置",
    "a030": "抓取测试 / 样机",
    "a082": "实习",
    "a083": "2024.02 – 2024.05",
    "a084": "面向辅助机器人的紧凑型 NW 行星减速关节模组实习项目，涵盖校核、可制造性改进、装配与测试。",
    "a052": "<strong>项目内容：</strong>为动力外骨骼开发的紧凑型 NW 行星减速关节模组。",
    "a053": "<strong>我的工作：</strong>参与减速器校核、CNC 零件公差设计、工程图、可制造性优化、样机装配与测试。",
    "a054": "<strong>解决的工程问题：</strong>围绕齿轮校核、结构精度和可制造性约束，推动设计落地到样机交付。",
    "a055": "<strong>使用工具：</strong>Fusion 360、KISSsoft、Ansys Workbench",
    "a031": "齿轮样件与零件",
    "a032": "样机装配",
    "a033": "检测与失效分析",
    "a085": "大学项目 / 抓取操作",
    "a086": "用于协作机械臂的四指平行夹爪末端执行器，作为研究基于形封闭的最优抓取策略的实验平台。",
    "a056": "<strong>项目内容：</strong>可在全刚性模式和自适应柔顺模式之间切换的四指夹爪。",
    "a057": "<strong>我的工作：</strong>设计双层同步带平移驱动、指根结构和接口机构，并整理测试文档。",
    "a058": "<strong>解决的工程问题：</strong>通过可制造的机构设计同时支持刚性与自适应两种抓取模式，提高了抓取的可控性。",
    "a034": "两指构型设计",
    "a035": "装配 / 样机",
    "a036": "底部结构细节",

    // ---- RoboMaster
    "a128": "RM 机器人设计", // RM Robot Design
    "rm.about": "关于 RoboMaster",
    "a087": "RoboMaster 比赛机器人的整车与子系统机械设计。",
    "a012": "串联轮腿步兵",
    "a013": "舵轮步兵",
    "a014": "英雄机器人",
    "a088": "团队项目 / 机器人竞赛",
    "a112": "串联轮腿步兵：自主翻身",
    "a089": "通过性强、具备动态跳跃能力并能自主翻身的串联轮腿步兵，用于 RoboMaster 比赛。",
    "a090": "致谢：",
    "a094": "致谢：",
    "a015": "相关设计参考与外部开源启发",
    "a059": "<strong>项目内容：</strong>一台通过性强、具备动态跳跃能力的串联轮腿步兵。与常见的五连杆构型不同，串联腿在加减速时能保持底盘水平，并能在摔倒后自主翻身，避免比赛中因翻车而失去战斗单位。",
    "a060": "<strong>我的工作：</strong>参考上海交通大学 RoboMaster 战队的设计逆向出单腿结构；主导单侧腿结构设计、动力学仿真与气弹簧选型、传动轴系设计，以及 CNC 髋关节框架的 DFM 优化。",
    "a061": "<strong>关键特点 / 解决的工程问题：</strong>解决了传统五连杆轮腿步兵的两大局限：爬坡时接近角受限，以及翻倒后无法自行恢复。",
    "a062": "<strong>使用工具：</strong>Fusion 360、Adams View",
    "a037": "单腿结构设计",
    "a038": "传动轴系",
    "a039": "整车构型",
    "a091": "RoboMaster 子系统",
    "a113": "舵轮步兵：轻量化的现代设计",
    "a092": "一台探索碳管车架、Fusion 360 衍生式设计和 SLM 金属增材制造的舵轮步兵——云台支架减重约 30%，并采用适配舵轮转向运动学的长行程瓦特连杆悬挂。",
    "a016": "最初的设计启发",
    "a063": "<strong>项目内容：</strong>一台舵轮步兵，尝试了碳管车架、Fusion 360 衍生式设计和金属 SLM 增材制造等轻量化手段，云台支架相比传统碳板拼装减重约 30%。底盘采用舵轮下置的瓦特连杆悬挂，行程长，车轮运动接近竖直，与舵轮转向运动学兼容。",
    "a064": "<strong>我的工作：</strong>完成整车底盘结构设计，完成衍生式设计流程和悬挂动力学仿真，迭代连杆轴系与轴承选型。",
    "a065": "<strong>关键特点 / 解决的工程问题：</strong>在显著减重的同时，让机器人能平稳完成高速飞坡，比赛中快速压上前线。",
    "a066": "<strong>使用工具：</strong>Fusion 360、ANSYS Mechanical",
    "a040": "SLM 云台支架研究",
    "a114": "英雄机器人：自适应悬挂与精准发射",
    "a093": "一台英雄机器人：三摩擦轮发射机构带弹性预定位，云台俯仰用丝杠自锁抵抗后坐力，底盘为自适应麦轮悬挂——20 m 外对 10×20 cm 目标命中率超过 30%。",
    "a017": "丝杠俯仰方案",
    "a067": "<strong>项目内容：</strong>这台英雄机器人采用三摩擦轮发射机构，三个弹性拨片在发射前自适应地对每颗弹丸定心、预定位。云台俯仰轴采用丝杠机构，利用机械自锁消除后坐力引起的俯仰扰动，实现 20 m 以上的稳定发射，对 10×20 cm 目标命中率超过 30%。底盘带自适应悬挂，避免麦轮在坡面上随机打滑。",
    "a068": "<strong>我的工作：</strong>设计弹丸预定位机构并通过大量实测优化参数；设计云台丝杠俯仰驱动机构，以及保护丝杠俯仰组件在下台阶冲击时不受损的柔性缓冲安装。",
    "a069": "<strong>关键特点 / 解决的工程问题：</strong>结构轻量，能容忍弹丸尺寸偏差，发射一致性与精度高。",
    "a070": "<strong>使用工具：</strong>Fusion 360",
    "a041": "三摩擦轮发射机构",
    "a042": "预定位拨片",
    "a043": "SLM 丝杠俯仰电机支架",

    // ---- other explorations
    "a129": "其他探索", // Other Explorations
    "a095": "小型制作、课程项目和一些工程上的尝试。",
    "ex.knee.cat": "网页工具",
    "ex.knee.sum": "一个平面膝关节传动的交互式工作台，可选平行连杆组或链传动。调整几何、相位布置和负载后，查看整个运动周期内的连杆力、输入力矩和支座反力。Python 求解器通过 Pyodide 直接在浏览器中运行。",
    "ex.knee.link": "打开工具 ↗",
    "a096": "课程项目",
    "a115": "基于机器视觉的齿轮参数识别",
    "a097": "一个把 YOLO-Seg 齿轮分割与传统机器视觉结合的课程项目。分割出齿轮后，用传统的边缘提取和预处理方法识别并计算齿廓相关的齿轮参数。",
    "a098": "DIY 制作",
    "a116": "网球发球机",
    "a099": "一台 DIY 网球发球机，探索实用的送球与发射机构。通过这个项目我还学会了无刷电机驱动的嵌入式控制，以及基于 SBUS 协议的遥控通信。",
    "a117": "Voron 3D 打印机组装",
    "a100": "动手组装并理解 Voron 打印机的项目。主要收获包括 CoreXY 同步带布局、靠球铰实现的四 Z 调平，以及凸轮式皮带张紧，让我更理解围绕 3D 打印件来做机械设计。",
    "a101": "概念设计",
    "a118": "机器鱼概念设计",
    "a102": "基于绳驱连续体尾部的机器鱼，主要由 FDM 打印件构成。重点在于紧凑的机身布局、尾部驱动集成，以及学习水下平台的基本密封设计。",
    "a119": "蝎子机器人",
    "a103": "机械创新设计课程项目：一种可重构的仿生机器人，能蜷成滚动的圆环，展开后用钳子进行操作。我设计了基于蜗轮蜗杆自锁的变形机构。",

    // ---- memory gallery
    "a130": "回忆相册", // Memory Gallery
    "a104": "一些对我来说重要的瞬间：团队时光、工作间、比赛记录和个人照片。",
    "a120": "RoboMaster 回忆",
    "a121": "RM 机器人",
    "a122": "队友 / 合影",
    "a123": "实验室 / 家里的工作间",
    "a124": "猫：娜娜（R.I.P &#128367;）",
    "a018": "观鸟",

    // ---- hobbies
    "a131": "兴趣爱好", // Hobbies
    "a105": "轻松一点的部分，展示工程之外更完整的我。",
    "a019": "摄影",
    "a020": "网球",
    "a021": "足球",
    "a022": "旅行与徒步",
    "a023": "守望先锋",
    "a106": "长期的观鸟爱好，习惯在野外拍鸟。我尤其喜欢猛禽，也在慢慢整理自己的鸟种记录、野外照片和观鸟地点。",
    "a107": "以<b>野生动物摄影</b>为主，尤其是记录鸟类和它们的栖息地。我也喜欢拍城市和建筑，还在学着拍得更好。人像嘛，大概不是我的强项。",
    "a108": "从少年时代开始的运动爱好，一部分是因为费德勒。我喜欢网球的独立和优雅，也喜欢它在有氧耐力和爆发力之间的平衡。",
    "a109": "多年的巴萨球迷，在德国也乐意支持 KSC。髋关节置换手术后不能再踢球了，但依然很爱看比赛。",
    "a110": "喜欢旅行和徒步，尤其是能和自然观察、摄影、户外时光结合在一起的时候。",
    "a111": "我喜欢这个游戏里的团队配合、快速决策和协同节奏。主玩坦克，尤其是破坏球；偶尔也玩辅助，基本只玩安娜。",

    // ---- currently exploring
    "cf.title": "近期在做",
    "cf.updated": "更新于 2026 年 12 月 6 日",
    "cf.t1": "机器人学习",
    "cf.h1": "仿真中的模仿学习",
    "cf.p1": "为 Remibot 搭 MuJoCo 流程——脚本生成示范、LeRobot 格式转换器，以及 BC、ACT 和 Diffusion Policy 基线——之后把数据源从仿真换成实机时，代码不用改。",
    "cf.t2": "人机协作",
    "cf.h2": "一个整理桌面的演示",
    "cf.p2": "设计一个任务：人在做装配时，机械臂准备零件、收拾桌面、把东西归位，上层用基于 LLM 的任务规划。",
    "cf.t3": "强化学习",
    "cf.h3": "第二条学习路线",
    "cf.p3": "这个冬季学期在 KIT 上强化学习课，同时思考在小型机械臂上 RL 和模仿学习各自适合做什么。",
    "cf.t4": "教学",
    "cf.h4": "能教人的手册",
    "cf.p4": "把 Remibot 手册写成一门动手的机器人入门课：先把原理讲清楚，再落到项目自己的代码，中英双语。"
  };

  const TITLE = { en: document.title, zh: "汪沛宇 | 机器人作品集" };
  const originals = new Map();
  const STORAGE_KEY = "site-lang";

  function apply(lang) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!(key in ZH)) return;
      if (!originals.has(el)) originals.set(el, el.innerHTML);
      el.innerHTML = lang === "zh" ? ZH[key] : originals.get(el);
    });
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.removeAttribute("data-lang-pending");
    document.title = TITLE[lang];
    document.querySelectorAll(".lang-option").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    // Let carousels and card layouts re-measure after the text changes length.
    window.dispatchEvent(new Event("resize"));
  }

  function initialLang() {
    let lang = null;
    try { lang = new URLSearchParams(location.search).get("lang"); } catch (e) {}
    if (lang === "zh" || lang === "en") return lang;
    try { lang = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    return lang === "zh" ? "zh" : "en";
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-option").forEach((btn) => {
      btn.addEventListener("click", () => apply(btn.dataset.lang));
    });
    const lang = initialLang();
    if (lang === "zh") apply("zh");
    else document.documentElement.removeAttribute("data-lang-pending");
  });
})();
