<template>
  <span class="tech-tag">
    <span v-if="icon" class="tech-icon">{{ icon }}</span>
    {{ label }}
  </span>
</template>

<script setup lang="ts">
defineProps<{
  label: string;
  icon?: string;
}>();
</script>
