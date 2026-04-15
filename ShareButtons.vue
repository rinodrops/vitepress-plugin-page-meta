<script setup>
import { ref } from 'vue'
import { useData } from 'vitepress'

const props = defineProps({
  bordered: { type: Boolean, default: true }
})

const { page } = useData()
const copied = ref(false)

let resetTimer = null

function printPage() {
  window.print()
}

function copyToClipboard() {
  if (resetTimer) clearTimeout(resetTimer)

  const title = page.value.title
  const url = window.location.href
  const text = `${title}\n${url}`

  navigator.clipboard.writeText(text).then(() => {
    copied.value = true
    resetTimer = setTimeout(() => {
      copied.value = false
      resetTimer = null
    }, 2000)
  })
}
</script>

<template>
  <div class="vp-page-meta-share-buttons" :class="{ 'vp-page-meta-share-buttons--bordered': bordered }">
    <button class="vp-page-meta-share-btn" @click="printPage" title="Print">
      <!-- Lucide Printer -->
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="6 9 6 2 18 2 18 9"/>
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
        <rect x="6" y="14" width="12" height="8"/>
      </svg>
    </button>
    <span class="vp-page-meta-copy-wrap">
      <button class="vp-page-meta-share-btn" @click="copyToClipboard" title="Copy title and URL">
        <!-- Lucide Check (when copied) -->
        <svg v-if="copied" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
             class="vp-page-meta-icon-check">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <!-- Lucide Clipboard (default) -->
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect width="8" height="4" x="8" y="2" rx="1"/>
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
        </svg>
      </button>
      <span class="vp-page-meta-copy-tooltip" :class="{ visible: copied }">Copied!</span>
    </span>
  </div>
</template>

<style>
.vp-page-meta-share-buttons {
  display: flex;
  gap: var(--vp-page-meta-share-gap, 0.5rem);
  justify-content: flex-end;
  padding-top: var(--vp-page-meta-share-padding-top, 1.5rem);
  margin-bottom: var(--vp-page-meta-share-margin-bottom, 1.5rem);
}

.vp-page-meta-share-buttons--bordered {
  border-top: var(--vp-page-meta-share-border-top, 1px solid var(--vp-c-divider));
}

.vp-page-meta-share-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: none;
  background: transparent;
  color: var(--vp-page-meta-text-color, var(--vp-c-text-2));
  border-radius: 4px;
  cursor: pointer;
  transition: color 0.2s, background-color 0.2s;
  padding: 0;
}

.vp-page-meta-share-btn:hover {
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg-soft);
}

.vp-page-meta-share-btn svg {
  width: 18px;
  height: 18px;
}

.vp-page-meta-icon-check {
  color: var(--vp-c-green-1);
}

.vp-page-meta-copy-wrap {
  position: relative;
}

.vp-page-meta-copy-tooltip {
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  padding: 2px 8px;
  font-size: 12px;
  white-space: nowrap;
  color: var(--vp-c-text-1);
  opacity: 0;
  transition: opacity 0.15s;
  pointer-events: none;
}

.vp-page-meta-copy-tooltip.visible {
  opacity: 1;
}

@media print {
  .vp-page-meta-share-buttons {
    display: none !important;
  }
}
</style>
