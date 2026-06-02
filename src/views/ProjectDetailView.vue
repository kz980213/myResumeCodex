<template>
  <div class="page">
    <div v-if="project" class="container detail-page">
      <RouterLink class="back-link" to="/projects">← 返回项目列表</RouterLink>

      <section class="detail-hero card">
        <div>
          <div class="title-row">
            <h1>{{ project.title }}</h1>
            <span class="pill-badge purple">{{ project.category }}</span>
          </div>
          <p>{{ project.description }}</p>
          <div class="tag-list">
            <span v-for="tech in project.techs" :key="tech" class="mini-tag">{{ tech }}</span>
          </div>
          <div class="meta-bar plain-card">
            <div><strong>项目类型</strong><span>{{ project.category }}</span></div>
            <div><strong>时间</strong><span>{{ project.period }}</span></div>
            <div><strong>角色</strong><span>{{ project.role }}</span></div>
            <div><strong>GitHub</strong><a href="#">查看源码</a></div>
            <div><strong>在线预览</strong><a href="#">立即体验</a></div>
          </div>
        </div>
        <img :src="project.image" :alt="project.title" />
      </section>

      <section class="detail-grid top-grid">
        <InfoPanel title="项目背景" icon="B">
          <p>用户对实时对话体验要求提高，传统阻塞式响应无法及时反馈，影响体验。因此采用 SSE 建立流式传输，逐段返回模型输出，并确保状态与异常可控。</p>
        </InfoPanel>
        <InfoPanel title="我的职责" icon="R">
          <ul class="check-list">
            <li>负责前后端整体设计与核心功能开发</li>
            <li>设计并实现 SSE 通信方案，保障流式稳定传输</li>
            <li>封装 LLM API，统一请求与错误处理</li>
            <li>处理异常、超时与重试，优化前端状态管理</li>
          </ul>
        </InfoPanel>
        <InfoPanel title="核心功能" icon="F" class="wide-panel">
          <div class="feature-row">
            <div v-for="feature in features" :key="feature.title">
              <strong>{{ feature.title }}</strong>
              <p>{{ feature.text }}</p>
            </div>
          </div>
        </InfoPanel>
      </section>

      <section class="detail-grid middle-grid">
        <InfoPanel title="技术架构图" icon="A" class="architecture-panel">
          <div class="architecture">
            <div v-for="box in architecture" :key="box.title" class="arch-box">
              <strong>{{ box.title }}</strong>
              <span v-for="item in box.items" :key="item">{{ item }}</span>
            </div>
          </div>
          <div class="flow-labels">
            <span>请求流向</span><span>响应流向</span><span>数据流</span>
          </div>
        </InfoPanel>
        <InfoPanel title="难点与解决方案" icon="D">
          <div class="solution-list">
            <div v-for="item in solutions" :key="item.title">
              <strong>{{ item.title }}</strong>
              <p>{{ item.text }}</p>
            </div>
          </div>
        </InfoPanel>
      </section>

      <section class="detail-grid note-grid">
        <InfoPanel title="踩坑与解决方案" icon="N">
          <ul>
            <li v-for="item in pitfalls" :key="item">{{ item }}</li>
          </ul>
        </InfoPanel>
        <InfoPanel title="面试可讲点" icon="Q">
          <ul>
            <li v-for="item in interviewPoints" :key="item">{{ item }}</li>
          </ul>
        </InfoPanel>
        <InfoPanel title="项目截图" icon="P">
          <div class="screenshots">
            <img v-for="shot in screenshots" :key="shot" :src="shot" alt="项目截图" />
          </div>
        </InfoPanel>
      </section>

      <section class="detail-grid code-grid">
        <InfoPanel title="核心代码片段（后端 SSE 流式响应）" icon="C">
          <pre><code>{{ code }}</code></pre>
        </InfoPanel>
        <InfoPanel title="项目复盘" icon="S">
          <p>本项目完成了从前端输入、后端请求大模型、SSE 流式返回、前端逐段展示的完整闭环。通过该项目，我理解了 AI 应用开发中模型接口封装、流式响应、异常处理和前后端状态同步的关键问题。</p>
          <p>后续可继续扩展工具调用、文件上传、知识库检索和 RAG 能力。</p>
          <div class="tag-list">
            <span v-for="tag in ['流式响应', 'SSE', 'LLM API', '状态管理', '异常处理', '可扩展架构']" :key="tag" class="mini-tag">{{ tag }}</span>
          </div>
        </InfoPanel>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { projects } from '../data/projects';
import InfoPanel from '../components/projects/InfoPanel.vue';

const route = useRoute();
const project = computed(() => projects.find((item) => item.slug === route.params.slug) ?? projects[0]);

const features = [
  { title: '流式输出', text: '逐段展示模型返回内容' },
  { title: '模型 API 封装', text: '统一请求参数与错误包装' },
  { title: '异常处理', text: '统一错误格式与提示' },
  { title: '多轮对话', text: '上下文管理与历史记录' },
  { title: '状态管理', text: 'Loading / 连接状态管理' },
];

const architecture = [
  { title: '前端（Vue3 + TypeScript）', items: ['聊天界面', '状态管理', 'SSE 客户端'] },
  { title: '后端（FastAPI）', items: ['路由层', '业务层', 'SSE 生成器'] },
  { title: 'LLM API（大模型服务）', items: ['模型服务', 'Token 流'] },
];

