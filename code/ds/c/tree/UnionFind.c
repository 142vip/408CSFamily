#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

/**
 * 并查集：用树的双亲表示法存储，查找带路径压缩，合并带按秩合并
 */

struct UnionFind {
    int *parent;   // parent[x]：x 的双亲结点
    int *rankVal;  // rankVal[x]：以 x 为根的树的高度上界
    int *size;     // size[x]：以 x 为根的集合元素个数
    int n;
};

/**
 * 构造并查集：每个顶点初始化为独立集合，父结点指向自身，集合大小为 1
 */
void ufInit(struct UnionFind *uf, int n) {
    uf->n = n;
    uf->parent = (int *)malloc(sizeof(int) * n);
    uf->rankVal = (int *)malloc(sizeof(int) * n);
    uf->size = (int *)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) {
        uf->parent[i] = i;  // 初始化：每个元素自成一个集合
        uf->rankVal[i] = 0;
        uf->size[i] = 1;
    }
}

/**
 * 释放并查集占用的存储空间
 */
void ufFree(struct UnionFind *uf) {
    free(uf->parent);
    free(uf->rankVal);
    free(uf->size);
}

/**
 * 查找 x 所在集合的根，路径压缩：把沿途结点直接挂到根结点下
 */
int ufFind(struct UnionFind *uf, int x) {
    if (uf->parent[x] != x) uf->parent[x] = ufFind(uf, uf->parent[x]);
    return uf->parent[x];
}

/**
 * 合并 a、b 所在的两个集合，按秩合并：把矮树挂到高树下面
 */
void ufUnite(struct UnionFind *uf, int a, int b) {
    int ra = ufFind(uf, a), rb = ufFind(uf, b);
    if (ra == rb) return;
    if (uf->rankVal[ra] < uf->rankVal[rb]) {
        int tmp = ra;
        ra = rb;
        rb = tmp;
    }
    uf->parent[rb] = ra;
    uf->size[ra] += uf->size[rb];
    if (uf->rankVal[ra] == uf->rankVal[rb]) uf->rankVal[ra]++;
}

/**
 * 判断两个元素是否属于同一个集合（根结点相同）
 */
bool ufSame(struct UnionFind *uf, int a, int b) {
    return ufFind(uf, a) == ufFind(uf, b);
}

/**
 * 返回元素所在集合的大小（即该集合中的元素个数）
 */
int ufSetSize(struct UnionFind *uf, int x) {
    return uf->size[ufFind(uf, x)];
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    struct UnionFind uf;
    ufInit(&uf, 8);
    // 依次合并 (0,1)、(2,3)、(4,5)、(6,7)、(1,3)、(5,7)、(3,5)
    const int pairs[][2] = {{0, 1}, {2, 3}, {4, 5}, {6, 7}, {1, 3}, {5, 7}, {3, 5}};
    for (int i = 0; i < 7; i++) {
        int a = pairs[i][0], b = pairs[i][1];
        if (ufSame(&uf, a, b)) {
            printf("(%d, %d) 已在同一集合，跳过\n", a, b);
            continue;
        }
        ufUnite(&uf, a, b);
        printf("合并 (%d, %d)，集合大小：%d\n", a, b, ufSetSize(&uf, a));
    }
    printf("0 和 7 是否连通：%s\n", ufSame(&uf, 0, 7) ? "是" : "否");  // 是
    ufFree(&uf);
    return 0;
}
