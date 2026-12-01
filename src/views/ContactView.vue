<template>
  <main class="site" id="site" tabindex="-1">
    <SiteNav />

    <section class="page-hero" aria-labelledby="contact-page-title">
      <div class="wrap">
        <div class="page-hero__grid">
          <div>
            <div class="kicker">CONTACT · 联系与需求评估</div>
            <h1 id="contact-page-title">不用先写文档，直接说出最卡业务的那个环节。</h1>
            <p class="page-hero__lead">
              把现在每天最耗时、最容易出错的业务动作发给我。我会先帮你判断：是做轻量修复、搭首期闭环，还是用现有底座改造更划算。
            </p>
          </div>

          <aside class="summary-box" aria-label="沟通说明">
            <div class="summary-box__label">RESPONSE & TIMEZONE</div>
            <div class="summary-box__title">由杨井泉本人直接查看并回复</div>
            <p class="summary-box__desc">支持发截图、旧表格或参考链接。微信沟通最快，复杂文档建议发邮件。</p>
            <dl class="summary-kv">
              <div class="summary-kv__row">
                <dt>工作时区</dt>
                <dd>北京时间（UTC+8）</dd>
              </div>
              <div class="summary-kv__row">
                <dt>合作方式</dt>
                <dd>全国远程协作 / 沈阳可面聊</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>

    <!-- Main Form + Direct Contact Sidebar -->
    <section class="section" id="form-section" aria-labelledby="form-title">
      <div class="wrap">
        <div class="contact-layout">
          <div class="contact-form-card">
            <div class="kicker">30 秒提交需求</div>
            <h2 id="form-title" style="margin-top:8px;font-size:24px;font-weight:700;">描述你目前最想解决的问题</h2>
            <p style="margin-top:6px;color:var(--ink-2);font-size:14px;">先填 3 个必填项即可提交，预算、上线时间等背景资料可按需展开补充。</p>

            <aside class="form-boundary" style="margin-top:18px;" aria-label="初步沟通与付费梳理的边界">
              <div>
                <strong>初步评估（免费）</strong>
                <p>约 20 分钟沟通现状、判断是否适合合作并给出方向建议。</p>
              </div>
              <div>
                <strong>深度需求梳理包（￥2,000 起）</strong>
                <p>如需完整原型清单、数据表规划与详细排期，确认后开展。<RouterLink class="text-link" to="/pricing#packages" style="font-size:12.5px;margin-left:4px;">看说明 →</RouterLink></p>
              </div>
            </aside>

            <form class="contact-form" novalidate @submit.prevent="submitForm">
              <div class="form-row-2">
                <label class="form-field">
                  <span>称呼 <b>*</b></span>
                  <input
                    id="contact-name"
                    v-model.trim="form.name"
                    type="text"
                    autocomplete="name"
                    placeholder="例如：张先生 / 李经理"
                    required
                    :aria-invalid="touched && !form.name"
                    :aria-describedby="touched && !form.name ? 'contact-name-error' : undefined"
                  />
                  <small v-if="touched && !form.name" id="contact-name-error">请填写称呼</small>
                </label>

                <label class="form-field">
                  <span>微信 / 手机 / 邮箱 <b>*</b></span>
                  <input
                    id="contact-method"
                    v-model.trim="form.contact"
                    type="text"
                    autocomplete="off"
                    placeholder="任选一种方便联系你的方式"
                    required
                    :aria-invalid="touched && !form.contact"
                    :aria-describedby="touched && !form.contact ? 'contact-method-error' : undefined"
                  />
                  <small v-if="touched && !form.contact" id="contact-method-error">请填写至少一种联系方式</small>
                </label>
              </div>

              <label class="form-field">
                <span>当前最麻烦的业务问题 <b>*</b></span>
                <textarea
                  id="contact-message"
                  v-model.trim="form.message"
                  rows="4"
                  placeholder="例如：我们有 3 个仓库和十几家代理，现在下单和对账都在微信群与 Excel 里做，经常漏单算错账，希望先做一套能跑起来的进销存和小程序。"
                  required
                  :aria-invalid="touched && !form.message"
                  :aria-describedby="touched && !form.message ? 'contact-message-error' : undefined"
                ></textarea>
                <small v-if="touched && !form.message" id="contact-message-error">请简单描述当前最想解决的业务问题</small>
              </label>

              <!-- Progressive Disclosure for Optional Context -->
              <details class="form-extra-toggle" :open="hasPrefilledExtra">
                <summary>
                  补充更多项目背景（选填）
                  <span>方向 · 预算 · 期望时间 · 现有资料</span>
                </summary>
                <div class="form-extra-grid">
                  <label class="form-field">
                    <span>需求方向</span>
                    <select v-model="form.projectType">
                      <option value="">暂不确定 / 待沟通</option>
                      <option v-for="type in projectTypes" :key="type">{{ type }}</option>
                    </select>
                  </label>

                  <label class="form-field">
                    <span>预算范围</span>
                    <select v-model="form.budget">
                      <option value="">暂不确定</option>
                      <option>￥2,000—￥10,000</option>
                      <option>￥10,000—￥50,000</option>
                      <option>￥50,000 以上</option>
                    </select>
                  </label>

                  <label class="form-field">
                    <span>期望上线时间</span>
                    <select v-model="form.timeline">
                      <option value="">时间待定</option>
                      <option>1 个月内</option>
                      <option>1—3 个月</option>
                      <option>3 个月以上</option>
                    </select>
                  </label>

                  <label class="form-field">
                    <span>手头现有资料</span>
                    <select v-model="form.materials">
                      <option value="">暂无资料</option>
                      <option>有 Excel / 业务表格</option>
                      <option>有旧系统或接口文档</option>
                      <option>有参考产品或原型</option>
                      <option>有需求文档</option>
                    </select>
                  </label>

                  <label class="form-field" style="grid-column: 1 / -1;">
                    <span>从哪里了解到工作室</span>
                    <input
                      v-model.trim="form.source"
                      type="text"
                      maxlength="120"
                      autocomplete="off"
                      placeholder="例如：朋友推荐、搜索引擎或某个案例页"
                    />
                  </label>
                </div>
              </details>

              <label class="consent-field">
                <input
                  id="contact-consent"
                  v-model="form.consent"
                  type="checkbox"
                  required
                  :aria-invalid="touched && !form.consent"
                  :aria-describedby="touched && !form.consent ? 'contact-consent-error' : undefined"
                />
                <span>我已阅读并同意 <RouterLink to="/privacy">隐私与服务说明</RouterLink>，提交信息仅用于本次项目需求沟通。<b>*</b></span>
              </label>
              <p v-if="touched && !form.consent" id="contact-consent-error" class="form-error">请先勾选同意隐私与服务说明</p>

              <div class="form-actions">
                <button class="btn btn--primary" type="submit" :disabled="submitting">
                  {{ submitting ? '正在提交…' : '提交业务问题' }}
                </button>
              </div>

              <div v-if="submitted" class="form-success" role="status" aria-live="polite">
                已收到你的需求信息，我会尽快通过你留下的联系方式回复。如需发送表格或截图，也可以直接扫码加微信或发邮件。
              </div>

              <p v-if="submitError" class="form-error" role="alert">
                {{ submitError }} 表单内容已保留，可重试，或直接扫码加微信 / 发邮件至 {{ studioProfile.email }}。
              </p>

              <p class="form-note">
                {{ submitted ? '服务器已确认接收。' : '信息直接发送至工作室服务器，仅主理人本人查看，不向任何第三方共享。' }}
              </p>
            </form>
          </div>

          <!-- Direct Channels Sidebar -->
          <aside class="direct-sidebar" id="channels" aria-label="直接联系方式">
            <article class="direct-card">
              <div class="kicker">推荐 · 回复最快</div>
              <h3 style="margin-top:8px;">微信直接沟通</h3>
              <p>方便直接发业务表格、报错截图或参考小程序链接，通常当天回复。</p>
              <div style="margin-top:16px;">
                <WechatQr vertical large hint="扫码添加杨井泉微信（备注：项目咨询）" />
              </div>
            </article>

            <article class="direct-card">
              <h3>电话沟通</h3>
              <p>适合急需确认技术可行性、大致排期与合作方式。</p>
              <div class="copy-line">
                <strong>{{ studioProfile.phone }}</strong>
                <button class="copy-btn" type="button" @click="copyText(studioProfile.phone, 'phone')">
                  {{ copied === 'phone' ? '已复制' : '复制' }}
                </button>
              </div>
              <a class="text-link" :href="`tel:${studioProfile.phone}`" style="margin-top:10px;font-size:13px;">移动端点击拨打 →</a>
            </article>

            <article class="direct-card">
              <h3>邮箱发送资料</h3>
              <p>适合发送完整需求文档、旧系统说明、Excel 样本与参考架构。</p>
              <div class="copy-line">
                <strong>{{ studioProfile.email }}</strong>
                <button class="copy-btn" type="button" @click="copyText(studioProfile.email, 'email')">
                  {{ copied === 'email' ? '已复制' : '复制' }}
                </button>
              </div>
              <a class="text-link" :href="`mailto:${studioProfile.email}`" style="margin-top:10px;font-size:13px;">打开邮件客户端 →</a>
            </article>
          </aside>
        </div>
      </div>
    </section>

    <SiteFooter text="纳启字节信息技术工作室 · 联系与需求评估" />
  </main>
