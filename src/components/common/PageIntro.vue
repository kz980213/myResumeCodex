<template>
  <section class="page-intro">
    <h1 class="page-title">{{ title }}</h1>
    <p v-if="subtitle" class="page-subtitle" v-html="subtitle"></p>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  subtitle?: string;
}>();
</script>

<style scoped>
.page-intro {
  margin-bottom: 30px;
}
</style>
