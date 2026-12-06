# 云途Agent（zh-CN 中文版）同步维护指南

本仓库 fork 自上游 `BaaRai/ARTEX`（原始作者 Autumn-27 的仓库已转私有，BaaRai 为社区维护线）。

## 分支结构

| 分支 | 内容 | 用途 |
|---|---|---|
| `main` | 纯上游代码，跟踪 `upstream/main`，不含自定义改动 | 同步上游的基准 |
| `zh-cn` | `main` + 品牌定制 commit（logo、名称、登录用户名、zh-CN 词表品牌词） | **日常部署/构建用的分支** |

上游远程已配置为 `upstream → https://github.com/BaaRai/ARTEX`。

## 中文界面

上游 v0.7 起内置官方 i18n（`web/src/i18n/`），简体中文语言包 `zh-CN.json` 约 2800 条翻译。
界面语言按浏览器语言自动匹配（中文浏览器自动用简体），也可在 **系统设置 → Preferences** 手动切换。
**本 fork 不再维护手工硬编码翻译**（v0.6 时期的做法已废弃），中文完全走上游官方词表。

## 品牌定制内容（zh-cn 分支与 main 的唯一差异）

- `web/public/logo.svg/logo.png/logo.webp`、`web/src/app/icon.png`：云途Agent 徽标
- `web/src/config/app-config.ts`：`name`/`copyright` 改为云途Agent
- `(auth)/login|setup`、`app-sidebar`、`change-password-dialog`：用户名与 alt 显示云途Agent；logo 去掉 `brightness-0 invert` 滤镜（新徽标自带底色）
- `server/auth.go`：登录同时接受 `云途Agent` 和 `ARTEX` 用户名（JWT subject 内部仍为 ARTEX）
- `web/src/i18n/locales/zh-CN.json`：约 10 条品牌词值替换（标题、欢迎语、版本横幅、Telegram 等）。保留未改：环境变量名（`ARTEX_*`）、`X-Keenable-Title: ARTEX` 协议头、AGPL 归属声明（"本软件（ARTEX）"、"ARTEX 项目作者"——许可证要求保留署名）
- `cmd/artex/main.go`：启动日志云途Agent

## 上游更新后的同步流程

```bash
# 1) main 快进合并上游（此分支不引入自定义改动，永不冲突）
git fetch upstream
git checkout main
git merge --ff-only upstream/main
git push origin main

# 2) 把品牌 commit 挪到新的 main 上
git checkout zh-cn
git rebase main
git push --force-with-lease origin zh-cn
```

GitHub 网页上的 **Sync fork → Update branch** 等价于第 1 步；第 2 步需在命令行完成。

## 冲突说明

品牌 commit 只动 14 个文件、约 40 行，冲突极少：

- 上游改了 logo 文件或登录/setup 页结构 → 冲突较小，按新结构重新贴品牌即可
- `zh-CN.json` 是冲突最可能的文件：上游增删词条时逐行合并即可；品牌条目在词表中按 key 排序位置固定
- 上游若把 `ARTEX` 品牌字符串挪了位置（重命名变量、改组件），对照本文件"品牌定制内容"一节重新找落点

```bash
git add <冲突文件> && git rebase --continue   # 解决后继续
git rebase --abort                            # 中途放弃
```

## 部署

构建/部署请基于 `zh-cn` 分支：

```bash
git checkout zh-cn
cp .env.example .env        # 改 POSTGRES_PASSWORD，填 LLM key
docker compose up -d --build
```

验证：`cd web && npm install && npx tsc --noEmit && npm run test:i18n && npm run build:static`，后端 `go build ./...`。
