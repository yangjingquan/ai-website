<template>
  <header class="site-header">
    <div class="wrap">
      <nav class="nav" aria-label="主导航">
        <RouterLink class="brand" to="/" aria-label="返回首页">
          <span class="brand__logo-wrap">
            <img class="brand__logo" src="/Nex.png" alt="NexByte 标志" width="78" height="39" />
          </span>
          <span class="brand__divider" aria-hidden="true"></span>
          <span class="brand__name">纳启字节工作室</span>
        </RouterLink>

        <div class="nav__links" aria-label="页面导航">
          <div class="nav-dropdown" :class="{ open: caseMenuOpen }" @click.stop>
            <button
              class="nav__item"
              :class="{ active: isCaseRoute }"
              type="button"
              :aria-expanded="caseMenuOpen"
              aria-haspopup="true"
              @click="toggleCaseMenu"
            >
              <span>项目案例</span>
              <span class="nav-dropdown__chevron" aria-hidden="true">▾</span>
            </button>
            <div v-if="caseMenuOpen" class="nav-dropdown__menu" role="menu">
              <RouterLink class="nav-dropdown__all" to="/cases" role="menuitem" @click="closeMenus">
                <span>全部 4 个交付案例</span>
                <span aria-hidden="true">→</span>
              </RouterLink>
              <RouterLink
                v-for="item in caseCatalog"
                :key="item.slug"
                class="nav-dropdown__link"
                :to="`/cases/${item.slug}`"
                role="menuitem"
                @click="closeMenus"
              >
                <strong>{{ item.shortName }}</strong>
                <small>{{ item.category }} · {{ item.status }}</small>
              </RouterLink>
            </div>
          </div>

          <RouterLink class="nav__item" to="/services" active-class="active">服务范围</RouterLink>
          <RouterLink class="nav__item" to="/pricing" active-class="active">报价方式</RouterLink>
          <RouterLink class="nav__item" to="/process" active-class="active">合作流程</RouterLink>
          <RouterLink class="nav__item" to="/about" active-class="active">关于工作室</RouterLink>
          <RouterLink class="btn btn--primary btn--sm nav__cta" to="/contact#form-section">预约需求评估</RouterLink>
        </div>

        <button
          class="nav-toggle"
          type="button"
          :aria-expanded="mobileMenuOpen"
          aria-label="切换导航菜单"
          @click.stop="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg v-if="!mobileMenuOpen" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M2.5 4.5H15.5M2.5 9H15.5M2.5 13.5H15.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
          <svg v-else width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
        </button>
      </nav>

      <div class="nav-mobile" :class="{ open: mobileMenuOpen }">
        <div class="nav-mobile__list">
          <RouterLink class="nav-mobile__link" to="/cases" active-class="active" @click="closeMenus">项目案例</RouterLink>
          <RouterLink class="nav-mobile__link" to="/services" active-class="active" @click="closeMenus">服务范围</RouterLink>
          <RouterLink class="nav-mobile__link" to="/pricing" active-class="active" @click="closeMenus">报价方式</RouterLink>
          <RouterLink class="nav-mobile__link" to="/process" active-class="active" @click="closeMenus">合作流程</RouterLink>
          <RouterLink class="nav-mobile__link" to="/about" active-class="active" @click="closeMenus">关于工作室</RouterLink>
        </div>
        <RouterLink class="btn btn--primary nav-mobile__cta" to="/contact#form-section" @click="closeMenus">预约需求评估</RouterLink>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { caseCatalog } from '../data/cases'

const route = useRoute()
const caseMenuOpen = ref(false)
const mobileMenuOpen = ref(false)
const isCaseRoute = computed(() => route.path === '/cases' || route.path.startsWith('/cases/'))

function toggleCaseMenu() {
  caseMenuOpen.value = !caseMenuOpen.value
}

function closeMenus() {
  caseMenuOpen.value = false
  mobileMenuOpen.value = false
}

function handleKeydown(event) {
  if (event.key === 'Escape') closeMenus()
}

onMounted(() => {
  document.addEventListener('click', closeMenus)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', closeMenus)
  document.removeEventListener('keydown', handleKeydown)
})

watch(() => route.path, closeMenus)
</script>
