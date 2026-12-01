# 羞狗鮮食 Shy Dog Fresh Food

[![Deploy to GitHub Pages](https://github.com/lukellllook/shydog-fresh-food/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/lukellllook/shydog-fresh-food/actions/workflows/deploy-pages.yml)

一款免费、开源的狗狗鲜食计算器：输入体重与活动量算出每日热量与建议喂食克重，按比例调配肉类、内脏、蔬果，并实时对照 **AAFCO / NRC / FEDIAF** 营养标准检核。支持繁体中文、简体中文与英文三语切换。

**在线体验：<https://lukellllook.github.io/shydog-fresh-food/>**

## 功能

- **每日热量计算**：`RER = 70 × 体重^0.75`，叠加活动系数与减重/增重目标，展示分步计算过程。
- **食材配方调配**：按克数录入肉类、内脏、骨骼、蔬果等食材，实时汇总热量与营养。
- **营养检核**：对照 AAFCO / NRC / FEDIAF 标准，提示蛋白质、脂肪、钙磷比等偏差。
- **煮熟换算**：根据生食总热量与煮熟后总重得出食物密度，换算每日喂食克重。
- **狗狗档案**：多只狗狗的体重、活动量、目标管理，首页直接展示每日建议热量。
- **份量目标**：支持任意天数输入，按目标总量拆分每日份量。
- **多语言**：繁體中文 / 简体中文 / English，切换即时生效并本地持久化。

## 技术栈

- [Taro 4](https://taro-docs.jd.com/) + React 18 + TypeScript
- Sass（设计稿 750px，`designWidth: 750`）
- 构建目标：H5（GitHub Pages）、微信小程序、React Native

## 本地开发

```bash
npm install
npm run dev:h5       # H5 开发模式
npm run dev:weapp    # 微信小程序开发模式（用微信开发者工具打开 dist）
```

## 构建

```bash
npm run build:h5     # 输出到 dist/
npm run build:weapp  # 输出到 dist/
```

H5 部署在子路径时可通过环境变量指定资源前缀：

```bash
H5_PUBLIC_PATH=/shydog-fresh-food/ npm run build:h5
```

## 部署到 GitHub Pages

仓库已配置 GitHub Actions 工作流 [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml)：

1. 推送到 `main` 分支（或在 Actions 页手动触发 `Deploy to GitHub Pages`）。
2. 首次部署需在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 工作流会以 `H5_PUBLIC_PATH=/shydog-fresh-food/` 构建 H5 并发布 `dist` 目录。

## SEO

- 完整的 `title` / `description` / `keywords` / canonical，以及 Open Graph、Twitter Card。
- `WebApplication` 结构化数据（JSON-LD），声明免费、多语言与功能列表。
- [`public/robots.txt`](public/robots.txt) 与 [`public/sitemap.xml`](public/sitemap.xml) 在构建时复制到产物根目录。
- 使用 browser 路由（URL 无 `#`），构建时额外生成 `404.html` 作为 GitHub Pages 的深链接回退。

## 目录结构

```
config/          Taro 构建配置（dev / prod / index）
public/          robots.txt、sitemap.xml 等站点级静态文件
src/
  assets/        图片资源
  components/    通用组件（AppShell / PageHeader / TabBar）
  data/          食材、分类、营养标准数据
  i18n/          多语言
  pages/         页面（首页 / 计算 / 狗狗列表 / 详情 / 编辑 / 设置）
  services/      本地存储服务
  utils/         热量与营养计算工具
  index.html     H5 模板（含 SEO 元信息）
```

## 免责声明

计算结果仅供参考，不能替代兽医或宠物营养师的专业建议。请根据狗狗的实际身体状况调整饮食。
