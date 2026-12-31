import { log } from 'node:console'

// 运行：node code/ds/ts/string/KMP.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * KMP 算法：模式串下标从 1 开始，失配时主串指针不回溯
 */

/**
 * 求 next 数组：next[j] 表示第 j 个字符失配时，下一次与主串比较的位置
 */
export function buildNext(pattern: string): number[] {
  const m = pattern.length
  const t = ` ${pattern}` // 下标 1 开始存储
  const next: number[] = Array.from({ length: m + 1 }, () => 0)
  next[1] = 0
  let j = 1
  let k = 0 // k 为当前最长相等前后缀长度
  while (j < m) {
    if (k === 0 || t[j] === t[k]) {
      j++
      k++
      next[j] = k
    }
    else {
      k = next[k] // 前缀后缀不能延长，回退继续尝试
    }
  }
  return next
}

/**
 * KMP 模式匹配：利用 next 数组，失配时只回退模式串指针，主串指针不回溯
 */
export function indexKMP(text: string, pattern: string, next: number[]): number {
  const s = ` ${text}`
  const t = ` ${pattern}`
  const n = text.length
  const m = pattern.length
  let i = 1
  let j = 1
  while (i <= n && j <= m) {
    if (j === 0 || s[i] === t[j]) {
      i++
      j++
    }
    else {
      j = next[j] // 只回退模式串指针，主串指针不回溯
    }
  }
  return j > m ? i - m : 0
}

const pattern = 'abaabc'
const next = buildNext(pattern)
/* 0 1 1 2 2 3 */
log(next.slice(1).join(' '))
/* 输出 6 */
log(indexKMP('ababaabaabc', pattern, next))
