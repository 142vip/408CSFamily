import { defineClientConfig } from 'vuepress/client'

/**
 * 选择题作答交互
 *
 * 选项结构由构建期的 `transformMcqOptions`（.vuepress/config/mcq.ts）生成：
 * - 点击选项或按 Enter / Space 选中，同一题内互斥
 * - 未作答时拦截「查看答案」，提示先选择选项
 * - 展开「查看答案」后，按选项上的 `data-answer` 对比作答，标记正确 / 错误并给出结果提示
 *
 * 采用 document 级事件委托，路由切换后无需重新绑定。
 */

/** 选项节点选择器，与构建期生成的类名保持一致 */
const OPTION_SELECTOR = '.mcq-option'

/** 作答结果提示条类名 */
const RESULT_CLASS = 'mcq-result'

/** 未作答时的提示文案 */
const UNANSWERED_HINT = '请先选择一个选项，再查看答案'

/** 是否正在打印（含打印样式还原阶段）：打印媒体切换时浏览器会为 details 派发 toggle 事件，不能当作交互 */
let isExamPrinting = false

/** 同一道题的全部选项（位于同一个父节点内） */
function getOptionGroup(option: HTMLElement): HTMLElement[] {
  const parent = option.parentElement
  if (parent === null) {
    return [option]
  }
  return Array.from(parent.querySelectorAll<HTMLElement>(OPTION_SELECTOR))
}

/** 找到选项后面紧邻的「查看答案」折叠块，最多向后找 3 个兄弟节点 */
function findDetails(option: HTMLElement): HTMLDetailsElement | null {
  let sibling = option.parentElement?.nextElementSibling ?? null
  for (let step = 0; sibling !== null && step < 3; step += 1) {
    if (sibling instanceof HTMLDetailsElement) {
      return sibling
    }
    sibling = sibling.nextElementSibling
  }
  return null
}

/** 在答案折叠块之前找到对应题目的选项组，遇到另一个折叠块则停止 */
function findOptionsBeforeDetails(details: HTMLDetailsElement): HTMLElement[] {
  let sibling = details.previousElementSibling
  while (sibling !== null) {
    if (sibling instanceof HTMLDetailsElement) {
      return []
    }
    const options = Array.from(sibling.querySelectorAll<HTMLElement>(OPTION_SELECTOR))
    if (options.length > 0) {
      return options
    }
    sibling = sibling.previousElementSibling
  }
  return []
}

/** 在选项区域下方写入作答结果，已存在时原地更新 */
function showResult(anchor: Element, message: string, status: 'correct' | 'wrong' | 'hint'): void {
  let result = anchor.nextElementSibling
  if (result === null || !result.classList.contains(RESULT_CLASS)) {
    const created = document.createElement('div')
    created.className = RESULT_CLASS
    created.setAttribute('role', 'status')
    anchor.after(created)
    result = created
  }
  result.className = `${RESULT_CLASS} is-${status}`
  result.textContent = message
}

/** 移除已有的作答结果提示 */
function removeResult(anchor: Element): void {
  const next = anchor.nextElementSibling
  if (next !== null && next.classList.contains(RESULT_CLASS)) {
    next.remove()
  }
}

/** 根据当前选择与答案展开状态刷新正误标记和结果提示 */
function updateFeedback(option: HTMLElement): void {
  const parent = option.parentElement
  if (parent === null) {
    return
  }

  const group = getOptionGroup(option)
  const selected = group.find(item => item.classList.contains('is-selected')) ?? null
  const answer = option.dataset.answer ?? ''
  const revealed = findDetails(option)?.open === true

  // 先清除上一次的正误标记
  for (const item of group) {
    item.classList.remove('is-correct', 'is-wrong')
  }

  // 答案未展开或题目缺少答案时，不显示对比结果
  if (!revealed || answer === '') {
    removeResult(parent)
    return
  }

  // 正确答案标绿；答错时把所选标红
  for (const item of group) {
    if (item.dataset.key === answer) {
      item.classList.add('is-correct')
    }
  }
  const isCorrect = selected?.dataset.key === answer
  if (selected !== null && !isCorrect) {
    selected.classList.add('is-wrong')
  }

  if (selected === null) {
    showResult(parent, `未作答，正确答案：${answer}`, 'wrong')
    return
  }
  if (isCorrect) {
    showResult(parent, `回答正确，正确答案：${answer}`, 'correct')
    return
  }
  showResult(parent, `回答错误，你的答案：${selected.dataset.key}，正确答案：${answer}`, 'wrong')
}

/** 选中某个选项：同组选项互斥 */
function selectOption(option: HTMLElement): void {
  for (const item of getOptionGroup(option)) {
    const active = item === option
    item.classList.toggle('is-selected', active)
    item.setAttribute('aria-pressed', String(active))
  }
  updateFeedback(option)
}

