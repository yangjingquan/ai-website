<template>
  <figure class="wechat-qr" :class="{ 'wechat-qr--vertical': vertical, 'wechat-qr--large': large }">
    <img class="wechat-qr__img" src="/wechat-qr.png" alt="杨井泉微信二维码，扫码添加好友咨询项目" loading="lazy" />
    <figcaption class="wechat-qr__copy">
      <strong>微信直接联系杨井泉</strong>
      <span>{{ hint }}</span>
    </figcaption>
  </figure>
</template>

<script setup>
defineProps({
  vertical: { type: Boolean, default: false },
  large: { type: Boolean, default: false },
  hint: { type: String, default: '扫码加微信，备注“项目咨询”' }
})
</script>
