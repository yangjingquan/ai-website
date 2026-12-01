<template>
  <main class="site" id="site" tabindex="-1">
    <SiteNav />

    <!-- 1. Hero: Clear positioning + interactive real-project preview -->
    <section class="home-hero" aria-labelledby="home-title">
      <div class="wrap">
        <div class="home-hero__grid">
          <div>
            <div class="kicker">纳启字节工作室 · 杨井泉主理</div>
            <h1 id="home-title" class="home-hero__title">
              把难管的手工流程，<br />做成稳定能用的业务系统。
            </h1>
            <p class="home-hero__lead">
              11 年一线全栈开发经验，专注中小企业微信小程序交易、通用制造业 ERP、企业 AI 知识库定制，以及 Java / PHP 老系统维护升级。没有销售传话，需求梳理、开发到部署均由主程直接推进。
            </p>
            <div class="hero-actions">
              <RouterLink class="btn btn--primary" to="/contact#form-section">预约 20 分钟需求初诊</RouterLink>
              <a class="btn btn--secondary" href="#featured-cases">先看交付案例</a>
            </div>

            <div class="home-hero__facts" aria-label="工作室核心事实">
              <div v-for="fact in studioProfile.facts" :key="fact.label" class="hero-fact">
                <strong>{{ fact.value }}</strong>
                <span>{{ fact.label }}</span>
              </div>
            </div>
          </div>

          <!-- Real work showcase (replaces fake dashboards & empty whitespace) -->
          <div class="hero-showcase" aria-label="代表系统实景预览">
            <div class="hero-showcase__tabs" role="tablist" aria-label="切换项目预览">
              <button
                v-for="item in caseCatalog"
                :key="item.slug"
                type="button"
                role="tab"
                class="hero-showcase__tab"
                :class="{ active: activeSlug === item.slug }"
                :aria-selected="activeSlug === item.slug"
                @click="activeSlug = item.slug"
              >
                {{ item.shortName }}
              </button>
            </div>

            <div class="hero-showcase__stage">
              <CaseCover :project="activeProject" />
            </div>

            <div class="hero-showcase__footer">
              <div class="hero-showcase__meta">
                <strong>{{ activeProject.name }}</strong>
                <span>{{ activeProject.category }} · {{ activeProject.status }}</span>
              </div>
              <div class="hero-showcase__links">
                <a
                  v-if="activeProject.demoUrl"
                  class="text-link"
                  :href="activeProject.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ activeProject.demoLabel || '在线访问' }} ↗
                </a>
                <RouterLink class="text-link" :to="`/cases/${activeProject.slug}`">看复盘 →</RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Real Delivered Cases: Spotlight live AI KB + 3 Industry Cases -->
    <section class="section section--surface" id="featured-cases" aria-labelledby="featured-cases-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">01 / DELIVERED WORK</div>
            <h2 id="featured-cases-title" class="section-title">先看做出来的系统，再聊你的需求</h2>
          </div>
          <p class="section-subtitle">
            以下是近期独立研发及交付的 4 套代表系统，涵盖企业 AI 知识库、多商户商城、通用制造业 ERP 与校园四端配送，其中多套支持直接在线访问或扫码体验。
          </p>
        </div>

        <!-- Spotlight Flagship Case (Live Tryable AI Knowledge Base) -->
        <article class="case-spotlight">
          <RouterLink :to="`/cases/${spotlightCase.slug}`" :aria-label="`查看${spotlightCase.name}详情`">
            <CaseCover :project="spotlightCase" />
          </RouterLink>
          <div class="case-spotlight__copy">
            <div class="case-meta-row">
              <span class="live-badge">{{ spotlightCase.status }}</span>
              <span class="meta-pill">{{ spotlightCase.category }}</span>
            </div>
            <h3>
              <RouterLink :to="`/cases/${spotlightCase.slug}`">{{ spotlightCase.name }}</RouterLink>
            </h3>
            <p>{{ spotlightCase.tagline }}</p>
            <div class="case-specs">
              <div v-for="metric in spotlightCase.metrics" :key="metric.value" class="case-spec">
                <strong>{{ metric.value }}</strong>
                <span>{{ metric.label }}</span>
              </div>
            </div>
            <div class="case-actions">
              <a
                v-if="spotlightCase.demoUrl"
                class="btn btn--primary btn--sm"
                :href="spotlightCase.demoUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ spotlightCase.demoLabel }} ↗
              </a>
              <RouterLink class="btn btn--secondary btn--sm" :to="`/cases/${spotlightCase.slug}`">查看架构与截图</RouterLink>
            </div>
          </div>
        </article>

        <!-- Other 3 Industry Cases -->
        <div class="cases-grid">
          <article v-for="project in secondaryCases" :key="project.slug" class="case-card">
            <RouterLink :to="`/cases/${project.slug}`" :aria-label="`查看${project.name}详情`">
              <CaseCover :project="project" />
            </RouterLink>
            <div class="case-card__body">
              <div class="case-meta-row">
                <span class="meta-pill">{{ project.category }}</span>
              </div>
              <h3>
                <RouterLink :to="`/cases/${project.slug}`">{{ project.name }}</RouterLink>
              </h3>
              <p class="case-card__tagline">{{ project.tagline }}</p>
              <div class="case-card__tags">
                <span v-for="topic in project.problemTopics.slice(0, 3)" :key="topic" class="meta-pill">{{ topic }}</span>
              </div>
              <div class="case-card__foot">
                <RouterLink class="text-link" :to="`/cases/${project.slug}`">查看项目复盘 →</RouterLink>
                <a
                  v-if="project.demoUrl"
                  class="text-link"
                  :href="project.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  访问入口 ↗
                </a>
              </div>
            </div>
          </article>
        </div>

        <div class="section-foot-action">
          <RouterLink class="btn btn--secondary" to="/cases">查看全部案例明细 →</RouterLink>
        </div>
      </div>
    </section>

    <!-- 3. Two Core Service Tracks (Consolidates redundant service + health + pain sections) -->
    <section class="section" id="services" aria-labelledby="services-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">02 / SERVICES</div>
            <h2 id="services-title" class="section-title">两类核心合作：搭新系统，或把老系统修顺</h2>
          </div>
          <p class="section-subtitle">
            无论是要跑通一条全新的交易/管理链路，还是被现有老系统和十几张 Excel 拖慢，都先找到最影响效率的那一环动手。
          </p>
        </div>

        <div class="track-grid">
          <article class="track-card">
            <span class="track-card__num">TRACK 01 · 新建商业系统</span>
            <h3>从 0 到 1 交付交易与内部管理系统</h3>
            <p class="track-card__desc">
              适合业务已经跑起来，但订单靠微信群接龙、库存靠脑子记、客户资料留在员工手机里，急需一套正规系统承接增长的团队。
            </p>
            <ul class="editorial-list">
              <li><strong>多端交易小程序</strong>：商城、团购、校园配送、预约核销，打通微信支付、退款对账与商家/运营后台。</li>
              <li><strong>内部管理 ERP / CRM</strong>：围绕采购、销售、库存 WMS、生产工单、客户跟进、多级佣金结算与审批权限定制。</li>
              <li><strong>企业 AI 知识库</strong>：私有化部署 RAG 问答与 Excel 问数，让员工查制度、翻手册都能看到原文页码。</li>
            </ul>
            <div class="track-card__foot">
              <RouterLink class="text-link" to="/services">了解服务范围与合作边界 →</RouterLink>
            </div>
          </article>

          <article class="track-card">
            <span class="track-card__num">TRACK 02 · 存量升级与自动化</span>
            <h3>老系统维护、接口打通与数据自动化</h3>
            <p class="track-card__desc">
              已有 Java、PHP、Python 老系统或 ERP，不必动辄推倒重写。先排查最常出故障的模块，在可控预算内交付立即可用的改进。
            </p>
            <ul class="editorial-list">
              <li><strong>存量系统接手与修复</strong>：排查 Java / PHP 遗留项目的性能慢查询、死锁、掉单错账和权限漏洞。</li>
              <li><strong>跨系统数据打通</strong>：把分散在 Excel、旧 ERP、支付渠道和第三方平台的数据整理成自动同步与统一报表。</li>
              <li><strong>AI 与日常流程自动化</strong>：用 Python 脚本与大模型接口替代重复录入、手工导表和月底人工汇总。</li>
            </ul>
            <div class="track-card__foot">
              <RouterLink
                class="text-link"
                :to="{ path: '/contact', query: { projectType: 'Java / PHP 老系统维护升级', source: '首页：存量升级' }, hash: '#form-section' }"
              >
                发来现有系统情况，先做排查评估 →
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. How We Work & Transparent Pricing Anchor -->
    <section class="section section--subtle" id="process" aria-labelledby="process-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">03 / WORKFLOW & PRICING</div>
            <h2 id="process-title" class="section-title">先定首期边界，分阶段验收，代码可交接</h2>
          </div>
          <p class="section-subtitle">
            最怕外包做到一半发现理解偏差。每个阶段都先看清产出物再往下走，源码与部署文档按约定移交。
          </p>
        </div>

        <div class="steps-row">
          <article class="step-col">
            <span class="step-col__num">01</span>
            <h3>20 分钟需求初诊</h3>
            <p>聊清业务卡点、参与角色和现有工具，先帮你判断该新建系统还是在旧系统上改，不盲目报大单。</p>
          </article>
          <article class="step-col">
            <span class="step-col__num">02</span>
            <h3>原型与数据结构确认</h3>
            <p>把模糊想法落成页面路径、核心字段、订单/审批状态机与首期功能清单，确认无误后再动代码。</p>
          </article>
          <article class="step-col">
            <span class="step-col__num">03</span>
            <h3>分阶段开发与演示</h3>
            <p>前后端与数据库迁移同步推进，按核心模块提供可操作的测试环境演示，问题在过程里直接改掉。</p>
          </article>
          <article class="step-col">
            <span class="step-col__num">04</span>
            <h3>部署上线与资料交接</h3>
            <p>协助配置服务器、HTTPS 证书、小程序审核与数据备份，交接代码与使用说明，并支持后续迭代。</p>
          </article>
        </div>

        <div class="pricing-strip">
          <div class="pricing-strip__items">
            <div class="pricing-strip__item">
              <strong>需求梳理包 ￥2,000 起</strong>
              <span>还没写文档？先拆出原型、表结构与准确排期</span>
            </div>
            <div class="pricing-strip__item">
              <strong>系统开发 3 / 4 / 3 分期</strong>
              <span>立项 30% · 核心演示 40% · 验收交接 30%</span>
            </div>
            <div class="pricing-strip__item">
              <strong>老系统按工时 / 阶段评估</strong>
              <span>先定位根因再报价，不绑架重写</span>
            </div>
          </div>
          <RouterLink class="btn btn--secondary btn--sm" to="/pricing">查看完整报价说明 →</RouterLink>
        </div>
      </div>
    </section>

    <!-- 5. Closing Conversion Band -->
    <ContactCta
      :shortcuts="[
        { label: '新建小程序 / 交易系统', projectType: '电商 / 交易系统', source: '首页底部快捷入口' },
        { label: '制造业 ERP / 内部管理', projectType: '制造 / ERP / 内部管理', source: '首页底部快捷入口' },
        { label: '老系统修复 / AI 知识库', projectType: 'Java / PHP 老系统维护升级', source: '首页底部快捷入口' }
      ]"
      secondary-label="了解主理人履历"
      secondary-to="/about"
    />

    <SiteFooter text="纳启字节信息技术工作室 · 商业系统定制开发与存量改造" />
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import CaseCover from '../components/CaseCover.vue'
import ContactCta from '../components/ContactCta.vue'
import { caseCatalog } from '../data/cases'
import { studioProfile } from '../data/studio'

const activeSlug = ref(caseCatalog[0].slug)
const activeProject = computed(() => caseCatalog.find((item) => item.slug === activeSlug.value) || caseCatalog[0])
const spotlightCase = computed(() => caseCatalog[0])
const secondaryCases = computed(() => caseCatalog.slice(1))
</script>
