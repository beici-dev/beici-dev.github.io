# beici-dev.github.io

个人网站：项目索引 + 每个仓库的用法、应用场景与边界。内容优先，不收集访问数据。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 输出到 dist/
```

## 结构

- `src/content/projects/*.md`：一个项目一个文件；frontmatter 控制卡片与排序。
- `src/pages/`：首页、项目索引、项目详情、Notes、About。
- `src/styles/global.css`：设计系统（浅色/深色自动切换）。
- `.github/workflows/deploy.yml`：推送到 `main` 后自动部署 GitHub Pages。

## 新增一个项目

在 `src/content/projects/` 新建 Markdown，例如 `new-tool.md`：

```yaml
---
title: new-tool
tagline: "一句话定位。"
repo: https://github.com/beici-dev/new-tool
status: active
language: Python
topics: [tag-a, tag-b]
order: 14
---
```

正文写 `## 它解决什么问题`、`## 使用`、`## 应用场景`、`## 边界`。

## 部署

仓库名必须是 `beici-dev.github.io`；在 GitHub 仓库 Settings → Pages 选择 **GitHub Actions** 作为来源，推送 `main` 即可。