const solutions = [
  { title: '流式传输稳定性', text: '使用 SSE 长连接，设置心跳与自动重连机制' },
  { title: '消息状态一致性', text: '前端状态机管理消息流转，防止重复渲染' },
  { title: '超时与重试', text: '后端与 LLM API 设置超时，失败时可重试或降级' },
  { title: '首屏 loading 体验', text: '优化首屏加载与占位，流式过程持续反馈' },
];

const pitfalls = [
  'EventSource 默认只支持 GET 请求，复杂参数需要通过 query 传递或改用 fetch + ReadableStream。',
  'SSE 中断时前端需要主动关闭连接并处理重连，避免内存泄漏。',
  '后端响应需要设置正确 media_type 与编码。',
  'LLM API 异常不能直接透传给前端，需要统一错误包装。',
  '流式输出过程中需要处理 loading、空响应、超时和用户中断等边界情况。',
];

const interviewPoints = [
  '为什么选择 SSE 而不是 WebSocket？适用场景与权衡。',
  '前端如何用 EventSource 实现流式展示和状态管理？',
  '后端如何封装 LLM API，如何处理超时、重试与异常？',
  '如何设计前后端错误返回格式与一致性？',
  '如果接入 RAG / 知识库，如何扩展整体架构？',
];

const screenshots = ['/prototypes/project-detail.png', '/prototypes/home.png', '/prototypes/projects.png'];

const code = `@app.get("/chat/stream")
async def chat_stream(q: str, session_id: str):
    async def event_generator():
        try:
            async for chunk in llm_stream(q, session_id):
                data = json.dumps({"type": "token", "data": chunk})
                yield f"data: {data}\\n\\n"
            yield 'data: {"type": "done"}\\n\\n'
        except Exception as e:
            err = json.dumps({"type": "error", "message": str(e)})
            yield f"data: {err}\\n\\n"
    return EventSourceResponse(event_generator(), media_type="text/event-stream")`;
</script>

<style scoped>
.back-link {
  display: inline-flex;
  margin-bottom: 18px;
  color: var(--color-primary);
  font-weight: 700;
}

.detail-hero {
  display: grid;
  grid-template-columns: 1.2fr 0.88fr;
  gap: 28px;
  padding: 26px;
}

.title-row {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  align-items: center;
}

.title-row h1 {
  margin: 0;
  color: var(--color-navy);
  font-size: clamp(34px, 5vw, 48px);
}

.detail-hero p {
  max-width: 620px;
  line-height: 1.8;
}

.detail-hero img {
  width: 100%;
  height: 100%;
  min-height: 280px;
  object-fit: cover;
  border: 1px solid var(--color-line);
  border-radius: 12px;
}

.meta-bar {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0;
  margin-top: 26px;
  padding: 16px;
}

.meta-bar div {
  display: grid;
  gap: 8px;
  padding: 0 16px;
  border-right: 1px solid var(--color-line);
}

.meta-bar div:last-child {
  border-right: none;
}

.meta-bar strong {
  color: var(--color-navy);
}

.meta-bar a {
  color: var(--color-primary);
  font-weight: 800;
}

.detail-grid {
  display: grid;
  gap: 14px;
  margin-top: 14px;
}

.top-grid {
  grid-template-columns: 1fr 1fr 1.55fr;
}

.middle-grid {
  grid-template-columns: 1.2fr 0.85fr;
}

.note-grid {
  grid-template-columns: 1.15fr 0.85fr 1fr;
}

.code-grid {
  grid-template-columns: 1fr 1fr;
}

.feature-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
}

.feature-row div,
.solution-list div {
  padding: 14px;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  background: #fff;
}

.feature-row strong,
.solution-list strong {
  color: var(--color-navy);
}

.feature-row p,
.solution-list p {
  margin: 8px 0 0;
  line-height: 1.6;
}

.architecture {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
  overflow-x: auto;
}

.arch-box {
  position: relative;
  display: grid;
  min-width: 180px;
  gap: 10px;
  padding: 18px;
  border: 1px solid #aecaef;
  border-radius: 8px;
  text-align: center;
  background: #f4f8ff;
}

.arch-box:not(:last-child)::after {
  content: "→";
  position: absolute;
  top: 50%;
  right: -20px;
  color: var(--color-primary);
  font-size: 22px;
  font-weight: 900;
}

.arch-box span {
  padding: 10px;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: #fff;
}

.flow-labels {
  display: flex;
  justify-content: center;
  gap: 70px;
  margin-top: 16px;
  color: var(--color-muted);
  font-size: 13px;
}

ul {
  margin: 0;
  padding-left: 18px;
  line-height: 1.9;
}

.screenshots {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.screenshots img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border: 1px solid var(--color-line);
  border-radius: 8px;
}

pre {
  overflow-x: auto;
  margin: 0;
  padding: 22px;
  border-radius: 10px;
  color: #d6e4ff;
  background: #0b1731;
}

code {
  font-family: "JetBrains Mono", Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
}

.mini-tag {
  padding: 7px 13px;
  border-radius: 7px;
  color: #465777;
  background: #f1f5fb;
}

@media (max-width: 1060px) {
  .detail-hero,
  .top-grid,
  .middle-grid,
  .note-grid,
  .code-grid {
    grid-template-columns: 1fr;
  }

  .feature-row,
  .meta-bar {
    grid-template-columns: 1fr 1fr;
  }

  .meta-bar div {
    border-right: none;
    border-bottom: 1px solid var(--color-line);
    padding: 12px;
  }
}

@media (max-width: 640px) {
  .detail-hero {
    padding: 18px;
  }

  .feature-row,
  .meta-bar,
  .screenshots {
    grid-template-columns: 1fr;
  }
}
</style>
