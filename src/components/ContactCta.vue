<template>
  <section class="cta-section" id="contact">
    <div class="wrap">
      <div class="cta-panel">
        <div>
          <h2>{{ title }}</h2>
          <p class="cta-panel__desc">{{ description }}</p>

          <div v-if="shortcuts.length" class="cta-shortcuts" aria-label="快捷选择业务方向">
            <RouterLink
              v-for="item in shortcuts"
              :key="item.label"
              class="cta-shortcut"
              :to="{ path: '/contact', query: { projectType: item.projectType, source: item.source }, hash: '#form-section' }"
            >
              {{ item.label }} →
            </RouterLink>
          </div>

          <div class="cta-panel__actions">
            <RouterLink class="btn btn--light" :to="primaryTo">{{ primaryLabel }}</RouterLink>
            <RouterLink v-if="secondaryTo" class="btn btn--ghost" style="color:#e4e4e7;border-color:rgba(255,255,255,0.22);" :to="secondaryTo">
              {{ secondaryLabel }}
            </RouterLink>
          </div>
        </div>

        <div class="cta-contact-card">
          <WechatQr />
          <div class="copy-line">
            <strong>{{ studioProfile.phone }}</strong>
            <button class="copy-btn" type="button" @click="copyText(studioProfile.phone, 'phone')">
              {{ copied === 'phone' ? '已复制' : '复制手机' }}
            </button>
          </div>
          <div class="copy-line" style="margin-top:0;">
            <strong>{{ studioProfile.email }}</strong>
            <button class="copy-btn" type="button" @click="copyText(studioProfile.email, 'email')">
              {{ copied === 'email' ? '已复制' : '复制邮箱' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import WechatQr from './WechatQr.vue'
import { studioProfile } from '../data/studio'

defineProps({
  title: {
    type: String,
    default: '说说你现在最卡业务的一个环节，我先帮你判断首期怎么做最划算。'
  },
  description: {
    type: String,
    default: '不需要准备完整需求文档。发一段业务说明、现有表格或旧系统截图，我会先给出首期闭环建议与大致排期。'
  },
  primaryLabel: {
    type: String,
    default: '填写 30 秒需求评估'
  },
  primaryTo: {
    type: [String, Object],
    default: '/contact#form-section'
  },
  secondaryLabel: {
    type: String,
    default: ''
  },
  secondaryTo: {
    type: [String, Object],
    default: ''
  },
  shortcuts: {
    type: Array,
    default: () => []
  }
})

const copied = ref('')
let timer = null

async function copyText(text, key) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = key
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = ''
    }, 1800)
  } catch {
    copied.value = ''
  }
}
</script>
