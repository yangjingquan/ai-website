<template>
  <main class="site" id="site" tabindex="-1">
    <SiteNav />
    <section class="section">
      <div class="wrap">
        <div class="not-found-box">
          <div class="not-found-box__code">404</div>
          <h1>这个页面暂时不存在</h1>
          <p>页面可能已整理归并或链接有误。你可以直接返回首页、查看交付案例，或进入联系页面沟通需求。</p>
          <div class="hero-actions">
            <RouterLink class="btn btn--primary" to="/">返回首页</RouterLink>
            <RouterLink class="btn btn--secondary" to="/cases">查看项目案例</RouterLink>
            <RouterLink class="btn btn--ghost" to="/services">查看服务范围</RouterLink>
          </div>
        </div>
      </div>
    </section>
    <SiteFooter text="纳启字节信息技术工作室" />
  </main>
</template>

<script setup>
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
</script>
