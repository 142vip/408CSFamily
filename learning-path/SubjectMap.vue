<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import outline from './outline.md?raw'

const props = defineProps<{ subject: string }>()
const container = ref<HTMLElement>()
const expanded = ref(new Set<string>())

// 每科读取自己的二级标题，三级标题下的列表就是右侧考点。
const section = outline.split(/^## /m).find(part => part.startsWith(`${props.subject}（`))
if (!section)
  throw new Error(`学习路线大纲缺少科目：${props.subject}`)

const [intro, ...groups] = section.split(/^### /m)
const title = intro.split('\n')[0].trim()
const chapters = groups.map((group) => {
  const [name, ...lines] = group.split(/^- /m)
  return { name: name.trim(), topics: lines.map(line => line.trim()) }
})

const source = computed(() => {
  const lines = ['mindmap', `  root((${title}))`]
  for (const { name, topics } of chapters) {
    const open = expanded.value.has(name)
    lines.push(`    ${name} ${open ? '−' : '＋'}`)
    if (open)
      lines.push(...topics.map(topic => `      ${topic}`))
  }
  return lines.join('\n')
})

function toggle(name: string) {
  if (name === title) {
    expanded.value = expanded.value.size === chapters.length ? new Set() : new Set(chapters.map(item => item.name))
  }
  else if (expanded.value.has(name)) {
    expanded.value.delete(name)
  }
  else {
    expanded.value.add(name)
  }
}

// VipMermaid 在换色和更新数据后都会替换 SVG。只增强可展开节点，不改动布局和连线。
let observer: MutationObserver | undefined
let focusName = ''
function bindBranches() {
  for (const node of container.value?.querySelectorAll<SVGGElement>('.vip-mindmap .mindmap-node:not([role="button"])') ?? []) {
    const label = node.textContent?.trim() ?? ''
    const name = label.replace(/\s+[＋−]$/, '')
    if (name !== title && label === name)
      continue
    node.setAttribute('role', 'button')
    node.setAttribute('tabindex', '0')
    node.setAttribute('aria-label', name)
    node.setAttribute('aria-expanded', String(name === title ? expanded.value.size === chapters.length : expanded.value.has(name)))
    // 全屏画布会捕获指针。节点保留点击，空白处仍可拖动。
    node.addEventListener('pointerdown', event => event.stopPropagation())
    node.addEventListener('click', () => toggle(name))
    node.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ')
        return
      event.preventDefault()
      event.stopPropagation()
      focusName = name
      toggle(name)
    })
    if (focusName === name) {
      node.focus({ preventScroll: true })
      focusName = ''
    }
  }
}

onMounted(() => {
  if (!container.value)
    return
  observer = new MutationObserver(bindBranches)
  observer.observe(container.value, { childList: true, subtree: true })
  bindBranches()
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="container" class="subject-map">
    <VipMermaid :source="source" />
  </div>
</template>

<style scoped>
.subject-map :deep(.mindmap-node[role="button"]) {
  cursor: pointer;
}

.subject-map :deep(.mindmap-node[role="button"]:is(:hover, :focus-visible) rect) {
  stroke: var(--vip-link) !important;
  stroke-width: 1.5px;
}
</style>
