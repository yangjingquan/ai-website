<template>
  <div class="case-cover" :class="`case-cover--${project.coverType || 'desktop'}`">
    <template v-if="project.coverType === 'mobile-pair' && project.coverImages?.length">
      <div v-for="(img, idx) in project.coverImages" :key="img" class="phone-shot">
        <img :src="img" :alt="`${project.name}界面截图 ${idx + 1}`" loading="lazy" />
      </div>
    </template>

    <template v-else-if="project.coverType === 'composite'">
      <img :src="project.cover" :alt="project.shareImageAlt || `${project.name}界面总览`" loading="lazy" />
    </template>

    <template v-else>
      <div class="browser-frame">
        <div class="browser-frame__bar">
          <span class="browser-frame__dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="browser-frame__url">{{ displayHost }}</span>
        </div>
        <div class="browser-frame__body">
          <img :src="project.cover" :alt="project.shareImageAlt || `${project.name}系统界面`" loading="lazy" />
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  project: {
    type: Object,
    required: true
  }
})

const displayHost = computed(() => {
  if (!props.project.demoUrl) return props.project.shortName
  try {
    return new URL(props.project.demoUrl).host
  } catch {
    return props.project.shortName
  }
})
</script>
