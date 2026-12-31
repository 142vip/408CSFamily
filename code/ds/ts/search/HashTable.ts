import { log } from 'node:console'

// 运行：node code/ds/ts/search/HashTable.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 散列表：除留余数法 + 线性探测法（开放定址），演示插入、查找与查找成功 ASL
 */
const TABLE_SIZE = 13
const EMPTY = -1

/**
 * 散列函数（除留余数法）：对关键字取模得到散列地址
 */
function hashFunc(key: number): number {
  return key % TABLE_SIZE // 除留余数法，p 取不大于表长的最大质数 13
}

/**
 * 插入：线性探测遇到冲突时依次向后寻找空位，返回最终存放的下标
 */
function insertKey(table: number[], key: number): number {
  let pos = hashFunc(key)
  while (table[pos] !== EMPTY) {
    pos = (pos + 1) % TABLE_SIZE // 探测下一个位置，到表尾回绕
  }
  table[pos] = key
  return pos
}

/**
 * 查找：返回比较次数；遇到空位置说明查找失败，返回 0
 */
function searchKey(table: number[], key: number): number {
  let pos = hashFunc(key)
  let count = 1
  while (table[pos] !== EMPTY) {
    if (table[pos] === key)
      return count
    pos = (pos + 1) % TABLE_SIZE
    count++
  }
  return 0
}

const table: number[] = Array.from({ length: TABLE_SIZE }, () => EMPTY)
const keys = [19, 14, 23, 1, 68, 20, 84, 27, 55, 11, 10, 79]
for (const key of keys) insertKey(table, key)

const cells = table.map((v, i) => `${i}:${v === EMPTY ? '空' : v}`)
log('散列表（下标 0 ~ 12）：')
log(cells.join('  '))

let total = 0
for (const key of keys) {
  const count = searchKey(table, key)
  log(`查找 ${key} 比较 ${count} 次`)
  total += count
}
/* 2.5 */
log(`ASL(成功) = ${total} / ${keys.length} = ${total / keys.length}`)
