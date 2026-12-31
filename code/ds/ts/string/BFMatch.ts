import { log } from 'node:console'

// 运行：node code/ds/ts/string/BFMatch.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 朴素模式匹配（BF）：逐轮比较，失配时主串指针回溯（下标从 1 开始）
 */
export function indexBF(text: string, pattern: string): number {
  const s = ` ${text}` // 前面补一个空格，让字符从下标 1 开始
  const t = ` ${pattern}`
  const n = text.length
  const m = pattern.length
  let i = 1
  let j = 1
  while (i <= n && j <= m) {
    if (s[i] === t[j]) {
      i++
      j++
    }
    else {
      i = i - j + 2 // 回到本轮起点的下一个位置
      j = 1
    }
  }
  return j > m ? i - m : 0 // 返回模式串在主串中的起始位置，0 表示失败
}

/* 输出 3 */
log(indexBF('abababc', 'ababc'))
