# 深蓝突袭 · 潜艇题材竖屏弹幕射击

驾驶「蓝鲸号」深潜海沟，拖动走位、自动开火，靠连击倍率冲击高分，击碎机械母舰。纯前端网页游戏，手机竖屏单手可玩，点开就玩。

## 在线试玩

https://ji989.github.io/deep-blue-raid/

> 站点的 GitHub Pages 源需在仓库设置里选 “GitHub Actions” 一次，之后由工作流自动发布。
> 国内访问 GitHub Pages 偶尔会慢，打不开时可以换用豆包托管镜像。

## 操作

- 按住屏幕拖动 → 走位，松开停手，火力自动输出
- 吃鱼雷补给、靠近拾取解锁，靠连击堆高倍率
- 三颗生命，撞到水母等机械生物会掉命

## 技术说明

- `index.html` + `assets/` 是构建产物（Vite 分包），需整目录一起部署，不能单独拿 index.html
- 原始工程为 TypeScript + Vite + 开源 Liko 引擎，仓库只放可玩产物
- 部署：GitHub Actions 拉取最新构建 zip → 解包提交 → GitHub Pages 发布

## 更新游戏

在 Actions 里手动运行 `Deploy game to GitHub Pages`（workflow_dispatch），或往 `main` 推一次提交，工作流会重新拉取最新构建并刷新 Pages。

## 版权与授权

本作品版权归作者所有（© 2026 季治宇 / ji989），**保留所有权利**。仓库对外公开仅为方便在线试玩与静态托管，**不构成对任何使用方式的授权**：不得复制、修改、再分发，不得用于商业用途。完整条款见 [LICENSE](LICENSE)。

本仓库不适用 MIT、Apache-2.0 等任何开源协议；需要商用、二创或移植授权请通过 Issues 联系作者。
