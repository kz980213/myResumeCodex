<template>
  <div class="page home-page">
    <section class="container hero">
      <div class="hero-copy">
        <h1>{{ profile.name }}</h1>
        <h2>{{ profile.role }} / <span>{{ profile.direction }}</span></h2>
        <p>{{ profile.summary }}</p>
        <div class="tag-list hero-tags">
          <TechTag v-for="tag in profile.tags" :key="tag" :label="tag" :icon="iconFor(tag)" />
        </div>
        <div class="hero-actions">
          <RouterLink class="btn btn-primary" to="/projects">查看项目经历 <span>→</span></RouterLink>
          <RouterLink class="btn btn-outline" to="/contact">下载 PDF 简历</RouterLink>
        </div>
      </div>

      <div class="metrics card">
        <div v-for="metric in metrics" :key="metric.label" class="metric-item">
          <span class="metric-icon">{{ metric.icon }}</span>
          <strong>{{ metric.value }}</strong>
          <p>{{ metric.label }}</p>
        </div>
      </div>
    </section>

    <section class="container quick-grid">
      <article class="plain-card about-card">
        <h2 class="section-title"><span class="section-icon">U</span>关于我 <RouterLink to="/about">更多 →</RouterLink></h2>
        <p>专注前端开发与 AI 应用落地，擅长 Vue 生态与 TypeScript 工程化开发，具备企业级系统从 0 到 1 的落地经验。</p>
        <ul class="check-list">
          <li><strong>前端开发经验</strong> 熟悉 Vue3 + TypeScript，组件化与工程化实践</li>
          <li><strong>企业系统经验</strong> 复杂表单、权限控制、流程审批、数据可视化</li>
          <li><strong>集成与协作</strong> 对接多种 API 与第三方服务，保障系统稳定高效</li>
          <li><strong>AI 应用实践</strong> 基于 FastAPI、SSE、LLM API 构建智能应用</li>
        </ul>
      </article>

      <article class="plain-card skills-preview">
        <h2 class="section-title"><span class="section-icon">S</span>技能栈 <RouterLink to="/skills">更多 →</RouterLink></h2>
        <div v-for="row in skillPreview" :key="row.title" class="skill-row">
          <strong>{{ row.title }}</strong>
          <div class="skill-items">
            <span v-for="item in row.items" :key="item">{{ item }}</span>
          </div>
        </div>
      </article>
    </section>

    <section class="container featured plain-card">
      <div class="featured-title">
        <h2 class="section-title"><span>★</span>精选项目</h2>
        <RouterLink to="/projects">查看全部项目 →</RouterLink>
      </div>
      <div class="featured-grid">
        <RouterLink v-for="project in featuredProjects" :key="project.slug" class="featured-card" :to="`/projects/${project.slug}`">
          <img :src="project.image" :alt="project.title" />
          <div>
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <div class="tag-list">
              <span v-for="tech in project.techs.slice(0, 4)" :key="tech" class="mini-tag">{{ tech }}</span>
            </div>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import TechTag from '../components/common/TechTag.vue';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

const metrics = [
  { icon: 'C', value: '4', label: '年前端经验' },
  { icon: 'M', value: '10+', label: '企业业务模块' },
  { icon: 'AI', value: 'AI', label: '应用开发实践中' },
  { icon: 'V', value: 'Vue / FastAPI / LLM', label: '' },
];

const skillPreview = [
  { title: '主力技能', items: ['Vue3', 'TypeScript', 'Pinia', 'Vite', 'Element Plus'] },
  { title: 'AI 应用实践', items: ['FastAPI', 'LLM API', 'SSE', '结构化输出', 'RAG 原型实践'] },
  { title: '工程化与工具', items: ['Git', 'Docker', 'PostgreSQL', 'Redis', 'Linux'] },
];

const featuredProjects = computed(() => projects.slice(0, 3));

const iconFor = (tag: string) => tag.slice(0, 2).toUpperCase();
</script>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.2fr 0.86fr;
  gap: 68px;
  align-items: center;
  min-height: 520px;
}

.hero-copy h1 {
  margin: 0 0 14px;
  color: var(--color-navy);
  font-size: clamp(64px, 9vw, 90px);
  font-weight: 900;
  line-height: 1;
}

.hero-copy h2 {
  margin: 0 0 20px;
  color: var(--color-navy);
  font-size: clamp(28px, 4vw, 34px);
  line-height: 1.3;
}

.hero-copy h2 span {
  color: var(--color-primary);
}

.hero-copy p {
  max-width: 610px;
  margin: 0 0 24px;
  font-size: 18px;
  line-height: 1.9;
}

.hero-tags {
  margin-bottom: 26px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 26px;
}

.metrics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 28px;
}

.metric-item {
  display: grid;
  min-height: 166px;
  place-items: center;
  padding: 22px;
  text-align: center;
}

.metric-item:nth-child(1),
.metric-item:nth-child(2) {
  border-bottom: 1px solid var(--color-line);
}

.metric-item:nth-child(1),
.metric-item:nth-child(3) {
  border-right: 1px solid var(--color-line);
}

.metric-icon {
  display: grid;
  width: 58px;
  height: 58px;
  place-items: center;
  border-radius: 50%;
  color: var(--color-primary);
  font-weight: 900;
  background: #edf4ff;
}

.metric-item strong {
  color: var(--color-navy);
  font-size: 38px;
  line-height: 1.1;
}

.metric-item p {
  margin: 0;
  color: var(--color-navy);
  font-size: 16px;
}

.quick-grid {
  display: grid;
  grid-template-columns: 0.75fr 1.25fr;
  gap: 22px;
}

.about-card,
.skills-preview,
.featured {
  padding: 26px;
}

.section-title a,
.featured-title a {
  margin-left: auto;
  color: #637296;
  font-size: 14px;
  font-weight: 700;
}

.about-card p {
  line-height: 1.8;
}

.skill-row {
  display: grid;
  grid-template-columns: 110px 1fr;
  align-items: center;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: 8px;
}

.skill-row + .skill-row {
  margin-top: 14px;
}

.skill-row strong {
  height: 100%;
  padding: 16px;
  color: var(--color-navy);
  background: #f2f5fa;
}

.skill-items {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  padding: 14px 18px;
}

.featured {
  margin-top: 22px;
}

.featured-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.featured-card {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 18px;
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--color-line);
  border-radius: 10px;
  background: #fff;
}

.featured-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border: 1px solid var(--color-line);
  border-radius: 8px;
}

.featured-card h3 {
  margin: 0 0 8px;
  color: var(--color-navy);
  font-size: 17px;
}

.featured-card p {
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 1.7;
}

.mini-tag {
  padding: 6px 12px;
  border-radius: 7px;
  color: #65718d;
  background: #f1f5fb;
}

@media (max-width: 980px) {
  .hero,
  .quick-grid,
  .featured-grid {
    grid-template-columns: 1fr;
  }

  .featured-card {
    grid-template-columns: 180px 1fr;
  }
}

@media (max-width: 620px) {
  .hero {
    gap: 30px;
    min-height: auto;
  }

  .hero-copy h1 {
    font-size: 58px;
  }

  .hero-actions {
    gap: 12px;
  }

  .metrics {
    padding: 18px;
  }

  .metric-item {
    min-height: 138px;
    padding: 12px;
  }

  .metric-item strong {
    font-size: 28px;
  }

  .skill-row,
  .featured-card {
    grid-template-columns: 1fr;
  }
}
</style>
