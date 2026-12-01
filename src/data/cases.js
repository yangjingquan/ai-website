export const caseCatalog = [
  {
    slug: 'ai-enterprise-knowledge-base',
    featured: true,
    name: '企业 AI 知识库系统',
    shortName: '企业 AI 知识库',
    category: 'AI 应用 · 企业知识检索',
    status: '已上线 · 可在线体验',
    duration: '独立全栈自研',
    demoUrl: 'https://kb.nexbyte.top/',
    demoLabel: '在线体验系统',
    shareImage: '/cases/ai-kb-chat-answer.png',
    shareImageAlt: '企业 AI 知识库智能问答界面，展示带文档页码引用的回答',
    problemTitle: '企业资料检索与智能问答',
    problemDescription: '把分散在 PDF、Word、Excel、PPT 和网页里的制度与手册集中管理，员工用自然语言提问，直接定位原文出处。',
    problemTopics: ['多格式文档解析', '原文页码溯源', '知识库权限隔离', 'Excel 问数分析'],
    tagline: '员工问制度、查手册、分析业务表格，每条回答都带原文出处，支持按知识库分权限。',
    summary: '独立研发并上线企业级 RAG 知识库，采用 Java + Python 双服务架构，支持多格式文档上传解析、混合检索重排、原文溯源、权限隔离与表格自然语言分析。',
    cover: '/cases/ai-kb-chat-answer.png',
    coverType: 'desktop',
    metrics: [
      { value: '原文溯源', label: '回答标注文档与具体页码' },
      { value: '60 题评测', label: '内置多轮/OCR/拒答对比评测' },
      { value: '双服务架构', label: 'Spring Boot 业务 + FastAPI 检索' }
    ],
    overviewLabel: '业务痛点',
    overview: '企业制度、设备手册、培训课件和备件价格表散落在微信群与不同电脑里，新员工查规定只能四处问人，通用大模型又容易“一本正经胡说”，无法核对依据。',
    customerScene: '适合制度文档多、技术手册繁杂、希望 AI 回答“有据可查”且不同部门资料相互隔离的企业团队。',
    scope: '智能问答 · 文档管理 · 知识库权限 · 表格问数 · 效果评测',
    scopeItems: [
      { label: '文档接入', value: '支持 PDF（含扫描件 OCR）、Word、Excel、PPT、TXT、Markdown 与网页链接导入，自动切分入库。' },
      { label: '检索与问答', value: '向量检索 + BM25 混合检索与重排；多轮追问自动结合上下文，回答附带原文文件与页码定位。' },
      { label: '表格与权限', value: '支持对 Excel / CSV 数据集进行只读自然语言查询，自动生成图表、数据表与 SQL；按知识库配置查看/编辑权限。' }
    ],
    work: '独立完成产品设计、前后端与检索服务研发：Java 侧负责用户认证、知识库权限与文档元数据编排；Python 侧负责文档解析、OCR、切片向量化、混合检索与重排，并完成 Docker Compose 容器化上线。',
    result: '系统已稳定部署在 kb.nexbyte.top，可直接通过浏览器体验。配套 60 道检索评测题（覆盖事实问答、多轮追问、表格、PPT、OCR 与拒答场景），在重排模式下 Hit@3 达到 100%。',
    summaryDescription: '资料有归口、回答有出处、数据按权限隔离，解决企业内部查资料慢与 AI 幻觉问题。',
    contactTitle: '想给团队搭建私有化 AI 知识库或业务问答工具？',
    contactAction: '沟通 AI 知识库方案',
    contactProjectType: '数据报表 / AI 自动化',
    contactSource: '案例页：企业 AI 知识库系统',
    flowTitle: '从企业文档到可核对答案的完整链路',
    deliveryFlow: ['上传多格式文档 / 网页', '自动解析、OCR 与切片入库', '混合检索 + 重排精准召回', '生成回答并定位原文页码'],
    moduleTitle: '核心界面展示',
    moduleSubtitle: '以下为系统实际运行界面，已开启演示知识库数据，也可点击上方入口直接在线体验。',
    modules: [
      {
        title: '带原文出处的智能问答',
        description: '支持多轮上下文追问，每条回答自动附上引用文档名称、页码与相关度，点击即可核对原文上下文。',
        image: '/cases/ai-kb-chat-answer.png',
        contain: true
      },
      {
        title: '多格式文档与知识库管理',
        description: '集中查看 PDF、Office、网页与扫描件的处理状态和切片数量，按知识库分组管理成员权限。',
        image: '/cases/ai-kb-documents.png',
        contain: true
      },
      {
        title: '检索质量量化评测',
        description: '内置 60 道覆盖 Excel、OCR、PPT、编号与拒答的评测集，直观对比 vector / hybrid / rerank 命中率与耗时。',
        image: '/cases/ai-kb-eval.png',
        contain: true
      }
    ],
    stackTitle: 'Java 业务编排 + Python 检索服务分离',
    stackLead: '把稳健的权限管理交给 Spring Boot，把文档解析与模型检索交给 Python FastAPI，便于后续独立替换大模型或扩展解析器。',
    stackGroups: [
      { label: '前端工作台', value: 'Vue 3、Element Plus、Vite、Vue Router、ECharts。' },
      { label: '业务服务端', value: 'Java 17、Spring Boot 3、Spring Security、MyBatis-Plus、MySQL 8。' },
      { label: '检索与模型', value: 'Python FastAPI、LangChain、Chroma 向量库、BM25 混合检索 + 重排模型、DeepSeek 接入。' },
      { label: '部署运维', value: 'Docker Compose + Nginx 容器化拆分部署，支持私有化内网落地。' }
    ],
    testing: '配套 60 题自动化检索与问答评测脚本，持续追踪不同策略的 Hit@1 / Hit@3 / MRR 与拒答准确率。',
    footnote: '线上演示地址：https://kb.nexbyte.top/；展示截图采用演示企业文档，不含真实客户保密资料。'
  },
  {
    slug: 'multi-merchant-shop',
    name: '多商户商城小程序「纳启字节集物」',
    shortName: '纳启字节集物',
    category: '零售电商 · 多商户 SaaS',
    status: '已上线 · 可扫码体验',
    duration: '独立全栈自研',
    demoUrl: 'https://console.nexbyte.top/',
    demoLabel: '查看管理端入口',
    miniProgramQr: '/posters/mini-program-code.png',
    shareImage: '/og/multi-merchant-shop.png',
    shareImageAlt: '多商户商城小程序「纳启字节集物」展示图',
    problemTitle: '多商户零售交易与运营后台',
    problemDescription: '一套代码支撑多商家入驻与数据隔离，打通消费者小程序下单、商家履约、营销玩法与平台监管。',
    problemTopics: ['按 AppID 多商户隔离', '微信支付与对账', '营销活动体系', '三端协同管理'],
    tagline: 'C 端小程序 + 商户工作台 + 平台运营后台三端一体，一套代码支持多商户数据隔离与完整营销玩法。',
    summary: '面向多商家电商与品牌零售场景，交付原生微信小程序、商家后台、平台运营后台及 Spring Boot 3 多模块服务端，覆盖完整交易闭环与资金对账。',
    cover: '/cases/shop-miniap-cover.png',
    coverType: 'mobile-pair',
    coverImages: ['/cases/shop-miniap-cover.png', '/cases/shop-miniap-category.png'],
    metrics: [
      { value: '三端一体', label: '消费者小程序 + 商户端 + 运营端' },
      { value: '多商户隔离', label: '按小程序 AppID 自动识别商户' },
      { value: '资金安全', label: '超时关单 + 支付/退款自动对账' }
    ],
    overviewLabel: '业务痛点',
    overview: '很多零售或平台型业务不仅需要一个能下单的小程序，更需要多个商家各自管理商品、库存和发货，同时平台能统一把控商品审核、营销活动与资金结算。',
    customerScene: '适合连锁品牌、区域电商平台、多供应商集采或社群团购业务，既可直接开箱跑通交易，也能按行业规则深度定制。',
    scope: 'C 端小程序 · 商户后台 · 平台运营后台 · 交易与对账服务',
    scopeItems: [
      { label: '多商户架构', value: '按小程序 AppID 自动识别租户，实现一套代码多商户复用与数据隔离，降低多店维护成本。' },
      { label: '交易与营销', value: '覆盖浏览下单、微信支付 v3、退款售后、库存预占，以及秒杀、拼团、预售、满减、优惠券、抽奖、积分与分销玩法。' },
      { label: '稳定与对账', value: '引入 Redis 缓存与 AOP 限流；通过超时关单、支付/退款对账等定时任务保障订单与资金状态一致。' }
    ],
    work: '独立完成数据库建模与 Flyway 版本化迁移、Spring Boot 3 多模块服务端、微信支付回调与对账、Vue 3 商家/运营双后台及原生微信小程序全链路研发与部署。',
    result: '小程序已发布上线（可微信扫码体验），配套管理端部署于 console.nexbyte.top，核心交易链路覆盖单元测试与 Testcontainers 集成测试。',
    summaryDescription: '消费者自助选购支付，商家独立履约发货，平台统一配置营销与监管资金流转。',
    contactTitle: '需要搭建品牌商城、多商户平台或定制交易小程序？',
    contactAction: '讨论商城与交易方案',
    contactProjectType: '电商 / 交易系统',
    contactSource: '案例页：多商户商城小程序',
    flowTitle: '从多商户接入到稳定交易的工程闭环',
    deliveryFlow: ['多商户模型与权限隔离', '小程序交易与营销链路', '支付回调与对账定时任务', '集成测试与线上发布'],
    moduleTitle: '小程序实景页面',
    moduleSubtitle: '截图取自微信小程序实际运行页面；欢迎直接扫码体验线上小程序或查看管理端入口。',
    modules: [
      {
        title: '首页与营销活动入口',
        description: '整合搜索、轮播 Banner、新品推荐、类目导航与营销入口，支持后台灵活配置运营位与活动商品。',
        image: '/cases/shop-miniap-home.png',
        portrait: true
      },
      {
        title: '多级分类与商品筛选',
        description: '按商品类目与子类目快速筛选浏览，同步呈现主图、规格与价格信息，缩短选购路径。',
        image: '/cases/shop-miniap-category.png',
        portrait: true
      },
      {
        title: '购物车与结算流转',
        description: '承接多商品加购、数量调整、优惠计算与推荐商品导流，直连下单、微信支付与售后追踪。',
        image: '/cases/shop-miniap-cart.png',
        portrait: true
      }
    ],
    stackTitle: '多模块分层与生产级资金保障',
    stackLead: '交易系统最怕并发超卖和掉单漏账，服务端从立项起就围绕状态机、限流和对账任务设计。',
    stackGroups: [
      { label: '消费者端', value: '原生微信小程序、自定义 TabBar、微信登录与微信支付 API v3。' },
      { label: '商家 / 运营后台', value: 'Vue 3、TypeScript、Vite、Element Plus、Pinia、Axios。' },
      { label: '后端与数据', value: 'Java 17、Spring Boot 3 多模块、MyBatis-Plus、MySQL 8、Redis、Flyway。' },
      { label: '安全与测试', value: 'JWT + bcrypt、AOP 限流、权限拦截、操作日志、Testcontainers 集成测试。' }
    ],
    testing: '覆盖订单状态机、库存预占、支付/退款对账、优惠券与拼团权限等单元测试及 Testcontainers 集成测试。',
    footnote: '微信扫码可体验「纳启字节集物」线上小程序；截图取自本地演示环境。'
  },
  {
    slug: 'shoe-factory-erp',
    name: '通用制造业 ERP 进销存管理系统',
    shortName: '制造业 ERP 系统',
    category: '制造业 · 私有化 ERP',
    status: '已上线 · 可访问演示',
    duration: '独立全栈自研',
    demoUrl: 'https://erp.nexbyte.top/',
    demoLabel: '访问系统地址',
    shareImage: '/og/shoe-factory-erp.png',
    shareImageAlt: '通用制造业 ERP 进销存管理系统界面预览',
    problemTitle: '生产、进销存与财务一体化管理',
    problemDescription: '替换分散在车间、仓库与财务手里的十几张表格，打通主数据、采购、销售、库存、生产与财务对账主链路。',
    problemTopics: ['生产排程与 BOM', 'WMS 仓储作业', '移动加权成本', '财务控制与审批'],
    tagline: '面向中小制造与工贸企业的私有化 ERP，涵盖 20+ 业务模块与约 150 张核心数据表，打通产供销财全链路。',
    summary: '围绕制造业主数据、采购、销售、库存 WMS、生产执行与财务控制，自研幂等中间件与事件 Outbox，确保单据回写、库存扣减与财务凭证严丝合缝。',
    cover: '/cases/erp-production-execution.jpg',
    coverType: 'desktop',
    metrics: [
      { value: '20+ 模块', label: '覆盖产供销存财及审批流' },
      { value: '~150 张表', label: '25 个版本化脚本平滑迁移' },
      { value: '幂等 + Outbox', label: '单据、库存与财务凭证一致' }
    ],
    overviewLabel: '业务痛点',
    overview: '中小制造厂和工贸企业常见困境是：生产排程靠白板、仓库出入库靠手工记账、财务月底对账要翻十几张 Excel，单据改一处，库存和成本全对不上。',
    customerScene: '适合有生产工单、多仓管理、往来账龄对账与岗位数据隔离需求的中小制造及商贸企业，支持私有化部署并按工厂实际工艺二次定制。',
    scope: '主数据 · 采购 · 销售 · WMS 仓储 · 生产执行 · 财务控制',
    scopeItems: [
      { label: '产供销主链路', value: '覆盖 BOM、MRP 运算、生产工单排程、替代料、采购入库、销售出库与红字退货流程。' },
      { label: '财务与成本', value: '实现移动加权平均成本核算、会计期间控制、应收应付账龄、预算执行、凭证与多级审批流。' },
      { label: '权限与一致性', value: 'RBAC + 部门级数据权限隔离；自研幂等中间件 + 事件 Outbox，防止重复提交与跨模块数据漂移。' }
    ],
    work: '独立完成业务领域建模（约 150 张表）、FastAPI 分层架构（API / Service / Repository）、25 个数据库版本迁移脚本、Vue 3 工作台与 ECharts BI 看板研发及 Docker 上线。',
    result: '系统已部署至 erp.nexbyte.top，打通生产、仓储与财务核心控制中心，前后端关键业务链路均通过 Vitest 与 pytest 自动化测试覆盖。',
    summaryDescription: '让车间、仓库、采购和财务共用同一套单据与成本口径，不再月底到处手工对账。',
    contactTitle: '正在梳理工厂生产、进销存或财务对账流程？',
    contactAction: '讨论 ERP 与内部系统方案',
    contactProjectType: '制造 / ERP / 内部管理',
    contactSource: '案例页：通用制造业 ERP 进销存管理系统',
    flowTitle: '产供销存财一体化流转',
    deliveryFlow: ['主数据与 BOM 建模', '采购与生产工单执行', 'WMS 拣货复核与台账', '自动成本核算与财务对账'],
    moduleTitle: '核心业务模块界面',
    moduleSubtitle: '以下为 ERP 系统实际运行页面，覆盖生产执行、财务控制中心与仓库作业中心。',
    modules: [
      {
        title: '生产执行控制台',
        description: '统一管理工单排程、工序与工作中心安排、替代料与车间异常处理，衔接 BOM 与 MRP 运算结果。',
        image: '/cases/erp-production-execution.jpg'
      },
      {
        title: '财务控制中心',
        description: '集中查看应收应付账龄、预算执行、现金流与会计期间控制，减少财务跨表核对。',
        image: '/cases/erp-finance-control-center.jpg'
      },
      {
        title: 'WMS 仓库作业中心',
        description: '围绕收货、上架、拣货波次、复核打包和异常任务建立标准作业台账，保障账实一致。',
        image: '/cases/erp-wms-execution.jpg'
      }
    ],
    stackTitle: '面向长期演进的分层架构',
    stackLead: '采用 API / Service / Repository 清晰分层与版本化数据库迁移，便于按不同工厂工艺持续定制字段和审批节点。',
    stackGroups: [
      { label: '前端工作台', value: 'Vue 3、TypeScript、Vite、Element Plus、Pinia、ECharts。' },
      { label: '后端服务', value: 'Python FastAPI、Uvicorn、SQLAlchemy 2、Pydantic、MySQL 8.0。' },
      { label: '一致性与安全', value: '自研幂等中间件、事件 Outbox 补偿、RBAC + 部门数据隔离、JWT、bcrypt。' },
      { label: '工程质量', value: '25 个版本化 SQL 迁移脚本、Docker 部署、Vitest + pytest + HTTPX 自动化测试。' }
    ],
    testing: '前端使用 Vitest 与 vue-tsc 校验，后端使用 pytest 与 HTTPX 对核心单据、库存回写和成本计算执行自动化测试。',
    footnote: '系统演示地址：https://erp.nexbyte.top/；界面截图取自演示环境。'
  },
  {
    slug: 'campus-food-delivery',
    name: '校园食递 · 校园外卖配送平台',
    shortName: '校园食递',
    category: '校园餐饮 · 四端配送系统',
    status: '四端已完成联调',
    duration: '分阶段定制开发',
    shareImage: '/og/campus-food-delivery.png',
    shareImageAlt: '校园食递 PC 管理后台与用户、商户、骑手三个微信小程序总览',
    problemTitle: '校园外卖跨店下单与集中配送',
    problemDescription: '针对外卖进校受限的高校场景，实现学生跨店合并下单、商户送至暂存点、学生骑手逐单扫码按批送到寝室。',
    problemTopics: ['跨店拆单结算', '暂存点扫码交接', '高峰批次调度', '四端实时联动'],
    tagline: '三个原生微信小程序 + 一个 PC 运营后台，打通校外小商户接单到校内寝室最后 500 米的集中交接闭环。',
    summary: '基于 Spring Cloud Gateway 与 Java 21 微服务网关，实现用户跨店合单、商户分店出餐、骑手暂存点扫码按批派送及平台抽成结算四端协同。',
    cover: '/cases/campus-food-delivery-cover.webp',
    coverType: 'composite',
    metrics: [
      { value: '四端协同', label: '用户 / 商户 / 骑手小程序 + PC 后台' },
      { value: '跨店拆单', label: '一次合并支付，分店独立履约售后' },
      { value: '批次发车', label: '常规/高峰发车间隔与扫码交接' }
    ],
    overviewLabel: '业务痛点',
    overview: '许多高校禁止校外骑手入校，学生需步行到校门口找餐，校外小餐饮也缺少低佣金的线上接单工具，午晚高峰极易出现错拿、漏送和延迟纠纷。',
    customerScene: '适合校园创业团队、后勤服务商或封闭园区餐饮运营方，以“单校区 + 固定暂存点”为首期闭环，跑通后再快速复制多校区。',
    scope: '用户端小程序 · 商户端小程序 · 骑手端小程序 · PC 运营后台',
    scopeItems: [
      { label: '跨店点餐拆单', value: '一个结算单自动拆分关联多笔商户订单，各店独立接单、管库存和处理售后，学生按店追踪进度。' },
      { label: '集中交接与批次', value: '商户出餐送至暂存点后，骑手扫小票二维码逐单领取，一趟送多单；后台可按常规/高峰时段灵活设置发车间隔。' },
      { label: '异常与资金账本', value: '每笔订单履约、售后、平台抽成与骑手收益单独记账，延迟订单由后台统一协调处理。' }
    ],
    work: '梳理四端角色权限与复杂拆单状态机，完成三个原生微信小程序、Vue 3 PC 管理后台及 Spring Cloud Gateway + Java 21 服务端联调与 Docker Compose 编排。',
    result: '四端全流程界面与核心服务已完成联调，覆盖跨店下单拆单、商户接单到点、骑手扫码派送与后台参数配置。',
    summaryDescription: '用暂存点扫码交接和固定发车批次，把混乱的校门口取餐变成可控的多端协作流程。',
    contactTitle: '正在筹备校园配送、同城跑腿或多端履约平台？',
    contactAction: '讨论多端配送方案',
    contactProjectType: '新建小程序 / APP',
    contactSource: '案例页：校园食递',
    flowTitle: '一笔校园外卖如何通过四端送到寝室',
    deliveryFlow: ['学生跨店选餐并合并结算', '商户接单出餐并送至暂存点', '骑手逐单扫码按批次领餐', '送达寝室确认并自动记账'],
    moduleTitle: '四端核心界面拆解',
    moduleSubtitle: '三个原生微信小程序与 PC 后台共享统一状态机，以下截图来自实际运行环境（已脱敏）。',
    modules: [
      {
        title: '用户端小程序',
        description: '浏览校外店铺与菜单，支持外卖配送与到店自取，购物车跨店合并结算，实时查看配送批次与进度。',
        image: '/cases/campus-food-delivery-user.webp',
        imageAlt: '校园食递用户端店铺菜单界面',
        portrait: true
      },
      {
        title: '商户端小程序',
        description: '在订单工作台处理待接单、出餐中、待领取与配送中状态，配套小票打印、库存维护与本店账务查看。',
        image: '/cases/campus-food-delivery-merchant.webp',
        imageAlt: '校园食递商户订单工作台界面',
        portrait: true
      },
      {
        title: '骑手端小程序',
        description: '清晰展示当前发车批次与下一批倒计时，到暂存点扫码一键领餐，按寝室楼栋派送并核对收益结算。',
        image: '/cases/campus-food-delivery-rider.webp',
        imageAlt: '校园食递骑手配送工作台界面',
        portrait: true
      },
      {
        title: 'PC 运营管理后台',
        description: '统一审核商户与骑手入驻，灵活配置配送费、抽成比例、常规/高峰批次间隔、超时规则与提现审批。',
        image: '/cases/campus-food-delivery-admin.webp',
        imageAlt: '校园食递 PC 管理后台运营配置界面',
        wide: true
      }
    ],
    stackTitle: '四端共用网关与统一订单状态机',
    stackLead: '三个小程序与 PC 后台通过统一网关接入，下单、到点、扫码领餐和送达均受服务端状态机严格约束。',
    stackGroups: [
      { label: '多端客户端', value: '用户/商户/骑手采用原生微信小程序；PC 后台使用 Vue 3、TypeScript、Element Plus。' },
      { label: '网关与治理', value: 'Spring Cloud Gateway 统一路由鉴权，Nacos 负责服务注册与配置中心。' },
      { label: '业务服务', value: 'Java 21 / Spring Boot 按角色拆分 API，共享跨店拆单与配送状态定义。' },
      { label: '数据与编排', value: 'MySQL 存储订单、配送批次与资金账本，Redis 管理会话，Docker Compose 一键编排。' }
    ],
    testing: '编写端到端隔离联调脚本，覆盖跨店拆单、模拟支付、商户独立履约、售后与配送轨迹同步。',
    footnote: '截图取自微信开发者工具及本地运行后台，演示数据已脱敏处理。'
  }
]

export function getCaseBySlug(slug) {
  return caseCatalog.find((item) => item.slug === slug)
}
