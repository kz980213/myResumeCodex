<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink class="brand" to="/">
        <span class="brand-mark">K</span>
        <span>{{ profile.name }}</span>
      </RouterLink>

      <button class="menu-button" type="button" aria-label="切换导航" @click="isOpen = !isOpen">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav :class="['nav', { open: isOpen }]">
        <RouterLink v-for="item in navItems" :key="item.path" :to="item.path" @click="isOpen = false">
          {{ item.label }}
        </RouterLink>
      </nav>

      <RouterLink class="resume-button" to="/contact">下载简历</RouterLink>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { navItems } from '../../data/nav';
import { profile } from '../../data/profile';

const isOpen = ref(false);
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 1px solid rgba(210, 221, 238, 0.78);
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(16px);
}

.header-inner {
  display: grid;
  min-height: 82px;
  grid-template-columns: 170px 1fr auto;
  align-items: center;
  gap: 24px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-navy);
  font-size: 24px;
  font-weight: 900;
}

.brand-mark {
  display: inline-grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border-radius: 9px;
  color: #fff;
  font-size: 20px;
  background: linear-gradient(135deg, #0058ff, #0f75ff);
}

.nav {
  display: flex;
  justify-content: center;
  gap: clamp(22px, 4vw, 54px);
}

.nav a {
  position: relative;
  padding: 30px 0 26px;
  color: var(--color-navy);
  font-size: 16px;
  font-weight: 700;
}

.nav a.router-link-active {
  color: var(--color-primary);
}

.nav a.router-link-active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 18px;
  height: 3px;
  border-radius: 999px;
  background: var(--color-primary);
}

.resume-button {
  display: inline-flex;
  min-height: 46px;
  align-items: center;
  justify-content: center;
  padding: 0 26px;
  border-radius: 8px;
  color: #fff;
  font-weight: 800;
  background: var(--color-primary);
  box-shadow: 0 12px 24px rgba(15, 87, 255, 0.2);
}

.menu-button {
  display: none;
  width: 42px;
  height: 42px;
  margin-left: auto;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  background: #fff;
}

.menu-button span {
  display: block;
  width: 18px;
  height: 2px;
  margin: 4px auto;
  background: var(--color-navy);
}

@media (max-width: 900px) {
  .header-inner {
    grid-template-columns: 1fr auto auto;
  }

  .menu-button {
    display: block;
  }

  .nav {
    position: absolute;
    top: 82px;
    left: 14px;
    right: 14px;
    display: none;
    grid-template-columns: 1fr 1fr;
    gap: 0;
    padding: 12px;
    border: 1px solid var(--color-line);
    border-radius: 12px;
    background: #fff;
    box-shadow: var(--shadow-card);
  }

  .nav.open {
    display: grid;
  }

  .nav a {
    padding: 14px;
  }

  .nav a.router-link-active::after {
    left: 14px;
    right: auto;
    bottom: 8px;
    width: 34px;
  }
}

@media (max-width: 560px) {
  .header-inner {
    min-height: 72px;
    gap: 10px;
  }

  .brand {
    font-size: 21px;
  }

  .brand-mark {
    width: 29px;
    height: 29px;
  }

  .resume-button {
    min-height: 40px;
    padding: 0 14px;
    font-size: 14px;
  }

  .nav {
    top: 72px;
  }
}
</style>
