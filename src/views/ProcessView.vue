<template>
  <main class="site" id="site" tabindex="-1">
    <SiteNav />

    <section class="page-hero" aria-labelledby="process-title">
      <div class="wrap">
        <div class="page-hero__grid">
          <div>
            <div class="kicker">PROCESS · 合作与交付流程</div>
            <h1 id="process-title">每一步先看清产出物，确认无误再往下推进。</h1>
            <p class="page-hero__lead">
              软件定制最怕“闷头做两个月，交付出来完全不是想要的样子”。我把合作拆成 6 个透明节点，每个节点都有可查看、可测试的实际成果，把返工风险消化在动代码之前。
            </p>
            <div class="hero-actions">
              <RouterLink class="btn btn--primary" to="/contact#form-section">预约第一步需求沟通</RouterLink>
              <RouterLink class="btn btn--secondary" to="/pricing">查看分期付款节点</RouterLink>
            </div>
          </div>

          <aside class="summary-box" aria-label="流程要点">
            <div class="summary-box__label">DELIVERY RHYTHM</div>
            <div class="summary-box__title">小步确认 · 测试环境可见</div>
            <p class="summary-box__desc">不靠口头汇报“进度 80%”，而是通过原型稿、测试链接和阶段验收清单同步进展。</p>
            <dl class="summary-kv">
              <div class="summary-kv__row">
                <dt>确认机制</dt>
                <dd>范围 → 原型 → 核心演示 → 上线验收</dd>
              </div>
              <div class="summary-kv__row">
                <dt>交付资产</dt>
                <dd>生产系统、源码、迁移脚本、操作手册</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>

    <!-- 6 Clear Delivery Stages -->
    <section class="section" aria-labelledby="stages-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">01 / SIX STAGES</div>
            <h2 id="stages-title" class="section-title">从想法到上线的 6 个阶段</h2>
          </div>
          <p class="section-subtitle">每个阶段写清你需要配合的资料与我这边交付的成果，上一阶段确认后再进入下一阶段。</p>
        </div>

        <div class="stage-list">
          <article class="stage-item">
            <div class="stage-item__head">
              <span class="stage-item__num">STAGE 01</span>
              <h3>需求初诊与首期边界</h3>
            </div>
            <div class="stage-item__meta">
              <div><strong>你需要准备：</strong>一句话业务目标、涉及岗位角色、现有 Excel 或参考系统截图。</div>
              <div><strong>阶段产出：</strong>首期功能清单、不包含范围说明、初步排期与报价单。</div>
            </div>
          </article>

          <article class="stage-item">
            <div class="stage-item__head">
              <span class="stage-item__num">STAGE 02</span>
              <h3>原型结构与数据流确认</h3>
            </div>
            <div class="stage-item__meta">
              <div><strong>你需要准备：</strong>确认具体业务规则（价格、审批人、退货/退款口径、权限隔离）。</div>
              <div><strong>阶段产出：</strong>关键页面路径、核心表单字段、订单/单据状态流转图。</div>
            </div>
          </article>

          <article class="stage-item">
            <div class="stage-item__head">
              <span class="stage-item__num">STAGE 03</span>
              <h3>界面规范与数据库建模</h3>
            </div>
            <div class="stage-item__meta">
              <div><strong>你需要准备：</strong>品牌 Logo、基础视觉偏好，以及第三方平台账号（微信/支付/服务器）。</div>
              <div><strong>阶段产出：</strong>界面风格规范、核心数据表设计、接口协议与版本迁移基线。</div>
            </div>
          </article>

          <article class="stage-item">
            <div class="stage-item__head">
              <span class="stage-item__num">STAGE 04</span>
              <h3>前后端分模块开发联调</h3>
            </div>
            <div class="stage-item__meta">
              <div><strong>你需要准备：</strong>在核心模块演示时及时体验并集中给出调整反馈。</div>
              <div><strong>阶段产出：</strong>可实际点击操作的测试环境版本、自动化测试覆盖与接口联调。</div>
            </div>
          </article>

          <article class="stage-item">
            <div class="stage-item__head">
              <span class="stage-item__num">STAGE 05</span>
              <h3>主流程验收与集中修复</h3>
            </div>
            <div class="stage-item__meta">
              <div><strong>你需要准备：</strong>安排业务一线同事用真实场景跑一遍下单、审批、入出库与对账。</div>
              <div><strong>阶段产出：</strong>问题清单记录、上线前集中修复与最终验收确认。</div>
            </div>
          </article>

          <article class="stage-item">
            <div class="stage-item__head">
              <span class="stage-item__num">STAGE 06</span>
              <h3>生产部署、交接与维护</h3>
            </div>
            <div class="stage-item__meta">
              <div><strong>你需要准备：</strong>域名备案、服务器与发布权限（可全程远程协助办理）。</div>
              <div><strong>阶段产出：</strong>生产环境部署、HTTPS 与数据备份策略、源码/文档交接及后续维护。</div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Responsibilities & Collaboration Rules -->
    <section class="section section--surface" aria-labelledby="rules-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="kicker">02 / WORKING RULES</div>
            <h2 id="rules-title" class="section-title">变更、验收与交接规则提前说透</h2>
          </div>
          <p class="section-subtitle">项目顺不顺，往往取决于双方有没有把最容易产生摩擦的 4 件事事先约定清楚。</p>
        </div>

        <div class="rules-grid">
          <article class="rule-tile">
            <h3>需求变更怎么处理？</h3>
            <p>页面文字、按钮文案或局部样式微调在阶段内直接配合优化；涉及核心流程改变、新增角色/端或数据库大改动的，先书面说明工期和费用影响，确认后再改。</p>
            <small>原则：小调顺手改，大改先确认影响</small>
          </article>

          <article class="rule-tile">
            <h3>怎么避免反复零散返工？</h3>
            <p>每个里程碑提供测试环境后，建议客户侧由一位指定对接人汇总意见后集中反馈，避免多人各提一套互相矛盾的修改指令。</p>
            <small>原则：单点对接，按清单闭环验收</small>
          </article>

          <article class="rule-tile">
            <h3>资质与资料延迟怎么办？</h3>
            <p>小程序认证、微信支付商户号、域名备案或业务资料延迟提供时，开发排期按实际等待天数顺延并同步记录，不影响双方信任。</p>
            <small>原则：立项初期同步提醒提前办资质</small>
          </article>

          <article class="rule-tile">
            <h3>上线后的维护怎么划分？</h3>
            <p>严格区分“原有功能缺陷”与“新增业务需求”：质保期内属于约定范围内的程序缺陷免费修复；新模块或外部平台改版适配按需评估迭代。</p>
            <small>原则：缺陷兜底，新需求透明报价</small>
          </article>
        </div>
      </div>
    </section>

    <ContactCta
      title="想先看你的项目大概需要几周、分哪几个阶段交付？"
      description="简单发来业务场景和期望上线节点，我会先帮你拆出一份清晰的首期排期建议。"
    />

    <SiteFooter text="纳启字节信息技术工作室 · 合作流程" />
  </main>
</template>

<script setup>
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import ContactCta from '../components/ContactCta.vue'
</script>