/** 选项组中是否已有作答 */
function hasSelection(options: HTMLElement[]): boolean {
  return options.some(item => item.classList.contains('is-selected'))
}

/** 在选项组下方提示先作答 */
function showUnansweredHint(options: HTMLElement[]): void {
  const parent = options[0]?.parentElement ?? null
  if (parent !== null) {
    showResult(parent, UNANSWERED_HINT, 'hint')
  }
}

/** 处理选项点击（事件委托） */
function handleClick(event: Event): void {
  const target = event.target
  if (!(target instanceof Element)) {
    return
  }
  const option = target.closest<HTMLElement>(OPTION_SELECTOR)
  if (option !== null) {
    selectOption(option)
  }
}

/** 处理选项键盘操作：Enter / Space 等同点击 */
function handleKeydown(event: KeyboardEvent): void {
  if (event.key !== 'Enter' && event.key !== ' ') {
    return
  }
  const target = event.target
  if (!(target instanceof HTMLElement) || !target.classList.contains('mcq-option')) {
    return
  }
  event.preventDefault()
  selectOption(target)
}

/**
 * 拦截未作答时的「查看答案」展开
 *
 * summary 的点击会切换 details 的展开状态，在捕获阶段拦截并阻止默认行为，
 * 键盘 Enter / Space 触发的点击同样生效。
 */
function handleSummaryClick(event: Event): void {
  const target = event.target
  if (!(target instanceof Element)) {
    return
  }
  const summary = target.closest('summary')
  const details = summary?.parentElement ?? null
  if (!(details instanceof HTMLDetailsElement)) {
    return
  }
  const options = findOptionsBeforeDetails(details)
  if (options.length === 0 || hasSelection(options) || details.open) {
    return
  }
  event.preventDefault()
  event.stopPropagation()
  showUnansweredHint(options)
}

/** 处理「查看答案」折叠块的展开 / 收起（toggle 不冒泡，使用捕获阶段监听） */
function handleToggle(event: Event): void {
  // 打印及打印样式还原期间，浏览器会为 details 派发 toggle 事件，不是用户操作，直接忽略
  if (isExamPrinting) {
    return
  }
  const target = event.target
  if (!(target instanceof HTMLDetailsElement)) {
    return
  }
  const options = findOptionsBeforeDetails(target)
  if (options.length === 0) {
    return
  }
  // 兜底：其他方式打开且未作答时，收回折叠块并提示先作答
  if (target.open && !hasSelection(options)) {
    target.open = false
    showUnansweredHint(options)
    return
  }
  if (hasSelection(options)) {
    updateFeedback(options[0])
  }
}

// 原生打印默认只出题目，只有工具栏的解析版才显示答案。
enum PrintMode {
  Questions = 'questions',
  Analysis = 'analysis',
}

let printMode = PrintMode.Questions
const openedForPrint = new Set<HTMLDetailsElement>()

function handleExamPrintClick(event: Event): void {
  if (!(event.target instanceof Element))
    return
  const button = event.target.closest<HTMLButtonElement>('.exam-print-toolbar button[data-exam-print-mode]')
  const mode = button?.dataset.examPrintMode
  if (mode !== PrintMode.Questions && mode !== PrintMode.Analysis)
    return

  printMode = mode
  window.print()
}

function handleBeforePrint(): void {
  isExamPrinting = true
  if (printMode === PrintMode.Analysis && document.querySelector('.exam-paper'))
    document.documentElement.classList.add('exam-print-mode-analysis')
  for (const details of document.querySelectorAll<HTMLDetailsElement>('[vp-content] details:not([open])')) {
    openedForPrint.add(details)
    details.open = true
  }
}

function handleAfterPrint(): void {
  printMode = PrintMode.Questions
  document.documentElement.classList.remove('exam-print-mode-analysis')
  // 只收起本次为打印展开的答案，不改变用户之前的作答和展开状态。
  for (const details of openedForPrint)
    details.open = false
  openedForPrint.clear()
  isExamPrinting = false
}

export default defineClientConfig({
  enhance() {
    // 折叠块插件在 setup 时注册全量展开逻辑。提前注册，才能拿到打印前的状态。
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeprint', handleBeforePrint, true)
      window.addEventListener('afterprint', handleAfterPrint)
    }
  },
  setup() {
    // SSR 阶段没有 document，只在浏览器侧绑定交互
    if (typeof window === 'undefined') {
      return
    }
    document.addEventListener('click', handleClick)
    document.addEventListener('click', handleSummaryClick, true)
    document.addEventListener('click', handleExamPrintClick)
    document.addEventListener('keydown', handleKeydown)
    document.addEventListener('toggle', handleToggle, true)
  },
})
