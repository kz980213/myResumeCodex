<template>
  <div class="page">
    <div class="container simple-page">
      <PageIntro :title="title" subtitle="该页面将延续当前原型风格，后续可根据新的内容或原型继续扩展。" />
      <section class="plain-card">
        <h2 class="section-title"><span class="section-icon">P</span>{{ title }}</h2>
        <p>当前实现优先完成首页、项目经历页、技能栈页、项目详情页和联系页。此页面先保留同风格入口，避免导航跳转空白。</p>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import PageIntro from '../components/common/PageIntro.vue';

const route = useRoute();
const title = computed(() => String(route.meta.title ?? '页面'));
</script>

<style scoped>
.simple-page section {
  padding: 30px;
}

.simple-page p {
  line-height: 1.8;
}
</style>
