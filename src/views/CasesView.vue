<template>
  <main class="site" id="site" tabindex="-1">
    <SiteNav />

    <section class="page-hero" aria-labelledby="cases-title">
      <div class="wrap">
        <div class="page-hero__grid">
          <div>
            <div class="kicker">DELIVERED WORK · 4 套代表系统</div>
            <h1 id="cases-title">近期研发与上线的 4 套完整系统</h1>
            <p class="page-hero__lead">
              覆盖企业 AI 知识库、多商户商城小程序、通用制造业 ERP 与校园外卖四端配送。每套案例均展示真实界面、技术分层与业务解法，其中 3 套支持在线访问或微信扫码体验。
            </p>
            <div class="hero-actions">
              <a class="btn btn--primary" href="https://kb.nexbyte.top/" target="_blank" rel="noopener noreferrer">直接体验 AI 知识库 ↗</a>
              <RouterLink class="btn btn--secondary" to="/contact#form-section">咨询同类项目</RouterLink>
            </div>
          </div>

          <aside class="summary-box" aria-label="案例说明">
            <div class="summary-box__label">CASE ARCHIVE</div>
            <div class="summary-box__title">真系统、真架构、可核验</div>
            <p class="summary-box__desc">全部案例均由主理人杨井泉主导或独立全栈完成，展示界面来自实际运行环境（演示数据已脱敏）。</p>
            <dl class="summary-kv">
              <div class="summary-kv__row">
                <dt>涵盖领域</dt>
                <dd>AI 知识库 / 电商 / ERP / 配送</dd>
              </div>
              <div class="summary-kv__row">
                <dt>在线可验</dt>
                <dd>kb / erp / console + 小程序码</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="case-list-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">CASE DIRECTORY</div>
            <h2 id="case-list-title" class="section-title">按业务场景浏览项目复盘</h2>
          </div>
          <p class="section-subtitle">点击任意案例查看业务背景、流程拆解、实景截图与服务端技术架构。</p>
        </div>

        <div class="cases-grid cases-grid--two">
          <article v-for="project in caseCatalog" :key="project.slug" class="case-card">
            <RouterLink :to="`/cases/${project.slug}`" :aria-label="`查看${project.name}详情`">
              <CaseCover :project="project" />
            </RouterLink>
            <div class="case-card__body">
              <div class="case-meta-row">
                <span v-if="project.demoUrl" class="live-badge">{{ project.status }}</span>
                <span v-else class="meta-pill">{{ project.status }}</span>
                <span class="meta-pill">{{ project.category }}</span>
              </div>

              <h3>
                <RouterLink :to="`/cases/${project.slug}`">{{ project.name }}</RouterLink>
              </h3>
              <p class="case-card__tagline">{{ project.tagline }}</p>

              <div class="case-specs" style="margin-top:16px;">
                <div v-for="metric in project.metrics" :key="metric.value" class="case-spec">
                  <strong>{{ metric.value }}</strong>
                  <span>{{ metric.label }}</span>
                </div>
              </div>

              <div class="case-card__foot">
                <RouterLink class="text-link" :to="`/cases/${project.slug}`">查看完整复盘与截图 →</RouterLink>
                <a
                  v-if="project.demoUrl"
                  class="text-link"
                  :href="project.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ project.demoLabel || '在线访问' }} ↗
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <ContactCta
      title="有类似的业务场景，想确认这套底座能不能按你的流程定制？"
      description="现有 ERP、多商户商城、企业 AI 知识库与四端配送架构均可作为成熟底座按需裁剪与二次开发，缩短首期上线周期。"
    />

    <SiteFooter text="纳启字节信息技术工作室 · 项目案例" />
  </main>
</template>

<script setup>
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import CaseCover from '../components/CaseCover.vue'
import ContactCta from '../components/ContactCta.vue'
import { caseCatalog } from '../data/cases'
</script>
