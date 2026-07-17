---
# 核心渲染模式：告诉 VitePress 此页面不需要渲染成普通的“左侧侧边栏+右侧正文”的文档样式，
# 而是直接启用官方内置的“炫酷产品主页/欢迎页 (Home Layout)”模板。
# 详情参考官方文档：https://vitepress.dev/reference/default-theme-home-page
layout: home

# ==========================================
# 英雄区块配置 (Hero Section)
# 对应页面最顶部、自带炫酷渐变色的超大主视觉区域
# ==========================================
hero:
  # 主标题：通常是你的项目或网站的名称（会以极大的加粗字体加高亮颜色显示）
  name: "我的 Awesome 项目"
  
  # 副标题/核心宣传语：紧跟在项目名称后面的一段简短有力的核心描述
  text: "一个 VitePress 站点"
  
  # 辅助标语：展示在副标题下方的更小字体的补充说明（通常用来写口号或特色标签）
  tagline: 我的项目 tagline
  
  # 主视觉大图：展示在主页右侧（宽屏下）或者下方（移动端下）的品牌 Logo 或产品截图
  image:
    src: "https://avatars.githubusercontent.com/u/169712528" # 若为本地图片 请确保你的 public 目录下有这个图片
    alt: "... Logo" # 图片的替代文本，当网络加载失败或屏幕阅读器读取时显示的文字
    
  # 行动按钮 (Call to Action)：引导用户点击去往核心页面的按钮组
  actions:
    # 品牌主按钮：采用主题色高亮背景（如绿色/蓝色），视觉吸引力最强，用于最核心的直达链接
    - theme: brand
      text: Markdown 示例
      link: /markdown-examples
    # 次要按钮：采用灰色/半透明的低调背景，用于次要的参考文档或演示页面
    - theme: alt
      text: API 示例
      link: /api-examples

# ==========================================
# 特性矩阵区块配置 (Features Section)
# 自动在 Hero 区块下方生成一排多列的“卡片式”功能亮点展示墙
# ==========================================
features:
  # 第一个特性卡片
  - title: 功能 A
    details: 示例示例示例示例示例示例示例示例示例示例示例示例示例
  # 第二个特性卡片
  - title: 功能 B
    details: 示例示例示例示例示例示例示例示例示例示例示例示例示例
  # 第三个特性卡片
  - title: 功能 C
    details: 示例示例示例示例示例示例示例示例示例示例示例示例示例

# ==========================================
# 页面独立元数据配置 (SEO & 社交媒体分享卡片)
# 专门针对当前主页注入的 HTML <head> 标签。当你的网站链接被分享到微信、Discord、Twitter (X)、Telegram 等社交平台时，
# 平台会自动解析这里的 Open Graph (og:) 协议，生成一张漂亮的“精美网页预览卡片”。
# ==========================================
head:
  # Open Graph 协议：声明当前网页的类型为一个标准的“网站 (website)”
- - meta
  - property: og:type
    content: website
    
  # Open Graph 协议：设定社交平台卡片展示的标题
- - meta
  - property: og:title
    content: Vitepress Exemple Website示例网站 - 1224HuangJin
    
  # Open Graph 协议：设定社交平台预览卡片上显示的大图（即缩略图链接）
- - meta
  - property: og:image
    content: https://avatars.githubusercontent.com/u/169712528
    
  # Open Graph 协议：设定当前网页的官方规范标准网址路径
- - meta
  - property: og:url
    content: https://google.com/
    
  # 传统 SEO 配置：显式注入 HTML 的标准的 `<title>` 属性，优化搜索引擎（如百度、谷歌）的关键词抓取排名
- - meta
  - name: title
    content: Vitepress 示例网站 - 1224HuangJin
    
  # Twitter 卡片样式：声明在 Twitter (X) 上被转发时，采用“超大图卡片 (summary_large_image)”的精美横幅布局显示
- - meta
  - name: twitter:card
    content: summary_large_image
    
  # 网页书签图标：为这个独立的主页指定特定尺寸和类型的浏览器标签页小图标 (Favicon)
- - link
  - rel: icon
    type: image/icon
    href: https://avatars.githubusercontent.com/u/169712528
---

---

<!-- 
==========================================
页面底部动态注入内容
==========================================
-->
<!-- 这是 VitePress 的内置高级语法：表示在渲染完上述所有漂亮的产品主页元素后，
     自动将当前文件夹下的 `README.md` 中的全部正文内容，原封不动地“拼接”并渲染到主页最底部的中央区域。
     这样可以做到“改一份 README，主页内容同步更新”的懒人维护效果。 -->
<!--@include: ./README.md-->