<h1 align="center">Antigravity 汉化管理中心</h1>

<p align="center">
  <b>Google Antigravity 桌面客户端简体中文汉化工具</b><br>
  <i>作者：YunLingHUI (@MoFenginto)</i>
</p>

<p align="center">
  <a href="https://github.com/MoFenginto/Antigravity-Hans/releases"><img src="https://img.shields.io/github/v/release/MoFenginto/Antigravity-Hans?style=flat-square&color=2F71E3" alt="最新版本"></a>
  <img src="https://img.shields.io/badge/适配-Antigravity%202.43.0-2F71E3?style=flat-square" alt="适配版本">
  <img src="https://img.shields.io/badge/平台-Windows%20%7C%20macOS%20%7C%20Linux-17171C?style=flat-square" alt="支持平台">
  <img src="https://img.shields.io/badge/授权-免费开源%20%7C%20禁止倒卖-DE5555?style=flat-square" alt="授权">
</p>

---

## 实机对比

<p align="center">
  <b>Antigravity 2.43.0 英文原版 vs 简体中文（左右滑动对比）</b><br>
  <img src="assets/demo_compare_slide.gif" alt="Antigravity 中英文实机滑动对比" width="820" />
</p>

---

## 核心功能

- **纯内存模式（推荐）**：不修改原版 `app.asar` 与签名，一键热注或停用，自动同步本机官方静态语言包，支持独立「刷新窗口」。
- **深度固化模式**：微创补丁支持原生右键菜单汉化与直接双击启动，随时一键还原官方原版。
- **官方词库对齐**：对齐 Antigravity `2.43.0` 官方简体中文词库并补齐漏译，严格保护对话正文与代码块不被误译。
- **词条自定义与托盘守护**：内置暗黑词条编辑器即时热推；支持开机静默托盘守护、V8 8GB 大内存与快捷方式接管。
- **原生侧边栏面板（MCP App）**：单文件零依赖内置 MCP 服务端，一键接入 Antigravity 原生侧边栏，直接在客户端内实时开关中文、搜索编辑词条并与桌面端互通词库。

---

## 管理工具界面

<p align="center">
  <img src="assets/demo_manager_dashboard.png" alt="汉化控制中心" width="760" />
</p>

<details>
<summary>查看更多界面（词条自定义 / 关于与更新日志）</summary>

<p align="center">
  <img src="assets/demo_dictionary_editor.png" alt="词条自定义中心" width="760" />
</p>
<p align="center">
  <img src="assets/demo_about_sponsor.png" alt="关于与更新日志" width="760" />
</p>

</details>

---

## 快速使用

### Windows（推荐）

1. 前往 [Releases](https://github.com/MoFenginto/Antigravity-Hans/releases/latest) 下载 `Antigravity-Hans-Manager.exe`（单文件绿色版，无需依赖）。
2. 双击运行：
   - **纯内存模式**：保持 Antigravity 运行，点击「开启纯内存中文」即刻生效；
   - **原生侧边栏**：在桌面端点击一键安装，重启或刷新后即可在 Antigravity 左侧栏打开「汉化管理中心」面板；
   - **开机守护**：开启「开机静默托盘守护」与「接管快捷方式」，以后直接点官方图标即可自动生效；
   - **深度固化**：退出 Antigravity 后点击「一键深度固化汉化」。

### Linux / macOS

```bash
curl -fsSL https://raw.githubusercontent.com/MoFenginto/Antigravity-Hans/main/install.sh | bash
```

还原官方英文：

```bash
curl -fsSL https://raw.githubusercontent.com/MoFenginto/Antigravity-Hans/main/install.sh | bash -s -- --uninstall
```

---

## 免责声明

- **非官方性质**：本项目为第三方开源界面汉化工具，与 Google 及 Antigravity 官方无任何隶属、授权或合作关系。
- **使用风险自担**：纯内存模式仅在渲染层做界面文本显示替换，不改动原版客户端文件；深度固化模式会修改本地客户端归档文件（支持随时一键还原），请按需选择并自行评估使用风险。
- **隐私与合规**：工具完全本地运行，不收集、上传或读取任何账号凭据、对话内容与个人隐私数据；严禁将本项目用于任何商业收费、打包转售或违反相关服务条款的用途。

## 许可说明

由 **YunLingHUI (@MoFenginto)** 独立维护，永久免费开源，严禁任何形式的收费打包或二手倒卖。
