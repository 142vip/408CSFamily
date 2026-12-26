#include <iostream>
#include <queue>
#include <string>
using namespace std;

/**
 * 二叉树的四种遍历：先序、中序、后序递归遍历与层次遍历
 */

struct TreeNode {
    char val;
    TreeNode* left;
    TreeNode* right;
    explicit TreeNode(char v) : val(v), left(nullptr), right(nullptr) {}
};

/**
 * 先序遍历：按“根、左、右”的顺序递归访问二叉树结点
 */
void preOrder(TreeNode* root, string& out) {
    if (root == nullptr) return;
    out += root->val;  // 根
    preOrder(root->left, out);
    preOrder(root->right, out);
}

/**
 * 中序遍历：按“左、根、右”的顺序递归访问二叉树结点
 */
void inOrder(TreeNode* root, string& out) {
    if (root == nullptr) return;
    inOrder(root->left, out);
    out += root->val;  // 根
    inOrder(root->right, out);
}

/**
 * 后序遍历：按“左、右、根”的顺序递归访问二叉树结点
 */
void postOrder(TreeNode* root, string& out) {
    if (root == nullptr) return;
    postOrder(root->left, out);
    postOrder(root->right, out);
    out += root->val;  // 根
}

/**
 * 层次遍历：借助队列逐层访问
 */
string levelOrder(TreeNode* root) {
    string out;
    if (root == nullptr) return out;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        TreeNode* cur = q.front();
        q.pop();
        out += cur->val;
        if (cur->left != nullptr) q.push(cur->left);
        if (cur->right != nullptr) q.push(cur->right);
    }
    return out;
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    // 构造二叉树：A 的左孩子 B（孩子 D、E），右孩子 C
    TreeNode* a = new TreeNode('A');
    TreeNode* b = new TreeNode('B');
    TreeNode* c = new TreeNode('C');
    TreeNode* d = new TreeNode('D');
    TreeNode* e = new TreeNode('E');
    a->left = b;
    a->right = c;
    b->left = d;
    b->right = e;

    string out;
    preOrder(a, out);
    cout << "先序：" << out << '\n';
    out.clear();
    inOrder(a, out);
    cout << "中序：" << out << '\n';
    out.clear();
    postOrder(a, out);
    cout << "后序：" << out << '\n';
    cout << "层次：" << levelOrder(a) << '\n';
    return 0;
}
