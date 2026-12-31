/**
 * 选择题选项预处理
 *
 * 文档中的单选题选项是固定格式的连续四行：
 *
 * ```md
 * A. 选项一<br/>
 * B. 选项二<br/>
 * C. 选项三<br/>
 * D. 选项四<br/>
 * ```
 *
 * 这里把它们转换成带 `mcq-option` 类的行内 HTML，并读取紧随其后的「查看答案」
 * 折叠块里的 `**答案：X**`，写入 `data-answer` 属性，供客户端脚本比对作答正误。
 * 选项内容仍交给 markdown 解析，公式、行内代码、加粗等语法照常生效。
 */

/** 选项行前缀：`A. 内容<br/>`，只匹配 A-D 四个字母 */
const MCQ_OPTION_PREFIX_PATTERN = /^([A-D])\.\s+(\S[\s\S]*)$/u

/** 选项行尾部的换行标签 */
const TRAILING_BR_PATTERN = /<br\s*\/?>\s*$/u

/** 答案行：`**答案：X**`，兼容中英文冒号 */
const MCQ_ANSWER_PATTERN = /\*\*答案[:：]\s*([A-D])\s*\*\*/

/** 选项字母顺序 */
const OPTION_KEYS = ['A', 'B', 'C', 'D'] as const

/** 生成单个选项的 HTML，`data-answer` 在找不到答案时省略 */
function renderOption(key: string, content: string, answer: string | null, columns: number): string {
  const answerAttr = answer === null ? '' : ` data-answer="${answer}"`
  return `<span class="mcq-option" role="button" tabindex="0" data-columns="${columns}" data-key="${key}"${answerAttr}><span class="mcq-key">${key}</span> ${content}</span>`
}

/**
 * 在选项之后的「查看答案」折叠块里查找正确答案
 *
 * 只认 `::: details` 容器内部、容器关闭前的 `**答案：X**`，
 * 综合题里的 `**答案要点**` 不会被误判成单选题答案。
 */
function findAnswer(lines: string[], start: number): string | null {
  let cursor = start
  while (cursor < lines.length && lines[cursor].trim() === '') {
    cursor += 1
  }
  if (cursor >= lines.length || !/^:::\s*details\b/.test(lines[cursor].trim())) {
    return null
  }

  const limit = Math.min(lines.length, cursor + 12)
  for (cursor += 1; cursor < limit; cursor += 1) {
    if (lines[cursor].trim().startsWith(':::')) {
      break
    }
    const matched = MCQ_ANSWER_PATTERN.exec(lines[cursor])
    if (matched !== null) {
      return matched[1]
    }
  }
  return null
}

/** 把源码里的选择题选项块替换成可点击的 HTML 结构 */
export function transformMcqOptions(source: string): string {
  const lines = source.split('\n')
  const result: string[] = []
  let inFence = false
  let index = 0

  while (index < lines.length) {
    const line = lines[index]

    // 代码块内的文本原样保留
    if (/^\s*(?:```|~~~)/.test(line)) {
      inFence = !inFence
      result.push(line)
      index += 1
      continue
    }

    if (!inFence) {
      const options: Array<{ key: string, content: string }> = []
      for (const key of OPTION_KEYS) {
        const matched = MCQ_OPTION_PREFIX_PATTERN.exec((lines[index + options.length] ?? '').trim())
        if (matched === null || matched[1] !== key || !TRAILING_BR_PATTERN.test(matched[2])) {
          break
        }
        options.push({ key, content: matched[2].replace(TRAILING_BR_PATTERN, '').trimEnd() })
      }

      // 四行齐全才视为一组选项，避免误伤正文里单独的 A. / B. 行
      if (options.length === OPTION_KEYS.length) {
        const answer = findAnswer(lines, index + OPTION_KEYS.length)
        // 按整组选项中的最长项估算 A4 栏宽，汉字和全角标点按两个半角字符计。
        const longest = Math.max(...options.map(({ content }) => content.replace(/[^\x20-\x7E]/gu, '  ').length))
        const columns = longest <= 15 ? 4 : longest <= 36 ? 2 : 1
        for (const option of options) {
          result.push(renderOption(option.key, option.content, answer, columns))
        }
        index += OPTION_KEYS.length
        continue
      }
    }

    result.push(line)
    index += 1
  }

  return result.join('\n')
}

/** 真题按题号生成站内锚点，打印分页和网页定位都以整道题为单位。 */
export function formatExamPaper(source: string): string {
  // 题干中可能插入代码、表格和图。按整题分组，保留选项和答案间的兄弟关系。
  const questions = source.replace(/^(\*\*(\d+)\.\*\* [\s\S]+?^::: details 查看答案\n[\s\S]+?^:::)[ \t]*$/gm, (_, body: string, number: string) => {
    const type = Number(number) <= 40 ? 'choice' : 'written'
    // 路由按目标坐标滚动，独立锚点可预留导航高度，不改变题目排版。
    return `<section class="exam-${type}" data-question="${number}"><span id="q${number}" class="exam-anchor" aria-hidden="true"></span>\n\n${body}\n\n</section>\n`
  })
  return questions.replace(/^# (\d{4}) .+$/m, `$&

<header class="exam-print-header">
  <strong>$1 年全国硕士研究生招生考试</strong>
  <strong>计算机学科专业基础（408）真题</strong>
  <span>考试时间：180 分钟 &emsp; 满分：150 分</span>
</header>

<div class="exam-print-toolbar" role="group" aria-label="真题打印">
  <div class="exam-print-toolbar-info">
    <span class="exam-print-toolbar-title">打印本套真题</span>
    <span class="exam-print-toolbar-desc">试题版仅含题目，解析版含答案与解析</span>
  </div>
  <div class="exam-print-toolbar-actions">
    <button type="button" class="exam-print-button" data-exam-print-mode="questions">试题版</button>
    <button type="button" class="exam-print-button" data-exam-print-mode="analysis">解析版</button>
  </div>
</div>
`)
}
