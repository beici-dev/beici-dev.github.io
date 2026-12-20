# beici-dev.github.io

个人网站：项目索引 + 每个仓库的用法、应用场景与边界。内容优先，不收集访问数据。

A project site for research software, published at <https://beici-dev.github.io>.

## 引用与归档 / Citation and archiving

每发布一个版本都会归档到 Zenodo 并获得 DOI；概念 DOI 指向全部版本。

- 版本 DOI：待首次发布后回填
- 概念 DOI：待首次发布后回填
- 临时归档标识（Software Heritage，无需账号）：`swh:1:snp:b1146f299ebbeb77cf06cd13bffb16899a2b90b6`
- 元数据：`CITATION.cff`、`.zenodo.json`
- 发布流程：`docs/RELEASING.md`

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 输出到 dist/
npm run check    # 构建 + HTML 校验 + axe 无障碍 + 链接检查
```

## 结构

- `src/content/projects/*.md`：一个项目一个文件；frontmatter 控制卡片与排序。
- `src/content/notes/*.md`：技术笔记（中文与英文）。
- `src/data/repos.json`：GitHub 公开元数据快照（star、fork、issue、最近推送、许可证）。
- `src/pages/`：首页、项目索引、项目详情、Research、Notes、About。
- `src/styles/global.css`：设计系统（纸面质感、衬线正文、深浅色自动切换）。
- `.github/workflows/deploy.yml`：推送到 `main` 后自动部署 GitHub Pages（含 HTML 校验、axe 无障碍与链接检查）。
- `docs/`：发布流程（RELEASING）、维护清单（MAINTENANCE）与审计记录（AUDIT-2026-12）。

## GitHub 元数据

构建前运行：

```bash
python3 scripts/sync-github.py   # 需要已登录的 gh
```

CI 里用 `GH_TOKEN` 自动执行，因此星数、issue 数与最近推送时间会随部署更新；本地离线时使用已提交的 `src/data/repos.json` 快照。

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
