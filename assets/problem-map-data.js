window.PHILOSOPHY_PROBLEM_MAP = {
  lenses: [
    {
      title: "先问问题",
      body: "不要先记哲学家。先问：这个问题到底在区分什么、反对什么、保护什么。"
    },
    {
      title: "再看谱系",
      body: "同一个大问题下，不同传统给出的答案往往互相冲突。冲突点比结论更重要。"
    },
    {
      title: "最后做检验",
      body: "用反例、归谬、类比和思想实验检查一个观点能走多远，边界在哪里。"
    }
  ],
  problems: [
    {
      id: "reality-being",
      category: "metaphysics",
      categoryLabel: "存在与真实",
      title: "世界究竟是什么",
      short: "真实是物质、理念、关系、过程，还是被存在方式和语言框定的显现？",
      question: "当我们说一个东西“真实存在”时，到底指它有物质实体、稳定形式、因果作用、概念位置，还是生活世界中的可用性？",
      whyMatters: "这是所有判断的地基。你若不知道自己把什么当成真实，就会在投资、组织、技术和人生判断中把影子当对象，把模型当世界。",
      coreTension: "稳定实体 vs. 生成变化；独立本质 vs. 关系条件；对象真实 vs. 显现方式。",
      keyConcepts: ["本原", "理念", "实体", "四因", "空", "存在", "世界"],
      lineages: [
        {
          position: "自然本原路线",
          figures: ["前苏格拉底自然哲学"],
          claim: "世界有可追问的自然原则，哲学从神话解释转向理性解释。"
        },
        {
          position: "形式与实体路线",
          figures: ["柏拉图", "亚里士多德"],
          claim: "柏拉图强调稳定理念，亚里士多德把形式放回具体事物和目的结构中。"
        },
        {
          position: "关系与无自性路线",
          figures: ["佛陀", "龙树"],
          claim: "事物依条件成立，执着于固定自性会制造认识和生命困境。"
        },
        {
          position: "存在追问路线",
          figures: ["海德格尔"],
          claim: "现代人太会操作存在者，却遗忘了存在如何向人显现。"
        }
      ],
      counterPressure: "如果一切都只是关系、显现或语言，我们如何解释科学对象、工程约束和身体疼痛的硬度？",
      test: "思想实验：拆解一辆车，零件、功能、命名和使用场景都被移除后，“车本身”在哪里？",
      realUse: "用于识别模型风险：估值模型、组织流程、AI 输出都不是世界本身，它们只是抓住现实某些结构的工具。",
      readingPath: ["前苏格拉底自然哲学", "柏拉图", "亚里士多德", "龙树", "海德格尔"],
      entryIds: ["presocratics", "plato", "aristotle", "buddha", "nagarjuna", "heidegger"]
    },
    {
      id: "knowledge-skepticism",
      category: "epistemology",
      categoryLabel: "知识与怀疑",
      title: "我如何知道自己知道",
      short: "知识来自追问、理性、经验、先验结构、现象描述，还是语言实践？",
      question: "一个判断从“我觉得”变成“我知道”，需要满足什么条件？确定性、经验证据、逻辑一致、可公共检验，哪个更基础？",
      whyMatters: "复杂工作中最危险的不是不知道，而是不知道自己不知道。认识论训练能帮你压缩信息、识别伪确定性、判断证据强弱。",
      coreTension: "确定性 vs. 可修正性；理性基础 vs. 经验习惯；私人确信 vs. 公共语言规则。",
      keyConcepts: ["无知", "方法怀疑", "经验", "因果", "先验", "意向性", "语言游戏"],
      lineages: [
        {
          position: "追问定义路线",
          figures: ["苏格拉底"],
          claim: "先暴露伪知识，再寻找经得起反例和一致性检验的定义。"
        },
        {
          position: "理性基础路线",
          figures: ["笛卡尔"],
          claim: "通过方法怀疑寻找不可怀疑的起点，再重建知识。"
        },
        {
          position: "经验与怀疑路线",
          figures: ["洛克", "休谟"],
          claim: "洛克把知识拉回经验，休谟进一步揭示因果和归纳的脆弱性。"
        },
        {
          position: "先验条件路线",
          figures: ["康德"],
          claim: "经验不是被动接收，而是由主体的先天形式和范畴组织起来。"
        },
        {
          position: "语言实践路线",
          figures: ["维特根斯坦"],
          claim: "许多知识问题要回到语言如何在生活形式中被使用。"
        }
      ],
      counterPressure: "怀疑若无限推进，会不会让行动瘫痪？现实决策经常只能在不完全证据下行动。",
      test: "归谬：如果所有未经检验的意见都算知识，彼此矛盾的意见也会同时成为知识。",
      realUse: "用于写判断报告：区分事实、推断、假设、价值判断和行动建议，避免把弱证据包装成强结论。",
      readingPath: ["苏格拉底", "笛卡尔", "洛克", "休谟", "康德", "维特根斯坦"],
      entryIds: ["socrates", "descartes", "locke", "hume", "kant", "husserl", "wittgenstein"]
    },
    {
      id: "self-mind",
      category: "mind",
      categoryLabel: "自我与心灵",
      title: "我是谁",
      short: "自我是灵魂、主体、知觉束、关系过程，还是在行动和语言中形成的身份？",
      question: "当你说“我”时，这个我是不变实体、身心连续过程、道德主体、社会角色，还是一种被记忆和叙事维持的结构？",
      whyMatters: "自我观决定你如何理解欲望、责任、成长、焦虑和死亡。很多人生问题本质上是错误的自我模型导致的。",
      coreTension: "不变自我 vs. 条件过程；内在主体 vs. 社会形成；灵魂独立 vs. 身体嵌入。",
      keyConcepts: ["自我", "灵魂", "无我", "主体", "知觉束", "此在", "主体化"],
      lineages: [
        {
          position: "解脱传统路线",
          figures: ["奥义书与沙门传统", "佛陀"],
          claim: "印度传统把自我问题和痛苦、解脱联系起来；佛教则以无我挑战实体自我。"
        },
        {
          position: "灵魂与主体路线",
          figures: ["柏拉图", "奥古斯丁", "笛卡尔"],
          claim: "自我被理解为灵魂、内在意志或思维主体。"
        },
        {
          position: "经验解构路线",
          figures: ["休谟"],
          claim: "内省中找不到固定自我，只看到连续变化的知觉束。"
        },
        {
          position: "在世存在路线",
          figures: ["海德格尔", "福柯"],
          claim: "自我不是孤立点，而是在世界、制度、话语和实践中形成。"
        }
      ],
      counterPressure: "如果没有某种连续自我，责任、承诺、成长和法律身份如何成立？",
      test: "思想实验：如果一个人的记忆、性格和身体逐步替换到另一个载体，他还是原来那个人吗？",
      realUse: "用于处理职业与人生选择：把“我想要什么”拆成欲望、身份、角色责任、长期人格和外部制度塑造。",
      readingPath: ["奥义书与沙门传统", "佛陀", "奥古斯丁", "笛卡尔", "休谟", "海德格尔", "福柯"],
      entryIds: ["upanishads", "buddha", "augustine", "descartes", "hume", "heidegger", "foucault"]
    },
    {
      id: "good-life",
      category: "ethics",
      categoryLabel: "好生活与道德",
      title: "人应该怎样活",
      short: "好生活来自德性、仁礼、解脱、义务、幸福最大化、内在自由，还是价值创造？",
      question: "当欲望、责任、幸福、德性和社会评价冲突时，哪一个应当优先？一个人怎样活才不算虚度？",
      whyMatters: "这是哲学最能落地的部分。它决定你如何排序金钱、权力、声誉、自由、家庭、事业、修养和责任。",
      coreTension: "德性 vs. 后果；义务 vs. 幸福；内在自由 vs. 外部成就；继承价值 vs. 创造价值。",
      keyConcepts: ["仁", "德性", "幸福", "苦", "义务", "功利", "重新估值"],
      lineages: [
        {
          position: "德性养成路线",
          figures: ["孔子", "亚里士多德", "王阳明"],
          claim: "好生活不是一次选择，而是人格、习惯和行动长期训练的结果。"
        },
        {
          position: "解脱与内在自由路线",
          figures: ["佛陀", "斯多亚学派"],
          claim: "痛苦和不自由常来自错误执着、判断和欲望结构。"
        },
        {
          position: "义务与尊严路线",
          figures: ["康德"],
          claim: "不能只看结果，人必须被当作目的而非工具。"
        },
        {
          position: "幸福与自由路线",
          figures: ["密尔"],
          claim: "制度和行为要促进幸福，同时保护个体实验和不伤害他人的自由。"
        },
        {
          position: "价值创造路线",
          figures: ["尼采"],
          claim: "传统价值崩塌后，人必须审计价值来源并重新估值。"
        }
      ],
      counterPressure: "不同伦理标准会给出相反建议：为了更大幸福是否可以牺牲少数？为了义务是否可以造成坏后果？",
      test: "思想实验：如果说一次谎能避免巨大损失，康德、密尔、孔子、尼采会如何分别判断？",
      realUse: "用于重大选择排序：先明确你采用的是德性标准、后果标准、义务标准，还是长期人格标准。",
      readingPath: ["孔子", "亚里士多德", "佛陀", "斯多亚学派", "康德", "密尔", "尼采", "王阳明"],
      entryIds: ["confucius", "aristotle", "buddha", "stoicism", "kant", "mill", "nietzsche", "wang-yangming"]
    },
    {
      id: "political-order",
      category: "politics",
      categoryLabel: "政治与制度",
      title: "好的社会秩序从何而来",
      short: "秩序来自德治、礼法、公共利益、哲人统治、同意、阶级解放、公共行动，还是公平程序？",
      question: "谁有权统治？国家为何正当？自由、平等、秩序、财产、效率和弱者保护如何排序？",
      whyMatters: "所有组织治理、制度设计和公共决策最终都在回答政治哲学问题，只是很多时候没有明说。",
      coreTension: "德性治理 vs. 制度约束；公共利益 vs. 个体权利；秩序稳定 vs. 解放变革；公平程序 vs. 实质结果。",
      keyConcepts: ["礼", "兼爱", "正义", "同意", "自然权利", "阶级", "无知之幕", "权力"],
      lineages: [
        {
          position: "德治与礼法路线",
          figures: ["孔子", "荀子"],
          claim: "秩序依赖人格、礼、教育和制度训练。"
        },
        {
          position: "公共利益路线",
          figures: ["墨子", "密尔"],
          claim: "评价政治要看是否减少伤害、增加公共福祉。"
        },
        {
          position: "正义城邦路线",
          figures: ["柏拉图", "亚里士多德"],
          claim: "政治不是单纯权力分配，而是与灵魂秩序和好生活相连。"
        },
        {
          position: "权利与同意路线",
          figures: ["洛克", "罗尔斯"],
          claim: "合法制度必须尊重自由平等者，并经得起公平条件下的公共证明。"
        },
        {
          position: "结构批判路线",
          figures: ["马克思", "阿伦特", "福柯"],
          claim: "制度不仅分配资源，也生产阶级、公共空间、知识和主体。"
        }
      ],
      counterPressure: "德治可能滑向人治，权利可能忽视共同体，公共利益可能牺牲个体，结构批判可能缺少建设方案。",
      test: "思想实验：在无知之幕下设计一个单位晋升制度，你会允许哪些不平等，为什么？",
      realUse: "用于组织治理和政策判断：把每个制度拆成目标、权力来源、激励、约束、受益者和代价承担者。",
      readingPath: ["孔子", "墨子", "荀子", "柏拉图", "洛克", "马克思", "阿伦特", "罗尔斯", "福柯"],
      entryIds: ["confucius", "mozi", "xunzi", "plato", "aristotle", "locke", "marx", "arendt", "rawls", "foucault"]
    },
    {
      id: "language-concepts",
      category: "language",
      categoryLabel: "语言与概念",
      title: "语言是在表达思想，还是在塑造思想",
      short: "概念能澄清世界，也能制造幻觉；语言既是工具，也是边界。",
      question: "我们是在用语言描述已经存在的世界，还是语言和概念本身就参与塑造了我们能看见、能争论、能行动的世界？",
      whyMatters: "概念是判断力的刀。概念错，后面所有分析都会偏。很多争论不是事实冲突，而是概念边界不同。",
      coreTension: "正名澄清 vs. 齐物松动；逻辑精确 vs. 生活用法；概念工具 vs. 实体幻觉。",
      keyConcepts: ["正名", "齐物", "共相", "唯名论", "语言游戏", "话语"],
      lineages: [
        {
          position: "正名路线",
          figures: ["孔子", "荀子"],
          claim: "名实混乱会导致治理和推理混乱，概念必须校正。"
        },
        {
          position: "语言怀疑路线",
          figures: ["庄子", "龙树"],
          claim: "固定概念容易把相对视角伪装成真实本身。"
        },
        {
          position: "简约与唯名路线",
          figures: ["奥卡姆"],
          claim: "不要把每个普遍概念都当成独立实体。"
        },
        {
          position: "语言游戏路线",
          figures: ["维特根斯坦"],
          claim: "意义来自语言在生活形式中的使用。"
        },
        {
          position: "话语权力路线",
          figures: ["福柯"],
          claim: "分类和话语不仅描述人，也会治理人、塑造人。"
        }
      ],
      counterPressure: "若语言过度塑造真实，我们如何解释跨语言的科学成功和共同经验？",
      test: "类比：棋子的意义不在木头材料，而在规则中的用法；概念也要看它在实践中如何运作。",
      realUse: "用于会议和写作：先定义关键词，再判断分歧是在事实、价值、概念还是利益上。",
      readingPath: ["孔子", "庄子", "荀子", "奥卡姆", "维特根斯坦", "福柯"],
      entryIds: ["confucius", "zhuangzi", "xunzi", "ockham", "wittgenstein", "foucault"]
    },
    {
      id: "history-power",
      category: "modernity",
      categoryLabel: "历史、权力与现代性",
      title: "制度和历史如何塑造人",
      short: "人不是只由观念决定，也被生产关系、承认结构、技术系统、规训制度和公共空间塑造。",
      question: "观念是独立推动历史，还是被经济结构、制度权力、技术媒介和公共空间共同生产？",
      whyMatters: "这让你从“个人努力/个人错误”的单点解释，升级到结构解释。很多复杂问题必须看激励、制度、权力和历史路径。",
      coreTension: "个体能动性 vs. 结构约束；理性进步 vs. 权力生产；技术效率 vs. 人的自由。",
      keyConcepts: ["承认", "异化", "意识形态", "虚无主义", "技术座架", "公共领域", "规训"],
      lineages: [
        {
          position: "历史理性路线",
          figures: ["黑格尔"],
          claim: "自由不是抽象口号，而在承认、冲突和制度中展开。"
        },
        {
          position: "政治经济批判路线",
          figures: ["马克思"],
          claim: "生产关系和资本逻辑会塑造意识、劳动和社会结构。"
        },
        {
          position: "价值谱系路线",
          figures: ["尼采"],
          claim: "价值也有生成史，要追问它服务什么生命力量。"
        },
        {
          position: "技术与存在路线",
          figures: ["海德格尔"],
          claim: "现代技术不只是工具，也改变世界向我们显现的方式。"
        },
        {
          position: "权力与主体路线",
          figures: ["阿伦特", "福柯"],
          claim: "现代制度通过公共空间、官僚流程、观察和分类塑造行动与主体。"
        }
      ],
      counterPressure: "结构解释容易把人说成制度产物，从而低估个人责任、创造性和道德选择。",
      test: "归谬：若观念完全独立于利益和制度，那么薪酬、KPI、教育和媒体就不应改变人的行为。",
      realUse: "用于组织诊断：不要只问某个人为什么不努力，要问制度如何奖励、惩罚、记录和塑造行为。",
      readingPath: ["黑格尔", "马克思", "尼采", "海德格尔", "阿伦特", "福柯"],
      entryIds: ["hegel", "marx", "nietzsche", "heidegger", "arendt", "foucault"]
    },
    {
      id: "technology-future",
      category: "future",
      categoryLabel: "技术、责任与未来",
      title: "技术越强，人越自由还是越被系统化",
      short: "AI、生命技术、气候风险和数字平台把责任、智能、自由和正义推到新边界。",
      question: "当决策由模型、平台、组织和技术系统共同完成时，责任归谁？人的自由、尊严和判断力如何保留？",
      whyMatters: "这是你当下最需要的应用哲学。AI 不是单纯工具，它会进入金融、组织、治理和个人认知，重写责任链条。",
      coreTension: "效率 vs. 可解释；能力扩展 vs. 主体弱化；创新速度 vs. 风险治理；当代利益 vs. 未来世代。",
      keyConcepts: ["智能", "责任", "算法治理", "环境正义", "主体性", "风险"],
      lineages: [
        {
          position: "技术显现路线",
          figures: ["海德格尔"],
          claim: "技术会把世界揭示为可计算、可调度、可优化的储备。"
        },
        {
          position: "权力治理路线",
          figures: ["福柯"],
          claim: "数据、分类和指标会成为新的规训技术。"
        },
        {
          position: "公共责任路线",
          figures: ["阿伦特", "罗尔斯"],
          claim: "技术系统必须经得起公共判断和公平原则的审查。"
        },
        {
          position: "当代 AI 伦理路线",
          figures: ["AI、生命技术、气候与数字社会"],
          claim: "能力、责任、透明、偏见、纠错和风险分配必须一起设计。"
        }
      ],
      counterPressure: "技术批判若只强调风险，可能忽视创新带来的真实福利和解决问题能力。",
      test: "思想实验：一个 AI 拒绝贷款，客户、银行、监管者和开发者都无法解释原因，责任链条在哪里断裂？",
      realUse: "用于 AI 使用原则：任何高影响决策都要保留数据来源、模型边界、人工复核、责任归属和纠错机制。",
      readingPath: ["海德格尔", "福柯", "阿伦特", "罗尔斯", "AI、生命技术、气候与数字社会"],
      entryIds: ["heidegger", "foucault", "arendt", "rawls", "ai-ethics"]
    }
  ]
};
