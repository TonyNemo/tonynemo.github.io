# 杨云翊 · Yunyi Yang

[主页](https://tonynemo.github.io/) · [技术博客](https://tonynemo.github.io/blog/) · [RSS](https://tonynemo.github.io/feed.xml)

## 写一篇文章

在 [`_posts` 里新建文件](https://github.com/TonyNemo/tonynemo.github.io/new/main/_posts)，按 `YYYY-MM-DD-英文短名.md` 命名。日期用实际发布日期，短名决定文章地址。

```markdown
---
title: "文章标题"
description: "一两句话简介，用于博客列表和 RSS。"
---

在这里写 Markdown 正文。
```

提交到 `main` 后，GitHub Pages 自动构建，文章出现在 `/blog/英文短名/`、博客列表和 RSS。这里是公开仓库，未准备公开的草稿请留在本地。

- 正文默认按中文排版。英文文章可在文件头加 `lang: en`。站点的语言按钮切换导航和界面，文章保留原文。
- 可以省略 `description`，列表会使用正文开头。图片放在 `assets/`，用 `![图注](/assets/文件名.png)` 引用。
- [发布记录](https://github.com/TonyNemo/tonynemo.github.io/actions)可查看每次部署的状态。

## 维护主页

姓名和主页链接在 [_layouts/default.html](_layouts/default.html)，论文在 [_data/papers.yml](_data/papers.yml)，页面模板在 [_layouts](_layouts)。GitHub Pages 从 `main` 的根目录构建。已安装 Jekyll 3.10 和 kramdown-parser-gfm 时可运行 `jekyll serve` 本地预览。

## 字体

[Newsreader](assets/newsreader-OFL.txt) 和 [Noto Serif SC](assets/notoserifsc-OFL.txt) 使用 SIL Open Font License。中文姓名使用 Google Fonts 提供的三字子集。
