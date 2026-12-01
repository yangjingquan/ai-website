<template>
  <main class="site" id="site" tabindex="-1">
    <SiteNav />

    <template v-if="project">
      <section class="page-hero" aria-labelledby="case-detail-title">
        <div class="wrap">
          <div class="page-hero__grid">
            <div>
              <div class="case-meta-row">
                <RouterLink class="text-link" to="/cases" style="font-size:13px;">← 返回全部案例</RouterLink>
                <span class="meta-pill">{{ project.category }}</span>
                <span v-if="project.demoUrl" class="live-badge">{{ project.status }}</span>
                <span v-else class="meta-pill">{{ project.status }}</span>
              </div>

              <h1 id="case-detail-title">{{ project.name }}</h1>
              <p class="page-hero__lead">{{ project.summary }}</p>

              <div class="hero-actions">
                <RouterLink
                  class="btn btn--primary"
                  :to="{ path: '/contact', query: { projectType: project.contactProjectType, source: project.contactSource }, hash: '#form-section' }"
                >
                  {{ project.contactAction }}
                </RouterLink>
                <a
                  v-if="project.demoUrl"
                  class="btn btn--secondary"
                  :href="project.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ project.demoLabel || '访问在线系统' }} ↗
                </a>
                <a class="btn btn--ghost" href="#case-screens">看实景界面</a>
              </div>

              <div class="case-detail-metrics">
                <div v-for="metric in project.metrics" :key="metric.value" class="case-detail-metric">
                  <strong>{{ metric.value }}</strong>
                  <span>{{ metric.label }}</span>
                </div>
              </div>
            </div>

            <aside class="summary-box" aria-label="项目概览">
              <div class="summary-box__label">PROJECT SUMMARY</div>
              <div class="summary-box__title">{{ project.shortName }}</div>
              <p class="summary-box__desc">{{ project.summaryDescription }}</p>
              <dl class="summary-kv">
                <div class="summary-kv__row">
                  <dt>交付形态</dt>
                  <dd>{{ project.duration }}</dd>
                </div>
                <div class="summary-kv__row">
                  <dt>当前状态</dt>
                  <dd>{{ project.status }}</dd>
                </div>
                <div class="summary-kv__row">
                  <dt>系统组成</dt>
                  <dd>{{ project.scope }}</dd>
                </div>
              </dl>

              <div v-if="project.miniProgramQr" class="case-qr-card">
                <img :src="project.miniProgramQr" alt="微信扫码体验小程序" loading="lazy" />
                <div>
                  <strong>微信扫码体验线上小程序</strong>
                  <span>打开微信扫一扫，直接查看「纳启字节集物」实际交互与商品流转。</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <!-- Background, Scope, Execution & Result -->
      <section class="section" aria-labelledby="case-context-title">
        <div class="wrap">
          <div class="section-head">
            <div>
              <div class="kicker">01 / CONTEXT & SCOPE</div>
              <h2 id="case-context-title" class="section-title">要解决的业务卡点与交付范围</h2>
            </div>
            <p class="section-subtitle">{{ project.customerScene }}</p>
          </div>

          <div class="case-narrative-grid">
            <article class="case-panel">
              <div class="kicker kicker--muted">痛点与现状</div>
              <h3>为什么需要这套系统</h3>
              <p>{{ project.overview }}</p>
              <div class="kicker kicker--muted" style="margin-top:22px;">工程落地</div>
              <p>{{ project.work }}</p>
            </article>

            <article class="case-panel">
              <div class="kicker kicker--muted">核心能力范围</div>
              <h3>系统覆盖的关键模块</h3>
              <dl class="scope-dl">
                <div v-for="item in project.scopeItems" :key="item.label">
                  <dt>{{ item.label }}</dt>
                  <dd>{{ item.value }}</dd>
                </div>
              </dl>
            </article>
          </div>

          <article class="case-panel case-panel--highlight" style="margin-top:20px;">
            <div class="kicker">交付结果</div>
            <p style="margin-top:8px;color:var(--ink);font-weight:500;">{{ project.result }}</p>
          </article>

          <div style="margin-top:32px;">
            <h3 style="font-size:17px;font-weight:700;">{{ project.flowTitle || '关键业务流转' }}</h3>
            <div class="flow-strip" role="list">
              <div v-for="(step, idx) in project.deliveryFlow" :key="step" class="flow-step" role="listitem">
                <span>STEP {{ String(idx + 1).padStart(2, '0') }}</span>
                <strong>{{ step }}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Real Screens -->
      <section class="section section--surface" id="case-screens" aria-labelledby="case-screens-title">
        <div class="wrap">
          <div class="section-head">
            <div>
              <div class="kicker">02 / REAL INTERFACE</div>
              <h2 id="case-screens-title" class="section-title">{{ project.moduleTitle }}</h2>
            </div>
            <p class="section-subtitle">{{ project.moduleSubtitle }}</p>
          </div>

          <div class="module-gallery" :class="{ 'module-gallery--desktop': !hasPortraitModules }">
            <article
              v-for="(module, idx) in project.modules"
              :key="module.title"
              class="module-card"
              :class="{
                'module-card--portrait': module.portrait,
                'module-card--wide': module.wide,
                'module-card--horizontal': !hasPortraitModules
              }"
            >
              <div class="module-card__media">
                <ImageLightbox :src="module.image" :alt="module.imageAlt || `${project.name} - ${module.title}`" />
              </div>
              <div class="module-card__body">
                <span class="module-card__index">{{ String(idx + 1).padStart(2, '0') }} / SCREEN</span>
                <h3>{{ module.title }}</h3>
                <p>{{ module.description }}</p>
              </div>
            </article>
          </div>

          <p v-if="project.footnote" class="gallery-footnote">注：{{ project.footnote }}</p>
        </div>
      </section>

      <!-- Engineering Architecture -->
      <section class="section" aria-labelledby="case-stack-title">
        <div class="wrap">
          <div class="editorial-split">
            <div class="editorial-split__lead">
              <div class="kicker">03 / ARCHITECTURE</div>
              <h2 id="case-stack-title">{{ project.stackTitle || '清晰分层，方便长期维护与交接' }}</h2>
              <p>{{ project.stackLead }}</p>
            </div>

            <dl class="spec-table">
              <div v-for="group in project.stackGroups" :key="group.label" class="spec-table__row">
                <dt>{{ group.label }}</dt>
                <dd>{{ group.value }}</dd>
              </div>
              <div v-if="project.testing" class="spec-table__row">
                <dt>测试与质量保障</dt>
                <dd>{{ project.testing }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <ContactCta
        :title="project.contactTitle"
        description="可以先发来你的业务场景、涉及的角色和现有表格/参考系统，我会直接告诉你首期做哪些模块最合适，以及能否复用这套成熟架构。"
        :primary-label="project.contactAction"
        :primary-to="{ path: '/contact', query: { projectType: project.contactProjectType, source: project.contactSource }, hash: '#form-section' }"
        secondary-label="看其他案例"
        secondary-to="/cases"
      />
    </template>

    <section v-else class="section">
      <div class="wrap">
        <div class="not-found-box">
          <div class="not-found-box__code">404</div>
          <h1>暂时找不到这个案例</h1>
          <p>链接可能已更新，你可以返回案例目录查看全部项目。</p>
          <div class="hero-actions">
            <RouterLink class="btn btn--primary" to="/cases">返回全部案例</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <SiteFooter text="纳启字节信息技术工作室 · 项目案例复盘" />
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import ImageLightbox from '../components/ImageLightbox.vue'
import ContactCta from '../components/ContactCta.vue'
import { getCaseBySlug } from '../data/cases'

const route = useRoute()
const project = computed(() => getCaseBySlug(route.params.slug))
const hasPortraitModules = computed(() => Boolean(project.value?.modules?.some((m) => m.portrait)))
</script>
