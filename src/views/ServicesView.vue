<template>
  <main class="site" id="site" tabindex="-1">
    <SiteNav />

    <section class="page-hero" aria-labelledby="services-title">
      <div class="wrap">
        <div class="page-hero__grid">
          <div>
            <div class="kicker">SERVICES · 服务范围与合作边界</div>
            <h1 id="services-title">新建一套能长期维护的系统，或把现有的老系统修顺。</h1>
            <p class="page-hero__lead">
              无论是准备从 0 上线交易小程序、ERP/CRM、企业 AI 知识库，还是被 Java/PHP 老系统和十几张手工表格拖慢，都先定位最影响经营的一条链路，再决定投入范围。
            </p>
            <div class="hero-actions">
              <RouterLink class="btn btn--primary" to="/contact#form-section">预约 20 分钟需求初诊</RouterLink>
              <RouterLink class="btn btn--secondary" to="/pricing">查看报价方式</RouterLink>
            </div>
          </div>

          <aside class="summary-box" aria-label="服务方式概览">
            <div class="summary-box__label">DELIVERY MODE</div>
            <div class="summary-box__title">一线主程直接推进，不转包</div>
            <p class="summary-box__desc">从业务拆解、数据库建模到部署上线由主理人杨井泉亲自把关，沟通不经过多层销售转述。</p>
            <dl class="summary-kv">
              <div class="summary-kv__row">
                <dt>首期策略</dt>
                <dd>先跑通核心闭环，再按反馈迭代</dd>
              </div>
              <div class="summary-kv__row">
                <dt>技术覆盖</dt>
                <dd>Java / Python / PHP / Vue / 小程序</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>

    <!-- Core Two Service Tracks -->
    <section class="section" aria-labelledby="tracks-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">01 / CORE CAPABILITIES</div>
            <h2 id="tracks-title" class="section-title">两大核心业务方向</h2>
          </div>
          <p class="section-subtitle">覆盖从 0 到 1 商业系统定制，以及存量系统修复、接口打通与轻量 AI 自动化。</p>
        </div>

        <div class="track-grid">
          <article class="track-card">
            <span class="track-card__num">01 · 新建商业系统</span>
            <h3>小程序交易、内部管理与企业 AI 应用</h3>
            <p class="track-card__desc">按真实岗位角色和流转规则设计前后端与数据库，既可从零开发，也可基于工作室现有成熟底座快速裁剪定制。</p>
            <ul class="editorial-list">
              <li><strong>多端交易小程序</strong>：品牌商城、多商户平台、校园/同城配送、预约核销，含微信支付 v3、退款对账与运营后台。</li>
              <li><strong>ERP / CRM 内部系统</strong>：采购、销售、WMS 仓储、生产工单、客户跟进、多级代理佣金结算与部门级权限控制。</li>
              <li><strong>企业 AI 知识库与问数</strong>：私有化 RAG 文档问答（PDF / Office / OCR）、原文页码溯源、知识库权限与表格自然语言分析。</li>
            </ul>
            <div class="track-card__foot">
              <RouterLink class="text-link" to="/cases">看 4 套已落地的对应案例 →</RouterLink>
            </div>
          </article>

          <article class="track-card">
            <span class="track-card__num">02 · 存量改造与自动化</span>
            <h3>老系统维护、跨工具打通与数据报表</h3>
            <p class="track-card__desc">适合已经在用 Java / PHP / Python 旧系统或大量 Excel，不想推倒重写、但急需解决高频卡点的中小企业。</p>
            <ul class="editorial-list">
              <li><strong>老系统排障与性能调优</strong>：排查数据库慢查询、并发超卖、资金对账差异、偶发报错与历史权限漏洞。</li>
              <li><strong>系统集成与数据同步</strong>：打通旧 ERP、电商平台、支付通道、微信生态与手工表格，减少一线员工重复录入。</li>
              <li><strong>报表与流程自动化</strong>：用 Python 与定时任务自动汇总日/月经营报表、对账清单与异常预警，替代月底手工导表。</li>
            </ul>
            <div class="track-card__foot">
              <RouterLink
                class="text-link"
                :to="{ path: '/contact', query: { projectType: 'Java / PHP 老系统维护升级', source: '服务页：存量改造' }, hash: '#form-section' }"
              >
                描述现有系统问题，获取排查建议 →
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Case Mapping (Fixed clean numbering 01-04 matching actual catalog) -->
    <section class="section section--surface" aria-labelledby="mapping-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">02 / SCENE MAPPING</div>
            <h2 id="mapping-title" class="section-title">不同业务场景对应的参考案例</h2>
          </div>
          <p class="section-subtitle">如果你的需求接近以下任意一种，可以直接点进案例查看实际界面与技术底座。</p>
        </div>

        <dl class="spec-table">
          <div v-for="(project, idx) in caseCatalog" :key="project.slug" class="spec-table__row">
            <dt>
              <span style="display:block;color:var(--accent);font-family:var(--font-mono);font-size:12px;">0{{ idx + 1 }}</span>
              {{ project.problemTitle }}
            </dt>
            <dd>
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
                <div>
                  <strong style="color:var(--ink);">{{ project.name }}</strong>
                  <p style="margin-top:4px;color:var(--ink-2);">{{ project.problemDescription }}</p>
                </div>
                <RouterLink class="text-link" :to="`/cases/${project.slug}`" style="flex-shrink:0;">查看案例 →</RouterLink>
              </div>
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Honest Fit vs Non-Fit & Scope Boundaries -->
    <section class="section" aria-labelledby="fit-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">03 / HONEST FIT</div>
            <h2 id="fit-title" class="section-title">把适合与不适合说在前面，彼此更省时间</h2>
          </div>
          <p class="section-subtitle">比起先接单再扯皮，我更希望在第一通沟通里就确认双方预期是否匹配。</p>
        </div>

        <div class="fit-grid">
          <article class="fit-card">
            <div class="kicker">适合找我合作</div>
            <h3>看重系统能长期稳定跑起来</h3>
            <ul class="editorial-list">
              <li>有明确业务痛点，愿意花时间一起理清角色、流程与首期边界。</li>
              <li>希望直接对接写代码的工程师，看重账务、库存、权限的数据严谨性。</li>
              <li>认同按阶段演示验收、代码清晰可交接的合作方式。</li>
              <li>已有 Java / PHP / Python 老系统，想务实修补升级而非盲目推倒重做。</li>
            </ul>
          </article>

          <article class="fit-card fit-card--warn">
            <div class="kicker">以下情况建议另找团队</div>
            <h3>暂不承接的范围与合作方式</h3>
            <ul class="editorial-list">
              <li>只需要几百元买一套现成通用模板、三天上线不做业务适配的项目。</li>
              <li>不愿明确首期范围、希望一口价包揽后续无限次临时加需求的合作。</li>
              <li>品牌平面拍摄、短视频代运营、广告投放、代写推广文案等非研发业务。</li>
              <li>需要十几人驻场冲刺、短周期内同时交付大型重度 App 矩阵的项目。</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- Concise FAQ -->
    <section class="section section--subtle" aria-labelledby="service-faq-title">
      <div class="wrap">
        <div class="editorial-split">
          <div class="editorial-split__lead">
            <div class="kicker">04 / FAQ</div>
            <h2 id="service-faq-title">沟通前常被问到的几个问题</h2>
            <p>更多关于分期比例、第三方费用和售后维护的口径，可以在报价页直接查看。</p>
          </div>

          <div class="faq-list">
            <details class="faq-item" open>
              <summary>没有写过正规需求文档，可以直接聊吗？</summary>
              <p>完全可以。大多数中小企业老板手里只有业务流程、几张 Excel 表格或一个参考系统。你可以直接说最卡业务的环节，我会帮你拆成页面、字段、权限和首期边界。</p>
            </details>
            <details class="faq-item">
              <summary>可以基于你现有的 ERP 或多商户商城二次定制吗？</summary>
              <p>可以。如果业务主流程接近，复用已有底座可以大幅省去登录、权限、订单、支付、部署框架的重复开发时间，把预算集中花在你的行业差异功能上。</p>
            </details>
            <details class="faq-item">
              <summary>交付后是否提供源代码和部署文档？</summary>
              <p>按报价单与合同约定交付源码、数据库迁移脚本、部署说明和账号清单。技术栈均采用主流框架（Spring Boot / FastAPI / Vue 3 / 原生小程序），后续你自建研发团队也能顺利接手。</p>
            </details>
            <details class="faq-item">
              <summary>服务器、域名、微信认证和短信费用怎么算？</summary>
              <p>云服务器、域名、微信认证、支付商户号及短信接口等第三方平台费用建议用客户自己的主体直接采购，账号资产归客户所有；我可以全程协助配置与备案上线。</p>
            </details>
          </div>
        </div>
      </div>
    </section>

    <ContactCta
      title="不确定该做新系统还是改旧系统？把现状发来一起判断。"
      description="花 20 分钟梳理一遍业务流程和现有工具，我会给出务实的首期范围建议。"
      secondary-label="看报价方式"
      secondary-to="/pricing"
    />

    <SiteFooter text="纳启字节信息技术工作室 · 服务范围" />
  </main>
</template>

<script setup>
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import ContactCta from '../components/ContactCta.vue'
import { caseCatalog } from '../data/cases'
</script>
