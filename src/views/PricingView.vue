<template>
  <main class="site" id="site" tabindex="-1">
    <SiteNav />

    <section class="page-hero" aria-labelledby="pricing-title">
      <div class="wrap">
        <div class="page-hero__grid">
          <div>
            <div class="kicker">PRICING · 报价方式与验收节点</div>
            <h1 id="pricing-title">先定清楚首期范围，再给明确报价与排期。</h1>
            <p class="page-hero__lead">
              支持需求梳理包、首期固定范围报价，以及老系统按工时/阶段计费。所有费用、包含项、第三方成本与验收标准都在开工前写进报价单，中途不隐性加价。
            </p>
            <div class="hero-actions">
              <RouterLink class="btn btn--primary" to="/contact#form-section">提交需求获取报价评估</RouterLink>
              <RouterLink class="btn btn--secondary" to="/process">查看合作流程</RouterLink>
            </div>
          </div>

          <aside class="summary-box" aria-label="报价原则">
            <div class="summary-box__label">PRICING POLICY</div>
            <div class="summary-box__title">按闭环报价，按阶段验收付款</div>
            <p class="summary-box__desc">不鼓励在不清楚业务细节时随口报一个“拍脑袋低价”，后期再靠加项找补。</p>
            <dl class="summary-kv">
              <div class="summary-kv__row">
                <dt>起步门槛</dt>
                <dd>需求梳理包 ￥2,000 起</dd>
              </div>
              <div class="summary-kv__row">
                <dt>默认分期</dt>
                <dd>立项 30% · 核心 40% · 验收 30%</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>

    <!-- Three Packages -->
    <section class="section" id="packages" aria-labelledby="package-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">01 / COOPERATION PACKAGES</div>
            <h2 id="package-title" class="section-title">三种合作与计费方式</h2>
          </div>
          <p class="section-subtitle">根据你当前手头的资料完整度和项目阶段选择，不必一开始就签大合同。</p>
        </div>

        <div class="pricing-grid">
          <article class="pricing-card">
            <span class="pricing-card__tag">OPTION A · 需求评估</span>
            <h3>需求梳理包</h3>
            <div class="pricing-card__price">￥2,000 起</div>
            <p class="pricing-card__desc">适合有业务想法但还没写需求文档，希望先花小成本把原型、数据结构和准确报价定下来的项目。</p>
            <ul class="editorial-list">
              <li>梳理用户角色、核心业务流程与状态机</li>
              <li>输出页面清单、关键字段、权限与接口边界</li>
              <li>给出首期开发范围、明确报价与排期表</li>
              <li>如后续委托开发，梳理费用可按约定抵扣</li>
            </ul>
            <div class="pricing-card__foot">
              <RouterLink
                class="btn btn--secondary"
                style="width:100%;"
                :to="{ path: '/contact', query: { source: '报价页：需求梳理包' }, hash: '#form-section' }"
              >
                预约需求梳理
              </RouterLink>
            </div>
          </article>

          <article class="pricing-card pricing-card--featured">
            <span class="pricing-card__tag">OPTION B · 最常见</span>
            <h3>首期核心系统开发</h3>
            <div class="pricing-card__price">按首期范围固定报价</div>
            <p class="pricing-card__desc">适合新建小程序交易、ERP/CRM 内部管理或企业 AI 知识库，先跑通第一条完整可用链路再持续扩展。</p>
            <ul class="editorial-list">
              <li>前后端、管理后台、数据库建模与迁移脚本</li>
              <li>微信支付、短信、第三方系统或大模型接口联调</li>
              <li>分阶段提供测试环境演示，验收通过再推进</li>
              <li>协助部署上线、交接源码与后台使用说明</li>
            </ul>
            <div class="pricing-card__foot">
              <RouterLink
                class="btn btn--primary"
                style="width:100%;"
                :to="{ path: '/contact', query: { source: '报价页：首期核心系统' }, hash: '#form-section' }"
              >
                评估系统报价
              </RouterLink>
            </div>
          </article>

          <article class="pricing-card">
            <span class="pricing-card__tag">OPTION C · 存量与自动化</span>
            <h3>老系统维护与自动化</h3>
            <div class="pricing-card__price">按工时 / 小阶段报价</div>
            <p class="pricing-card__desc">适合已有 Java / PHP / Python 系统，需要排查故障、补接口、做自动化报表或局部功能升级。</p>
            <ul class="editorial-list">
              <li>先做轻量诊断，确认根因与改造风险再报价</li>
              <li>缺陷修复、性能调优与新增模块分开计费</li>
              <li>不绑架整套重写，优先交付立即可用成果</li>
              <li>支持按月维护或按次迭代，响应口径明确</li>
            </ul>
            <div class="pricing-card__foot">
              <RouterLink
                class="btn btn--secondary"
                style="width:100%;"
                :to="{ path: '/contact', query: { projectType: 'Java / PHP 老系统维护升级', source: '报价页：老系统维护' }, hash: '#form-section' }"
              >
                评估改造方案
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Payment Milestones -->
    <section class="section section--surface" aria-labelledby="payment-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">02 / MILESTONES</div>
            <h2 id="payment-title" class="section-title">分期付款与验收节点</h2>
          </div>
          <p class="section-subtitle">系统开发默认采用 3 / 4 / 3 分期节点，确保客户看到阶段成果后再支付下一笔款项。</p>
        </div>

        <div class="payment-row">
          <article class="payment-tile">
            <div class="payment-tile__ratio">30%</div>
            <h3>立项启动</h3>
            <p>确认首期功能清单、原型结构、交付排期与合同后支付，正式进入架构与开发。</p>
          </article>
          <article class="payment-tile">
            <div class="payment-tile__ratio">40%</div>
            <h3>核心模块演示验收</h3>
            <p>主业务链路前后端与后台联调完成，交付可操作测试环境并确认通过后支付。</p>
          </article>
          <article class="payment-tile">
            <div class="payment-tile__ratio">30%</div>
            <h3>最终验收与交接</h3>
            <p>完成全量测试修复、生产环境部署上线、代码与账号资料交接后支付尾款。</p>
          </article>
          <article class="payment-tile">
            <div class="payment-tile__ratio">售后</div>
            <h3>质保与后续迭代</h3>
            <p>按合同约定提供上线初期缺陷免费修复；新功能与业务扩充按新范围单独评估。</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Included vs Excluded -->
    <section class="section" aria-labelledby="boundary-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">03 / SCOPE BOUNDARIES</div>
            <h2 id="boundary-title" class="section-title">报价里包含什么，不包含什么</h2>
          </div>
          <p class="section-subtitle">提前把账算清，避免上线前才发现额外费用。</p>
        </div>

        <div class="fit-grid">
          <article class="fit-card">
            <div class="kicker">通常包含在研发报价内</div>
            <h3>从设计开发到上线交接</h3>
            <ul class="editorial-list">
              <li>首期范围确认、页面结构设计与数据库建模。</li>
              <li>约定端（小程序 / Web / 管理后台 / 服务端 API）编码与联调。</li>
              <li>阶段演示环境部署、主流程测试与上线前缺陷修复。</li>
              <li>生产环境部署协助、使用说明及合同约定的源代码交付。</li>
            </ul>
          </article>

          <article class="fit-card fit-card--warn">
            <div class="kicker">默认不含 / 需单独确认</div>
            <h3>第三方平台费与额外工作量</h3>
            <ul class="editorial-list">
              <li>云服务器、域名、HTTPS 商业证书、微信认证、短信与大模型 API 消耗费用。</li>
              <li>海量历史 Excel 人工清洗、杂乱旧数据整理与大量商品素材录入。</li>
              <li>开发中途超出首期清单的新模块、跨端扩展或底层流程大改。</li>
              <li>质保期外的长期驻点运维、版本大升级，按维护协议另行计费。</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- Pricing Factors -->
    <section class="section section--subtle" aria-labelledby="factors-title">
      <div class="wrap">
        <div class="editorial-split">
          <div class="editorial-split__lead">
            <div class="kicker">04 / COST DRIVERS</div>
            <h2 id="factors-title">决定项目报价的 4 个真实因素</h2>
            <p>同叫“商城”或“ERP”，从 1 万多到 10 万+ 差别很大。沟通时说明这 4 点，我能很快给出贴近实际的区间。</p>
          </div>

          <dl class="spec-table">
            <div class="spec-table__row">
              <dt>客户端数量</dt>
              <dd>只做管理后台，还是同时覆盖用户端小程序、商户端、骑手端或多端适配。</dd>
            </div>
            <div class="spec-table__row">
              <dt>资金与规则复杂度</dt>
              <dd>是否涉及微信支付/退款对账、多级代理返佣、移动加权成本核算、跨店拆单或复杂多级审批流。</dd>
            </div>
            <div class="spec-table__row">
              <dt>外部接口与数据迁移</dt>
              <dd>是否需要对接现有老 ERP、第三方支付通道、打印机、物流或历史脏数据清洗迁移。</dd>
            </div>
            <div class="spec-table__row">
              <dt>能否复用现有底座</dt>
              <dd>若可基于工作室已有的商城、ERP 或 AI 知识库底座按需裁剪，工期和成本通常会明显低于纯从零开发。</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <ContactCta
      title="发来业务类型、涉及的角色和期望上线时间，我先给你一个务实的区间评估。"
      description="初步沟通不收费；如果想法还比较模糊，也可以先用 ￥2,000 起的需求梳理包把蓝图定清楚。"
    />

    <SiteFooter text="纳启字节信息技术工作室 · 报价方式" />
  </main>
</template>

<script setup>
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import ContactCta from '../components/ContactCta.vue'
</script>
