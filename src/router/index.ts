import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import ProjectsView from '../views/ProjectsView.vue';
import ProjectDetailView from '../views/ProjectDetailView.vue';
import SkillsView from '../views/SkillsView.vue';
import ContactView from '../views/ContactView.vue';
import SimplePageView from '../views/SimplePageView.vue';

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/projects', name: 'projects', component: ProjectsView },
    { path: '/projects/:slug', name: 'project-detail', component: ProjectDetailView },
    { path: '/skills', name: 'skills', component: SkillsView },
    { path: '/about', name: 'about', component: SimplePageView, meta: { title: '关于我' } },
    { path: '/articles', name: 'articles', component: SimplePageView, meta: { title: '技术文章' } },
    { path: '/contact', name: 'contact', component: ContactView },
  ],
});

export default router;
