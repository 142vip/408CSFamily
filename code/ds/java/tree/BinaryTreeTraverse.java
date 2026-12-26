import java.util.ArrayDeque;
import java.util.Queue;

/**
 * 二叉树的四种遍历：先序、中序、后序递归遍历与层次遍历
 */
public class BinaryTreeTraverse {
    static class TreeNode {
        char val;
        TreeNode left;
        TreeNode right;

        TreeNode(char v) {
            val = v;
        }
    }

    /**
     * 先序遍历：按“根、左、右”的顺序递归访问二叉树结点
     */
    static void preOrder(TreeNode root, StringBuilder out) {
        if (root == null) return;
        out.append(root.val); // 根
        preOrder(root.left, out);
        preOrder(root.right, out);
    }

    /**
     * 中序遍历：按“左、根、右”的顺序递归访问二叉树结点
     */
    static void inOrder(TreeNode root, StringBuilder out) {
        if (root == null) return;
        inOrder(root.left, out);
        out.append(root.val); // 根
        inOrder(root.right, out);
    }

    /**
     * 后序遍历：按“左、右、根”的顺序递归访问二叉树结点
     */
    static void postOrder(TreeNode root, StringBuilder out) {
        if (root == null) return;
        postOrder(root.left, out);
        postOrder(root.right, out);
        out.append(root.val); // 根
    }

    /**
     * 层次遍历：借助队列逐层访问
     */
    static String levelOrder(TreeNode root) {
        StringBuilder out = new StringBuilder();
        if (root == null) return out.toString();
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            TreeNode cur = q.poll();
            out.append(cur.val);
            if (cur.left != null) q.offer(cur.left);
            if (cur.right != null) q.offer(cur.right);
        }
        return out.toString();
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        // 构造二叉树：A 的左孩子 B（孩子 D、E），右孩子 C
        TreeNode a = new TreeNode('A');
        TreeNode b = new TreeNode('B');
        TreeNode c = new TreeNode('C');
        TreeNode d = new TreeNode('D');
        TreeNode e = new TreeNode('E');
        a.left = b;
        a.right = c;
        b.left = d;
        b.right = e;

        StringBuilder out = new StringBuilder();
        preOrder(a, out);
        System.out.println("先序：" + out);
        out.setLength(0);
        inOrder(a, out);
        System.out.println("中序：" + out);
        out.setLength(0);
        postOrder(a, out);
        System.out.println("后序：" + out);
        System.out.println("层次：" + levelOrder(a));
    }
}
