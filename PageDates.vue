<script setup>
import { useData, useRoute } from 'vitepress'
import { computed, nextTick, onMounted, ref, watch } from 'vue'

const { frontmatter } = useData()
const route = useRoute()
const el = ref(null)

function toDateString(val) {
  if (!val) return null
  const s = String(val)
  // ISO datetime string: take the date part only (e.g. "2026-04-11T00:00:00.000Z" → "2026-04-11")
  const m = s.match(/^(\d{4}-\d{2}-\d{2})/)
  return m ? m[1] : s
}

const published = computed(() => toDateString(frontmatter.value.published ?? null))

const revised = computed(() => {
  const r = frontmatter.value.revised
  if (!r) return []
  return (Array.isArray(r) ? r : [r]).map(toDateString)
})

// doc-before slot places this element before <Content> (i.e., before h1).
// Move it right after the h1 in the DOM so it appears as a subtitle.
function placeAfterH1() {
  if (!el.value) return
  const h1 = document.querySelector('.vp-doc h1')
  if (h1) {
    h1.before(el.value)
  }
}

onMounted(() => nextTick(placeAfterH1))
watch(() => route.path, () => nextTick(placeAfterH1))
</script>

<template>
  <div ref="el" class="vp-page-meta-dates">
    <div class="vp-page-meta-dates__meta">
      <template v-if="published">
        <span>published on {{ published }}</span>
        <span v-if="revised.length">revised on {{ revised.join(', ') }}</span>
      </template>
    </div>
  </div>
</template>

<style>
.vp-page-meta-dates {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  margin-top: var(--vp-page-meta-dates-margin-top, 0);
  margin-bottom: var(--vp-page-meta-dates-margin-bottom, 0.5rem);
  font-size: var(--vp-page-meta-dates-font-size, 0.85rem);
  color: var(--vp-page-meta-text-color, var(--vp-c-text-2));
}
</style>
