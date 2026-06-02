<template>
  <div class="page">
    <div class="container">
      <section class="skills-hero">
        <div>
          <h1 class="page-title">技能栈</h1>
          <h2>全栈工程能力，聚焦 <span>AI 应用开发方向</span></h2>
          <p class="page-subtitle">从前端到后端，从 AI 应用开发到工程化落地，具备构建可用、可扩展、可维护产品的能力。</p>
        </div>
        <div class="legend plain-card">
          <div v-for="item in legend" :key="item.label">
            <span :class="['dot', item.className]"></span>
            <strong>{{ item.label }}</strong>
            <p>{{ item.text }}</p>
          </div>
        </div>
      </section>

      <section class="skill-groups">
        <article v-for="group in skillGroups" :key="group.id" class="skill-group plain-card">
          <div class="group-intro">
            <span :class="['group-id', colorClass(group.level)]">{{ group.id }}</span>
            <div>
              <h2>{{ group.title }}</h2>
              <p>{{ group.description }}</p>
            </div>
          </div>
          <div class="skill-chip-grid">
            <span v-for="skill in group.skills" :key="skill.name" class="skill-chip">
              <span :class="['skill-icon', colorClass(skill.level)]">{{ skill.icon }}</span>
              {{ skill.name }}
              <i :class="colorClass(skill.level)"></i>
            </span>
          </div>
        </article>
      </section>

      <section class="summary-grid plain-card">
        <div v-for="item in summaries" :key="item.title" class="summary-item">
          <span :class="['summary-icon', item.tone]">{{ item.icon }}</span>
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SkillLevel } from '../types/skill';
import { skillGroups } from '../data/skills';

const legend = [
  { label: '熟悉', text: '能够独立完成复杂任务', className: 'blue' },
  { label: '实践过', text: '项目中实际应用', className: 'green' },
  { label: '学习拓展', text: '持续学习与探索中', className: 'yellow' },
];

const summaries = [
  { icon: 'C', title: '企业级前端经验', text: '4 年 Vue 技术栈经验，构建高质量、可维护的前端系统。', tone: 'blue' },
  { icon: 'AI', title: 'AI 应用实践', text: '基于 FastAPI 与 LLM API，构建可用、可扩展的 AI 应用。', tone: 'green' },
  { icon: 'R', title: '工程化思维', text: '关注可维护性与可扩展性，打造稳定可靠的工程体系。', tone: 'purple' },
  { icon: 'B', title: '业务协作能力', text: '从需求到上线全流程参与，推动业务价值落地。', tone: 'orange' },
];

const colorClass = (level: SkillLevel) => {
  if (level === '实践过') return 'green';
  if (level === '学习拓展') return 'yellow';
  return 'blue';
};
</script>

<style scoped>
.skills-hero {
  display: grid;
  grid-template-columns: 1fr 0.86fr;
  gap: 46px;
  align-items: end;
  margin-bottom: 34px;
}

.skills-hero h2 {
  margin: 16px 0 0;
  color: var(--color-navy);
  font-size: 26px;
}

.skills-hero h2 span {
  color: var(--color-primary);
}

.legend {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 24px 32px;
}

.legend strong {
  color: var(--color-navy);
  font-size: 17px;
}

.legend p {
  margin: 8px 0 0;
  color: var(--color-muted);
  font-size: 14px;
}

.dot {
  display: inline-block;
  width: 14px;
  height: 14px;
  margin-right: 12px;
  border-radius: 50%;
}

.blue {
  --tone: #0f57ff;
}

.green {
  --tone: #16b56f;
}

.yellow {
  --tone: #f8aa15;
}

.purple {
  --tone: #7446f1;
}

.orange {
  --tone: #ff6a18;
}

.dot.blue,
.dot.green,
.dot.yellow {
  background: var(--tone);
}

.skill-groups {
  display: grid;
  gap: 14px;
}

.skill-group {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 32px;
  align-items: start;
  padding: 26px;
}

.group-intro {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.group-id {
  display: grid;
  flex: 0 0 32px;
  width: 32px;
  height: 32px;
  place-items: center;
  border-radius: 8px;
  color: #fff;
  font-size: 18px;
  font-weight: 900;
  background: var(--tone);
}

.group-intro h2 {
  margin: 0 0 14px;
  color: var(--color-navy);
  font-size: 24px;
}

.group-intro p {
  margin: 0;
  line-height: 1.8;
}

.skill-chip-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.skill-chip {
  display: inline-flex;
  min-height: 42px;
  min-width: 144px;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border: 1px solid var(--color-line);
  border-radius: 9px;
  color: #273857;
  background: #fff;
}

.skill-icon {
  display: inline-grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border-radius: 7px;
  color: #fff;
  font-size: 11px;
  font-weight: 900;
  background: var(--tone);
}

.skill-chip i {
  width: 8px;
  height: 8px;
  margin-left: auto;
  border-radius: 50%;
  background: var(--tone);
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 26px;
  padding: 28px;
}

.summary-item {
  display: flex;
  gap: 18px;
  padding-right: 18px;
  border-right: 1px solid var(--color-line);
}

.summary-item:last-child {
  border-right: none;
}

.summary-icon {
  display: grid;
  flex: 0 0 54px;
  width: 54px;
  height: 54px;
  place-items: center;
  border-radius: 14px;
  color: var(--tone);
  font-weight: 900;
  background: color-mix(in srgb, var(--tone) 10%, white);
}

.summary-item h3 {
  margin: 0 0 8px;
  color: var(--color-navy);
}

.summary-item p {
  margin: 0;
  line-height: 1.7;
}

@media (max-width: 980px) {
  .skills-hero,
  .skill-group,
  .summary-grid {
    grid-template-columns: 1fr;
  }

  .summary-item {
    border-right: none;
    border-bottom: 1px solid var(--color-line);
    padding-bottom: 18px;
  }

  .summary-item:last-child {
    border-bottom: none;
  }
}

@media (max-width: 640px) {
  .legend {
    grid-template-columns: 1fr;
  }

  .skill-chip {
    width: 100%;
  }
}
</style>
