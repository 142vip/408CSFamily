import { log } from 'node:console'

// 运行：node code/ds/ts/stack/BracketMatch.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 括号匹配：从左到右扫描表达式，遇到左括号入栈，遇到右括号与栈顶左括号配对
 */
function bracketMatch(expr: string): boolean {
  const st: string[] = [] // 用数组模拟栈，只存放左括号
  for (const ch of expr) {
    if (ch === '(' || ch === '[' || ch === '{') {
      st.push(ch) // 左括号入栈，等待配对
    }
    else if (ch === ')' || ch === ']' || ch === '}') {
      if (st.length === 0)
        return false // 栈空却遇到右括号，右括号多余
      const left = st.pop()!
      // 右括号必须与栈顶左括号类型一致
      if ((ch === ')' && left !== '(')
        || (ch === ']' && left !== '[')
        || (ch === '}' && left !== '{')) {
        return false
      }
    }
  }
  return st.length === 0 // 扫描结束栈空才说明所有左括号都被配对
}

for (const expr of ['{[()]}', '{[()}', '(]'])
  log(`${expr} -> ${bracketMatch(expr) ? '匹配' : '不匹配'}`)
