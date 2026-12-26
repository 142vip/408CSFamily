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
function renderOption(key: string, content: string, answer: string | null): string {
  const answerAttr = answer === null ? '' : ` data-answer="${answer}"`
  return `<span class="mcq-option" role="button" tabindex="0" data-key="${key}"${answerAttr}><span class="mcq-key">${key}</span> ${content}</span>`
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
        for (const option of options) {
          result.push(renderOption(option.key, option.content, answer))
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
