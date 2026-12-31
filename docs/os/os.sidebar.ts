import type { SidebarArrayOptions } from '@142vip/vuepress'

/**
 * 操作系统
 */
export const OsSidebar = [
  {
    text: '系统概述',
    icon: 'lucide:monitor-cog',
    collapsible: true,
    children: [
      { text: '引论', link: '/os/system-introduce/os-intro.html' },
      { text: '发展和分类', link: '/os/system-introduce/development-class.html' },
      { text: '运行环境', link: '/os/system-introduce/running-env.html' },
      { text: '体系结构', link: '/os/system-introduce/architecture.html' },
    ],
  },
  {
    text: '进程管理',
    icon: 'lucide:workflow',
    children: [
      { text: '进程和线程', link: '/os/processes-manage/processes-thread.html' },
      { text: '处理机调度', link: '/os/processes-manage/cpu-dispatch.html' },
      { text: '进程同步', link: '/os/processes-manage/process-sync.html' },
      { text: '死锁', link: '/os/processes-manage/dead-lock.html' },
      { text: '一些总结', link: '/os/processes-manage/summary.html' },
    ],
  },
  {
    text: '内存管理',
    icon: 'lucide:memory-stick',
    children: [
      { text: '引论', link: '/os/memory-manage/base-concept.html' },
      { text: '虚拟内存', link: '/os/memory-manage/virtual-memory.html' },
      { text: '一些总结', link: '/os/memory-manage/summary.html' },
    ],
  },
  {
    text: '文件管理',
    icon: 'lucide:folder-open',
    children: [
      { text: '基本概念', link: '/os/file-manage/base-concept.html' },
      { text: '文件系统', link: '/os/file-manage/file-system.html' },
      { text: '磁盘管理', link: '/os/file-manage/disk-manage.html' },
      { text: '一些总结', link: '/os/file-manage/summary.html' },
    ],
  },
  {
    text: '输入、输出管理',
    icon: 'lucide:arrow-left-right',
    children: [
      { text: '基本概述', link: '/os/in-out/base-concept.html' },
      { text: '核心子系统', link: '/os/in-out/core-subsystem.html' },
      { text: '高速缓存和缓冲区', link: '/os/in-out/cache-buffer.html' },
      { text: '一些总结', link: '/os/in-out/summary.html' },
    ],
  },
] satisfies SidebarArrayOptions
