#include <stdio.h>

/**
 * 散列表：除留余数法 + 线性探测法（开放定址），演示插入、查找与查找成功 ASL
 */

#define TABLE_SIZE 13
#define EMPTY (-1)

/**
 * 散列函数（除留余数法）：对关键字取模得到散列地址
 */
int hashFunc(int key) {
    return key % TABLE_SIZE;  // 除留余数法，p 取不大于表长的最大质数 13
}

/**
 * 插入：线性探测遇到冲突时依次向后寻找空位，返回最终存放的下标
 */
int insertKey(int table[], int key) {
    int pos = hashFunc(key);
    while (table[pos] != EMPTY) {
        pos = (pos + 1) % TABLE_SIZE;  // 探测下一个位置，到表尾回绕
    }
    table[pos] = key;
    return pos;
}

/**
 * 查找：返回比较次数；遇到空位置说明查找失败，返回 0
 */
int searchKey(const int table[], int key) {
    int pos = hashFunc(key);
    int count = 1;
    while (table[pos] != EMPTY) {
        if (table[pos] == key) return count;
        pos = (pos + 1) % TABLE_SIZE;
        count++;
    }
    return 0;
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    int table[TABLE_SIZE];
    for (int i = 0; i < TABLE_SIZE; i++) table[i] = EMPTY;
    const int keys[] = {19, 14, 23, 1, 68, 20, 84, 27, 55, 11, 10, 79};
    const int keyCount = (int)(sizeof(keys) / sizeof(keys[0]));
    for (int i = 0; i < keyCount; i++) insertKey(table, keys[i]);

    printf("散列表（下标 0 ~ 12）：\n");
    for (int i = 0; i < TABLE_SIZE; i++) {
        printf("%d:", i);
        if (table[i] == EMPTY) printf("空");
        else printf("%d", table[i]);
        printf(i + 1 == TABLE_SIZE ? "\n" : "  ");
    }

    int total = 0;
    for (int i = 0; i < keyCount; i++) {
        int count = searchKey(table, keys[i]);
        printf("查找 %d 比较 %d 次\n", keys[i], count);
        total += count;
    }
    printf("ASL(成功) = %d / %d = %g\n", total, keyCount, (double)total / keyCount);  // 2.5
    return 0;
}
