<template>
  <div class="page">
    <div class="container">
      <PageIntro title="简历下载 / 联系方式" subtitle="期待与优秀的团队一起探索技术，创造价值。" />

      <section class="contact-layout">
        <article class="resume-card card">
          <span class="large-icon">D</span>
          <h2>下载我的简历</h2>
          <p>一份完整的个人介绍，包含技能、经验与项目经历，期待与您进一步沟通。</p>
          <div class="resume-actions">
            <a class="btn btn-primary" href="#" download>下载 PDF 简历</a>
            <a class="btn btn-outline" href="mailto:kongzheng@example.com">立即联系</a>
          </div>
          <p class="status"><span></span>{{ profile.availability }} <b>|</b> 期望城市：{{ profile.cities }}</p>
        </article>

        <div class="contact-grid">
          <article v-for="contact in contacts" :key="contact.title" class="contact-card plain-card">
            <span :class="['contact-icon', contact.tone]">{{ contact.icon }}</span>
            <h2>{{ contact.title }}</h2>
            <p>{{ contact.value }}</p>
            <button type="button">{{ contact.action }} <span>↗</span></button>
          </article>
        </div>
      </section>

      <section class="intent-banner plain-card">
        <span class="large-icon">I</span>
        <div>
          <h2>欢迎交流前端开发、AI 应用开发、企业项目实践</h2>
          <p>我关注技术创新与工程落地，擅长将复杂需求转化为高质量、可维护的产品方案。无论是技术探讨、项目合作，还是团队协作机会，期待与您连接。</p>
        </div>
        <div class="tag-list">
          <TechTag label="前端开发" icon="V" />
          <TechTag label="AI 应用开发" icon="AI" />
          <TechTag label="大模型应用" icon="LL" />
          <TechTag label="企业项目实践" icon="E" />
        </div>
      </section>

      <p class="recruit-text">
        如果你正在招聘<span>前端开发工程师</span>、<span>AI 应用开发工程师</span>或<span>大模型应用开发方向岗位</span>，欢迎联系我。
      </p>
    </div>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import AppFooter from '../components/common/AppFooter.vue';
import PageIntro from '../components/common/PageIntro.vue';
import TechTag from '../components/common/TechTag.vue';
import { contacts } from '../data/contacts';
import { profile } from '../data/profile';
</script>

<style scoped>
.contact-layout {
  display: grid;
  grid-template-columns: 0.78fr 1fr;
  gap: 34px;
}

.resume-card {
  padding: 34px;
}

.large-icon {
  display: grid;
  width: 76px;
  height: 76px;
  place-items: center;
  border-radius: 50%;
  color: var(--color-primary);
  font-size: 28px;
  font-weight: 900;
  background: #eef4ff;
}

.resume-card h2,
.contact-card h2,
.intent-banner h2 {
  margin: 24px 0 12px;
  color: var(--color-navy);
}

.resume-card p,
.contact-card p,
.intent-banner p {
  line-height: 1.8;
}

.resume-actions {
  display: grid;
  gap: 16px;
  margin: 34px 0;
}

.status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  color: #647292;
  font-size: 14px;
}

.status span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #18ba65;
}

.status b {
  color: #ccd5e5;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.contact-card {
  padding: 28px;
}

.contact-icon {
  display: grid;
  width: 62px;
  height: 62px;
  place-items: center;
  border-radius: 50%;
  color: var(--tone);
  font-weight: 900;
  background: color-mix(in srgb, var(--tone) 12%, white);
}

.blue {
  --tone: #0f57ff;
}

.purple {
  --tone: #7a45e8;
}

.green,
.mint {
  --tone: #16b56f;
}

.contact-card button {
  display: inline-flex;
  min-height: 34px;
  align-items: center;
  gap: 8px;
  padding: 0 14px;
  border: 1px solid var(--color-line);
  border-radius: 7px;
  color: var(--color-primary);
  background: #fff;
  cursor: pointer;
  font-weight: 700;
}

.intent-banner {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 24px;
  align-items: center;
  margin-top: 34px;
  padding: 26px;
}

.intent-banner h2 {
  margin-top: 0;
}

.recruit-text {
  margin: 34px 0 0;
  color: var(--color-navy);
  text-align: center;
  font-size: 18px;
  font-weight: 700;
}

.recruit-text span {
  color: var(--color-primary);
}

@media (max-width: 980px) {
  .contact-layout,
  .intent-banner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .resume-card,
  .contact-card,
  .intent-banner {
    padding: 22px;
  }
}
</style>
