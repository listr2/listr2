<template>
  <div class="caption"><slot /></div>
</template>

<style scoped>
.caption {
  display: block;
  width: fit-content;
  max-width: 100%;
  margin: -8px auto 0;
  padding: 4px 12px;
  border-radius: 6px;
  background-color: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 20px;
  text-align: center;
}

.caption :deep(p) {
  margin: 0;
}
</style>
