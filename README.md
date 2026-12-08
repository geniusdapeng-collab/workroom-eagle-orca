# 鹰眼 ORCA

适用于咨询团队的开源工作室。管理企业档案、客户资料、报告草稿和任务回执。关键访谈、最终诊断与高风险结论由授权顾问裁决。

[English](README_EN.md) · [ORCA 设计](docs/ORCA-EAGLE.md) · [Apache-2.0](LICENSE) · [源码基线](https://github.com/geniusdapeng-collab/workroom-eagle/tree/e0ce7cca72065867ef246618cb2b7f562d215604)

## 本地启动

1. 安装仓库指定的 Node.js 与 pnpm，运行 `pnpm install --frozen-lockfile`。通过 `cp .env.example .env` 建立本机配置，启用独立的 PostgreSQL 17 + pgvector。使用 Docker 时运行 `docker compose up -d postgres`。
2. 网页管理员可通过终端环境设置 `WORKLOOM_ORCA_OWNER_EMAIL` 和 `WORKLOOM_ORCA_OWNER_PASSWORD`（12–128 字符），然后运行 `pnpm preview:all`。首启后清除密码变量。在 PC 或移动工作台用邮箱密码登录。移动端工作区识别码为 `eagle-production`。桌面源码入口为 `pnpm app`。
3. PC、移动工作台和客户前台默认使用端口 3530、3531、3532。客户入口需要部署方配置可信 H5 签名与工作区映射。实际模型和其他连接器由运营方配置。

启动应用迁移并装入咨询岗位、围栏和技能。客户、档案内容、咨询项目、工单、报告和任务回执等待真实业务写入。历史夹具仅通过显式测试入口写入隔离库。

## 在 Orca 中验证

打开仓库并等待锁定依赖安装。运行 `pnpm orca:verify` 核对产品身份、装机事务、咨询交付约束和三端投影。涉及数据库的工作树使用各自的数据库与端口。
