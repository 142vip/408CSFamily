import type { SidebarArrayOptions } from '@142vip/vuepress'

/**
 * 计算机网络
 */
export const CnSidebar = [
  {
    text: '体系结构',
    icon: 'lucide:layers',
    children: [
      { text: '基本介绍', link: '/cn/architecture/introduce.html' },
      { text: '体系结构与参考模型', link: '/cn/architecture/reference-model.html' },
    ],
  },
  {
    text: '物理层',
    icon: 'lucide:cable',
    children: [
      { text: '通信基础', link: '/cn/physical-layer/correspondence-base.html' },
      { text: '传输介质', link: '/cn/physical-layer/transmission-medium.html' },
      { text: '物理层设备', link: '/cn/physical-layer/devices.html' },
      { text: '一些总结', link: '/cn/physical-layer/summary.html' },
    ],
  },
  {
    text: '数据链路层',
    icon: 'lucide:link',
    children: [
      { text: '基本功能', link: '/cn/data-link-layer/connect-base.html' },
      { text: '组帧', link: '/cn/data-link-layer/framing.html' },
      { text: '差错控制', link: '/cn/data-link-layer/error-control.html' },
      { text: '流量控制&可靠传输', link: '/cn/data-link-layer/flow-control.html' },
      { text: '介质访问控制', link: '/cn/data-link-layer/media-access-control.html' },
      { text: '局域网', link: '/cn/data-link-layer/local-area-network.html' },
      { text: '广域网', link: '/cn/data-link-layer/wan-network.html' },
      { text: '通信设备', link: '/cn/data-link-layer/equipment.html' },
      { text: '一些总结', link: '/cn/data-link-layer/summary.html' },
    ],
  },
  {
    text: '网络层',
    icon: 'lucide:route',
    children: [
      { text: '基本功能', link: '/cn/network-layer/base.html' },
      { text: '路由算法', link: '/cn/network-layer/route-algorithm.html' },
      { text: '路由协议', link: '/cn/network-layer/route-protocol.html' },
      { text: 'IPv4', link: '/cn/network-layer/ipv4.html' },
      { text: 'IPv6', link: '/cn/network-layer/ipv6.html' },
      { text: 'IP组播&移动IP', link: '/cn/network-layer/mobile-ip.html' },
      { text: '网络层设备', link: '/cn/network-layer/equipment.html' },
      { text: '一些总结', link: '/cn/network-layer/summary.html' },
    ],
  },
  {
    text: '传输层',
    icon: 'lucide:arrow-left-right',
    children: [
      { text: '提供的服务', link: '/cn/trans-port-layer/provider-service.html' },
      { text: 'UDP协议', link: '/cn/trans-port-layer/udp.html' },
      { text: 'TCP协议', link: '/cn/trans-port-layer/tcp.html' },
      { text: '一些总结', link: '/cn/trans-port-layer/summary.html' },
    ],
  },
  {
    text: '应用层',
    icon: 'lucide:app-window',
    children: [
      { text: '应用模型', link: '/cn/application-layer/application-model.html' },
      { text: 'DNS', link: '/cn/application-layer/dns.html' },
      { text: 'FTP', link: '/cn/application-layer/ftp.html' },
      { text: '电子邮件', link: '/cn/application-layer/email.html' },
      { text: 'HTTP', link: '/cn/application-layer/http.html' },
      { text: '一些总结', link: '/cn/application-layer/summary.html' },
    ],
  },
] satisfies SidebarArrayOptions
