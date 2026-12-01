<template>
  <main class="site" id="site" tabindex="-1">
    <SiteNav />

    <!-- Hero with Authentic Founder Identity -->
    <section class="page-hero" aria-labelledby="about-title">
      <div class="wrap">
        <div class="page-hero__grid">
          <div>
            <div class="kicker">ABOUT STUDIO · 主理人与工作室</div>
            <h1 id="about-title">没有销售传话，直接和 11 年一线全栈工程师聊业务。</h1>
            <p class="page-hero__lead">
              纳启字节信息技术工作室由杨井泉主理，常驻沈阳、支持全国远程协作。过去 11 年里，我做过腾讯外派与 5 年 PHP 业务迭代，带队做过服务 20+ 银行的高并发营销系统，也主导过日均十万级出入金的 CRM 与风控平台。现在把这些企业级工程经验带给中小企业，做真正稳定能用、代码可交接的系统。
            </p>
            <div class="hero-actions">
              <RouterLink class="btn btn--primary" to="/contact#form-section">直接联系杨井泉</RouterLink>
              <RouterLink class="btn btn--secondary" to="/cases">看独立研发的 4 套系统</RouterLink>
            </div>
          </div>

          <aside class="founder-card" aria-label="主理人信息">
            <div class="founder-card__top">
              <div class="founder-card__monogram" aria-hidden="true">杨</div>
              <div>
                <strong>{{ studioProfile.founder }}</strong>
                <span>{{ studioProfile.founderRole }}</span>
              </div>
            </div>
            <dl class="summary-kv">
              <div class="summary-kv__row">
                <dt>从业年限</dt>
                <dd>11 年（2015 起 · 软件工程本科）</dd>
              </div>
              <div class="summary-kv__row">
                <dt>常驻地点</dt>
                <dd>{{ studioProfile.city }}</dd>
              </div>
              <div class="summary-kv__row">
                <dt>核心方向</dt>
                <dd>交易系统 · ERP/CRM · AI 知识库 · 老系统改造</dd>
              </div>
              <div class="summary-kv__row">
                <dt>工作方式</dt>
                <dd>主程直连 · 分阶段验收 · 源码可交接</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>

    <!-- Authentic 11-Year Engineering Career Timeline -->
    <section class="section" aria-labelledby="experience-title">
      <div class="wrap">
        <div class="editorial-split">
          <div class="editorial-split__lead">
            <div class="kicker">01 / TRACK RECORD</div>
            <h2 id="experience-title">11 年实战经历，从老系统到金融级高并发</h2>
            <p>
              经历过小团队快速上线，也扛过银行级高并发与复杂资金对账。正因为踩过足够多的生产环境坑，在给客户做系统时更知道哪些地方必须提前兜底。
            </p>
          </div>

          <div class="timeline">
            <article v-for="item in studioProfile.careerTimeline" :key="item.period" class="timeline-item">
              <span class="timeline-item__period">{{ item.period }}</span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.detail }}</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- Engineering Principles -->
    <section class="section section--surface" aria-labelledby="principles-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">02 / PRINCIPLES</div>
            <h2 id="principles-title" class="section-title">交付每个项目坚持的 3 条工程底线</h2>
          </div>
          <p class="section-subtitle">系统能写出来只是第一步，上线半年后业务变了还能稳稳改得动，才算合格。</p>
        </div>

        <div class="principles-grid">
          <article v-for="item in studioProfile.principles" :key="item.index" class="principle-card">
            <span>{{ item.index }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Technical Depth Table -->
    <section class="section" aria-labelledby="stack-title">
      <div class="wrap">
        <div class="editorial-split">
          <div class="editorial-split__lead">
            <div class="kicker">03 / TECH STACK</div>
            <h2 id="stack-title">全栈技术栈与工程习惯</h2>
            <p>不盲目追新，按业务复杂度、预算和后续团队维护成本选最稳妥的成熟方案。</p>
          </div>

          <dl class="spec-table">
            <div v-for="row in studioProfile.techStack" :key="row.group" class="spec-table__row">
              <dt>{{ row.group }}</dt>
              <dd>{{ row.items }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Compact Links to 4 Real Cases -->
    <section class="section section--subtle" aria-labelledby="about-cases-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">04 / VERIFIABLE WORK</div>
            <h2 id="about-cases-title" class="section-title">纸上谈兵不如看真实上线作品</h2>
          </div>
          <p class="section-subtitle">点击查看 4 套代表系统的真实界面与架构复盘。</p>
        </div>

        <div class="cases-grid cases-grid--two">
          <article v-for="project in caseCatalog" :key="project.slug" class="case-card">
            <RouterLink :to="`/cases/${project.slug}`">
              <CaseCover :project="project" />
            </RouterLink>
            <div class="case-card__body">
              <div class="case-meta-row">
                <span v-if="project.demoUrl" class="live-badge">{{ project.status }}</span>
                <span v-else class="meta-pill">{{ project.status }}</span>
                <span class="meta-pill">{{ project.category }}</span>
              </div>
              <h3><RouterLink :to="`/cases/${project.slug}`">{{ project.name }}</RouterLink></h3>
              <p class="case-card__tagline">{{ project.tagline }}</p>
              <div class="case-card__foot">
                <RouterLink class="text-link" :to="`/cases/${project.slug}`">查看复盘 →</RouterLink>
                <a
                  v-if="project.demoUrl"
                  class="text-link"
                  :href="project.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ project.demoLabel || '访问入口' }} ↗
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <ContactCta
      title="如果你正想找一位靠谱、能长期打交道的技术伙伴，欢迎加微信聊聊。"
      description="无论是新建业务系统、梳理老系统技术债，还是评估企业 AI 落地可行性，都可以直接发消息给我。"
    />

    <SiteFooter text="纳启字节信息技术工作室 · 关于工作室" />
  </main>
</template>

<script setup>
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import CaseCover from '../components/CaseCover.vue'
import ContactCta from '../components/ContactCta.vue'
import { caseCatalog } from '../data/cases'
import { studioProfile } from '../data/studio'
</script>
