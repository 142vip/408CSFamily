import { log } from 'node:console'

// 运行：node code/ds/ts/tree/BinaryTreeTraverse.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 二叉树的四种遍历：先序、中序、后序递归遍历与层次遍历
 */
interface TreeNode {
  val: string
  left: TreeNode | null
  right: TreeNode | null
}

/**
 * 创建二叉树结点：保存数据并将左右孩子指针初始化为空
 */
function createNode(val: string): TreeNode {
  return { val, left: null, right: null }
}

/**
 * 先序遍历：按“根、左、右”的顺序递归访问二叉树结点
 */
function preOrder(root: TreeNode | null, out: string[]): void {
  if (root === null)
    return
  out.push(root.val) // 根
  preOrder(root.left, out)
  preOrder(root.right, out)
}

/**
 * 中序遍历：按“左、根、右”的顺序递归访问二叉树结点
 */
function inOrder(root: TreeNode | null, out: string[]): void {
  if (root === null)
    return
  inOrder(root.left, out)
  out.push(root.val) // 根
  inOrder(root.right, out)
}

/**
 * 后序遍历：按“左、右、根”的顺序递归访问二叉树结点
 */
function postOrder(root: TreeNode | null, out: string[]): void {
  if (root === null)
    return
  postOrder(root.left, out)
  postOrder(root.right, out)
  out.push(root.val) // 根
}

/**
 * 层次遍历：借助队列逐层访问
 */
function levelOrder(root: TreeNode | null): string {
  if (root === null)
    return ''
  const out: string[] = []
  const queue: TreeNode[] = [root]
  while (queue.length > 0) {
    const cur = queue.shift()!
    out.push(cur.val)
    if (cur.left !== null)
      queue.push(cur.left)
    if (cur.right !== null)
      queue.push(cur.right)
  }
  return out.join('')
}

/**
 * 构造二叉树：A 的左孩子 B（孩子 D、E），右孩子 C
 */
const a = createNode('A')
const b = createNode('B')
const c = createNode('C')
const d = createNode('D')
const e = createNode('E')
a.left = b
a.right = c
b.left = d
b.right = e
const pre: string[] = []
const ino: string[] = []
const post: string[] = []
preOrder(a, pre)
inOrder(a, ino)
postOrder(a, post)
/* ABDEC */
log(`先序：${pre.join('')}`)
/* DBEAC */
log(`中序：${ino.join('')}`)
/* DEBCA */
log(`后序：${post.join('')}`)
/* ABCDE */
log(`层次：${levelOrder(a)}`)
