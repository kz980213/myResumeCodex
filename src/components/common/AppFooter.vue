<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <RouterLink class="footer-brand" to="/">
          <span class="brand-mark">K</span>
          <span>{{ profile.name }}</span>
        </RouterLink>
        <p>{{ profile.role }} / {{ profile.direction }}</p>
      </div>
      <div class="footer-links">
        <a href="#">GitHub</a>
        <a href="#">博客</a>
        <a href="mailto:kongzheng@example.com">邮箱</a>
      </div>
      <p>© 2024 孔政. 保留所有权利。</p>
      <button class="top-button" type="button" @click="scrollTop">↑</button>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { profile } from '../../data/profile';

const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
</script>

<style scoped>
.site-footer {
  margin-top: 44px;
  border-top: 1px solid var(--color-line);
  padding: 28px 0 30px;
}

.footer-inner {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr auto;
  align-items: center;
  gap: 24px;
  color: #627091;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-navy);
  font-size: 20px;
  font-weight: 900;
}

.brand-mark {
  display: inline-grid;
  width: 26px;
  height: 26px;
  place-items: center;
  border-radius: 7px;
  color: #fff;
  background: var(--color-primary);
}

.footer-links {
  display: flex;
  gap: 28px;
}

.top-button {
  width: 42px;
  height: 42px;
  border: 1px solid var(--color-line);
  border-radius: 50%;
  color: var(--color-primary);
  background: #fff;
  cursor: pointer;
}

@media (max-width: 780px) {
  .footer-inner {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .footer-brand,
  .footer-links {
    justify-content: center;
  }

  .top-button {
    margin: 0 auto;
  }
}
</style>
