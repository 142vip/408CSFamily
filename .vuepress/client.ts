import { defineClientConfig, onContentUpdated } from 'vuepress/client'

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
  if (isExamPrinting || hasExamPrintMode()) {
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

/**
 * 历年真题打印
 *
 * 真题页 frontmatter 带 `containerClass: exam-paper`，页面渲染后：
 * - 在正文顶部注入打印工具栏，提供「试题版」「解析版」两个入口
 * - 试题版：打印时隐藏全部「查看答案」折叠块，仅保留题目
 * - 解析版：打印时通过 CSS 展示折叠块内的答案与解析，不改动页面 DOM 与交互状态
 * - 浏览器直接打印（Ctrl+P / 主题打印按钮）时，真题页默认按试题版输出
 */

/** 真题页容器类名，与年份页 frontmatter 的 containerClass 一致 */
const EXAM_PAGE_CLASS = 'exam-paper'

/** 真题打印工具栏类名 */
const EXAM_PRINT_TOOLBAR_CLASS = 'exam-print-toolbar'

/** 真题打印模式：试题版 / 真题解析版 */
type ExamPrintMode = 'questions' | 'analysis'

/** 打印模式对应的 html 根类名，供打印样式区分两种版本 */
const EXAM_PRINT_MODE_CLASSES: Record<ExamPrintMode, string> = {
  questions: 'exam-print-mode-questions',
  analysis: 'exam-print-mode-analysis',
}

/** 真题打印工具栏内容 */
const EXAM_PRINT_TOOLBAR_HTML = `
  <div class="exam-print-toolbar-info">
    <span class="exam-print-toolbar-title">打印本套真题</span>
    <span class="exam-print-toolbar-desc">试题版仅含题目，解析版含答案与解析</span>
  </div>
  <div class="exam-print-toolbar-actions">
    <button type="button" class="exam-print-button" data-exam-print-mode="questions">试题版</button>
    <button type="button" class="exam-print-button" data-exam-print-mode="analysis">解析版</button>
  </div>
`

/** 清除 html 上的打印模式类 */
function clearExamPrintMode(): void {
  document.documentElement.classList.remove(EXAM_PRINT_MODE_CLASSES.questions, EXAM_PRINT_MODE_CLASSES.analysis)
}

/** 当前是否已处于某种打印模式 */
function hasExamPrintMode(): boolean {
  const { classList } = document.documentElement
  return classList.contains(EXAM_PRINT_MODE_CLASSES.questions) || classList.contains(EXAM_PRINT_MODE_CLASSES.analysis)
}

/** 应用打印模式：仅切换 html 类名，由打印样式控制答案显隐 */
function applyExamPrintMode(mode: ExamPrintMode): void {
  clearExamPrintMode()
  document.documentElement.classList.add(EXAM_PRINT_MODE_CLASSES[mode])
}

/** 当前页面是否为真题页 */
function isExamPaperPage(): boolean {
  return document.querySelector(`.theme-container.${EXAM_PAGE_CLASS}`) !== null
}

/** 在真题页正文顶部注入打印工具栏；非真题页清理旧工具栏与打印状态 */
function syncExamPrintToolbar(): void {
  const toolbar = document.querySelector(`.${EXAM_PRINT_TOOLBAR_CLASS}`)
  if (!isExamPaperPage()) {
    toolbar?.remove()
    clearExamPrintMode()
    return
  }
  if (toolbar !== null) {
    return
  }
  const container = document.querySelector('[vp-content]')
  if (container === null) {
    return
  }
  const created = document.createElement('div')
  created.className = EXAM_PRINT_TOOLBAR_CLASS
  created.setAttribute('role', 'group')
  created.setAttribute('aria-label', '真题打印')
  created.innerHTML = EXAM_PRINT_TOOLBAR_HTML
  container.prepend(created)
}

/** 处理工具栏打印按钮点击 */
function handleExamPrintClick(event: Event): void {
  const target = event.target
  if (!(target instanceof Element)) {
    return
  }
  const button = target.closest<HTMLButtonElement>('button[data-exam-print-mode]')
  if (button === null) {
    return
  }
  const mode = button.dataset.examPrintMode
  if (mode !== 'questions' && mode !== 'analysis') {
    return
  }
  beginExamPrinting()
  applyExamPrintMode(mode)
  window.print()
  // 个别环境打印后不触发 afterprint，打印返回后兜底恢复状态
  window.setTimeout(() => {
    if (isExamPrinting) {
      endExamPrinting()
    }
  }, 1000)
}

/** 浏览器原生打印前：真题页未指定模式时默认按试题版输出 */
function handleBeforePrint(): void {
  if (!isExamPaperPage()) {
    return
  }
  beginExamPrinting()
  if (hasExamPrintMode()) {
    return
  }
  applyExamPrintMode('questions')
}

/** 打印样式还原后等待 toggle 派发结束的时间（毫秒） */
const EXAM_PRINT_SETTLE_DELAY = 200

let examPrintGuardTimer: number | undefined

/** 打印前各折叠块的展开状态：打印渲染会临时改变 details 的 open，结束时按快照还原 */
let examPrintOpenState: Map<HTMLDetailsElement, boolean> | null = null

/** 记录打印前的展开状态（只取第一次） */
function snapshotExamPrintOpenState(): void {
  if (examPrintOpenState !== null) {
    return
  }
  examPrintOpenState = new Map()
  for (const details of document.querySelectorAll<HTMLDetailsElement>(`.theme-container.${EXAM_PAGE_CLASS} details`)) {
    examPrintOpenState.set(details, details.open)
  }
}

/** 按打印前的快照还原折叠块的展开状态 */
function restoreExamPrintOpenState(): void {
  const snapshot = examPrintOpenState
  examPrintOpenState = null
  if (snapshot === null) {
    return
  }
  for (const [details, wasOpen] of snapshot) {
    if (details.isConnected && details.open !== wasOpen) {
      details.open = wasOpen
    }
  }
}

/** 进入打印状态：记录展开状态并屏蔽打印过程中 details 的 toggle 兜底 */
function beginExamPrinting(): void {
  snapshotExamPrintOpenState()
  isExamPrinting = true
  if (examPrintGuardTimer !== undefined) {
    window.clearTimeout(examPrintGuardTimer)
    examPrintGuardTimer = undefined
  }
}

/** 结束打印：还原打印模式与折叠块状态，等样式切换派发的一批 toggle 处理完再解除屏蔽 */
function endExamPrinting(): void {
  clearExamPrintMode()
  restoreExamPrintOpenState()
  if (examPrintGuardTimer !== undefined) {
    window.clearTimeout(examPrintGuardTimer)
  }
  examPrintGuardTimer = window.setTimeout(() => {
    isExamPrinting = false
    examPrintGuardTimer = undefined
  }, EXAM_PRINT_SETTLE_DELAY)
}

/** 浏览器原生打印结束后恢复状态 */
function handleAfterPrint(): void {
  if (!isExamPaperPage()) {
    clearExamPrintMode()
    return
  }
  endExamPrinting()
}

export default defineClientConfig({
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
    window.addEventListener('beforeprint', handleBeforePrint)
    window.addEventListener('afterprint', handleAfterPrint)
    // 内容挂载 / 更新后同步真题打印工具栏，保证直接打开、刷新与路由切换都能显示
    onContentUpdated(() => {
      syncExamPrintToolbar()
    })
  },
})
