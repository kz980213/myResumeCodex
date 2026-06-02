<template>
  <article class="project-card plain-card">
    <div class="project-top">
      <span class="project-index">{{ String(project.id).padStart(2, '0') }}</span>
      <h2>{{ project.title }}</h2>
      <span :class="['pill-badge', badgeClass]">{{ project.category }}</span>
    </div>
    <p class="project-desc">{{ project.description }}</p>
    <div class="project-row">
      <strong>技术栈</strong>
      <div class="tag-list">
        <span v-for="tech in project.techs" :key="tech" class="mini-tag">{{ tech }}</span>
      </div>
    </div>
    <div class="divider"></div>
    <div class="project-row">
      <strong>项目亮点</strong>
      <ul class="check-list">
        <li v-for="item in project.highlights" :key="item">{{ item }}</li>
      </ul>
    </div>
    <div class="project-result">
      <strong>项目结果</strong>
      <p>{{ project.result }}</p>
    </div>
    <RouterLink class="detail-button" :to="`/projects/${project.slug}`">查看详情 <span>→</span></RouterLink>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Project } from '../../types/project';

const props = defineProps<{ project: Project }>();

const badgeClass = computed(() => {
  if (props.project.category === 'AI 应用') return 'green';
  if (props.project.category === '企业系统') return 'purple';
  return '';
});
</script>

<style scoped>
.project-card {
  min-height: 410px;
  padding: 28px;
}

.project-top {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 16px;
}

.project-index {
  display: inline-grid;
  width: 38px;
  height: 38px;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  font-size: 18px;
  font-weight: 900;
  background: var(--color-primary);
}

h2 {
  margin: 0;
  color: var(--color-navy);
  font-size: 24px;
  line-height: 1.25;
}

.project-desc {
  min-height: 58px;
  margin: 24px 0;
  line-height: 1.8;
}

.project-row {
  display: grid;
  grid-template-columns: 58px 1fr;
  gap: 12px;
  align-items: start;
}

.project-row strong,
.project-result strong {
  color: var(--color-navy);
}

.mini-tag {
  padding: 7px 13px;
  border-radius: 7px;
  color: #465777;
  background: #f1f5fb;
}

.divider {
  height: 1px;
  margin: 18px 0;
  background: var(--color-line);
}

.project-result {
  margin-top: 18px;
}

.project-result p {
  margin: 8px 0 22px;
  line-height: 1.7;
}

.detail-button {
  display: inline-flex;
  float: right;
  min-width: 132px;
  min-height: 38px;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 1px solid var(--color-primary);
  border-radius: 7px;
  color: var(--color-primary);
  font-weight: 800;
}

@media (max-width: 620px) {
  .project-card {
    padding: 22px;
  }

  .project-top {
    grid-template-columns: auto 1fr;
  }

  .pill-badge {
    grid-column: 2;
    width: max-content;
  }

  .project-row {
    grid-template-columns: 1fr;
  }
}
</style>
