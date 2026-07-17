import { defineConfig } from "vitepress";
import footnote from 'markdown-it-footnote' 

// ==========================================
// 站点全局基础配置 (Site-Level Configurations)
// ==========================================
export default defineConfig({
  // 网站的标题：展示在浏览器标签页以及全局导航栏的左侧
  title: "Vitepress 模板",
  
  // 网站的描述：主要用于搜索引擎优化 (SEO)，会被注入到 HTML 的 meta 标签中
  description: "一个 VitePress 站点",
  
  // 项目部署的基准路径（子路径）。
  // 如果你的网站部署在 GitHub Pages 的非根目录下（例如：https://<username>.github.io/Vitepress-Template/）
  // 请务必取消下面这一行的注释，并保持与你的 GitHub 仓库名称严格一致，否则打包部署后所有的样式、图片和链接都会失效。
  // base: '/Vitepress-Template/',  
  
  // 路由美化：开启后，页面 URL 路径中会隐藏掉结尾的 `.html` 后缀（例如 `/guide.html` 访问时会自动变为 `/guide`）
  cleanUrls: true,
  
  // 额外注入到 HTML <head> 标签中的元素。这里配置了网站的 Favicon（即浏览器标签页左侧显示的小图标）
  head: [
    ["link", { rel: "icon", href: "https://avatars.githubusercontent.com/u/169712528" }],
  ],
  
  // 开启全局“最后更新时间”功能（底层依赖 Git 提交记录，若文件从未提交过 Git 则此项在页面上不生效）
  lastUpdated: true,

  // ==========================================
  // 全局主题默认配置 (Global Theme Configurations)
  // ==========================================
  // 注：当多语言配置（locales）中没有重写某些项时，网站会默认采用这里的全局配置
  themeConfig: {
    // 导航栏左侧、紧挨着网站标题显示的 Logo 图标地址
    logo: 'https://avatars.githubusercontent.com/u/169712528',
    
    // 导航栏右上角展示的社交媒体平台图标及对应的跳转链接
    socialLinks: [
      { icon: "github", link: "https://github.com/" },
      { icon: "discord", link: "https://discord.com/app" },
    ],

    // 内置搜索功能：这里配置的是纯前端本地全局搜索 (Local Search)，基于浏览器内索引运行，无需额外部署后端搜索引擎
    search: {
      provider: 'local',
      options: {
        locales: {
          // 针对根路径（当前为主语言/简体中文环境）的搜索弹窗进行全界面汉化
          root: { 
            translations: {
              button: {
                buttonText: '搜索',
                buttonAriaLabel: '搜索'
              },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '重置搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有结果',
                footer: {
                  selectText: '选择',
                  selectKeyAriaLabel: '输入',
                  navigateText: '导航',
                  navigateUpKeyAriaLabel: '上箭头',
                  navigateDownKeyAriaLabel: '下箭头',
                  closeText: '关闭',
                  closeKeyAriaLabel: 'Esc'
                }
              }
            }
          }
        }
      }
    },

    // 全局默认的“在 GitHub 上编辑此页”链接配置
    editLink: {
      // `:path` 是一个动态占位符，打包时 VitePress 会自动将其替换为当前 Markdown 文件的实际相对路径
      pattern: "https://github.com/1224HuangJin/Vitepress-Template/edit/main/:path",
      text: "在 GitHub 上编辑本页",
    },

    // 全局默认的“最后更新时间”文字提示以及时间格式化规则
    lastUpdated: {
      text: "最后更新于",
      formatOptions: {
        dateStyle: "full",  // 显示完整的年月日和星期（例如：2026年5月20日星期三）
        timeStyle: "full",  // 显示完整的时分秒以及时区
        forceLocale: true,  // 强制根据当前页面的语言环境（Locale）来格式化输出时间
      },
    },
  },

  // ==========================================
  // Markdown 编译器特殊配置
  // ==========================================
  markdown: {
    config: (md) => {
      md.use(footnote) // 2. 在这里注册插件
    },
    image: {
      // 开启/关闭图片懒加载：只有当页面滚动到图片视口时才开始加载图片，能显著优化多图文档的首屏加载速度
      lazyLoading: false,
    }
  },

  // ==========================================
  // 多语言/国际化路由配置 (Locales Configurations)
  // ==========================================
  locales: {
    // ------------------------------------------
    // 根路径配置：对应主语言环境（这里设定为简体中文，访问路由为 `/`）
    // ------------------------------------------
    root: {
      label: "简体中文", // 在右上角多语言切换下拉菜单中显示的文本
      lang: "zh-CN",     // HTML 标签上的 lang 属性值，会影响浏览器的自动翻译判定和部分字体的常规渲染
      link: "/",
      themeConfig: {
        // 简体中文环境下的顶部导航栏链接
        nav: [
          { text: "首页", link: "/" },
        ],
        // 简体中文环境下的左侧侧边栏导航树结构
        sidebar: [
          {
            text: "侧边栏·一",
            items: [
              { text: "API 示例", link: "/api-examples" },
            ]
          },
          {
            text: "侧边栏·二",
            items: [
              { text: "MarkDown 示例", link: "/markdown-examples" },
            ]
          },
        ],
        // 简体中文环境下的文档页面底部页脚（通常显示版权信息或开源协议）
        footer: {
          message: '本网站上的所有内容均根据 ... License',
          copyright: 'Copyright © 2026 1224HuangJin',
        },
        // 简体中文环境下的独立编辑链接提示（重写了外层的全局默认配置）
        editLink: {
          pattern: "https://github.com/1224HuangJin/Vitepress-Template/edit/main/:path",
          text: "在 GitHub 上编辑本页"
        },
        // 汉化了"On this page"（右方导航）
        outline: {
          label: '页面导航',
          level: 'deep',
        },
     // 汉化了 "Previous page" 与 "Next page"（页面底下的）。
      docFooter: {
        prev: '上一篇',
        next: '下一篇'
      }
    }
  },

    // ------------------------------------------
    // 英文路径配置：对应次语言环境（所有英文页面的访问路由都会带有 `/en/` 前缀）
    // ------------------------------------------
    // en: {
    //   label: "English",   // 在右上角多语言切换下拉菜单中显示的文本
    //   lang: "en-US",      // HTML 标签上的 lang 属性值
    //   link: "/en/",       // 该语言环境的路由前缀（存放英文 md 文件的根目录文件夹名）
    //   title: "Vitepress Template", // 覆盖根配置：当用户处于英文页面时，浏览器标签页显示的网站标题
    //   description: "A VitePress Site", // 覆盖根配置：英文环境下的 SEO 描述
    //   themeConfig: {
    //     // 英文环境下的顶部导航栏链接
    //     nav: [
    //       { text: "Home", link: "/en/"},
    //     ],
    //     // 英文环境下的左侧侧边栏导航树结构
    //     sidebar: [
    //       {
    //         text: "Sidebar 1",
    //         items: [
    //           { text: "API Examples", link: "/en/api-examples" },
    //         ]
    //       },
    //       {
    //         text: "Sidebar 2",
    //         items: [
    //           { text: "MarkDown Exemples", link: "/en/markdown-examples" },
    //         ]
    //       },
    //     ],
    //     // 英文环境下的文档页面底部页脚
    //     footer: {
    //       message: 'All content on this website released under ... license',
    //       copyright: 'Copyright © 2026 1224HuangJin'
    //     },
    //     // 英文环境下的独立时间显示格式（重写了全局配置，将 timeStyle 缩短为 medium 避免英文排版过长）
    //     lastUpdated:{
    //       text: 'Last update at',
    //       formatOptions: {
    //         dateStyle: 'full',
    //         timeStyle: 'medium', // 缩短英文下的具体时间长度（例如显示为：5:55:55 PM）
    //         forceLocale: true,
    //       }
    //     },                  
    //     // 英文环境下的独立编辑链接提示语
    //     editLink: {
    //       pattern: "https://github.com/1224HuangJin/Vitepress-Template/edit/main/:path",
    //       text: "Edit this page on GitHub"
    //     },
    //     // 将英文环境的右方侧边栏的内容显示几乎所有标题
    //     outline: {
    //       level: 'deep'
    //     },
    //   } 
    // } 
  } 
});
