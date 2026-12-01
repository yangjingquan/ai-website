export const studioProfile = {
  brandName: '纳启字节工作室',
  legalName: '纳启字节信息技术工作室',
  founder: '杨井泉',
  founderRole: '主理人 · 高级全栈工程师',
  experienceYears: '11 年',
  city: '沈阳 · 支持全国远程协作',
  phone: '18201117988',
  email: 'yangjq_1991@163.com',
  icp: '辽ICP备2026015396号',
  wechatHint: '扫码加微信，备注“项目咨询”即可',
  facts: [
    { value: '11 年', label: '一线全栈与企业级系统研发经验' },
    { value: '4 套', label: '完整可核验行业系统（含在线体验）' },
    { value: '一线直连', label: '需求梳理、开发到部署由主程亲自跟进' }
  ],
  careerTimeline: [
    {
      period: '2025 — 至今',
      title: '复杂资金业务与独立产品全栈交付',
      detail: '主导万级用户 CRM 二次开发、多级代理佣金结算与日均十万级出入金风控系统；同时独立研发并上线通用 ERP、多商户商城小程序与企业 AI 知识库，创办纳启字节工作室直接服务中小企业。'
    },
    {
      period: '2020 — 2025',
      title: '金融级高并发与商城中台实战',
      detail: '带领 4 人研发团队负责建设银行系列营销活动平台及多套商城/积分系统，对接 20+ 银行客户；具备峰值 3,000 并发/秒、5,000 万+ 单表分库分表及跨服务资金事务零差错经验。'
    },
    {
      period: '2015 — 2020',
      title: 'PHP 业务系统与存量项目迭代起步',
      detail: '软件工程本科毕业，先后任职于中软国际（外派腾讯）等团队，5 年深耕 PHP 后台与小程序开发，累计交付 30+ 迭代版本、200+ 业务需求，熟悉老系统接手、排查与平滑升级。'
    }
  ],
  techStack: [
    {
      group: '后端与交易安全',
      items: 'Java (Spring Boot 3 / Spring Cloud / MyBatis-Plus)、Python (FastAPI / Django DRF)、PHP；擅长数据库事务、行锁、幂等控制、Outbox 异步补偿与支付对账。'
    },
    {
      group: '前端与移动端',
      items: 'Vue 3 + TypeScript + Element Plus、React + TypeScript + Ant Design、原生微信小程序、ECharts 数据可视化。'
    },
    {
      group: 'AI 与企业数据',
      items: '企业级 RAG 知识库、LangChain、Chroma 向量检索、BM25 混合检索与重排、OCR 文档解析、自然语言表格分析。'
    },
    {
      group: '数据存储与工程交付',
      items: 'MySQL 8 / PostgreSQL 分库分表与慢查询优化、Redis 缓存与限流、Docker Compose、Nginx、Flyway 迁移、JUnit / pytest / Vitest 自动化测试。'
    }
  ],
  principles: [
    {
      index: '01',
      title: '先跑通首期闭环，再按反馈迭代',
      body: '不劝客户一口气做大而全的系统。先把最卡业务的一条主链路（下单、发货、对账或检索）做稳用起来，再根据一线员工的真实反馈加模块。'
    },
    {
      index: '02',
      title: '像做金融系统一样对待账务与库存',
      body: '11 年里踩过不少资金和库存对不上的坑。无论项目大小，都用状态机、幂等校验、操作日志和版本化数据库迁移兜底，避免上线后天天手动改表。'
    },
    {
      index: '03',
      title: '代码清晰、文档完整、随时可交接',
      body: '采用主流成熟框架（Spring Boot / FastAPI / Vue 3 / 原生小程序），不搞黑盒私有框架。交付时按约定提供源码、部署脚本和运维说明，后续客户自建团队也能顺利接手。'
    }
  ]
}
