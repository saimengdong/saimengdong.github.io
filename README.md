# saimengdong.github.io

一个 **科技风个人博客**，使用原生 HTML / CSS / JavaScript 实现，零构建、零依赖，部署在 GitHub Pages。

## 特性

- Canvas 粒子网络背景 + 鼠标交互
- 故障风（Glitch）标题动画、打字机副标题
- 玻璃拟态卡片、霓虹渐变配色
- 滚动显现、技能条动画、数字滚动
- 响应式布局，支持移动端与 `prefers-reduced-motion`
- 3 篇示例文章，可自由替换为自己的内容

## 目录结构

```
├── index.html          # 首页（关于 / 技能 / 项目 / 博客 / 联系）
├── 404.html            # 自定义 404
├── assets/css/style.css
├── assets/js/main.js
├── favicon.svg
└── posts/              # 文章页
```

## 本地预览

直接双击 `index.html` 即可，或启动任意静态服务器：

```bash
npx serve .
```

## 部署

本仓库为 GitHub 用户主页仓库（`saimengdong.github.io`），推送到默认分支后 GitHub Pages 自动构建，访问：

**https://saimengdong.github.io**

## 许可证

MIT