</template>

<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import WechatQr from '../components/WechatQr.vue'
import { studioProfile } from '../data/studio'

const route = useRoute()
const projectTypes = [
  '新建小程序 / APP',
  '制造 / ERP / 内部管理',
  'CRM / 客户管理',
  '电商 / 交易系统',
  'Java / PHP 老系统维护升级',
  '数据报表 / AI 自动化',
  '其他业务系统'
]

const queryText = (value) => (typeof value === 'string' ? value.trim() : '')
const requestedProjectType = queryText(route.query.projectType)
const requestedSource = queryText(route.query.source).slice(0, 120)

const form = reactive({
  name: '',
  contact: '',
  projectType: projectTypes.includes(requestedProjectType) ? requestedProjectType : '',
  source: requestedSource,
  budget: '',
  timeline: '',
  materials: '',
  message: '',
  consent: false
})

const hasPrefilledExtra = computed(() => Boolean(form.projectType || form.source))

const touched = ref(false)
const submitted = ref(false)
const submitting = ref(false)
const submitError = ref('')
const copied = ref('')
let copyTimer = null

const createIdempotencyKey = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `contact-${Date.now()}-${Math.random().toString(36).slice(2)}`
}
const idempotencyKey = ref(createIdempotencyKey())
const apiEndpoint = import.meta.env.VITE_CONTACT_API_URL || '/api/public/contact-submissions'

async function copyText(text, key) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = key
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = ''
    }, 1800)
  } catch {
    copied.value = ''
  }
}

async function submitForm() {
  touched.value = true
  submitted.value = false
  submitError.value = ''
  if (!form.name || !form.contact || !form.message || !form.consent) {
    await nextTick()
    document.querySelector('.contact-form [aria-invalid="true"]')?.focus()
    return
  }

  submitting.value = true
  try {
    const response = await fetch(apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey.value
      },
      body: JSON.stringify({
        name: form.name,
        contact: form.contact,
        project_type: form.projectType,
        source: form.source,
        budget: form.budget,
        timeline: form.timeline,
        materials: form.materials,
        message: form.message,
        consent: form.consent
      })
    })
    const result = await response.json().catch(() => null)
    if (!response.ok || result?.code !== 0) {
      throw new Error(result?.msg || result?.detail || '提交失败，请稍后重试')
    }
    submitted.value = true
    idempotencyKey.value = createIdempotencyKey()
  } catch (error) {
    submitError.value =
      error instanceof TypeError
        ? '网络连接失败，提交暂未成功。'
        : error instanceof Error
          ? error.message
          : '提交暂未成功，请稍后重试。'
  } finally {
    submitting.value = false
  }
}
</script>
