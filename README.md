# 林雪淇 · 产品作品集

一个零依赖的静态个人作品集，用来展示两个项目案例与 GitHub 上的课程实验：

- **线上地址**：https://suky77.github.io/
- 首页：个人定位、两个项目概览、工作方法、关于、代码与实验。
- 案例 01：[专业交换 · 遇见你](projects/zhuanjiao.html)。
- 案例 02：[TapTap Game Jam](projects/taptap.html)。

后续更新时，在 `portfolio-site/` 内修改并提交到 `main` 分支，推送到 `origin main` 后 GitHub Pages 会自动重建；不需要其他部署操作。

## 技术说明

- 纯 HTML + CSS + 原生 JavaScript，无需构建、无框架、无运行时依赖。
- 字体使用访问者系统已有的中文与西文字体，不请求第三方字体或统计脚本。
- 不设置 Cookie、不接入访问统计、不收集表单数据。
- 所有图片均已放在本站 `assets/images/` 中；页面可以离线/本地完整预览。
- 响应式布局覆盖桌面、平板与手机，并支持键盘操作和 `prefers-reduced-motion`。

## 本地预览

在这个目录的上一级运行：

```powershell
python -m http.server 8000 --directory portfolio-site
```

打开 `http://localhost:8000/`。也可以直接双击 `index.html` 预览。

## 部署到 GitHub Pages

站内 canonical、Open Graph 和 sitemap 目前按个人站点地址 `https://suky77.github.io/` 配置。推荐直接用这个地址部署：

1. 在 GitHub 新建公开仓库，名称必须为 `Suky77.github.io`。
2. 只把 `portfolio-site/` 目录里的文件提交到该仓库的 `main` 分支根目录（不是把父目录一起提交）。
3. 在仓库的 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch**，分支选 `main`、目录选 `/(root)`，保存。
4. 等待 GitHub Actions 完成，访问 `https://suky77.github.io/`。

命令示例（在 `portfolio-site/` 目录中运行；先确认没有把个人简历或原始策划案放进这个目录）：

```bash
git init
git add .
git commit -m "Publish portfolio site"
git branch -M main
git remote add origin https://github.com/Suky77/Suky77.github.io.git
git push -u origin main
```

如果仓库名或域名不同，需要同步替换三个 HTML 中的 canonical、`og:url`、`og:image` 地址，以及 `robots.txt` 与 `sitemap.xml` 中的域名。

## 已落实的隐私边界

公开页面只包含与求职相关的职业信息：姓名、学校、专业、届别、可到岗状态、GitHub 链接、项目结果与公开仓库摘要。当前版本故意不包含：

- 手机号、个人邮箱、学校邮箱、学号、QQ/微信、住址或身份证件信息；
- 原始简历 PDF、原始活动策划案全文、预算、赞助商条款、内部人员或群组信息；
- 同事、同学、导师姓名；
- 访问统计、广告、第三方追踪脚本或外链字体。

注意：Git 历史也是公开的。不要为了“以后再说”而先把含个人信息的材料提交后再删除；删除当前文件不能自动清除历史。如需公开简历，应另做不含手机号、学号和学校邮箱的去敏版本。

## 内容与素材归属

- `专业交换 · 遇见你`：网页中的流程与任务视图是依据原始策划案的信息重新绘制的**机制示意**，不是界面截图，也不是 Figma 原型的复制。界面原型由团队原型设计同学完成，本人负责需求、规则、沟通与验收。
- `TapTap Game Jam`：`taptap-menu.webp` 与 `taptap-title-light.webp` 来自团队项目仓库 `Suky77/taptapgamejam` 的公开美术资源，仅用于展示项目背景。本人角色是技术开发，不主张美术、玩法或关卡设计。公开发布前请确认团队允许展示作品画面。
- GitHub 仓库摘要为整理时的快照；若仓库描述或内容更新，请同步修改首页的 `repo-grid` 区域。

## 更新指引

- **换案例内容**：编辑 `projects/` 下对应 HTML 的 `<article class="case-article">`。
- **改首页数据**：数字分别位于首页项目卡片及两个案例页；请保持真实、可解释、可复现。
- **换社交分享图**：替换 `assets/images/og-cover.png`，保持 1200 × 630。
- **加公开联系邮箱**：建议使用专门的求职邮箱，不使用包含学号的学校邮箱；在联系区增加 `mailto:` 按钮，同时更新隐私说明。
- **发布前搜索**：在 `portfolio-site/` 内搜索手机号、学号、学校邮箱、真实简历文件名等敏感字符串，确认零命中。
