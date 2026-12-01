<template>
  <footer class="footer">
    <div class="wrap">
      <div class="footer__top">
        <div class="footer__brand">
          <strong>{{ studioProfile.legalName }}</strong>
          <p>{{ studioProfile.founder }}主理 · 11 年全栈研发 · 商业系统定制与存量改造（{{ studioProfile.city }}）</p>
        </div>
        <nav class="footer__nav" aria-label="页脚导航">
          <RouterLink to="/cases">项目案例</RouterLink>
          <RouterLink to="/services">服务范围</RouterLink>
          <RouterLink to="/pricing">报价方式</RouterLink>
          <RouterLink to="/process">合作流程</RouterLink>
          <RouterLink to="/about">关于工作室</RouterLink>
          <RouterLink to="/contact">联系评估</RouterLink>
        </nav>
      </div>
      <div class="footer__bottom">
        <span>{{ text || studioProfile.legalName }}</span>
        <div class="footer__legal">
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">{{ studioProfile.icp }}</a>
          <RouterLink to="/privacy">隐私与服务说明</RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { studioProfile } from '../data/studio'

defineProps({
  text: {
    type: String,
    default: ''
  }
})
</script>
