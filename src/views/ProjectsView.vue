<template>
  <div class="page">
    <div class="container">
      <PageIntro title="项目经历" subtitle="以下项目覆盖企业系统与 AI 应用实践，注重工程化落地与实际问题解决。" />
      <div class="filters">
        <button
          v-for="category in categoriesWithCount"
          :key="category.value"
          :class="{ active: activeCategory === category.value }"
          type="button"
          @click="activeCategory = category.value"
        >
          {{ category.label }} <span>{{ category.count }}</span>
        </button>
      </div>
      <div class="projects-grid">
        <ProjectCard v-for="project in filteredProjects" :key="project.slug" :project="project" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import PageIntro from '../components/common/PageIntro.vue';
import ProjectCard from '../components/projects/ProjectCard.vue';
import { projectCategories, projects } from '../data/projects';

const activeCategory = ref<(typeof projectCategories)[number]['value']>('all');

const categoriesWithCount = computed(() =>
  projectCategories.map((category) => ({
    ...category,
    count: category.value === 'all' ? projects.length : projects.filter((item) => item.category === category.value).length,
  })),
);

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') return projects;
  return projects.filter((project) => project.category === activeCategory.value);
});
</script>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 26px;
}

.filters button {
  display: inline-flex;
  min-height: 38px;
  align-items: center;
  gap: 12px;
  padding: 0 18px;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  color: #45516e;
  background: #fff;
  cursor: pointer;
  font-weight: 800;
}

.filters button.active {
  border-color: var(--color-primary);
  color: #fff;
  background: var(--color-primary);
}

.projects-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 30px;
}

@media (max-width: 900px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
