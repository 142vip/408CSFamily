#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树的四种遍历：先序、中序、后序递归遍历与层次遍历
 */

struct TreeNode {
    char val;
    struct TreeNode *left;
    struct TreeNode *right;
};

/**
 * 创建二叉树结点：数据域为 v，左右孩子指针置空
 */
struct TreeNode *newNode(char v) {
    struct TreeNode *node = (struct TreeNode *)malloc(sizeof(struct TreeNode));
    node->val = v;
    node->left = NULL;
    node->right = NULL;
    return node;
}

/**
 * 先序遍历：按“根、左、右”的顺序递归访问二叉树结点
 */
void preOrder(struct TreeNode *root, char *out, int *len) {
    if (root == NULL) return;
    out[(*len)++] = root->val;  // 根
    preOrder(root->left, out, len);
    preOrder(root->right, out, len);
}

/**
 * 中序遍历：按“左、根、右”的顺序递归访问二叉树结点
 */
void inOrder(struct TreeNode *root, char *out, int *len) {
    if (root == NULL) return;
    inOrder(root->left, out, len);
    out[(*len)++] = root->val;  // 根
    inOrder(root->right, out, len);
}

/**
 * 后序遍历：按“左、右、根”的顺序递归访问二叉树结点
 */
void postOrder(struct TreeNode *root, char *out, int *len) {
    if (root == NULL) return;
    postOrder(root->left, out, len);
    postOrder(root->right, out, len);
    out[(*len)++] = root->val;  // 根
}

/**
 * 层次遍历：借助队列逐层访问
 */
void levelOrder(struct TreeNode *root, char *out, int *len) {
    if (root == NULL) return;
    struct TreeNode *queue[32];
    int front = 0, rear = 0;
    queue[rear++] = root;
    while (front < rear) {
        struct TreeNode *cur = queue[front++];
        out[(*len)++] = cur->val;
        if (cur->left != NULL) queue[rear++] = cur->left;
        if (cur->right != NULL) queue[rear++] = cur->right;
    }
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    // 构造二叉树：A 的左孩子 B（孩子 D、E），右孩子 C
    struct TreeNode *a = newNode('A');
    struct TreeNode *b = newNode('B');
    struct TreeNode *c = newNode('C');
    struct TreeNode *d = newNode('D');
    struct TreeNode *e = newNode('E');
    a->left = b;
    a->right = c;
    b->left = d;
    b->right = e;

    char out[32];
    int len = 0;
    preOrder(a, out, &len);
    out[len] = '\0';
    printf("先序：%s\n", out);

    len = 0;
    inOrder(a, out, &len);
    out[len] = '\0';
    printf("中序：%s\n", out);

    len = 0;
    postOrder(a, out, &len);
    out[len] = '\0';
    printf("后序：%s\n", out);

    len = 0;
    levelOrder(a, out, &len);
    out[len] = '\0';
    printf("层次：%s\n", out);
    return 0;
}
