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

个人介绍在 [index.html](index.html)，论文在 [_data/papers.yml](_data/papers.yml)，页面模板在 [_layouts](_layouts)。GitHub Pages 从 `main` 的根目录构建。已安装 Jekyll 3.10 和 kramdown-parser-gfm 时可运行 `jekyll serve` 本地预览。

## 字体和插画

[Newsreader](assets/newsreader-OFL.txt) 和 [Noto Serif SC](assets/notoserifsc-OFL.txt) 使用 SIL Open Font License。中文姓名使用 Google Fonts 提供的三字子集。

<details>
<summary>首页插画的生成记录</summary>

[首页插画](assets/desk.webp) 由内置工具 image_gen 生成，以下是原始提示词。

> Create a polished standalone editorial illustration for the hero of a natural language researcher's personal website. A gorgeous, playful two-ink risograph pen drawing, a vintage computer zine meets a sophisticated Japanese bookstore tote graphic. Wide horizontal format around 3:2, completely transparent background. A fluffy black cat with two mischievous wide light eyes and fine whiskers sprawls lazily ON TOP of a chunky early 1980s off-white personal computer like a small square Macintosh, one paw hanging over the front top edge, its long tail curling up to the right. Computer large, seen from slightly above in three-quarter view, screen facing left towards the viewer, side panel visible on right. Deep vivid cobalt blue CRT screen with a single large white rounded chat bubble containing three blue dots horizontally. A thick coiled cord and detailed small old keyboard in front. To the left of the computer on the ground, a short uneven stack of two or three blue clothbound academic books with a steaming ceramic mug perched on top. A few scattered little hand-drawn cobalt four-point glints and black expressive ticks and ink hatching around the subjects. Fine broken horizontal ground lines only. NO scene background, NO desk edges or table legs. A cohesive compact asymmetrical composition with a lively silhouette, width about 1.45 times the height, centered, fills canvas but keep every object visible. Confident irregular hand ink contours, solid near-black furry silhouette and crisp ivory whites, bold ultramarine blue accents (#254fff), fine black stippling, scratching and hatching in the shadows, tactile analog screen printing and comic detailing, witty and charming, readability at small size. No other colors, no gradients, no 3D, no photorealism, no text, no letters, no logos, no brand marks, no border, no white sticker outline. Preserve opaque warm white areas within objects and a transparent exterior.

</details>
