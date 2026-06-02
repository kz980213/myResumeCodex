<template>
  <article class="info-panel plain-card">
    <h2 class="section-title"><span class="section-icon">{{ icon }}</span>{{ title }}</h2>
    <slot></slot>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  icon: string;
}>();
</script>

<style scoped>
.info-panel {
  min-width: 0;
  padding: 20px;
}

.info-panel :deep(p) {
  line-height: 1.8;
}
</style>
