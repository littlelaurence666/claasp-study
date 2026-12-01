# CLAASP 研习台

[在线访问](https://littlelaurence666.github.io/claasp-study/)

面向中文读者的对称密码学习站，包含 20 章学习材料、200 个术语和教学练习。本站不是 CLAASP 官方项目。论文及上游文档的出处见网站内的「资料与版本」及章节引用。

## 本地预览

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，然后打开 `http://127.0.0.1:8000/`。网站仅使用静态 HTML、CSS 和 JavaScript，无需后端或 API 密钥。

## 目录结构

- `index.html`：站点入口与全局布局
- `css/`：主题与界面样式表（`site.css`、`theme.css`、`scene-story.css`）
- `data/`：20 章研习目录、课程正文、术语释义与 CLAASP v3.2.0 源码清单数据
- `js/`：核心交互逻辑、代码高亮与 `js/scenes/` 场景动效脚本
- `assets/`：图标（`icons/`）、插画资源（`images/`）及随附字体（`fonts/`）

## 许可

本仓库的原创前端代码采用 [MIT 许可证](LICENSE)。教学内容、插画、字体、第三方材料和上游 CLAASP 项目不在这项授权范围内。

随附字体适用 SIL Open Font License，见 [Cormorant Garamond](assets/fonts/Cormorant-Garamond-OFL.txt) 和 [Noto Serif SC](assets/fonts/Noto-Serif-SC-OFL.txt)。其他第三方材料保留各自的许可及署名。
