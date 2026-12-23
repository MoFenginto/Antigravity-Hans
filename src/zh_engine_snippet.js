// Antigravity 纯内存静默汉化引擎 (Zero-FOUC Instant In-Memory Engine)
/* __ANTIGRAVITY_ZH_ENGINE_V2__ */
// ============================================================================
// Antigravity 100% 全量纯中文零闪烁即时汉化引擎 (Zero-FOUC Instant Localization)
// (原生节点创建拦截 + 属性拦截 + 微任务同步观察 + 长词绝对优先 + 零破坏防护)
// ============================================================================
try {
  (function() {
    if (typeof window === 'undefined') return;
    const ENGINE_REV = '1.0.0-r5';
    if (window.__antigravityStandaloneZhInstalled && window.__agEngineVersion === ENGINE_REV && !window.__antigravityForceReload) {
      if (typeof window.reapplyAntigravityZh === 'function') window.reapplyAntigravityZh();
      return;
    }
    window.__antigravityStandaloneZhInstalled = true;
    window.__agEngineVersion = ENGINE_REV;

    // 共享核心扩展词典（纯内存模式与原生菜单拦截共用，不再受 require 环境限制）
    var zhNativeMap = window.__agZhNativeMap = {
            "New": "最新",
            "Leaving Soon": "即将下线",
            "Paid Pro": "Pro 会员专享",
            "Paid Ultra": "Ultra 会员专享",
            "Extra High": "极高",
            "Minimal": "极简",
            "Runs on this machine": "在当前电脑上本地运行",
            "Runs in a cloud environment": "在云端环境中运行",
            "Cloning locally…": "正在克隆到本地...",
            "Cloning locally...": "正在克隆到本地...",
            "Search Hosts…": "搜索主机...",
            "Search Hosts...": "搜索主机...",
            "No hosts in ~/.ssh/config yet": "在 ~/.ssh/config 中暂无主机记录",
            "No matching hosts": "无匹配的主机",
            "Create a project on a machine you reach over SSH. It opens in that host's own window.": "在可通过 SSH 访问的远程机器上创建项目。它将在该主机独立的窗口中打开。",
            "Configure allowed and denied URLs for the browser subagent. It runs in the built-in browser, so no separate browser install is needed.": "配置浏览器子智能体允许与禁止访问的网址规则。它在内置浏览器中运行，无需单独安装浏览器。",
            "Configure allowed and denied URLs for the browser subagent (invoked with /browser). Requires": "配置浏览器子智能体（通过 /browser 调用）允许与禁止访问的网址规则。需要",
            "Return to Inbox": "放回收件箱",
            "Resolve": "标记为已解决",
            "Replace the default browser right-click menu with quick actions.": "使用快捷操作菜单替代浏览器默认的右键菜单。",
            "Search settings": "搜索设置项",
            "Reply in thread": "在子线程中回复",
            "Open conversation": "打开对话",
            "Sent as a quiet FYI (delivered on next turn without waking agent)": "作为静默提示发送（将在下一轮对话送达，不会立即唤醒智能体）",
            "Previous (older) match (Shift+Enter)": "上一个匹配项 (Shift+Enter)",
            "Next (newer) match (Enter)": "下一个匹配项 (Enter)",
            "Close search (Esc)": "关闭搜索 (Esc)",
            "Organization prepaid wallet is empty": "组织预付费余额已用尽",
            "Environment paused": "运行环境已暂停",
            "Resume it to see its git changes.": "恢复环境后可查看其 Git 变更。",
            "Creates a git worktree of this repository, with a working copy of its own.": "为当前仓库创建一个拥有独立工作副本的 Git 工作树。",
            "Choose the models Orchestrator uses. A larger, smarter orchestrator model with a faster, cheaper executor gives high quality for fewer tokens.": "选择任务编排器使用的模型组合。用更强大聪明的编排模型搭配更快速省钱的执行模型，以更少 Token 换取高质量结果。",
            "Default uses server-managed routing and Orchestrator quota. Custom pins specific models for orchestration and execution.": "“默认”使用服务端智能路由与编排配额；“自定义”可为编排和执行分别固定指定模型。",
            "Enter value (hidden after saving; multiline supported)": "输入值（保存后将隐藏显示；支持多行文本）",
            "Saved securely. Secret values are hidden after saving.": "已安全保存。机密内容在保存后将隐藏显示。",
            "Render display math in leqno style (left-justified tags).": "使用 leqno 样式渲染块级数学公式（编号标签左对齐）。",
            "Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.": "开启严格 LaTeX 保真模式（若输入包含 LaTeX 不支持的特性将报错）。",
            "Git-on-Borg repository used when creating a new Cog workspace from your initial prompt (e.g., chromium/chromium/src or android/platform/superproject).": "通过初始提示词创建新 Cog 工作区时使用的 Git-on-Borg 仓库（例如 chromium/chromium/src）。",
            "Fill": "填充",
            "Uses Chrome DevTools via MCP for efficient debugging, troubleshooting and browser automation. Use when debugging web pages, automating browser interactions, analyzing performance, or inspecting network requests. This skill does not apply to `--slim` mode (MCP configuration).": "使用 Chrome DevTools MCP 进行网页调试、性能分析、网络请求排查与浏览器自动化交互（不适用于 --slim 精简模式）。",
            "Manage local Antigravity conversations programmatically over HTTP+JSON: create a new conversation (with an optional initial prompt), list conversations, read conversation metadata and run state, rename, archive, pin, star, tag, or group conversations, and delete conversations. Use when the user asks to list, rename, pin, star, archive, delete, or start conversations, including the current one, or when a script, plugin, or automation needs to manage conversations outside of subagent tool calls.": "通过 HTTP+JSON 接口以编程方式管理本地 Antigravity 对话：创建、列表、重命名、归档、置顶、星标、分组、读取运行状态与删除。",
            "Build, package, and debug MCP Apps for Antigravity: MCP server tools whose results render as interactive UI in the conversation, in the side pane, or full-page from the sidebar. Use when adding a UI to an MCP tool, building or theming the app itself, packaging it as a plugin, or debugging an app that doesn't render or behave as expected.": "为 Antigravity 构建、打包和调试 MCP 交互式界面应用，使其工具结果可在对话、侧边栏或全页中以交互 UI 渲染。",
            "Migrates the user's MCP servers, skills, slash commands, subagents, and instruction files from other coding agents (Claude Code, Codex, Cursor, Gemini CLI) into one new Antigravity plugin. Use when the user wants to bring over, import, or migrate their setup or config from another agent or tool. Don't use for installing Marketplace plugins or authoring a new plugin from scratch (use the plugin skill).": "将其他 AI 编程工具（Claude Code、Codex、Cursor、Gemini CLI）的 MCP 服务器、技能、斜杠命令、子智能体和规则迁移打包为一个全新的 Antigravity 插件。",
            "(Preview & Quota Heavy) Run a swarm: several agents working in parallel on one task, each in its own conversation, collaborating through a shared message board. Use when the work splits into pieces that can be done at the same time, or when a second pair of eyes should check the first pair's work.": "（预览版 · 消耗较高配额）启动蜂群协作：多个智能体在各自独立对话中并行处理同一任务的不同拆分子项，并通过共享消息板协同汇报与交叉审核。",
            "ONLY for the native-swarm worker whose brief says it is the monitor. On a timer, it checks whether the whole swarm has stalled and calls on the one member who can unstick it. Coordinators and other workers: do not load this.": "仅限原生蜂群协作中指定为“监控员”的成员使用：定时检查整个蜂群是否停滞并唤醒对应成员（协调者与其他成员请勿加载）。",
            "ONLY for the coordinator of an active /swarm session. What the coordinator writes so the Swarm UI's Overview can show the swarm's goal, its groups of work and a screenshot timeline; load it before you brief and add the first workers. Outside /swarm, do not load this.": "仅限活动 /swarm 会话中的协调者使用：用于编写蜂群目标、工作分组与截图时间线概览，请在分配首批工作成员前加载。",
            "Open SSH Host": "打开 SSH 远程主机",
            "Connect to SSH Host": "连接到 SSH 远程主机",
            "Enter [user@]host[:port], or pick a host from your SSH config.": "输入 [用户名@]主机[:端口]，或从您的 SSH 配置文件中选择主机。",
            "Then create the project in its window.": "然后在打开的窗口中创建项目。",
            "Enter [user@]host[:port], or pick a host from your SSH config. Then create the project in its window.": "输入 [用户名@]主机[:端口]，或从您的 SSH 配置文件中选择主机。然后在打开的窗口中创建项目。",
            "Connect": "连接",
            "Choose File…": "选择文件...",
            "Choose File...": "选择文件...",
            "~/.ssh/config (default)": "~/.ssh/config (默认)",
            "(default)": "(默认)",
            "No hosts in ": "在 ",
            " yet. Type one above.": " 中暂无主机记录，请在上方输入。",
            "No hosts in ~/.ssh/config yet. Type one above.": "在 ~/.ssh/config 中暂无主机记录，请在上方输入。",
            "Hide from this list": "从此列表中隐藏",
            "Show in the list again": "重新在列表中显示",
            "Hidden hosts": "已隐藏的主机",
            "1 hidden host": "1 个已隐藏的主机",
            "Remove from Recent": "从最近使用中移除",
            "A host can't contain spaces.": "主机地址不能包含空格。",
            "The Hub sent an unexpected response.": "服务中枢返回了意外的响应。",
            "connect() resolved to an unexpected value": "connect() 返回了意外的值",
            "SSH host": "SSH 主机",
            "SSH Host": "SSH 主机",
            "SSH Config": "SSH 配置文件",
            "Show Details": "显示详情",
            "Recent": "最近使用",
            "use default": "使用默认配置",
            "Use default": "使用默认配置",
            "Hey there, what should we build today?": "你好，今天想构建什么？",
            "Welcome back. Where should we pick up?": "欢迎回来。我们从哪里继续？",
            "Good to see you. What's next?": "很高兴见到你。接下来做什么？",
            "Copy": "复制",
            "Table options": "表格操作选项",
            "Breadcrumb": "面包屑导航",
            "Open in Side Panel": "在侧边栏中打开",
            "Open with": "打开方式",
            "Open in tab": "在新标签页中打开",
            "Copy link": "复制链接",
            "Copy command": "复制命令",
            "Copy code": "复制代码",
            "Copy version details": "复制版本详情",
            "Copied version details": "已复制版本详情",
            "Copy transcript": "复制对话记录",
            "Copied transcript": "已复制对话记录",
            "Copy error messages": "复制错误信息",
            "Copy gh auth login command": "复制 gh 身份登录命令",
            "Hide Error": "隐藏错误",
            "Show Error": "显示错误",
            "Hide advanced": "隐藏高级选项",
            "Cmd+click to open": "按住 Cmd 并点击打开",
            "Ctrl+click to open": "按住 Ctrl 并点击打开",
            "Inspect element to comment": "审查元素并添加批注",
            "Exit inspect element mode (Esc)": "退出元素审查模式 (Esc)",
            "View or edit comment": "查看或编辑批注",
            "Add Comment": "添加批注",
            "Save Comment": "保存批注",
            "Edit Comment": "编辑批注",
            "Remove from history": "从历史记录中移除",
            "Dismiss notification": "忽略通知",
            "Dismiss error": "关闭错误提示",
            "Dismiss Tip": "关闭提示",
            "Dismiss suggestion": "忽略建议",
            "Dismiss microphone warning": "关闭麦克风警告",
            "Dismiss artifact update notice": "关闭产物更新通知",
            "Dismiss text selection notice": "关闭文本选中提示",
            "Previous card": "上一张卡片",
            "Next card": "下一张卡片",
            "Click to disable tool": "点击禁用工具",
            "Click to enable tool": "点击启用工具",
            "Review permissions": "审查权限",
            "Open in File Manager": "在文件资源管理器中打开",
            "Open in File Explorer": "在文件资源管理器中打开",
            "Reveal in File Explorer": "在文件资源管理器中显示",
            "Reveal in Finder": "在访达中显示",
            "Open search in external browser": "在外部浏览器中打开搜索",
            "Knowledge Work": "知识工作模式",
            "Simplified interface for research, writing, and everyday tasks.": "面向调研、写作与日常任务的精简界面。",
            "Software Engineering": "软件工程模式",
            "Full interface for coding, developer tools, and managing agents.": "面向编程开发、开发者工具与智能体管理的完整界面。",
            "Enable telemetry": "启用遥测数据收集",
            "Marketing emails": "接收推广邮件",
            "Tool permissions": "工具调用权限",
            "Network access rules": "网络访问规则",
            "File access rules": "文件访问规则",
            "Plugin permissions": "插件权限",
            "Changes plugins can make without asking.": "插件无需询问即可执行的操作变更。",
            "Modify permissions for file and terminal tools.": "修改文件与终端工具的操作权限。",
            "Cloud Permissions": "云端权限",
            "Enable sandbox mode": "启用沙箱模式",
            "Security preset": "安全预设",
            "Permission preset": "权限预设",
            "Input Box": "对话输入框",
            "Queued messages": "排队中的消息",
            "Choose which key sends a message in the chat composer.": "选择在对话输入栏中发送消息的按键。",
            "Press Enter to send, Shift+Enter for a new line.": "按 Enter 发送，按 Shift+Enter 换行。",
            "Press Ctrl+Enter to send, Enter for a new line.": "按 Ctrl+Enter 发送，按 Enter 换行。",
            "Press Cmd+Enter to send, Enter for a new line.": "按 Cmd+Enter 发送，按 Enter 换行。",
            "Enter to send": "按 Enter 发送",
            "Send message": "发送消息",
            "Font size": "字体大小",
            "Code Preview": "代码预览",
            "Custom context menus": "自定义右键菜单",
            "Screen reader mode": "屏幕阅读器模式",
            "Conversation steps": "对话步骤展示粒度",
            "Conversation width": "对话区宽度",
            "Terminal placement": "终端停靠位置",
            "Markdown artifact width": "Markdown 产物宽度",
            "Context and quota indicator": "上下文与配额指示器",
            "Markdown view mode": "Markdown 视图模式",
            "Enable notifications for agent": "启用智能体系统通知",
            "Enable sounds for agent": "启用智能体提示音",
            "Browser actuation rules": "浏览器自动化操作规则",
            "Browser JavaScript execution policy": "浏览器 JavaScript 执行策略",
            "Enable browser agent": "启用浏览器智能体",
            "Open links in": "链接打开方式",
            "Download location": "下载保存位置",
            "Prevent sleep": "阻止系统休眠",
            "Keep in menu bar": "保留在菜单栏中",
            "Device name": "设备名称",
            "Enter device name...": "输入设备名称...",
            "Remote Control link": "远程控制链接",
            "Your plan:": "您的套餐：",
            "Enable AI credit overages": "允许超额使用 AI 点数",
            "Developer-only tools. These settings do not affect other users.": "仅供开发者使用的工具。这些设置仅保存在本地，不会影响其他用户。",
            "Background color picker": "背景色选择器",
            "Foreground color picker": "前景色选择器",
            "Accent color picker": "强调色选择器",
            "Background": "背景色",
            "Foreground": "前景色",
            "Accent": "强调色",
            "Contrast": "对比度",
            "Comment on Selection": "对选中内容发表批注",
            "Side Question Selection": "针对选中内容发起旁路提问",
            "Terminal: Select All": "终端：全选",
            "New Window": "新建窗口",
            "Application Menu": "应用程序菜单",
            "Orchestrator Settings": "编排器设置",
            "Orchestrator model selection": "编排器模型选择",
            "Orchestrator Model": "编排器模型",
            "Executor Model": "执行器模型",
            "Carries out the plan: searches, edits, builds, and tests. Pick a faster, cheaper model.": "负责执行计划：搜索、编辑、构建与测试，建议选择响应更快、成本更低的模型。",
            "Orchestrator": "任务编排器",
            "Manage your keybinding scheme and customize shortcuts in VS Code.": "管理您的快捷键方案并在 VS Code 中自定义键位绑定。",
            "Keybinding Scheme": "快捷键方案",
            "Choose between non-colliding VS Code defaults or standalone Antigravity chords.": "选择无冲突的 VS Code 默认快捷键，或使用独立的 Antigravity 组合键。",
            "Customize Shortcuts": "自定义快捷键",
            "All active Antigravity shortcuts and user keybinding overrides are managed directly by VS Code.": "所有已激活的 Antigravity 快捷键和用户自定义覆盖项均直接由 VS Code 管理。",
            "VS Code Default": "VS Code 默认方案",
            "Antigravity (AGY) Style": "Antigravity (AGY) 风格",
            "VS Code keyboard shortcuts": "VS Code 键盘快捷键",
            "Customize Sidebar": "自定义侧边栏",
            "Show Automations": "显示自动化任务",
            "Show Plugins": "显示插件入口",
            "Subtitle": "副标题显示",
            "Decorations": "状态角标与装饰",
            "Manual Order": "手动排序",
            "Working Section": "工作进行中分组",
            "Auto-Resolve": "自动归类已解决",
            "Last Activity": "最近活动时间",
            "Inbox Mode": "收件箱模式",
            "Needs Input": "等待输入",
            "Unread": "未读消息",
            "Inbox": "收件箱",
            "Resolved": "已解决",
            "Clear Browsing Data?": "清除浏览数据？",
            "Choose what to clear from the built-in browser. It can't be undone.": "选择要从内置浏览器中清除的数据，此操作无法撤销。",
            "Cookies by Site": "按站点查看 Cookie",
            "Sites with cookies": "包含 Cookie 的站点",
            "Search sites...": "搜索站点域名...",
            "No sites have cookies in the built-in browser.": "内置浏览器中暂无任何站点存储 Cookie。",
            "Cleared built-in browser data": "已清除内置浏览器数据",
            "Cleared built-in browser history": "已清除内置浏览器历史记录",
            "Cookies the built-in browser stores for each site.": "内置浏览器为各个站点保存的 Cookie 数据。",
            "Couldn't clear browsing data. Try again.": "无法清除浏览数据，请重试。",
            "Browsing data": "浏览数据",
            "Clear history, cookies and site data from the built-in browser, or manage cookies for each site.": "清除内置浏览器的历史记录、Cookie 与站点数据，或按站点单独管理。",
            "Address bar": "地址栏",
            "Address bar suggestions": "地址栏建议",
            "Close downloads": "关闭下载列表",
            "Close references": "关闭引用列表",
            "References": "参考引用",
            "File path breadcrumbs": "文件路径面包屑",
            "What counts as a document": "哪些文件会被统计为文档",
            "Documents": "文档资料",
            "Browser steps": "浏览器操作步骤",
            "Browser Use": "浏览器使用控制",
            "Resize side question panel": "调整旁路提问面板大小",
            "Previous side question": "上一个旁路提问",
            "Next side question": "下一个旁路提问",
            "Delete side question": "删除旁路提问",
            "Minimize side question": "最小化旁路提问",
            "Stop side question": "停止旁路提问",
            "Continue as a new conversation": "作为新对话继续",
            "This side question isn't available in this conversation.": "当前对话中不可用此旁路提问。",
            "The main conversation's input isn't available right now.": "主对话的输入框当前暂不可用。",
            "Insert into main conversation": "插入到主对话中",
            "Send a message in the main conversation first to start a side question": "请先在主对话中发送一条消息以开启旁路提问",
            "Personal agent running as you": "以您本人身份运行的个人智能体",
            "Shared agent for your team": "团队共享智能体",
            "New agent": "新建智能体",
            "No agents": "暂无智能体",
            "Delete agent": "删除智能体",
            "Filter agents": "筛选智能体",
            "Coordinators Options": "协调器选项",
            "Plugins Options": "插件选项",
            "Show or Hide Plugins": "显示或隐藏插件",
            "Coordinator name": "协调器名称",
            "Choose icon and color": "选择图标与颜色",
            "Filter plugins": "筛选插件",
            "Review bundle before adding": "添加前审查扩展包",
            "No longer available": "已下架或不再可用",
            "Installed separately": "已单独安装",
            "Disabling or removing this bundle doesn't affect it.": "禁用或移除此集合包不会影响已单独安装的项。",
            "Clone from Remote": "从远程克隆",
            "Clone from This Computer": "从当前电脑克隆",
            "Toggle Virtual Machine": "切换虚拟机",
            "Back to home": "返回首页",
            "Reload app": "重新加载应用",
            "Stop Task": "停止任务",
            "Interrupt Agent": "中断智能体",
            "Media actions": "媒体操作",
            "Recent files": "最近文件",
            "Capture Screenshot": "捕获屏幕截图",
            "Capture Console Logs": "捕获控制台日志",
            "Good Response": "回复不错",
            "Bad Response": "回复欠佳",
            "Cancel questionnaire": "取消问卷询问",
            "Type your own answer": "输入您自己的回答",
            "Remove audio": "移除音频",
            "Confirm Selection": "确认选择",
            "Zoom out (-)": "缩小界面 (-)",
            "Zoom in (+)": "放大界面 (+)",
            "Filter rows": "筛选行",
            "Clear row filter": "清除行筛选",
            "Filter files": "筛选文件",
            "Clear file filter": "清除文件筛选",
            "Clear filter": "清除筛选",
            "Clear Search": "清除搜索",
            "Switch To": "切换到",
            "Manage hooks": "管理钩子 (Hooks)",
            "New automation": "新建自动化任务",
            "Start Automation": "启动自动化任务",
            "Remove trigger": "移除触发器",
            "Close Logs Modal": "关闭日志弹窗",
            "Context usage": "上下文使用率",
            "Conversation Telemetry": "对话遥测信息",
            "Telemetry": "遥测统计",
            "Unsent draft": "未发送草稿",
            "Stalled": "已停滞",
            "Provisioning": "正在准备环境中",
            "Active": "运行中",
            "Updating": "正在更新",
            "Ready": "已就绪",
            "Pending": "等待中",
            "Disconnected": "已断开连接",
            "Couldn't connect": "无法连接",
            "Permission denied": "权限被拒绝",
            "Already exists": "已存在",
            "Not found": "未找到",
            "Not Found": "未找到",
            "Unknown error": "未知错误",
            "Try again": "重试",
            "Select": "选择",
            "Select an option": "选择一个选项",
            "Select...": "请选择...",
            "Saved": "已保存",
            "Replace with": "替换为",
            "Replace with New": "替换为新建",
            "UI plugins": "界面插件",
            "Build With Google plugins": "Build With Google 扩展插件",
            "Include Jetski default customizations": "包含默认内置自定义配置",
            "Allow microphone access to start Voice": "请允许访问麦克风以开启语音模式",
            "No microphone found. Connect one.": "未检测到麦克风设备，请先连接。",
            "Microphone is in use or unavailable.": "麦克风正被其他程序占用或不可用。",
            "Microphone didn't respond.": "麦克风未响应。",
            "Microphone blocked": "麦克风权限被阻止",
            "Voice dictation unavailable": "语音听写暂不可用",
            "Stop transcription": "停止语音转写",
            "Previous voice": "上一个音色",
            "Next voice": "下一个音色",
            "Listening. Ask anything.": "正在聆听，请随时提问。",
            "Upload to Agent": "上传给智能体",
            "Save Video": "保存视频",
            "Download video": "下载视频",
            "Download image": "下载图片",
            "Connecting to language server...": "正在连接到语言服务...",
            "Action requires your attention": "有操作需要您的关注确认",
            "Requesting your permission to open URL:": "请求您的授权以打开链接：",
            "Requesting your permission:": "正在请求您的授权：",
            "Sign out of this server?": "确定退出此服务器吗？",
            "Remote instance is unreachable": "远程实例当前不可达",
            "The remote workspace is not running": "远程工作区当前未运行",
            "Available CEL field tokens and helpers": "可用的 CEL 字段与辅助函数",
            "Indexed CEL helper functions": "索引化的 CEL 辅助函数",
            "Available CEL helper functions": "可用的 CEL 辅助函数",
            "Self-watch target presets": "自监视目标预设",
            "When it runs": "触发时机",
            "Where": "执行位置",
            "When": "触发条件",
            "Name": "名称",
            "Task": "任务",
            "Prompt": "提示词",
            "Reads": "读取权限",
            "File reads": "文件读取",
            "File writes": "文件写入",
            "Terminal commands": "终端命令",
            "Commands outside sandbox": "沙箱外命令",
            "Browser actions": "浏览器操作",
            "Read files": "读取文件",
            "Write files": "写入文件",
            "Permission": "权限",
            "Get Started": "立即开始",
            "Get started": "立即开始",
            "Pull Requests": "拉取请求 (PR)",
            "Refresh all credentials": "刷新全部凭据",
            "Reset to preset": "重置为预设值",
            "Reset overrides": "重置覆盖设置",
            "Manage License": "管理许可证",
            "Billing model": "计费模式",
            "Pay As You Go": "按量付费",
            "Available licenses": "可用许可证",
            "Not signed in": "未登录",
            "System default app": "系统默认应用",
            "Customizations views": "自定义面板视图",
            "Cloud conversation": "云端对话",
            "Conversation name": "对话名称",
            "New conversation button": "新建对话按钮",
            "Workspace mismatch actions": "工作区不匹配操作",
            "Failed to send": "发送失败",
            "Failed to attach file": "附加文件失败",
            "Failed to process image": "处理图片失败",
            "Failed to capture screenshot": "截取屏幕失败",
            "Failed to load media": "加载媒体文件失败",
            "Failed to read file": "读取文件失败",
            "Downloading Update": "正在下载更新",
            "Install Update": "安装更新",
            "Installing Update": "正在安装更新",
            "Checking for updates...": "正在检查更新...",
            "Update Available": "发现新版本可用",
            "The agent has questions for you:": "智能体有几个问题需要向您请教：",
            "The agent has a question for you:": "智能体有一个问题需要向您请教：",
            "Requesting your permission in Terminal:": "正在内置终端中请求您的授权：",
            "GitHub API rate limit exceeded. Try again shortly.": "已超过 GitHub API 访问速率限制。请稍后重试。",
            "Show in File Manager": "在文件资源管理器中显示",
            "Code block": "代码块",
            "Code snippet": "代码片段",
            "This file type is not currently supported in remote mode": "远程模式下当前暂不支持此文件类型",
            "Your sign-in needs an update. Sign in again to use Voice.": "您的登录状态需要更新。请重新登录以使用语音模式。",
            "Your sign-in needs an update.": "您的登录状态需要更新。",
            "Sign in again": "重新登录",
            "Privacy Settings": "隐私设置",
            "System Settings": "系统设置",
            "Microphone blocked in browser site settings.": "麦克风在浏览器站点设置中已被禁止访问。",
            "Microphone blocked in system settings.": "麦克风在操作系统设置中已被禁止访问。",
            "Atom One Light": "Atom One 浅色主题",
            "Atom One Dark": "Atom One 深色主题",
            "Response actions": "操作选项",
            "Agent said": "智能体说",
            "You said": "你说",
            "Agent working": "智能体正在执行",
            "Pin conversation": "置顶对话",
            "Unpin conversation": "取消置顶对话",
            "Archive conversation": "归档对话",
            "Unarchive conversation": "取消归档对话",
            "Copy Conversation Markdown": "复制对话 Markdown 内容",
            "Swarm": "蜂群协作",
            "Agent Edits": "智能体编辑变更",
            "Accept Step": "接受此步骤",
            "Reject Step": "拒绝此步骤",
            "Search Conversations": "搜索全部对话",
            "Stop Voice Recording": "停止语音录音",
            "Toggle Word Wrap": "切换自动换行",
            "Toggle Project Selector": "切换项目选择器",
            "Toggle Environment Selector": "切换运行环境选择器",
            "Split Terminal": "拆分终端视图",
            "Split Conversation Vertically": "垂直拆分对话视图",
            "Split Conversation Horizontally": "水平拆分对话视图",
            "New Terminal Tab": "新建终端标签页",
            "Add to Chat": "添加到对话",
            "Terminal: Add to Chat": "终端：添加到对话",
            "Open in Code Search": "在代码搜索中打开",
            "Reset Zoom": "重置界面缩放",
            "Code Search": "代码全文检索",
            "Refresh gcert Credentials": "刷新 Google 身份凭据 (gcert)",
            "Daily limit": "每日配额上限",
            "Daily Limit": "每日配额上限",
            "Weekly limit": "每周配额上限",
            "Opens external link": "打开外部链接",
            "Open external link": "打开外部链接",
            "External Link": "外部链接",
            "External link": "外部链接",
            "Background Task": "后台任务",
            "Background Tasks": "后台任务列表",
            "No update service found": "未检测到可用的更新服务",
            "Unavailable": "暂不可用",
            "Type validation failed": "类型校验失败",
            "Connect to SSH Host…": "连接到 SSH 远程主机...",
            "Stop SSH Server…": "停止 SSH 服务...",
            "Connect to SSH Host...": "连接到 SSH 远程主机...",
            "Stop SSH Server...": "停止 SSH 服务...",
            "No coordinators": "暂无多智能体协调器",
            "Side Questions": "旁路提问",
            "Side Question": "旁路提问",
            "CEL Expression Reference": "CEL 条件表达式参考文档",
            "Browser downloads": "内置浏览器下载管理",
            "Toggle Line Wrap": "切换自动换行",
            "Go to Prompt": "跳转到对应提示词",
            "Download Location": "下载保存路径",
            "Folder where files downloaded in the built-in browser are saved.": "内置浏览器下载文件的默认保存文件夹。",
            "Change...": "更改...",
            "Browsing History": "浏览历史记录",
            "Clear visited URLs and autocomplete suggestions from the built-in browser.": "清除内置浏览器中访问过的网页链接与自动补全建议。",
            "Voice mode": "语音模式",
            "Voice": "音色选择",
            "The voice used in Voice mode. Powered by Gemini Live.": "语音模式所使用的音色，由 Gemini Live 强劲驱动。",
            "Change": "更改",
            "Microphone": "麦克风",
            "Input device for voice mode and dictation.": "用于语音交互模式与听写的音频输入设备。",
            "System default": "系统默认设备",
            "How loud Antigravity's voice is.": "设置 Antigravity 语音回复的音量大小。",
            "Voice mode": "语音模式",
            "Voice": "音色",
            "The voice used in Voice mode. Powered by Gemini Live.": "语音模式所使用的音色，由 Gemini Live 强劲驱动。",
            "Not set": "未设置",
            "Change": "更改",
            "Microphone": "麦克风",
            "Input device for voice mode and dictation.": "用于语音交互模式与语音听写的音频输入设备。",
            "System default": "系统默认设备",
            "How loud Antigravity's voice is.": "设置 Antigravity 语音回复的音量大小。",
            "Voice volume": "语音音量",
            "Chime volume": "提示声音量",
            "projects": "个项目",
            "Chat": "对话界面",
            "Conversation Steps": "对话步骤展示粒度",
            "Choose how much detail is shown during a conversation.": "选择在智能体对话与执行任务期间展示的细节详细程度。",
            "Verbose": "详细全量模式",
            "Font": "界面字体",
            "Google Sans": "Google Sans (官方字体)",
            "Project 4K": "4K 极简沉浸项目视图",
            "More options": "更多选项",
            "Conversations": "全部对话",
            "Projects": "项目空间",
            "User message": "用户消息",
            "Message input": "对话消息输入框",
            "just now": "刚刚",
            "Describe the bug you encountered...": "请详细描述您遇到的问题、异常现象或改进建议...",
            "Please list the steps to reproduce the issue": "请列出重现该问题的具体操作步骤",
            "Search shortcuts...": "搜索快捷键...",
            "Search shortcuts": "搜索快捷键",
            "Open Conversation Picker": "打开对话切换器",
            "Open File Search": "打开文件快速检索",
            "New Conversation": "新建对话",
            "Go Back": "返回上一视图",
            "Go Forward": "前进至下一视图",
            "Automations": "自动化任务中枢",
            "New Tab": "新建标签页",
            "Reopen Closed Tab": "重新打开已关闭标签页",
            "Select Previous Conversation": "切换到上一个对话",
            "Select Next Conversation": "切换到下一个对话",
            "Move Conversation Up": "将对话在列表中上移",
            "Move Conversation Down": "将对话在列表中下移",
            "Previous Side Panel Tab": "切换到上一个侧边栏标签",
            "Next Side Panel Tab": "切换到下一个侧边栏标签",
            "Open Settings": "打开应用设置",
            "Open Conversation in New Tab": "在新标签页中打开对话",
            "Focus Input": "聚焦到输入框",
            "Toggle Model Selector": "切换模型选择器",
            "Toggle Voice Recording": "切换语音录制",
            "Mute Voice Mic": "静音麦克风输入",
            "Mute Voice Speaker": "静音语音扬声器输出",
            "Find in Pane": "在当前窗格中查找",
            "Add to Chat/Quote": "添加至对话 / 引用内容",
            "Archive This Conversation": "归档此对话",
            "Toggle Sidebar": "展开 / 折叠侧边栏",
            "Toggle Side Panel": "展开 / 折叠右侧面板",
            "Toggle Maximize Side Panel": "最大化 / 还原右侧面板",
            "Toggle Overview Panel": "切换全局总览面板",
            "Toggle Terminal": "展开 / 折叠终端控制台",
            "Plugin:": "扩展插件:",
            "Execute Commands In Project Folder": "在项目文件夹中执行命令",
            "Unknown: There was a network issue connecting to the server, please try again.": "未知错误：连接服务器出现网络异常，请重试。",
            "Error ID:": "错误标识 ID:",
            "Checked task": "已检查任务",
            "Conversation turns": "对话轮次",
            "Scroll turns up": "向上滚动轮次",
            "Undo to this point": "回滚到此节点",
            "Start Voice mode": "开启语音模式",
            "Cancel (Ctrl+D)": "取消 (Ctrl+D)",
            "Side Panel": "侧边栏面板",
            "切换 Side Panel": "切换侧边栏面板",
            "Prompt Draft": "提示词草稿",
            "Check for Updates": "检查更新",
            "Checking for Updates...": "正在检查更新...",
            "Downloading Update...": "正在下载更新...",
            "Restart to Update": "重启以应用更新",
            "No updates available": "当前已是最新版本，无可用更新",
            "Preparing download...": "正在准备下载...",
            "Downloading the Antigravity binary…": "正在下载 Antigravity 核心组件…",
            "Exhausted download filename collision attempts": "下载文件名防重命名冲突重试已耗尽",
            "Connect to WSL": "连接到 WSL (Windows Linux 子系统)",
            "Reopen Locally": "在本地重新打开",
            "Cannot open folder": "无法打开文件夹",
            "Folder is on the Windows filesystem": "文件夹位于 Windows 文件系统中",
            "Open workspace": "打开工作区",
            "Open workspaces": "打开工作区列表",
            "Binary not found": "未找到核心运行程序",
            "Failed to list WSL distros:": "获取 WSL 发行版列表失败：",
            "Failed to persist window state:": "保存窗口状态失败：",
            "Failed to persist WSL distro choice:": "保存 WSL 发行版选择失败：",
            "Choose a Passkey": "选择通行密钥 (Passkey)",
            "Select a passkey account to continue:": "选择一个通行密钥账号以继续：",
            "Passkeys": "通行密钥 (Passkeys)",
            "Passkey": "通行密钥",
            "Connecting to your device…": "正在连接到您的设备…",
            "Verify on your device to continue…": "请在您的设备上确认以继续…",
            "Passkey sign-in was cancelled": "通行密钥登录已取消",
            "Passkey sign-in timed out": "通行密钥登录超时",
            "Passkey sign-in cancelled by user": "用户已取消通行密钥登录",
            "Empty CTAP2 assertion response": "CTAP2 凭证断言响应为空",
            "Office URI Schemes": "Office 协议链接方案",
            "Timed": "计时耗时",
            'Rename': '重命名',
            'Rename This Conversation': '重命名此对话',
            'Rename conversation': '重命名对话',
            'Pin': '置顶',
            'Unpin': '取消置顶',
            'Pin This Conversation': '置顶此对话',
            'Unpin This Conversation': '取消置顶此对话',
            'Pin conversation': '置顶对话',
            'Unpin conversation': '取消置顶对话',
            'Mark Unread': '标记为未读',
            'Mark as Unread': '标记为未读',
            'Mark This Conversation as Unread': '将此对话标记为未读',
            'Mark Read': '标记为已读',
            'Mark as Read': '标记为已读',
            'Mark All as Read': '全部标记为已读',
            'Mark This Conversation as Read': '将此对话标记为已读',
            'Copy': '复制',
            'Copy Message': '复制消息',
            'Copy Conversation Markdown': '复制对话为 Markdown',
            'Copy Conversation ID': '复制对话 ID',
            'Copy File Name': '复制文件名',
            'Copy File Path': '复制文件路径',
            'Copy Path': '复制路径',
            'Copy Link': '复制链接',
            'Split': '拆分',
            'Split Right': '向右拆分',
            'Split Down': '向下拆分',
            'Split Up': '向上拆分',
            'Split Left': '向左拆分',
            'Split Terminal': '拆分终端',
            'Archive': '归档',
            'Archive conversation': '归档对话',
            'Archive This Conversation': '归档此对话',
            'Archive project': '归档项目',
            'Archive Workspace': '归档工作区',
            'Delete': '删除',
            'Delete conversation': '删除对话',
            'Delete This Conversation': '删除此对话',
            'Delete Project': '删除项目',
            'Delete Task': '删除任务',
            'Close': '关闭',
            'Close Tab': '关闭标签页',
            'Close Other Tabs': '关闭其他标签页',
            'Close Tabs to the Right': '关闭右侧标签页',
            'Open in External Browser': '在外部浏览器中打开',
            'Open in Built-in Browser': '在内置浏览器中打开',
            'Open Command Palette': '打开命令面板'
          };

    // 原生右键上下文菜单全递归深度汉化拦截钩子 (Native Context Menu Hook)
    try {
      if (typeof require === 'function') {
        const electron = require('electron');
        if (electron && electron.ipcRenderer && !electron.ipcRenderer.__zh_hooked) {
          electron.ipcRenderer.__zh_hooked = true;
          const rawInvoke = electron.ipcRenderer.invoke;

          function translateMenuRecursively(items) {
            if (!Array.isArray(items)) return items;
            return items.map(item => {
              if (!item || typeof item !== 'object') return item;
              const copy = Object.assign({}, item);
              if (typeof copy.label === 'string') {
                const t = copy.label.trim();
                if (zhNativeMap[t]) {
                  copy.label = copy.label.replace(t, zhNativeMap[t]);
                } else if (typeof translate === 'function') {
                  copy.label = translate(copy.label);
                }
              }
              if (Array.isArray(copy.submenu)) {
                copy.submenu = translateMenuRecursively(copy.submenu);
              }
              return copy;
            });
          }

          electron.ipcRenderer.invoke = function(channel, ...args) {
            if (channel === 'window:show-context-menu' && Array.isArray(args[0])) {
              args[0] = translateMenuRecursively(args[0]);
            }
            return rawInvoke.apply(this, [channel, ...args]);
          };
        }
      }
        } catch (e) {}

    // 2.35.2+ 上下文隔离环境：直接拦截 window.electronNative.showContextMenu（以及延迟兜底挂载）
    function __agTranslateNativeMenuStr(str) {
      if (!str || typeof str !== 'string') return str;
      if (typeof window !== 'undefined' && typeof window.__antigravityTranslateText === 'function') {
        const res = window.__antigravityTranslateText(str);
        if (res !== str) return res;
      }
      const nm = window.__agZhNativeMap;
      const t = str.trim();
      if (nm && nm[t]) return str.replace(t, nm[t]);
      return str;
    }
    function __agTranslateNativeMenuList(items) {
      if (!Array.isArray(items)) return items;
      return items.map((item) => {
        if (!item || typeof item !== 'object') return item;
        const cloned = Object.assign({}, item);
        if (typeof cloned.label === 'string') cloned.label = __agTranslateNativeMenuStr(cloned.label);
        if (typeof cloned.sublabel === 'string') cloned.sublabel = __agTranslateNativeMenuStr(cloned.sublabel);
        if (typeof cloned.toolTip === 'string') cloned.toolTip = __agTranslateNativeMenuStr(cloned.toolTip);
        if (Array.isArray(cloned.submenu)) cloned.submenu = __agTranslateNativeMenuList(cloned.submenu);
        return cloned;
      });
    }
    function installElectronNativeMenuHook() {
      try {
        if (typeof window !== 'undefined' && window.electronNative && typeof window.electronNative.showContextMenu === 'function' && !window.electronNative.__zh_menu_hooked) {
          window.electronNative.__zh_menu_hooked = true;
          const origShow = window.electronNative.showContextMenu.bind(window.electronNative);
          window.electronNative.showContextMenu = function(items, ...rest) {
            try {
              items = __agTranslateNativeMenuList(items);
            } catch (e) {}
            return origShow(items, ...rest);
          };
          return true;
        }
      } catch (e) {}
      return false;
    }
    if (!installElectronNativeMenuHook()) {
      setTimeout(installElectronNativeMenuHook, 200);
      setTimeout(installElectronNativeMenuHook, 1200);
    }

    // 1. 严格按字符长度降序排序的词典数据占位符
    const rawPhrases = [
  [
    "Changes plugins can make without asking.",
    "插件无需询问即可进行的更改。"
  ],
  [
    "Your connection to this site is not secure",
    "您与此网站之间建立的连接不安全"
  ],
  [
    "Checking...",
    "正在检查…"
  ],
  [
    "Collapse queued messages",
    "收起排队消息"
  ],
  [
    "Archive",
    "归档"
  ],
  [
    "Nothing is running right now",
    "当前没有正在运行的内容"
  ],
  [
    "Resume 1 comment draft",
    "继续编辑 1 份评论草稿"
  ],
  [
    "Queue message",
    "将消息加入队列"
  ],
  [
    "Expand table",
    "展开表格"
  ],
  [
    "Now",
    "现在"
  ],
  [
    "Allow access to this resource?",
    "允许访问此资源？"
  ],
  [
    "Blocked, needs input",
    "已阻止，需要输入"
  ],
  [
    "Waiting for computer app access approval",
    "等待计算机应用访问审批"
  ],
  [
    "Credentials expired. This automation will not run until credentials are refreshed",
    "凭据已过期。在刷新凭据前，此自动化任务将无法运行。"
  ],
  [
    "Zip attachment",
    "ZIP 附件"
  ],
  [
    "Taking Screenshot",
    "正在截屏"
  ],
  [
    "MCP error",
    "MCP 错误"
  ],
  [
    "This host cannot create a workspace there.",
    "此主机无法在该位置创建工作区。"
  ],
  [
    "Add MCP Servers",
    "添加 MCP 服务器"
  ],
  [
    "Alt text:",
    "替代文本："
  ],
  [
    "Post Tool Use",
    "工具使用后"
  ],
  [
    "Credentials expiring soon. Refresh credentials to keep this automation running",
    "凭据即将过期。请刷新凭据以保持此自动化任务运行。"
  ],
  [
    "Email",
    "电子邮箱"
  ],
  [
    "Name",
    "名称"
  ],
  [
    "Create a project on this computer or remotely.",
    "在此计算机上或远程创建项目。"
  ],
  [
    "Key is required.",
    "键不能为空。"
  ],
  [
    "Disabled by your organization",
    "已被您的组织停用"
  ],
  [
    "Automation saved",
    "自动化任务已保存"
  ],
  [
    "No plugins available in the marketplace.",
    "插件市场中暂无可用插件。"
  ],
  [
    "Application Menu",
    "应用菜单"
  ],
  [
    "The browser session restarted; earlier tabs were closed.",
    "浏览器会话已重启；之前的标签页已关闭。"
  ],
  [
    "Copied",
    "已复制"
  ],
  [
    "Copy Link",
    "复制链接"
  ],
  [
    "Couldn't return conversation to Inbox",
    "无法将对话移回收件箱"
  ],
  [
    "New automation",
    "新建自动化任务"
  ],
  [
    "Higher limits on AI Pro",
    "AI Pro 提供更高用量限额"
  ],
  [
    "Waiting for response... (Esc to minimize)",
    "正在等待响应…（按 Esc 键最小化）"
  ],
  [
    "No models are enabled by your organization policy. Contact your administrator to allow models.",
    "您的组织政策未启用任何模型。请联系您的管理员以允许使用模型。"
  ],
  [
    "Add a message...",
    "添加消息…"
  ],
  [
    "Blocked by Organization Policy",
    "已被组织政策阻止"
  ],
  [
    "Close Panel",
    "关闭面板"
  ],
  [
    "Checking Remote Control…",
    "正在检查远程控制…"
  ],
  [
    "Add MCP Server",
    "添加 MCP 服务器"
  ],
  [
    "From a plugin",
    "来自插件"
  ],
  [
    "Not found",
    "未找到"
  ],
  [
    "This page wants to connect to a HID device",
    "此页面请求连接到 HID 设备"
  ],
  [
    "The agent is waiting for your input.",
    "智能体正在等待您的输入。"
  ],
  [
    "Browse Connectors",
    "浏览连接器"
  ],
  [
    "Include unstaged changes",
    "包含未暂存的更改"
  ],
  [
    "14 days",
    "14 天"
  ],
  [
    "Get notified when the agent needs your attention or completes a task.",
    "在智能体需要您注意或完成任务时接收通知。"
  ],
  [
    "Added",
    "已添加"
  ],
  [
    "Your quota for this model is running low.",
    "您使用此模型的配额即将用完。"
  ],
  [
    "Request Review",
    "请求审查"
  ],
  [
    "Code Preview",
    "代码预览"
  ],
  [
    "Reading terminal:",
    "正在读取终端："
  ],
  [
    "Skipped",
    "已跳过"
  ],
  [
    "Allow the browser agent to download a file?",
    "允许浏览器智能体下载文件？"
  ],
  [
    "Allow/deny specific terminal commands.",
    "允许/拒绝特定终端命令。"
  ],
  [
    "Try attaching fewer files at once or splitting large folders into smaller uploads.",
    "请尝试一次附加更少的文件，或将大型文件夹拆分为多次上传。"
  ],
  [
    "Switch to default text direction",
    "切换为默认文本方向"
  ],
  [
    "All active Antigravity shortcuts and user keybinding overrides are managed directly by VS Code.",
    "所有生效的 Antigravity 快捷键和用户按键绑定覆盖设置均由 VS Code 直接管理。"
  ],
  [
    "Open with",
    "打开方式"
  ],
  [
    "The voice used in Voice mode. Powered by Gemini Live.",
    "语音模式中使用的语音。由 Gemini Live 提供支持。"
  ],
  [
    "Clear visited URLs and autocomplete suggestions from side panel preview.",
    "清除侧边栏预览中访问过的 URL 和自动补全建议。"
  ],
  [
    "Fires before a tool step executes.",
    "在工具步骤执行前触发。"
  ],
  [
    "Resolved",
    "已解决"
  ],
  [
    "View Page",
    "查看网页"
  ],
  [
    "Search",
    "搜索"
  ],
  [
    "Agents",
    "智能体"
  ],
  [
    "You are subscribed to the best Google Workspace plan.",
    "您已订阅最高级别的 Google Workspace 方案。"
  ],
  [
    "Requesting your permission to open URL:",
    "请求您授权打开 URL："
  ],
  [
    "Blocked",
    "已阻止"
  ],
  [
    "Open Source Code",
    "打开源代码"
  ],
  [
    "These MCP allowlist rules are enforced by your organization's administrator.",
    "这些 MCP 允许列表规则由您的组织管理员强制执行。"
  ],
  [
    "Context usage",
    "上下文用量"
  ],
  [
    "Couldn't move conversation",
    "无法移动对话"
  ],
  [
    "Hooks run local commands automatically during agent lifecycle events with access to conversation context.",
    "Hook 会在智能体生命周期事件发生时自动运行本地命令，并可访问对话上下文。"
  ],
  [
    "MCP Servers Disabled",
    "MCP 服务器已停用"
  ],
  [
    "Language",
    "语言"
  ],
  [
    "Copied transcript",
    "已复制对话记录"
  ],
  [
    "Manage API Key",
    "管理 API 密钥"
  ],
  [
    "Agent can scroll on browser pages to access more content.",
    "智能体可以在浏览器页面上滚动以访问更多内容。"
  ],
  [
    "Voice transcript",
    "语音对话记录"
  ],
  [
    "Control what the agent can access and run without asking for approval.",
    "控制智能体无需请求批准即可访问和运行的内容。"
  ],
  [
    "Choose where terminal sessions appear.",
    "选择终端会话的显示位置。"
  ],
  [
    "Only stored on your machine.",
    "仅存储在您的计算机上。"
  ],
  [
    "Open in full conversation",
    "在完整对话中打开"
  ],
  [
    "Update",
    "更新"
  ],
  [
    "Stage and amend all changes into the current commit",
    "暂存所有更改并将其修正到当前提交中"
  ],
  [
    "Adding...",
    "正在添加…"
  ],
  [
    "You don't have access to this link, so its title couldn't be added.",
    "您无权访问此链接，因此无法添加其标题。"
  ],
  [
    "Sites in Chrome",
    "Chrome 中的网站列表"
  ],
  [
    "Rules",
    "规则"
  ],
  [
    "Read",
    "读取"
  ],
  [
    "Zoom Out",
    "缩小"
  ],
  [
    "New Conversation in Separate Cloud Environment",
    "在独立云端环境中新建对话"
  ],
  [
    "Changes",
    "更改"
  ],
  [
    "Create with Prompt",
    "使用提示词创建"
  ],
  [
    "Open video",
    "打开视频"
  ],
  [
    "Dismiss",
    "关闭"
  ],
  [
    "Match Whole Word (ab)",
    "全字匹配 (ab)"
  ],
  [
    "No matching project folders. Apply to use the custom URI.",
    "没有匹配的项目文件夹。点击“应用”即可使用自定义 URI。"
  ],
  [
    "The suggested plugin isn't in the marketplace.",
    "推荐的插件不在插件市场中。"
  ],
  [
    "Sending…",
    "正在发送…"
  ],
  [
    "The main conversation's input isn't available right now.",
    "主对话的输入框目前不可用。"
  ],
  [
    "Service temporarily unavailable. Please try again.",
    "服务暂时不可用。请重试。"
  ],
  [
    "Generating workspace name took > 7 seconds",
    "生成工作区名称耗时超过 7 秒"
  ],
  [
    "View network requests",
    "查看网络请求"
  ],
  [
    "Sort Projects",
    "排序项目"
  ],
  [
    "Scheduled run",
    "定时运行"
  ],
  [
    "Security preset",
    "安全预设"
  ],
  [
    "Get more access",
    "获取更多使用权限"
  ],
  [
    "Reset",
    "重置"
  ],
  [
    "Pick this back up…",
    "接着上次继续…"
  ],
  [
    "Using default worktree name",
    "使用默认工作树名称"
  ],
  [
    "Conversation",
    "对话"
  ],
  [
    "Global",
    "全局"
  ],
  [
    "Enable this plugin to manage its accounts.",
    "请启用此插件以管理其账号。"
  ],
  [
    "Connected account",
    "已连接的账号"
  ],
  [
    "Notification Preferences",
    "通知偏好设置"
  ],
  [
    "No changes to amend",
    "没有可修正的更改"
  ],
  [
    "Update Anyway",
    "仍然更新"
  ],
  [
    "Delete",
    "删除"
  ],
  [
    "Browser",
    "浏览器"
  ],
  [
    "Marketplace",
    "插件市场"
  ],
  [
    "Usage",
    "用量"
  ],
  [
    "Open on phone",
    "在手机上打开"
  ],
  [
    "Allow microphone access to start Voice",
    "允许访问麦克风即可开启语音功能"
  ],
  [
    "This page is excluded from computer view",
    "此页面已从电脑视图中排除"
  ],
  [
    "Loading Browser recording...",
    "正在加载浏览器录制内容…"
  ],
  [
    "Plugins",
    "插件"
  ],
  [
    "Active Skills",
    "活跃 Skill"
  ],
  [
    "Waiting for folders to finish zipping…",
    "正在等待文件夹压缩完成…"
  ],
  [
    "Billing model",
    "结算模式"
  ],
  [
    "Not in Workspace",
    "未关联工作区"
  ],
  [
    "No conversations found",
    "未找到任何对话"
  ],
  [
    "Open",
    "打开"
  ],
  [
    "Pull request numbers",
    "Pull Request 编号"
  ],
  [
    "Scrolling down in Browser",
    "正在浏览器中向下滚动"
  ],
  [
    "Manage",
    "管理"
  ],
  [
    "Relaunch",
    "重新启动"
  ],
  [
    "Send reply",
    "发送回复"
  ],
  [
    "Remote Control link",
    "远程控制链接"
  ],
  [
    "Hey there!",
    "您好！"
  ],
  [
    "Back to Browser",
    "返回浏览器"
  ],
  [
    "No computer steps recorded",
    "未记录任何电脑步骤"
  ],
  [
    "Please fill out all required argument values before continuing.",
    "请填写所有必填参数值，然后再继续。"
  ],
  [
    "Conversations (Archived)",
    "对话（已归档）"
  ],
  [
    "1 day",
    "1 天"
  ],
  [
    "Added plugins are available in new conversations and sync with Antigravity app.",
    "已添加的插件将在新对话中可用，并与 Antigravity 应用同步。"
  ],
  [
    "Change permissions on the remote computer",
    "在远程电脑上更改权限"
  ],
  [
    "The models of this machine are still loading.",
    "此机器的模型仍在加载中。"
  ],
  [
    "Loading branches…",
    "正在加载分支…"
  ],
  [
    "Using computer",
    "正在使用电脑"
  ],
  [
    "Retry",
    "重试"
  ],
  [
    "Help",
    "帮助"
  ],
  [
    "Filter files",
    "筛选文件"
  ],
  [
    "View MCP servers",
    "查看 MCP 服务器"
  ],
  [
    "Copied to clipboard",
    "已复制到剪贴板"
  ],
  [
    "Audio clip",
    "音频片段"
  ],
  [
    "Offline",
    "离线"
  ],
  [
    "browser · paused",
    "浏览器 · 已暂停"
  ],
  [
    "Restart",
    "重启"
  ],
  [
    "Analyzed Task Log",
    "已分析任务日志"
  ],
  [
    "Conversation Link",
    "对话链接"
  ],
  [
    "New hook name",
    "新 Hook 名称"
  ],
  [
    "Here's how you and your agents work together",
    "以下是您与智能体的协作方式"
  ],
  [
    "Browser Subagent Viewer",
    "浏览器子智能体查看器"
  ],
  [
    "Describe what you want. Your agent plans and builds it, and brings in other agents when needed.",
    "描述您的需求。您的智能体会进行规划和构建，并在需要时引入其他智能体。"
  ],
  [
    "Workspace URI query parameter",
    "工作区 URI 查询参数"
  ],
  [
    "Insert in terminal",
    "插入到终端"
  ],
  [
    "Branch Changes",
    "分支更改"
  ],
  [
    "Rename",
    "重命名"
  ],
  [
    "hourly, daily, or weekly schedule",
    "每小时、每天或每周时间表"
  ],
  [
    "Continue with Google Cloud",
    "使用 Google Cloud 账号继续"
  ],
  [
    "Main Agent",
    "主智能体"
  ],
  [
    "Enable telemetry",
    "启用遥测"
  ],
  [
    "Bundles",
    "组合包"
  ],
  [
    "Refreshed credentials for all automations.",
    "已为所有自动化任务刷新凭据。"
  ],
  [
    "Comment on plan",
    "评论计划"
  ],
  [
    "Try out early-stage features before they ship. These may be changed or removed at any time. These features are experimental, and we make no guarantees about performance or functionality.",
    "在正式发布前试用早期功能。这些功能随时可能更改或移除。这些功能均为实验性功能，我们不对其性能或功能作任何保证。"
  ],
  [
    "No sign-in required. This app is ready to use.",
    "无需登录。此应用已就绪，可以使用。"
  ],
  [
    "Add",
    "添加"
  ],
  [
    "Issue creation",
    "创建 Issue"
  ],
  [
    "Google One referral",
    "Google One 推荐计划"
  ],
  [
    "Needs attention",
    "需要您处理"
  ],
  [
    "Recent files",
    "近期文件"
  ],
  [
    "Reload",
    "重新加载"
  ],
  [
    "Notifications",
    "通知"
  ],
  [
    "Validate",
    "验证"
  ],
  [
    "Get access through my organization",
    "通过所在组织获取访问权限"
  ],
  [
    "MCP tools",
    "MCP 工具"
  ],
  [
    "Device name",
    "设备名称"
  ],
  [
    "Creating workspace…",
    "正在创建工作区…"
  ],
  [
    "Enlarged media",
    "放大的媒体"
  ],
  [
    "Couldn't load cookies.",
    "无法加载 Cookie。"
  ],
  [
    "Browser downloads",
    "浏览器下载"
  ],
  [
    "Allow",
    "允许"
  ],
  [
    "Configure allowed and denied URLs for reading.",
    "配置允许和拒绝读取的 URL。"
  ],
  [
    "Back",
    "返回"
  ],
  [
    "Ran",
    "已运行"
  ],
  [
    "Delete Workspace",
    "删除工作区"
  ],
  [
    "Created",
    "已创建"
  ],
  [
    "Copy as Markdown",
    "复制为 Markdown"
  ],
  [
    "Display Options",
    "显示选项"
  ],
  [
    "No custom agents yet.",
    "暂无自定义智能体。"
  ],
  [
    "Project Settings",
    "项目设置"
  ],
  [
    "Replace",
    "替换"
  ],
  [
    "Accounts",
    "账号"
  ],
  [
    "Play (k)",
    "播放 (k)"
  ],
  [
    "Context Providers",
    "上下文提供程序"
  ],
  [
    "Pan",
    "平移"
  ],
  [
    "Merge Conflict",
    "合并冲突"
  ],
  [
    "Make default",
    "设为默认"
  ],
  [
    "Host environment",
    "宿主环境"
  ],
  [
    "Unpin",
    "取消固定"
  ],
  [
    "Failed to proceed",
    "未能继续"
  ],
  [
    "Choose Region",
    "选择区域"
  ],
  [
    "Added by you",
    "由您添加"
  ],
  [
    "This will remove it from your MCP configuration.",
    "此操作会将其从您的 MCP 配置中移除。"
  ],
  [
    "Requesting your permission to open site:",
    "请求您授权打开网站："
  ],
  [
    "Live transcript",
    "Live 对话记录"
  ],
  [
    "Add label",
    "添加标签"
  ],
  [
    "Model Quota",
    "模型配额"
  ],
  [
    "New Project",
    "新建项目"
  ],
  [
    "Backoff",
    "等待重试"
  ],
  [
    "7 days",
    "7 天"
  ],
  [
    "Cancel",
    "取消"
  ],
  [
    "Credential storage is not available.",
    "凭据存储不可用。"
  ],
  [
    "Unstage change",
    "取消暂存更改"
  ],
  [
    "Theme",
    "主题"
  ],
  [
    "Folder is nested too deeply",
    "文件夹嵌套过深"
  ],
  [
    "UI view does not exist.",
    "UI 视图不存在。"
  ],
  [
    "System default",
    "系统默认设置"
  ],
  [
    "2x playback speed",
    "2 倍播放速度"
  ],
  [
    "Files",
    "文件"
  ],
  [
    "Connected",
    "已连接"
  ],
  [
    "Couldn't load Chrome sites.",
    "无法加载 Chrome 网站。"
  ],
  [
    "Trigger",
    "触发器"
  ],
  [
    "Scrolling",
    "正在滚动"
  ],
  [
    "Dismiss artifact update notice",
    "关闭产物更新通知"
  ],
  [
    "Declining…",
    "正在拒绝…"
  ],
  [
    "No workspaces open.",
    "未打开任何工作区。"
  ],
  [
    "CSV spreadsheet attachment",
    "CSV 电子表格附件"
  ],
  [
    "Filter",
    "筛选"
  ],
  [
    "Search tabs, files and more",
    "搜索标签页、文件等内容"
  ],
  [
    "Demoted",
    "已降级"
  ],
  [
    "Last Updated",
    "最近更新"
  ],
  [
    "Manage project settings.",
    "管理项目设置。"
  ],
  [
    "Bad voice call",
    "语音通话欠佳"
  ],
  [
    "Where",
    "位置"
  ],
  [
    "View Diff",
    "查看差异"
  ],
  [
    "Yes, allow this time",
    "是，仅允许这一次"
  ],
  [
    "Disabled",
    "已停用"
  ],
  [
    "Edit permission target",
    "编辑权限目标"
  ],
  [
    "Hidden hosts",
    "已隐藏的主机"
  ],
  [
    "Reconnect",
    "重新连接"
  ],
  [
    "Auto-Resolve",
    "自动解决"
  ],
  [
    "Scheduled",
    "定时运行"
  ],
  [
    "Mark done",
    "标记为已完成"
  ],
  [
    "Couldn't load your SSH hosts",
    "无法加载 SSH 主机"
  ],
  [
    "Moved conversation up",
    "已将对话上移"
  ],
  [
    "Add Network Secret",
    "添加网络密钥"
  ],
  [
    "Allow reading workflow runs (list, view, watch) across the whole repository.",
    "允许读取整个代码库中的工作流运行（列出、查看、监控）。"
  ],
  [
    "Seek video",
    "跳转视频"
  ],
  [
    "Everything here is handled. Switch back to All to see the rest of your stream.",
    "此处内容均已处理。切换回“全部”即可查看其余动态。"
  ],
  [
    "Sign in again",
    "重新登录"
  ],
  [
    "Sign In",
    "登录"
  ],
  [
    "Add your Google AI Studio key to use Gemini models at API pricing for chats on this computer.",
    "添加您的 Google AI Studio 密钥，即可在这台计算机上按 API 价格使用 Gemini 模型进行对话。"
  ],
  [
    "Stop",
    "停止"
  ],
  [
    "Enter to send",
    "按 Enter 键发送"
  ],
  [
    "You are logged in using Application Default Credentials (ADC). To log out, undo any changes to ~/.gemini/config/config.json (or unset AGY_ADC_AUTH if launched from terminal) and restart the application.",
    "您已使用应用默认凭据 (ADC) 登录。如要退出账号，请撤销对 ~/.gemini/config/config.json 所做的任何更改（如果从终端启动，则取消设置 AGY_ADC_AUTH），然后重启应用。"
  ],
  [
    "Gemini API key status is unavailable.",
    "Gemini API 密钥状态不可用。"
  ],
  [
    "Every marketplace you can browse. Removing one leaves anything you installed from it installed.",
    "您可以浏览的所有插件市场。移除插件市场后，您从中安装的所有内容仍会保持已安装状态。"
  ],
  [
    "No MCP servers available.",
    "暂无可用的 MCP 服务器。"
  ],
  [
    "Loading worktrees...",
    "正在加载工作树…"
  ],
  [
    "Open Google Chrome on the machine running Antigravity.",
    "在运行 Antigravity 的计算机上打开 Google Chrome。"
  ],
  [
    "Unknown Environment",
    "未知环境"
  ],
  [
    "Set up authentication",
    "设置身份验证"
  ],
  [
    "Connecting…",
    "正在连接…"
  ],
  [
    "Creating worktree for the forked conversation...",
    "正在为 Fork 对话创建工作树…"
  ],
  [
    "No apps available.",
    "暂无可用应用。"
  ],
  [
    "Validation timed out.",
    "验证超时。"
  ],
  [
    "Get More AI Credits",
    "获取更多 AI 点数"
  ],
  [
    "Importing…",
    "正在导入…"
  ],
  [
    "Artifact",
    "产物"
  ],
  [
    "Queued message loaded into editor",
    "已将排队消息加载到编辑器"
  ],
  [
    "Request an upgrade from your Workspace administrator for higher limits and uninterrupted access.",
    "请向您的 Workspace 管理员请求升级，以获享更高用量限额及不间断的访问权限。"
  ],
  [
    "Whether it never connects or is intermittent/flaky",
    "是完全无法连接，还是连接不稳定/时断时续"
  ],
  [
    "Pause (k)",
    "暂停 (k)"
  ],
  [
    "Open in External Browser",
    "在外部浏览器中打开"
  ],
  [
    "Enter authorization code...",
    "请输入授权码…"
  ],
  [
    "Replace Secret",
    "替换密钥"
  ],
  [
    "Undo restores your entire workspace to its state at this point.",
    "撤销操作会将您的整个工作区恢复到此时间点的状态。"
  ],
  [
    "Subagents",
    "子智能体"
  ],
  [
    "Authenticated via Enterprise Gateway",
    "已通过 Enterprise Gateway 进行身份验证"
  ],
  [
    "No plugins available.",
    "暂无可用插件。"
  ],
  [
    "Unauthenticated",
    "未经身份验证"
  ],
  [
    "Latest screenshot",
    "最新截图"
  ],
  [
    "Stop transcription",
    "停止转录"
  ],
  [
    "Continue to Sign In",
    "继续登录"
  ],
  [
    "Shared control",
    "共享控制"
  ],
  [
    "Search identities",
    "搜索身份"
  ],
  [
    "Trusted (inherited)",
    "受信任（继承）"
  ],
  [
    "Bundled With the App",
    "随应用附带"
  ],
  [
    "Pushing...",
    "正在推送…"
  ],
  [
    "Type a message to send",
    "输入消息即可发送"
  ],
  [
    "Write and edit docs",
    "撰写和编辑文档"
  ],
  [
    "Keep in menu bar",
    "保留在菜单栏中"
  ],
  [
    "Uninstalling...",
    "正在卸载…"
  ],
  [
    "Copy Path",
    "复制路径"
  ],
  [
    "An error occurred while checking the port. Please try again.",
    "检查端口时出错。请重试。"
  ],
  [
    "End Live chat",
    "结束 Live 对话"
  ],
  [
    "Not in Project",
    "未关联项目"
  ],
  [
    "Configure allowed commands outside the sandbox.",
    "配置允许在沙箱外执行的命令。"
  ],
  [
    "Unknown edit",
    "未知编辑"
  ],
  [
    "Installing",
    "正在安装"
  ],
  [
    "Next voice",
    "下一个语音"
  ],
  [
    "Configure built-in browser, link opening, and browser subagent preferences.",
    "配置内置浏览器、链接打开方式以及浏览器子代理偏好设置。"
  ],
  [
    "Next run",
    "下次运行"
  ],
  [
    "Plan selection is not configured.",
    "未配置方案选择功能。"
  ],
  [
    "example:\nnpm ci && npm run build",
    "示例：\nnpm ci && npm run build"
  ],
  [
    "Suggested sending termination request to command",
    "已建议向命令发送终止请求"
  ],
  [
    "Toggle this on to allow creating new issues.",
    "开启此开关即可允许创建新 Issue。"
  ],
  [
    "Project + Worktree",
    "项目 + 工作树"
  ],
  [
    "View Logs",
    "查看日志"
  ],
  [
    "Try again",
    "重试"
  ],
  [
    "Mouse button released",
    "已释放鼠标按钮"
  ],
  [
    "Download this site as an app to get notified when the agent needs your attention or completes a task.",
    "将此网站作为应用下载，以便在智能体需要您注意或完成任务时接收通知。"
  ],
  [
    "Managed by Enterprise Gateway",
    "由 Enterprise Gateway 管理"
  ],
  [
    "Reload this window.",
    "重新加载此窗口。"
  ],
  [
    "Waiting",
    "等待中"
  ],
  [
    "No conversations yet",
    "暂无对话"
  ],
  [
    "AI Credits are used when you've exceeded your model quota.",
    "当您超出模型配额时，系统会使用 AI 点数。"
  ],
  [
    "Failed to upload skills.",
    "未能上传 skill。"
  ],
  [
    "Searching…",
    "正在搜索…"
  ],
  [
    "Did restarting the desktop app help?",
    "重启桌面应用是否有帮助？"
  ],
  [
    "Filter agents",
    "筛选智能体"
  ],
  [
    "Workspace",
    "工作区"
  ],
  [
    "File explorer",
    "文件资源管理器"
  ],
  [
    "Exploring",
    "正在探索"
  ],
  [
    "Don't enter corp passwords",
    "请勿输入企业密码"
  ],
  [
    "No description available.",
    "暂无描述。"
  ],
  [
    "Built In",
    "内置"
  ],
  [
    "Toggle file diff",
    "展开/收起文件差异"
  ],
  [
    "Enter a valid public https:// server URL without credentials, backslashes, or \"..\" path segments (for example, https://server.example.com/mcp).",
    "请输入有效的公开 https:// 服务器 URL，不要包含凭据、反斜杠或“..”路径段（例如 https://server.example.com/mcp）。"
  ],
  [
    "Working",
    "运行中"
  ],
  [
    "See all",
    "查看全部"
  ],
  [
    "Open in tab",
    "在标签页中打开"
  ],
  [
    "Add an optional message, ⏎ to submit comments",
    "添加可选消息，按 ⏎ 键提交评论"
  ],
  [
    "Search Conversations",
    "搜索对话"
  ],
  [
    "This conversation isn't available here right now.",
    "此对话目前在此处不可用。"
  ],
  [
    "Preview",
    "预览"
  ],
  [
    "Skip",
    "跳过"
  ],
  [
    "Viewing Diff",
    "正在查看差异"
  ],
  [
    "Deleted",
    "已删除"
  ],
  [
    "Loading cookies…",
    "正在加载 Cookie…"
  ],
  [
    "Updated",
    "已更新"
  ],
  [
    "Playback speed (< / >)",
    "播放速度 (< / >)"
  ],
  [
    "No environments found",
    "未找到环境"
  ],
  [
    "Organization prepaid AI credits are empty",
    "组织预付 AI 点数已用完"
  ],
  [
    "Deny",
    "拒绝"
  ],
  [
    "GitHub: not signed in",
    "GitHub：未登录"
  ],
  [
    "Verbose",
    "详细"
  ],
  [
    "Failed to refresh credentials",
    "未能刷新凭据"
  ],
  [
    "Agent options",
    "智能体选项"
  ],
  [
    "Pin",
    "固定"
  ],
  [
    "Open Keyboard Shortcuts",
    "打开键盘快捷键"
  ],
  [
    "New Worktree",
    "新建工作树"
  ],
  [
    "Its projects appear when it reconnects.",
    "其项目会在重新连接后显示。"
  ],
  [
    "Agent encountered an internal error.",
    "智能体遇到内部错误。"
  ],
  [
    "Rewinds the conversation in a new sandbox from the repository state.",
    "在新沙箱中根据代码库状态回溯对话。"
  ],
  [
    "Schedule",
    "时间表"
  ],
  [
    "Capture Console Logs",
    "捕获控制台日志"
  ],
  [
    "Use theme to be imported with settings",
    "使用随设置一起导入的主题"
  ],
  [
    "New Fig Workspace",
    "新建 Fig 工作区"
  ],
  [
    "File attachments are not supported in this conversation. Remove attached files to send.",
    "此对话不支持文件附件。请移除附加的文件后再发送。"
  ],
  [
    "Stop Recording and Send",
    "停止录音并发送"
  ],
  [
    "This environment is unavailable.",
    "此环境不可用。"
  ],
  [
    "Expand queued messages",
    "展开排队消息"
  ],
  [
    "Snooze",
    "延后"
  ],
  [
    "Enter your server URL to connect an account.",
    "请输入服务器 URL 以连接账号。"
  ],
  [
    "Access rules",
    "访问规则"
  ],
  [
    "Invalid Media",
    "无效媒体"
  ],
  [
    "No quota information available.",
    "暂无配额信息。"
  ],
  [
    "Processing...",
    "正在处理…"
  ],
  [
    "<1K users",
    "<1,000 位用户"
  ],
  [
    "Canceled creation of",
    "已取消创建"
  ],
  [
    "Open File Search",
    "打开文件搜索"
  ],
  [
    "Welcome back. Where should we pick up?",
    "欢迎回来。您想从哪里继续？"
  ],
  [
    "Error while viewing",
    "查看文件时出错："
  ],
  [
    "Continue as a new conversation",
    "作为新对话继续"
  ],
  [
    "Terminal",
    "终端"
  ],
  [
    "Creating",
    "正在创建"
  ],
  [
    "You can open its conversations when it reconnects.",
    "待其重新连接后，您即可打开其中的对话。"
  ],
  [
    "Markdown attachment",
    "Markdown 附件"
  ],
  [
    "Toggle Overview Panel",
    "切换概览面板"
  ],
  [
    "Export as PDF",
    "导出为 PDF"
  ],
  [
    "Overview",
    "概览"
  ],
  [
    "Failed to Push",
    "未能推送"
  ],
  [
    "Your sign-in page was opened in a new browser tab. If your browser blocked the popup, open it directly below.",
    "系统已在新浏览器标签页中打开您的登录页面。如果浏览器拦截了弹窗，请在下方直接打开。"
  ],
  [
    "Inherit Global",
    "继承全局权限"
  ],
  [
    "More options",
    "更多选项"
  ],
  [
    "Run in a new git worktree",
    "在新的 Git 工作树中运行"
  ],
  [
    "Choose File…",
    "选择文件…"
  ],
  [
    "Messages now send immediately. Configure in settings. Instead of queueing, try asking the agent to do something after the current task.",
    "消息现在会立即发送。可在设置中进行配置。与其排队等待，不妨试试让智能体在当前任务完成后再执行后续操作。"
  ],
  [
    "Commands outside sandbox",
    "沙箱外命令"
  ],
  [
    "Filter projects",
    "筛选项目"
  ],
  [
    "Upgrade",
    "升级"
  ],
  [
    "Failed to pin conversation",
    "未能固定对话"
  ],
  [
    "This shortcut is reserved by browser tabs and may not trigger in Web mode. It works in the Desktop Hub or installed PWA.",
    "此快捷键由浏览器标签页保留，在 Web 模式下可能无法触发。它在桌面端 Hub 或已安装的 PWA 中可正常使用。"
  ],
  [
    "Prompt",
    "提示词"
  ],
  [
    "Next",
    "下一张"
  ],
  [
    "Delete Handler",
    "删除处理程序"
  ],
  [
    "New Conversation",
    "发起新对话"
  ],
  [
    "Resume it to load this file.",
    "请恢复环境以加载此文件。"
  ],
  [
    "Get started with Remote Control",
    "开始使用远程控制"
  ],
  [
    "Offloads routine steps to a faster executor. Same quality, fewer tokens used.",
    "将常规步骤交由更快的执行器处理。质量不变，消耗的 token 更少。"
  ],
  [
    "Requesting your permission to download from:",
    "请求您授权从以下网站下载："
  ],
  [
    "License required",
    "需要选择许可证"
  ],
  [
    "Starting the browser…",
    "正在启动浏览器…"
  ],
  [
    "Loading workspace plugins...",
    "正在加载工作区插件…"
  ],
  [
    "Search conversations",
    "搜索对话"
  ],
  [
    "Network Permissions",
    "网络权限"
  ],
  [
    "Environment paused",
    "环境已暂停"
  ],
  [
    "Error while running MCP tool",
    "运行 MCP 工具时出错"
  ],
  [
    "No pinned conversations",
    "暂无固定的对话"
  ],
  [
    "Conversation History",
    "对话历史记录"
  ],
  [
    "Interrupted",
    "已中断"
  ],
  [
    "Configure",
    "配置"
  ],
  [
    "Inspecting documentation, config, or issues...",
    "正在检查文档、配置或问题…"
  ],
  [
    "Hosted remote agents are disabled by your organization administrator.",
    "托管远程智能体已被您的组织管理员停用。"
  ],
  [
    "Upload Debug Bundle",
    "上传调试包"
  ],
  [
    "Apply",
    "应用"
  ],
  [
    "System",
    "系统"
  ],
  [
    "Knowledge Generation",
    "知识库生成"
  ],
  [
    "Could not apply the selected permissions: remote computer permissions are unavailable",
    "无法应用所选权限：远程电脑权限不可用"
  ],
  [
    "Notification badge",
    "通知徽章"
  ],
  [
    "Fetched network requests for page.",
    "已获取页面的网络请求。"
  ],
  [
    "Dismiss error",
    "关闭错误提示"
  ],
  [
    "No repositories found",
    "未找到任何代码库"
  ],
  [
    "Streamed browser viewport",
    "流式浏览器视口"
  ],
  [
    "New: Gemini can listen to your voice directly. Turn this on to attach your recording so the model hears it natively, not just the transcript.",
    "新功能：Gemini 可以直接聆听您的语音。开启此功能即可附加您的录音，让模型原生听取音频，而不仅是读取转录文本。"
  ],
  [
    "Needs reconnect",
    "需要重新连接"
  ],
  [
    "Open the Swarm UI",
    "打开 Swarm UI"
  ],
  [
    "Reset All to Defaults",
    "全部重置为默认设置"
  ],
  [
    "View",
    "查看"
  ],
  [
    "Navigation",
    "导航"
  ],
  [
    "No artifacts generated",
    "尚未生成产物"
  ],
  [
    "Issue numbers",
    "Issue 编号"
  ],
  [
    "Reading",
    "正在读取"
  ],
  [
    "No mic audio detected. Switch mic",
    "未检测到麦克风音频。切换麦克风"
  ],
  [
    "Pick →",
    "选择 →"
  ],
  [
    "Take control",
    "接管控制权"
  ],
  [
    "Page contents",
    "网页内容"
  ],
  [
    "Save Variable",
    "保存变量"
  ],
  [
    "Loading Repositories…",
    "正在加载代码库…"
  ],
  [
    "Minimize",
    "最小化"
  ],
  [
    "Side Question",
    "支线提问"
  ],
  [
    "Settings",
    "设置"
  ],
  [
    "Security",
    "安全"
  ],
  [
    "Developer",
    "开发者"
  ],
  [
    "Previous Worktrees",
    "以往工作树"
  ],
  [
    "Remote Control is still starting up. Try again in a moment.",
    "远程控制仍在启动中。请稍后重试。"
  ],
  [
    "Browsing…",
    "正在浏览…"
  ],
  [
    "Reconnect account",
    "重新连接账号"
  ],
  [
    "The remote shared a link for this push.",
    "远程仓库为此推送分享了一个链接。"
  ],
  [
    "Add custom MCP server",
    "添加自定义 MCP 服务器"
  ],
  [
    "Build With Google plugins",
    "Build With Google 插件"
  ],
  [
    "Ask before sensitive operations.",
    "执行敏感操作前先询问。"
  ],
  [
    "Use Advanced SSO Config",
    "使用高级 SSO 配置"
  ],
  [
    "Done",
    "已完成"
  ],
  [
    "Pay As You Go",
    "随用随付"
  ],
  [
    "Delete side question",
    "删除侧边提问"
  ],
  [
    "The agent was prevented from accessing some sites",
    "智能体被禁止访问某些网站"
  ],
  [
    "MCP Configuration Error:",
    "MCP 配置错误："
  ],
  [
    "Computer access ready",
    "电脑访问权限已就绪"
  ],
  [
    "Loading MCP servers...",
    "正在加载 MCP 服务器…"
  ],
  [
    "Provide Google Cloud Project",
    "提供 Google Cloud 项目"
  ],
  [
    "Remove audio",
    "移除音频"
  ],
  [
    "Thinking",
    "正在思考"
  ],
  [
    "Move Down",
    "下移"
  ],
  [
    "Upgrade for higher limits and uninterrupted access.",
    "升级即可获享更高用量限额及不间断的访问权限。"
  ],
  [
    "Pin This Conversation",
    "置顶此对话"
  ],
  [
    "Audio File",
    "音频文件"
  ],
  [
    "Friday",
    "星期五"
  ],
  [
    "Last",
    "上次"
  ],
  [
    "Started during the main conversation. Show in main conversation",
    "在主对话期间发起。在主对话中查看"
  ],
  [
    "Disabling or removing this bundle doesn't affect it.",
    "停用或移除此组合包不会影响该插件。"
  ],
  [
    "Dismiss attachment error",
    "关闭附件错误提示"
  ],
  [
    "Unpin Tab",
    "取消固定标签页"
  ],
  [
    "Banked resets cannot be used right now.",
    "当前无法使用储备重置。"
  ],
  [
    "Any relevant information",
    "任何相关信息"
  ],
  [
    "Enable sandbox mode",
    "启用沙箱模式"
  ],
  [
    "Ask anything, @ to mention, / for actions",
    "随时提问，@ 可提及，/ 可执行操作"
  ],
  [
    "Dismissed",
    "已关闭"
  ],
  [
    "Always Ask",
    "总是询问"
  ],
  [
    "Open search in external browser",
    "在外部浏览器中打开搜索结果"
  ],
  [
    "Daily Limit Remaining",
    "每日剩余限额"
  ],
  [
    "Submit Appeal",
    "提交申诉"
  ],
  [
    "The conversation this was forked from is no longer available.",
    "作为此对话 Fork 来源的原对话已不再可用。"
  ],
  [
    "To update:",
    "如要更新："
  ],
  [
    "The app is currently connected to a WSL distro. Reopening locally relaunches it directly on Windows.",
    "应用当前已连接到 WSL 发行版。在本地重新打开后，系统会直接在 Windows 上重新启动应用。"
  ],
  [
    "Run command step not found",
    "未找到运行命令步骤"
  ],
  [
    "Auth and Billing",
    "身份验证和结算"
  ],
  [
    "Not included in base quota. Usage is billed pay-as-you-go. Contact your administrator for access.",
    "不包含在基础配额中。用量按随用随付方式结算。如需获取访问权限，请联系您的管理员。"
  ],
  [
    "Add MCP",
    "添加 MCP"
  ],
  [
    "File Tree Component is not loaded.",
    "文件树组件未加载。"
  ],
  [
    "Loading models...",
    "正在加载模型…"
  ],
  [
    "Window",
    "窗口"
  ],
  [
    "Valid until",
    "有效期至"
  ],
  [
    "Couldn't mark conversations as read",
    "无法将对话标记为已读"
  ],
  [
    "Fit to Page",
    "适合页面"
  ],
  [
    "Enable the app in System Settings, or drag it in.",
    "在“系统设置”中启用该应用，或将其拖入列表中。"
  ],
  [
    "Remove",
    "移除"
  ],
  [
    "Rules token budget exceeded. Large rules are demoted to path pointers.",
    "已超出规则 token 预算。大型规则将降级为路径指针。"
  ],
  [
    "Web browsers can't be controlled by Computer Use. Browser Use is disabled by your organization's administrator.",
    "计算机使用无法控制网页浏览器。您的组织管理员已停用浏览器使用。"
  ],
  [
    "Copy",
    "复制"
  ],
  [
    "Edit workspace name",
    "修改工作区名称"
  ],
  [
    "Rewind to before",
    "回溯到以下消息之前："
  ],
  [
    "Error editing notebook",
    "编辑 Notebook 时出错"
  ],
  [
    "Failed to process image",
    "未能处理图片"
  ],
  [
    "The page shows here once the agent opens one.",
    "智能体打开网页后，页面会显示在此处。"
  ],
  [
    "Copy link",
    "复制链接"
  ],
  [
    "This skill was force disabled.",
    "此 skill 已被强制停用。"
  ],
  [
    "Typing your corp password here may trigger a Password Alert reset.",
    "在此处输入您的企业密码可能会触发密码防护警示的密码重置。"
  ],
  [
    "Couldn't start signing in. Try again.",
    "无法开始登录。请重试。"
  ],
  [
    "Your environment gets a fake placeholder value under this name. The proxy swaps in the real secret only on requests to allowed hosts.",
    "您的环境会在此名称下获得一个模拟占位值。代理仅在向允许的主机发送请求时将其替换为真实密钥。"
  ],
  [
    "Run a prompt on a schedule, like a morning summary of yesterday's changes. Runs show up here.",
    "定时运行提示词，例如每天早晨汇总昨天的更改。运行记录会显示在此处。"
  ],
  [
    "High-stakes browser action",
    "高风险浏览器操作"
  ],
  [
    "Block",
    "阻止"
  ],
  [
    "Close Tab",
    "关闭标签页"
  ],
  [
    "Error while editing",
    "编辑文件时出错："
  ],
  [
    "Add marketplace",
    "添加插件市场"
  ],
  [
    "Could not verify update status after bundle update. Retry to update.",
    "组合包更新后无法验证更新状态。请重试更新。"
  ],
  [
    "Create Project",
    "创建项目"
  ],
  [
    "Previous side question",
    "上一个侧边提问"
  ],
  [
    "Undo",
    "撤销"
  ],
  [
    "Maximize",
    "最大化"
  ],
  [
    "Resume it to browse this folder.",
    "请恢复环境以浏览此文件夹。"
  ],
  [
    "Sign in",
    "登录"
  ],
  [
    "Open automation",
    "打开自动化任务"
  ],
  [
    "Configures how the agent tries to access files outside of its working folders.",
    "配置智能体如何尝试访问其工作文件夹外的文件。"
  ],
  [
    "Image attachment",
    "图片附件"
  ],
  [
    "Paste authorization code",
    "粘贴授权码"
  ],
  [
    "Loading",
    "正在加载"
  ],
  [
    "All plugins in this bundle are blocked by organization policy.",
    "此组合包中的所有插件均已被组织政策阻止。"
  ],
  [
    "Copy command",
    "复制命令"
  ],
  [
    "Revert file changes",
    "还原文件更改"
  ],
  [
    "Answered in chat",
    "已在对话中回答"
  ],
  [
    "Resume it to see its git changes.",
    "请恢复环境以查看其 Git 更改。"
  ],
  [
    "Other Customizations",
    "其他自定义项"
  ],
  [
    "Settings → Browser → Browser Subagent",
    "设置 → 浏览器 → 浏览器子智能体"
  ],
  [
    "See Activity",
    "查看活动记录"
  ],
  [
    "Upgrade to AI Ultra for Business to receive the highest rate limits.",
    "升级到 AI Ultra for Business，即可获享最高速率限制。"
  ],
  [
    "Review plans and walkthroughs",
    "审查计划和变更回顾"
  ],
  [
    "Feature Environment Override",
    "功能环境覆盖"
  ],
  [
    "This project could not be used.",
    "无法使用此项目。"
  ],
  [
    "Listening. Ask anything.",
    "正在聆听。随时提问。"
  ],
  [
    "A snapshot was saved before running. To restore your previous output:",
    "运行前系统已保存快照。如需恢复之前的输出，请执行以下操作："
  ],
  [
    "Out of range",
    "超出范围"
  ],
  [
    "App version",
    "应用版本"
  ],
  [
    "Failed to load marketplace bundles. Please try again.",
    "未能加载插件市场组合包。请重试。"
  ],
  [
    "Modify permissions for file and terminal tools.",
    "修改文件和终端工具的权限。"
  ],
  [
    "Last Prompt",
    "最近提示词"
  ],
  [
    "Back to all agents",
    "返回所有智能体"
  ],
  [
    "File Explorer",
    "文件资源管理器"
  ],
  [
    "Image viewer",
    "图片查看器"
  ],
  [
    "Your project's weekly Gemini Enterprise base quota.",
    "您的项目每周的 Gemini Enterprise 基础配额。"
  ],
  [
    "Pause",
    "暂停"
  ],
  [
    "This chat's environment is paused",
    "此对话的环境已暂停"
  ],
  [
    "Unread mention",
    "未读提及"
  ],
  [
    "Manage Hooks",
    "管理 Hook"
  ],
  [
    "Click to Open Docs",
    "点击打开文档"
  ],
  [
    "Unable to verify organization policy",
    "无法验证组织政策"
  ],
  [
    "Undo to Here",
    "撤销到此处"
  ],
  [
    "Comments",
    "评论"
  ],
  [
    "Connect",
    "连接"
  ],
  [
    "Upload Files",
    "上传文件"
  ],
  [
    "No MCP servers installed",
    "未安装 MCP 服务器"
  ],
  [
    "Remote computer permissions are unavailable",
    "远程电脑权限不可用"
  ],
  [
    "Deep and velvety",
    "低沉柔和"
  ],
  [
    "Multi-select",
    "多选"
  ],
  [
    "Couldn't trust this folder.",
    "无法信任此文件夹。"
  ],
  [
    "Took Screenshot",
    "已截屏"
  ],
  [
    "Uploaded to Google Drive",
    "已上传到 Google Drive"
  ],
  [
    "Generating worktree name took > 7 seconds",
    "生成工作树名称耗时超过 7 秒"
  ],
  [
    "This chat's environment is paused. Click to resume and load media.",
    "此对话的环境已暂停。点击即可恢复并加载媒体。"
  ],
  [
    "Workspace File Explorer",
    "工作区文件资源管理器"
  ],
  [
    "Replacing removes the currently installed plugin and installs the new one in its place.",
    "替换会移除当前安装的插件，并在原位置安装新插件。"
  ],
  [
    "Project archived",
    "项目已归档"
  ],
  [
    "View site information",
    "查看网站信息"
  ],
  [
    "Upload to Agent",
    "上传给智能体"
  ],
  [
    "To modify notification settings, open your operating system's system preferences.",
    "如要修改通知设置，请打开操作系统的系统偏好设置。"
  ],
  [
    "New Tab",
    "新标签页"
  ],
  [
    "Couldn’t verify this app with the host. Allow stays disabled — deny this request.",
    "无法通过宿主应用验证此应用。“允许”选项将保持停用状态，请拒绝此请求。"
  ],
  [
    "Token Usage",
    "Token 用量"
  ],
  [
    "Close downloads",
    "关闭下载内容"
  ],
  [
    "Understood me",
    "理解了我的意思"
  ],
  [
    "Jump to Previous Prompt",
    "跳转到上一个提示"
  ],
  [
    "Found references to",
    "已找到引用："
  ],
  [
    "Something went wrong",
    "出了点问题"
  ],
  [
    "Sign in to an app once and your agent can use it on any device. Newly connected apps are available in new conversations. Open an app to see the account it uses or to disconnect it.",
    "只需登录一次应用，您的智能体即可在任意设备上使用该应用。新连接的应用将在新对话中可用。打开应用即可查看其使用的账号或断开连接。"
  ],
  [
    "Added (Staged)",
    "已添加（已暂存）"
  ],
  [
    "Browser Use suggestion",
    "浏览器使用建议"
  ],
  [
    "Show API key",
    "显示 API 密钥"
  ],
  [
    "Update required",
    "需要更新"
  ],
  [
    "• Includes nested subagent costs",
    "• 包含嵌套子智能体的费用"
  ],
  [
    "Needs you",
    "需要您处理"
  ],
  [
    "Model",
    "模型"
  ],
  [
    "QR code",
    "二维码"
  ],
  [
    "These settings can only be changed on the computer running the app, not from a remote session.",
    "这些设置只能在运行应用的计算机上更改，无法从远程会话中更改。"
  ],
  [
    "Copy Chrome remote debugging link",
    "复制 Chrome 远程调试链接"
  ],
  [
    "Updates also apply automatically on next restart.",
    "更新也会在下次重启时自动应用。"
  ],
  [
    "Open in New Tab",
    "在新标签页中打开"
  ],
  [
    "Refresh",
    "刷新"
  ],
  [
    "Send Immediately",
    "立即发送"
  ],
  [
    "Cut",
    "剪切"
  ],
  [
    "Appearance",
    "外观"
  ],
  [
    "Your agent’s ability to execute commands is also controlled by enterprise security policies.",
    "您的智能体执行命令的能力也受企业安全策略控制。"
  ],
  [
    "Quote",
    "引用"
  ],
  [
    "Uploads",
    "已上传的文件"
  ],
  [
    "Scroll turns down",
    "向下滚动轮次"
  ],
  [
    "Permission preset",
    "权限预设"
  ],
  [
    "Expand video",
    "展开视频"
  ],
  [
    "No organization-approved MCP servers are available",
    "暂无经组织批准的可用 MCP 服务器"
  ],
  [
    "This Computer",
    "此计算机"
  ],
  [
    "Plugins Options",
    "插件选项"
  ],
  [
    "Search or enter a URL",
    "搜索或输入 URL"
  ],
  [
    "Reconnecting…",
    "正在重新连接…"
  ],
  [
    "Creating workspace for the forked conversation...",
    "正在为 Fork 对话创建工作区…"
  ],
  [
    "Stop Voice Recording",
    "停止录音"
  ],
  [
    "Preview disabled (experiment off)",
    "预览已停用（实验已关闭）"
  ],
  [
    "Opening page",
    "正在打开网页"
  ],
  [
    "Requested changes",
    "已请求更改"
  ],
  [
    "Insert into main conversation",
    "插入到主对话中"
  ],
  [
    "Allow/deny agent command execution outside the sandbox.",
    "允许/拒绝智能体在沙箱外执行命令。"
  ],
  [
    "New",
    "新"
  ],
  [
    "Add a remote MCP server by URL to use its tools in your agents.",
    "通过 URL 添加远程 MCP 服务器，即可在您的智能体中使用其工具。"
  ],
  [
    "Uploading to Drive…",
    "正在上传到 Drive…"
  ],
  [
    "Resized Browser window",
    "已调整浏览器窗口大小"
  ],
  [
    "Approve & proceed",
    "批准并继续"
  ],
  [
    "Couldn't load plugin configuration.",
    "无法加载插件配置。"
  ],
  [
    "Ask a quick question without interrupting the main conversation.",
    "提出快速问题，而不打扰主对话。"
  ],
  [
    "Collapse Questionnaire",
    "折叠问卷"
  ],
  [
    "Terminal: Add to Chat",
    "终端：添加到聊天"
  ],
  [
    "Deleting...",
    "正在删除…"
  ],
  [
    "Split Terminal",
    "拆分终端"
  ],
  [
    "Failed to send queued message",
    "未能发送排队消息"
  ],
  [
    "Connecting to language server...",
    "正在连接到语言服务器..."
  ],
  [
    "Remove attachments before sending",
    "发送前请移除附件"
  ],
  [
    "Enterprise",
    "企业"
  ],
  [
    "Configure the maximum width of the conversation panel.",
    "配置对话面板的最大宽度。"
  ],
  [
    "Deleting",
    "正在删除"
  ],
  [
    "Header name",
    "标头名称"
  ],
  [
    "Review",
    "审查"
  ],
  [
    "Preset",
    "预设"
  ],
  [
    "Built-in Browser",
    "内置浏览器"
  ],
  [
    "Use Add MCP to browse the store, or add a custom server via the MCP config.",
    "请使用“添加 MCP”浏览商店，或通过 MCP 配置添加自定义服务器。"
  ],
  [
    "Command Palette",
    "命令面板"
  ],
  [
    "File system provider not available",
    "文件系统提供程序不可用"
  ],
  [
    "The agent has questions for you:",
    "智能体有多个问题需要您回答："
  ],
  [
    "In progress",
    "进行中"
  ],
  [
    "Moved conversation down",
    "已将对话下移"
  ],
  [
    "Paste a code instead",
    "改为粘贴授权码"
  ],
  [
    "(opens in a new tab)",
    "（在新标签页中打开）"
  ],
  [
    "Document",
    "文档"
  ],
  [
    "Controlled elsewhere",
    "已在别处控制"
  ],
  [
    "Remove Shortcut",
    "移除快捷键"
  ],
  [
    "Configure Branches",
    "配置分支"
  ],
  [
    "Using browser",
    "正在使用浏览器"
  ],
  [
    "Accessibility",
    "无障碍"
  ],
  [
    "Prompt for approval before running browser scripts.",
    "运行浏览器脚本前提示进行批准。"
  ],
  [
    "Analyzed",
    "已分析"
  ],
  [
    "Scrolling up in Browser",
    "正在浏览器中向上滚动"
  ],
  [
    "The agent made no code changes, but other files may still be affected if your workspace changed for other reasons (e.g. a sync) in the meantime.",
    "智能体未做任何代码更改，但如果您的工作区在此期间因其他原因（例如同步）而发生更改，其他文件仍可能会受到影响。"
  ],
  [
    "Queued message deleted",
    "排队消息已删除"
  ],
  [
    "Accent",
    "强调色"
  ],
  [
    "Control went back to the agent: no input for two minutes.",
    "控制权已交还给智能体：2 分钟内无输入。"
  ],
  [
    "Delete MCP Server",
    "删除 MCP 服务器"
  ],
  [
    "Keeps your checkout untouched",
    "保持您的检出内容不变"
  ],
  [
    "Failed to load video",
    "视频加载失败"
  ],
  [
    "Seek",
    "跳转"
  ],
  [
    "Permission denied",
    "权限被拒绝"
  ],
  [
    "The tab was closed.",
    "标签页已关闭。"
  ],
  [
    "Executing notebook cells",
    "正在执行 Notebook 单元格"
  ],
  [
    "Previous voice",
    "上一个语音"
  ],
  [
    "Resizing Browser window",
    "正在调整浏览器窗口大小"
  ],
  [
    "Needs relaunch",
    "需要重新启动"
  ],
  [
    "Download from",
    "下载自"
  ],
  [
    "Open in Hub",
    "在 Hub 中打开"
  ],
  [
    "Copy transcript",
    "复制对话记录"
  ],
  [
    "Repository",
    "代码库"
  ],
  [
    "Creating environment...",
    "正在创建环境…"
  ],
  [
    "Checking availability…",
    "正在检查可用性…"
  ],
  [
    "Response (incl. tool calls)",
    "响应（含工具调用）"
  ],
  [
    "Plugin permissions",
    "插件权限"
  ],
  [
    "Zoom In",
    "放大"
  ],
  [
    "Clear category",
    "清除类别"
  ],
  [
    "Select Model",
    "选择模型"
  ],
  [
    "Hide from this list",
    "从列表中隐藏"
  ],
  [
    "Close",
    "关闭"
  ],
  [
    "Recordings",
    "录音"
  ],
  [
    "Your previous custom workspace order was replaced.",
    "已替换您之前的工作区自定义排序。"
  ],
  [
    "Automatically decide if commands run.",
    "自动决定是否运行命令。"
  ],
  [
    "Access denied: couldn't load your conversations. Check that your account has an active Gemini Enterprise license for this project, or contact your organization administrator.",
    "访问被拒绝：无法加载您的对话。请检查您的账号是否拥有此项目的有效 Gemini Enterprise 许可，或联系您的组织管理员。"
  ],
  [
    "Signing out…",
    "正在退出…"
  ],
  [
    "Cancel step",
    "取消步骤"
  ],
  [
    "Runs before tool calls",
    "在工具调用前运行"
  ],
  [
    "Clear row filter",
    "清除行筛选条件"
  ],
  [
    "Search conversations, commands, and code...",
    "搜索对话、命令和代码…"
  ],
  [
    "Reset to auto",
    "重置为自动"
  ],
  [
    "Worktree",
    "工作树"
  ],
  [
    "We apologize for the inconvenience. Please try again later.",
    "由此给您带来不便，我们深表抱歉。请稍后重试。"
  ],
  [
    "Build with one agent or a team",
    "使用单个智能体或智能体团队进行构建"
  ],
  [
    "Why are you opting out of auto-triggered Best-of-N?",
    "您为什么选择停用自动触发的 Best-of-N？"
  ],
  [
    "Loading plugins...",
    "正在加载插件…"
  ],
  [
    "No more older messages",
    "没有更多较早的消息"
  ],
  [
    "Group By",
    "分组方式"
  ],
  [
    "Keep Open",
    "保持打开"
  ],
  [
    "Microphone capture is not supported in this environment.",
    "当前环境不支持麦克风捕获。"
  ],
  [
    "Agent said",
    "智能体说"
  ],
  [
    "Wide",
    "宽"
  ],
  [
    "Undo to this point",
    "撤销到此处"
  ],
  [
    "Zoom out (-)",
    "缩小 (-)"
  ],
  [
    "No matching flags",
    "无匹配的标志"
  ],
  [
    "You said",
    "您说"
  ],
  [
    "Open Conversation in New Tab",
    "在新标签页中打开对话"
  ],
  [
    "Allowed by you",
    "您已允许的权限"
  ],
  [
    "3 days",
    "3 天"
  ],
  [
    "Canceling",
    "正在取消"
  ],
  [
    "See more",
    "查看更多"
  ],
  [
    "Started from the main conversation. Show in main conversation",
    "从主对话发起。在主对话中查看"
  ],
  [
    "Pay-as-you-go",
    "随用随付"
  ],
  [
    "Hourly",
    "每小时"
  ],
  [
    "Saved Gemini API key",
    "已保存的 Gemini API 密钥"
  ],
  [
    "Mention suggestions",
    "提及建议"
  ],
  [
    "Each header name can be used only once.",
    "每个标头名称只能使用一次。"
  ],
  [
    "Remaining plugins in this bundle are blocked by organization policy.",
    "此组合包中的其余插件均已被组织政策阻止。"
  ],
  [
    "Export",
    "导出"
  ],
  [
    "Automations",
    "自动化"
  ],
  [
    "Are you sure you want to delete this handler?",
    "确定要删除此处理程序吗？"
  ],
  [
    "Search plugins...",
    "搜索插件…"
  ],
  [
    "Show in File Manager",
    "在文件管理器中显示"
  ],
  [
    "Agent Script",
    "智能体脚本"
  ],
  [
    "Pause video",
    "暂停视频"
  ],
  [
    "Last Used",
    "上次使用"
  ],
  [
    "A license or project selection is required to use Antigravity.",
    "使用 Antigravity 需要选择许可证或项目。"
  ],
  [
    "Any error messages",
    "任何错误消息"
  ],
  [
    "Subagent cleared",
    "已清除子智能体"
  ],
  [
    "Group name",
    "分组名称"
  ],
  [
    "Delete Project",
    "删除项目"
  ],
  [
    "One-time Remote Control pairing link",
    "一次性远程控制配对链接"
  ],
  [
    "None",
    "无"
  ],
  [
    "Move to New Group",
    "移动到新分组"
  ],
  [
    "Choose model",
    "选择模型"
  ],
  [
    "Stop Recording",
    "停止录音"
  ],
  [
    "from CLI",
    "来自 CLI"
  ],
  [
    "Submit",
    "提交"
  ],
  [
    "Scrolling down",
    "正在向下滚动"
  ],
  [
    "Authentication required",
    "需要身份验证"
  ],
  [
    "Weekly Limit Remaining",
    "每周剩余限额"
  ],
  [
    "Unimplemented",
    "未实现"
  ],
  [
    "Cloud automation",
    "云自动化"
  ],
  [
    "Open Remote Control",
    "打开远程控制"
  ],
  [
    "Themes",
    "主题"
  ],
  [
    "Transcribing audio…",
    "正在转录音频…"
  ],
  [
    "Save Secret",
    "保存密钥"
  ],
  [
    "Google Doc · Design Doc",
    "Google 文档 · 设计文档"
  ],
  [
    "Delete Side Question",
    "删除分支问题"
  ],
  [
    "Could not determine MCP config file path",
    "无法确定 MCP 配置文件路径"
  ],
  [
    "Taking longer than usual to load",
    "加载时间比平时长"
  ],
  [
    "Failed to submit comment. Please try again.",
    "未能提交评论。请重试。"
  ],
  [
    "Show",
    "查看"
  ],
  [
    "Instructions",
    "指令"
  ],
  [
    "Yes, allow for this conversation",
    "是，在此对话中允许"
  ],
  [
    "e.g. main,dev or *",
    "例如 main,dev 或 *"
  ],
  [
    "Server did not return a valid authorization URL.",
    "服务器未返回有效的授权 URL。"
  ],
  [
    "Loading...",
    "正在加载…"
  ],
  [
    "Already exists",
    "已存在"
  ],
  [
    "Zoom in (+)",
    "放大 (+)"
  ],
  [
    "The current trigger rate is too high.",
    "当前触发频率过高。"
  ],
  [
    "Unknown",
    "未知"
  ],
  [
    "(skipped)",
    "（已跳过）"
  ],
  [
    "Log in",
    "登录"
  ],
  [
    "Mark Read",
    "标记为已读"
  ],
  [
    "Create New",
    "创建新项目"
  ],
  [
    "Local Permissions",
    "本地权限"
  ],
  [
    "Search workspace files",
    "搜索工作区文件"
  ],
  [
    "1 item",
    "1 项"
  ],
  [
    "Untitled project",
    "无标题项目"
  ],
  [
    "Return to Inbox",
    "移回收件箱"
  ],
  [
    "No results",
    "未找到结果"
  ],
  [
    "Browse rules",
    "浏览规则"
  ],
  [
    "Clone locally",
    "在本地克隆"
  ],
  [
    "+ Add Repository policy",
    "+ 添加代码库策略"
  ],
  [
    "Download Diagnostics",
    "下载诊断信息"
  ],
  [
    "Deleted environment variables cannot be recovered.",
    "环境变量删除后无法恢复。"
  ],
  [
    "Built-in marketplace",
    "内置插件市场"
  ],
  [
    "Uses standalone Antigravity chords (e.g. ⌘I Focus Input, ⌘⇧O New Conversation, ⌘K Picker in chat, ⌘, Settings, ⌘[/] History). Replaces Go to Symbol (⌘⇧O) and Trigger Suggest (⌘I), and rebinds VS Code Settings to ⌘⌥,.",
    "使用独立的 Antigravity 组合键（例如 ⌘I 聚焦输入框、⌘⇧O 新建对话、⌘K 对话内选择器、⌘, 设置、⌘[/] 历史记录）。这会替换“转到符号”(⌘⇧O) 和“触发建议”(⌘I)，并将 VS Code 设置重新绑定为 ⌘⌥,。"
  ],
  [
    "Agent can retrieve console logs from the browser and return it for further processing.",
    "智能体可以从浏览器检索控制台日志并将其返回以供进一步处理。"
  ],
  [
    "Attachments are currently disabled",
    "附件功能目前已停用"
  ],
  [
    "Invalid tool call",
    "无效的工具调用"
  ],
  [
    "Automatic check for updates",
    "自动检查更新"
  ],
  [
    "Couldn't set permissions for conversation",
    "无法设置对话权限"
  ],
  [
    "The browser has not started yet",
    "浏览器尚未启动"
  ],
  [
    "Loading connectors…",
    "正在加载连接器…"
  ],
  [
    "Honors standard VS Code shortcuts without collisions (e.g. ⌘L Focus Input, ⌘⇧L New Conversation, ⌘⇧A Picker, ⌘⇧, Settings).",
    "遵循标准 VS Code 快捷键且无冲突（例如 ⌘L 聚焦输入框、⌘⇧L 新建对话、⌘⇧A 选择器、⌘⇧, 设置）。"
  ],
  [
    "Failed to create new workspace",
    "未能创建新工作区"
  ],
  [
    "Side Question Selection",
    "针对所选内容提出侧边问题"
  ],
  [
    "Select Resource(s)",
    "选择资源"
  ],
  [
    "Tuesday",
    "星期二"
  ],
  [
    "The server could not find the requested page.",
    "服务器无法找到请求的网页。"
  ],
  [
    "Automation credentials expiring soon",
    "自动化凭据即将过期"
  ],
  [
    "Show less",
    "收起"
  ],
  [
    "File name cannot contain control characters",
    "文件名不能包含控制字符"
  ],
  [
    "Failed to create automation.",
    "未能创建自动化任务。"
  ],
  [
    "Untitled Conversation",
    "无标题对话"
  ],
  [
    "Feature Request",
    "功能请求"
  ],
  [
    "Yes, allow for this task",
    "是，在此任务中允许"
  ],
  [
    "Only Archived",
    "仅限已归档"
  ],
  [
    "What did you like? Select any that apply (optional).",
    "您喜欢哪些方面？请选择所有符合项（可选）。"
  ],
  [
    "Branch actions",
    "分支操作"
  ],
  [
    "Thumbnails",
    "缩略图"
  ],
  [
    "Org required",
    "组织要求"
  ],
  [
    "Voice dictation is temporarily busy or another session is active. Close other dictation sessions or try again in a moment.",
    "语音听写暂时繁忙，或已有其他会话正在进行。请关闭其他听写会话，或稍后重试。"
  ],
  [
    "Grant the selected actions on the listed issue numbers — a comma-separated list like 1, 2, 3, or * for all.",
    "为列出的 Issue 编号授予所选操作权限：使用以逗号分隔的列表（例如 1, 2, 3），或使用 * 表示全部。"
  ],
  [
    "image for comment",
    "评论的图片"
  ],
  [
    "Value",
    "值"
  ],
  [
    "Open System Browser",
    "打开系统浏览器"
  ],
  [
    "No agent is working right now.",
    "当前没有正在工作的智能体。"
  ],
  [
    "Search connectors",
    "搜索连接器"
  ],
  [
    "Enter project name...",
    "请输入项目名称…"
  ],
  [
    "Your plan",
    "您的方案"
  ],
  [
    "Continue with SSO",
    "通过 SSO 继续"
  ],
  [
    "Tool permissions",
    "工具权限"
  ],
  [
    "Failed to mark as unread conversation",
    "未能将对话标记为未读"
  ],
  [
    "No logs available.",
    "暂无可用日志。"
  ],
  [
    "Available Locally",
    "本地可用"
  ],
  [
    "Enable Best-of-2",
    "启用 Best-of-2"
  ],
  [
    "Manage your plan, credentials, and general preferences.",
    "管理您的方案、凭据和常规偏好设置。"
  ],
  [
    "Call dropped",
    "通话中断"
  ],
  [
    "Learn more",
    "详细了解"
  ],
  [
    "Paste .env",
    "粘贴 .env"
  ],
  [
    "Ask questions, report issues, and discuss features",
    "提问、报告问题和讨论功能"
  ],
  [
    "Select Model to Send Message",
    "选择模型以发送消息"
  ],
  [
    "Environment",
    "环境"
  ],
  [
    "Model Selection",
    "模型选择"
  ],
  [
    "Remove bundle",
    "移除组合包"
  ],
  [
    "More Plugins",
    "更多插件"
  ],
  [
    "Copy Config File Path",
    "复制配置文件路径"
  ],
  [
    "Proceeded with",
    "已继续处理"
  ],
  [
    "FILE",
    "文件"
  ],
  [
    "Conversations",
    "对话"
  ],
  [
    "Choose the preferred language for agent responses. Code, identifiers, and commands stay in their project language.",
    "选择智能体回复的首选语言。代码、标识符和命令将保持其项目语言。"
  ],
  [
    "Retrieving Console Logs from Browser",
    "正在从浏览器检索控制台日志"
  ],
  [
    "No projects found",
    "未找到任何项目"
  ],
  [
    "No folder selected",
    "未选择文件夹"
  ],
  [
    "Thanks for the feedback",
    "感谢您的反馈"
  ],
  [
    "A comma-separated list like org-a, org-b, or * for all.",
    "以逗号分隔的列表，例如 org-a, org-b，或使用 * 表示全部。"
  ],
  [
    "Actual behavior",
    "实际行为"
  ],
  [
    "Location",
    "位置"
  ],
  [
    "Customize Sidebar",
    "自定义边栏"
  ],
  [
    "Remote",
    "远程"
  ],
  [
    "Setup script ran successfully.",
    "设置脚本运行成功。"
  ],
  [
    "Pending message cancelled",
    "待发送消息已取消"
  ],
  [
    "Message",
    "消息"
  ],
  [
    "Command Shift A",
    "Command 键加 Shift 键加 A"
  ],
  [
    "Tomorrow",
    "明天"
  ],
  [
    "Customize Sections",
    "自定义分区"
  ],
  [
    "Attackers might be able to see the images you're looking at on this site and trick you by modifying them.",
    "攻击者可能能够看到您正在此网站上浏览的图片，并通过编辑这些图片让您受骗。"
  ],
  [
    "Finalizing transcription…",
    "正在完成转录…"
  ],
  [
    "Browser Subagent",
    "浏览器子智能体"
  ],
  [
    "Comment",
    "评论"
  ],
  [
    "Share your referral link with friends",
    "与好友分享您的推荐链接"
  ],
  [
    "Fit",
    "自适应"
  ],
  [
    "Put large folders or batches of files in Google Drive, then sign in to your Google Drive account to reference them directly with @drive.",
    "将大型文件夹或批量文件放入 Google Drive，然后登录您的 Google Drive 账号，即可通过 @drive 直接引用它们。"
  ],
  [
    "Plugin metadata",
    "插件元数据"
  ],
  [
    "Send a message in the main conversation first to start a side question",
    "请先在主对话中发送消息，再发起附带问题"
  ],
  [
    "Didn't do it",
    "未完成任务"
  ],
  [
    "Manage Permissions",
    "管理权限"
  ],
  [
    "Search Repositories…",
    "搜索代码库…"
  ],
  [
    "No file changes",
    "暂无文件更改"
  ],
  [
    "Errors",
    "错误"
  ],
  [
    "Copy File Name",
    "复制文件名"
  ],
  [
    "Your own OAuth client",
    "您自己的 OAuth 客户端"
  ],
  [
    "Steer while it works…",
    "在处理时随时引导…"
  ],
  [
    "Parse .env",
    "解析 .env"
  ],
  [
    "Approved — continuing",
    "已批准，正在继续"
  ],
  [
    "View Usage",
    "查看用量"
  ],
  [
    "Model selection",
    "模型选择"
  ],
  [
    "Saved securely. Secret values are hidden after saving.",
    "已安全保存。保存后将隐藏密钥值。"
  ],
  [
    "Local agents are disabled by your organization administrator.",
    "本地智能体已被您的组织管理员停用。"
  ],
  [
    "Path copied!",
    "路径已复制！"
  ],
  [
    "No previous worktrees",
    "暂无以往工作树"
  ],
  [
    "Enable Recommended Skills",
    "启用推荐的 Skill"
  ],
  [
    "No matching conversations",
    "未找到匹配的对话"
  ],
  [
    "from IDE",
    "来自 IDE"
  ],
  [
    "Project deleted",
    "项目已删除"
  ],
  [
    "Attach Antigravity server logs",
    "附加 Antigravity 服务器日志"
  ],
  [
    "Switched to Custom Order",
    "已切换为自定义排序"
  ],
  [
    "Deliverable ready to review.",
    "产物已准备就绪，可供审查。"
  ],
  [
    "Browser Task",
    "浏览器任务"
  ],
  [
    "Your session has expired. Please log back in to continue.",
    "您的会话已过期。请重新登录以继续。"
  ],
  [
    "Fix with Agent",
    "使用智能体修复"
  ],
  [
    "No skills or rules match this filter.",
    "没有符合此筛选条件的 skill 或规则。"
  ],
  [
    "Add your API key or configuration to use this plugin.",
    "请添加您的 API 密钥或配置以使用此插件。"
  ],
  [
    "This server needs you to sign in before the agent can use its tools.",
    "此服务器需要您先登录，智能体才能使用其工具。"
  ],
  [
    "Banked Resets",
    "储备重置"
  ],
  [
    "Looks good",
    "看起来不错"
  ],
  [
    "Save & Continue",
    "保存并继续"
  ],
  [
    "You should not enter any sensitive information on this site (for example, passwords or credit cards), because it could be stolen by attackers.",
    "请勿在此网站上输入任何敏感信息（例如密码或信用卡信息），因为攻击者可能会盗取这些信息。"
  ],
  [
    "Failed to archive conversation",
    "未能归档对话"
  ],
  [
    "No remote devices are currently connected.",
    "当前没有已连接的远程设备。"
  ],
  [
    "Commit",
    "提交"
  ],
  [
    "MCP servers are unavailable until your organization's policy loads.",
    "在您的组织政策加载完成前，MCP 服务器暂不可用。"
  ],
  [
    "Runs",
    "运行记录"
  ],
  [
    "Disconnect",
    "取消关联"
  ],
  [
    "Open in new tab",
    "在新标签页中打开"
  ],
  [
    "Explore other marketplace plugins",
    "探索插件市场中的其他插件"
  ],
  [
    "Failed to send command input",
    "未能发送命令输入"
  ],
  [
    "Project",
    "项目"
  ],
  [
    "Always allowed",
    "始终允许"
  ],
  [
    "Move",
    "移动"
  ],
  [
    "This computer",
    "此计算机"
  ],
  [
    "Thank you! Your feedback has been submitted successfully.",
    "谢谢！您的反馈已成功提交。"
  ],
  [
    "Going forward",
    "正在前进"
  ],
  [
    "Keep the app accessible from the menu bar and running in the background when all windows are closed.",
    "关闭所有窗口后，让应用保持在后台运行并可通过菜单栏访问。"
  ],
  [
    "Remove this conversation from its project?",
    "要从其项目中移除此对话吗？"
  ],
  [
    "Access app",
    "访问应用"
  ],
  [
    "Couldn't load link title",
    "无法加载链接标题"
  ],
  [
    "Recording",
    "正在录音"
  ],
  [
    "Working…",
    "正在处理…"
  ],
  [
    "Free users and Google AI Plus users receive the minimum base limits on Antigravity. You can upgrade to Google AI Pro or above to receive higher rate limits.",
    "免费用户和 Google AI Plus 用户在 Antigravity 上享有最低基础限额。您可以升级到 Google AI Pro 或更高方案，以获享更高的速率限制。"
  ],
  [
    "Disable",
    "停用"
  ],
  [
    "Executed notebook",
    "已执行 Notebook："
  ],
  [
    "Resume it to load this PDF.",
    "请恢复环境以加载此 PDF。"
  ],
  [
    "Browse and enable plugins from the Build With Google catalog.",
    "浏览并启用 Build With Google 目录中的插件。"
  ],
  [
    "Action required",
    "需要操作"
  ],
  [
    "Expand message",
    "展开消息"
  ],
  [
    "From",
    "来源"
  ],
  [
    "Re-upload the folder if you want it back.",
    "如需恢复，请重新上传该文件夹。"
  ],
  [
    "Expand media (i)",
    "展开媒体 (i)"
  ],
  [
    "Stopped",
    "已停止"
  ],
  [
    "Videos must be at least 1 second long",
    "视频时长必须至少为 1 秒"
  ],
  [
    "Terminal & Tooling Permissions",
    "终端与工具权限"
  ],
  [
    "Terminals",
    "终端"
  ],
  [
    "Expected behavior",
    "预期行为"
  ],
  [
    "Click to view or edit comment",
    "点击即可查看或编辑评论"
  ],
  [
    "Selecting option",
    "正在选择选项"
  ],
  [
    "Click an element to add it to the chat. Press Esc to cancel.",
    "点击元素即可将其添加到对话。按 Esc 键取消。"
  ],
  [
    "Sign in required",
    "需要登录"
  ],
  [
    "Manage workspace settings.",
    "管理工作区设置。"
  ],
  [
    "Recent",
    "最近使用"
  ],
  [
    "Failed to load some diffs",
    "未能加载部分差异"
  ],
  [
    "Typing into Browser",
    "正在键入到浏览器"
  ],
  [
    "The browser subagent has been disabled by your administrator. Contact your administrator to enable browser use.",
    "浏览器子代理已被您的管理员禁用。请联系管理员以启用浏览器使用。"
  ],
  [
    "SSH Config",
    "SSH 配置"
  ],
  [
    "Dark Theme",
    "深色主题"
  ],
  [
    "Subagent Conversation",
    "子智能体对话"
  ],
  [
    "Full Error",
    "完整错误信息"
  ],
  [
    "Message subagent",
    "向子智能体发送消息"
  ],
  [
    "Connection is secure",
    "连接是安全的"
  ],
  [
    "Open in Remote Control",
    "在远程控制中打开"
  ],
  [
    "Foreground",
    "前景色"
  ],
  [
    "Fork Environment Notice",
    "Fork 环境通知"
  ],
  [
    "This notebook has no renderable cells.",
    "此 Notebook 没有可渲染的单元格。"
  ],
  [
    "Read resource:",
    "已读取资源："
  ],
  [
    "Custom Agents",
    "自定义智能体"
  ],
  [
    "Manage permissions",
    "管理权限"
  ],
  [
    "Task",
    "任务"
  ],
  [
    "Allow opening pull requests and grant access to specific PRs.",
    "允许发起 Pull Request 并授予对特定 PR 的访问权限。"
  ],
  [
    "<100 users",
    "<100 位用户"
  ],
  [
    "Browse the Marketplace",
    "浏览插件市场"
  ],
  [
    "Seek audio",
    "跳转音频"
  ],
  [
    "Manage hooks",
    "管理 Hook"
  ],
  [
    "Removed from the marketplace. Stays installed until you uninstall it.",
    "已从插件市场移除。在您卸载前会保持已安装状态。"
  ],
  [
    "Websites allowed, asked, or blocked for the agent. Clicking \"Always allow\" on a prompt adds the site here.",
    "设置允许、询问或禁止智能体访问的网站。在提示中点击“始终允许”即可将该网站添加到此处。"
  ],
  [
    "No recordings",
    "暂无录音"
  ],
  [
    "Workspace Agent",
    "工作区智能体"
  ],
  [
    "Deprecated",
    "已弃用"
  ],
  [
    "No matching identities",
    "无匹配的身份"
  ],
  [
    "Settings search results",
    "设置搜索结果"
  ],
  [
    "This extension has no declared permissions requiring user input.",
    "此扩展程序没有需要用户输入的已声明权限。"
  ],
  [
    "Send after current turn finishes",
    "在当前轮次结束后发送"
  ],
  [
    "Agent",
    "智能体"
  ],
  [
    "More actions",
    "更多操作"
  ],
  [
    "Failed to load diff contents.",
    "未能加载差异内容。"
  ],
  [
    "Go Forward",
    "前进"
  ],
  [
    "Sign out of this server?",
    "要退出登录此服务器吗？"
  ],
  [
    "Saturday",
    "星期六"
  ],
  [
    "Pull request creation",
    "创建 Pull Request"
  ],
  [
    "Unknown Notebook",
    "未知 Notebook"
  ],
  [
    "Show Thumbnail Sidebar",
    "显示缩略图边栏"
  ],
  [
    "Plugin panel is stopped.",
    "插件面板已停止。"
  ],
  [
    "Reorder",
    "调整顺序"
  ],
  [
    "Click to respond to the question.",
    "点击即可回答此问题。"
  ],
  [
    "Match case",
    "区分大小写"
  ],
  [
    "Message subagent, @ to mention",
    "向子智能体发送消息，@ 可提及"
  ],
  [
    "Confirm the command is safe to run outside of the sandbox with full network and disk access.",
    "请确认该命令在沙盒外运行是安全的，且具备完整的网络与磁盘访问权限。"
  ],
  [
    "Unmute mic",
    "取消麦克风静音"
  ],
  [
    "Workflow runs",
    "工作流运行"
  ],
  [
    "Creates a git worktree of this repository, with a working copy of its own.",
    "为此代码库创建 Git 工作树，并带有独立的工作副本。"
  ],
  [
    "Configure workspace-specific permissions, resources, and plugins.",
    "配置工作区特定的权限、资源和插件。"
  ],
  [
    "Ask for a follow-up…",
    "继续追问…"
  ],
  [
    "No environment variables saved for this project yet.",
    "尚未为此项目保存任何环境变量。"
  ],
  [
    "Network error. Check your connection and try again.",
    "网络错误。请检查网络连接并重试。"
  ],
  [
    "User Intent",
    "用户意图"
  ],
  [
    "Removed bookmark",
    "已移除书签："
  ],
  [
    "Select environment",
    "选择环境"
  ],
  [
    "Error starting sign-in: this host can't start it",
    "发起登录时出错：此主机无法发起登录"
  ],
  [
    "Enabling...",
    "正在启用…"
  ],
  [
    "Enable",
    "启用"
  ],
  [
    "Failed to load media",
    "未能加载媒体"
  ],
  [
    "Cancelled",
    "已取消"
  ],
  [
    "Third-party",
    "第三方"
  ],
  [
    "Hosted remote agents are temporarily unavailable because your organization policy could not be verified. Please try again.",
    "由于无法验证您的组织政策，托管远程智能体暂时不可用。请重试。"
  ],
  [
    "Switch IDE Workspace",
    "切换 IDE 工作区"
  ],
  [
    "All changes since the branch point",
    "自分支点以来的所有更改"
  ],
  [
    "Empty log",
    "日志为空"
  ],
  [
    "Edited",
    "已编辑"
  ],
  [
    "Workspaces",
    "工作区"
  ],
  [
    "Clear auto-updated plugins",
    "清除已自动更新的插件"
  ],
  [
    "Higher usage limits",
    "更高用量限额"
  ],
  [
    "Agent Hooks Configuration",
    "智能体 Hook 配置"
  ],
  [
    "Import from another AI app",
    "从其他 AI 应用导入"
  ],
  [
    "Command is required",
    "命令为必填项"
  ],
  [
    "Controls whether terminal commands require your approval before running.",
    "控制终端命令在运行前是否需要您的批准。"
  ],
  [
    "You can upgrade to a higher Google AI Ultra plan to receive the highest rate limits.",
    "您可以升级到更高级别的 Google AI Ultra 方案，以获享最高速率限制。"
  ],
  [
    "Describe the feature you would like to see...",
    "请描述您希望看到的功能…"
  ],
  [
    "Start Live Chat",
    "开启 Live 对话"
  ],
  [
    "This workspace isn't available here right now.",
    "此工作区目前在此处不可用。"
  ],
  [
    "Sample GDoc",
    "示例 Google 文档"
  ],
  [
    "available run location",
    "可用的运行位置"
  ],
  [
    "Authenticate",
    "进行身份验证"
  ],
  [
    "Expand full view",
    "展开为全屏视图"
  ],
  [
    "Run in your current workspace",
    "在当前工作区中运行"
  ],
  [
    "This page is taking longer than expected to load, or it may be blocking embedded views (via X-Frame-Options or CSP). We'll keep waiting, or you can open it directly in a new tab.",
    "此网页的加载时间超出预期，或者可能阻止嵌入式视图（通过 X-Frame-Options 或 CSP）。我们会继续等待，或者您也可以直接在新标签页中打开。"
  ],
  [
    "You cannot sign out from Remote Control. Please sign out on your local application.",
    "您无法通过 Remote Control 退出账号。请在本地应用中退出账号。"
  ],
  [
    "Couldn't load Chrome profiles.",
    "无法加载 Chrome 配置文件。"
  ],
  [
    "Sign in to Google Drive",
    "登录 Google Drive"
  ],
  [
    "Dismiss suggestion",
    "关闭建议"
  ],
  [
    "Requires manual confirmation.",
    "需要手动确认。"
  ],
  [
    "Gemini API Key",
    "Gemini API 密钥"
  ],
  [
    "Voice engine address",
    "语音引擎地址"
  ],
  [
    "Not signed in",
    "尚未登录"
  ],
  [
    "Session Summary",
    "会话摘要"
  ],
  [
    "Enabled",
    "已启用"
  ],
  [
    "A Google Cloud project is required to use Antigravity.",
    "使用 Antigravity 需要 Google Cloud 项目。"
  ],
  [
    "Branch names",
    "分支名称"
  ],
  [
    "Upgrade to AI Ultra",
    "升级到 AI Ultra"
  ],
  [
    "Couldn't revert conversation",
    "无法还原对话"
  ],
  [
    "Replace with New",
    "替换为新对话"
  ],
  [
    "Edit comment",
    "编辑评论"
  ],
  [
    "No projects found. Switch locations to continue.",
    "未找到任何项目。请切换位置以继续。"
  ],
  [
    "Run all commands without restrictions.",
    "无限制运行所有命令。"
  ],
  [
    "Credentials are only sent to the domains listed.",
    "凭据仅发送至所列域名。"
  ],
  [
    "Start",
    "启动"
  ],
  [
    "Mode",
    "模式"
  ],
  [
    "More toolbar actions",
    "更多工具栏操作"
  ],
  [
    "Configure allowed and denied paths for file reads and writes.",
    "配置允许和拒绝读写文件的路径。"
  ],
  [
    "Action requires your attention",
    "操作需要您处理"
  ],
  [
    "Generic Tool",
    "通用工具"
  ],
  [
    "Control went back to the agent: the time limit was reached.",
    "控制权已交还给智能体：已达到时间上限。"
  ],
  [
    "Matcher:",
    "匹配器："
  ],
  [
    "Shortcuts",
    "快捷键"
  ],
  [
    "Set the rules, define the boundaries.",
    "制定规则，划定边界。"
  ],
  [
    "Edit Shortcut",
    "修改快捷键"
  ],
  [
    "Copied!",
    "已复制！"
  ],
  [
    "Your browser blocked the sign-in page. Select Sign in on the bundle's page to try again.",
    "您的浏览器阻止了登录页面。请在组合包页面上选择“登录”重试。"
  ],
  [
    "Sign Out",
    "退出账号"
  ],
  [
    "Open in New Window",
    "在新窗口中打开"
  ],
  [
    "Upload skill",
    "上传 skill"
  ],
  [
    "Must be positive",
    "必须为正数"
  ],
  [
    "No remote configured",
    "未配置远程仓库"
  ],
  [
    "Couldn't pin conversation",
    "无法固定对话"
  ],
  [
    "Search by name or username",
    "按名称或用户名搜索"
  ],
  [
    "Chrome profile",
    "Chrome 配置文件"
  ],
  [
    "Canceled edit to",
    "已取消编辑"
  ],
  [
    "Delete workspace",
    "删除工作区"
  ],
  [
    "Legacy Light",
    "旧版浅色"
  ],
  [
    "Check for Updates",
    "检查更新"
  ],
  [
    "Unpin This Conversation",
    "取消置顶此对话"
  ],
  [
    "Browser tools are not available in the Antigravity Android desktop app.",
    "浏览器工具在 Antigravity Android 桌面应用中不可用。"
  ],
  [
    "Error while editing notebook",
    "编辑 Notebook 时出错："
  ],
  [
    "Already answered — nothing was performed.",
    "已回答，未执行任何操作。"
  ],
  [
    "Resuming…",
    "正在恢复…"
  ],
  [
    "Stop side question",
    "停止分支问题"
  ],
  [
    "Upload",
    "上传"
  ],
  [
    "Paste auth code",
    "粘贴授权码"
  ],
  [
    "User uploaded image",
    "用户上传的图片"
  ],
  [
    "Click to load audio",
    "点击加载音频"
  ],
  [
    "Respond",
    "回复"
  ],
  [
    "Recent Events",
    "近期事件"
  ],
  [
    "Describe the bug you encountered...",
    "请描述您遇到的错误…"
  ],
  [
    "Creating worktree",
    "正在创建工作树"
  ],
  [
    "Resume environment to load media",
    "恢复环境以加载媒体"
  ],
  [
    "Settings for conversations outside of projects.",
    "项目外对话的设置。"
  ],
  [
    "(opens in your browser)",
    "（在浏览器中打开）"
  ],
  [
    "Accumulated State",
    "累积状态"
  ],
  [
    "Check that the microphone is unmuted and the right input device is selected.",
    "请检查麦克风是否未静音，以及是否已选择正确的输入设备。"
  ],
  [
    "Save rule to always allow using this MCP tool?",
    "保存规则以始终允许使用此 MCP 工具？"
  ],
  [
    "Input device for voice mode and dictation.",
    "用于语音模式和听写的输入设备。"
  ],
  [
    "Address bar suggestions",
    "地址栏建议"
  ],
  [
    "Using computer · Thinking…",
    "正在使用电脑 · 正在思考…"
  ],
  [
    "Annotate",
    "标注"
  ],
  [
    "Filter agents…",
    "筛选智能体…"
  ],
  [
    "Delete repository policy",
    "删除代码库策略"
  ],
  [
    "Permissions",
    "权限"
  ],
  [
    "Unverified signature (may be unsigned or ad-hoc)",
    "签名未验证（可能未签名或为临时签名）"
  ],
  [
    "General",
    "常规"
  ],
  [
    "Clear answers",
    "回答清晰"
  ],
  [
    "Launching the browser...",
    "正在启动浏览器…"
  ],
  [
    "Default Dark",
    "默认深色"
  ],
  [
    "Enter a valid public domain name without wildcards (for example, company.example.com).",
    "请输入不含通配符的有效公开域名（例如 company.example.com）。"
  ],
  [
    "Environment Variable",
    "环境变量"
  ],
  [
    "Opens the New Conversation screen for this project",
    "打开此项目的“新建对话”界面"
  ],
  [
    "Status",
    "状态"
  ],
  [
    "Hide token",
    "隐藏令牌"
  ],
  [
    "Next match",
    "下一个匹配项"
  ],
  [
    "Default",
    "默认"
  ],
  [
    "Scrolling left",
    "正在向左滚动"
  ],
  [
    "Saving…",
    "正在保存…"
  ],
  [
    "Mark All as Read",
    "全部标记为已读"
  ],
  [
    "Remove this conversation from its workspace?",
    "要从其工作区中移除此对话吗？"
  ],
  [
    "Outside of Project",
    "不在项目中"
  ],
  [
    "Unread message",
    "未读消息"
  ],
  [
    "New conversation",
    "新建对话"
  ],
  [
    "UI Plugins",
    "UI 插件"
  ],
  [
    "This plan could not be selected.",
    "无法选择此方案。"
  ],
  [
    "Cloud automation credentials expire soon — renew to keep runs going.",
    "云自动化凭据即将过期，请续订以保持运行。"
  ],
  [
    "Workflow refs",
    "工作流引用"
  ],
  [
    "Automation",
    "自动化"
  ],
  [
    "Dismiss conversation open elsewhere warning",
    "关闭对话已在其他应用中打开的警告"
  ],
  [
    "Loading newer messages…",
    "正在加载较新的消息…"
  ],
  [
    "Move to Group",
    "移至分组"
  ],
  [
    "Add context",
    "添加上下文"
  ],
  [
    "Installing...",
    "正在安装…"
  ],
  [
    "Link copied to clipboard.",
    "链接已复制到剪贴板。"
  ],
  [
    "SSH host",
    "SSH 主机"
  ],
  [
    "Expand",
    "展开"
  ],
  [
    "Configure GitHub access policies.",
    "配置 GitHub 访问策略。"
  ],
  [
    "This bundle has no plugins yet.",
    "此组合包中暂无插件。"
  ],
  [
    "Configure global allowed and denied resource permissions.",
    "配置全局允许和拒绝的资源权限。"
  ],
  [
    "This page wants to connect to a serial port",
    "此页面请求连接到串口"
  ],
  [
    "Standalone",
    "独立"
  ],
  [
    "Bad Response",
    "答得不好"
  ],
  [
    "Loading remote computer permissions…",
    "正在加载远程电脑权限…"
  ],
  [
    "Filter rows",
    "筛选行"
  ],
  [
    "Delete Environment Variable",
    "删除环境变量"
  ],
  [
    "Side Panel",
    "侧边栏"
  ],
  [
    "Server URL is too long. Enter a shorter https:// URL.",
    "服务器 URL 过长。请输入较短的 https:// URL。"
  ],
  [
    "Adding a marketplace installs nothing. It only makes its plugins browsable. It has not been reviewed.",
    "添加插件市场不会安装任何内容，仅可让您浏览其中的插件。该插件市场尚未经过审核。"
  ],
  [
    "Mute Antigravity",
    "将 Antigravity 静音"
  ],
  [
    "Typing",
    "正在键入"
  ],
  [
    "Strong",
    "增强"
  ],
  [
    "Small holiday details through Jan 1",
    "截至 1 月 1 日的节日小细节"
  ],
  [
    "Customizations",
    "自定义项"
  ],
  [
    "Your marketplaces",
    "您的插件市场"
  ],
  [
    "Subagent needs approval",
    "子智能体需要批准"
  ],
  [
    "Available plans",
    "可用方案"
  ],
  [
    "Updating",
    "正在更新"
  ],
  [
    "Computer Use",
    "计算机使用"
  ],
  [
    "Windows Subsystem for Linux",
    "适用于 Linux 的 Windows 子系统"
  ],
  [
    "Sign out",
    "退出登录"
  ],
  [
    "Managed by an automation",
    "由自动化任务管理"
  ],
  [
    "Reply to /help... (Esc to minimize)",
    "回复 /help…（按 Esc 键最小化）"
  ],
  [
    "Featured",
    "精选"
  ],
  [
    "UI plugins",
    "UI 插件"
  ],
  [
    "Paused: review changes to re-enable.",
    "已暂停：需要检查更改才能重新启用。"
  ],
  [
    "Loading newer messages",
    "正在加载较新的消息"
  ],
  [
    "Use Google Drive for large uploads",
    "使用 Google Drive 进行大容量上传"
  ],
  [
    "Remove from history",
    "从历史记录中移除"
  ],
  [
    "Sign in needed",
    "需要登录"
  ],
  [
    "Agents created by this automation run in a dedicated project with its own permissions. You can change the permissions in the project settings page.",
    "此自动化任务创建的智能体会在具有独立权限的专用项目中运行。您可以在项目设置页面中更改权限。"
  ],
  [
    "Expand final result screenshot",
    "展开最终结果屏幕截图"
  ],
  [
    "Failed to delete side question",
    "未能删除侧边提问"
  ],
  [
    "Sort and filter conversations",
    "排序和筛选对话"
  ],
  [
    "Pay only for the tokens you use, billed through Gemini platform API.",
    "仅为您使用的 token 付费，通过 Gemini platform API 结算。"
  ],
  [
    "Interface Layout",
    "界面布局"
  ],
  [
    "This removes it from your config directory.",
    "此操作会将其从您的配置目录中移除。"
  ],
  [
    "Folder doesn't exist",
    "文件夹不存在"
  ],
  [
    "Connect GitHub",
    "连接 GitHub"
  ],
  [
    "Current Page",
    "当前页"
  ],
  [
    "Clear and friendly",
    "清晰亲切"
  ],
  [
    "Breadcrumb",
    "面包屑导航"
  ],
  [
    "No mic audio detected",
    "未检测到麦克风音频"
  ],
  [
    "Close (Esc)",
    "关闭 (Esc)"
  ],
  [
    "PDF attachment",
    "PDF 附件"
  ],
  [
    "Account",
    "账号"
  ],
  [
    "Other plan options",
    "其他方案选项"
  ],
  [
    "unique name",
    "唯一名称"
  ],
  [
    "Join the Google Chat space",
    "加入 Google Chat 聊天室"
  ],
  [
    "Runs when a session ends",
    "在会话结束时运行"
  ],
  [
    "Failed to execute notebook",
    "未能执行 Notebook："
  ],
  [
    "Send Now",
    "立即发送"
  ],
  [
    "Change",
    "更改"
  ],
  [
    "Couldn't load message",
    "无法加载消息"
  ],
  [
    "Search Projects…",
    "搜索项目…"
  ],
  [
    "Write files",
    "写入文件"
  ],
  [
    "Setup required",
    "需要设置"
  ],
  [
    "SSH config:",
    "SSH 配置："
  ],
  [
    "GitHub Permissions",
    "GitHub 权限"
  ],
  [
    "Create Workspace",
    "创建工作区"
  ],
  [
    "Toggle Side Panel",
    "显示/隐藏侧边栏"
  ],
  [
    "example:\nsource ~/.jetski_shell_setup",
    "示例：\nsource ~/.jetski_shell_setup"
  ],
  [
    "Resolving link…",
    "正在解析链接…"
  ],
  [
    "Analyzing",
    "正在分析"
  ],
  [
    "Model unavailable, retrying",
    "模型不可用，正在重试"
  ],
  [
    "VS Code Default",
    "VS Code 默认方案"
  ],
  [
    "Start Voice mode",
    "开启语音模式"
  ],
  [
    "At least one exact DNS hostname is required (comma-separated; wildcards are not supported). Leaving this empty does not allow all hosts.",
    "必须提供至少一个确切的 DNS 主机名（以逗号分隔；不支持通配符）。留空并不表示允许所有主机。"
  ],
  [
    "Canceled",
    "已取消"
  ],
  [
    "Services this plugin connects to on your behalf.",
    "此插件代表您连接的服务。"
  ],
  [
    "Starts a new sandbox, copying artifacts and uncommitted edits when the current sandbox is running.",
    "启动新沙箱，在当前沙箱正在运行时复制产物和未提交的编辑。"
  ],
  [
    "Select Folder(s)",
    "选择文件夹"
  ],
  [
    "Remove trigger",
    "移除触发器"
  ],
  [
    "Filter workspaces",
    "筛选工作区"
  ],
  [
    "+ Add secret",
    "+ 添加密钥"
  ],
  [
    "Continue with different account",
    "使用其他账号继续"
  ],
  [
    "Never exposed inside your environment. The proxy injects this secret only on requests to allowed hosts.",
    "绝不会在您的环境中暴露。代理仅在向允许的主机发送请求时注入此密钥。"
  ],
  [
    "Dismiss app",
    "关闭应用"
  ],
  [
    "No mic audio detected. Switch microphone.",
    "未检测到麦克风音频。请切换麦克风。"
  ],
  [
    "by Organization",
    "由组织提供"
  ],
  [
    "Select Chrome profile",
    "选择 Chrome 配置文件"
  ],
  [
    "Apps connected to your account",
    "已连接到您账号的应用"
  ],
  [
    "Open video preview",
    "打开视频预览"
  ],
  [
    "No trajectory found in response",
    "响应中未找到轨迹"
  ],
  [
    "Worktrees are available for Git repositories",
    "工作树适用于 Git 代码库"
  ],
  [
    "Yes, and always allow in this conversation",
    "是，并在此对话中始终允许"
  ],
  [
    "In 3 hours",
    "3 小时后"
  ],
  [
    "Read page",
    "已读取网页"
  ],
  [
    "Local Chrome",
    "本地 Chrome"
  ],
  [
    "Cannot parse folder URI.",
    "无法解析文件夹 URI。"
  ],
  [
    "No files or folders found",
    "未找到任何文件或文件夹"
  ],
  [
    "Floating chat input",
    "悬浮对话输入框"
  ],
  [
    "Checking app identity…",
    "正在检查应用身份…"
  ],
  [
    "Computer",
    "电脑"
  ],
  [
    "Auto",
    "自动"
  ],
  [
    "For example: Morning bug summary",
    "例如：早间 bug 汇总"
  ],
  [
    "Scheduled run finished.",
    "定时运行已完成。"
  ],
  [
    "No automations yet",
    "暂无自动化任务"
  ],
  [
    "Relaunching...",
    "正在重新启动…"
  ],
  [
    "Nothing in this view",
    "此视图中暂无内容"
  ],
  [
    "Drop to add to group",
    "拖放到此处即可添加到分组"
  ],
  [
    "Drag",
    "拖动"
  ],
  [
    "Setup script failed.",
    "设置脚本运行失败。"
  ],
  [
    "Pricing is based on public API pricing",
    "费用基于公开 API 定价"
  ],
  [
    "Configuration saved.",
    "配置已保存。"
  ],
  [
    "Next side question",
    "下一个侧边提问"
  ],
  [
    "Light",
    "浅色"
  ],
  [
    "Key",
    "键"
  ],
  [
    "Failed to Generate Commit Message",
    "未能生成提交消息"
  ],
  [
    "Artifact Viewer",
    "产物查看器"
  ],
  [
    "Click to load image",
    "点击加载图片"
  ],
  [
    "This chat is archived.",
    "此对话已归档。"
  ],
  [
    "No upcoming run.",
    "暂无后续运行。"
  ],
  [
    "Before",
    "修改前"
  ],
  [
    "Constrain voice dictation to selected languages in priority order. Leave empty to auto-detect.",
    "按优先级顺序将语音听写限制为所选语言。留空即可自动检测。"
  ],
  [
    "Auth format",
    "身份验证格式"
  ],
  [
    "review comments",
    "审查评论"
  ],
  [
    "Browser tools aren't available in this conversation.",
    "浏览器工具在此对话中不可用。"
  ],
  [
    "View comments",
    "查看评论"
  ],
  [
    "Open the page in system browser",
    "在系统浏览器中打开此页面"
  ],
  [
    "Unavailable computer",
    "不可用的计算机"
  ],
  [
    "Video attachment",
    "视频附件"
  ],
  [
    "Conversation name",
    "对话名称"
  ],
  [
    "Unread",
    "未读"
  ],
  [
    "Kept in the cloud with your account",
    "随您的账号保存在云端"
  ],
  [
    "Organization MCP Allowlist (Read-Only)",
    "组织 MCP 允许列表（只读）"
  ],
  [
    "Open image preview",
    "打开图片预览"
  ],
  [
    "Local only",
    "仅限本地"
  ],
  [
    "PR details unavailable",
    "PR 详情不可用"
  ],
  [
    "Query",
    "查询参数"
  ],
  [
    "Keep running conversations in a separate Working section instead of in the Inbox.",
    "将正在运行的对话保留在单独的“运行中”分区，而非“收件箱”中。"
  ],
  [
    "Use @drive",
    "使用 @drive"
  ],
  [
    "Some sites block embedding (via X-Frame-Options or CSP) and will show a fallback message. Blocked-page detection is best-effort (based on a load timeout), so it may occasionally be wrong. Use \"Open in new tab\" if a page doesn't load.",
    "部分网站会阻止嵌入（通过 X-Frame-Options 或 CSP）并显示备用消息。对被阻止网页的检测仅为尽力尝试（基于加载超时），因此偶尔可能会误判。如果网页无法加载，请使用“在新标签页中打开”。"
  ],
  [
    "Replacing...",
    "正在替换…"
  ],
  [
    "Selected element preview",
    "所选元素预览"
  ],
  [
    "Manage your plan, model quota, and credits.",
    "管理您的方案、模型配额和 AI 点数。"
  ],
  [
    "These come with the plugin and can't be revoked.",
    "这些权限随插件附带，无法撤销。"
  ],
  [
    "No instances yet.",
    "暂无实例。"
  ],
  [
    "Done.",
    "已完成。"
  ],
  [
    "Toggle Thumbnails",
    "切换缩略图"
  ],
  [
    "Global Permissions",
    "全局权限"
  ],
  [
    "Previously used in this run",
    "本次运行中曾使用"
  ],
  [
    "Ready to review",
    "准备好进行审查"
  ],
  [
    "Only the conversation will be rewound; your files will be left as-is.",
    "仅会还原对话；您的文件将保持不变。"
  ],
  [
    "Message not sent",
    "消息未发送"
  ],
  [
    "Creating projects for your conversations",
    "正在为您的对话创建项目"
  ],
  [
    "Bug Report",
    "错误报告"
  ],
  [
    "Mute mic",
    "将麦克风静音"
  ],
  [
    "Higher usage limits, billed through Google One",
    "更高用量限额，通过 Google One 结算"
  ],
  [
    "No matching hosts",
    "无匹配的主机"
  ],
  [
    "Enable AI credit overages",
    "启用 AI 点数超额使用"
  ],
  [
    "Save Configuration",
    "保存配置"
  ],
  [
    "Reset Gemini usage",
    "重置 Gemini 用量"
  ],
  [
    "Available licenses",
    "可用许可"
  ],
  [
    "Choose Antigravity's Voice",
    "选择 Antigravity 的语音"
  ],
  [
    "This page isn’t working",
    "该网页无法正常运作"
  ],
  [
    "Browser tools are not available in the Gemini app.",
    "浏览器工具在 Gemini 应用中不可用。"
  ],
  [
    "User cancelled agent execution.",
    "用户已取消智能体执行。"
  ],
  [
    "Only Unread",
    "仅限未读"
  ],
  [
    "To continue using this model now, enable AI Credit overages.",
    "如要立即继续使用此模型，请启用 AI 点数超额使用功能。"
  ],
  [
    "Open a pull request",
    "打开 Pull Request"
  ],
  [
    "Number of hours",
    "小时数"
  ],
  [
    "Working Section",
    "“运行中”分区"
  ],
  [
    "Remove from Split",
    "从拆分视图中移除"
  ],
  [
    "Save to",
    "保存到"
  ],
  [
    "Loading available plugins...",
    "正在加载可用插件…"
  ],
  [
    "Restricts agent tools to a secure, isolated local sandbox.",
    "将智能体工具限制在安全、隔离的本地沙箱中。"
  ],
  [
    "Configure allowed and denied URLs for the browser subagent (invoked with /browser). Requires Google Chrome.",
    "为浏览器子智能体配置允许和拒绝的 URL（使用 /browser 调用）。需要使用 Google Chrome。"
  ],
  [
    "Edit in chat",
    "在对话中修改"
  ],
  [
    "Loading Chrome profiles…",
    "正在加载 Chrome 配置文件…"
  ],
  [
    "Open Command Palette",
    "打开命令面板"
  ],
  [
    "Having trouble signing in?",
    "登录时遇到问题了？"
  ],
  [
    "Website",
    "网站"
  ],
  [
    "Agent Edits",
    "智能体编辑"
  ],
  [
    "Nothing needs your attention right now. New deliverables, docs, and agent updates will appear here.",
    "当前没有需要您处理的事项。新的交付成果、文档和智能体动态将显示在此处。"
  ],
  [
    "Proceed with Plan",
    "继续执行计划"
  ],
  [
    "A bash script run in your cloud environment after cloning repositories. Each conversation runs in its own temporary cloud environment (deleted after inactivity) and starts in the cloned repository directory when a single repository is attached.",
    "克隆代码库后在您的云端环境中运行的 bash 脚本。每个对话都会在各自临时的云端环境中运行（闲置后会被删除），并且在附加单个代码库时，会从克隆的代码库目录启动。"
  ],
  [
    "No conversation",
    "未关联对话"
  ],
  [
    "Error editing file",
    "编辑文件时出错"
  ],
  [
    "Allow stays disabled until the host verifies this app. You can wait, retry, or deny.",
    "在宿主应用验证此应用前，“允许”选项将保持停用状态。您可以等待、重试或拒绝。"
  ],
  [
    "Username (optional)",
    "用户名（可选）"
  ],
  [
    "When should it run?",
    "它应该何时运行？"
  ],
  [
    "Previous question",
    "上一个问题"
  ],
  [
    "Snooze for 24 Hours",
    "延后 24 小时"
  ],
  [
    "Message queued. Sends after agent finishes working. Actions available: Send Now, Edit, Delete.",
    "消息已排队。将在智能体完成工作后发送。可用操作：立即发送、编辑、删除。"
  ],
  [
    "Waiting for subagent",
    "正在等待子智能体"
  ],
  [
    "Edit",
    "修改"
  ],
  [
    "Upload large folders or batches of files to Google Drive, then reference them directly in your prompt with @drive.",
    "将大型文件夹或批量文件上传到 Google Drive，然后在提示词中通过 @drive 直接引用它们。"
  ],
  [
    "Failed to continue",
    "未能继续"
  ],
  [
    "Open on another device",
    "在其他设备上打开"
  ],
  [
    "Active",
    "可用"
  ],
  [
    "Server URL must not include query parameters or fragments.",
    "服务器 URL 不得包含查询参数或片段。"
  ],
  [
    "Failed to load more plugins. Please try again.",
    "未能加载更多插件。请重试。"
  ],
  [
    "No network secrets saved for this project yet.",
    "尚未为此项目保存任何网络密钥。"
  ],
  [
    "This project overrides your global permission settings.",
    "此项目会覆盖您的全局权限设置。"
  ],
  [
    "Restore",
    "还原"
  ],
  [
    "Send after the current tool call.",
    "在当前工具调用结束后发送。"
  ],
  [
    "Access grants",
    "访问授权"
  ],
  [
    "System UI",
    "系统 UI"
  ],
  [
    "Out of quota",
    "配额已用完"
  ],
  [
    "Base branch for new worktree",
    "新工作树的基础分支"
  ],
  [
    "Font size",
    "字体大小"
  ],
  [
    "Next question",
    "下一个问题"
  ],
  [
    "Error while semantic searching",
    "语义搜索时出错"
  ],
  [
    "New Group",
    "新建分组"
  ],
  [
    "Managed by your organization",
    "由您的组织管理"
  ],
  [
    "At Mention Code Block",
    "@提及代码块"
  ],
  [
    "At mention code block",
    "@提及代码块"
  ],
  [
    "Toggle Project Selector",
    "切换项目选择器"
  ],
  [
    "Save",
    "保存"
  ],
  [
    "You can prompt the model to try again or start a new conversation if the error persists.",
    "您可以向模型发送提示词重试；如果错误仍然存在，也可以发起新对话。"
  ],
  [
    "Inbox",
    "收件箱"
  ],
  [
    "Every day",
    "每天"
  ],
  [
    "Sending termination request to command",
    "正在向命令发送终止请求"
  ],
  [
    "Search file contents...",
    "搜索文件内容…"
  ],
  [
    "This workspace overrides your global permission settings.",
    "此工作区会覆盖您的全局权限设置。"
  ],
  [
    "Your administrator has disabled MCP servers for this workspace.",
    "您的管理员已为该工作区禁用 MCP 服务器。"
  ],
  [
    "Failed to load image",
    "未能加载图片"
  ],
  [
    "External",
    "外部"
  ],
  [
    "Image preview not available",
    "图片预览不可用"
  ],
  [
    "No documents",
    "暂无文档"
  ],
  [
    "Environments",
    "运行环境"
  ],
  [
    "Scroll to Top",
    "滚动到顶部"
  ],
  [
    "Configure default behaviors, skills, and MCP servers.",
    "配置默认行为、skill 和 MCP 服务器。"
  ],
  [
    "Local Checkout",
    "本地检出"
  ],
  [
    "by Google",
    "由 Google 提供"
  ],
  [
    "Unknown Project",
    "未知项目"
  ],
  [
    "Resuming this chat's environment to load media.",
    "正在恢复此对话的环境以加载媒体。"
  ],
  [
    "Install",
    "安装"
  ],
  [
    "Manage project agent settings and permissions.",
    "管理项目智能体设置和权限。"
  ],
  [
    "Embedded web preview",
    "嵌入式网页预览"
  ],
  [
    "Enable the app in System Settings, or drag it in. Already enabled? Remove and re-add the app.",
    "在“系统设置”中启用该应用，或将其拖入列表中。已启用？请移除并重新添加该应用。"
  ],
  [
    "Commands",
    "命令"
  ],
  [
    "Plugin contents updated",
    "插件内容已更新"
  ],
  [
    "In chat",
    "在对话中"
  ],
  [
    "Open in Side Pane",
    "在侧边栏中打开"
  ],
  [
    "Always allowed in this project",
    "在此项目中始终允许"
  ],
  [
    "Runs even when your computer is off. Schedules only.",
    "即使您的计算机已关机也能运行。仅支持定时触发。"
  ],
  [
    "Restore Pane",
    "还原面板"
  ],
  [
    "Dark preview",
    "深色主题预览"
  ],
  [
    "Browser Use",
    "浏览器使用"
  ],
  [
    "Add marketplace…",
    "添加插件市场…"
  ],
  [
    "Too many environments running",
    "正在运行的环境过多"
  ],
  [
    "Pick up this remote conversation on your phone or in any browser. Scan the QR code or open the link below.",
    "在手机或任意浏览器中继续此远程对话。扫描下方二维码或打开链接。"
  ],
  [
    "No subagents",
    "暂无子智能体"
  ],
  [
    "Trust",
    "信任"
  ],
  [
    "Created a new branch on GitHub.",
    "已在 GitHub 上创建新分支。"
  ],
  [
    "Import complete",
    "导入完成"
  ],
  [
    "Disconnected",
    "已断开连接"
  ],
  [
    "Use each model's recommended thinking level. Turn off to choose thinking levels manually.",
    "使用各模型推荐的思考级别。关闭此选项即可手动选择思考级别。"
  ],
  [
    "Project Name",
    "项目名称"
  ],
  [
    "No Models Available",
    "暂无可用模型"
  ],
  [
    "Network access rules",
    "网络访问规则"
  ],
  [
    "Resume this agent where it paused",
    "在暂停处恢复此智能体"
  ],
  [
    "This prompt is straightforward and does not need alternative comparisons.",
    "此提示词简单直接，无需进行其他对比。"
  ],
  [
    "Settings Unavailable",
    "设置不可用"
  ],
  [
    "Canceled deletion of",
    "已取消删除"
  ],
  [
    "Clicking",
    "正在点击"
  ],
  [
    "Refresh MCP servers",
    "刷新 MCP 服务器"
  ],
  [
    "Got it",
    "知道了"
  ],
  [
    "Workspace Name",
    "工作区名称"
  ],
  [
    "Continue",
    "继续"
  ],
  [
    "Unarchive the main conversation to insert",
    "取消归档主对话即可插入"
  ],
  [
    "Waiting for your approval",
    "正在等待您批准"
  ],
  [
    "This request is not well-suited for parallel Best-of-N generation.",
    "此请求不太适合进行并行 Best-of-N 生成。"
  ],
  [
    "Custom",
    "自定义"
  ],
  [
    "Please sign in using the Antigravity sidebar panel to view this page.",
    "请使用 Antigravity 边栏面板登录以查看此页面。"
  ],
  [
    "Side Question Conversation Log",
    "支线提问对话记录"
  ],
  [
    "Header",
    "标头"
  ],
  [
    "Failed to unpin conversation",
    "未能取消固定对话"
  ],
  [
    "Queued Messages",
    "排队消息"
  ],
  [
    "Account connected.",
    "账号已关联"
  ],
  [
    "Extracting DOM elements",
    "正在提取 DOM 元素"
  ],
  [
    "Submit code",
    "提交授权码"
  ],
  [
    "Connecting...",
    "正在连接…"
  ],
  [
    "Announcements and tips",
    "公告和提示"
  ],
  [
    "Refreshing...",
    "正在刷新…"
  ],
  [
    "Forked conversation ready",
    "Fork 对话已就绪"
  ],
  [
    "Waiting for you to finish signing in…",
    "正在等待您完成登录…"
  ],
  [
    "Manage your notification preferences.",
    "管理您的通知偏好设置。"
  ],
  [
    "Failed to create workspace",
    "未能创建工作区"
  ],
  [
    "This action can't be allowed.",
    "无法允许此操作。"
  ],
  [
    "Conversation resolved",
    "对话已解决"
  ],
  [
    "E.g. locations/global/workforcePools...",
    "例如：locations/global/workforcePools..."
  ],
  [
    "How this feature would help you and other users",
    "此功能将如何为您和其他用户提供帮助"
  ],
  [
    "Describe your changes, or leave empty to auto-generate",
    "描述您的更改，或留空以自动生成"
  ],
  [
    "Your previous manual project order was replaced.",
    "已替换您之前的项目手动排序。"
  ],
  [
    "Requesting a one-time administrator (UAC) elevation",
    "正在请求一次性管理员 (UAC) 提权"
  ],
  [
    "Workspace Settings",
    "工作区设置"
  ],
  [
    "Are you sure you want to delete this side question? This action cannot be undone.",
    "确定要删除此支线提问吗？此操作无法撤销。"
  ],
  [
    "View could not be opened",
    "无法打开视图"
  ],
  [
    "Required by your organization",
    "由您的组织设为必需"
  ],
  [
    "Failed to create folder. Please try again.",
    "未能创建文件夹。请重试。"
  ],
  [
    "Click to disable tool",
    "点击即可停用工具"
  ],
  [
    "Terminal: Select All",
    "终端：全选"
  ],
  [
    "Enter a public domain name. IP addresses, localhost, and internal hostnames are not supported.",
    "请输入公开域名。不支持 IP 地址、localhost 和内部主机名。"
  ],
  [
    "No MCP servers are currently allowed by your organization.",
    "您的组织目前未允许任何 MCP 服务器。"
  ],
  [
    "Not synced yet",
    "尚未同步"
  ],
  [
    "managed by application menu",
    "由应用菜单管理"
  ],
  [
    "Author",
    "作者"
  ],
  [
    "Working copy",
    "工作副本"
  ],
  [
    "No folders added yet.",
    "尚未添加任何文件夹。"
  ],
  [
    "Amend staged changes into the current commit. This commit is already pushed; amending will require a force push.",
    "将已暂存的更改修正到当前提交中。此提交已推送；修正后需要强制推送。"
  ],
  [
    "You are subscribed to the best Google AI plan.",
    "您已订阅最高级别的 Google AI 方案。"
  ],
  [
    "Connected just now",
    "刚刚连接"
  ],
  [
    "Toggle Model Selector",
    "切换模型选择器"
  ],
  [
    "Toggle Between Light/Dark Themes",
    "切换浅色/深色主题"
  ],
  [
    "Paused.",
    "已暂停。"
  ],
  [
    "Auto Pin",
    "自动固定"
  ],
  [
    "Computer windows",
    "电脑窗口"
  ],
  [
    "Go to Accounts",
    "前往“账号”"
  ],
  [
    "The agent will wait for you to install the browser extension.",
    "智能体将等待您安装浏览器扩展程序。"
  ],
  [
    "Hide from Sidebar",
    "从边栏隐藏"
  ],
  [
    "Clone current workspace into a new independent workspace",
    "将当前工作区克隆为新的独立工作区"
  ],
  [
    "Double-clicking",
    "正在双击"
  ],
  [
    "Screen is locked",
    "屏幕已锁定"
  ],
  [
    "managed by your organization",
    "由您的组织管理"
  ],
  [
    "Uptime",
    "运行时长"
  ],
  [
    "Add Comment",
    "添加评论"
  ],
  [
    "Connection lost. Showing the last loaded version while reconnecting…",
    "连接已断开。正在重新连接，当前显示上次加载的版本…"
  ],
  [
    "No runs yet",
    "尚未运行"
  ],
  [
    "Verify",
    "验证"
  ],
  [
    "Connection security information is not available for this page",
    "此网页的连接安全信息不可用"
  ],
  [
    "Toggle Terminal Panel",
    "切换终端面板"
  ],
  [
    "Daily environment time used",
    "每日环境时长已用完"
  ],
  [
    "Clear",
    "清除"
  ],
  [
    "Your plans",
    "您的方案"
  ],
  [
    "Requesting your permission in Terminal:",
    "请求您在终端中授权："
  ],
  [
    "Browser is working",
    "浏览器正在运行"
  ],
  [
    "Outside of folders file access policy",
    "文件夹外文件访问策略"
  ],
  [
    "Hooks run local commands automatically during agent lifecycle events with access to conversation context. Review commands before installing.",
    "Hook 会在智能体生命周期事件发生时自动运行本地命令，并可访问对话上下文。请在安装前检查命令。"
  ],
  [
    "Yes, allow in this conversation",
    "是，在此对话中允许"
  ],
  [
    "Add anyway",
    "仍要添加"
  ],
  [
    "Thursday",
    "星期四"
  ],
  [
    "Merge",
    "合并"
  ],
  [
    "Allow/deny agent write access to specific files or directories.",
    "允许/拒绝智能体写入特定文件或目录。"
  ],
  [
    "Browser tools are not available in this session.",
    "浏览器工具在此会话中不可用。"
  ],
  [
    "Show in the list again",
    "再次在列表中显示"
  ],
  [
    "An embedded page on this page wants to connect to a USB device",
    "此页面上的嵌入式页面请求连接到 USB 设备"
  ],
  [
    "Virtual File",
    "虚拟文件"
  ],
  [
    "No microphone was found on this machine. Connect or enable an input device and try again.",
    "本机未找到麦克风。请连接或启用输入设备，然后重试。"
  ],
  [
    "Loading trajectory...",
    "正在加载轨迹…"
  ],
  [
    "Are you sure you want to delete this conversation? Its cloud environment and any uncommitted files will no longer be accessible and may be permanently deleted. This action cannot be undone.",
    "确定要删除此对话吗？其云端环境和任何未提交的文件将无法再访问，且可能会被永久删除。此操作无法撤销。"
  ],
  [
    "Marketplace address",
    "插件市场地址"
  ],
  [
    "No global environment variables saved yet.",
    "尚未保存任何全局环境变量。"
  ],
  [
    "Google Doc · PRD",
    "Google 文档 · PRD"
  ],
  [
    "Write",
    "写入"
  ],
  [
    "Steps to reproduce the issue",
    "重现该问题的步骤"
  ],
  [
    "Hide breakdown",
    "隐藏明细"
  ],
  [
    "Failed to fetch diffs",
    "未能获取差异"
  ],
  [
    "Select All",
    "全选"
  ],
  [
    "Generations",
    "生成次数"
  ],
  [
    "Previous Page",
    "上一页"
  ],
  [
    "Add to Chat/Quote",
    "添加到对话/引用"
  ],
  [
    "Manual Order",
    "手动排序"
  ],
  [
    "Go Back",
    "后退"
  ],
  [
    "Screen Recording",
    "屏幕录制"
  ],
  [
    "Placeholder env var",
    "占位符环境变量"
  ],
  [
    "This plugin view runs inside a conversation. Start a new conversation, then open it again.",
    "此插件视图在对话中运行。请发起新对话，然后再重新打开。"
  ],
  [
    "+ Add pull request policy",
    "+ 添加 Pull Request 策略"
  ],
  [
    "Your organization's allowlist controls which MCP servers can be installed.",
    "您的组织允许列表控制可安装哪些 MCP 服务器。"
  ],
  [
    "Terminal command auto execution",
    "终端命令自动执行"
  ],
  [
    "Resume it to open a new terminal. Anything that was running in this one has stopped.",
    "恢复后即可打开新终端。此前在此终端中运行的所有内容均已停止。"
  ],
  [
    "Deliverable",
    "产物"
  ],
  [
    "Waiting for your input",
    "正在等待您的输入"
  ],
  [
    "For example: every morning, summarize new bugs assigned to me and anything that changed overnight.",
    "例如：每天早上汇总分配给我的新 bug 以及昨晚发生的所有更改。"
  ],
  [
    "Get started",
    "开始使用"
  ],
  [
    "Recording...",
    "正在录音…"
  ],
  [
    "Plugins are packaged collections of skills and MCPs to help the Agent work with Google developer products. You can always change your choices in Settings.",
    "插件是打包整合的 skill 和 MCP 集合，可帮助智能体配合使用 Google 开发者产品。您随时可以在“设置”中更改选择。"
  ],
  [
    "Conversation input",
    "对话输入"
  ],
  [
    "Clone from This Computer",
    "从此计算机克隆"
  ],
  [
    "Rewind",
    "回溯"
  ],
  [
    "Higher limits on AI Ultra",
    "AI Ultra 提供更高用量限额"
  ],
  [
    "Computer access required",
    "需要电脑访问权限"
  ],
  [
    "Manage workspace folders, agent settings, and permissions.",
    "管理工作区文件夹、智能体设置和权限。"
  ],
  [
    "Subagent",
    "子智能体"
  ],
  [
    "Redirected from",
    "重定向自"
  ],
  [
    "Final result screenshot",
    "最终结果屏幕截图"
  ],
  [
    "No connectors available in this project",
    "此项目中暂无可用的连接器"
  ],
  [
    "Artifact Comments",
    "产物评论"
  ],
  [
    "Reveal in Finder",
    "在“访达”中显示"
  ],
  [
    "Create a project on a machine you reach over SSH. It opens in that host's own window.",
    "在通过 SSH 连接的计算机上创建项目。该项目会在该主机的独立窗口中打开。"
  ],
  [
    "Not connected",
    "未连接"
  ],
  [
    "Could not read MCP config file",
    "无法读取 MCP 配置文件"
  ],
  [
    "Allow or block sites from saving files to your computer through the built-in browser.",
    "允许或禁止网站通过内置浏览器将文件保存到您的电脑。"
  ],
  [
    "MCP servers",
    "MCP 服务器"
  ],
  [
    "Open in Side Panel",
    "在侧边栏中打开"
  ],
  [
    "Collapse Plugins",
    "收起插件"
  ],
  [
    "Plugin operations are not supported in this environment.",
    "此环境中不支持插件操作。"
  ],
  [
    "All",
    "全部"
  ],
  [
    "Live browser",
    "实时浏览器"
  ],
  [
    "Disable Word Wrap",
    "停用自动换行"
  ],
  [
    "Browsing history",
    "浏览历史记录"
  ],
  [
    "Remote Computer Permissions",
    "远程电脑权限"
  ],
  [
    "Use computer",
    "使用电脑"
  ],
  [
    "Couldn't load branches",
    "无法加载分支"
  ],
  [
    "No longer available",
    "不再可用"
  ],
  [
    "Response Language",
    "回复语言"
  ],
  [
    "Deleted secrets cannot be recovered.",
    "密钥删除后无法恢复。"
  ],
  [
    "Recommended",
    "推荐"
  ],
  [
    "Getting started with Google Antigravity",
    "开始使用 Google Antigravity"
  ],
  [
    "Steps",
    "步骤"
  ],
  [
    "This chat's environment is paused. Close this preview and click a tile to resume.",
    "此对话的环境已暂停。请关闭此预览，然后点击图块以恢复。"
  ],
  [
    "Too many files to upload",
    "要上传的文件过多"
  ],
  [
    "Failed to read",
    "未能读取"
  ],
  [
    "Your MCP servers",
    "您的 MCP 服务器"
  ],
  [
    "Click to load video",
    "点击加载视频"
  ],
  [
    "New workspace",
    "新建工作区"
  ],
  [
    "Search MCP servers by name",
    "按名称搜索 MCP 服务器"
  ],
  [
    "Failed to resolve permissions. Please try again.",
    "未能解析权限。请重试。"
  ],
  [
    "Reload app",
    "重新加载应用"
  ],
  [
    "For Turn",
    "按轮次"
  ],
  [
    "Next Side Panel Tab",
    "下一个侧边栏标签页"
  ],
  [
    "Remove file",
    "移除文件"
  ],
  [
    "+ Add branch policy",
    "+ 添加分支策略"
  ],
  [
    "Choose which key sends a message in the chat composer.",
    "选择在对话输入框中用于发送消息的按键。"
  ],
  [
    "Plugin details",
    "插件详情"
  ],
  [
    "Mute video",
    "将视频静音"
  ],
  [
    "Grant the selected actions on the listed branch names — a comma-separated list like main, dev, prod (glob patterns like fix-* allowed), or * for all.",
    "为列出的分支名称授予所选操作权限：使用以逗号分隔的列表，例如 main, dev, prod（支持 fix-* 等 glob 模式），或使用 * 表示全部。"
  ],
  [
    "Please describe your auth or billing issue. More details will help our support team resolve your issue quicker. Some helpful information includes:",
    "请描述您的身份验证或结算问题。详细信息有助于我们的支持团队更快地解决您的问题。有用的信息包括："
  ],
  [
    "Unpair this device? It will be disconnected and will need to pair again to connect.",
    "要取消配对此设备吗？该设备将断开连接，之后需要重新配对才能连接。"
  ],
  [
    "Managed by the Memory plugin. Disable the plugin to turn off or switch to built-in Memory.",
    "由“记忆”插件管理。请停用该插件以关闭此功能或切换到内置记忆。"
  ],
  [
    "Your AI credits balance is too low to continue.",
    "您的 AI 点数余额不足，无法继续。"
  ],
  [
    "Models",
    "模型"
  ],
  [
    "Move Conversation Down",
    "向下移动对话"
  ],
  [
    "Workspace setting",
    "工作区设置"
  ],
  [
    "Read Browser Page in Browser",
    "已在浏览器中读取网页"
  ],
  [
    "Skipped command",
    "已跳过命令"
  ],
  [
    "File writes",
    "文件写入"
  ],
  [
    "Complete verification",
    "完成验证"
  ],
  [
    "Non-admin",
    "非管理员"
  ],
  [
    "Timeout:",
    "超时："
  ],
  [
    "Auto-assignment not configured",
    "未配置自动分配"
  ],
  [
    "Best of N mode is not available",
    "Best of N 模式不可用"
  ],
  [
    "Start Automation",
    "启动自动化任务"
  ],
  [
    "Amend staged changes into the current commit",
    "将已暂存的更改修正到当前提交中"
  ],
  [
    "Image exceeds the 20 MB maximum size",
    "图片大小超过 20 MB 上限"
  ],
  [
    "Full Logs",
    "完整日志"
  ],
  [
    "Remote Control Instances",
    "远程控制实例"
  ],
  [
    "Failed to start side question",
    "未能启动侧边提问"
  ],
  [
    "This page says",
    "此网页显示"
  ],
  [
    "Browser tools are disabled in this conversation.",
    "浏览器工具在此对话中已停用。"
  ],
  [
    "Download location",
    "下载位置"
  ],
  [
    "Title:",
    "标题："
  ],
  [
    "Removing the message from the queue…",
    "正在从队列中移除该消息…"
  ],
  [
    "Basic auth",
    "基本身份验证"
  ],
  [
    "Allow/deny agent browser actuation access to specific URLs.",
    "允许或拒绝代理对特定 URL 的浏览器操作访问。"
  ],
  [
    "Executed notebook cells",
    "已执行 Notebook 单元格"
  ],
  [
    "The browser was restarted. Pages that were open, text typed into them and sign-ins from before are gone.",
    "浏览器已重启。之前打开的网页、在其中输入的文本以及登录状态均已清除。"
  ],
  [
    "Copy Project Name",
    "复制项目名称"
  ],
  [
    "Only your Google One family plan manager can redeem banked resets.",
    "只有您的 Google One 家庭方案管理员才能兑换储备重置。"
  ],
  [
    "I have a Gemini Enterprise plan or a Google Cloud project",
    "我有 Gemini Enterprise 方案或 Google Cloud 项目"
  ],
  [
    "Page was short enough to be read as a single document.",
    "该网页较短，已作为单个文档读取。"
  ],
  [
    "Exit inspect element mode (Esc)",
    "退出检查元素模式 (Esc)"
  ],
  [
    "Starting computer view…",
    "正在启动电脑视图…"
  ],
  [
    "+ Add variable",
    "+ 添加变量"
  ],
  [
    "Edits the conversation title",
    "编辑对话标题"
  ],
  [
    "Font",
    "字体"
  ],
  [
    "Search files...",
    "搜索文件…"
  ],
  [
    "Interrupt Agent",
    "中断智能体"
  ],
  [
    "Reply to /help",
    "回复 /help"
  ],
  [
    "Remote Execution",
    "远程执行"
  ],
  [
    "Gemini quota restored to 100%! Your banked reset was applied.",
    "Gemini 配额已恢复至 100%！您的储备重置已应用。"
  ],
  [
    "Other conversation",
    "其他对话"
  ],
  [
    "Collapse All Folders",
    "收起所有文件夹"
  ],
  [
    "Open Desktop Hub window required",
    "需要打开桌面中心窗口"
  ],
  [
    "Settings → Permissions",
    "设置 → 权限"
  ],
  [
    "This app is excluded from computer view",
    "此应用已从电脑视图中排除"
  ],
  [
    "Wake now",
    "立即唤醒"
  ],
  [
    "Notification settings",
    "通知设置"
  ],
  [
    "Cancel recording",
    "取消录音"
  ],
  [
    "Duplicate workspace name",
    "工作区名称重复"
  ],
  [
    "Debug and fix",
    "调试并修复"
  ],
  [
    "Where it runs",
    "运行位置"
  ],
  [
    "Finalizing transcription...",
    "正在完成转录…"
  ],
  [
    "Preview unavailable",
    "无法预览"
  ],
  [
    "Monday",
    "星期一"
  ],
  [
    "Narrow",
    "窄"
  ],
  [
    "Hook commands could not be loaded for preview.",
    "无法加载 Hook 命令以供预览。"
  ],
  [
    "Unpin Workspace",
    "取消固定工作区"
  ],
  [
    "Edit task title",
    "编辑任务标题"
  ],
  [
    "Analyzing Task Log",
    "正在分析任务日志"
  ],
  [
    "Review Changes",
    "审查更改"
  ],
  [
    "Failed to start sign-in",
    "未能启动登录"
  ],
  [
    "What should the agent do on each run? For example: summarize new bugs assigned to me and anything that changed overnight.",
    "智能体每次运行时应该做什么？例如：汇总分配给我的新 bug 以及昨晚发生的所有更改。"
  ],
  [
    "This account is ineligible for higher rate limits through a Google AI plan at this time.",
    "此账号目前不符合通过 Google AI 方案获享更高速率限制的资格。"
  ],
  [
    "Rename Group",
    "重命名分组"
  ],
  [
    "Screen locked: agents can't use this Mac until you unlock it",
    "屏幕已锁定：在您解锁之前，智能体无法使用此 Mac"
  ],
  [
    "Voice mode in progress",
    "语音模式进行中"
  ],
  [
    "Default Light",
    "默认浅色"
  ],
  [
    "Local",
    "本地"
  ],
  [
    "Fold code block",
    "折叠代码块"
  ],
  [
    "Not responding",
    "无响应"
  ],
  [
    "Open Google Chrome on the SSH host.",
    "在 SSH 主机上打开 Google Chrome。"
  ],
  [
    "Task Logs",
    "任务日志"
  ],
  [
    "Search Workspaces…",
    "搜索工作区…"
  ],
  [
    "Expired · Action not taken",
    "已过期 · 未执行操作"
  ],
  [
    "Open in Antigravity IDE",
    "在 Antigravity IDE 中打开"
  ],
  [
    "Commit succeeded",
    "提交成功"
  ],
  [
    "Background Task Output",
    "后台任务输出"
  ],
  [
    "New secret value",
    "新密钥值"
  ],
  [
    "A label for this computer when you connect from another device. Changing it reconnects.",
    "您从其他设备连接时用于标识此计算机的标签。更改后会重新连接。"
  ],
  [
    "Add MCP server",
    "添加 MCP 服务器"
  ],
  [
    "Question waiting",
    "有问题待回复"
  ],
  [
    "Saving...",
    "正在保存…"
  ],
  [
    "Loading events...",
    "正在加载事件…"
  ],
  [
    "You are subscribed to the best plan.",
    "您已订阅最高级别的方案。"
  ],
  [
    "Day of the month",
    "每月第几天"
  ],
  [
    "Never",
    "从不"
  ],
  [
    "Show dismissed options",
    "显示已关闭的选项"
  ],
  [
    "Plans the work, makes design decisions, and reviews the result. Pick a top-tier model. You can also pick one per conversation from the Orchestrator row in the model menu.",
    "负责规划任务、制定设计决策并审核结果。请选择顶级模型。您也可以从模型菜单的“编排器”行中为每个对话单独选择模型。"
  ],
  [
    "How loud Antigravity's voice is.",
    "Antigravity 语音的音量大小。"
  ],
  [
    "Runs even when your computer is off. Schedules and events.",
    "即使您的计算机已关机也能运行。支持定时和事件触发。"
  ],
  [
    "Failed to load media.",
    "未能加载媒体"
  ],
  [
    "Failed to resolve conversation",
    "未能解决对话"
  ],
  [
    "File attachment",
    "文件附件"
  ],
  [
    "List Network Requests",
    "网络请求列表"
  ],
  [
    "No project selected or project management not available.",
    "未选择项目或项目管理不可用。"
  ],
  [
    "Disabled until you review and enable this plugin.",
    "在您检查并启用此插件前，该插件将保持停用状态。"
  ],
  [
    "This project uses Firebase. Do you want to download the Firebase skill?",
    "此项目使用 Firebase。要下载 Firebase skill 吗？"
  ],
  [
    "Couldn't unpair the device. Try again, or turn off Remote Control in Settings.",
    "无法取消配对此设备。请重试，或在“设置”中关闭远程控制。"
  ],
  [
    "Open Plugins",
    "打开插件"
  ],
  [
    "Split",
    "分屏"
  ],
  [
    "Virtual File Viewer",
    "虚拟文件查看器"
  ],
  [
    "Using system default microphone",
    "正在使用系统默认麦克风"
  ],
  [
    "File not found",
    "未找到文件"
  ],
  [
    "Customize",
    "自定义"
  ],
  [
    "Remote devices connected",
    "多台远程设备已连接"
  ],
  [
    "MCP App",
    "MCP 应用"
  ],
  [
    "Custom Language",
    "自定义语言"
  ],
  [
    "Checkpoint",
    "检查点"
  ],
  [
    "Toggle Maximize Side Panel",
    "切换最大化侧边面板"
  ],
  [
    "Approved",
    "已批准"
  ],
  [
    "No matching repositories",
    "未找到匹配的代码库"
  ],
  [
    "Only this conversation uses this preset.",
    "仅此对话使用此预设。"
  ],
  [
    "Refresh plan and quota",
    "刷新方案和配额"
  ],
  [
    "Fetched network requests",
    "已获取网络请求"
  ],
  [
    "In Progress",
    "进行中"
  ],
  [
    "External Browser",
    "外部浏览器"
  ],
  [
    "API key",
    "API 密钥"
  ],
  [
    "Back to home",
    "返回首页"
  ],
  [
    "Always on",
    "始终开启"
  ],
  [
    "Remote Control",
    "远程控制"
  ],
  [
    "Go to Home",
    "前往首页"
  ],
  [
    "Any error messages seen when trying to log in",
    "尝试登录时看到的任何错误消息"
  ],
  [
    "Copy Image",
    "复制图片"
  ],
  [
    "Keyboard Shortcuts",
    "键盘快捷键"
  ],
  [
    "Allow full browser script execution without prompting.",
    "允许完整执行浏览器脚本，无需提示。"
  ],
  [
    "Could not load the app view. Try again.",
    "无法加载应用视图。请重试。"
  ],
  [
    "Open Settings",
    "打开设置"
  ],
  [
    "Selecting Option in Browser",
    "正在浏览器中选择选项"
  ],
  [
    "Artifact not found",
    "未找到产物"
  ],
  [
    "Your Gemini usage does not need a reset right now (all covered limits are already at 100%).",
    "您的 Gemini 用量目前无需重置（所有适用限额均已达到 100%）。"
  ],
  [
    "Conversation Unarchived",
    "对话已取消归档"
  ],
  [
    "No microphone was found. Connect or enable an audio input device and try again.",
    "未找到麦克风。请连接或启用音频输入设备，然后重试。"
  ],
  [
    "Waiting for user input",
    "正在等待用户输入"
  ],
  [
    "Artifact updated by agent",
    "智能体已更新产物"
  ],
  [
    "Tools & setup categories",
    "工具与配置类别"
  ],
  [
    "Uploading to Google Drive…",
    "正在上传到 Google Drive…"
  ],
  [
    "Confirm sensitive action",
    "确认敏感操作"
  ],
  [
    "Sidecar error",
    "Sidecar 错误"
  ],
  [
    "Failed to set permissions for conversation",
    "未能设置对话权限"
  ],
  [
    "Send message",
    "发送消息"
  ],
  [
    "Original conversation was deleted",
    "原对话已删除"
  ],
  [
    "Updating will restart the server and apply the latest changes.",
    "更新将重启服务器并应用最新更改。"
  ],
  [
    "Goals",
    "目标"
  ],
  [
    "Model Credits",
    "模型点数"
  ],
  [
    "Conversation snoozed",
    "对话已延后"
  ],
  [
    "Zoom",
    "缩放"
  ],
  [
    "Usage past limits draws from prepaid AI credits.",
    "超出限额的用量将从预付 AI 点数中扣除。"
  ],
  [
    "If you add multiple accounts, MCP servers use the one marked Default.",
    "如果您添加了多个账号，MCP 服务器会使用标记为“默认”的账号。"
  ],
  [
    "Push succeeded",
    "推送成功"
  ],
  [
    "Open MCP Config",
    "打开 MCP 配置"
  ],
  [
    "View or edit comment",
    "查看或编辑评论"
  ],
  [
    "Shared team agent",
    "共享团队智能体"
  ],
  [
    "Confirm action",
    "确认操作"
  ],
  [
    "Review hooks before enabling",
    "启用前请检查 Hook"
  ],
  [
    "There are no customizations enabled.",
    "未启用任何自定义项。"
  ],
  [
    "Enter value (hidden after saving; multiline supported)",
    "输入值（保存后将隐藏；支持多行）"
  ],
  [
    "Executing notebook",
    "正在执行 Notebook："
  ],
  [
    "Sort Conversations",
    "排序对话"
  ],
  [
    "Links",
    "链接"
  ],
  [
    "Enable Remote Control",
    "启用远程控制"
  ],
  [
    "Resetting Gemini usage",
    "正在重置 Gemini 用量"
  ],
  [
    "Other",
    "其他"
  ],
  [
    "Hide Seasonal Touches",
    "隐藏季节性点缀"
  ],
  [
    "VCS state is not available",
    "版本控制状态不可用"
  ],
  [
    "Error while searching filesystem",
    "搜索文件系统时出错"
  ],
  [
    "Couldn't snooze conversation",
    "无法延后对话"
  ],
  [
    "Fetching network request",
    "正在获取网络请求"
  ],
  [
    "Connectors",
    "连接器"
  ],
  [
    "Manage project folders.",
    "管理项目文件夹。"
  ],
  [
    "Choose whether to be notified when the agent needs your attention or completes a task.",
    "选择是否在智能体需要您注意或完成任务时接收通知。"
  ],
  [
    "No project selected",
    "未选择项目"
  ],
  [
    "Failed to delete skill.",
    "未能删除 skill。"
  ],
  [
    "Tool Output",
    "工具输出"
  ],
  [
    "Operating system",
    "操作系统"
  ],
  [
    "Configure allowed terminal commands.",
    "配置允许的终端命令。"
  ],
  [
    "Permission Settings",
    "权限设置"
  ],
  [
    "Untrusted folders",
    "不受信任的文件夹"
  ],
  [
    "Could not start.",
    "无法启动。"
  ],
  [
    "Move to Workspace",
    "移动到工作区"
  ],
  [
    "Download image",
    "下载图片"
  ],
  [
    "Arguments",
    "参数"
  ],
  [
    "Repeat every",
    "重复：每"
  ],
  [
    "Allow, ask, or block websites the agent can visit in the browser or read directly (same list as Permissions). Browser subagent requires Google Chrome.",
    "允许、询问或禁止智能体在浏览器中访问或直接读取网站（与“权限”中的列表相同）。浏览器子智能体需要 Google Chrome。"
  ],
  [
    "Remote Debugging Required",
    "需要启用远程调试"
  ],
  [
    "Compacting",
    "正在压缩"
  ],
  [
    "Set up my environment",
    "设置我的环境"
  ],
  [
    "Close Tabs to the Left",
    "关闭左侧标签页"
  ],
  [
    "No matching results",
    "未找到匹配结果"
  ],
  [
    "A comma-separated list like repo-a, repo-b, or * for all.",
    "以逗号分隔的列表，例如 repo-a, repo-b，或使用 * 表示全部。"
  ],
  [
    "Started from the subagent conversation",
    "从子智能体对话发起"
  ],
  [
    "Branch",
    "分支"
  ],
  [
    "background work",
    "后台任务"
  ],
  [
    "Artifacts",
    "产物"
  ],
  [
    "Searching older messages…",
    "正在搜索较早的消息…"
  ],
  [
    "Checkpoint (Intent Only)",
    "检查点（仅意图）"
  ],
  [
    "View Stacked Diff",
    "查看堆叠差异"
  ],
  [
    "Add Resource",
    "添加资源"
  ],
  [
    "Expand All Folders",
    "展开所有文件夹"
  ],
  [
    "Install or enable the Google Drive plugin in Plugins to search files with @drive: or paste Drive links",
    "在“插件”中安装或启用 Google Drive 插件，以便使用 @drive: 搜索文件或粘贴 Drive 链接"
  ],
  [
    "Which workspace the New Conversation button and keyboard shortcut start you in.",
    "通过“新建对话”按钮和快捷键启动时所进入的工作区。"
  ],
  [
    "Next: Review Permissions",
    "下一步：检查权限"
  ],
  [
    "Failed to send side question",
    "未能发送侧边提问"
  ],
  [
    "Open and control tabs from your own Chrome with your sign-ins, security key, and Split View.",
    "打开并控制您自己的 Chrome 中的标签页，使用您的登录状态、安全密钥和分屏视图。"
  ],
  [
    "Plugins views",
    "插件视图"
  ],
  [
    "Find in Pane",
    "在面板中查找"
  ],
  [
    "Couldn't edit queued message",
    "无法编辑排队消息"
  ],
  [
    "Open plugin page",
    "打开插件页面"
  ],
  [
    "Mentions",
    "提及"
  ],
  [
    "Unable to load sandboxed HTML preview.",
    "无法加载沙箱 HTML 预览。"
  ],
  [
    "No active computer session",
    "暂无活跃的电脑会话"
  ],
  [
    "Image URL:",
    "图片 URL："
  ],
  [
    "Runs when a session starts",
    "在会话开始时运行"
  ],
  [
    "An embedded page on this page wants to connect to a HID device",
    "此页面上的嵌入式页面请求连接到 HID 设备"
  ],
  [
    "Create",
    "创建"
  ],
  [
    "See less in Plugins",
    "在“插件”中显示更少"
  ],
  [
    "Document created and ready to review.",
    "已创建文档，随时可供审查。"
  ],
  [
    "Help:",
    "帮助："
  ],
  [
    "Remote Project",
    "远程项目"
  ],
  [
    "Select a model to send message",
    "请选择模型以发送消息"
  ],
  [
    "Continue with Google",
    "使用 Google 账号继续"
  ],
  [
    "Setup",
    "设置"
  ],
  [
    "Delete Conversation",
    "要删除对话吗？"
  ],
  [
    "Browser screenshot",
    "浏览器屏幕截图"
  ],
  [
    "Right-click",
    "右键点击"
  ],
  [
    "Paste",
    "粘贴"
  ],
  [
    "Stage and commit all changes",
    "暂存并提交所有更改"
  ],
  [
    "Light Theme",
    "浅色主题"
  ],
  [
    "Select a model using the model selector in the input box",
    "请使用输入框中的模型选择器选择模型"
  ],
  [
    "Display language for the application interface",
    "应用界面的显示语言"
  ],
  [
    "Guided model selection",
    "引导式模型选择"
  ],
  [
    "Close Tabs to the Right",
    "关闭右侧标签页"
  ],
  [
    "Unknown Server",
    "未知服务器"
  ],
  [
    "Search for content to open",
    "搜索要打开的内容"
  ],
  [
    "Use Google Cloud project instead",
    "改用 Google Cloud 项目"
  ],
  [
    "Seasonal touches",
    "季节性点缀"
  ],
  [
    "image for artifact level comment",
    "产物级评论的图片"
  ],
  [
    "Repeat unit",
    "重复单位"
  ],
  [
    "Browser JavaScript execution policy",
    "浏览器 JavaScript 执行策略"
  ],
  [
    "These allowed domain rules are set by your organization's administrator and cannot be removed.",
    "这些允许的域名规则由您的组织管理员设置，无法移除。"
  ],
  [
    "Generated media",
    "生成的媒体"
  ],
  [
    "Open conversation",
    "打开对话"
  ],
  [
    "Save video",
    "保存视频"
  ],
  [
    "e.g., curl",
    "例如：curl"
  ],
  [
    "Use a Gemini Enterprise license purchased on your own Google Cloud project.",
    "使用在您自己的 Google Cloud 项目中购买的 Gemini Enterprise 许可证。"
  ],
  [
    "Allow reading this URL?",
    "允许读取此 URL？"
  ],
  [
    "Dictation language options",
    "听写语言选项"
  ],
  [
    "Sign In with SSO",
    "通过 SSO 登录"
  ],
  [
    "Mute tab",
    "将标签页静音"
  ],
  [
    "Input Box",
    "输入框"
  ],
  [
    "Disk is full. Search will no longer match in conversation bodies until you clear up space and restart.",
    "磁盘已满。在您清理出空间并重启前，搜索将不再匹配对话内容。"
  ],
  [
    "We couldn't load your available plans. Please try again.",
    "无法加载您的可用方案。请重试。"
  ],
  [
    "Side Question:",
    "支线提问："
  ],
  [
    "Signed in with Google",
    "已使用 Google 账号登录"
  ],
  [
    "Expand Plugins",
    "展开插件"
  ],
  [
    "Couldn't stop conversation",
    "无法停止对话"
  ],
  [
    "The server returned no conversation to fork into.",
    "服务器未返回可用于 Fork 的对话。"
  ],
  [
    "Thanks for helping make Gemini better! This is a critical part of evaluating and improving our models.",
    "感谢您帮助改进 Gemini！这对于评估和改进我们的模型至关重要。"
  ],
  [
    "Failed to decline invitation.",
    "未能拒绝邀请。"
  ],
  [
    "Runs in a cloud environment",
    "在云端环境中运行"
  ],
  [
    "Authorization code was rejected. Paste a fresh code and try again.",
    "授权码已被拒绝。请粘贴新的授权码并重试。"
  ],
  [
    "The selected workspace can't be found. Switch locations to send.",
    "找不到所选工作区。请切换位置后再发送。"
  ],
  [
    "Press key",
    "按下按键"
  ],
  [
    "Hide Whitespace Changes",
    "隐藏空白更改"
  ],
  [
    "Stopping…",
    "正在停止…"
  ],
  [
    "Decorations",
    "装饰项"
  ],
  [
    "Loading plans...",
    "正在加载方案…"
  ],
  [
    "Couldn't load older messages — retry",
    "无法加载较早的消息 · 重试"
  ],
  [
    "This Google Cloud project is not supported. Input a different project, or sign in with another account.",
    "不支持此 Google Cloud 项目。请输入其他项目，或使用其他账号登录。"
  ],
  [
    "Move pointer",
    "移动指针"
  ],
  [
    "Create plugin",
    "创建插件"
  ],
  [
    "Ready",
    "准备就绪"
  ],
  [
    "Provide Feedback",
    "提供反馈"
  ],
  [
    "Create a JJ worktree",
    "创建 JJ 工作树"
  ],
  [
    "Clear file filter",
    "清除文件筛选条件"
  ],
  [
    "Search Chrome sites",
    "搜索 Chrome 网站"
  ],
  [
    "End Voice mode",
    "结束语音模式"
  ],
  [
    "Confirm",
    "确认"
  ],
  [
    "Cancel questionnaire",
    "取消问卷"
  ],
  [
    "Add to Chat",
    "添加到聊天"
  ],
  [
    "Conversation Log",
    "对话日志"
  ],
  [
    "Image",
    "图片"
  ],
  [
    "Error",
    "错误"
  ],
  [
    "Copied Chrome remote debugging link",
    "已复制 Chrome 远程调试链接"
  ],
  [
    "Open Antigravity IDE",
    "打开 Antigravity IDE"
  ],
  [
    "Allow read access to this path?",
    "允许读取此路径？"
  ],
  [
    "Published site ready to view.",
    "发布的网站已准备就绪，可供查看。"
  ],
  [
    "Knowledge Work",
    "知识工作"
  ],
  [
    "Authorization code",
    "授权码"
  ],
  [
    "Manually Captured",
    "手动捕获"
  ],
  [
    "Env var",
    "环境变量"
  ],
  [
    "Background Tasks",
    "后台任务"
  ],
  [
    "Devices",
    "设备"
  ],
  [
    "Organizations",
    "组织"
  ],
  [
    "Move Up",
    "上移"
  ],
  [
    "Submit Prompt (Alternate to Enter)",
    "提交提示（替代 Enter 键）"
  ],
  [
    "MCP Servers",
    "MCP 服务器"
  ],
  [
    "Signed in",
    "已登录"
  ],
  [
    "See less",
    "收起"
  ],
  [
    "Mute audio",
    "将音频静音"
  ],
  [
    "Take a moment to review, then try again.",
    "请先查看，然后再试。"
  ],
  [
    "Simulate running on a different OS.",
    "模拟在其他操作系统上运行。"
  ],
  [
    "Output",
    "输出"
  ],
  [
    "21 days",
    "21 天"
  ],
  [
    "Confirmation required",
    "需要确认"
  ],
  [
    "You can upgrade to a Google AI Ultra plan to receive higher rate limits.",
    "您可以升级到 Google AI Ultra 方案，以获享更高的速率限制。"
  ],
  [
    "Run the app against a Linux environment. Connecting relaunches the app into the selected WSL distro.",
    "在 Linux 环境中运行应用。连接后，系统会在所选 WSL 发行版中重新启动应用。"
  ],
  [
    "Telemetry will be enabled for this conversation; click to disable.",
    "将为此对话启用遥测；点击即可停用。"
  ],
  [
    "Archive Cloud Conversation",
    "归档云端对话"
  ],
  [
    "Focus app",
    "切换到应用"
  ],
  [
    "Voice speed",
    "语速"
  ],
  [
    "This request is no longer available.",
    "此请求已失效。"
  ],
  [
    "Use Default",
    "使用默认"
  ],
  [
    "Rules and customization token budgets exceeded. Large rules are demoted to path pointers and large customizations are excluded from context.",
    "已超出规则和自定义项 token 预算。大型规则将降级为路径指针，大型自定义项将被从上下文中排除。"
  ],
  [
    "Open In",
    "打开方式"
  ],
  [
    "Project setting",
    "项目设置"
  ],
  [
    "Couldn't fetch the link's title.",
    "无法获取链接标题。"
  ],
  [
    "Ask the agent to view, update, or delete saved memories.",
    "让智能体查看、更新或删除已保存的记忆。"
  ],
  [
    "Display",
    "显示"
  ],
  [
    "Couldn't load older messages. Try again.",
    "无法加载较早的消息。请重试。"
  ],
  [
    "Microphone capture failed.",
    "麦克风捕获失败。"
  ],
  [
    "Directory Viewer",
    "目录查看器"
  ],
  [
    "Hide",
    "隐藏"
  ],
  [
    "Enter a prompt for the agent to run...",
    "请输入供智能体运行的提示词…"
  ],
  [
    "Subagent worker",
    "子智能体工作线程"
  ],
  [
    "Submitting...",
    "正在提交…"
  ],
  [
    "Fewer than 1,000 users",
    "少于 1,000 位用户"
  ],
  [
    "Show Plugins",
    "显示插件"
  ],
  [
    "Collapse panel",
    "收起面板"
  ],
  [
    "You can close this tab and return to your IDE.",
    "您可以关闭此标签页并返回您的 IDE。"
  ],
  [
    "Model quota reached",
    "已达到模型配额上限"
  ],
  [
    "Failed to stop conversation",
    "未能停止对话"
  ],
  [
    "Disabled. Open Details to finish setup or enable.",
    "已停用。请打开“详情”以完成设置或启用。"
  ],
  [
    "Clear Browsing Data?",
    "要清除浏览数据吗？"
  ],
  [
    "Conversation Name",
    "对话名称"
  ],
  [
    "No compatible devices found.",
    "未找到兼容的设备。"
  ],
  [
    "Error while searching",
    "搜索时出错"
  ],
  [
    "Search shortcuts...",
    "搜索快捷键…"
  ],
  [
    "Value is required.",
    "值不能为空。"
  ],
  [
    "Protocol",
    "协议"
  ],
  [
    "e.g. google or *",
    "例如 google 或 *"
  ],
  [
    "Select License",
    "选择许可"
  ],
  [
    "Microphone is in use or unavailable.",
    "麦克风正被占用或不可用。"
  ],
  [
    "No custom flag matches your search.",
    "没有符合您搜索条件的自定义标志。"
  ],
  [
    "Amend succeeded",
    "修正成功"
  ],
  [
    "Approve & run",
    "批准并运行"
  ],
  [
    "Failed to approve browser interaction",
    "未能批准浏览器交互"
  ],
  [
    "Playback available",
    "回放可用"
  ],
  [
    "Unsent draft",
    "未发送的草稿"
  ],
  [
    "Thinking…",
    "正在思考…"
  ],
  [
    "No branches found",
    "未找到分支"
  ],
  [
    "Remove from Recent",
    "从最近使用中移除"
  ],
  [
    "Unpin Project",
    "取消固定项目"
  ],
  [
    "Custom View",
    "自定义视图"
  ],
  [
    "Light preview",
    "浅色主题预览"
  ],
  [
    "Side Questions",
    "分支问题"
  ],
  [
    "Agent working",
    "智能体正在工作"
  ],
  [
    "Enter your server URL to continue to OAuth sign-in.",
    "请输入服务器 URL 以继续进行 OAuth 登录。"
  ],
  [
    "Voice dictation is busy right now. Try again in a few minutes.",
    "语音听写当前繁忙。请在几分钟后重试。"
  ],
  [
    "Sign in in your browser, then paste the authorization code shown on the callback page.",
    "请在浏览器中登录，然后粘贴回调页面上显示的授权码。"
  ],
  [
    "Failed to load plugins. Please try again.",
    "未能加载插件。请重试。"
  ],
  [
    "Save rule to always allow access to this resource?",
    "保存规则以始终允许访问此资源？"
  ],
  [
    "Sending is currently disabled",
    "发送功能目前已停用"
  ],
  [
    "Files to edit:",
    "要编辑的文件："
  ],
  [
    "Added plugins sync with Antigravity remote.",
    "已添加的插件会与 Antigravity 远程版同步。"
  ],
  [
    "Dismiss service announcement",
    "关闭服务公告"
  ],
  [
    "Fetch marketplace",
    "获取插件市场"
  ],
  [
    "Version",
    "版本"
  ],
  [
    "Image and media attachments are not supported with /btw in remote conversations",
    "在远程对话中使用 /btw 时不支持图片和媒体附件"
  ],
  [
    "Runs on this machine",
    "在本机上运行"
  ],
  [
    "Split Right",
    "向右拆分"
  ],
  [
    "Try Knowledge Work",
    "试用 Knowledge Work"
  ],
  [
    "Update Available",
    "有可用的更新"
  ],
  [
    "Open side-by-side view",
    "打开并排视图"
  ],
  [
    "Failed to load shared conversation",
    "未能加载共享对话"
  ],
  [
    "Paste .env entries",
    "粘贴 .env 条目"
  ],
  [
    "Override feature environment",
    "覆盖功能环境"
  ],
  [
    "Hide tools",
    "隐藏工具"
  ],
  [
    "Notebook viewer",
    "Notebook 查看器"
  ],
  [
    "Archived Only",
    "仅限已归档"
  ],
  [
    "No browser pages open",
    "没有打开的浏览器页面"
  ],
  [
    "Available in a moment",
    "即将可用"
  ],
  [
    "Starting…",
    "正在启动…"
  ],
  [
    "Workspaces (Archived)",
    "工作区（已归档）"
  ],
  [
    "Task not found",
    "未找到任务"
  ],
  [
    "MCP server error",
    "MCP 服务器错误"
  ],
  [
    "Artifact image",
    "产物图片"
  ],
  [
    "Rules, skills, plugins, and MCP servers",
    "规则、skill、插件和 MCP 服务器"
  ],
  [
    "MCP config file already exists. Try again.",
    "MCP 配置文件已存在。请重试。"
  ],
  [
    "Save rule to always allow reading this URL?",
    "保存规则以始终允许读取此 URL？"
  ],
  [
    "Add the app in System Settings and enable it. Already enabled? Remove and re-add the app.",
    "在“系统设置”中添加并启用该应用。已启用？请移除并重新添加该应用。"
  ],
  [
    "Customization token budget exceeded. Large customizations are excluded from context.",
    "已超出自定义项 token 预算。大型自定义项将被从上下文中排除。"
  ],
  [
    "username:password",
    "用户名:密码"
  ],
  [
    "No instructions.",
    "暂无说明。"
  ],
  [
    "An embedded page on this page says",
    "此网页上的嵌入式页面显示"
  ],
  [
    "Runs as",
    "运行身份"
  ],
  [
    "Background",
    "背景色"
  ],
  [
    "Agent Access",
    "智能体访问权限"
  ],
  [
    "Failed to save configuration",
    "未能保存配置"
  ],
  [
    "Click to enable tool",
    "点击即可启用工具"
  ],
  [
    "Set up Google Drive",
    "配置 Google Drive"
  ],
  [
    "Stop Subagent",
    "停止子代理"
  ],
  [
    "Scheduled run is waiting for your input.",
    "定时运行正在等待您的输入。"
  ],
  [
    "Control",
    "控件"
  ],
  [
    "Modified",
    "已修改"
  ],
  [
    "Project Agent",
    "项目智能体"
  ],
  [
    "Cookies by Site",
    "各网站的 Cookie"
  ],
  [
    "Delete all",
    "全部删除"
  ],
  [
    "Getting scripts...",
    "正在获取脚本…"
  ],
  [
    "Clear filter",
    "清除筛选条件"
  ],
  [
    "Thinking...",
    "正在思考…"
  ],
  [
    "Revert",
    "还原"
  ],
  [
    "Choose how much detail is shown during a conversation.",
    "选择在对话期间显示的详细程度。"
  ],
  [
    "Connect to SSH Host…",
    "连接到 SSH 主机…"
  ],
  [
    "Loading messages",
    "正在加载消息"
  ],
  [
    "Using browser · Thinking…",
    "正在使用浏览器 · 正在思考…"
  ],
  [
    "Name unavailable",
    "名称不可用"
  ],
  [
    "Use 1 banked reset?",
    "要使用 1 次储备重置吗？"
  ],
  [
    "Your connection to this site is not fully secure",
    "您与此网站之间建立的连接并非完全安全"
  ],
  [
    "Context window indicator",
    "上下文窗口指示器"
  ],
  [
    "Remote agents are busy",
    "远程智能体正忙"
  ],
  [
    "Scrolled down in Browser",
    "已在浏览器中向下滚动"
  ],
  [
    "Please describe the feature you'd like to see. The more detailed the requirements, the easier it will be for our team to incorporate your ideas. Some helpful information includes:",
    "请描述您希望看到的功能。需求越详细，我们的团队就越容易采纳您的想法。有用的信息包括："
  ],
  [
    "Tip: Complex tasks get better results with multiple responses.",
    "提示：对于复杂任务，多个回答可带来更好的效果。"
  ],
  [
    "Fires after tool calls finish.",
    "在工具调用结束后触发。"
  ],
  [
    "Live preview unavailable",
    "实时预览不可用"
  ],
  [
    "Found in This Workspace",
    "在此工作区中找到"
  ],
  [
    "Repo",
    "代码库"
  ],
  [
    "Full output written to",
    "完整输出已写入"
  ],
  [
    "Approved Sites",
    "已批准的网站"
  ],
  [
    "Set Project Name",
    "设置项目名称"
  ],
  [
    "Manage workspace resources.",
    "管理工作区资源。"
  ],
  [
    "Add Folder",
    "添加文件夹"
  ],
  [
    "Retrieving Browser Pages",
    "正在获取浏览器页面"
  ],
  [
    "This project isn't available here right now.",
    "此项目目前在此处不可用。"
  ],
  [
    "Open settings menu",
    "打开设置菜单"
  ],
  [
    "Failed to revert conversation",
    "未能还原对话"
  ],
  [
    "Pair a new device",
    "配对新设备"
  ],
  [
    "Cannot continue a subagent's side question as a new conversation",
    "无法将子智能体的支线提问作为新对话继续"
  ],
  [
    "References",
    "引用"
  ],
  [
    "Just now",
    "刚刚"
  ],
  [
    "No sites have cookies in this Chrome profile.",
    "此 Chrome 配置文件中没有任何网站的 Cookie。"
  ],
  [
    "Queued messages",
    "排队消息"
  ],
  [
    "Open Appearance",
    "打开外观"
  ],
  [
    "Remote device",
    "远程设备"
  ],
  [
    "Failed to validate the saved GitHub token.",
    "未能验证已保存的 GitHub 令牌。"
  ],
  [
    "Please verify your account to continue using Antigravity.",
    "请验证您的账号以继续使用 Antigravity。"
  ],
  [
    "Sidecar disabled",
    "Sidecar 已停用"
  ],
  [
    "Couldn't generate a new pairing code. Try again.",
    "无法生成新的配对码。请重试。"
  ],
  [
    "Close Logs Modal",
    "关闭日志弹窗"
  ],
  [
    "Configure your interface layout, chat input, application behavior, and workspace defaults.",
    "配置界面布局、对话输入、应用行为和工作区默认设置。"
  ],
  [
    "Plugins are disabled by your organization. Built-in plugins remain active.",
    "插件已被您的组织停用。内置插件仍处于启用状态。"
  ],
  [
    "Resume environment",
    "恢复环境"
  ],
  [
    "Start paid Pro for Argon & Neon",
    "开通付费 Pro 即可使用 Argon 和 Neon"
  ],
  [
    "Allow using this MCP tool?",
    "允许使用此 MCP 工具？"
  ],
  [
    "Enter tool name or server...",
    "输入工具或服务器名称…"
  ],
  [
    "Toggle Google Cloud projects",
    "切换 Google Cloud 项目"
  ],
  [
    "Select Next Conversation",
    "选择下一个对话"
  ],
  [
    "Fires when the execution loop terminates.",
    "在执行循环终止时触发。"
  ],
  [
    "Inline Widget",
    "内嵌组件"
  ],
  [
    "Sign-in didn't finish. Try again.",
    "登录未完成。请重试。"
  ],
  [
    "Video player",
    "视频播放器"
  ],
  [
    "Default Plugins",
    "默认插件"
  ],
  [
    "Plugins are unavailable until your organization's policy loads.",
    "在您的组织政策加载完成前，插件暂不可用。"
  ],
  [
    "Additional voice call feedback",
    "语音通话补充反馈"
  ],
  [
    "Sites with cookies",
    "存有 Cookie 的网站列表"
  ],
  [
    "Online",
    "在线"
  ],
  [
    "Dictation languages",
    "听写语言"
  ],
  [
    "Configuration parameters are required before this server can be started",
    "必须先填写配置参数，才能启动此服务器"
  ],
  [
    "Canceled removal of bookmark",
    "已取消移除书签："
  ],
  [
    "Previous completed app",
    "上一个已完成的应用"
  ],
  [
    "Cannot continue as a new conversation during Battle Mode — end the battle first",
    "对战模式期间无法作为新对话继续，请先结束对战"
  ],
  [
    "Automatically pin conversations when you send a message. Unpin as needed to keep your Pinned list focused.",
    "发送消息时自动固定对话。可按需取消固定，让“已固定”列表保持精简。"
  ],
  [
    "Cloud trigger",
    "云触发器"
  ],
  [
    "Using browser and computer",
    "正在使用浏览器和电脑"
  ],
  [
    "Committing...",
    "正在提交…"
  ],
  [
    "File",
    "文件"
  ],
  [
    "Configured servers",
    "已配置的服务器"
  ],
  [
    "Reply, or approve with changes…",
    "回复，或提出修改并批准…"
  ],
  [
    "Paused. Resume it to schedule the next run.",
    "已暂停。恢复即可安排下次运行。"
  ],
  [
    "Contact your Workspace admin to upgrade for the highest rate limits.",
    "请联系您的 Workspace 管理员进行升级，以获享最高速率限制。"
  ],
  [
    "File path breadcrumbs",
    "文件路径面包屑导航"
  ],
  [
    "Select Project",
    "选择项目"
  ],
  [
    "GitHub Personal Access Token",
    "GitHub 个人访问令牌"
  ],
  [
    "Starting terminal…",
    "正在启动终端…"
  ],
  [
    "Search branches",
    "搜索分支"
  ],
  [
    "Your sign-in session expired. Sign in again to use voice dictation.",
    "您的登录会话已过期。请重新登录以使用语音听写。"
  ],
  [
    "Approximate; may start a few minutes later",
    "大致时间；可能会晚几分钟启动"
  ],
  [
    "Type a voice variant name, such as rev27.",
    "请输入语音变体名称，例如 rev27。"
  ],
  [
    "Hand off a feature and come back to working code.",
    "将功能开发交给智能体，回来即可获得可运行的代码。"
  ],
  [
    "Loading bundle...",
    "正在加载组合包…"
  ],
  [
    "Dictation",
    "听写"
  ],
  [
    "Live chat in progress",
    "Live 对话进行中"
  ],
  [
    "Secondary action",
    "次要操作"
  ],
  [
    "Your previous custom project order was replaced.",
    "已替换您之前的项目自定义排序。"
  ],
  [
    "Select items to import",
    "选择要导入的内容"
  ],
  [
    "Click to load",
    "点击加载"
  ],
  [
    "Not available on your plan",
    "您的方案不支持"
  ],
  [
    "Run Now",
    "立即运行"
  ],
  [
    "Drag to move",
    "拖动即可移动"
  ],
  [
    "Good voice call",
    "语音通话很棒"
  ],
  [
    "Add env secret",
    "添加环境变量密钥"
  ],
  [
    "Auto-proceeded with",
    "已自动继续处理"
  ],
  [
    "not available for remote agents",
    "不适用于远程智能体"
  ],
  [
    "Got it done",
    "完成了任务"
  ],
  [
    "Couldn't resolve conversation",
    "无法解决对话"
  ],
  [
    "Reconnect this machine to view or manage its plugins, skills, and servers.",
    "请重新连接此机器，以查看或管理其插件、Skill 和服务器。"
  ],
  [
    "Hovering",
    "正在悬停"
  ],
  [
    "Upload to Google Drive",
    "上传到 Google Drive"
  ],
  [
    "Folder where files downloaded in the built-in browser are saved.",
    "保存内置浏览器下载文件的文件夹。"
  ],
  [
    "This client was started with no custom flags.",
    "此客户端启动时没有任何自定义标志。"
  ],
  [
    "Collapse Diffs",
    "收起差异"
  ],
  [
    "Invite a Friend",
    "邀请好友"
  ],
  [
    "This account is ineligible for higher rate limits in your region at this time.",
    "此账号目前在您所在的地区不符合获享更高速率限制的资格。"
  ],
  [
    "+ Add issue policy",
    "+ 添加 Issue 策略"
  ],
  [
    "Subagent stopped with an error before finishing.",
    "子智能体在完成前因错误而停止。"
  ],
  [
    "Untracked (Unstaged)",
    "未跟踪（未暂存）"
  ],
  [
    "Error:",
    "错误："
  ],
  [
    "Trusted",
    "受信任"
  ],
  [
    "Details",
    "详情"
  ],
  [
    "Connecting to terminal...",
    "正在连接到终端…"
  ],
  [
    "Gemini Enterprise Quota",
    "Gemini Enterprise 配额"
  ],
  [
    "Trust folders in this project?",
    "要信任此项目中的文件夹吗？"
  ],
  [
    "Conversation steps",
    "对话步骤"
  ],
  [
    "Conversation unavailable",
    "对话不可用"
  ],
  [
    "The conversation was compacted to fit within the context window.",
    "系统已压缩对话，以适应上下文窗口大小。"
  ],
  [
    "No command.",
    "暂无命令。"
  ],
  [
    "Toggle Word Wrap",
    "切换自动换行"
  ],
  [
    "Select category to search...",
    "选择要搜索的类别…"
  ],
  [
    "Replace with",
    "替换为"
  ],
  [
    "Match Case (Aa)",
    "区分大小写 (Aa)"
  ],
  [
    "Choose plugins environment",
    "选择插件环境"
  ],
  [
    "Orchestrator Model",
    "编排器模型"
  ],
  [
    "remote agents",
    "远程智能体"
  ],
  [
    "All caught up",
    "已全部处理完毕"
  ],
  [
    "Cancel active turn and send now",
    "取消当前轮次并立即发送"
  ],
  [
    "This conversation is not on disk. Delete it to remove it from your sidebar.",
    "此对话不在磁盘上。请将其删除，以便从边栏中移除。"
  ],
  [
    "Unknown error",
    "未知错误"
  ],
  [
    "Toggle Voice Recording",
    "切换录音"
  ],
  [
    "Installed separately",
    "已单独安装"
  ],
  [
    "Error while searching the web",
    "搜索网页时出错"
  ],
  [
    "Downloads, in progress",
    "下载内容，正在进行"
  ],
  [
    "Retrieved Console Logs from Browser",
    "已从浏览器检索控制台日志"
  ],
  [
    "Save rule to always allow running this command outside the sandbox?",
    "保存规则以始终允许在沙盒外运行此命令？"
  ],
  [
    "About embedding",
    "关于嵌入的说明"
  ],
  [
    "forced off",
    "强制关闭"
  ],
  [
    "Give Feedback",
    "提供反馈"
  ],
  [
    "Cleared built-in browser history",
    "已清除内置浏览器历史记录"
  ],
  [
    "No global network secrets saved yet.",
    "尚未保存任何全局网络密钥。"
  ],
  [
    "Enable Text Selection",
    "启用文本选择"
  ],
  [
    "Manage workspace resources, agent settings, and permissions.",
    "管理工作区资源、智能体设置和权限。"
  ],
  [
    "This site’s server IP address could not be found.",
    "找不到此网站的服务器 IP 地址。"
  ],
  [
    "Register this redirect URI on your OAuth client:",
    "请在您的 OAuth 客户端上注册此重定向 URI："
  ],
  [
    "Bundle contents updated",
    "组合包内容已更新"
  ],
  [
    "Allow/deny agent read access to specific URLs or domains.",
    "允许/拒绝智能体读取特定 URL 或域名。"
  ],
  [
    "Installed",
    "已安装"
  ],
  [
    "Yes, always allow",
    "是，始终允许"
  ],
  [
    "Commit staged changes",
    "提交已暂存的更改"
  ],
  [
    "Invalid argument",
    "参数无效"
  ],
  [
    "Thanks for your feedback!",
    "感谢您的反馈！"
  ],
  [
    "Accurate",
    "准确无误"
  ],
  [
    "Create a Fig shared workspace",
    "创建 Fig 共享工作区"
  ],
  [
    "Exit fullscreen (f)",
    "退出全屏 (f)"
  ],
  [
    "Message queued. Sends after background work finishes. Actions available: Send Now, Edit, Delete.",
    "消息已排队。将在后台任务完成后发送。可用操作：立即发送、编辑、删除。"
  ],
  [
    "This sidecar failed to start.",
    "此 Sidecar 未能启动。"
  ],
  [
    "Cannot revert to a message that was cleared to save space",
    "无法还原到为节省空间而清除的消息"
  ],
  [
    "Open browser screenshot",
    "打开浏览器屏幕截图"
  ],
  [
    "Why did you choose this response?",
    "您为什么选择此回答？"
  ],
  [
    "Open doc",
    "打开文档"
  ],
  [
    "No plugins match your search.",
    "没有符合您搜索条件的插件。"
  ],
  [
    "Remove or retry failed attachments before sending",
    "发送前请移除上传失败的附件或重试"
  ],
  [
    "No workspaces found. Switch locations to continue.",
    "未找到任何工作区。请切换位置以继续。"
  ],
  [
    "No projects",
    "暂无项目"
  ],
  [
    "Search for MCP servers to add to your configuration",
    "搜索要添加到配置中的 MCP 服务器"
  ],
  [
    "Instructions and tools",
    "指令和工具"
  ],
  [
    "Honors standard VS Code shortcuts without collisions (e.g. Ctrl+L Focus Input, Ctrl+Shift+L New Conversation, Ctrl+Shift+A Picker, Ctrl+Shift+, Settings).",
    "遵循标准 VS Code 快捷键且无冲突（例如 Ctrl+L 聚焦输入框、Ctrl+Shift+L 新建对话、Ctrl+Shift+A 选择器、Ctrl+Shift+, 设置）。"
  ],
  [
    "Voice engine",
    "语音引擎"
  ],
  [
    "Starting browser…",
    "正在启动浏览器…"
  ],
  [
    "Delete plugin",
    "删除插件"
  ],
  [
    "Project General",
    "项目常规"
  ],
  [
    "Client secret (optional)",
    "客户端密钥（可选）"
  ],
  [
    "Could not disable cloud device access",
    "无法停用云端设备访问权限"
  ],
  [
    "Stage change",
    "暂存更改"
  ],
  [
    "Grant administrator access for",
    "授予管理员访问权限"
  ],
  [
    "Queue",
    "排队"
  ],
  [
    "Error loading Browser recording",
    "加载浏览器录制内容时出错"
  ],
  [
    "Import",
    "导入"
  ],
  [
    "Scroll to view more files",
    "滚动即可查看更多文件"
  ],
  [
    "Needs Input",
    "需要输入"
  ],
  [
    "Moved Mouse in Browser",
    "已在浏览器中移动鼠标"
  ],
  [
    "The agent has encountered an internal error.",
    "智能体遇到内部错误。"
  ],
  [
    "Your organization's AI spending limit was reached. Ask your admin to raise it.",
    "已达到您组织的 AI 支出限额。请联系您的管理员提高限额。"
  ],
  [
    "Best of N is not supported on Remote Control conversations.",
    "远程控制对话不支持 Best of N。"
  ],
  [
    "No links",
    "暂无链接"
  ],
  [
    "cumulative total for the conversation up to this point",
    "截至目前的对话累计总计"
  ],
  [
    "GitHub Policies",
    "GitHub 策略"
  ],
  [
    "Leaving Soon",
    "即将停用"
  ],
  [
    "Stop recording",
    "停止录音"
  ],
  [
    "Creating project…",
    "正在创建项目…"
  ],
  [
    "Open audio",
    "打开音频"
  ],
  [
    "Folder is empty",
    "文件夹为空"
  ],
  [
    "Sign in directly on Google.",
    "请在 Google 上直接登录。"
  ],
  [
    "SSH Host",
    "SSH 主机"
  ],
  [
    "Single-use for one device; using either the code or QR link expires both. Requests without a valid code or link are automatically denied.",
    "仅限一台设备使用一次；使用配对码或二维码链接后，两者都会失效。系统会自动拒绝没有有效配对码或链接的请求。"
  ],
  [
    "Untitled",
    "无标题"
  ],
  [
    "Send the recorded audio clip alongside unedited dictated text for Gemini models.",
    "为 Gemini 模型同时发送录制的音频片段和未经编辑的听写文本。"
  ],
  [
    "Files Changed",
    "已更改的文件"
  ],
  [
    "Resume to load",
    "恢复并加载"
  ],
  [
    "Project options",
    "项目选项"
  ],
  [
    "Text viewer",
    "文本查看器"
  ],
  [
    "Pin Tab",
    "固定标签页"
  ],
  [
    "Couldn't search files",
    "无法搜索文件"
  ],
  [
    "Agents created by this automation run in a dedicated workspace with its own permissions. You can change the permissions in the workspace settings page.",
    "此自动化任务创建的智能体会在具有独立权限的专用工作区中运行。您可以在工作区设置页面中更改权限。"
  ],
  [
    "Connect GitHub: Run gh auth login in a terminal",
    "连接 GitHub：请在终端中运行 gh auth login"
  ],
  [
    "Disabled by organization policy",
    "已被组织政策停用"
  ],
  [
    "File Diff Comments",
    "文件差异评论"
  ],
  [
    "Save Image",
    "保存图片"
  ],
  [
    "Included in:",
    "包含于："
  ],
  [
    "Move Conversation",
    "移动对话"
  ],
  [
    "Archive conversation",
    "归档对话"
  ],
  [
    "Saved",
    "已保存"
  ],
  [
    "This field is required",
    "此字段为必填项"
  ],
  [
    "Malformed data:image URL",
    "data:image URL 格式错误"
  ],
  [
    "Scan the QR code or enter the one-time code on your other device to pair automatically.",
    "请在您的其他设备上扫描二维码或输入一次性配对码，即可自动配对。"
  ],
  [
    "Collapse All",
    "全部收起"
  ],
  [
    "Execute URLs",
    "执行 URL"
  ],
  [
    "Any resource",
    "任何资源"
  ],
  [
    "Scrolled",
    "已滚动"
  ],
  [
    "Running",
    "运行中"
  ],
  [
    "Unnamed Theme",
    "未命名主题"
  ],
  [
    "Error Loading Models",
    "加载模型时出错"
  ],
  [
    "Uses standalone Antigravity chords (e.g. Ctrl+I Focus Input, Ctrl+Shift+O New Conversation, Ctrl+K Picker in chat, Ctrl+, Settings, Ctrl+[/] History). Replaces Go to Symbol (Ctrl+Shift+O) and Trigger Suggest (Ctrl+I), and rebinds VS Code Settings to Ctrl+Alt+,.",
    "使用独立的 Antigravity 组合键（例如 Ctrl+I 聚焦输入框、Ctrl+Shift+O 新建对话、Ctrl+K 对话内选择器、Ctrl+, 设置、Ctrl+[/] 历史记录）。这会替换“转到符号”(Ctrl+Shift+O) 和“触发建议”(Ctrl+I)，并将 VS Code 设置重新绑定为 Ctrl+Alt+,。"
  ],
  [
    "Workflows are changing on October 19th—stay tuned for updates. You can use the agent to migrate your workflows.",
    "工作流将于 10 月 19 日发生变化，敬请关注后续更新。您可以使用智能体迁移工作流。"
  ],
  [
    "Text attachment",
    "文本附件"
  ],
  [
    "Last run",
    "上次运行"
  ],
  [
    "Stop all agents",
    "停止所有智能体"
  ],
  [
    "The selected project can't be found. Switch locations to send.",
    "找不到所选项目。请切换位置后再发送。"
  ],
  [
    "Configure model selection, orchestrator routing, and API keys.",
    "配置模型选择、编排器路由和 API 密钥。"
  ],
  [
    "+ Add workflow run policy",
    "+ 添加工作流运行策略"
  ],
  [
    "Allow Gemini to notify you when the agent needs your attention or completes a task.",
    "允许 Gemini 在智能体需要您注意或完成任务时通知您。"
  ],
  [
    "Switch Roles",
    "切换角色"
  ],
  [
    "Select Previous Conversation",
    "选择上一个对话"
  ],
  [
    "Failed to unarchive local project",
    "未能取消归档本地项目"
  ],
  [
    "Configure model selection and orchestrator routing.",
    "配置模型选择和编排器路由。"
  ],
  [
    "Failed to cancel task",
    "未能取消任务"
  ],
  [
    "Minimize side question",
    "最小化侧边提问"
  ],
  [
    "Remote branch",
    "远程分支"
  ],
  [
    "Loading resources...",
    "正在加载资源…"
  ],
  [
    "Draft documents, emails, and notes that sound like you.",
    "起草符合您个人风格的文档、邮件和笔记。"
  ],
  [
    "Allowed hosts",
    "允许的主机"
  ],
  [
    "Create Group",
    "创建分组"
  ],
  [
    "Turbo mode",
    "极速模式"
  ],
  [
    "A shell setup script run before every command the agent executes.",
    "智能体执行每条命令前运行的 shell 设置脚本。"
  ],
  [
    "Signed in on this computer",
    "已在此计算机上登录"
  ],
  [
    "Resuming environment…",
    "正在恢复环境…"
  ],
  [
    "Prompt to run when triggered...",
    "触发时运行的提示词…"
  ],
  [
    "Turn on Memory to manage saved memories.",
    "开启“记忆”即可管理已保存的记忆。"
  ],
  [
    "Downloading...",
    "正在下载…"
  ],
  [
    "Searching",
    "正在搜索"
  ],
  [
    "Couldn’t read that element. Try again.",
    "无法读取该元素。请重试。"
  ],
  [
    "Only use MCP servers from developers you trust. Google does not control which tools developers make available and cannot verify that they will work as intended or that they won't change.",
    "请仅使用您信任的开发者提供的 MCP 服务器。Google 无法控制开发者提供哪些工具，也无法验证这些工具是否能按预期运行或不会发生变化。"
  ],
  [
    "Folder",
    "文件夹"
  ],
  [
    "No browser steps recorded",
    "未记录浏览器步骤"
  ],
  [
    "This site cannot provide a secure connection.",
    "此网站无法提供安全连接。"
  ],
  [
    "Something went wrong.",
    "出了点问题。"
  ],
  [
    "Discard comment draft",
    "舍弃评论草稿"
  ],
  [
    "Copy Link Address",
    "复制链接地址"
  ],
  [
    "Creates a local automation that runs on this computer",
    "创建在此计算机上运行的本地自动化任务"
  ],
  [
    "Copy image",
    "复制图片"
  ],
  [
    "Select Billing Model",
    "选择结算模式"
  ],
  [
    "Options",
    "选项"
  ],
  [
    "Creating…",
    "正在创建…"
  ],
  [
    "Fallback Summary Used",
    "已使用备用摘要"
  ],
  [
    "Plugin",
    "插件"
  ],
  [
    "Reset zoom (0)",
    "重置缩放 (0)"
  ],
  [
    "Select your license",
    "选择许可证"
  ],
  [
    "This automation is currently stopped. Events and stdout streams will appear here once started.",
    "此自动化任务当前已停止。启动后，事件和 stdout 流将显示在此处。"
  ],
  [
    "Remove from list",
    "从列表中移除"
  ],
  [
    "Original conversation",
    "原始对话"
  ],
  [
    "Rate call",
    "评价通话"
  ],
  [
    "Fast replies",
    "回复迅速"
  ],
  [
    "Applies to messages sent after this turn",
    "适用于此轮次之后发送的消息"
  ],
  [
    "Resume it to load this recording.",
    "请恢复环境以加载此录制内容。"
  ],
  [
    "Copy Command",
    "复制命令"
  ],
  [
    "Clicked in Browser",
    "已在浏览器中点击"
  ],
  [
    "Failed to delete API key. Please try again.",
    "未能删除 API 密钥。请重试。"
  ],
  [
    "Permission Details",
    "权限详情"
  ],
  [
    "Dragging in Browser",
    "正在浏览器中拖动"
  ],
  [
    "Fig share",
    "Fig 共享"
  ],
  [
    "Placeholder env var is required.",
    "占位符环境变量不能为空。"
  ],
  [
    "Unarchive",
    "取消归档"
  ],
  [
    "Review contents",
    "检查内容"
  ],
  [
    "Waiting for approval",
    "正在等待批准"
  ],
  [
    "Timed out waiting for commit message generation",
    "等待生成提交消息时超时"
  ],
  [
    "Search for files in the project...",
    "搜索项目中的文件…"
  ],
  [
    "Unable to resolve audio source URL",
    "无法解析音频源 URL"
  ],
  [
    "No model specified for Battle Mode, falling back to use current selected model",
    "未为 Battle Mode 指定模型，将回退使用当前所选模型"
  ],
  [
    "People",
    "人员"
  ],
  [
    "Cloning locally…",
    "正在本地克隆…"
  ],
  [
    "Add Hook Card",
    "添加 Hook 卡片"
  ],
  [
    "Show a floating input bar at the bottom when the side panel is maximized.",
    "侧边栏最大化时，在底部显示悬浮输入栏。"
  ],
  [
    "Removing...",
    "正在移除…"
  ],
  [
    "Couldn't trust these folders. Try again.",
    "无法信任这些文件夹。请重试。"
  ],
  [
    "Logs each telemetry event to the browser's DevTools console as it fires, with the click or key that caused it. Stays on across reloads until you turn it off.",
    "每当遥测事件触发时，都会将其连同触发该事件的点击或按键操作一并记录到浏览器的 DevTools 控制台中。重新加载后仍会保持开启，直到您将其关闭。"
  ],
  [
    "Work with local agents from another device.",
    "从其他设备使用本地智能体。"
  ],
  [
    "Toggle Virtual Machine",
    "切换虚拟机"
  ],
  [
    "Import from Chrome",
    "从 Chrome 导入"
  ],
  [
    "Lost connection to the language server. Agent features may not work.",
    "与语言服务器的连接已断开。智能体功能可能无法正常工作。"
  ],
  [
    "Add a marketplace",
    "添加插件市场"
  ],
  [
    "Available directly inside your environment. Code running in the environment can read these values.",
    "可直接在您的环境中使用。在环境中运行的代码可以读取这些值。"
  ],
  [
    "New Terminal",
    "新建终端"
  ],
  [
    "Stop Editing",
    "停止编辑"
  ],
  [
    "Completed",
    "已完成"
  ],
  [
    "Open link",
    "打开链接"
  ],
  [
    "Active now",
    "当前正在使用"
  ],
  [
    "Default uses server-managed routing and Orchestrator quota. Custom pins specific models for orchestration and execution.",
    "“默认”模式使用服务器管理的路由和编排器配额。“自定义”模式会为编排和执行固定特定模型。"
  ],
  [
    "Prevent the computer from sleeping while the app is running.",
    "在应用运行期间防止计算机休眠。"
  ],
  [
    "Loading bundles...",
    "正在加载组合包…"
  ],
  [
    "Rewinds the conversation only. Files in this folder stay as they are now.",
    "仅回溯对话。此文件夹中的文件保持不变。"
  ],
  [
    "Setup script",
    "设置脚本"
  ],
  [
    "Orchestrator model selection",
    "编排器模型选择"
  ],
  [
    "Continue your work from another device with Remote Control. Scan the QR code or open the link below.",
    "通过远程控制从其他设备继续您的工作。请扫描二维码或打开下方链接。"
  ],
  [
    "Resume it to load this image.",
    "请恢复环境以加载此图片。"
  ],
  [
    "Hook will trigger if any tool is executed.",
    "执行任何工具时都会触发 Hook。"
  ],
  [
    "Issued by",
    "颁发者"
  ],
  [
    "Doc reviewed",
    "已审阅文档"
  ],
  [
    "Previous (←)",
    "上一个 (←)"
  ],
  [
    "Baseline model quota reached",
    "已达到基础模型配额上限"
  ],
  [
    "Device unpaired.",
    "设备已取消配对。"
  ],
  [
    "Task Log",
    "任务日志"
  ],
  [
    "Keyboard shortcuts",
    "键盘快捷键"
  ],
  [
    "Mentioned",
    "被提及"
  ],
  [
    "Visited URLs and autocomplete suggestions.",
    "访问过的 URL 和自动补全建议。"
  ],
  [
    "File Comments",
    "文件评论"
  ],
  [
    "Set up or change a remote automation in chat",
    "在对话中设置或更改远程自动化任务"
  ],
  [
    "Configure voice mode and speech dictation preferences.",
    "配置语音模式和语音听写偏好设置。"
  ],
  [
    "Failed to archive workspace",
    "未能归档工作区"
  ],
  [
    "Invalid GitHub token. Please check the token and try again.",
    "GitHub 令牌无效。请检查令牌后重试。"
  ],
  [
    "An agent is using the built-in browser. Clearing its data signs the agent out of sites and may interrupt its task.",
    "有智能体正在使用内置浏览器。清除浏览器数据会使该智能体退出各网站的登录状态，并可能中断其任务。"
  ],
  [
    "All Workspaces",
    "所有工作区"
  ],
  [
    "User type",
    "用户类型"
  ],
  [
    "Refresh quota and credits data",
    "刷新配额和 AI 点数数据"
  ],
  [
    "Could not access your microphone. Make sure no other app is using it and try again.",
    "无法访问麦克风。请确保没有其他应用正在使用麦克风，然后重试。"
  ],
  [
    "Pause this agent; it keeps its place and streams. Resume to continue.",
    "暂停此智能体；它将保持当前位置并继续流式传输。点击恢复以继续。"
  ],
  [
    "Choose the models Orchestrator uses. A larger, smarter orchestrator model with a faster, cheaper executor gives high quality for fewer tokens.",
    "选择编排器使用的模型。将规模更大、更智能的编排器模型与速度更快、成本更低的执行器搭配使用，可用更少的 Token 获得高质量结果。"
  ],
  [
    "Could not load plugin panels",
    "无法加载插件面板"
  ],
  [
    "Save audio",
    "保存音频"
  ],
  [
    "Your changes were not saved. Please try again.",
    "更改未保存。请重试。"
  ],
  [
    "Each rule lets the agent run the listed workflow files on the listed refs — each a comma-separated list like ci.yml, deploy.yml and main, dev (glob patterns like fix-* allowed), or * for all. Both fields must be set for a rule to grant anything.",
    "每条规则允许智能体在列出的引用上运行列出的工作流文件：两者均使用以逗号分隔的列表，例如 ci.yml, deploy.yml 和 main, dev（支持 fix-* 等 glob 模式），或使用 * 表示全部。两个字段均须设置，规则才会授予任何权限。"
  ],
  [
    "Reset Zoom",
    "重置缩放"
  ],
  [
    "Hide all",
    "隐藏全部"
  ],
  [
    "Collapse command",
    "收起命令"
  ],
  [
    "Use Add MCP to browse the store.",
    "请使用“添加 MCP”浏览商店。"
  ],
  [
    "No matching workspaces",
    "未找到匹配的工作区"
  ],
  [
    "Signing Out...",
    "正在退出账号…"
  ],
  [
    "Notebook cell output",
    "笔记本单元格输出"
  ],
  [
    "Saved in unavailable projects",
    "保存在不可用项目中"
  ],
  [
    "What is missing in your workflow",
    "您的工作流中缺少哪些内容"
  ],
  [
    "Authorize",
    "授权"
  ],
  [
    "Settings for conversations outside of workspaces.",
    "工作区外对话的设置。"
  ],
  [
    "Runs before every agent turn",
    "在每个智能体轮次前运行"
  ],
  [
    "Your This Computer setting",
    "您的“本机”设置"
  ],
  [
    "Issued to",
    "颁发给"
  ],
  [
    "JJ worktree",
    "JJ 工作树"
  ],
  [
    "Replace Skill",
    "替换 Skill"
  ],
  [
    "Runs on every user prompt",
    "在每次提交用户提示词时运行"
  ],
  [
    "Filter resources...",
    "筛选资源…"
  ],
  [
    "Empty directory",
    "空目录"
  ],
  [
    "Staged",
    "已暂存"
  ],
  [
    "Joining…",
    "正在加入…"
  ],
  [
    "This cannot be undone.",
    "此操作无法撤销。"
  ],
  [
    "Remote only",
    "仅限远程"
  ],
  [
    "Proceed",
    "继续"
  ],
  [
    "Site Access",
    "网站访问权限"
  ],
  [
    "Send feedback or report a problem.",
    "发送反馈或报告问题。"
  ],
  [
    "Day of the week",
    "星期几"
  ],
  [
    "Loading preview…",
    "正在加载预览…"
  ],
  [
    "You're viewing a local or shared file",
    "您正在查看一个本地文件或共享文件"
  ],
  [
    "Daily",
    "每日"
  ],
  [
    "Queue until after the current turn.",
    "在当前轮次结束后排队发送。"
  ],
  [
    "Manage project folders and settings.",
    "管理项目文件夹和设置。"
  ],
  [
    "Make default: this account",
    "设为默认：此账号"
  ],
  [
    "Review skill before installing",
    "安装前请检查 skill"
  ],
  [
    "Reject all",
    "全部拒绝"
  ],
  [
    "Wednesday",
    "星期三"
  ],
  [
    "Reading Browser Page in Browser",
    "正在浏览器中读取网页"
  ],
  [
    "Change conversation",
    "更改对话"
  ],
  [
    "Add bundle",
    "添加组合包"
  ],
  [
    "Browser Configuration Required",
    "需要配置浏览器"
  ],
  [
    "Untitled conversation",
    "无标题对话"
  ],
  [
    "No Plugins Available",
    "暂无可用插件"
  ],
  [
    "Code in the environment can read this value directly. Use Network Secrets for API keys instead.",
    "环境中的代码可直接读取此值。API 密钥请改用网络密钥。"
  ],
  [
    "Type your own answer",
    "输入您自己的回答"
  ],
  [
    "Failed to reset API key. Please try again.",
    "未能重置 API 密钥。请重试。"
  ],
  [
    "Foreground action",
    "前台操作"
  ],
  [
    "Use Global Settings",
    "使用全局设置"
  ],
  [
    "Color of unread count badges in the sidebar",
    "边栏中未读计数徽章的颜色"
  ],
  [
    "Disables all safety barriers for maximal iteration velocity.",
    "停用所有安全屏障，以实现最快的迭代速度。"
  ],
  [
    "Agent finished. Queued messages send after background work finishes.",
    "智能体已完成工作。排队的消息将在后台任务完成后发送。"
  ],
  [
    "Advanced",
    "高级"
  ],
  [
    "Play a sound when your action is needed or the agent finishes.",
    "在需要您处理或智能体完成任务时播放提示音。"
  ],
  [
    "Finder",
    "访达"
  ],
  [
    "Creating...",
    "正在创建…"
  ],
  [
    "Failed to execute notebook cells",
    "未能执行 Notebook 单元格"
  ],
  [
    "For any feedback that does not fit into the above categories.",
    "适用于不属于上述类别的任何反馈。"
  ],
  [
    "Project location",
    "项目位置"
  ],
  [
    "Failed to toggle plugin. Please try again.",
    "未能启用或停用插件。请重试。"
  ],
  [
    "Build With Google Plugins",
    "Build With Google 插件"
  ],
  [
    "Hide your name, email, and profile photo from the greeting, settings, and feedback screens.",
    "在欢迎、设置和反馈界面中隐藏您的姓名、邮箱和个人资料照片。"
  ],
  [
    "Resolve",
    "标记为已处理"
  ],
  [
    "Open project settings",
    "打开项目设置"
  ],
  [
    "Open System Preferences",
    "打开系统偏好设置"
  ],
  [
    "Repository access required",
    "需要代码库访问权限"
  ],
  [
    "Hide earlier steps",
    "隐藏更早的步骤"
  ],
  [
    "Save rule to always allow read access to this path?",
    "保存规则以始终允许读取此路径？"
  ],
  [
    "Delete organization policy",
    "删除组织策略"
  ],
  [
    "Directory not shown",
    "目录未显示"
  ],
  [
    "Not set",
    "未设置"
  ],
  [
    "Automation backlog",
    "自动化积压"
  ],
  [
    "Not secure",
    "不安全"
  ],
  [
    "Press Enter to send, Shift+Enter for a new line.",
    "按 Enter 键发送，按 Shift+Enter 换行。"
  ],
  [
    "Open Workspace Selector",
    "打开工作区选择器"
  ],
  [
    "Voice dictation lost connection. Check your network and try again.",
    "语音听写连接已断开。请检查网络连接，然后重试。"
  ],
  [
    "Gemini limits",
    "Gemini 限额"
  ],
  [
    "Custom…",
    "自定义…"
  ],
  [
    "Retry loading media",
    "重试加载媒体"
  ],
  [
    "No keyboard shortcuts found matching your filter.",
    "未找到符合筛选条件的键盘快捷键。"
  ],
  [
    "Pin Entire Project",
    "固定整个项目"
  ],
  [
    "Choose which marketplace to browse",
    "选择要浏览的插件市场"
  ],
  [
    "Reopen Locally",
    "在本地重新打开"
  ],
  [
    "Failed to edit",
    "未能编辑"
  ],
  [
    "Workspace URI to switch to",
    "要切换到的工作区 URI"
  ],
  [
    "Paused",
    "已暂停"
  ],
  [
    "Pre Tool Use",
    "工具使用前"
  ],
  [
    "Header prefix (optional)",
    "标头前缀（可选）"
  ],
  [
    "Validation failed. Please verify requirements and try again.",
    "验证失败。请核实要求并重试。"
  ],
  [
    "Global (all projects)",
    "全局（所有项目）"
  ],
  [
    "After image",
    "修改后的图片"
  ],
  [
    "Open Browser Settings",
    "打开浏览器设置"
  ],
  [
    "Move idle Inbox conversations to Resolved automatically after the selected time.",
    "在所选时间后，自动将闲置的“收件箱”对话移至“已解决”。"
  ],
  [
    "Gemini quota restored to 100%!",
    "Gemini 配额已恢复至 100%！"
  ],
  [
    "This plugin was force disabled.",
    "此插件已被强制停用。"
  ],
  [
    "Org recommended",
    "组织推荐"
  ],
  [
    "Stalled",
    "已卡住"
  ],
  [
    "Plan",
    "方案"
  ],
  [
    "Device Control and Data Access",
    "设备控制和数据访问"
  ],
  [
    "Create a Project",
    "创建项目"
  ],
  [
    "Previous Match (Shift+Enter)",
    "上一个匹配项 (Shift+Enter)"
  ],
  [
    "Desktop",
    "桌面"
  ],
  [
    "Add Workspace",
    "添加工作区"
  ],
  [
    "Google Cloud Project ID",
    "Google Cloud 项目 ID"
  ],
  [
    "Yes, allow this download",
    "是，允许此次下载"
  ],
  [
    "Your Gemini usage draws from your quota, with optional pay-as-you-go overages managed by your administrator. Contact your administrator for usage details.",
    "您的 Gemini 用量会从配额中扣除，此外还提供由管理员管理的可选随用随付超额用量。如需了解用量详情，请联系您的管理员。"
  ],
  [
    "Confirm Selection",
    "确认选择"
  ],
  [
    "New Workspace",
    "新建工作区"
  ],
  [
    "Copy sign-in link",
    "复制登录链接"
  ],
  [
    "MCP server",
    "MCP 服务器"
  ],
  [
    "Live chat",
    "Live 对话"
  ],
  [
    "Archive Conversation",
    "归档对话"
  ],
  [
    "To use browser tools, you need to enable remote debugging:",
    "如需使用浏览器工具，请启用远程调试："
  ],
  [
    "Expanded table",
    "已展开的表格"
  ],
  [
    "Permissions & domains",
    "权限与域名"
  ],
  [
    "Started from the subagent conversation. Show in subagent conversation",
    "从子智能体对话发起。在子智能体对话中查看"
  ],
  [
    "Delete Network Secret",
    "删除网络密钥"
  ],
  [
    "Review details",
    "查看详情"
  ],
  [
    "Loading media…",
    "正在加载媒体…"
  ],
  [
    "Carries out the plan: searches, edits, builds, and tests. Pick a faster, cheaper model.",
    "执行计划：搜索、编辑、构建和测试。请选择更快速、更经济的模型。"
  ],
  [
    "Error reading notebook",
    "读取 Notebook 时出错"
  ],
  [
    "View archived in the sidebar (Display options menu).",
    "在边栏中查看已归档对话（显示选项菜单）。"
  ],
  [
    "Let's review and manage my saved memories...",
    "我们来查看并管理我已保存的记忆…"
  ],
  [
    "Enter [user@]host[:port], or pick a host from your SSH config.",
    "输入 [user@]host[:port]，或从 SSH 配置中选择主机。"
  ],
  [
    "The conversation was compacted while generating this response.",
    "生成此回答时，系统已压缩对话。"
  ],
  [
    "Previous",
    "上一张"
  ],
  [
    "Useful for typical development with an emphasis on security. It prioritizes safety over speed by requiring manual approval for all terminal commands and files outside the project directory.",
    "适用于注重安全性的常规开发。此模式安全优先于速度，要求对所有终端命令以及项目目录之外的文件进行人工批准。"
  ],
  [
    "Markdown artifact width",
    "Markdown 产物宽度"
  ],
  [
    "Upload exceeds size limit",
    "上传内容超过大小上限"
  ],
  [
    "Log back in",
    "重新登录"
  ],
  [
    "Cannot revert messages with file diff comments",
    "无法还原包含文件差异评论的消息"
  ],
  [
    "Controls whether the agent can run custom JavaScript to automate complex browser actions.",
    "控制智能体是否可以运行自定义 JavaScript 以自动执行复杂的浏览器操作。"
  ],
  [
    "Exit split",
    "退出分屏"
  ],
  [
    "Couldn’t verify this app with the host. Allow stays disabled — retry or deny.",
    "无法通过宿主应用验证此应用。“允许”选项将保持停用状态，请重试或拒绝。"
  ],
  [
    "Searching...",
    "正在搜索…"
  ],
  [
    "Turn on a flag you don't have",
    "开启当前没有的标志"
  ],
  [
    "Sent Message",
    "已发送消息"
  ],
  [
    "Add files",
    "添加文件"
  ],
  [
    "Pull request actions",
    "Pull Request 操作"
  ],
  [
    "No shared path provided",
    "未提供共享路径"
  ],
  [
    "Stay restricted",
    "保持受限状态"
  ],
  [
    "View Split Diff",
    "查看拆分差异"
  ],
  [
    "Search sites",
    "搜索网站"
  ],
  [
    "Microphone problem",
    "麦克风问题"
  ],
  [
    "Text Selection",
    "文本选择"
  ],
  [
    "Archiving stops any running work and hides this conversation from your active list. You can restore it later to view history, though once its cloud environment is cleared after inactivity, uncommitted files are lost and the conversation may become read-only.",
    "归档会停止所有正在运行的工作，并将此对话从您的活跃列表中隐藏。您可以稍后恢复此对话以查看历史记录；不过，一旦其云端环境在闲置后被清除，未提交的文件将会丢失，且对话可能会变为只读状态。"
  ],
  [
    "No matching projects",
    "未找到匹配的项目"
  ],
  [
    "Managed by your organization.",
    "由您的组织管理"
  ],
  [
    "Workspace General",
    "工作区常规"
  ],
  [
    "Save rule to always allow running this command?",
    "保存规则以始终允许运行此命令？"
  ],
  [
    "Delete All Data",
    "删除所有数据"
  ],
  [
    "Fork warning",
    "Fork 警告"
  ],
  [
    "Stop this agent",
    "停止此智能体"
  ],
  [
    "Failed to save credential.",
    "未能保存凭据。"
  ],
  [
    "Voice",
    "语音"
  ],
  [
    "Show all",
    "显示全部"
  ],
  [
    "Unknown file edit",
    "未知文件编辑"
  ],
  [
    "Parent thread",
    "父级线程"
  ],
  [
    "Failed",
    "失败"
  ],
  [
    "Select another model",
    "选择其他模型"
  ],
  [
    "Before image",
    "修改前的图片"
  ],
  [
    "Limited usage, billed through Google One",
    "用量有限，通过 Google One 结算"
  ],
  [
    "Purchase Credits",
    "购买点数"
  ],
  [
    "Sign-in required",
    "需要登录"
  ],
  [
    "Good Response",
    "答得好"
  ],
  [
    "Print telemetry to the console",
    "将遥测数据输出到控制台"
  ],
  [
    "Accept an invitation to add the project to your sidebar.",
    "接受邀请，即可将项目添加到边栏。"
  ],
  [
    "Open Search",
    "打开搜索"
  ],
  [
    "Equalize Split Panes",
    "均分拆分面板"
  ],
  [
    "Scanning for other AI apps…",
    "正在扫描其他 AI 应用…"
  ],
  [
    "AI Credits Used to Generate Response",
    "已使用 AI 点数生成回答"
  ],
  [
    "Access",
    "访问"
  ],
  [
    "At least one allowed host is required.",
    "必须提供至少一个允许的主机。"
  ],
  [
    "Open Browser Setup",
    "打开浏览器设置"
  ],
  [
    "Record Audio",
    "开始录音"
  ],
  [
    "Checking…",
    "正在检查…"
  ],
  [
    "App permissions were reset. Every app asks again.",
    "应用权限已被重置。每个应用将重新进行询问。"
  ],
  [
    "Show token",
    "显示令牌"
  ],
  [
    "Loading Notebook View...",
    "正在加载 Notebook 视图…"
  ],
  [
    "Delete all recordings?",
    "确定要删除所有录音吗？"
  ],
  [
    "Validating setup script…",
    "正在验证设置脚本…"
  ],
  [
    "Not started",
    "未开始"
  ],
  [
    "Back to split view",
    "返回分屏视图"
  ],
  [
    "Your 5-hour usage limit has been reached.",
    "您已达到 5 小时用量限额。"
  ],
  [
    "New Conversation in Project",
    "在项目中新建对话"
  ],
  [
    "Double-click",
    "双击"
  ],
  [
    "Category",
    "类别"
  ],
  [
    "This may take a few minutes",
    "这可能需要几分钟"
  ],
  [
    "Always allow",
    "始终允许"
  ],
  [
    "Encountered an error while running the plugin.",
    "运行插件时出错。"
  ],
  [
    "Loading Remote Control QR code…",
    "正在加载远程控制二维码…"
  ],
  [
    "Add Handler",
    "添加处理程序"
  ],
  [
    "Query param is required.",
    "查询参数不能为空。"
  ],
  [
    "Could not reach GitHub to validate the token. Check your connection.",
    "无法连接到 GitHub 以验证令牌。请检查您的网络连接。"
  ],
  [
    "Credentials for one or more automations expire in less than a week.",
    "一个或多个自动化任务的凭据将在不到一周内过期。"
  ],
  [
    "I’ll enter it",
    "我来输入"
  ],
  [
    "Add account",
    "添加账号"
  ],
  [
    "Enable fine-grained GitHub permissions and define the org, repository, and resource-level access the agent is allowed to use.",
    "启用精细的 GitHub 权限，并定义允许智能体使用的组织、代码库和资源级访问权限。"
  ],
  [
    "e.g. Api-Token",
    "例如：Api-Token"
  ],
  [
    "Filter feed",
    "筛选动态"
  ],
  [
    "New Agent Script",
    "新建智能体脚本"
  ],
  [
    "Failed to reorder queued messages",
    "未能调整排队消息的顺序"
  ],
  [
    "MCP Tools",
    "MCP 工具"
  ],
  [
    "Open Folder (Interactive)",
    "打开文件夹（交互式）"
  ],
  [
    "No commit to amend",
    "没有可修正的提交"
  ],
  [
    "Save audio recordings",
    "保存录音"
  ],
  [
    "Natural voice",
    "语音自然"
  ],
  [
    "Computer view is unavailable",
    "电脑视图不可用"
  ],
  [
    "Loading…",
    "正在加载…"
  ],
  [
    "Resume it to load this media.",
    "请恢复环境以加载此媒体。"
  ],
  [
    "Connect an account so the agent can run automations while you're offline.",
    "请连接账号，以便智能体在您离线时运行自动化任务。"
  ],
  [
    "Expand All",
    "全部展开"
  ],
  [
    "Optimize the interface and terminal output for screen readers.",
    "针对屏幕阅读器优化界面和终端输出。"
  ],
  [
    "Full screen",
    "全屏"
  ],
  [
    "Unpair",
    "取消配对"
  ],
  [
    "Research anything",
    "研究任何内容"
  ],
  [
    "Environment paused. Click to resume it and load the video.",
    "环境已暂停。点击即可恢复并加载视频。"
  ],
  [
    "The files below were changed by the agent and will be reverted, but other files may also be affected if your workspace changed for other reasons (e.g. a sync) in the meantime.",
    "以下文件曾由智能体更改，系统将还原这些文件；但如果您的工作区在此期间因其他原因（例如同步）而发生更改，其他文件也可能会受到影响。"
  ],
  [
    "Proceed to this site (unsafe)",
    "继续前往此网站（不安全）"
  ],
  [
    "No models available",
    "暂无可用模型"
  ],
  [
    "Review bundle before adding",
    "添加前请先检查组合包"
  ],
  [
    "Block all browser JavaScript execution.",
    "阻止所有浏览器 JavaScript 执行。"
  ],
  [
    "Allowed Domains",
    "允许的域名"
  ],
  [
    "Browser steps",
    "浏览器步骤"
  ],
  [
    "Certificate is valid",
    "证书有效"
  ],
  [
    "Marketplace installs aren't available remotely. Open this chat on the paired computer to add this plugin.",
    "无法远程从插件市场安装。请在配对的计算机上打开此对话以添加此插件。"
  ],
  [
    "Available on your next message",
    "将在您的下一条消息中可用"
  ],
  [
    "File access rules",
    "文件访问规则"
  ],
  [
    "Unknown Worktree",
    "未知工作树"
  ],
  [
    "Requires manual review for all terminal commands and file accesses outside of the working folders.",
    "所有终端命令以及工作文件夹之外的文件访问均需要人工审查。"
  ],
  [
    "Permission decision",
    "权限决定"
  ],
  [
    "Required",
    "必需"
  ],
  [
    "Allow creating issues and grant access to specific issues.",
    "允许创建 Issue 并授予对特定 Issue 的访问权限。"
  ],
  [
    "Simulate a different user cohort (Google, External, Enterprise).",
    "模拟不同的用户群组（Google、外部、企业）。"
  ],
  [
    "Show how full the context window is next to the send button. Click it for a breakdown.",
    "在发送按钮旁显示上下文窗口的占用情况。点击即可查看明细。"
  ],
  [
    "Split Conversation Horizontally",
    "水平拆分对话"
  ],
  [
    "No plan found",
    "未找到任何方案"
  ],
  [
    "Add secret",
    "添加密钥"
  ],
  [
    "Open Project Picker",
    "打开项目选择器"
  ],
  [
    "Remember your preferences across local chats. Uses your quota.",
    "跨本地对话记住您的偏好设置。会消耗您的配额。"
  ],
  [
    "Clear search",
    "清除搜索"
  ],
  [
    "Verifying action…",
    "正在验证操作…"
  ],
  [
    "This site can’t be reached",
    "无法访问此网站"
  ],
  [
    "Feedback Type",
    "反馈类型"
  ],
  [
    "Network Secret",
    "网络密钥"
  ],
  [
    "Sound",
    "声音"
  ],
  [
    "An error occurred while submitting your feedback. Please try again.",
    "提交反馈时出错。请重试。"
  ],
  [
    "e.g. Service API Key",
    "例如：服务 API 密钥"
  ],
  [
    "Sign in to an app once and your agent can use it on any device. Newly connected apps are available on your next message. Open an app to see the account it uses or to disconnect it.",
    "只需登录一次应用，您的智能体即可在任意设备上使用该应用。新连接的应用将在您的下一条消息中可用。打开应用即可查看其使用的账号或断开连接。"
  ],
  [
    "Always Proceed",
    "总是直接继续"
  ],
  [
    "Turbo",
    "极速"
  ],
  [
    "e.g. work",
    "例如：工作"
  ],
  [
    "Rename Conversation",
    "重命名对话"
  ],
  [
    "Open File",
    "打开文件"
  ],
  [
    "Staged index changes and working tree changes",
    "已暂存的索引更改和工作树更改"
  ],
  [
    "Suggested sending input to command",
    "已建议向命令发送输入"
  ],
  [
    "Resources",
    "资源"
  ],
  [
    "Scrolling up",
    "正在向上滚动"
  ],
  [
    "Create New Project",
    "创建新项目"
  ],
  [
    "Application",
    "应用"
  ],
  [
    "Developer-only tools. These settings do not affect other users.",
    "仅限开发者使用的工具。这些设置不会影响其他用户。"
  ],
  [
    "Failed to export artifact",
    "未能导出产物"
  ],
  [
    "No resources added yet.",
    "尚未添加任何资源。"
  ],
  [
    "This project was created for an automation.",
    "此项目是为自动化任务创建的。"
  ],
  [
    "Search shortcuts",
    "搜索快捷键"
  ],
  [
    "Inspect",
    "检查"
  ],
  [
    "Loading runs…",
    "正在加载运行记录…"
  ],
  [
    "Agent terminated due to error",
    "智能体因出错而终止"
  ],
  [
    "Hide advanced",
    "隐藏高级设置"
  ],
  [
    "Denied Sites",
    "拒绝访问的网站"
  ],
  [
    "Decline",
    "拒绝"
  ],
  [
    "Claude and GPT models",
    "Claude 和 GPT 模型"
  ],
  [
    "New Workspace...",
    "新建工作区..."
  ],
  [
    "Web browsers can't be controlled by Computer Use. Browser Use isn't available to handle web pages right now.",
    "计算机使用无法控制网页浏览器。浏览器使用目前无法处理网页。"
  ],
  [
    "Open IDE",
    "打开 IDE"
  ],
  [
    "Unpin conversation",
    "取消固定对话"
  ],
  [
    "Open to review and confirm before the agent continues.",
    "请打开查看并确认，以便智能体继续。"
  ],
  [
    "Could not apply the selected permissions: organization permission policy is unavailable",
    "无法应用所选权限：组织权限政策不可用"
  ],
  [
    "If your server requires an OAuth redirect URI, register:",
    "如果您的服务器需要 OAuth 重定向 URI，请注册："
  ],
  [
    "Capture screen",
    "截取屏幕"
  ],
  [
    "Failed to inspect license for this project",
    "未能检查此项目的许可"
  ],
  [
    "Previous Side Panel Tab",
    "上一个侧边栏标签页"
  ],
  [
    "Connections",
    "连接"
  ],
  [
    "Microphone access for this SSH host was denied. Quit and reopen the app to be asked again.",
    "此 SSH 主机的麦克风访问权限已被拒绝。请退出并重新打开应用，以便系统再次向您询问。"
  ],
  [
    "Still connecting…",
    "仍在连接…"
  ],
  [
    "e.g., example.com",
    "例如 example.com"
  ],
  [
    "Applied",
    "已应用"
  ],
  [
    "Opened URL in Browser",
    "已在浏览器中打开 URL"
  ],
  [
    "Reject",
    "拒绝"
  ],
  [
    "Match whole word",
    "全字匹配"
  ],
  [
    "Paired devices",
    "已配对设备"
  ],
  [
    "Could not load plugin panels.",
    "无法加载插件面板列表。"
  ],
  [
    "Thought Process",
    "思考过程"
  ],
  [
    "Close references",
    "关闭引用"
  ],
  [
    "No local Chrome profile available. Managed and work profiles are excluded.",
    "暂无可用的本地 Chrome 配置文件。已排除受管理的配置文件和工作资料。"
  ],
  [
    "Weekly",
    "每周"
  ],
  [
    "Microphone",
    "麦克风"
  ],
  [
    "Code snippet",
    "代码段"
  ],
  [
    "Could not determine MCP config file path. Please check your home directory settings.",
    "无法确定 MCP 配置文件路径。请检查您的主目录设置。"
  ],
  [
    "No cookies found for the selected sites in Chrome.",
    "在 Chrome 中未找到所选网站的 Cookie。"
  ],
  [
    "Misheard me",
    "听错了我的话"
  ],
  [
    "Side Pane UI Available",
    "侧边栏界面可用"
  ],
  [
    "Refresh all credentials",
    "刷新所有凭据"
  ],
  [
    "Configure the websites the agent can visit or read.",
    "配置智能体可以访问或读取的网站。"
  ],
  [
    "Best-of-N Ended",
    "Best-of-N 已结束"
  ],
  [
    "No Project",
    "无项目"
  ],
  [
    "Agent Settings",
    "智能体设置"
  ],
  [
    "Cannot revert messages from before this conversation was forked",
    "无法还原此对话 Fork 之前的消息"
  ],
  [
    "Select Google Drive files or folders",
    "选择 Google Drive 文件或文件夹"
  ],
  [
    "App update required",
    "需要更新应用"
  ],
  [
    "Missing a repository? Configure on GitHub",
    "缺少代码库？在 GitHub 上配置"
  ],
  [
    "Set up in chat",
    "在对话中设置"
  ],
  [
    "Credentials stay on this machine and are only sent to the domains listed.",
    "凭据保留在本机，且仅发送至所列域名。"
  ],
  [
    "New conversation each run",
    "每次运行新建对话"
  ],
  [
    "Back to Plugins",
    "返回插件"
  ],
  [
    "Runs after every agent turn",
    "在每个智能体轮次后运行"
  ],
  [
    "Copy OAuth redirect URI",
    "复制 OAuth 重定向 URI"
  ],
  [
    "Canceled bookmark of",
    "已取消添加书签："
  ],
  [
    "Clicking in Browser",
    "正在浏览器中点击"
  ],
  [
    "Reloading page",
    "正在重新加载网页"
  ],
  [
    "View Branches",
    "查看分支"
  ],
  [
    "Started during the main conversation",
    "在主对话期间发起"
  ],
  [
    "Scroll turns up",
    "向上滚动轮次"
  ],
  [
    "Sunday",
    "星期日"
  ],
  [
    "Max",
    "最大"
  ],
  [
    "Type to search settings",
    "输入内容以搜索设置"
  ],
  [
    "Import AI Studio Project",
    "导入 AI Studio 项目"
  ],
  [
    "Purchase",
    "购买"
  ],
  [
    "Loading skills…",
    "正在加载 skill…"
  ],
  [
    "Inspect window",
    "检查窗口"
  ],
  [
    "No plugin loads from this folder.",
    "此文件夹未加载任何插件。"
  ],
  [
    "Unmute Antigravity",
    "取消 Antigravity 静音"
  ],
  [
    "No workspaces",
    "暂无工作区"
  ],
  [
    "Never exposed inside your environment. Injected by the proxy only on requests to allowed hosts.",
    "绝不会在您的环境中暴露。仅在向允许的主机发送请求时由代理注入。"
  ],
  [
    "Show full command",
    "显示完整命令"
  ],
  [
    "Don't show this for 2 days",
    "2 天内不再显示"
  ],
  [
    "Pairing code expired",
    "配对码已过期"
  ],
  [
    "Search languages to add (e.g. English, Spanish, 中文, yue)...",
    "搜索要添加的语言（例如英语、西班牙语、中文、yue）…"
  ],
  [
    "Remove from Group",
    "从分组中移除"
  ],
  [
    "Failed to delete credential.",
    "未能删除凭据。"
  ],
  [
    "Editing",
    "正在编辑"
  ],
  [
    "Always",
    "始终"
  ],
  [
    "Microphone is already in use by another recording session.",
    "麦克风已被另一个录音会话占用。"
  ],
  [
    "Bottom Panel",
    "底部面板"
  ],
  [
    "Switch to RTL text direction",
    "切换为 RTL 文本方向"
  ],
  [
    "Sidecar feature is not available.",
    "Sidecar 功能不可用。"
  ],
  [
    "Use full Git clones for Best of N",
    "为 Best of N 使用完整 Git 克隆"
  ],
  [
    "Folders these agents can access.",
    "这些智能体可访问的文件夹。"
  ],
  [
    "This plugin requires authentication before the agent can use its tools.",
    "此插件需要先完成身份验证，智能体才能使用其工具。"
  ],
  [
    "Good response",
    "答得好"
  ],
  [
    "Show Remote Control QR code",
    "显示远程控制二维码"
  ],
  [
    "Error fetching MCP prompt",
    "获取 MCP 提示词时出错"
  ],
  [
    "MCP Authentication Error:",
    "MCP 身份验证错误："
  ],
  [
    "Terminal sandbox is not supported in this environment",
    "当前环境不支持终端沙箱"
  ],
  [
    "Enter the required configuration values to install this MCP server.",
    "请输入安装此 MCP 服务器所需的配置值。"
  ],
  [
    "Same conversation each run",
    "每次运行使用同一对话"
  ],
  [
    "Using your Gemini API key",
    "正在使用您的 Gemini API 密钥"
  ],
  [
    "Mark Unread",
    "标记为未读"
  ],
  [
    "Remote Agents",
    "远程智能体"
  ],
  [
    "New conversation button",
    "“新建对话”按钮"
  ],
  [
    "Manage workspace agent settings and permissions.",
    "管理工作区智能体设置和权限。"
  ],
  [
    "Resume it to load this artifact.",
    "请恢复环境以加载此产物。"
  ],
  [
    "Configure the default width of markdown artifacts.",
    "配置 Markdown 产物的默认宽度。"
  ],
  [
    "Click",
    "点击"
  ],
  [
    "Use Existing",
    "使用现有项目"
  ],
  [
    "Failed to save changes.",
    "未能保存更改。"
  ],
  [
    "Yes, save rule in this conversation",
    "是，在此对话中保存规则"
  ],
  [
    "Your connection expired. Enter your server URL to reconnect.",
    "您的连接已过期。请输入服务器 URL 以重新连接。"
  ],
  [
    "Idle",
    "空闲"
  ],
  [
    "Your quota for this model has been reached.",
    "您使用此模型的配额已用完。"
  ],
  [
    "Pay-as-you-go enabled.",
    "已启用随用随付。"
  ],
  [
    "Cloud automation credentials expired — re-authorize to resume scheduled runs.",
    "云自动化凭据已过期，请重新授权以恢复定时运行。"
  ],
  [
    "Good to see you. What's next?",
    "很高兴见到您。接下来做什么？"
  ],
  [
    "Started during the subagent conversation",
    "在子智能体对话期间发起"
  ],
  [
    "Open Conversation Picker",
    "打开对话选择器"
  ],
  [
    "Couldn't mark as unread conversation",
    "无法将对话标记为未读"
  ],
  [
    "Open in side pane",
    "在侧边栏中打开"
  ],
  [
    "All marketplaces",
    "所有插件市场"
  ],
  [
    "Show Details",
    "显示详细信息"
  ],
  [
    "Manage workspace resources and settings.",
    "管理工作区资源和设置。"
  ],
  [
    "Show more",
    "显示更多"
  ],
  [
    "File Viewer",
    "文件查看器"
  ],
  [
    "Review permissions",
    "检查权限"
  ],
  [
    "Search results",
    "搜索结果"
  ],
  [
    "Admin escalation",
    "管理员提权"
  ],
  [
    "Google Doc",
    "Google 文档"
  ],
  [
    "Back to Permissions",
    "返回权限"
  ],
  [
    "Commands and files these agents can use.",
    "这些智能体可使用的命令和文件。"
  ],
  [
    "Google Slides",
    "Google 幻灯片"
  ],
  [
    "Cancel Generation",
    "取消生成"
  ],
  [
    "Previous match",
    "上一个匹配项"
  ],
  [
    "Couldn't rename conversation",
    "无法重命名对话"
  ],
  [
    "What functionality you expect your account tier to have available that is missing",
    "您的账号层级应提供但目前缺少的功能"
  ],
  [
    "Loading subagent...",
    "正在加载子智能体…"
  ],
  [
    "Proceed with implementation plan",
    "继续执行实施计划"
  ],
  [
    "Enter value",
    "输入值"
  ],
  [
    "Scroll left",
    "向左滚动"
  ],
  [
    "Custom models are only supported on Linux machines.",
    "自定义模型仅支持 Linux 机器。"
  ],
  [
    "Unfold code block",
    "展开代码块"
  ],
  [
    "No archived conversations",
    "暂无已归档对话"
  ],
  [
    "Click items to multi-select · Drag or ‹/› pills to reorder",
    "点击选项即可多选 · 拖动标签或使用 ‹/› 调整顺序"
  ],
  [
    "Checking command status",
    "正在检查命令状态"
  ],
  [
    "Connect an account so the agent can use this app.",
    "请连接账号，以便智能体使用此应用。"
  ],
  [
    "e.g., npm test",
    "例如：npm test"
  ],
  [
    "Share",
    "共享"
  ],
  [
    "Refreshing credentials...",
    "正在刷新凭据…"
  ],
  [
    "API key reset.",
    "API 密钥已重置。"
  ],
  [
    "GitHub Repositories",
    "GitHub 代码库"
  ],
  [
    "Couldn’t send. Try again.",
    "未能发送。请重试。"
  ],
  [
    "Next completed app",
    "下一个已完成的应用"
  ],
  [
    "Ready for your review and sign-off.",
    "已准备好供您审查并签收。"
  ],
  [
    "Subagent is blocked and needs your decision.",
    "子智能体已被阻止，需要您做出决定。"
  ],
  [
    "Yesterday",
    "昨天"
  ],
  [
    "Approve",
    "批准"
  ],
  [
    "Side question answered.",
    "支线提问已回答。"
  ],
  [
    "Worktree Name",
    "工作树名称"
  ],
  [
    "Unavailable",
    "不可用"
  ],
  [
    "Exit side-by-side mode and restore layout",
    "退出并排模式并恢复布局"
  ],
  [
    "Change…",
    "更改..."
  ],
  [
    "Yes",
    "是"
  ],
  [
    "Updating…",
    "正在更新…"
  ],
  [
    "Delete key",
    "删除密钥"
  ],
  [
    "Image rendering blocked (strict mode enabled)",
    "图片渲染已阻止（已启用严格模式）"
  ],
  [
    "No skills available",
    "暂无可用 skill"
  ],
  [
    "Restore Conversation",
    "还原对话"
  ],
  [
    "Paste code",
    "粘贴授权码"
  ],
  [
    "No plan found for this account. Antigravity may not be set up or available for your organization yet.",
    "未找到此账号的任何方案。Antigravity 可能尚未面向您的组织完成设置或开放使用。"
  ],
  [
    "Enter credentials directly in the app, then reply in chat.",
    "直接在应用中输入凭据，然后在聊天中回复。"
  ],
  [
    "Waiting for tool permission approval — click Open in full conversation (↗) to approve",
    "正在等待工具权限批准：请点击“在完整对话中打开”（↗）以批准"
  ],
  [
    "Sending input to command",
    "正在向命令发送输入"
  ],
  [
    "Downloads",
    "下载内容"
  ],
  [
    "Network secrets",
    "网络密钥"
  ],
  [
    "Grant repository access",
    "授予代码库访问权限"
  ],
  [
    "Computer screenshot",
    "电脑屏幕截图"
  ],
  [
    "Host Endpoint",
    "主机端点"
  ],
  [
    "Copy File Path",
    "复制文件路径"
  ],
  [
    "Select Environment",
    "选择环境"
  ],
  [
    "Update all",
    "全部更新"
  ],
  [
    "Failed to save token to ~/.env",
    "未能将令牌保存到 ~/.env"
  ],
  [
    "Unnamed MCP Server",
    "未命名 MCP 服务器"
  ],
  [
    "Gemini quota reset",
    "Gemini 配额重置"
  ],
  [
    "Toggle checkerboard background",
    "切换棋盘格背景"
  ],
  [
    "Projects",
    "项目"
  ],
  [
    "United States",
    "美国"
  ],
  [
    "Failed to accept invitation.",
    "未能接受邀请。"
  ],
  [
    "Your connection is not private",
    "您的连接不是私密连接"
  ],
  [
    "The app needs both permissions to use your computer.",
    "该应用需要这两项权限才能使用您的电脑。"
  ],
  [
    "Retrieved Browser Pages",
    "已获取浏览器页面"
  ],
  [
    "Each run continues this automation’s latest unarchived conversation, or starts one if there is none.",
    "每次运行都会继续此自动化任务的最新未归档对话；如果尚无此类对话，则会发起新对话。"
  ],
  [
    "Snoozed",
    "已延后"
  ],
  [
    "Unverified",
    "未验证"
  ],
  [
    "empty message",
    "空消息"
  ],
  [
    "Starting",
    "正在启动"
  ],
  [
    "Voice dictation isn't available for this account. If your organization manages your account, ask your admin to check your license.",
    "此账号无法使用语音听写。如果您的账号由组织管理，请联系您的管理员检查您的许可证。"
  ],
  [
    "Loading media...",
    "正在加载媒体…"
  ],
  [
    "Merged",
    "已合并"
  ],
  [
    "This file type is not currently supported in remote mode",
    "远程模式下暂不支持此文件类型"
  ],
  [
    "Summary",
    "摘要"
  ],
  [
    "Created outline",
    "已创建大纲"
  ],
  [
    "Message subagent, @ to mention, / for actions",
    "向子智能体发送消息，@ 可提及，/ 可执行操作"
  ],
  [
    "Open in external browser",
    "在外部浏览器中打开"
  ],
  [
    "Allow a one-time administrator (UAC) elevation?",
    "允许一次性管理员 (UAC) 提权？"
  ],
  [
    "Enter your server hostname to continue to OAuth sign-in.",
    "请输入服务器主机名以继续进行 OAuth 登录。"
  ],
  [
    "New value",
    "新值"
  ],
  [
    "Could not enable cloud device access",
    "无法启用云端设备访问权限"
  ],
  [
    "Daily conversation limit reached",
    "已达到每日对话上限"
  ],
  [
    "Search past workspaces...",
    "搜索以往工作区…"
  ],
  [
    "Created a new branch on Origin.",
    "已在 Origin 上创建新分支。"
  ],
  [
    "Dragging",
    "正在拖动"
  ],
  [
    "Resize details panel",
    "调整详情面板大小"
  ],
  [
    "Switching tabs",
    "正在切换标签页"
  ],
  [
    "Resolve conflicts first",
    "请先解决冲突"
  ],
  [
    "Deadline exceeded",
    "已超时"
  ],
  [
    "Voice dictation failed. Please try again.",
    "语音听写失败。请重试。"
  ],
  [
    "Advanced Settings",
    "高级设置"
  ],
  [
    "Conversation Telemetry",
    "对话遥测"
  ],
  [
    "Loading browser steps…",
    "正在加载浏览器步骤…"
  ],
  [
    "(no title)",
    "（无标题）"
  ],
  [
    "Scan again",
    "重新扫描"
  ],
  [
    "Dismiss microphone warning",
    "关闭麦克风警告"
  ],
  [
    "Every hour",
    "每小时"
  ],
  [
    "Actions",
    "操作"
  ],
  [
    "Microphone blocked in system settings.",
    "系统设置中已阻止麦克风。"
  ],
  [
    "Choose between non-colliding VS Code defaults or standalone Antigravity chords.",
    "选择无冲突的 VS Code 默认快捷键或独立的 Antigravity 组合键。"
  ],
  [
    "Loading Chrome sites…",
    "正在加载 Chrome 网站…"
  ],
  [
    "Run",
    "运行"
  ],
  [
    "Require Review",
    "需要审查"
  ],
  [
    "Click to respond to the questions.",
    "点击即可回答这些问题。"
  ],
  [
    "Leave a comment",
    "输入评论"
  ],
  [
    "Couldn't delete conversation",
    "无法删除对话"
  ],
  [
    "Group Actions",
    "分组操作"
  ],
  [
    "Custom...",
    "自定义…"
  ],
  [
    "Dismiss notification",
    "关闭通知"
  ],
  [
    "Type a message or attach a file to send",
    "输入消息或附加文件即可发送"
  ],
  [
    "External tools the agent can call via Model Context Protocol.",
    "智能体可通过模型上下文协议调用的外部工具。"
  ],
  [
    "Add automation",
    "添加自动化任务"
  ],
  [
    "Ask",
    "询问"
  ],
  [
    "Dismiss voice dictation error",
    "关闭语音听写错误提示"
  ],
  [
    "Use this form if you cannot connect to Remote Control. If your instance is already connected and you are experiencing issues in the browser, report directly from the Remote Control web page so that relevant logs are included. Some helpful information includes:",
    "如果您无法连接到远程控制，请使用此表单。如果您的实例已连接，但您在浏览器中遇到问题，请直接从远程控制网页报告问题，以便附上相关日志。有用的信息包括："
  ],
  [
    "This link wants to open an app on your device.",
    "此链接想要打开您设备上的应用。"
  ],
  [
    "Let's tailor the experience for you. What best describes your work?",
    "让我们为您量身定制体验。以下哪项最符合您的工作内容？"
  ],
  [
    "Remove from Project",
    "从项目中移除"
  ],
  [
    "Active Tasks & Conversations:",
    "进行中的任务和对话："
  ],
  [
    "Browser is currently being operated by this conversation in another Hub window",
    "此对话当前正在另一个 Hub 窗口中操作浏览器"
  ],
  [
    "Command setup script",
    "命令设置脚本"
  ],
  [
    "Code block",
    "代码块"
  ],
  [
    "Sent input to command",
    "已向命令发送输入"
  ],
  [
    "Open extracted DOM in editor",
    "在编辑器中打开提取的 DOM"
  ],
  [
    "Warm and approachable",
    "温暖亲和"
  ],
  [
    "Best-of-N Started",
    "Best-of-N 已开始"
  ],
  [
    "Add extra header",
    "添加额外标头"
  ],
  [
    "Enable telemetry in Settings before changing per-conversation telemetry.",
    "请先在“设置”中启用遥测，然后再更改单个对话的遥测设置。"
  ],
  [
    "Proceed in Sandbox",
    "在沙箱中继续"
  ],
  [
    "Start it again.",
    "再次启动该应用。"
  ],
  [
    "Please describe the issue in detail. The more actionable your feedback, the quicker our team can address your request. Some helpful information includes:",
    "请详细描述该问题。您的反馈越具有可操作性，我们的团队就能越快地处理您的请求。有用的信息包括："
  ],
  [
    "Paste the code shown after you sign in.",
    "请粘贴登录后显示的授权码。"
  ],
  [
    "Custom Header",
    "自定义标头"
  ],
  [
    "Set up",
    "设置"
  ],
  [
    "This chat's environment is paused. Click to resume and load this image.",
    "此对话的环境已暂停。点击即可恢复并加载此图片。"
  ],
  [
    "Token rejected",
    "令牌已被拒绝"
  ],
  [
    "Not on a branch",
    "当前不在任何分支上"
  ],
  [
    "No rate card for this model; showing comparable rates.",
    "暂无此模型的费率表；当前显示可比费率。"
  ],
  [
    "Create CitC Workspace",
    "创建 CitC 工作区"
  ],
  [
    "Select CitC Workspace",
    "选择 CitC 工作区"
  ],
  [
    "Most popular first",
    "最热门优先"
  ],
  [
    "New Conversation in Workspace",
    "在工作区中新建对话"
  ],
  [
    "Projects (Archived)",
    "项目（已归档）"
  ],
  [
    "valid schedule",
    "有效的时间表"
  ],
  [
    "Worktree Branches",
    "工作树分支"
  ],
  [
    "Put large folders or batches of files in Google Drive, then set up the Google Drive plugin to reference them directly with @drive.",
    "将大型文件夹或批量文件放入 Google Drive，然后配置 Google Drive 插件，即可通过 @drive 直接引用它们。"
  ],
  [
    "Steps to Reproduce",
    "重现步骤"
  ],
  [
    "You have a banked reset — use it now to restore 100%.",
    "您有储备重置，立即使用即可恢复至 100%。"
  ],
  [
    "View archived in the sidebar (Customize Sidebar).",
    "在边栏中查看已归档对话（自定义边栏）。"
  ],
  [
    "Split Down",
    "向下拆分"
  ],
  [
    "Covered by Banked Resets",
    "适用储备重置"
  ],
  [
    "Search settings",
    "搜索设置"
  ],
  [
    "Browse",
    "浏览"
  ],
  [
    "Show system notifications when your action is needed or the agent finishes.",
    "在需要您处理或智能体完成任务时显示系统通知。"
  ],
  [
    "not available, opens in your browser",
    "不可用，在浏览器中打开"
  ],
  [
    "The Hub sent an unexpected response.",
    "Hub 返回了意外的响应。"
  ],
  [
    "What should the agent do on each run?",
    "智能体每次运行时应执行什么操作？"
  ],
  [
    "Experimental",
    "实验性"
  ],
  [
    "This conversation is also open in another app. Sending messages from both may cause conflicts.",
    "此对话也已在其他应用中打开。同时从两个应用发送消息可能会导致冲突。"
  ],
  [
    "Cookies the built-in browser stores for each site. Deleting a site's cookies usually signs you out of it. Other site data (local storage, IndexedDB, cache) is cleared only by Browsing data → Clear.",
    "内置浏览器为每个网站存储的 Cookie。删除网站的 Cookie 通常会使您退出该网站的登录状态。其他网站数据（本地存储、IndexedDB、缓存）只能通过“浏览数据 → 清除”来清除。"
  ],
  [
    "Zoom Level",
    "缩放级别"
  ],
  [
    "Delete Hook",
    "删除 Hook"
  ],
  [
    "Available to your cloud conversations",
    "可供您的云端对话使用"
  ],
  [
    "Failed to start Best of N mode",
    "未能启动 Best of N 模式"
  ],
  [
    "Sort Workspaces",
    "排序工作区"
  ],
  [
    "Wait for the current response to finish before sending a message.",
    "请等待当前回复完成后再发送消息。"
  ],
  [
    "Subagent ended",
    "子智能体已结束"
  ],
  [
    "Resume",
    "恢复"
  ],
  [
    "Could not load the plugin panel.",
    "无法加载插件面板。"
  ],
  [
    "By default, agents work in folders you choose and ask before sensitive changes. Adjust this anytime in Settings.",
    "默认情况下，智能体会在您选择的文件夹中工作，并在进行敏感更改前询问您。您随时可以在“设置”中进行调整。"
  ],
  [
    "What should it do?",
    "它应该做什么？"
  ],
  [
    "DevTools port is still closed. Please make sure Chrome is running with remote debugging enabled.",
    "DevTools 端口仍处于关闭状态。请确保 Chrome 正在运行且已启用远程调试。"
  ],
  [
    "Volume",
    "音量"
  ],
  [
    "The agent has a question for you:",
    "智能体有一个问题需要您回答："
  ],
  [
    "Error while reading notebook",
    "读取 Notebook 时出错："
  ],
  [
    "Telemetry",
    "遥测"
  ],
  [
    "Show Whitespace Changes",
    "显示空白更改"
  ],
  [
    "Describe your auth or billing issue...",
    "请描述您的身份验证或结算问题…"
  ],
  [
    "Only Automations",
    "仅限自动化"
  ],
  [
    "Telemetry is off for all conversations.",
    "所有对话的遥测均已关闭。"
  ],
  [
    "Maximize Pane",
    "最大化面板"
  ],
  [
    "Couldn't restore conversation",
    "无法恢复对话"
  ],
  [
    "Connecting to your cloud conversations...",
    "正在连接到您的云端对话…"
  ],
  [
    "Tool Permissions",
    "工具权限"
  ],
  [
    "Not scheduled",
    "未设置定时"
  ],
  [
    "Open links in",
    "链接打开方式"
  ],
  [
    "Disable Text Selection",
    "停用文本选择"
  ],
  [
    "Scheduled automation",
    "定时自动化"
  ],
  [
    "Fetched network request for page.",
    "已获取页面的网络请求。"
  ],
  [
    "Load older messages",
    "加载较早的消息"
  ],
  [
    "Target Tools:",
    "目标工具："
  ],
  [
    "This project is associated with a different workspace.",
    "此项目关联了不同的工作区。"
  ],
  [
    "No bundles available.",
    "暂无可用组合包。"
  ],
  [
    "(opens in external browser)",
    "（在外部浏览器中打开）"
  ],
  [
    "Open Preferences",
    "打开偏好设置"
  ],
  [
    "Cannot revert a message that is still being sent",
    "无法还原仍在发送中的消息"
  ],
  [
    "Selected region",
    "所选区域"
  ],
  [
    "Custom flag to turn on",
    "要开启的自定义标志"
  ],
  [
    "API key deleted.",
    "API 密钥已删除。"
  ],
  [
    "Edit Conversation Title",
    "编辑对话标题"
  ],
  [
    "Remote branches",
    "远程分支"
  ],
  [
    "Split Conversation Vertically",
    "垂直拆分对话"
  ],
  [
    "Reply",
    "回复"
  ],
  [
    ", from a plugin",
    "，来自插件"
  ],
  [
    "Open a merge request",
    "打开合并请求"
  ],
  [
    "What's in this bundle",
    "此组合包包含的内容"
  ],
  [
    "Web Preview",
    "网页预览"
  ],
  [
    "Open Image in New Tab",
    "在新标签页中打开图片"
  ],
  [
    "Sign in required.",
    "需要登录"
  ],
  [
    "Conversation copied as Markdown to clipboard",
    "已将对话以 Markdown 格式复制到剪贴板"
  ],
  [
    "Select workspace",
    "选择工作区"
  ],
  [
    "Scrolling in Browser",
    "正在浏览器中滚动"
  ],
  [
    "Other sign-in options",
    "其他登录选项"
  ],
  [
    "Configuration saved successfully!",
    "已成功保存配置！"
  ],
  [
    "No projects created",
    "尚未创建项目"
  ],
  [
    "Loading installed plugins...",
    "正在加载已安装的插件…"
  ],
  [
    "Import selected",
    "导入所选项"
  ],
  [
    "The change was pushed to Gerrit.",
    "更改已推送到 Gerrit。"
  ],
  [
    "Forward",
    "前进"
  ],
  [
    "Other options",
    "其他选项"
  ],
  [
    "Execution Identity",
    "执行身份"
  ],
  [
    "Enter always submits. This adds a second shortcut.",
    "Enter 键始终用于提交。这会添加第二个快捷键。"
  ],
  [
    "Timed out fetching the link's title.",
    "获取链接标题超时。"
  ],
  [
    "Custom Agent Error:",
    "自定义智能体错误："
  ],
  [
    "Cannot revert messages before or at the point where Best of N mode was triggered",
    "无法还原触发 Best of N 模式时或之前的消息"
  ],
  [
    "Address bar",
    "地址栏"
  ],
  [
    "Deny setting up browser",
    "拒绝设置浏览器"
  ],
  [
    "Open URL",
    "打开 URL"
  ],
  [
    "Unable to load preview media.",
    "无法加载预览媒体内容。"
  ],
  [
    "Hook with this name already exists",
    "此名称的 Hook 已存在"
  ],
  [
    "Failed to load token from ~/.env",
    "未能从 ~/.env 加载令牌"
  ],
  [
    "Five Hour Limit Remaining",
    "5 小时剩余限额"
  ],
  [
    "Failed to acquire a 2D canvas context",
    "未能获取 2D 画布上下文"
  ],
  [
    "From settings",
    "来自设置"
  ],
  [
    "Creating Fork...",
    "正在创建 Fork…"
  ],
  [
    "Open linked conversation",
    "打开关联对话"
  ],
  [
    "Voice mode",
    "语音模式"
  ],
  [
    "UI Plugin (SidePanel)",
    "UI 插件（侧边栏）"
  ],
  [
    "Local Windows environment",
    "本地 Windows 环境"
  ],
  [
    "Off until reviewed",
    "检查前保持关闭"
  ],
  [
    "Orchestrator Settings",
    "编排器设置"
  ],
  [
    "Allow, ask, or block websites the agent can visit in the browser or read directly (same list as Permissions). Browser subagent runs in the built-in browser, so no separate browser install is needed.",
    "允许、询问或禁止智能体在浏览器中访问或直接读取网站（与“权限”中的列表相同）。浏览器子智能体在内置浏览器中运行，因此无需单独安装浏览器。"
  ],
  [
    "e.g., Dutch (Nederlands), Ukrainian (Українська), or concise Formal Japanese",
    "例如：荷兰语 (Nederlands)、乌克兰语 (Українська) 或简洁的正式日语"
  ],
  [
    "(empty)",
    "（空）"
  ],
  [
    "Toggle Sidebar",
    "显示/隐藏边栏"
  ],
  [
    "Insufficient AI Credits",
    "AI 点数不足"
  ],
  [
    "Context Window",
    "上下文窗口"
  ],
  [
    "File Picker",
    "文件选择器"
  ],
  [
    "Check if there is a typo in the address, or open the page in your external browser.",
    "请检查网址中是否有拼写错误，或在外部浏览器中打开此页面。"
  ],
  [
    "Failed to create worktree",
    "未能创建工作树"
  ],
  [
    "An embedded page on this page wants to connect to a serial port",
    "此页面上的嵌入式页面请求连接到串口"
  ],
  [
    "Any time",
    "不限时间"
  ],
  [
    "Worktrees are a git feature. This folder is shared as is.",
    "工作树是 Git 的一项功能。此文件夹按原样共享。"
  ],
  [
    "Access restricted",
    "访问受限"
  ],
  [
    "What quota or feature is being incorrectly limited",
    "哪项配额或功能受到了错误限制"
  ],
  [
    "Fork Conversation",
    "Fork 对话"
  ],
  [
    "Paused: setup required to re-enable.",
    "已暂停：需要完成设置才能重新启用。"
  ],
  [
    "Fork in New Git Worktree",
    "在新 Git 工作树中 Fork"
  ],
  [
    "Needs your approval",
    "需要您的批准"
  ],
  [
    "Document Answers",
    "文档结果"
  ],
  [
    "Workspace setup warning",
    "工作区设置警告"
  ],
  [
    "Click to learn more about sources",
    "点击即可详细了解来源"
  ],
  [
    "Pin Entire Workspace",
    "固定整个工作区"
  ],
  [
    "Most relevant first",
    "最相关优先"
  ],
  [
    "Download video",
    "下载视频"
  ],
  [
    "Appears larger on mobile",
    "在移动设备上显示更大"
  ],
  [
    "No Results",
    "无结果"
  ],
  [
    "Select Worktree",
    "选择工作树"
  ],
  [
    "No workspaces found",
    "未找到任何工作区"
  ],
  [
    "Add Model",
    "添加模型"
  ],
  [
    "Pay-as-you-go usage is not enabled",
    "未启用随用随付用量"
  ],
  [
    "Link Settings",
    "链接设置"
  ],
  [
    "Sends after agent finishes working",
    "智能体完成工作后发送"
  ],
  [
    "Could not find the MCP config file.",
    "无法找到 MCP 配置文件。"
  ],
  [
    "Revoke all",
    "全部撤销"
  ],
  [
    "Saved memories",
    "已保存的记忆"
  ],
  [
    "Read URLs",
    "读取 URL"
  ],
  [
    "Add Skill",
    "添加 Skill"
  ],
  [
    "Sign in with a different account",
    "登录其他账号"
  ],
  [
    "No events recorded.",
    "未记录任何事件。"
  ],
  [
    "Toggle language list",
    "切换语言列表"
  ],
  [
    "Browser Actuation Permissions",
    "浏览器操作权限"
  ],
  [
    "Failed to read file",
    "未能读取文件"
  ],
  [
    "Every command requires approval.",
    "每条命令都需要批准。"
  ],
  [
    "The certificate has been revoked.",
    "此证书已被吊销。"
  ],
  [
    "No matching files",
    "没有匹配的文件"
  ],
  [
    "A shell setup script run before every command the agent executes in this project. Overrides the global script.",
    "智能体在此项目中执行每条命令前运行的 shell 设置脚本。此脚本会覆盖全局脚本。"
  ],
  [
    "Permission was denied. Allow microphone access in your browser or system settings and try again.",
    "权限被拒绝。请在浏览器或系统设置中允许访问麦克风，然后重试。"
  ],
  [
    "HTML viewer",
    "HTML 查看器"
  ],
  [
    "Watch live",
    "实时查看"
  ],
  [
    "Cookie name",
    "Cookie 名称"
  ],
  [
    "Sidecar View",
    "Sidecar 视图"
  ],
  [
    "Delete Permanently",
    "永久删除"
  ],
  [
    "Open sign-in page",
    "打开登录页面"
  ],
  [
    "Are you sure you want to delete this hook card?",
    "确定要删除此 Hook 卡片吗？"
  ],
  [
    "Error sending input to command",
    "向命令发送输入时出错"
  ],
  [
    "Copy Conversation ID",
    "复制对话 ID"
  ],
  [
    "Resize terminal panes",
    "调整终端面板大小"
  ],
  [
    "Switch branch",
    "切换分支"
  ],
  [
    "Installed MCP Servers",
    "已安装的 MCP 服务器"
  ],
  [
    "Microphone blocked in browser site settings.",
    "浏览器网站设置中已阻止麦克风。"
  ],
  [
    "account connection",
    "账号连接"
  ],
  [
    "When Turbo mode is on, the agent will automatically capture screenshots in the Browser without explicit user input. You can toggle this setting in Antigravity's settings.",
    "启用了 Turbo 模式后，智能体会自动在浏览器中捕获截图，而无需用户明确输入。可以在 Antigravity 的设置中切换此选项。"
  ],
  [
    "Loading logs...",
    "正在加载日志…"
  ],
  [
    "Reopen Closed Tab",
    "重新打开关闭的标签页"
  ],
  [
    "Account Error:",
    "账号错误："
  ],
  [
    "Your plan (ADC)",
    "您的方案 (ADC)"
  ],
  [
    "Workspace + Worktree",
    "工作区 + 工作树"
  ],
  [
    "Workspace Trust is not available",
    "工作区信任不可用"
  ],
  [
    "Manually Rejected",
    "手动拒绝"
  ],
  [
    "Every week",
    "每周"
  ],
  [
    "Error: No artifact URI provided in URL parameters.",
    "错误：URL 参数中未提供产物 URI。"
  ],
  [
    "Failed to archive project",
    "未能归档项目"
  ],
  [
    "Name is required.",
    "名称不能为空。"
  ],
  [
    "Image Answers",
    "图片结果"
  ],
  [
    "Parent Conversation",
    "父对话"
  ],
  [
    "Switch to This Computer",
    "切换到此计算机"
  ],
  [
    "Review plugin before installing",
    "安装前请检查插件"
  ],
  [
    "Permission",
    "权限"
  ],
  [
    "Your banked reset was applied. You can continue your conversation immediately.",
    "您的储备重置已应用。您可以立即继续对话。"
  ],
  [
    "Embedding Limitations",
    "嵌入限制"
  ],
  [
    "Copy debug info",
    "复制调试信息"
  ],
  [
    "Table",
    "表格"
  ],
  [
    "Mute Voice Mic",
    "将语音麦克风静音"
  ],
  [
    "Simulate a different host (Electron, desktop or mobile Web, Extension, remote control, or installed PWA).",
    "模拟不同的宿主环境（Electron、桌面端或移动端 Web、扩展程序、远程控制或已安装的 PWA）。"
  ],
  [
    "Agents Options",
    "智能体选项"
  ],
  [
    "Raw",
    "源码"
  ],
  [
    "Banked resets vault",
    "储备重置保险柜"
  ],
  [
    "Signed in in Chrome",
    "已在 Chrome 中登录"
  ],
  [
    "Press Cmd+Enter to send, Enter for a new line.",
    "按 Cmd+Enter 发送，按 Enter 键换行。"
  ],
  [
    "Show tool arguments",
    "显示工具参数"
  ],
  [
    "Inline PDF preview is not available in this environment.",
    "内嵌 PDF 预览在此环境中不可用。"
  ],
  [
    "Mute Tab",
    "将标签页静音"
  ],
  [
    "Open in Tab",
    "在标签页中打开"
  ],
  [
    "Too wordy",
    "回答太啰嗦"
  ],
  [
    "Cookies and site data",
    "Cookie 和网站数据"
  ],
  [
    "Terminal Commands",
    "终端命令"
  ],
  [
    "Searched",
    "已搜索"
  ],
  [
    "This project is in Restricted Mode because it contains an untrusted folder. Customizations from this project (MCP servers, hooks, agents, plugins, environment variables) are blocked until all of its folders are trusted.",
    "由于此项目包含不受信任的文件夹，因此正处于受限模式。在信任其所有文件夹之前，系统会阻止此项目中的自定义项（MCP 服务器、Hook、智能体、插件、环境变量）。"
  ],
  [
    "Remote Control Issue",
    "远程控制问题"
  ],
  [
    "Other credentials stay on this machine.",
    "其他凭据保留在本机。"
  ],
  [
    "Manage your keybinding scheme and customize shortcuts in VS Code.",
    "管理按键绑定方案并在 VS Code 中自定义快捷键。"
  ],
  [
    "No commits yet",
    "尚无提交"
  ],
  [
    "Apps",
    "应用"
  ],
  [
    "Loading messages…",
    "正在加载消息…"
  ],
  [
    "Event",
    "事件"
  ],
  [
    "Signed-in accounts",
    "已登录的账号"
  ],
  [
    "Could not check Chrome profiles.",
    "无法检查 Chrome 配置文件。"
  ],
  [
    "Project required",
    "需要选择项目"
  ],
  [
    "Error during tool execution",
    "执行工具时出错"
  ],
  [
    "Business Account Sign In",
    "企业账号登录"
  ],
  [
    "Download",
    "下载"
  ],
  [
    "This error is likely temporary. You can prompt the model to try again after some time.",
    "此错误可能是暂时的。您可以过一段时间再向模型发送提示词重试。"
  ],
  [
    "Comment on Selection",
    "评论所选内容"
  ],
  [
    "Skills & Rules",
    "Skill 与规则"
  ],
  [
    "Search for conversations...",
    "搜索对话…"
  ],
  [
    "Table options",
    "表格选项"
  ],
  [
    "Failed to rename conversation",
    "未能重命名对话"
  ],
  [
    "A remote device connected to this computer.",
    "有一台远程设备已连接到此计算机。"
  ],
  [
    "Unmute video",
    "取消视频静音"
  ],
  [
    "Drag to resize, double-click to reset",
    "拖动以调整大小，双击以重置"
  ],
  [
    "Scroll up",
    "向上滚动"
  ],
  [
    "Are you sure you want to delete this conversation? This action cannot be undone.",
    "确定要删除此对话吗？此操作无法撤销。"
  ],
  [
    "Hide Thumbnail Sidebar",
    "隐藏缩略图边栏"
  ],
  [
    "Failed to encode image as PNG",
    "未能将图片编码为 PNG"
  ],
  [
    "Typed into Browser",
    "已键入到浏览器"
  ],
  [
    "Google AI Plus users receive the minimum base limits on Antigravity. You can upgrade to Google AI Pro or above to receive higher rate limits.",
    "Google AI Plus 用户在 Antigravity 上享有最低基础限额。您可以升级到 Google AI Pro 或更高方案，以获享更高的速率限制。"
  ],
  [
    "Automatic",
    "自动"
  ],
  [
    "Expand panel",
    "展开面板"
  ],
  [
    "No active browser session",
    "暂无活跃浏览器会话"
  ],
  [
    "Plugin update required",
    "需要更新插件"
  ],
  [
    "Hey there, what should we build today?",
    "您好！今天想构建什么？"
  ],
  [
    "Kill Terminal",
    "终止终端"
  ],
  [
    "Delete Task",
    "删除任务"
  ],
  [
    "Opening URL in Browser",
    "正在浏览器中打开 URL"
  ],
  [
    "Open SSH Host",
    "打开 SSH 主机"
  ],
  [
    "Start a conversation to open this view",
    "发起对话以打开此视图"
  ],
  [
    "Restart sign-in",
    "重新开始登录"
  ],
  [
    "Document attachment",
    "文档附件"
  ],
  [
    "Create a plugin",
    "创建插件"
  ],
  [
    "Failed to create terminal",
    "创建终端失败"
  ],
  [
    "Your Antigravity use will be associated with provided project.",
    "您对 Antigravity 的使用将与所提供的项目关联。"
  ],
  [
    "Failed to delete conversation",
    "未能删除对话"
  ],
  [
    "Change model",
    "更改模型"
  ],
  [
    "Run now",
    "立即运行"
  ],
  [
    "Switch To",
    "切换至"
  ],
  [
    "Available in new conversations",
    "将在新对话中可用"
  ],
  [
    "Invite now",
    "立即邀请"
  ],
  [
    "Extra High",
    "极高"
  ],
  [
    "Import could not be completed. Review your selection and try again.",
    "无法完成导入。请检查您的选择并重试。"
  ],
  [
    "Mute (m)",
    "静音 (m)"
  ],
  [
    "Microphone didn't respond.",
    "麦克风未响应。"
  ],
  [
    "Close Sidebar",
    "关闭边栏"
  ],
  [
    "Yes, and always allow",
    "是，并始终允许"
  ],
  [
    "Pinned Actions",
    "“已固定”操作"
  ],
  [
    "Terminal placement",
    "终端位置"
  ],
  [
    "Unmute tab",
    "取消标签页静音"
  ],
  [
    "We recommend attaching logs. Attaching logs will help the Antigravity team act on and prioritize your feedback.",
    "建议您附加日志。附加日志有助于 Antigravity 团队跟进并优先处理您的反馈。"
  ],
  [
    "Your models and quota now reflect your new plan.",
    "您的模型和配额现已按新方案更新。"
  ],
  [
    "Confirm Browser Interaction",
    "确认浏览器交互"
  ],
  [
    "Chime volume",
    "提示音音量"
  ],
  [
    "Use Browser Use for web pages",
    "使用“浏览器使用”处理网页"
  ],
  [
    "Toggle loop",
    "切换循环播放"
  ],
  [
    "Failed to update permissions. Please try again.",
    "未能更新权限。请重试。"
  ],
  [
    "Link copied to clipboard",
    "链接已复制到剪贴板。"
  ],
  [
    "Folders cannot be attached",
    "无法附加文件夹"
  ],
  [
    "A group with this name already exists.",
    "已存在同名分组。"
  ],
  [
    "Reads",
    "读取"
  ],
  [
    "Configure MCP Server",
    "配置 MCP 服务器"
  ],
  [
    "Idle Guard Warning",
    "空闲保护警告"
  ],
  [
    "Goal",
    "目标"
  ],
  [
    "Post Invocation",
    "调用后"
  ],
  [
    "Read access to code, refs, commits, and other repository contents.",
    "对代码、引用、提交和其他代码库内容的读取权限。"
  ],
  [
    "Clear history, cookies and site data from the built-in browser, or manage cookies for each site.",
    "清除内置浏览器中的历史记录、Cookie 和网站数据，或管理每个网站的 Cookie。"
  ],
  [
    "Billing for voice dictation needs attention. Ask your admin to check your organization's billing settings.",
    "语音听写的结算功能需要处理。请联系您的管理员检查您组织的结算设置。"
  ],
  [
    "Click to view more",
    "点击查看更多"
  ],
  [
    "Allow once",
    "允许一次"
  ],
  [
    "Software Engineering",
    "软件工程"
  ],
  [
    "Enter a URL above to open a tab here, attach an open tab from this window, or place it side-by-side with Split View.",
    "在上方输入 URL 即可在此打开标签页、关联此窗口中已打开的标签页，或使用分屏视图并排显示。"
  ],
  [
    "All runs",
    "全部运行记录"
  ],
  [
    "Back to safety",
    "返回安全连接"
  ],
  [
    "Search flags",
    "搜索标志"
  ],
  [
    "Open Workspaces",
    "打开工作区"
  ],
  [
    "No branches",
    "无分支"
  ],
  [
    "Continue in Shared Workspace",
    "在共享工作区中继续"
  ],
  [
    "Browser Use unavailable",
    "浏览器使用不可用"
  ],
  [
    "Confident and clear",
    "自信清晰"
  ],
  [
    "Push",
    "推送"
  ],
  [
    "Ask a side question",
    "发起侧边提问"
  ],
  [
    "Paid plan",
    "付费方案"
  ],
  [
    "Response actions",
    "回答操作"
  ],
  [
    "Blocked: file type not allowed",
    "已阻止：不允许的文件类型"
  ],
  [
    "Console Telemetry",
    "控制台遥测"
  ],
  [
    "Describe your Remote Control issue...",
    "请描述您的远程控制问题…"
  ],
  [
    "You can always change this in Settings.",
    "您随时可以在“设置”中更改此设置。"
  ],
  [
    "Copied version details",
    "已复制版本详情"
  ],
  [
    "License:",
    "许可证："
  ],
  [
    "Select Cog Workspace",
    "选择 Cog 工作区"
  ],
  [
    "Web browsers can't be controlled by Computer Use. Set up Browser Use in Browser Settings to handle web pages.",
    "计算机使用无法控制网页浏览器。请在“浏览器设置”中设置浏览器使用，以处理网页。"
  ],
  [
    "A high-risk mode that disables all safety barriers. The agent operates with full system access, auto-executes all terminal commands, and reads or writes to all local files without review prompts.",
    "一种停用所有安全屏障的高风险模式。智能体以完全系统访问权限运行，自动执行所有终端命令，且无需审查提示即可读写所有本地文件。"
  ],
  [
    "Removed",
    "已移除"
  ],
  [
    "Browser actuation rules",
    "浏览器操作规则"
  ],
  [
    "Contrast",
    "对比度"
  ],
  [
    "How often",
    "重复频率"
  ],
  [
    "Expand Diffs",
    "展开差异"
  ],
  [
    "Allow running this command outside the sandbox?",
    "允许在沙盒外运行此命令？"
  ],
  [
    "Open to review and confirm",
    "打开查看并确认"
  ],
  [
    "Authenticating...",
    "正在验证身份…"
  ],
  [
    "Source",
    "来源"
  ],
  [
    "Still running",
    "仍在运行"
  ],
  [
    "5-hour usage limit reached",
    "已达到 5 小时用量限额"
  ],
  [
    "Copy Message",
    "复制消息"
  ],
  [
    "Middle Click",
    "中键点击"
  ],
  [
    "Failed to return conversation to Inbox",
    "未能将对话移回收件箱"
  ],
  [
    "Listed in Your Config",
    "已列入您的配置"
  ],
  [
    "No KEY=VALUE entries found in .env text.",
    "在 .env 文本中未找到任何 KEY=VALUE 条目。"
  ],
  [
    "Close split view",
    "关闭分屏视图"
  ],
  [
    "Sets the `workspaceUri` URL parameter and reloads, repointing the active workspace. Pick a folder from an existing project or enter a custom URI (e.g. file:///path/to/workspace).",
    "设置 `workspaceUri` URL 参数并重新加载，以重新指向活动工作区。从现有项目中选择文件夹，或输入自定义 URI（例如 file:///path/to/workspace）。"
  ],
  [
    "Unmute Tab",
    "取消标签页静音"
  ],
  [
    "Resolving...",
    "正在解析…"
  ],
  [
    "Folders",
    "文件夹"
  ],
  [
    "Pre Invocation",
    "调用前"
  ],
  [
    "Show in Sidebar",
    "在边栏中显示"
  ],
  [
    "Read URL rejected",
    "已拒绝读取 URL"
  ],
  [
    "e.g., https://example.com",
    "例如：https://example.com"
  ],
  [
    "Run visibility",
    "运行可见性"
  ],
  [
    "Enable the plugin to sign in.",
    "请启用该插件以登录。"
  ],
  [
    "This page is blocked in the built-in browser by your organization's Context-Aware Access policy.",
    "由于您组织的情境感知访问权限政策，内置浏览器已阻止访问此页面。"
  ],
  [
    "Sending transcribed message...",
    "正在发送已转录的消息…"
  ],
  [
    "Not now",
    "暂不"
  ],
  [
    "Enable sounds for agent",
    "启用智能体提示音"
  ],
  [
    "Custom context menus",
    "自定义上下文菜单"
  ],
  [
    "Add screenshot to conversation",
    "将屏幕截图添加到对话"
  ],
  [
    "Workspace URI Switcher",
    "工作区 URI 切换器"
  ],
  [
    "Failed to delete plugin. Please try again.",
    "未能删除插件。请重试。"
  ],
  [
    "New Window",
    "新建窗口"
  ],
  [
    "Draft",
    "草稿"
  ],
  [
    "Snooze conversation",
    "延后对话"
  ],
  [
    "An automation with this name already exists on this computer. Run it remotely, or go back and rename it.",
    "此计算机上已存在使用此名称的自动化任务。请远程运行，或返回并重命名。"
  ],
  [
    "Open Diff",
    "打开差异"
  ],
  [
    "Conversation turns",
    "对话轮次"
  ],
  [
    "Failed to fork conversation",
    "未能 Fork 对话"
  ],
  [
    "Prototype",
    "原型"
  ],
  [
    "Find References",
    "查找引用"
  ],
  [
    "From workflow",
    "来自工作流"
  ],
  [
    "Remote Permissions",
    "远程权限"
  ],
  [
    "Search Hosts…",
    "搜索主机…"
  ],
  [
    "Full machine",
    "整台机器"
  ],
  [
    "Choice already saved",
    "选择已保存"
  ],
  [
    "Remote device connected",
    "远程设备已连接"
  ],
  [
    "This deletes the server from your plugins and signs you out of it.",
    "此操作会从您的插件中删除该服务器，并使您退出该服务器的登录状态。"
  ],
  [
    "Yes, allow",
    "是，允许"
  ],
  [
    "Build new features",
    "构建新功能"
  ],
  [
    "readDir is not supported by the file system provider",
    "文件系统提供程序不支持 readDir"
  ],
  [
    "Manage project resources and settings.",
    "管理项目资源和设置。"
  ],
  [
    "Delete Group",
    "删除分组"
  ],
  [
    "Scrolling right",
    "正在向右滚动"
  ],
  [
    "Ask the agent to diagnose and fix this server",
    "让智能体诊断并修复此服务器"
  ],
  [
    "Imports recent local chats from the last 30 days (up to 50).",
    "导入过去 30 天内的近期本地对话（最多 50 个）。"
  ],
  [
    "No recent downloads",
    "暂无近期下载内容"
  ],
  [
    "Stop & send",
    "停止并发送"
  ],
  [
    "You can view or manage plugins, skills, and servers once this machine is connected and available.",
    "此机器连接并可用后，您即可查看或管理插件、Skill 和服务器。"
  ],
  [
    "Readme",
    "自述文件"
  ],
  [
    "One list for all websites the agent can visit or read. Accessible from both Permissions and Browser.",
    "智能体可访问或读取的所有网站共用同一列表。可在“权限”和“浏览器”中访问。"
  ],
  [
    "Muted",
    "已静音"
  ],
  [
    "Machine",
    "机器"
  ],
  [
    "Failed to load your plugins. Please try again.",
    "未能加载您的插件。请重试。"
  ],
  [
    "Antigravity (AGY) Style",
    "Antigravity (AGY) 风格"
  ],
  [
    "Open app",
    "打开应用"
  ],
  [
    "This command ran in the sandbox.",
    "此命令已在沙箱中运行。"
  ],
  [
    "Credentials for one or more automations have expired.",
    "一个或多个自动化任务的凭据已过期。"
  ],
  [
    "Sidebar",
    "边栏"
  ],
  [
    "This plugin is currently stopped. Events and stdout streams will appear here once started.",
    "此插件当前已停止。启动后，事件和 stdout 流将显示在此处。"
  ],
  [
    "Simulating Key Press in Browser",
    "正在浏览器中模拟按键"
  ],
  [
    "Legacy Dark",
    "旧版深色"
  ],
  [
    "Permissions cannot be changed while the agent is running",
    "智能体正在运行时无法更改权限"
  ],
  [
    "(Optional) Tell us more or type your reason...",
    "（可选）请详细说明或输入您的原因…"
  ],
  [
    "Manage fine-grained permissions for GitHub.",
    "管理 GitHub 的精细权限。"
  ],
  [
    "Disconnect account",
    "断开账号连接"
  ],
  [
    "Resume it to load this audio file.",
    "请恢复环境以加载此音频文件。"
  ],
  [
    "Finish signing in in your browser.",
    "请在浏览器中完成登录。"
  ],
  [
    "Enable Notifications",
    "启用通知"
  ],
  [
    "Preferences",
    "偏好设置"
  ],
  [
    "Find plugins - bundles of skills, agents, MCP servers, UI extensions and more, and install them in one click.",
    "查找插件（包含 skill、智能体、MCP 服务器、UI 扩展程序等的组合包），并一键安装。"
  ],
  [
    "Prevent sleep",
    "防止休眠"
  ],
  [
    "Search...",
    "搜索…"
  ],
  [
    "Plugin Operation Error:",
    "插件操作错误："
  ],
  [
    "WIF Config",
    "WIF 配置"
  ],
  [
    "Manage marketplaces…",
    "管理插件市场…"
  ],
  [
    "General Feedback",
    "一般反馈"
  ],
  [
    "Loading app...",
    "正在加载应用…"
  ],
  [
    "Checked command status",
    "已检查命令状态"
  ],
  [
    "Accept",
    "接受"
  ],
  [
    "Continue as a New Conversation",
    "作为新对话继续"
  ],
  [
    "Move Conversation Up",
    "向上移动对话"
  ],
  [
    "Yes, always allow in this project",
    "是，在此项目中始终允许"
  ],
  [
    "Manage License",
    "管理许可证"
  ],
  [
    "Hidden",
    "已隐藏"
  ],
  [
    "Show or Hide Plugins",
    "显示或隐藏插件"
  ],
  [
    "Confirm & Save",
    "确认并保存"
  ],
  [
    "The plugin marketplace is disabled by your organization.",
    "插件市场已被您的组织停用。"
  ],
  [
    "Type absolute path or navigate folders...",
    "输入绝对路径或浏览文件夹…"
  ],
  [
    "Computer steps",
    "电脑步骤"
  ],
  [
    "Delete server",
    "删除服务器"
  ],
  [
    "Generate a one-time pairing code or QR link to connect another device.",
    "生成一次性配对码或二维码链接以连接其他设备。"
  ],
  [
    "Accept suggestion (Tab)",
    "接受建议 (Tab)"
  ],
  [
    "Allow/deny agent read access to specific files or directories.",
    "允许/拒绝智能体读取特定文件或目录。"
  ],
  [
    "Manage project resources.",
    "管理项目资源。"
  ],
  [
    "Couldn't delete your data. Try again.",
    "无法删除您的数据。请重试。"
  ],
  [
    "Cancel Questionnaire and Stop the Agent",
    "取消问卷并停止智能体"
  ],
  [
    "Browser File Downloads",
    "浏览器文件下载"
  ],
  [
    "Couldn't load older messages · Retry",
    "无法加载较早的消息 · 重试"
  ],
  [
    "Rejected sending termination request to command",
    "已拒绝向命令发送终止请求"
  ],
  [
    "Link copied",
    "已复制链接"
  ],
  [
    "Reload Window",
    "重新加载窗口"
  ],
  [
    "Subtitles",
    "副标题"
  ],
  [
    "Modified Files",
    "已修改的文件"
  ],
  [
    "No results found",
    "未找到结果"
  ],
  [
    "Events and stdout streams will appear here as they occur.",
    "事件和 stdout 流将在发生时显示在此处。"
  ],
  [
    "Auto-detect (browser defaults)",
    "自动检测（浏览器默认设置）"
  ],
  [
    "Hide dismissed options",
    "隐藏已关闭的选项"
  ],
  [
    "Queued message sent",
    "排队消息已发送"
  ],
  [
    "Gemini API key",
    "Gemini API 密钥"
  ],
  [
    "Workflow files",
    "工作流文件"
  ],
  [
    "System Message",
    "系统消息"
  ],
  [
    "How to reconnect.",
    "如何重新连接"
  ],
  [
    "Live",
    "实时"
  ],
  [
    "Stop SSH Server…",
    "停止 SSH 服务器…"
  ],
  [
    "Ready for your review.",
    "已就绪，请您审阅。"
  ],
  [
    "Write a message",
    "写消息"
  ],
  [
    "Open parent conversation",
    "打开父对话"
  ],
  [
    "Side panel",
    "侧边栏"
  ],
  [
    "The voice dictation quota for this account is used up. Try again later.",
    "此账号的语音听写配额已用完。请稍后重试。"
  ],
  [
    "(tell the agent what to do instead)",
    "（告诉智能体接下来该做什么）"
  ],
  [
    "Manage workspace folders and settings.",
    "管理工作区文件夹和设置。"
  ],
  [
    "Discard unstaged changes",
    "放弃未暂存的更改"
  ],
  [
    "Review available items before importing",
    "导入前检查可用内容"
  ],
  [
    "Cloud Conversation",
    "云端对话"
  ],
  [
    "New Project...",
    "新建项目..."
  ],
  [
    "Pin Project",
    "固定项目"
  ],
  [
    "File name is required",
    "文件名不能为空"
  ],
  [
    "The selected workspace can't be found. Pick another workspace from the workspace selector to send.",
    "找不到所选工作区。请从工作区选择器中选择其他工作区后再发送。"
  ],
  [
    "Side Panel Preview",
    "侧边栏预览"
  ],
  [
    "No models are available for your current project or account. Please check your project settings and IAM permissions.",
    "您当前的项目或账号暂无可用模型。请检查项目设置和 IAM 权限。"
  ],
  [
    "Create a new project.",
    "创建新项目。"
  ],
  [
    "Capture window",
    "截取窗口"
  ],
  [
    "Toggle Environment Selector",
    "切换环境选择器"
  ],
  [
    "Could not determine the GitHub username for this token.",
    "无法确定此令牌对应的 GitHub 用户名。"
  ],
  [
    "This setting is turned off for your account.",
    "您的账号已关闭此设置。"
  ],
  [
    "Download files",
    "下载文件"
  ],
  [
    "Rate limited",
    "速率受限"
  ],
  [
    "Allow running this command?",
    "允许运行此命令？"
  ],
  [
    "Select option",
    "选择选项"
  ],
  [
    "No background tasks",
    "暂无后台任务"
  ],
  [
    "Use Business Account",
    "使用企业账号"
  ],
  [
    "Voice dictation error",
    "语音听写错误"
  ],
  [
    "Waking in 3 hours.",
    "将在 3 小时后唤醒。"
  ],
  [
    "Back to chat",
    "返回对话"
  ],
  [
    "Authentication expired",
    "身份验证已过期"
  ],
  [
    "Plugin removal is not available.",
    "插件移除功能不可用。"
  ],
  [
    "This service is disabled by your organization administrator.",
    "此服务已被您的组织管理员停用。"
  ],
  [
    "Relaunch the app to apply Screen Recording.",
    "重新启动应用以使“屏幕录制”权限生效。"
  ],
  [
    "Cannot revert messages with file comments",
    "无法还原包含文件评论的消息"
  ],
  [
    "Select element",
    "选择元素"
  ],
  [
    "Selected Option in Browser",
    "已在浏览器中选择选项"
  ],
  [
    "Customization",
    "自定义项"
  ],
  [
    "Voice Mode",
    "语音模式"
  ],
  [
    "Voice volume",
    "语音音量"
  ],
  [
    "Third-party models use pay-as-you-go billing. Contact your administrator for access.",
    "第三方模型采用随用随付结算方式。如需获取访问权限，请联系您的管理员。"
  ],
  [
    "Inbox Mode",
    "收件箱模式"
  ],
  [
    "Play audio",
    "播放音频"
  ],
  [
    "File changes before the fork point can't be reverted because they belong to the original conversation.",
    "无法还原 Fork 点之前的文件更改，因为它们属于原对话。"
  ],
  [
    "Save rule to always allow executing actions on this URL?",
    "保存规则以始终允许对此 URL 执行操作？"
  ],
  [
    "Select text in the artifact to add a comment",
    "在产物中选择文本即可添加评论"
  ],
  [
    "Voice dictation unavailable",
    "语音听写不可用"
  ],
  [
    "Preview is not available for this file type.",
    "无法预览此文件类型。"
  ],
  [
    "Side question message",
    "侧边提问消息"
  ],
  [
    "Copy Content",
    "复制内容"
  ],
  [
    "Mark This Conversation as Read",
    "将此对话标记为已读"
  ],
  [
    "Layout Controls",
    "布局控制"
  ],
  [
    "No uploads",
    "暂无已上传文件"
  ],
  [
    "This undo action will not make any code changes.",
    "此撤销操作不会进行任何代码更改。"
  ],
  [
    "Microphone access is blocked by your operating system. Grant microphone permission in System Settings and try again.",
    "操作系统已阻止访问麦克风。请在“系统设置”中授予麦克风权限，然后重试。"
  ],
  [
    "Clear cookies and site data",
    "清除 Cookie 和网站数据"
  ],
  [
    "Show details (i)",
    "显示详情 (i)"
  ],
  [
    "Press keys...",
    "请按键…"
  ],
  [
    "Custom Order",
    "自定义排序"
  ],
  [
    "Auto (detected)",
    "自动（已检测）"
  ],
  [
    "Close invitations popover",
    "关闭邀请弹窗"
  ],
  [
    "All Files",
    "所有文件"
  ],
  [
    "Granted",
    "已授予"
  ],
  [
    "Toggle Terminal",
    "切换终端"
  ],
  [
    "Show Less",
    "收起"
  ],
  [
    "No Workspace",
    "无工作区"
  ],
  [
    "Failed to read file content",
    "未能读取文件内容"
  ],
  [
    "What did you like about this call? (optional)",
    "您喜欢此通话的哪些方面？（可选）"
  ],
  [
    "Failed to load audio",
    "音频加载失败"
  ],
  [
    "App view for tool",
    "工具的应用视图"
  ],
  [
    "Executor Model",
    "执行器模型"
  ],
  [
    "Ask about your code or any topic, get clear answers.",
    "围绕您的代码或任何主题提问，即可获得清晰解答。"
  ],
  [
    "Renamed",
    "已重命名"
  ],
  [
    "Empty message",
    "空消息"
  ],
  [
    "Copy full URL to clipboard",
    "将完整 URL 复制到剪贴板"
  ],
  [
    "Waiting for attachments to finish uploading…",
    "正在等待附件上传完成…"
  ],
  [
    "Search Settings",
    "搜索设置项"
  ],
  [
    "Blocked external navigation",
    "已阻止外部导航"
  ],
  [
    "Fires after a tool step completes.",
    "在工具步骤完成后触发。"
  ],
  [
    "Switched to Manual Order",
    "已切换为手动排序"
  ],
  [
    "Invalid notebook JSON.",
    "Notebook JSON 无效。"
  ],
  [
    "No apps connected yet. Connect one from Marketplace.",
    "尚未连接任何应用。请从插件市场连接应用。"
  ],
  [
    "Using system default microphone.",
    "正在使用系统默认麦克风。"
  ],
  [
    "MCP Install Error:",
    "MCP 安装错误："
  ],
  [
    "No plugins available",
    "暂无可用插件"
  ],
  [
    "Pay only for the tokens you use, billed through Gemini platform.",
    "仅按实际使用的 token 付费，通过 Gemini 平台结算。"
  ],
  [
    "Input",
    "输入"
  ],
  [
    "Show how full the context window is next to the send button. Click it for a breakdown and to see your model quota.",
    "在发送按钮旁显示上下文窗口的占用情况。点击即可查看明细和模型配额。"
  ],
  [
    "Add site",
    "添加网站"
  ],
  [
    "Stage and amend all changes into the current commit. This commit is already pushed; amending will require a force push.",
    "暂存所有更改并将其修正到当前提交中。此提交已推送；修正后需要强制推送。"
  ],
  [
    "Create a project first.",
    "请先创建项目。"
  ],
  [
    "Close details",
    "关闭详细信息"
  ],
  [
    "Google Search",
    "Google 搜索"
  ],
  [
    "Loading older messages…",
    "正在加载较早的消息…"
  ],
  [
    "When enabled, the values below replace the auto-detected OS, host, and user type used for feature gating.",
    "启用后，下方的值将替换用于功能控制的自动检测操作系统、宿主环境和用户类型。"
  ],
  [
    "Waiting to confirm a sensitive action",
    "等待确认敏感操作"
  ],
  [
    "Type to search file contents",
    "输入内容即可搜索文件内容"
  ],
  [
    "Screenshot",
    "截图"
  ],
  [
    "Included with plugin",
    "插件附带的权限"
  ],
  [
    "This page is taking longer than expected to load, or it may be blocking embedded views (via X-Frame-Options or CSP).",
    "此网页的加载时间超出预期，或者可能阻止嵌入式视图（通过 X-Frame-Options 或 CSP）。"
  ],
  [
    "Sign in to finish setting up this plugin.",
    "请登录以完成此插件的设置。"
  ],
  [
    "Loading conversations...",
    "正在加载对话…"
  ],
  [
    "Authentication Required",
    "需要身份验证"
  ],
  [
    "Resume it to browse workspace files.",
    "请恢复环境以浏览工作区文件。"
  ],
  [
    "Starting...",
    "正在启动…"
  ],
  [
    "Events",
    "事件"
  ],
  [
    "Use Regular Expression (.*)",
    "使用正则表达式 (.*)"
  ],
  [
    "Mark This Conversation as Unread",
    "将此对话标记为未读"
  ],
  [
    "Opens the New Conversation screen for this workspace",
    "打开此工作区的“新建对话”界面"
  ],
  [
    "Added plugins are available on your next message and sync with Antigravity app.",
    "已添加的插件将在您的下一条消息中可用，并与 Antigravity 应用同步。"
  ],
  [
    "The selected project can't be found. Pick another project from the project selector to send.",
    "找不到所选项目。请从项目选择器中选择其他项目后再发送。"
  ],
  [
    "Continue in New Workspace",
    "在新工作区中继续"
  ],
  [
    "The list of remote devices is not available right now. Devices may still be connected.",
    "远程设备列表当前不可用。设备可能仍处于连接状态。"
  ],
  [
    "Fork in Current Folder",
    "在当前文件夹中 Fork"
  ],
  [
    "API key saved.",
    "API 密钥已保存。"
  ],
  [
    "Run commands in sandbox; ask before sensitive operations.",
    "在沙箱中运行命令；执行敏感操作前先询问。"
  ],
  [
    "Refresh models",
    "刷新模型"
  ],
  [
    "Finalizing...",
    "正在完成…"
  ],
  [
    "This site took too long to respond.",
    "此网站的响应时间过长。"
  ],
  [
    "Process exited with an error",
    "进程因错误退出"
  ],
  [
    "You still have at least 20% quota remaining. Unused quota won't carry over.",
    "您至少还剩 20% 的配额。未使用的配额不会结转。"
  ],
  [
    "Uploading...",
    "正在上传…"
  ],
  [
    "Having trouble? Let us know",
    "遇到问题？请告诉我们"
  ],
  [
    "Send Message",
    "发送消息"
  ],
  [
    "Save Comment",
    "保存评论"
  ],
  [
    "Too many requests, please try again in a bit!",
    "请求次数过多，请稍后重试。"
  ],
  [
    "Failed to Amend",
    "未能修正"
  ],
  [
    "Locked while grouped by Status",
    "按“状态”分组时已锁定"
  ],
  [
    "Cookies and other site data",
    "Cookie 和其他网站数据"
  ],
  [
    "Amend",
    "修正"
  ],
  [
    "Paste key",
    "粘贴密钥"
  ],
  [
    "MCP Restart Error:",
    "MCP 重启错误："
  ],
  [
    "Advanced (Git ref, sparse paths)",
    "高级（Git 引用、稀疏路径）"
  ],
  [
    "Remove policy",
    "移除策略"
  ],
  [
    "Search projects...",
    "搜索项目…"
  ],
  [
    "Conversation link",
    "对话链接"
  ],
  [
    "Automatically reproduce bugs, trace causes, test fixes.",
    "自动复现错误、追溯原因并测试修复方案。"
  ],
  [
    "New Terminal Tab",
    "新建终端标签页"
  ],
  [
    "Failed to save API key. Please try again.",
    "未能保存 API 密钥。请重试。"
  ],
  [
    "Select Theme",
    "选择主题"
  ],
  [
    "Clear visited URLs and autocomplete suggestions from the built-in browser.",
    "清除内置浏览器中访问过的 URL 和自动补全建议。"
  ],
  [
    "Extracted DOM elements",
    "已提取 DOM 元素"
  ],
  [
    "Could not verify app identity",
    "无法验证应用身份"
  ],
  [
    "e.g., /path/to/file",
    "例如：/path/to/file"
  ],
  [
    "Auto (Default)",
    "自动（默认）"
  ],
  [
    "Queue Message",
    "将消息加入队列"
  ],
  [
    "Starting the conversation…",
    "正在发起对话…"
  ],
  [
    "Search for commands...",
    "搜索命令…"
  ],
  [
    "Upload to Remote",
    "上传到 Remote"
  ],
  [
    "This page wants to connect to a USB device",
    "此页面请求连接到 USB 设备"
  ],
  [
    "This skill came from the marketplace, so you can add it again whenever you need it.",
    "此 skill 来自插件市场，因此您可以随时重新添加。"
  ],
  [
    "Couldn't trust this project. Try again.",
    "无法信任此项目。请重试。"
  ],
  [
    "Delete comment",
    "删除评论"
  ],
  [
    "Confirmation",
    "确认"
  ],
  [
    "Project Folders",
    "项目文件夹"
  ],
  [
    "Synced",
    "已同步"
  ],
  [
    "Failed to attach file",
    "未能附加文件"
  ],
  [
    "Creating the forked conversation...",
    "正在创建 Fork 对话…"
  ],
  [
    "Browser task still running…",
    "浏览器任务仍在运行…"
  ],
  [
    "Copy output",
    "复制输出"
  ],
  [
    "Loading computer steps…",
    "正在加载电脑步骤…"
  ],
  [
    "Issue actions",
    "Issue 操作"
  ],
  [
    "There was an unexpected issue setting up your account.",
    "设置您的账号时出现意外问题。"
  ],
  [
    "Plan upgrade required",
    "需要升级方案"
  ],
  [
    "Simulated Key Press in Browser",
    "已在浏览器中模拟按键"
  ],
  [
    "Log in to use the agent",
    "请登录以使用智能体"
  ],
  [
    "Agent settings and permissions for conversations outside of workspaces.",
    "工作区外对话的智能体设置和权限。"
  ],
  [
    "Enter a name for each header.",
    "请为每个标头输入名称。"
  ],
  [
    "Pinned",
    "已固定"
  ],
  [
    "Task completed",
    "任务已完成"
  ],
  [
    "Today",
    "今天"
  ],
  [
    "Accept an invitation to add the shared agent to your sidebar.",
    "接受邀请，即可将共享智能体添加到边栏。"
  ],
  [
    "Tell us anything else here (optional)",
    "请在此补充其他反馈（可选）"
  ],
  [
    "Telemetry will be disabled for this conversation; click to enable.",
    "将为此对话停用遥测；点击即可启用。"
  ],
  [
    "Pressing Space",
    "正在按下空格键"
  ],
  [
    "Unsandboxed commands",
    "沙箱外命令"
  ],
  [
    "This site refused to connect.",
    "此网站拒绝了我们的连接请求。"
  ],
  [
    "Couldn't archive conversation",
    "无法归档对话"
  ],
  [
    "Search workspace folders",
    "搜索工作区文件夹"
  ],
  [
    "Search past worktrees...",
    "搜索以往工作树…"
  ],
  [
    "Too slow",
    "响应太慢"
  ],
  [
    "Antigravity Interactive HTML",
    "Antigravity 交互式 HTML"
  ],
  [
    "Error while analyzing directory",
    "分析目录时出错"
  ],
  [
    "Currently installed",
    "当前已安装"
  ],
  [
    "Create a Plugin with the Agent",
    "使用智能体创建插件"
  ],
  [
    "Search conversations, commands, and settings...",
    "搜索对话、命令和设置…"
  ],
  [
    "Simplified interface for research, writing, and everyday tasks.",
    "用于研究、写作和日常任务的简化界面。"
  ],
  [
    "Subscription",
    "订阅"
  ],
  [
    "Time",
    "时间"
  ],
  [
    "Could not create project",
    "无法创建项目"
  ],
  [
    "Fit to Width",
    "适合宽度"
  ],
  [
    "Subtitle",
    "副标题"
  ],
  [
    "Comment on the plan before your agent starts, and get a walkthrough when it finishes.",
    "在智能体开始前对计划发表评论，并在完成后获取变更回顾。"
  ],
  [
    "Directories",
    "目录"
  ],
  [
    "Sparse paths",
    "稀疏路径"
  ],
  [
    "Tool arguments",
    "工具参数"
  ],
  [
    "Needs review",
    "需要检查"
  ],
  [
    "Authorization code sign-in is unavailable in this version.",
    "授权码登录在此版本中不可用。"
  ],
  [
    "Needs re-auth",
    "需要重新验证"
  ],
  [
    "Microphone silent",
    "麦克风无音频"
  ],
  [
    "Failed to clone project locally",
    "未能在本地克隆项目"
  ],
  [
    "Start Voice Recording",
    "开始录音"
  ],
  [
    "Audio player",
    "音频播放器"
  ],
  [
    "Close split view and go to forked conversation",
    "关闭分屏视图并转到 Fork 后的对话"
  ],
  [
    "Error sending termination request to command",
    "向命令发送终止请求时出错"
  ],
  [
    "e.g. ci.yml,deploy.yml or *",
    "例如 ci.yml,deploy.yml 或 *"
  ],
  [
    "Loading Hosts…",
    "正在加载主机…"
  ],
  [
    "Toggle sidebar",
    "显示/隐藏边栏"
  ],
  [
    "New project",
    "新建项目"
  ],
  [
    "Starting computer…",
    "正在启动电脑…"
  ],
  [
    "Earlier",
    "更早"
  ],
  [
    "Video",
    "视频"
  ],
  [
    "OAuth client",
    "OAuth 客户端"
  ],
  [
    "Marketing emails",
    "营销电子邮件"
  ],
  [
    "No saved app permissions.",
    "暂无保存的应用权限。"
  ],
  [
    "These servers need you to sign in before the agent can use their tools.",
    "这些服务器需要您先登录，智能体才能使用其工具。"
  ],
  [
    "Grand Total",
    "总计"
  ],
  [
    "Aborted",
    "已中止"
  ],
  [
    "Danger Zone",
    "危险操作"
  ],
  [
    "Allow write access to this path?",
    "允许写入此路径？"
  ],
  [
    "Cannot revert a message sent while the agent was running",
    "无法还原智能体运行时发送的消息"
  ],
  [
    "One-time link — don't share in chat",
    "一次性链接：请勿在聊天中分享"
  ],
  [
    "Search settings...",
    "搜索设置…"
  ],
  [
    "Enable notifications for agent",
    "启用智能体通知"
  ],
  [
    "A workspace with this name already exists.",
    "已存在使用此名称的工作区。"
  ],
  [
    "Enable Overages",
    "启用超额用量"
  ],
  [
    "A chunk is a section of the page. Long pages are chunked so that only the sections that are relevant to your query are read.",
    "分块是指页面的一部分。系统会对较长的页面进行分块，以便仅读取与您的查询相关的部分。"
  ],
  [
    "No matching resources found.",
    "未找到匹配的资源。"
  ],
  [
    "Export Artifact",
    "导出产物"
  ],
  [
    "Browser actions",
    "浏览器操作"
  ],
  [
    "Returned conversation to Inbox",
    "已将对话移回收件箱"
  ],
  [
    "Cleared built-in browser data",
    "已清除内置浏览器数据"
  ],
  [
    "Secret value is required.",
    "密钥值不能为空。"
  ],
  [
    "Worktrees are not available for this project",
    "工作树不适用于此项目"
  ],
  [
    "Forked conversation",
    "Fork 对话"
  ],
  [
    "Pending",
    "启动中"
  ],
  [
    "Fullscreen (f)",
    "全屏 (f)"
  ],
  [
    "Pin conversation",
    "固定对话"
  ],
  [
    "Command:",
    "命令："
  ],
  [
    "Loaded older messages",
    "已加载较早的消息"
  ],
  [
    "A project with this name already exists.",
    "已存在使用此名称的项目。"
  ],
  [
    "Allow cloud conversations to access this device",
    "允许云端对话访问此设备"
  ],
  [
    "Mouse button pressed",
    "已按下鼠标按钮"
  ],
  [
    "Reading page",
    "正在读取网页"
  ],
  [
    "Could not reset quota right now. Please try again in a moment.",
    "当前无法重置配额。请稍后重试。"
  ],
  [
    "Zoom out",
    "缩小"
  ],
  [
    "Native audio dictation",
    "原生音频听写"
  ],
  [
    "Computer app access",
    "电脑应用访问权限"
  ],
  [
    "Open Link in New Tab",
    "在新标签页中打开链接"
  ],
  [
    "Reset all shortcuts to defaults",
    "将所有快捷键重置为默认设置"
  ],
  [
    "Edit title",
    "编辑标题"
  ],
  [
    "Replace the default browser right-click menu with quick actions.",
    "将浏览器的默认右键菜单替换为快捷操作。"
  ],
  [
    "Fires before the model is called.",
    "在调用模型前触发。"
  ],
  [
    "Failed to load plugins",
    "未能加载插件"
  ],
  [
    "PDF viewer",
    "PDF 查看器"
  ],
  [
    "Pay-as-you-go usage is not enabled for your organization. Turn on pay-as-you-go billing or ask your admin to continue.",
    "您的组织未启用随用随付用量。请开启随用随付结算或联系管理员以继续。"
  ],
  [
    "Antigravity would like to use the browser.",
    "Antigravity 想要使用浏览器。"
  ],
  [
    "Running command",
    "正在运行命令"
  ],
  [
    "Request failed",
    "请求失败"
  ],
  [
    "Selected dictation languages",
    "已选择的听写语言"
  ],
  [
    "Enter API key",
    "请输入 API 密钥"
  ],
  [
    "Instead of queueing, try asking the agent to do something after the current task.",
    "与其排队等待，不妨试试让智能体在当前任务完成后再执行后续操作。"
  ],
  [
    "View network request",
    "查看网络请求"
  ],
  [
    "Something else (optional)",
    "其他（可选）"
  ],
  [
    "Recent chats",
    "近期对话"
  ],
  [
    "Provisioning",
    "正在预配"
  ],
  [
    "Select an option...",
    "选择选项…"
  ],
  [
    "Paid Pro",
    "付费 Pro"
  ],
  [
    "Worktree branch",
    "工作树分支"
  ],
  [
    "Please fill out all required values to continue.",
    "请填写所有必填值以继续。"
  ],
  [
    "Edit Model",
    "编辑模型"
  ],
  [
    "Waiting for app identity verification",
    "正在等待应用身份验证"
  ],
  [
    "Media actions",
    "媒体操作"
  ],
  [
    "Rejected sending input to command",
    "已拒绝向命令发送输入"
  ],
  [
    "Scrolled up in Browser",
    "已在浏览器中向上滚动"
  ],
  [
    "Save Video",
    "保存视频"
  ],
  [
    "Zoom in",
    "放大"
  ],
  [
    "Table of contents",
    "目录"
  ],
  [
    "After",
    "修改后"
  ],
  [
    "Select a folder.",
    "选择文件夹。"
  ],
  [
    "Runs in",
    "运行对话"
  ],
  [
    "No hosts in ~/.ssh/config yet",
    "~/.ssh/config 中尚无主机"
  ],
  [
    "Automation credentials expired",
    "自动化凭据已过期"
  ],
  [
    "Search by name or identity…",
    "按名称或身份搜索…"
  ],
  [
    "Untrust",
    "取消信任"
  ],
  [
    "Add & apply",
    "添加并应用"
  ],
  [
    "Enter device name...",
    "输入设备名称…"
  ],
  [
    "Speech recognition service is failing, and the current model doesn't support direct audio file input.",
    "语音识别服务出现故障，且当前模型不支持直接输入音频文件。"
  ],
  [
    "Refreshed Browser page",
    "已刷新浏览器页面"
  ],
  [
    "Google Sheet",
    "Google 表格"
  ],
  [
    "Pin / Unpin Conversation",
    "固定/取消固定对话"
  ],
  [
    "Error occurred during import.",
    "导入时出错。"
  ],
  [
    "Your previous manual workspace order was replaced.",
    "已替换您之前的工作区手动排序。"
  ],
  [
    "Trouble signing in? Enter authorization code",
    "登录遇到问题？输入授权码"
  ],
  [
    "Your Chrome tabs",
    "您的 Chrome 标签页"
  ],
  [
    "Not trusted",
    "不受信任"
  ],
  [
    "Blocked by organization policy",
    "已被组织政策阻止"
  ],
  [
    "Copied sign-in link to clipboard",
    "已将登录链接复制到剪贴板"
  ],
  [
    "Your usage is billed through your organization's pay-as-you-go AI credits managed by your administrator. Contact your administrator for usage and billing details.",
    "您的用量将通过由管理员管理的组织随用随付 AI 点数进行结算。如需了解用量和结算详情，请联系您的管理员。"
  ],
  [
    "Jump to Next Prompt",
    "跳转到下一个提示"
  ],
  [
    "Connect a tool that isn't in the store, like your company's own software or a server you're building.",
    "连接商店中没有的工具，例如您公司的自有软件或您正在构建的服务器。"
  ],
  [
    "Cannot revert this message",
    "无法还原此消息"
  ],
  [
    "Creating git worktree for the forked conversation...",
    "正在为 Fork 的对话创建 Git 工作树…"
  ],
  [
    "Bookmarking",
    "正在添加书签："
  ],
  [
    "Enter a valid URL that starts with https://",
    "请输入以 https:// 开头的有效 URL"
  ],
  [
    "Workflow",
    "工作流"
  ],
  [
    "Failed to delete workspace",
    "未能删除工作区"
  ],
  [
    "You're all caught up",
    "已全部处理完毕"
  ],
  [
    "Open a Desktop Hub window on your host machine to stream and control built-in browser tabs.",
    "请在您的主机上打开桌面中心窗口，以流式传输和控制内置浏览器标签页。"
  ],
  [
    "Edit project name",
    "修改项目名称"
  ],
  [
    "Unmute (m)",
    "取消静音 (m)"
  ],
  [
    "No token data available.",
    "暂无 token 数据。"
  ],
  [
    "Choose where links open by default when clicked.",
    "选择点击链接时默认在何处打开。"
  ],
  [
    "Enter [user@]host[:port], or pick a host from your SSH config. Then create the project in its window.",
    "输入 [user@]host[:port]，或从 SSH 配置中选择主机，然后在该主机的窗口中创建项目。"
  ],
  [
    "Migrate with Agent",
    "使用智能体迁移"
  ],
  [
    "Path unavailable",
    "路径不可用"
  ],
  [
    "Conversation Archived",
    "对话已归档"
  ],
  [
    "Verification required",
    "需要验证"
  ],
  [
    "New models have been enabled for you!",
    "已为您启用新模型！"
  ],
  [
    "Background tasks and terminals agents left running, across all conversations.",
    "所有对话中由智能体留下并仍在运行的后台任务和终端。"
  ],
  [
    "See plans",
    "查看方案"
  ],
  [
    "Give each Best of N fork its own clone of your Git repository instead of a copy-on-write overlay. Each fork is then a real repository, so commits it makes are kept when you choose it as the winner. Forks take longer to create, and the wait grows with the size of your repository.",
    "为每个 Best of N Fork 提供独立的 Git 代码库克隆，而不是写时复制叠加层。这样一来，每个 Fork 都是真正的代码库，因此当您将其选为胜出方案时，其中所做的提交都会保留下来。创建 Fork 耗时更长，且等待时间会随着代码库大小的增加而延长。"
  ],
  [
    "Remove resource",
    "移除资源"
  ],
  [
    "Move to Project",
    "移动到项目"
  ],
  [
    "No message text",
    "无消息文本"
  ],
  [
    "Command",
    "命令"
  ],
  [
    "Agent: unnamed",
    "智能体：未命名"
  ],
  [
    "High",
    "高"
  ],
  [
    "Third-Party Models",
    "第三方模型"
  ],
  [
    "Reset to preset",
    "重置为预设"
  ],
  [
    "Upgrade for highest rate limits",
    "升级即可获享最高速率限制"
  ],
  [
    "This plugin may be uninstalled, disabled, or unavailable in your current conversation.",
    "此插件可能已卸载、已停用，或在当前对话中不可用。"
  ],
  [
    "Fewer than 100 users",
    "少于 100 位用户"
  ],
  [
    "Sign-in is currently unavailable.",
    "目前无法登录。"
  ],
  [
    "Build with Google",
    "借助 Google 进行构建"
  ],
  [
    "Failed to save configuration.",
    "未能保存配置。"
  ],
  [
    "Select or enter a workspace URI",
    "选择或输入工作区 URI"
  ],
  [
    "Please list the steps to reproduce the issue",
    "请列出重现该问题的步骤"
  ],
  [
    "Cancel (Ctrl+D)",
    "取消 (Ctrl+D)"
  ],
  [
    "No resources available",
    "没有可用的资源"
  ],
  [
    "Browsing data",
    "浏览数据"
  ],
  [
    "Feeds",
    "动态"
  ],
  [
    "Your quota for this model has been reached. Switch to another available model to continue.",
    "您使用此模型的配额已用完。请切换到其他可用模型以继续。"
  ],
  [
    "Applies to /btw and messages sent after this turn",
    "适用于 /btw 和此轮次之后发送的消息"
  ],
  [
    "Configure allowed and denied URLs for the browser subagent. It runs in the built-in browser, so no separate browser install is needed.",
    "为浏览器子智能体配置允许和拒绝的 URL。它在内置浏览器中运行，因此无需单独安装浏览器。"
  ],
  [
    "Proceed Anyway",
    "仍然继续"
  ],
  [
    "No internet. Agent features may not work.",
    "无网络连接。智能体功能可能无法正常使用。"
  ],
  [
    "Copy Workspace Name",
    "复制工作区名称"
  ],
  [
    "Edit Comment",
    "编辑评论"
  ],
  [
    "Last Activity",
    "最近活动"
  ],
  [
    "Show Automations",
    "显示自动化"
  ],
  [
    "Work in Google3. Create conversations in new and existing workspaces.",
    "在 Google3 中工作。在新建和现有工作区中创建对话。"
  ],
  [
    "All agents",
    "所有智能体"
  ],
  [
    "Inherits your Global Permissions when working in these conversations.",
    "在这些对话中工作时继承您的全局权限。"
  ],
  [
    "Configure the agent's visual theme and display preferences.",
    "配置智能体的视觉主题和显示偏好设置。"
  ],
  [
    "Mention Page",
    "提及页面"
  ],
  [
    "Could not start the plugin panel.",
    "无法启动插件面板。"
  ],
  [
    "No commits to push",
    "没有可推送的提交"
  ],
  [
    "Your organization is out of prepaid credits. Add credits or ask your admin to continue.",
    "您的组织预付点数已用完。请添加点数或联系管理员以继续。"
  ],
  [
    "Command execution",
    "命令执行"
  ],
  [
    "Disabled. Open the plugin page to finish setup.",
    "已停用。请打开插件页面以完成设置。"
  ],
  [
    "This action can’t be allowed.",
    "无法允许此操作。"
  ],
  [
    "Moving Mouse in Browser",
    "正在浏览器中移动鼠标"
  ],
  [
    "Enter automation name...",
    "请输入自动化任务名称…"
  ],
  [
    "Workspace deleted",
    "工作区已删除"
  ],
  [
    "Chrome on the machine you are controlling is not accepting remote debugging. Complete these steps on that machine, not in this tab:",
    "您正在控制的计算机上的 Chrome 未接受远程调试连接。请在该计算机（而非此标签页）上完成以下步骤："
  ],
  [
    "Add inline comment",
    "添加行内评论"
  ],
  [
    "Paste secret key (hidden after saving)",
    "粘贴密钥（保存后将隐藏）"
  ],
  [
    "Focus this tile",
    "聚焦此磁贴"
  ],
  [
    "Custom Flags",
    "自定义标志"
  ],
  [
    "Run cleared",
    "已清除运行记录"
  ],
  [
    "Rename This Conversation",
    "重命名此对话"
  ],
  [
    "Stopping...",
    "正在停止…"
  ],
  [
    "System default app",
    "系统默认应用"
  ],
  [
    "Added plugins are available in new conversations",
    "已添加的插件将在新对话中可用"
  ],
  [
    "JSON attachment",
    "JSON 附件"
  ],
  [
    "Failed to move conversation",
    "未能移动对话"
  ],
  [
    "Error viewing file",
    "查看文件时出错"
  ],
  [
    "Clicked element in Browser",
    "已在浏览器中点击元素"
  ],
  [
    "Close project invitations popover",
    "关闭项目邀请弹窗"
  ],
  [
    "Couldn't connect",
    "无法连接"
  ],
  [
    "All terminal commands require review. The agent can read or write to any file in the machine.",
    "所有终端命令都需要审查。智能体可以读取或写入机器上的任意文件。"
  ],
  [
    "Could not scan local configurations. Try again.",
    "无法扫描本地配置。请重试。"
  ],
  [
    "Scrolled in Browser",
    "已在浏览器中滚动"
  ],
  [
    "Open the change",
    "打开更改"
  ],
  [
    "Maximum number of attachments reached",
    "已达到附件数量上限"
  ],
  [
    "Microphone access for this SSH host wasn't allowed.",
    "此 SSH 主机的麦克风访问权限未获允许。"
  ],
  [
    "Error Details:",
    "错误详情："
  ],
  [
    "Failed to render math",
    "未能渲染数学公式"
  ],
  [
    "Quote Selection",
    "引用所选内容"
  ],
  [
    "Select Workspace",
    "选择工作区"
  ],
  [
    "Workspace archived",
    "工作区已归档"
  ],
  [
    "Failed to restore conversation",
    "未能恢复对话"
  ],
  [
    "Project already exists",
    "项目已存在"
  ],
  [
    "Telemetry is disabled in Settings",
    "已在“设置”中停用遥测"
  ],
  [
    "Browser tools run on the SSH host this window is connected to, and Chrome there isn't accepting remote debugging. Complete these steps on the SSH host, not on this computer:",
    "浏览器工具在此窗口连接的 SSH 主机上运行，而该主机上的 Chrome 未接受远程调试连接。请在该 SSH 主机（而非此计算机）上完成以下步骤："
  ],
  [
    "Paste new key",
    "粘贴新密钥"
  ],
  [
    "Design Doc",
    "设计文档"
  ],
  [
    "Loading token usage...",
    "正在加载 token 使用情况…"
  ],
  [
    "Copy version details",
    "复制版本详情"
  ],
  [
    "Image dimensions exceed the maximum transcode limit",
    "图片尺寸超出最大转码限制"
  ],
  [
    "Started from the main conversation",
    "从主对话发起"
  ],
  [
    "Change schedule",
    "更改时间表"
  ],
  [
    "Environment variables",
    "环境变量"
  ],
  [
    "Keybinding Scheme",
    "按键绑定方案"
  ],
  [
    "Started during the subagent conversation. Show in subagent conversation",
    "在子智能体对话期间发起。在子智能体对话中查看"
  ],
  [
    "Continue in Current Workspace",
    "在当前工作区中继续"
  ],
  [
    "Repo default",
    "代码库默认分支"
  ],
  [
    "Add schedule",
    "添加时间表"
  ],
  [
    "Keeps working in this folder. Nothing is copied.",
    "继续在此文件夹中工作。不会复制任何内容。"
  ],
  [
    "Reason for opting out",
    "停用原因"
  ],
  [
    "Toggle this on to allow creating new pull requests.",
    "开启此开关即可允许创建新 Pull Request。"
  ],
  [
    "Delete Skill",
    "删除 Skill"
  ],
  [
    "No access",
    "无访问权限"
  ],
  [
    "Queued messages updated before reorder completed",
    "顺序调整完成前，排队消息已更新"
  ],
  [
    "Uncommitted",
    "未提交的更改"
  ],
  [
    "Cancel Sending Message",
    "取消发送消息"
  ],
  [
    "Checking Chrome profiles...",
    "正在检查 Chrome 配置文件…"
  ],
  [
    "Remote computer setting",
    "远程电脑设置"
  ],
  [
    "Describe your changes",
    "描述您的更改"
  ],
  [
    "Recently opened",
    "最近打开的文件"
  ],
  [
    "Bookmarked",
    "已添加书签："
  ],
  [
    "Process Error",
    "进程错误"
  ],
  [
    "Attach a screenshot (optional)",
    "附加屏幕截图（可选）"
  ],
  [
    "Try Again",
    "重试"
  ],
  [
    "Failed to upload HTML artifact to Drive",
    "未能将 HTML 产物上传到 Drive"
  ],
  [
    "Commit message cannot be empty",
    "提交消息不能为空"
  ],
  [
    "Previous 10-digit code was replaced. Earlier unused QR links stay valid until they expire.",
    "已替换之前的 10 位配对码。此前未使用的二维码链接在过期前仍有效。"
  ],
  [
    "Documents",
    "文档"
  ],
  [
    "Thinking effort",
    "思考力度"
  ],
  [
    "Ask a side question without interrupting the main conversation",
    "在不打断主对话的情况下发起支线提问"
  ],
  [
    "Fetched network request",
    "已获取网络请求"
  ],
  [
    "Agent settings and permissions for conversations outside of projects.",
    "项目外对话的智能体设置和权限。"
  ],
  [
    "Failed to Commit",
    "未能提交"
  ],
  [
    "Gemini Models",
    "Gemini 模型"
  ],
  [
    "Copy error messages",
    "复制错误消息"
  ],
  [
    "Loading hosts…",
    "正在加载主机…"
  ],
  [
    "SSH Host…",
    "SSH 主机…"
  ],
  [
    "Close Other Tabs",
    "关闭其他标签页"
  ],
  [
    "Couldn't load your SSH hosts. You can still type one.",
    "无法加载 SSH 主机。你仍可手动输入。"
  ],
  [
    "Quick switch",
    "快速切换"
  ],
  [
    "Workspace Folders",
    "工作区文件夹"
  ],
  [
    "Plugin panel is unavailable.",
    "插件面板不可用。"
  ],
  [
    "Copy the folder elsewhere first if you might want it back.",
    "如果日后可能需要恢复，请先将该文件夹复制到其他位置。"
  ],
  [
    "No sites have cookies in the built-in browser.",
    "内置浏览器中没有任何网站的 Cookie。"
  ],
  [
    "Agent execution failed.",
    "智能体执行失败。"
  ],
  [
    "Couldn't unpin conversation",
    "无法取消固定对话"
  ],
  [
    "Run error",
    "运行错误"
  ],
  [
    "Made things up",
    "编造信息"
  ],
  [
    "Pinned Conversations",
    "已固定的对话"
  ],
  [
    "Confirming this undo action will make the following changes:",
    "确认此撤销操作将执行以下更改："
  ],
  [
    "Used as this server's ID in mcp_config.json, in lowercase with hyphens (for example, \"My Server\" becomes \"my-server\").",
    "在 mcp_config.json 中用作此服务器的 ID，采用带连字符的小写格式（例如，“My Server”会变为“my-server”）。"
  ],
  [
    "Generating commit message...",
    "正在生成提交消息…"
  ],
  [
    "Secret value",
    "密钥值"
  ],
  [
    "Model Summarization Failed",
    "模型摘要生成失败"
  ],
  [
    "Lost connection to the remote instance. Please wait a minute or refresh the page.",
    "与远程实例的连接已断开。请稍等片刻或刷新页面。"
  ],
  [
    "Resuming environment to load media",
    "正在恢复环境以加载媒体"
  ],
  [
    "Migrate your stuff?",
    "要迁移您的内容吗？"
  ],
  [
    "Enable & apply",
    "启用并应用"
  ],
  [
    "Use",
    "使用"
  ],
  [
    "Next week",
    "下周"
  ],
  [
    "Fork in New Sandbox",
    "在新沙箱中 Fork"
  ],
  [
    "This Conversation",
    "此对话"
  ],
  [
    "Updating...",
    "正在更新…"
  ],
  [
    "Refill your Gemini limits to 100%. The soonest-expiring reset is used first.",
    "将您的 Gemini 用量限额恢复至 100%。系统会优先使用最快过期的重置。"
  ],
  [
    "The Orchestrator's own planner",
    "编排器自带规划器"
  ],
  [
    "Chat Layout",
    "对话布局"
  ],
  [
    "Couldn't untrust this folder.",
    "无法取消信任此文件夹。"
  ],
  [
    "App permissions are unavailable right now.",
    "应用权限当前不可用。"
  ],
  [
    "Open Projects",
    "打开项目"
  ],
  [
    "You are logged in using environment credentials and cannot sign out from the application.",
    "您已使用环境凭据登录，无法在应用中退出账号。"
  ],
  [
    "Use regular expression",
    "使用正则表达式"
  ],
  [
    "Failed to reject browser interaction",
    "未能拒绝浏览器交互"
  ],
  [
    "Running processes are killed. This cannot be undone.",
    "系统会终止正在运行的进程。此操作无法撤销。"
  ],
  [
    "App identity check is taking longer than expected",
    "应用身份检查耗时超出预期"
  ],
  [
    "1 Draft",
    "1 份草稿"
  ],
  [
    "Message input",
    "消息输入框"
  ],
  [
    "VS Code keyboard shortcuts",
    "VS Code 键盘快捷键"
  ],
  [
    "Add trigger",
    "添加触发器"
  ],
  [
    "Going back",
    "正在后退"
  ],
  [
    "Available dictation languages",
    "可用听写语言"
  ],
  [
    "Files modified by the agent in this conversation",
    "智能体在此对话中修改的文件"
  ],
  [
    "Attaching logs requires an email address",
    "附加日志需要提供电子邮件地址"
  ],
  [
    "Server URL must start with https:// (for example, https://server.example.com/mcp).",
    "服务器 URL 必须以 https:// 开头（例如 https://server.example.com/mcp）。"
  ],
  [
    "Choose a Subscription",
    "选择订阅"
  ],
  [
    "Cancel download",
    "取消下载"
  ],
  [
    "Pressing key",
    "正在按下按键"
  ],
  [
    "Empty table",
    "表格为空"
  ],
  [
    "Remote Conversations",
    "远程对话"
  ],
  [
    "Uses your local files and tools. Schedules only.",
    "使用您的本地文件和工具。仅支持定时触发。"
  ],
  [
    "All plugins updated",
    "所有插件均已更新"
  ],
  [
    "Workspaces are not available for this project",
    "工作区不适用于此项目"
  ],
  [
    "Zoom final result",
    "放大最终结果"
  ],
  [
    "Save rule to always allow write access to this path?",
    "保存规则以始终允许写入此路径？"
  ],
  [
    "Next Match (Enter)",
    "下一个匹配项 (Enter)"
  ],
  [
    "Plugin disabled",
    "插件已停用"
  ],
  [
    "Failed to download Firebase skill.",
    "未能下载 Firebase skill。"
  ],
  [
    "Pick one of these themes under Preset in Settings > Appearance.",
    "在“设置 → 外观”的“预设”下选择以下任一主题。"
  ],
  [
    "Table exceeds 100 columns.",
    "表格超过 100 列。"
  ],
  [
    "Accept Step",
    "接受步骤"
  ],
  [
    "Not configured",
    "未配置"
  ],
  [
    "Medium",
    "中"
  ],
  [
    "Account connection was not completed.",
    "账号连接未完成。"
  ],
  [
    "What was off? Select any that apply (optional).",
    "哪里出了问题？请选择所有符合项（可选）。"
  ],
  [
    "new worktree",
    "新工作树"
  ],
  [
    "Search conversations, commands, settings, and code...",
    "搜索对话、命令、设置和代码…"
  ],
  [
    "Curated sets of plugins for common workflows and roles.",
    "适用于常见工作流和角色的精选插件合集。"
  ],
  [
    "Auto-Captured",
    "自动捕获"
  ],
  [
    "This request requires approval in the desktop app.",
    "此请求需要在桌面应用中批准。"
  ],
  [
    "Confirmation required to execute this step",
    "需要确认才能执行此步骤"
  ],
  [
    "10-digit pairing code",
    "10 位配对码"
  ],
  [
    "Microphone off in System Settings > Privacy & Security > Microphone.",
    "“系统设置 > 隐私与安全性 > 麦克风”中的麦克风权限已关闭。"
  ],
  [
    "Click to copy URL",
    "点击即可复制 URL"
  ],
  [
    "Its conversations appear when it reconnects.",
    "其对话会在重新连接后显示。"
  ],
  [
    "Mute Voice Speaker",
    "将语音扬声器静音"
  ],
  [
    "less than a minute",
    "不到 1 分钟"
  ],
  [
    "Definition:",
    "定义："
  ],
  [
    "More send options",
    "更多发送选项"
  ],
  [
    "Duplicate project name",
    "项目名称重复"
  ],
  [
    "A bash script run in your cloud environment after cloning repositories (or configure interactively in chat with /env-setup). Each conversation runs in its own isolated cloud environment and starts in the cloned repository directory when a single repository is attached.",
    "克隆代码库后在您的云端环境中运行的 bash 脚本（或在对话中使用 /env-setup 进行交互式配置）。每个对话都会在各自独立的云端环境中运行，并且在附加单个代码库时，会从克隆的代码库目录启动。"
  ],
  [
    "You’re in control",
    "由您控制"
  ],
  [
    "Your information (for example, passwords or credit card numbers) is private when it is sent to this site.",
    "您发送给这个网站的信息（例如密码或信用卡号）不会外泄。"
  ],
  [
    "Description",
    "说明"
  ],
  [
    "Source:",
    "来源："
  ],
  [
    "View plan",
    "查看计划"
  ],
  [
    "File name must be valid UTF-8",
    "文件名必须是有效的 UTF-8"
  ],
  [
    "No active terminals",
    "暂无活跃终端"
  ],
  [
    "Sent termination request to command",
    "已向命令发送终止请求"
  ],
  [
    "Grant create, update, or delete access to specific branches.",
    "授予对特定分支的创建、更新或删除权限。"
  ],
  [
    "Terminal commands",
    "终端命令"
  ],
  [
    "Select plan",
    "选择方案"
  ],
  [
    "Previous card",
    "上一张卡片"
  ],
  [
    "Cumulative Total",
    "累计总计"
  ],
  [
    "Marketplaces",
    "插件市场"
  ],
  [
    "Error while running command",
    "运行命令时出错"
  ],
  [
    "Available in Remote",
    "Remote 中可用"
  ],
  [
    "Focus Input",
    "聚焦输入框"
  ],
  [
    "Go to the machine you are controlling and quit Antigravity. It installs pending updates the next time it starts.",
    "前往您正在控制的机器并退出 Antigravity。该应用会在下次启动时安装待处理的更新。"
  ],
  [
    "Scheduled automation is running now.",
    "定时自动化正在运行。"
  ],
  [
    "Browser agents",
    "浏览器智能体"
  ],
  [
    "Client ID",
    "客户端 ID"
  ],
  [
    "Auto-updated",
    "已自动更新"
  ],
  [
    "Review hooks before installing",
    "安装前请检查 Hook"
  ],
  [
    "Sort By",
    "排序方式"
  ],
  [
    "Grant read access to workflow runs and allow dispatching workflows on specific files and refs.",
    "授予对工作流运行的读取权限，并允许在特定文件和引用上分派工作流。"
  ],
  [
    "Minimize Width",
    "最小化宽度"
  ],
  [
    "Toggle this on to enable read access on contents.",
    "开启此开关即可启用内容的读取权限。"
  ],
  [
    "Untrusted sidecar",
    "不受信任的 Sidecar"
  ],
  [
    "Skipping...",
    "正在跳过..."
  ],
  [
    "Dragged in Browser",
    "已在浏览器中拖动"
  ],
  [
    "Filters",
    "筛选条件"
  ],
  [
    "Set up remote automation in chat",
    "在对话中设置远程自动化任务"
  ],
  [
    "File Permissions",
    "文件权限"
  ],
  [
    "Window hidden for privacy",
    "为保护隐私已隐藏窗口"
  ],
  [
    "The environment is not running",
    "环境未运行"
  ],
  [
    "Preparing pairing code…",
    "正在准备配对码…"
  ],
  [
    "Clicking element in Browser",
    "正在浏览器中点击元素"
  ],
  [
    "The browser view is not available for this conversation",
    "此对话无法使用浏览器视图"
  ],
  [
    "Feedback is not available here",
    "反馈功能在此处不可用"
  ],
  [
    "Conversation limit reached",
    "已达到对话上限"
  ],
  [
    "Search conversations...",
    "搜索对话…"
  ],
  [
    "Media details",
    "媒体详情"
  ],
  [
    "Marked done",
    "已标记为完成"
  ],
  [
    "Enter your feedback here...",
    "请在此处输入您的反馈…"
  ],
  [
    "Loading plugin...",
    "正在加载插件…"
  ],
  [
    "Markdown view mode",
    "Markdown 视图模式"
  ],
  [
    "See more in Plugins",
    "在“插件”中查看更多"
  ],
  [
    "Delete agent",
    "删除智能体"
  ],
  [
    "Grant the selected actions on the listed pull request numbers — a comma-separated list like 1, 2, 3, or * for all.",
    "为列出的 Pull Request 编号授予所选操作权限：使用以逗号分隔的列表（例如 1, 2, 3），或使用 * 表示全部。"
  ],
  [
    "Loading hooks...",
    "正在加载 Hook…"
  ],
  [
    "Cache",
    "缓存"
  ],
  [
    "Failed precondition",
    "未满足前提条件"
  ],
  [
    "Removing bookmark",
    "正在移除书签："
  ],
  [
    "Open the desktop app to review and allow this action.",
    "打开桌面应用以审阅并允许此操作。"
  ],
  [
    "Some non-image binary content was truncated.",
    "部分非图片二进制内容已截断。"
  ],
  [
    "Next Page",
    "下一页"
  ],
  [
    "Add Context",
    "添加上下文"
  ],
  [
    "Chat",
    "对话"
  ],
  [
    "At least one host is required (comma-separated). Leaving this empty does not allow all hosts.",
    "必须提供至少一个主机（以逗号分隔）。留空并不表示允许所有主机。"
  ],
  [
    "Stop all",
    "全部停止"
  ],
  [
    "Query param",
    "查询参数"
  ],
  [
    "Explore the plugin marketplace",
    "探索插件市场"
  ],
  [
    "Copy code",
    "复制配对码"
  ],
  [
    "+ Add Hook",
    "+ 添加 Hook"
  ],
  [
    "Plugin configuration is missing a server URL variable.",
    "插件配置缺少服务器 URL 变量。"
  ],
  [
    "The certificate is not valid for this site.",
    "此证书对此网站无效。"
  ],
  [
    "Open any web app or dev server in an isolated browser tab shared with the agent.",
    "在与智能体共享的隔离浏览器标签页中打开任意 Web 应用或开发服务器。"
  ],
  [
    "Directory",
    "目录"
  ],
  [
    "Untracked",
    "未跟踪"
  ],
  [
    "Automatically prompt you to restart the app when a new update is available. When disabled, you can check for updates manually from the app menu.",
    "有新更新可用时，自动提示您重启应用。停用后，您可以从应用菜单手动检查更新。"
  ],
  [
    "Added plugins sync with Antigravity app.",
    "已添加的插件会与 Antigravity 应用同步。"
  ],
  [
    "Modify permissions for file, terminal, and MCP tools.",
    "修改文件、终端和 MCP 工具的权限。"
  ],
  [
    "Choose sites to sign into using your Chrome sessions. Nothing is selected until you choose it.",
    "请选择要使用您的 Chrome 会话登录的网站。在您选择之前，系统不会选中任何内容。"
  ],
  [
    "Loading licenses...",
    "正在加载许可证…"
  ],
  [
    "Failed to open MCP config file",
    "未能打开 MCP 配置文件"
  ],
  [
    "Screen reader mode",
    "屏幕阅读器模式"
  ],
  [
    "Resolve / Return to Inbox",
    "解决/移回收件箱"
  ],
  [
    "Describe what should run and when — the agent will ask any follow-up questions and configure the schedule for you.",
    "描述要运行的内容和时间，智能体会提出后续问题并为您配置时间表。"
  ],
  [
    "Rejected",
    "已拒绝"
  ],
  [
    "Analyzed content",
    "已分析内容"
  ],
  [
    "Error rendering playback",
    "渲染回放出错"
  ],
  [
    "Search sites...",
    "搜索网站…"
  ],
  [
    "Add Shortcut",
    "添加快捷键"
  ],
  [
    "Enter a side question after /btw",
    "请在 /btw 后输入附带问题"
  ],
  [
    "Control which apps the agent can use without asking. Password managers, web browsers, system authentication prompts, and Terminal are always blocked.",
    "控制智能体在无需询问的情况下可使用的应用。密码管理器、网页浏览器、系统身份验证提示和“终端”始终处于阻止状态。"
  ],
  [
    "Environment paused. Click to resume it and load the image.",
    "环境已暂停。点击即可恢复并加载图片。"
  ],
  [
    "Microphone off in Settings > Privacy & security > Microphone.",
    "“设置 > 隐私和安全性 > 麦克风”中的麦克风权限已关闭。"
  ],
  [
    "Enter Google Cloud Project Details",
    "输入 Google Cloud 项目详情"
  ],
  [
    "Browse MCP resources",
    "浏览 MCP 资源"
  ],
  [
    "Manage workspace folders.",
    "管理工作区文件夹。"
  ],
  [
    "e.g. App Environment",
    "例如：应用环境"
  ],
  [
    "Trusting applies from your next message.",
    "信任设置将从您的下一条消息起生效。"
  ],
  [
    "Telemetry is off for this conversation.",
    "此对话的遥测已关闭。"
  ],
  [
    "Logs",
    "日志"
  ],
  [
    "Type text",
    "输入文本"
  ],
  [
    "Contents",
    "内容"
  ],
  [
    "Generated image preview",
    "生成的图片预览"
  ],
  [
    "Other License",
    "其他许可"
  ],
  [
    "Added plugins are available on your next message",
    "已添加的插件将在您的下一条消息中可用"
  ],
  [
    "Cancel (⌃C)",
    "取消 (⌃C)"
  ],
  [
    "Close (Escape)",
    "关闭 (Esc)"
  ],
  [
    "Send feedback with your account",
    "使用您的账号发送反馈"
  ],
  [
    "Your Google AI Pro trial has lower rate limits and fewer models than paid Pro. You can upgrade to a paid Google AI Pro or Ultra plan for full access.",
    "您的 Google AI Pro 试用版与付费 Pro 相比，速率限制更低，可用模型也更少。您可以升级到付费 Google AI Pro 或 Ultra 方案，以获得完整访问权限。"
  ],
  [
    "Pause audio",
    "暂停音频"
  ],
  [
    "Show all resources",
    "显示所有资源"
  ],
  [
    "Upload failed",
    "上传失败"
  ],
  [
    "Cannot continue as a new conversation while side question is running",
    "支线提问正在运行时无法作为新对话继续"
  ],
  [
    "Connecting to the live preview…",
    "正在连接到实时预览…"
  ],
  [
    "Revoke all Always",
    "撤销所有“始终”"
  ],
  [
    "Excluded",
    "已排除"
  ],
  [
    "Read files",
    "读取文件"
  ],
  [
    "No MCP servers yet. Use Add to browse the store.",
    "暂无 MCP 服务器。请使用“添加”浏览商店。"
  ],
  [
    "Find",
    "查找"
  ],
  [
    "A password or secure field is on screen",
    "屏幕上包含密码或安全字段"
  ],
  [
    "Voice dictation is unavailable right now. Check your permissions or try again later.",
    "语音听写目前不可用。请检查权限，或稍后重试。"
  ],
  [
    "Switch mic",
    "切换麦克风"
  ],
  [
    "Filter rows...",
    "筛选行…"
  ],
  [
    "Requesting your permission:",
    "请求您授权："
  ],
  [
    "File reads",
    "文件读取"
  ],
  [
    "Clone did not return a valid folder path.",
    "克隆操作未返回有效的文件夹路径。"
  ],
  [
    "Loading apps...",
    "正在加载应用…"
  ],
  [
    "Remove From Split",
    "从拆分视图中移除"
  ],
  [
    "Unmute audio",
    "取消音频静音"
  ],
  [
    "Moved to Resolved.",
    "已移至“已解决”。"
  ],
  [
    "Parent conversation",
    "父对话"
  ],
  [
    "Manager Error",
    "管理器错误"
  ],
  [
    "The certificate has expired or is not yet valid.",
    "此证书已过期或尚未生效。"
  ],
  [
    "A host can't contain spaces.",
    "主机名不能包含空格。"
  ],
  [
    "Resetting...",
    "正在重置…"
  ],
  [
    "Admin",
    "管理员"
  ],
  [
    "New code",
    "新配对码"
  ],
  [
    "Repositories",
    "代码库"
  ],
  [
    "You're viewing a blank page",
    "您正在查看空白页"
  ],
  [
    "• Aggregate cost across all subagents",
    "• 所有子智能体的汇总费用"
  ],
  [
    "Read access",
    "读取权限"
  ],
  [
    "Couldn't clear browsing data. Try again.",
    "无法清除浏览数据。请重试。"
  ],
  [
    "Its workspaces appear when it reconnects.",
    "其工作区会在重新连接后显示。"
  ],
  [
    "No commit message was generated",
    "未生成提交消息"
  ],
  [
    "Pick a page element. Arrow keys move the pointer, Enter adds the element under it to the chat, and Escape cancels.",
    "选择页面元素。使用箭头键移动指针，按 Enter 键将指针下的元素添加到对话，按 Esc 键取消。"
  ],
  [
    "Close message",
    "关闭消息"
  ],
  [
    "Extra",
    "极高"
  ],
  [
    "Send Feedback",
    "发送反馈"
  ],
  [
    "Add a page element to chat",
    "将页面元素添加到对话"
  ],
  [
    "Needs permission to continue.",
    "需要权限才能继续。"
  ],
  [
    "Environment error",
    "环境错误"
  ],
  [
    "Server URL must use the default HTTPS port (443).",
    "服务器 URL 必须使用默认 HTTPS 端口 (443)。"
  ],
  [
    "Finalizing…",
    "正在完成…"
  ],
  [
    "Resolve conversation",
    "标记为已处理"
  ],
  [
    "Your connection expired. Enter your server hostname to reconnect.",
    "您的连接已过期。请输入服务器主机名以重新连接。"
  ],
  [
    "Scope",
    "范围"
  ],
  [
    "Recent Conversations",
    "近期对话"
  ],
  [
    "Generate new code",
    "生成新配对码"
  ],
  [
    "Commits",
    "提交"
  ],
  [
    "Reject Step",
    "拒绝步骤"
  ],
  [
    "Loading marketplaces…",
    "正在加载插件市场…"
  ],
  [
    "Controls the actions the agent can take.",
    "控制智能体可以执行的操作。"
  ],
  [
    "Computer access granted.",
    "已授予电脑访问权限。"
  ],
  [
    "Analyzing content",
    "正在分析内容"
  ],
  [
    "Controls how much time and quota the model spends reasoning before responding. Higher effort improves accuracy on hard problems, at the cost of slower responses and higher quota use.",
    "控制模型在回答前用于推理的时间和配额。力度越高，解决难题的准确率越高，但响应速度会变慢，消耗的配额也会增加。"
  ],
  [
    "Run (unsandboxed)",
    "运行（无沙盒）"
  ],
  [
    "Scroll down",
    "向下滚动"
  ],
  [
    "No arguments.",
    "暂无参数。"
  ],
  [
    "Nothing said yet",
    "暂无语音内容"
  ],
  [
    "Create Cog Workspace",
    "创建 Cog 工作区"
  ],
  [
    "Set the volume of agent sounds.",
    "设置智能体提示音的音量。"
  ],
  [
    "Loading instances...",
    "正在加载实例…"
  ],
  [
    "Server URL",
    "服务器 URL"
  ],
  [
    "Allow/deny agent browser file downloads from specific sites.",
    "允许或拒绝代理从特定站点下载浏览器文件。"
  ],
  [
    "Clear all",
    "全部清除"
  ],
  [
    "Switched to authorization code sign-in",
    "已切换到授权码登录"
  ],
  [
    "Failed to load bundle. Please try again.",
    "未能加载组合包。请重试。"
  ],
  [
    "Drop to attach",
    "拖放即可附加"
  ],
  [
    "Click to resume",
    "点击恢复"
  ],
  [
    "Summarizing call…",
    "正在总结通话…"
  ],
  [
    "Select a model in the model selector",
    "在模型选择器中选择模型"
  ],
  [
    "Use Antigravity through your Gemini subscription.",
    "通过 Gemini 订阅使用 Antigravity。"
  ],
  [
    "Let your remote agent conversations run commands on this computer using your local terminal permissions and sandbox settings.",
    "允许您的远程智能体对话使用本地终端权限和沙箱设置在此电脑上运行命令。"
  ],
  [
    "Header names can't contain spaces or characters like : ( ) or @.",
    "标头名称不能包含空格或 : ( ) 或 @ 等字符。"
  ],
  [
    "Yes, save rule globally",
    "是，全局保存规则"
  ],
  [
    "Cancel Task",
    "取消任务"
  ],
  [
    "Too many environments created recently",
    "最近创建的环境过多"
  ],
  [
    "No events recorded",
    "未记录任何事件"
  ],
  [
    "View plans",
    "查看方案"
  ],
  [
    "Workspace mismatch actions",
    "工作区不匹配操作"
  ],
  [
    "Manually customize individual settings.",
    "手动自定义各项设置。"
  ],
  [
    "Get API key",
    "获取 API 密钥"
  ],
  [
    "Filter files...",
    "筛选文件…"
  ],
  [
    "Download File",
    "下载文件"
  ],
  [
    "Allowed in this conversation",
    "在此对话中允许"
  ],
  [
    "+ Add Organization policy",
    "+ 添加组织策略"
  ],
  [
    "Browser tools are disabled in the Antigravity Android desktop app.",
    "浏览器工具在 Antigravity Android 桌面应用中已停用。"
  ],
  [
    "Screenshot must be under 10 MB",
    "屏幕截图不得超过 10 MB"
  ],
  [
    "Using default workspace name",
    "使用默认工作区名称"
  ],
  [
    "Cut me off",
    "打断了我的话"
  ],
  [
    "Started",
    "已启动"
  ],
  [
    "Choose what to clear from the built-in browser. It can't be undone.",
    "请选择要从内置浏览器中清除的内容。此操作无法撤销。"
  ],
  [
    "Staged Changes",
    "已暂存的更改"
  ],
  [
    "Remote skill storage limit reached.",
    "已达到远程 skill 存储上限。"
  ],
  [
    "See more results",
    "查看更多结果"
  ],
  [
    "Can't import cookies from this Chrome profile while it isn't the active, most recently used profile or while a work or managed profile is open. Close any work or managed Chrome windows, switch to this profile in Chrome, then try again.",
    "当此 Chrome 配置文件不是当前活跃且最近使用的配置文件，或者有工作或受管理的配置文件处于打开状态时，无法从中导入 Cookie。请关闭所有工作或受管理的 Chrome 窗口，在 Chrome 中切换到此配置文件，然后重试。"
  ],
  [
    "This removes it from your remote personal skills.",
    "此操作会将其从您的远程个人 skill 中移除。"
  ],
  [
    "Bad response",
    "答得不好"
  ],
  [
    "Data loss",
    "数据丢失"
  ],
  [
    "Semantic searching",
    "正在语义搜索"
  ],
  [
    "Runs after tool calls",
    "在工具调用后运行"
  ],
  [
    "Voice dictation timed out. Please try again.",
    "语音听写已超时。请重试。"
  ],
  [
    "Agent paused — interact directly with the browser tab, then click Resume when done.",
    "智能体已暂停：请直接与浏览器标签页交互，完成后点击“恢复”。"
  ],
  [
    "Creating workspace",
    "正在创建工作区"
  ],
  [
    "Allow executing actions on this URL?",
    "允许对此 URL 执行操作？"
  ],
  [
    "Enter the configuration values this MCP server needs. Saving restarts the server with them.",
    "请输入此 MCP 服务器所需的配置值。保存后，系统会使用这些值重启服务器。"
  ],
  [
    "Find in Conversation",
    "在对话中查找"
  ],
  [
    "Signed in here · Available in Chrome",
    "已在此处登录 · 可在 Chrome 中使用"
  ],
  [
    "Background Task",
    "后台任务"
  ],
  [
    "Search conversations and commands...",
    "搜索对话和命令…"
  ],
  [
    "This site uses an unsupported TLS protocol or cipher suite.",
    "此网站使用不受支持的 TLS 协议或加密套件。"
  ],
  [
    "Sign in with SSO",
    "通过 SSO 登录"
  ],
  [
    "Not available",
    "不可用"
  ],
  [
    "Useful for tasks that require file access across your full machine. The agent has full read and write access to all local files, but all proposed terminal commands require manual review and approval before running.",
    "适用于需要访问整台机器上文件的任务。智能体对所有本地文件拥有完全读写权限，但所有提议的终端命令在运行前都需要人工审查并批准。"
  ],
  [
    "MCP config file contains invalid JSON. Fix the file and try again.",
    "MCP 配置文件包含无效的 JSON。请修复该文件并重试。"
  ],
  [
    "Stop Side Question",
    "停止支线提问"
  ],
  [
    "Maximize Width",
    "最大化宽度"
  ],
  [
    "Certificate details",
    "证书详细信息"
  ],
  [
    "Failed to start conversation",
    "未能发起对话"
  ],
  [
    "Enter your server hostname to connect an account.",
    "请输入服务器主机名以连接账号。"
  ],
  [
    "Conversation ID",
    "对话 ID"
  ],
  [
    "Save rule to always allow a one-time administrator (UAC) elevation?",
    "保存规则以始终允许一次性管理员 (UAC) 提权？"
  ],
  [
    "Coordinator settings",
    "协调器设置"
  ],
  [
    "Fetching network requests",
    "正在获取网络请求"
  ],
  [
    "Resolving permissions...",
    "正在解析权限…"
  ],
  [
    "I prefer an immediate single response to prioritize productivity right now.",
    "我更倾向于立即获得单个回答，以优先保证当前的工作效率。"
  ],
  [
    "Show in File Explorer",
    "在文件资源管理器中显示"
  ],
  [
    "No Model Selected",
    "未选择模型"
  ],
  [
    "Insert in Terminal",
    "插入到终端"
  ],
  [
    "reserved for sidebar switching",
    "保留用于切换边栏"
  ],
  [
    "Chosen",
    "已选择"
  ],
  [
    "Play video",
    "播放视频"
  ],
  [
    "Click again in the app.",
    "在应用中再次点击。"
  ],
  [
    "Marketplace notice",
    "插件市场声明"
  ],
  [
    "Closed",
    "已关闭"
  ],
  [
    "No notebook cells were found.",
    "未找到任何 Notebook 单元格。"
  ],
  [
    "Quick Start",
    "快速开始"
  ],
  [
    "Saving your choice",
    "正在保存您的选择"
  ],
  [
    "Couldn't load the suggested plugin.",
    "无法加载推荐的插件。"
  ],
  [
    "Send command input?",
    "要发送命令输入吗？"
  ],
  [
    "Managed by application menu",
    "由应用菜单管理"
  ],
  [
    "Updating all plugins",
    "正在更新所有插件"
  ],
  [
    "See Plans",
    "查看方案"
  ],
  [
    "Cookie name is required.",
    "Cookie 名称不能为空。"
  ],
  [
    "Could not connect to computer view",
    "无法连接到电脑视图"
  ],
  [
    "Scroll right",
    "向右滚动"
  ],
  [
    "Scopes:",
    "权限范围："
  ],
  [
    "Drag to select a region to comment",
    "拖动即可选择要评论的区域"
  ],
  [
    "Organization Allowed Domains (Read-Only)",
    "组织允许的域名（只读）"
  ],
  [
    "Unknown error.",
    "未知错误。"
  ],
  [
    "No skills or rules yet.",
    "暂无 skill 或规则。"
  ],
  [
    "Full View",
    "完整视图"
  ],
  [
    "Searching older messages",
    "正在搜索较早的消息"
  ],
  [
    "Couldn't respond to conversation",
    "无法回复对话"
  ],
  [
    "What you would like to see to address this gap in your workflow",
    "您希望看到什么功能来弥补工作流中的这一不足"
  ],
  [
    "Resource exhausted",
    "资源已耗尽"
  ],
  [
    "Plugin configuration is missing an allowed host.",
    "插件配置缺少允许的主机。"
  ],
  [
    "Waking in 1 hour.",
    "将在 1 小时后唤醒。"
  ],
  [
    "Failed to delete project",
    "未能删除项目"
  ],
  [
    "Scrollable table",
    "可滚动表格"
  ],
  [
    "Code Search",
    "代码搜索"
  ],
  [
    "Navigation stack",
    "导航路径"
  ],
  [
    "Message this chat",
    "向此对话发送消息"
  ],
  [
    "Failed to parse settings. Fix and restart.",
    "解析设置失败。请修复并重启。"
  ],
  [
    "This subagent was killed and can no longer be messaged.",
    "此子智能体已终止，无法再向其发送消息。"
  ],
  [
    "Add Environment Variable",
    "添加环境变量"
  ],
  [
    "Certificate is not valid",
    "证书无效"
  ],
  [
    "Scroll",
    "滚动"
  ],
  [
    "Remote Control settings",
    "远程控制设置"
  ],
  [
    "Refreshing Browser page",
    "正在刷新浏览器页面"
  ],
  [
    "Unpairing…",
    "正在取消配对…"
  ],
  [
    "Install this plugin to see the commands it adds, along with its skills, agents and MCP servers.",
    "安装此插件即可查看其添加的命令，以及其中的 skill、智能体和 MCP 服务器。"
  ],
  [
    "Configure external tools via Model Context Protocol.",
    "通过模型上下文协议配置外部工具。"
  ],
  [
    "Light and precise",
    "轻盈精准"
  ],
  [
    "Workspace folder suggestions",
    "工作区文件夹建议"
  ],
  [
    "Back to Cookies by Site",
    "返回各网站的 Cookie"
  ],
  [
    "Close expanded screenshot",
    "关闭已展开的屏幕截图"
  ],
  [
    "Resize side question panel",
    "调整侧边提问面板大小"
  ],
  [
    "Plugin view unavailable",
    "插件视图不可用"
  ],
  [
    "Ask anything, @ to mention",
    "随时提问，@ 可提及"
  ],
  [
    "Paste a single KEY=VALUE line or fill fields below",
    "粘贴单行 KEY=VALUE，或填写下方字段"
  ],
  [
    "Work in a New Worktree",
    "在新工作树中工作"
  ],
  [
    "When",
    "时间"
  ],
  [
    "Keyboard shortcuts for quick navigation and control.",
    "用于快速导航和控制的键盘快捷键。"
  ],
  [
    "API Keys",
    "API 密钥"
  ],
  [
    "Fix",
    "修复"
  ],
  [
    "No agent client available to start conversation",
    "没有可用于启动对话的智能体客户端"
  ],
  [
    "Best of N Models",
    "Best of N 模型"
  ],
  [
    "This conversation is in a different workspace.",
    "此对话位于不同的工作区。"
  ],
  [
    "Manage project folders, agent settings, and permissions.",
    "管理项目文件夹、智能体设置和权限。"
  ],
  [
    "Binary file not shown",
    "二进制文件未显示"
  ],
  [
    "Remove from Workspace",
    "从工作区中移除"
  ],
  [
    "Hide name and email",
    "隐藏姓名和邮箱"
  ],
  [
    "Save rule to always allow browser downloads from this site?",
    "保存规则以始终允许浏览器从此站点下载文件？"
  ],
  [
    "Worked",
    "处理完成"
  ],
  [
    "Other (write your answer)",
    "其他（填写您的回答）"
  ],
  [
    "You need more AI Credits to send messages. To continue using this model now, purchase more AI Credits.",
    "您需要更多 AI 点数才能发送消息。如要立即继续使用此模型，请购买更多 AI 点数。"
  ],
  [
    "Member",
    "成员"
  ],
  [
    "No matching items",
    "未找到匹配项"
  ],
  [
    "Enter only the domain name without https://, a port, a path, or query parameters (for example, company.example.com).",
    "请仅输入域名，不要包含 https://、端口、路径或查询参数（例如 company.example.com）。"
  ],
  [
    "Dismiss Tip",
    "关闭提示"
  ],
  [
    "Open computer screenshot",
    "打开电脑屏幕截图"
  ],
  [
    "Select branch",
    "选择分支"
  ],
  [
    "Open skill page",
    "打开 skill 页面"
  ],
  [
    "Use this if your admin gave you a WIF config. Paste it below to sign in.",
    "如果您的管理员向您提供了 WIF 配置，请使用此方式。请将其粘贴到下方以登录。"
  ],
  [
    "Fill",
    "填充"
  ],
  [
    "Press Ctrl+Enter to send, Enter for a new line.",
    "按 Ctrl+Enter 发送，按 Enter 键换行。"
  ],
  [
    "forced on",
    "强制开启"
  ],
  [
    "Show All",
    "显示全部"
  ],
  [
    "The server is currently unable to handle this request.",
    "服务器目前无法处理此请求。"
  ],
  [
    "Cookies, site storage and cache. Signs you out of all sites in the built-in browser and reloads its open tabs.",
    "Cookie、网站存储和缓存。这会使您退出内置浏览器中所有网站的登录状态，并重新加载其中打开的标签页。"
  ],
  [
    "Sign-in method",
    "登录方式"
  ],
  [
    "List resources:",
    "列出资源："
  ],
  [
    "No changes to review",
    "没有可审查的更改"
  ],
  [
    "Failed to stop agent",
    "未能停止智能体"
  ],
  [
    "Failed to snooze conversation",
    "未能延后对话"
  ],
  [
    "No answer provided",
    "未提供回答"
  ],
  [
    "Warm and engaging",
    "温暖生动"
  ],
  [
    "Replace Variable",
    "替换变量"
  ],
  [
    "Resume comment draft",
    "继续编辑评论草稿"
  ],
  [
    "Sections",
    "分段"
  ],
  [
    "Telemetry is turned off in settings",
    "已在设置中关闭遥测"
  ],
  [
    "Manage project resources, agent settings, and permissions.",
    "管理项目资源、智能体设置和权限。"
  ],
  [
    "Expand Questionnaire",
    "展开问卷"
  ],
  [
    "Browser tools are disabled in the Gemini app.",
    "浏览器工具在 Gemini 应用中已停用。"
  ],
  [
    "Waiting on you",
    "等待您操作"
  ],
  [
    "Find skills, agents, and more in the Marketplace.",
    "在插件市场中查找 skill、智能体等更多内容。"
  ],
  [
    "Rendering playback",
    "正在渲染回放"
  ],
  [
    "Low",
    "低"
  ],
  [
    "Internal",
    "内部错误"
  ],
  [
    "Goal Verification",
    "目标验证"
  ],
  [
    "Open Link in External Browser",
    "在外部浏览器中打开链接"
  ],
  [
    "Trusting a folder also allows customizations in its parent folders, up to the root of its repository.",
    "信任文件夹还会允许其父文件夹中的自定义项，直至代码库根目录。"
  ],
  [
    "Configure hooks that run on agent lifecycle events.",
    "配置在智能体生命周期事件发生时运行的 Hook。"
  ],
  [
    "Nothing is always allowed. You'll be asked before this plugin makes changes.",
    "暂无始终允许的权限。此插件在做出更改前，系统会先询问您。"
  ],
  [
    "Not running",
    "未运行"
  ],
  [
    "Compacted since the last response; counts update after the next one.",
    "自上次回复后已压缩；计数将在下次回复后更新。"
  ],
  [
    "The conversation could not be loaded because its data was not found.",
    "无法加载对话，因为未找到其数据。"
  ],
  [
    "Record voice memo",
    "录制语音备忘录"
  ],
  [
    "Select an option",
    "选择选项"
  ],
  [
    "Conflict",
    "冲突"
  ],
  [
    "Use enterprise SSO",
    "使用企业 SSO"
  ],
  [
    "Couldn't prepare a pairing code. Try again.",
    "无法准备配对码。请重试。"
  ],
  [
    "Archive This Conversation",
    "归档此对话"
  ],
  [
    "Context and quota indicator",
    "上下文和配额指示器"
  ],
  [
    "Open in Built-in Browser",
    "在内置浏览器中打开"
  ],
  [
    "Select workspace to send message",
    "请选择工作区以发送消息"
  ],
  [
    "Request upgrade",
    "请求升级"
  ],
  [
    "No matching plugins found.",
    "未找到匹配的插件。"
  ],
  [
    "Failed to delete plugin.",
    "未能删除插件。"
  ],
  [
    "Use reset",
    "使用重置"
  ],
  [
    "The branch was pushed to GitLab.",
    "分支已推送到 GitLab。"
  ],
  [
    "Create automation",
    "创建自动化任务"
  ],
  [
    "Could not apply the selected permissions.",
    "无法应用所选权限。"
  ],
  [
    "Open parent",
    "打开父级"
  ],
  [
    "Attach terminal output",
    "附加终端输出"
  ],
  [
    "No content available for this resource",
    "此资源暂无可用内容"
  ],
  [
    "Hide API key",
    "隐藏 API 密钥"
  ],
  [
    "Select...",
    "选择…"
  ],
  [
    "Limited usage at no cost",
    "用量有限，免费使用"
  ],
  [
    "Importing shared conversation...",
    "正在导入共享对话…"
  ],
  [
    "Contact your administrator to set up Gemini Enterprise for this project",
    "请联系管理员为此项目设置 Gemini Enterprise"
  ],
  [
    "Every weekday",
    "每个工作日"
  ],
  [
    "Enable Word Wrap",
    "启用自动换行"
  ],
  [
    "Full interface for coding, developer tools, and managing agents.",
    "用于编程、开发者工具和管理智能体的完整界面。"
  ],
  [
    "Copy Image Address",
    "复制图片地址"
  ],
  [
    "Open Folder",
    "打开文件夹"
  ],
  [
    "It was already sent or couldn't be removed from the queue.",
    "该消息已发送或无法从队列中移除。"
  ],
  [
    "All tools (*)",
    "所有工具 (*)"
  ],
  [
    "Read terminal:",
    "已读取终端："
  ],
  [
    "Fit Mode",
    "适配模式"
  ],
  [
    "Dev mode: Localhost server automatically detected",
    "开发模式：已自动检测到 localhost 服务器"
  ],
  [
    "Window title matches a privacy rule",
    "窗口标题符合隐私规则"
  ],
  [
    "Show in folder",
    "在文件夹中显示"
  ],
  [
    "Start Plugin",
    "启动插件"
  ],
  [
    "Pay-as-you-go selection is not configured.",
    "未配置随用随付选择功能。"
  ],
  [
    "Daily voice dictation limit reached. Try again later.",
    "已达到每日语音听写上限。请稍后重试。"
  ],
  [
    "Enter target...",
    "请输入目标…"
  ],
  [
    "Wildcard (*) sites are not supported. Enter a specific site like example.com.",
    "不支持通配符 (*) 网站。请输入具体网站，例如 example.com。"
  ],
  [
    "Event:",
    "事件："
  ],
  [
    "Managed by a plugin",
    "由插件管理"
  ],
  [
    "In 1 hour",
    "1 小时后"
  ],
  [
    "Where should it run?",
    "它应该在哪里运行？"
  ],
  [
    "Computer is working",
    "电脑正在运行"
  ],
  [
    "Voices",
    "语音"
  ],
  [
    "Connect to SSH Host",
    "连接到 SSH 主机"
  ],
  [
    "Workspace Browser",
    "工作区浏览器"
  ],
  [
    "How this server appears in your list of MCP servers. You can change the suggested name.",
    "此服务器在您的 MCP 服务器列表中的显示方式。您可以更改建议的名称。"
  ],
  [
    "Amending...",
    "正在修正…"
  ],
  [
    "No local Claude Code, OpenAI Codex, or Cursor configurations were found on this machine.",
    "本机未找到 Claude Code、OpenAI Codex 或 Cursor 的本地配置。"
  ],
  [
    "Search triggers…",
    "搜索触发器…"
  ],
  [
    "Reset to Default",
    "重置为默认设置"
  ],
  [
    "Your network blocked voice dictation. Ask your admin to allow HTTP/2 to the voice dictation service and exempt it from TLS inspection.",
    "您的网络已阻止语音听写。请联系您的管理员允许对语音听写服务使用 HTTP/2，并将其排除在 TLS 检查之外。"
  ],
  [
    "A new version is available.",
    "有新版本可用。"
  ],
  [
    "No license available for this project and location",
    "此项目和位置没有可用的许可"
  ],
  [
    "Scheduled Task",
    "定时任务"
  ],
  [
    "Pin Workspace",
    "固定工作区"
  ],
  [
    "Signed in to Gemini Enterprise",
    "已登录到 Gemini Enterprise"
  ],
  [
    "Upgrade to AI Ultra Access to receive the highest rate limits.",
    "升级到 AI Ultra Access，即可获享最高速率限制。"
  ],
  [
    "Ask anything",
    "随意提问"
  ],
  [
    "Scroll to Bottom",
    "滚动到底部"
  ],
  [
    "Request access",
    "请求访问权限"
  ],
  [
    "Semantic searched",
    "已语义搜索"
  ],
  [
    "Reset overrides",
    "重置覆盖"
  ],
  [
    "Open in Notebook View",
    "在 Notebook 视图中打开"
  ],
  [
    "Voice Speed",
    "语速"
  ],
  [
    "Cannot revert messages with artifact comments",
    "无法还原包含产物评论的消息"
  ],
  [
    "This project is in Restricted Mode",
    "此项目正处于受限模式"
  ],
  [
    "Checks",
    "检查"
  ],
  [
    "Customize Shortcuts",
    "自定义快捷键"
  ],
  [
    "Configure when follow-up messages are sent.",
    "配置何时发送后续消息。"
  ],
  [
    "File exceeds 512 KB table preview limit.",
    "文件大小超过 512 KB 的表格预览上限。"
  ],
  [
    "View File",
    "查看文件"
  ],
  [
    "Show fewer resources",
    "显示较少资源"
  ],
  [
    "No microphone found. Connect one.",
    "未找到麦克风。请连接麦克风。"
  ],
  [
    "Accept all",
    "全部接受"
  ],
  [
    "Copy Conversation Markdown",
    "复制对话 Markdown"
  ],
  [
    "Git ref",
    "Git 引用"
  ],
  [
    "Next card",
    "下一张卡片"
  ],
  [
    "Commands Outside Sandbox",
    "沙箱外命令"
  ],
  [
    "No sign-in needed",
    "无需登录"
  ],
  [
    "#1 Primary",
    "#1 首选"
  ],
  [
    "Sources",
    "来源"
  ],
  [
    "Europe",
    "欧洲"
  ],
  [
    "Delete project",
    "删除项目"
  ],
  [
    "Inherits your Global Permissions when working in this project.",
    "在此项目中工作时继承您的全局权限。"
  ],
  [
    "Check again",
    "重新检查"
  ],
  [
    "Unnamed resource",
    "未命名资源"
  ],
  [
    "Capture Screenshot",
    "截取屏幕截图"
  ],
  [
    "The certificate is not issued by a trusted authority.",
    "此证书并非由受信任的颁发机构签发。"
  ],
  [
    "Conversation width",
    "对话宽度"
  ],
  [
    "The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.",
    "下方明细显示了来自规则、技能和 MCP 等自定义项的 token 使用情况。如果超出预算，大型规则将自动降级为路径指针，大型自定义项将被自动排除。"
  ],
  [
    "unique title",
    "唯一标题"
  ],
  [
    "MCP servers are disabled by your organization's administrator.",
    "MCP 服务器已被您的组织管理员停用。"
  ],
  [
    "Send messages with the keyboard's Enter key instead of starting a new line.",
    "使用键盘上的 Enter 键发送消息，而不是换行。"
  ],
  [
    "Add the app in System Settings and enable it.",
    "在“系统设置”中添加并启用该应用。"
  ],
  [
    "Selecting",
    "正在选择"
  ],
  [
    "About thinking effort",
    "关于思考力度"
  ],
  [
    "Next (→)",
    "下一个 (→)"
  ],
  [
    "Fetching...",
    "正在获取…"
  ],
  [
    "Confirm Undo",
    "确认撤销"
  ],
  [
    "Someone else is controlling this tab.",
    "其他人正在控制此标签页。"
  ],
  [
    "Code Change Summary",
    "代码更改摘要"
  ],
  [
    "Runs a command, always on.",
    "运行命令，始终开启。"
  ],
  [
    "Saved!",
    "已保存！"
  ],
  [
    "Waiting…",
    "正在等待…"
  ],
  [
    "Fork",
    "创建分支"
  ],
  [
    "Notebook",
    "笔记本"
  ],
  [
    "Sidecar",
    "侧边服务"
  ],
  [
    "Skill",
    "技能"
  ],
  [
    "Skills",
    "技能"
  ],
  [
    "Hooks",
    "钩子"
  ],
  [
    "Loading PDF viewer",
    "正在加载 PDF 查看器"
  ],
  [
    "Unable to load PDF viewer.",
    "无法加载 PDF 查看器。"
  ],
  [
    "Code search is only available for local workspaces.",
    "代码搜索仅适用于本地工作区。"
  ],
  [
    "When enabled, the agent will include default plugins, including default skills.",
    "启用后，智能体将包含默认插件及默认技能。"
  ],
  [
    "Include default plugins, such as default skills.",
    "包含默认插件（如默认技能）。"
  ],
  [
    "Include Jetski default plugins",
    "包含默认插件"
  ],
  [
    "Select ABFS Workspace (Beta)",
    "选择 ABFS 工作区（测试版）"
  ],
  [
    "Create ABFS Workspace (Beta)",
    "创建 ABFS 工作区（测试版）"
  ],
  [
    "Workforce Identity Federation URL",
    "Workforce 身份联合网址"
  ],
  [
    "Gemini platform API",
    "Gemini 平台 API"
  ],
  [
    "Gemini Enterprise",
    "Gemini 企业版"
  ],
  [
    "Your Gemini usage limits have been reset!",
    "您的 Gemini 用量限额已重置！"
  ],
  [
    "Enjoy the reset! Happy holidays.",
    "畅享重置后的额度！节日快乐。"
  ],
  [
    "Enjoy the reset!",
    "畅享重置后的额度！"
  ],
  [
    "A holiday reset, on us",
    "为您奉上节日额度重置"
  ],
  [
    "Holiday reset gift",
    "节日重置赠礼"
  ],
  [
    "Holiday gift",
    "节日赠礼"
  ],
  [
    "Happy holidays.",
    "节日快乐。"
  ],
  [
    "Hide holiday hat",
    "隐藏节日帽"
  ],
  [
    "Redo",
    "重做"
  ],
  [
    "Paste and Match Style",
    "粘贴并匹配样式"
  ],
  [
    "Inspect Element",
    "检查元素"
  ],
  [
    "Force Reload",
    "强制重新加载"
  ],
  [
    "Toggle Developer Tools",
    "切换开发者工具"
  ],
  [
    "Actual Size",
    "实际大小"
  ],
  [
    "Toggle Full Screen",
    "切换全屏"
  ],
  [
    "Quit",
    "退出"
  ],
  [
    "Save Image As...",
    "图片另存为..."
  ],
  [
    "Open Link in Browser",
    "在浏览器中打开链接"
  ],
  [
    "Design, Creative & Media",
    "设计、创意与媒体"
  ],
  [
    "Robotics & Hardware Engineering",
    "机器人与硬件工程"
  ],
  [
    "Productivity & Project Management",
    "效率与项目管理"
  ],
  [
    "Cloud Hosting & Deployment",
    "云托管与部署"
  ],
  [
    "Developer Tools",
    "开发者工具"
  ],
  [
    "Run a long-running task thoroughly until the goal is fully achieved.",
    "持续深入执行长周期任务，直至目标彻底达成。"
  ],
  [
    "Compact or summarize the current conversation to free up context window.",
    "立即压缩当前对话（总结历史记录以释放上下文窗口）。"
  ],
  [
    "Run an instruction on a recurring schedule or as a one-time timer.",
    "按循环计划或单次定时器自动执行指令。"
  ],
  [
    "Invoke a browser agent for web tasks.",
    "调用浏览器智能体处理网页任务。"
  ],
  [
    "Plan carefully before executing a task.",
    "执行任务前先进行周密规划。"
  ],
  [
    "Interview me to align on a plan.",
    "通过互动问答与我对齐方案细节。"
  ],
  [
    "Invoke a team of agents to autonomously tackle large projects.",
    "调用多智能体协作团队自主攻克大型项目。"
  ],
  [
    "Reflect on recent successes or corrections to capture reusable skills or rules.",
    "复盘近期成功经验或纠错记录，沉淀为可复用的技能或规则。"
  ],
  [
    "Invoke the Boost multi-agent orchestrator for complex tasks.",
    "调用 Boost 多智能体编排器处理复杂任务。"
  ],
  [
    "Fastest model for simple tasks and rapid iteration.",
    "适合简单任务与快速迭代的极速模型。"
  ],
  [
    "Balanced performance and speed for everyday tasks.",
    "兼顾性能与速度，适合日常开发任务。"
  ],
  [
    "Most capable model for complex reasoning and coding.",
    "擅长复杂推理与深度编码的旗舰模型。"
  ],
  [
    "Autonomous multi-agent orchestrator for complex goals.",
    "面向复杂目标的自主多智能体编排器。"
  ],
  [
    "Google Sans",
    "Google Sans (官方字体)"
  ],
  [
    "Project 4K",
    "4K 极简沉浸项目视图"
  ],
  [
    "Checking for Updates...",
    "正在检查更新..."
  ],
  [
    "Downloading Update...",
    "正在下载更新..."
  ],
  [
    "Restart to Update",
    "重启以应用更新"
  ],
  [
    "No updates available",
    "当前已是最新版本，无可用更新"
  ],
  [
    "Preparing download...",
    "正在准备下载..."
  ],
  [
    "Exhausted download filename collision attempts",
    "下载文件名防重命名冲突重试已耗尽"
  ],
  [
    "Connect to WSL",
    "连接到 WSL (Windows Linux 子系统)"
  ],
  [
    "Cannot open folder",
    "无法打开文件夹"
  ],
  [
    "Folder is on the Windows filesystem",
    "文件夹位于 Windows 文件系统中"
  ],
  [
    "Open workspace",
    "打开工作区"
  ],
  [
    "Binary not found",
    "未找到核心运行程序"
  ],
  [
    "Failed to list WSL distros:",
    "获取 WSL 发行版列表失败："
  ],
  [
    "Failed to persist window state:",
    "保存窗口状态失败："
  ],
  [
    "Failed to persist WSL distro choice:",
    "保存 WSL 发行版选择失败："
  ],
  [
    "Choose a Passkey",
    "选择通行密钥 (Passkey)"
  ],
  [
    "Select a passkey account to continue:",
    "选择一个通行密钥账号以继续："
  ],
  [
    "Passkeys",
    "通行密钥 (Passkeys)"
  ],
  [
    "Empty CTAP2 assertion response",
    "CTAP2 凭证断言响应为空"
  ],
  [
    "Office URI Schemes",
    "Office 协议链接方案"
  ],
  [
    "Strict",
    "严格"
  ],
  [
    "Extensions",
    "扩展"
  ],
  [
    "A nickname for identifying this application in the companion website. Changing this will restart the connection.",
    "用于在配套网站中标识此应用程序的昵称。修改此项将重新建立连接。"
  ],
  [
    "Select the workspace type that will be used for new conversations started with the New Workspace option.",
    "选择通过“新建工作区”选项开启新对话时所采用的工作区类型。"
  ],
  [
    "Google3 projects are being deprecated. Select a CitC workspace instead.",
    "Google3 项目正在弃用。请改选 CitC 工作区。"
  ],
  [
    "Manage your conversations from the companion website.",
    "从配套移动端网页管理您的对话。"
  ],
  [
    "Import feature is not available in this context.",
    "当前上下文中无法使用导入功能。"
  ],
  [
    "Run terminal commands with sandbox restrictions.",
    "在沙盒隔离限制下运行终端命令。"
  ],
  [
    "Project 4K interface without developer tooling.",
    "无开发工具的 4K 纯净界面。"
  ],
  [
    "Determines the markup language of the output.",
    "决定输出产物的标记语言。"
  ],
  [
    "Cannot save a branch without a folder",
    "无法保存没有文件夹的分支"
  ],
  [
    "Failed to create CitC clone workspace",
    "创建 CitC 克隆工作区失败"
  ],
  [
    "True changes vs the parent workspace",
    "相对于父工作区的真实更改"
  ],
  [
    "By using this app, you agree to its",
    "使用本应用即表示你同意其"
  ],
  [
    "Failed to fetch media for revert:",
    "获取撤回媒体资源失败:"
  ],
  [
    "Use full VCS clones for Best of N",
    "在多候选对比 (Best-of-N) 中使用完整 VCS 克隆"
  ],
  [
    "Render display math flush left.",
    "独立行公式左对齐渲染。"
  ],
  [
    "The full developer experience.",
    "完整的开发者体验。"
  ],
  [
    "Web (desktop, remote control)",
    "Web 端 (桌面远程控制)"
  ],
  [
    "Web (mobile, remote control)",
    "Web 端 (移动远程控制)"
  ],
  [
    "Not suitable for Best-of-N",
    "不适合多候选对比 (Best-of-N)"
  ],
  [
    "Extension (Visual Studio)",
    "扩展插件 (Visual Studio)"
  ],
  [
    "view full search results",
    "查看完整搜索结果"
  ],
  [
    "Customize Global Skills",
    "自定义全局技能"
  ],
  [
    "Electron (Gemini App)",
    "Electron (Gemini 桌面版)"
  ],
  [
    "Google3 Configuration",
    "Google3 配置"
  ],
  [
    "Trajectory Debug View",
    "轨迹调试视图"
  ],
  [
    "Failed to load diff.",
    "加载差异失败。"
  ],
  [
    "Extension (VS Code)",
    "扩展插件 (VS Code)"
  ],
  [
    "Open in Code Search",
    "在代码搜索中打开"
  ],
  [
    "Electron (Desktop)",
    "Electron (桌面客户端)"
  ],
  [
    "Archive Workspace",
    "归档工作区"
  ],
  [
    "Current workspace",
    "当前工作区"
  ],
  [
    "Extension (Cider)",
    "扩展插件 (Cider)"
  ],
  [
    "Google (internal)",
    "Google (内部版)"
  ],
  [
    "No agents running",
    "没有正在运行的代理"
  ],
  [
    "Prompt too simple",
    "提示词过短或过于简单"
  ],
  [
    "Inspected commit",
    "已检查提交"
  ],
  [
    "Manifest Changes",
    "清单文件更改"
  ],
  [
    "Terms of Service",
    "服务条款"
  ],
  [
    "Too many surveys",
    "问卷调查过于频繁"
  ],
  [
    "Archive project",
    "归档项目"
  ],
  [
    "Import success:",
    "导入成功："
  ],
  [
    "CitC Workspace",
    "CitC 工作区"
  ],
  [
    "Input required",
    "需要用户输入"
  ],
  [
    "Opened browser",
    "已打开浏览器"
  ],
  [
    "Typeahead menu",
    "自动补全菜单"
  ],
  [
    "Cog Workspace",
    "Cog 工作区"
  ],
  [
    "No Compaction",
    "无压缩"
  ],
  [
    "System Prompt",
    "系统提示词"
  ],
  [
    "Web (desktop)",
    "Web (桌面端网页)"
  ],
  [
    "Google Sheets",
    "Google 表格"
  ],
  [
    "Confirm Quit",
    "确认退出"
  ],
  [
    "Google Drive",
    "Google 云端硬盘"
  ],
  [
    "Notification",
    "通知"
  ],
  [
    "Web (mobile)",
    "Web (移动端网页)"
  ],
  [
    "Weekly limit",
    "每周限额"
  ],
  [
    "Jetski Chat",
    "Jetski 聊天"
  ],
  [
    "Last 7 days",
    "最近 7 天"
  ],
  [
    "Google Docs",
    "Google 文档"
  ],
  [
    "CitC Clone",
    "CitC 克隆"
  ],
  [
    "Scratchpad",
    "便签草稿"
  ],
  [
    "View Debug",
    "查看调试信息"
  ],
  [
    "Best of N",
    "Best-of-N 多路优选"
  ],
  [
    "Extension",
    "浏览器插件/扩展"
  ],
  [
    "In a rush",
    "时间紧迫"
  ],
  [
    "No Layout",
    "无布局"
  ],
  [
    "Step Type",
    "步骤类型"
  ],
  [
    "Explored",
    "已探索"
  ],
  [
    "Nickname",
    "昵称"
  ],
  [
    "Read URL",
    "读取 URL"
  ],
  [
    "Context",
    "上下文"
  ],
  [
    "Discard",
    "放弃更改"
  ],
  [
    "Warning",
    "警告"
  ],
  [
    "Ignore",
    "忽略"
  ],
  [
    "Media",
    "媒体文件"
  ],
  [
    "Notes",
    "笔记便签"
  ],
  [
    "Diff",
    "差异对比"
  ],
  [
    "Labs",
    "实验室"
  ],
  [
    "TOOL",
    "工具"
  ],
  [
    "USER",
    "用户"
  ],
  [
    "Pages",
    "页面"
  ],
  [
    "Uploaded files and connected resources are mounted in your cloud environment.",
    "已上传的文件与已连接的资源将挂载到您的云端环境中。"
  ],
  [
    "Stored and mounted in your cloud environment",
    "存储在云端并挂载至您的云端环境"
  ],
  [
    "Uploaded project files and in-chat attachments are stored on Google servers and mounted into your cloud sandbox so your agent can read and work with them.",
    "上传的项目文件与对话附件将安全存储在 Google 服务器上，并自动挂载至云端沙箱供智能体读取与处理。"
  ],
  [
    "Connected Google Drive and GitHub resources",
    "已连接的 Google 云端硬盘与 GitHub 资源"
  ],
  [
    "Files, folders, and repositories you connect are accessible to your agent in this project, including during background or scheduled runs.",
    "您连接的文件、文件夹与代码仓库可供本项目中的智能体访问，包括在后台任务或定时计划运行期间。"
  ],
  [
    "Manage and delete your data anytime",
    "随时管理与删除您的数据"
  ],
  [
    "Remove individual uploaded files or connected resources in Project Settings, or delete a project or conversation to remove its stored files.",
    "您可随时在“项目设置”中移除单个上传文件或已连接资源，或通过删除项目、对话来彻底清除其存储的文件。"
  ],
  [
    "Files and resources in cloud workspaces",
    "云端工作区中的文件与资源说明"
  ],
  [
    "Here's how uploaded files, attachments, and connected resources work in your cloud environment",
    "以下为您上传的文件、附件及已连接资源在云端环境中的工作方式说明"
  ],
  [
    "Avoid uploading highly sensitive data and verify actions taken by your agent. Make sure you have the",
    "请避免上传高度敏感数据，并仔细核实智能体执行的操作。请确保您拥有相应的"
  ],
  [
    "Prohibited Use Policy",
    "禁止使用政策"
  ],
  [
    "Google Antigravity Terms of Service",
    "Google Antigravity 服务条款"
  ],
  [
    "Google Privacy Policy",
    "Google 隐私权政策"
  ],
  [
    "Failed to load resources",
    "加载资源失败"
  ],
  [
    "Whatever the voice-engine-addr flag serves you.",
    "使用 voice-engine-addr 启动参数所指定的语音引擎服务。"
  ],
  [
    "Default (Mendel)",
    "默认引擎 (Mendel)"
  ],
  [
    "Copy Trajectory ID",
    "复制轨迹 ID"
  ],
  [
    "Open Trajectory Debug View",
    "打开轨迹调试视图"
  ],
  [
    "Fork in Current Workspace",
    "在当前工作区中分支对话"
  ],
  [
    "Fork in Shared Workspace",
    "在共享工作区中分支对话"
  ],
  [
    "Fork in New Workspace",
    "在新工作区中分支对话"
  ],
  [
    "Fork conversation in this folder",
    "在此文件夹中分支对话"
  ],
  [
    "// Greet a user by name",
    "// 按名称向用户问好"
  ],
  [
    "Members",
    "成员"
  ],
  [
    "Owner",
    "所有者"
  ],
  [
    "Controls whether terminal commands require your approval before running.\n\nNote: A change to this setting will only apply to new messages sent to the agent. In-progress responses will use the previous setting value.",
    "控制终端命令在运行前是否需要您的批准。\n\n注意：对此设置的更改仅适用于发送给智能体的新消息，正在进行的回复仍使用之前的设置。"
  ],
  [
    "VCS used when creating a new workspace, including workspaces generated based off your initial prompt.",
    "创建新工作区（包括根据初始提示词生成的工作区）时使用的版本控制系统。"
  ],
  [
    "Optional branch or ref used when creating a new Cog workspace (defaults to main if unset).",
    "创建新 Cog 工作区时使用的可选分支或引用（未设置时默认为 main）。"
  ],
  [
    "Sync newly created JJ worktrees to head when starting a conversation.",
    "在开始对话时将新创建的 JJ 工作树同步至最新提交。"
  ],
  [
    "Electron (Android Desktop)",
    "Electron (Android 桌面端)"
  ],
  [
    "Web (desktop, PWA)",
    "Web 端 (桌面 PWA)"
  ],
  [
    "Web (desktop, remote control, PWA)",
    "Web 端 (桌面远程控制 PWA)"
  ],
  [
    "Web (mobile, PWA)",
    "Web 端 (移动 PWA)"
  ],
  [
    "Web (mobile, remote control, PWA)",
    "Web 端 (移动远程控制 PWA)"
  ],
  [
    "Extension (Antigravity IDE)",
    "扩展插件 (Antigravity IDE)"
  ],
  [
    "Extension (Eclipse)",
    "扩展插件 (Eclipse)"
  ],
  [
    "Chief of Staff canvas",
    "智能幕僚画布"
  ],
  [
    "Could not create Cog workspace",
    "无法创建 Cog 工作区"
  ],
  [
    "Search Google Drive",
    "搜索 Google 云端硬盘"
  ],
  [
    "Chief of Staff voice mode is active",
    "智能幕僚语音模式已激活"
  ],
  [
    "Target text in PDF...",
    "PDF 中的目标文本..."
  ],
  [
    "Write a comment...",
    "撰写评论..."
  ],
  [
    "Download PDF",
    "下载 PDF"
  ],
  [
    "Verify that these licenses were provided by your administrator and that you trust the project ID before proceeding. Account activity and data may be logged by your organization.",
    "在继续之前，请确认这些许可证由您的管理员提供，并且您信任该项目 ID。您的账号活动和数据可能会被您的组织记录。"
  ],
  [
    "Your Antigravity use will be associated with provided project. Make sure you trust the project ID before proceeding. Account activity and data may be logged by your organization.",
    "您的 Antigravity 使用情况将与所提供的项目关联。在继续之前请确保您信任该项目 ID，账号活动和数据可能会被您的组织记录。"
  ],
  [
    "Running (Dev only)",
    "正在运行 (仅限开发模式)"
  ],
  [
    "(Specific to this client's truncation and pagination)",
    "（特定于当前客户端的截断与分页设置）"
  ],
  [
    "Terms of Service & Data Use",
    "服务条款与数据使用"
  ],
  [
    "AI coding agents are known to have certain security risks, including autonomous code execution, data exfiltration, prompt injection and supply chain risks. Ensure that you monitor and verify all actions taken by the agent.",
    "AI 编程智能体存在一定的已知安全风险，包括自主代码执行、数据外泄、提示词注入与供应链风险。请确保您监督并核实智能体执行的所有操作。"
  ],
  [
    "Terms and Privacy:",
    "条款与隐私政策："
  ],
  [
    "Password Prompt Blocked",
    "密码输入提示已拦截"
  ],
  [
    "Entering your corp password in the web terminal triggers a Chrome Password Alert (Watchword) forced password reset, so this prompt was automatically cancelled.",
    "在网页终端中输入企业密码会触发 Chrome 密码警报并强制重置密码，因此该提示已被自动取消。"
  ],
  [
    "Allow Next Non-Corp Prompt",
    "允许下一次非企业密码提示"
  ],
  [
    "Change VCS in General settings, under Advanced",
    "可在“常规设置 -> 高级”中更改版本控制系统 (VCS)"
  ],
  [
    "Google3 projects are deprecated",
    "Google3 项目已弃用"
  ],
  [
    "Chat anyways",
    "仍然继续对话"
  ],
  [
    "Open in Cider",
    "在 Cider 中打开"
  ],
  [
    "New Coordinator",
    "新建协调器"
  ],
  [
    "e.g. Release helper",
    "例如：发布助手"
  ],
  [
    "What should this coordinator accomplish?",
    "此协调器应完成什么目标？"
  ],
  [
    "New Side Question",
    "新建旁路提问"
  ],
  [
    "Gemini Flash Next",
    "Gemini Flash Next (预览版)"
  ],
  [
    "Open Blame in Code Search",
    "在代码搜索中打开 Git Blame"
  ],
  [
    "Stay up to date.",
    "保持最新状态。"
  ],
  [
    "Refresh gcert Credentials",
    "刷新 Google 身份凭据 (gcert)"
  ],
  [
    "Daily limit",
    "每日配额上限"
  ],
  [
    "No update service found",
    "未检测到可用的更新服务"
  ],
  [
    "Type validation failed",
    "类型校验失败"
  ],
  [
    "Downloading Update",
    "正在下载更新"
  ],
  [
    "Install Update",
    "安装更新"
  ],
  [
    "Installing Update",
    "正在安装更新"
  ],
  [
    "GitHub API rate limit exceeded. Try again shortly.",
    "已超过 GitHub API 访问速率限制。请稍后重试。"
  ],
  [
    "Your sign-in needs an update. Sign in again to use Voice.",
    "您的登录状态需要更新。请重新登录以使用语音模式。"
  ],
  [
    "Privacy Settings",
    "隐私设置"
  ],
  [
    "System Settings",
    "系统设置"
  ],
  [
    "Atom One Light",
    "Atom One 浅色主题"
  ],
  [
    "Atom One Dark",
    "Atom One 深色主题"
  ],
  [
    "connect() resolved to an unexpected value",
    "connect() 返回了意外的值"
  ],
  [
    "Hide Error",
    "隐藏错误"
  ],
  [
    "Show Error",
    "显示错误"
  ],
  [
    "Cmd+click to open",
    "按住 Cmd 并点击打开"
  ],
  [
    "Ctrl+click to open",
    "按住 Ctrl 并点击打开"
  ],
  [
    "Dismiss text selection notice",
    "关闭文本选中提示"
  ],
  [
    "Cloud Permissions",
    "云端权限"
  ],
  [
    "Enable browser agent",
    "启用浏览器智能体"
  ],
  [
    "Orchestrator",
    "任务编排器"
  ],
  [
    "This side question isn't available in this conversation.",
    "当前对话中不可用此旁路提问。"
  ],
  [
    "New agent",
    "新建智能体"
  ],
  [
    "No agents",
    "暂无智能体"
  ],
  [
    "Coordinator name",
    "协调器名称"
  ],
  [
    "Choose icon and color",
    "选择图标与颜色"
  ],
  [
    "Filter plugins",
    "筛选插件"
  ],
  [
    "Select",
    "选择"
  ],
  [
    "Include Jetski default customizations",
    "包含默认内置自定义配置"
  ],
  [
    "Microphone blocked",
    "麦克风权限被阻止"
  ],
  [
    "Remote instance is unreachable",
    "远程实例当前不可达"
  ],
  [
    "Failed to send",
    "发送失败"
  ],
  [
    "Failed to capture screenshot",
    "截取屏幕失败"
  ],
  [
    "Render display math in leqno style (left-justified tags).",
    "使用 leqno 样式渲染块级数学公式（编号标签左对齐）。"
  ],
  [
    "Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",
    "开启严格 LaTeX 保真模式（若输入包含 LaTeX 不支持的特性将报错）。"
  ],
  [
    "Git-on-Borg repository used when creating a new Cog workspace from your initial prompt (e.g., chromium/chromium/src or android/platform/superproject).",
    "通过初始提示词创建新 Cog 工作区时使用的 Git-on-Borg 仓库（例如 chromium/chromium/src）。"
  ],
  [
    "Administrator access (UAC)",
    "管理员权限 (UAC)"
  ],
  [
    "Grant one-time administrator access",
    "授予单次管理员权限"
  ],
  [
    "Grant permission",
    "授予权限"
  ],
  [
    "Sensitive action confirmation",
    "敏感操作确认"
  ],
  [
    "Review in Hub",
    "在主界面中审核"
  ],
  [
    "Needs confirmation",
    "需要确认"
  ],
  [
    "Needs permission",
    "需要权限"
  ],
  [
    "You're in control",
    "当前由您接管控制"
  ],
  [
    "Deny && Stop",
    "拒绝并停止"
  ],
  [
    "Let the agent open URLs, read web pages, and interact with browser content. This gives the agent access to important (and often critical) knowledge and methods of validation, but any browser integration does increase exposure to external malicious parties for security exploits.",
    "允许智能体打开网址、读取网页并与页面内容交互。这能让智能体获取重要参考资料及测试验证能力，但接入浏览器环境也会相应增加外部恶意网页带来的安全风险。"
  ],
  [
    "Arize API Key",
    "Arize API 密钥"
  ],
  [
    "API key for Arize AX",
    "用于 Arize AX 的 API 密钥"
  ],
  [
    "Meshy API Key",
    "Meshy API 密钥"
  ],
  [
    "API key for Meshy 3D generation",
    "用于 Meshy 3D 生成的 API 密钥"
  ],
  [
    "Dynatrace API token",
    "Dynatrace API 令牌"
  ],
  [
    "Your Dynatrace environment URL",
    "您的 Dynatrace 环境网址"
  ],
  [
    "Environment URL",
    "环境网址"
  ],
  [
    "Falcon MCP server URL",
    "Falcon MCP 服务器地址"
  ],
  [
    "Your CrowdStrike Falcon MCP server URL",
    "您的 CrowdStrike Falcon MCP 服务器地址"
  ],
  [
    "Platform Token",
    "平台令牌"
  ],
  [
    "Enable terminal sandbox",
    "启用终端沙盒隔离"
  ],
  [
    "Terminal window",
    "终端窗口"
  ],
  [
    "Command prompt",
    "命令提示符"
  ],
  [
    "Are you sure you want to quit?",
    "确定要退出吗？"
  ],
  [
    "There may be agents or background tasks running.",
    "当前可能仍有智能体或后台任务正在运行。"
  ],
  [
    "WSL distro not found",
    "未找到 WSL 发行版"
  ],
  [
    "Antigravity opened on Windows instead.",
    "已在 Windows 本地启动 Antigravity。"
  ],
  [
    "Select Download Folder",
    "选择下载文件夹"
  ],
  [
    "Voice recording is unavailable while the Chief of Staff mic is on",
    "开启主控麦克风期间暂无法使用语音录制"
  ],
  [
    "Render failed",
    "渲染失败"
  ],
  [
    "Failed to render diagram",
    "图表渲染失败"
  ],
  [
    "Developer: Reset NUX",
    "开发者：重置首次体验引导 (NUX)"
  ],
  [
    "Developer: Reset Onboarding",
    "开发者：重置新手引导"
  ],
  [
    "Shares this repository, with a working copy of its own. Uncommitted changes stay behind.",
    "共享此代码仓库并拥有独立工作副本，未提交的更改将留在原处。"
  ],
  [
    "A copy of the workspace snapshot recorded at this step.",
    "此步骤记录的工作区快照副本。"
  ],
  [
    "A full copy of this workspace, uncommitted changes included.",
    "此工作区的完整副本（包含未提交的更改）。"
  ],
  [
    "Rewinds the conversation only. Files in this workspace stay as they are now.",
    "仅回溯对话上下文，工作区中的文件保持现状不变。"
  ],
  [
    "Keeps working in this workspace. Nothing is copied.",
    "继续在此工作区工作，不会复制文件。"
  ],
  [
    "Default (Gemini Pro)",
    "默认 (Gemini Pro)"
  ],
  [
    "Never allow",
    "永不允许"
  ],
  [
    "Default workspace VCS",
    "默认工作区版本控制 (VCS)"
  ],
  [
    "Sync JJ worktrees to head",
    "将 JJ 工作树同步至最新提交"
  ],
  [
    "Create a token",
    "创建令牌"
  ],
  [
    "Stop all desktop agents",
    "停止全部桌面智能体"
  ],
  [
    "Enter Fullscreen",
    "进入全屏"
  ],
  [
    "Exit Fullscreen",
    "退出全屏"
  ],
  [
    "Switch to Dark Mode",
    "切换至深色模式"
  ],
  [
    "Switch to Light Mode",
    "切换至浅色模式"
  ],
  [
    "Dark Mode",
    "深色模式"
  ],
  [
    "Light Mode",
    "浅色模式"
  ],
  [
    "Agent name",
    "智能体名称"
  ],
  [
    "Agent goal",
    "智能体目标"
  ],
  [
    "Coordinator goal",
    "协调者目标"
  ],
  [
    "What should this agent accomplish?",
    "您希望此智能体完成什么任务？"
  ],
  [
    "0 results",
    "0 条结果"
  ],
  [
    "Trajectory Stats",
    "执行轨迹统计"
  ],
  [
    "(no subject)",
    "(无主题)"
  ],
  [
    "Declared by",
    "声明来源"
  ],
  [
    "Started from",
    "启动自"
  ],
  [
    "Started during",
    "启动于"
  ],
  [
    "Initialized with",
    "初始化配置"
  ],
  [
    "Change details unavailable",
    "变更详情暂不可用"
  ],
  [
    "The skill is now available",
    "该技能现已可用"
  ],
  [
    "Its customizations are now available",
    "其自定义配置现已可用"
  ],
  [
    "Sends after agent finishes working.",
    "将在智能体完成当前工作后发送。"
  ],
  [
    "Sends after background work finishes.",
    "将在后台任务完成后发送。"
  ],
  [
    "Waiting for you to confirm a sensitive action",
    "正在等待您确认敏感操作"
  ],
  [
    "Waiting for you to approve computer app access",
    "正在等待您批准电脑应用访问权限"
  ],
  [
    "Waiting for approval to grant administrator access",
    "正在等待批准授予管理员权限"
  ],
  [
    "Comments unavailable at this screen size",
    "当前屏幕尺寸下暂不支持批注"
  ],
  [
    "Docs, Sheets, Slides, and folders",
    "文档、表格、幻灯片与文件夹"
  ],
  [
    "Free tier conversations may be used to improve Google products and AI models, and may be reviewed by people. Avoid sharing confidential information.",
    "免费版对话可能会被用于改进 Google 产品和 AI 模型，并可能由人工审阅。请勿分享机密信息。"
  ],
  [
    "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.",
    "开启后，当您的模型配额用完时，Antigravity 会使用您的 AI 点数来完成模型请求。Antigravity 会始终优先使用您的模型配额，然后再使用 AI 点数。"
  ],
  [
    "Build with Antigravity Plugins",
    "Build with Antigravity 插件"
  ],
  [
    "Delete All Antigravity Data?",
    "确定要删除所有 Antigravity 数据吗？"
  ],
  [
    "Open Antigravity panel",
    "打开 Antigravity 面板"
  ],
  [
    "Receive product updates, tips, and promotions from Google Antigravity via email.",
    "通过电子邮件接收 Google Antigravity 的产品更新、实用技巧和促销信息。"
  ],
  [
    "Welcome to Antigravity",
    "欢迎使用 Antigravity"
  ],
  [
    "Sign in from the Antigravity panel.",
    "请从 Antigravity 面板登录。"
  ],
  [
    "Sign in to use Antigravity!",
    "登录即可使用 Antigravity！"
  ],
  [
    "Detected setup that can be added to Antigravity",
    "可添加到 Antigravity 的已检测配置"
  ],
  [
    "Sorry, this account is ineligible to use Antigravity",
    "抱歉，此账号不符合使用 Antigravity 的条件"
  ],
  [
    "When toggled on, Antigravity collects usage data to help Google enhance performance and features.",
    "开启后，Antigravity 会收集使用情况数据，帮助 Google 改进性能和功能。"
  ],
  [
    "Bring rules, skills, MCP servers, and recent local chats from other coding apps into Antigravity.",
    "将其他编程应用中的规则、skill、MCP 服务器和近期本地对话导入 Antigravity。"
  ],
  [
    "Further action is required to use Antigravity",
    "需要完成进一步操作才能使用 Antigravity"
  ],
  [
    "Get Anything Done with Antigravity",
    "借助 Antigravity 轻松完成一切"
  ],
  [
    "Changes take effect after relaunching Antigravity.",
    "更改将在重新启动 Antigravity 后生效。"
  ],
  [
    "Plugins are packaged collections of skills and MCPs to help the Agent in Antigravity work with Google developer products. You can always change your choices in Settings.",
    "插件是包含技能和 MCP 的打包集合，可帮助 Antigravity 中的智能体配合 Google 开发者产品进行工作。您随时可以在设置中更改您的选择。"
  ],
  [
    "Welcome to Antigravity!",
    "欢迎使用 Antigravity！"
  ],
  [
    "Antigravity Data",
    "Antigravity 数据"
  ],
  [
    "There are currently no Build with Antigravity plugins available.",
    "当前没有可用的 Build with Antigravity 插件。"
  ],
  [
    "Delete all Antigravity data",
    "删除所有 Antigravity 数据"
  ],
  [
    "Failed to relaunch Antigravity. Please relaunch manually.",
    "未能重新启动 Antigravity。请手动重新启动。"
  ],
  [
    "Select Antigravity Theme",
    "选择 Antigravity 主题"
  ],
  [
    "Compact the conversation now (summarize history to free up the context window).",
    "立即压缩当前对话（总结历史记录以释放上下文窗口）。"
  ],
  [
    "Google Calendar",
    "Google 日历"
  ],
  [
    "Connect to Google Workspace, including Docs, Sheets, Slides, Drive, Calendar, and Gmail.",
    "连接 Google Workspace，涵盖文档、表格、幻灯片、云端硬盘、日历与 Gmail。"
  ],
  [
    "Read, write, and format spreadsheets.",
    "读取、编辑与格式化电子表格。"
  ],
  [
    "Read, draft, and edit docs.",
    "读取、起草与编辑文档。"
  ],
  [
    "Search, read, draft, and send emails in Gmail.",
    "在 Gmail 中搜索、阅读、起草并发送邮件。"
  ],
  [
    "Check availability, schedule events, and RSVP.",
    "查看空闲时间、安排日程并回复活动邀请。"
  ],
  [
    "Read, edit, and export presentations.",
    "读取、编辑与导出演示文稿。"
  ],
  [
    "Build on Google's developer platforms, including Android, Chrome, Gemini, and Google Cloud.",
    "基于 Google 开发者平台构建应用，涵盖 Android、Chrome、Gemini 与 Google Cloud。"
  ],
  [
    "Reliable automation, in-depth debugging, and performance analysis in Chrome using Chrome DevTools and Puppeteer",
    "借助 Chrome DevTools 与 Puppeteer 在 Chrome 中实现稳定自动化、深度调试与性能分析。"
  ],
  [
    "Core tools and knowledge required to develop for Android.",
    "Android 开发所需的核心工具与官方文档知识。"
  ],
  [
    "Build applications and shell workflows with the Gemini Interactions API, Decisions API, Live API, Embeddings and File Search RAG, Genie 4 interactive worlds, and Gemini API CLI, including text, image, video, speech, and music generation, managed agents, and real-time multimodal streaming.",
    "使用 Gemini Interactions API、Decisions API、Live API、向量检索 RAG、Genie 4 交互世界及 Gemini API CLI 构建应用与命令行工作流，支持文本、图像、视频、语音、音乐生成与实时多模态流。"
  ],
  [
    "Using the Google Antigravity Python SDK to build AI agents",
    "使用 Google Antigravity Python SDK 构建自主 AI 智能体。"
  ],
  [
    "Modern Web Guidance",
    "现代 Web 开发指南"
  ],
  [
    "Keep your coding agent up to date with the latest web best practices.",
    "让编程智能体紧跟最新的现代 Web 开发最佳实践。"
  ],
  [
    "Design, creative, and media tools.",
    "设计、创意与多媒体工具。"
  ],
  [
    "Create, edit, review, resize, and brand-check Canva designs with the Canva MCP server.",
    "通过 Canva MCP 服务器创建、编辑、审阅、调整尺寸并进行品牌合规检查。"
  ],
  [
    "Turn Figma designs into production code, map components with Code Connect, and create or edit Figma files in Antigravity.",
    "将 Figma 设计稿转化为生产代码，通过 Code Connect 映射组件，并直接在 Antigravity 中创建或编辑 Figma 文件。"
  ],
  [
    "Create and edit images with Kling Image 4.0, generate Kling 4.0 and Flash videos with supported HDR settings, reuse Elements, and track tasks.",
    "使用可灵图像 4.0 生成与编辑图片，支持 HDR 生成可灵 4.0 / Flash 视频、复用主体元素并跟踪任务进度。"
  ],
  [
    "Give your AI agent 600,000+ real app screens, and the skills to use them. Includes the Mobbin MCP and a skill that redesigns your screen from patterns real apps ship, in your own design system, with the references behind every change.",
    "为 AI 智能体接入 60 万+ 真实应用界面参考，内含 Mobbin MCP 与界面重设计技能，可基于您的设计系统参考标杆应用完成改版。"
  ],
  [
    "Connect your agent to invideo's AI-native video editor. It trims, grades and mixes on a real timeline while you watch every change land.",
    "将智能体接入 invideo AI 原生视频剪辑器，在真实时间线上实时完成剪辑、调色与混音。"
  ],
  [
    "Robot simulation, planning and control, human-robot interaction, and hardware engineering.",
    "机器人仿真、运动规划与控制、人机交互及硬件工程。"
  ],
  [
    "Robotics Overview",
    "机器人开发概览"
  ],
  [
    "Overview and routing guide for the Antigravity Robotics plugin suite and companion CAD and Simulation plugin, plus a skill for packaging and sharing robotics demos.",
    "Antigravity 机器人插件套件与配套 CAD 仿真插件的总览与路由指南，另附机器人演示打包分享技能。"
  ],
  [
    "CAD and Simulation",
    "CAD 与物理仿真"
  ],
  [
    "Build 3D CAD models, PCBs & physics sims with a live 3D viewer — parametric parts, 2D DXF/DWG, schematics, FEA/CFD/SPICE, 3D printing & renders. Runs free local open-source tools or connects to licensed workstation & cloud CAD/ECAD/CAE/BIM.",
    "构建 3D CAD 模型、PCB 与物理仿真并提供实时 3D 预览，涵盖参数化零件、2D DXF/DWG、原理图、FEA/CFD/SPICE、3D 打印与渲染。"
  ],
  [
    "Robotics Planning & Control",
    "机器人规划与控制"
  ],
  [
    "Bring up, calibrate, perceive, plan, and control real and simulated robots: 3D localization, IK, collision-free motion planning, visual servoing, pick-and-place, live REPL, and safety rules.",
    "启动、标定、感知、规划并控制实体与仿真机器人：涵盖 3D 定位、逆运动学、无碰撞路径规划、视觉伺服、抓取放置与安全规则。"
  ],
  [
    "Robotics Simulation (MuJoCo)",
    "机器人仿真 (MuJoCo)"
  ],
  [
    "Build and inspect live MuJoCo Studio simulations, author and audit 3D assets in Blender, run system identification, train GPU RL policies, and stress-test sim-to-real controllers.",
    "构建并检查实时 MuJoCo Studio 仿真，在 Blender 中制作与审查 3D 资产、运行系统辨识、训练 GPU 强化学习策略并压测虚实迁移控制器。"
  ],
  [
    "Human-Robot Interaction",
    "人机交互 (HRI)"
  ],
  [
    "Human-robot interaction (HRI) skills for expressive robot gestures, video-guided gesture imitation in MuJoCo, and social robotics workflows.",
    "用于机器人表现力手势、MuJoCo 视频引导动作模仿及社交机器人工作流的人机交互技能。"
  ],
  [
    "Robotics Hardware Design",
    "机器人硬件设计"
  ],
  [
    "Design, verify, and build 3D-printable robot tools, fixtures, scenes, and articulated desktop robots in MuJoCo with fail-early checks and hobbyist build packs.",
    "在 MuJoCo 中设计、验证并制作可 3D 打印的机器人工具、夹具、场景及关节桌面机器人，支持早期失效检查。"
  ],
  [
    "Science",
    "科学研究"
  ],
  [
    "Agent skills, databases, and interactive viewers for scientific research.",
    "面向科学研究的智能体技能、专业数据库与交互式查看器。"
  ],
  [
    "Scientific Literature",
    "科学文献检索"
  ],
  [
    "Search, synthesize, and review scientific literature, clinical trials, and preprints.",
    "检索、综合梳理并评阅科学文献、临床试验与预印本论文。"
  ],
  [
    "Science Overview",
    "科研工具概览"
  ],
  [
    "Antigravity for science highlights, and an overview of the main science plugins.",
    "Antigravity 科研能力亮点及核心科研插件总览。"
  ],
  [
    "Genomics",
    "基因组学"
  ],
  [
    "AlphaGenome and major genetics databases to analyze DNA variants, gene regulation, and links between genes and disease.",
    "接入 AlphaGenome 与主流遗传学数据库，分析 DNA 变异、基因调控及基因与疾病的关联。"
  ],
  [
    "Structural Biology",
    "结构生物学"
  ],
  [
    "Tools to analyze protein sequence, structure, function, interactions, and pathways.",
    "用于分析蛋白质序列、结构、功能、相互作用与信号通路的专业工具。"
  ],
  [
    "Chemistry",
    "化学分析"
  ],
  [
    "Tools to work with molecules, their properties, and the data associated with them.",
    "用于处理分子结构、理化性质及其相关数据的专业工具。"
  ],
  [
    "Mass Spectrometry",
    "质谱分析"
  ],
  [
    "Collection of tools for tandem mass spectrometry (MS/MS) analysis, including spectrum preprocessing, GNPS and MoNA spectral library search, SIRIUS formula prediction, and MetFrag and MAGMa fragment annotation.",
    "串联质谱 (MS/MS) 分析工具集，支持谱图预处理、GNPS/MoNA 谱库检索、SIRIUS 分子式预测及 MetFrag/MAGMa 碎片注释。"
  ],
  [
    "Plan work, track issues, sign documents, and manage your notes and files.",
    "规划工作、追踪工单、签署文档并管理您的笔记与文件。"
  ],
  [
    "Connect Antigravity to your Notion workspace with the Notion MCP server, plus skills for research, documentation, meeting prep, specs, trackers, and project updates.",
    "通过 Notion MCP 服务器连接您的 Notion 工作区，提供调研、文档、会议筹备、规格书、追踪表与项目周报等技能。"
  ],
  [
    "The product development system for teams and agents. Manage issues, projects, and documents across your Linear workspace from Antigravity.",
    "面向团队与智能体的产品研发协作系统，在 Antigravity 中直接管理 Linear 工作区的议题、项目与文档。"
  ],
  [
    "Teamwork Graph CLI is Atlassian's agent-first interface to your entire work context: Jira issues, Confluence pages, Bitbucket PRs, along with your connected third-party data sources. Purpose-built for coding agents like Antigravity (terminal or desktop), and powered by Atlassian's context graph. Try: \"draft a Jira issue from this PR and link it to the epic.\" Run /twg-setup after install to connect Atlassian Teamwork Graph CLI to Antigravity.",
    "Atlassian 面向智能体的全工作上下文命令行接口，打通 Jira 议题、Confluence 页面、Bitbucket PR 及已连接的第三方数据源。安装后运行 /twg-setup 即可连接。"
  ],
  [
    "Connect Antigravity to Dropbox to search, inspect, summarize, share, collect uploads, organize folders, and clean up files with confirmation for write actions.",
    "将 Antigravity 接入 Dropbox，实现文件搜索、检查、摘要、分享、收集上传、整理目录与清理（写操作均需确认）。"
  ],
  [
    "Connect Antigravity to your ClickUp workspace — manage tasks, track time, and collaborate with your team without switching context.",
    "将 Antigravity 接入您的 ClickUp 工作区，无需切换上下文即可管理任务、追踪工时并与团队协作。"
  ],
  [
    "The AI notepad for meetings. Connect to your meeting history and use your conversation context to get things done.",
    "面向会议的 AI 记事本，连接历史会议纪要并结合对话上下文高效推进待办事项。"
  ],
  [
    "Deploy and host your apps, sites, and their backends.",
    "部署并托管您的应用、网站及后端服务。"
  ],
  [
    "Build, deploy and manage apps on Cloudflare Workers, storage and AI, with platform skills and the Cloudflare API through one MCP server.",
    "通过统一 MCP 服务器调用 Cloudflare API 与平台技能，在 Cloudflare Workers、存储与 AI 平台上构建、部署和管理应用。"
  ],
  [
    "Build and deploy web apps and AI agents on Vercel with skills for Next.js, AI SDK, and cloud services, plus the official Vercel MCP server.",
    "结合 Next.js、AI SDK 技能与官方 Vercel MCP 服务器，在 Vercel 上构建并部署 Web 应用与 AI 智能体。"
  ],
  [
    "Build and deploy on Netlify: functions, edge functions, blobs, database, identity, forms, image CDN, caching, and AI Gateway, plus the Netlify MCP server.",
    "在 Netlify 上构建并部署：支持云函数、边缘函数、存储、数据库、身份认证、表单、图片 CDN、缓存与 AI 网关。"
  ],
  [
    "Deploy, configure, monitor, and troubleshoot apps, databases, and infrastructure on Railway from Antigravity with Railway's agent skill and hosted MCP server.",
    "借助 Railway 技能与托管 MCP 服务器，直接在 Antigravity 中部署、配置、监控并排查 Railway 上的应用与数据库。"
  ],
  [
    "Build, publish, and manage WordPress.com and Jetpack-connected sites. Draft posts, edit blocks, check traffic stats, moderate comments, and manage plugins.",
    "构建、发布并管理 WordPress.com 及 Jetpack 站点：起草文章、编辑区块、查看流量统计、审核评论与管理插件。"
  ],
  [
    "Build Wix apps and headless sites, and manage Wix stores, bookings, CMS and more, with Wix CLI skills and the official Wix MCP server.",
    "借助 Wix CLI 技能与官方 MCP 服务器，构建 Wix 应用与无头站点，并管理商城、预约与 CMS 内容。"
  ],
  [
    "APIs, services, and tools to build, test, secure, and run your apps.",
    "用于构建、测试、加固与运行应用的 API、服务和开发者工具。"
  ],
  [
    "Official Supabase plugin for Antigravity with Supabase skills and MCP access for project management, database work, auth, storage, and Postgres best practices.",
    "Supabase 官方 Antigravity 插件，提供项目管理、数据库开发、身份认证、对象存储与 Postgres 最佳实践技能及 MCP 接入。"
  ],
  [
    "Up-to-date documentation lookup. Pull version-specific documentation and code examples directly from source repositories into your coding agent's context.",
    "实时查阅最新技术文档，直接从源码仓库拉取指定版本的文档与代码示例注入智能体上下文。"
  ],
  [
    "Make your coding agent a better engineer",
    "让您的编程智能体成为更出色的软件工程师。"
  ],
  [
    "Unity's official plugin for Antigravity, with curated skills for game development, monetization, and performance optimization.",
    "Unity 官方 Antigravity 插件，内置游戏开发、商业化变现与性能优化精选技能。"
  ],
  [
    "CodeRabbit is the governance and control layer for agentic software development helping developers trust AI written code.",
    "面向智能体研发的治理与审查控制层，帮助开发者审核并放心采纳 AI 编写的代码。"
  ],
  [
    "Give your agent a real browser: navigate, click, type, screenshot, and extract data from any site, locally or on Browserbase cloud browsers.",
    "为智能体配备真实浏览器：在本地或 Browserbase 云端浏览器上完成跳转、点击、输入、截图与网页数据提取。"
  ],
  [
    "Investigate production issues with real Dynatrace data: problems and root causes, logs, metrics, traces, and vulnerabilities, via skills and the MCP server.",
    "通过技能与 MCP 服务器接入真实 Dynatrace 生产数据，排查故障根因、日志、指标、链路追踪与安全漏洞。"
  ],
  [
    "Business",
    "商业与效率"
  ],
  [
    "Payments, CRM, accounting, data, identity, customer support, marketing, and workflow automation.",
    "支付、客户管理、财会、数据、身份认证、客服、营销与工作流自动化。"
  ],
  [
    "Automate workflows across 10,000+ apps. Run one-off actions or build automations for YouTube, Instagram, Gmail, Facebook Pages, LinkedIn, Slack, Pinterest.",
    "跨 10,000+ 应用自动化工作流，一键执行或编排 YouTube、Instagram、Gmail、Slack、LinkedIn 等平台任务。"
  ],
  [
    "Accept payments and grow your business. Stripe's official MCP server enables AI agents to manage customers, products, prices, payment links, invoices, subscriptions, and refunds, as well as search Stripe documentation.",
    "接入支付并助力业务增长。通过 Stripe 官方 MCP 服务器管理客户、商品、价格、支付链接、发票、订阅、退款并检索官方文档。"
  ],
  [
    "SEO workflows on live Semrush data: keyword research, site audits, backlinks, competitor, traffic and market analytics, PPC, and AI brand visibility.",
    "基于实时 Semrush 数据的 SEO 工作流：关键词研究、站点审计、外链与竞品分析、流量监测、PPC 及 AI 品牌可见度。"
  ],
  [
    "Search and read your Wispr Flow meeting notes, transcripts, scratchpad notes, and calendar events. Read-only access to your own account.",
    "只读检索与查看您账号下的 Wispr Flow 会议笔记、转写文本、草稿便签与日历事件。"
  ],
  [
    "Databricks skills for the CLI, Apps, Lakebase, Model Serving, Lakeflow Jobs, Spark Declarative Pipelines, Declarative Automation Bundles (DABs), and classic-to-serverless migration. On CLI v1.27.0+, the skills tag CLI requests with loaded skill names in the User-Agent, sent to your Databricks workspace or account and, for some auth types, the token provider. Opt out with DATABRICKS_CLI_DISABLE_TELEMETRY=1.",
    "涵盖 CLI、Apps、Lakebase、模型服务、Lakeflow 作业、Spark 声明式管道与无服务器迁移的 Databricks 技能集（可设 DATABRICKS_CLI_DISABLE_TELEMETRY=1 关闭遥测标记）。"
  ],
  [
    "Manage your Bigin CRM from Antigravity: review pipelines, find contacts and deals, log calls, plan follow-ups, and email customers.",
    "在 Antigravity 中管理 Bigin CRM：查看销售管道、查找联系人与商机、记录通话、规划跟进并给客户发送邮件。"
  ],
  [
    "Bring Claude, GPT, Kimi & more into Antigravity. Run a multi-model panel with cross-model reactions, or ask one model for a second opinion. US & Canada only.",
    "将 Claude、GPT、Kimi 等多模型接入 Antigravity，支持多模型圆桌讨论与交叉复核（仅限美国与加拿大地区）。"
  ],
  [
    "Work with local Obsidian vaults using the Obsidian CLI and skills for Markdown, Bases, Canvas, Sync and Publish, web extraction, and templates.",
    "借助 Obsidian CLI 与技能操作本地 Obsidian 知识库，支持 Markdown、数据库、白板、同步发布、网页剪藏与模板。"
  ],
  [
    "Build, test, and manage n8n workflows and Agents through your instance MCP server. Use official skills for node setup, credentials, and debugging.",
    "通过实例 MCP 服务器构建、测试并管理 n8n 工作流与智能体，内置节点配置、凭据与调试官方技能。"
  ],
  [
    "Adspirer Marketing Analytics",
    "Adspirer 营销分析"
  ],
  [
    "Read-only marketing analytics: report spend, conversions, CPA and ROAS across ad platforms, GA4 and Search Console. It never changes your accounts.",
    "只读营销数据分析：跨广告平台、GA4 与 Search Console 汇总花费、转化、CPA 与 ROAS，绝不改动您的账号。"
  ],
  [
    "Generate and edit 3D models from text or images, including texturing, segmentation, rigging and animation, for games, apps and 3D printing with the Tripo API.",
    "通过 Tripo API 文生/图生并编辑 3D 模型，支持贴图、分割、骨骼绑定与动画，适用于游戏、应用与 3D 打印。"
  ],
  [
    "Transcribe meetings, interviews, podcasts and videos in 119 languages, then write minutes, show notes and subtitles from the transcripts.",
    "支持 119 种语言的会议、访谈、播客与视频转写，并自动生成会议纪要、节目大纲与字幕。"
  ],
  [
    "Search and access more data. Search the web, scrape any page into clean Markdown or structured data, and interact with live pages through hosted Firecrawl MCP.",
    "通过托管 Firecrawl MCP 搜索全网、将任意网页抓取为干净的 Markdown 或结构化数据，并与实时网页交互。"
  ],
  [
    "See what GPTBot, ClaudeBot, PerplexityBot and other AI crawlers get from a website. Skills and a remote MCP server for robots.txt checks, AI visibility scans and agent directory listings.",
    "查看 GPTBot、ClaudeBot、PerplexityBot 等 AI 爬虫抓取到的网站内容，提供 robots.txt 检查与 AI 可见度扫描。"
  ],
  [
    "Shared codebase context for Antigravity: search indexed code, trace callers and dependencies, check change impact, and recall team Memory.",
    "面向 Antigravity 的团队代码库共享上下文：检索已索引代码、追踪调用链与依赖、评估变更影响并召回团队记忆。"
  ],
  [
    "Generate 3D models from text or images with Meshy, then texture them and download game-ready GLB, FBX, OBJ and USDZ files, using your Meshy credits.",
    "使用 Meshy 点数文生/图生 3D 模型并自动上材质，支持导出游戏就绪的 GLB、FBX、OBJ 与 USDZ 文件。"
  ],
  [
    "Review pull requests, triage issues, debug GitHub Actions runs, and call the GitHub API from your AI tools. Sets up the official gh CLI for you.",
    "审查 PR、分拣 Issue、排查 GitHub Actions 流水线并调用 GitHub API，同时自动为您配置官方 gh CLI。"
  ],
  [
    "Create product images, marketing visuals, videos and presentations with Designkit. Revise existing designs and export presentation files.",
    "使用 Designkit 创作商品图、营销视觉、视频与演示文稿，支持修订已有设计并导出幻灯片文件。"
  ],
  [
    "Design pages, components, and snippets in Subframe, a visual design tool built on HTML and CSS. Find inspiration in real websites and manage your theme and tokens.",
    "在基于 HTML/CSS 的可视化工具 Subframe 中设计页面、组件与代码片段，管理主题和设计令牌。"
  ],
  [
    "Create images, logos, slide decks, videos, ads, game art and documents with Wixel, the AI design studio by Wix, without leaving your editor.",
    "无需离开编辑器，直接使用 Wix 旗下 AI 设计工作室 Wixel 创作图片、Logo、幻灯片、视频、广告与游戏美术。"
  ],
  [
    "Remote Desktop Commander",
    "远程桌面指挥官"
  ],
  [
    "Use files, terminal and processes on your own computers from Antigravity, through Desktop Commander's hosted remote MCP server.",
    "通过 Desktop Commander 托管远程 MCP 服务器，在 Antigravity 中操作您自己电脑上的文件、终端与进程。"
  ],
  [
    "Legal Data Hunter",
    "法律数据检索"
  ],
  [
    "Search and resolve primary legal sources across 230+ jurisdictions: legislation, case law, and citations, via the Legal Data Hunter MCP.",
    "通过 Legal Data Hunter MCP 检索并解析全球 230+ 司法管辖区的法规、判例与权威引注。"
  ],
  [
    "Deep Review",
    "深度审稿查看器"
  ],
  [
    "Interactive Deep Review manuscript and margin-comments viewer inside Antigravity with PDF bounding-box highlights, citation repair, live chat follow-up, and safe manuscript revisions.",
    "内置于 Antigravity 的交互式文稿与批注审阅器，支持 PDF 选框高亮、引文修复、对话跟进与安全修订。"
  ],
  [
    "Descrybe Legal Engine",
    "Descrybe 法律引擎"
  ],
  [
    "Research U.S. case law, statutes, regulations, and court rules. Find authorities, check quotations against opinions, and see how later courts cite a case.",
    "检索美国判例法、成文法、法规与法院规则，核对引文并追踪后续法院对判例的引用情况。"
  ],
  [
    "Antigravity CLI plugin for Sinch: Conversation API (SMS, RCS, WhatsApp), Voice, Verification, Fax, Numbers, 10DLC, Email (Mailgun, Mailjet), and more",
    "Sinch 官方 CLI 插件，涵盖会话通信（短信、RCS、WhatsApp）、语音、验证、传真、号码与邮件服务。"
  ],
  [
    "Investigate cloud risk from your IDE: query Orca alerts, assets, attack paths, CVEs and compliance posture, and triage findings with Orca's MCP server.",
    "在 IDE 内排查云安全风险：通过 Orca MCP 服务器查询告警、资产、攻击路径、CVE 漏洞与合规态势。"
  ],
  [
    "Connect to your managed Looker MCP server to explore data, run saved Looks, build dashboards, and validate LookML.",
    "连接托管 Looker MCP 服务器以探索数据、运行已保存视图、搭建仪表盘并校验 LookML。"
  ],
  [
    "Midpage Legal Research",
    "Midpage 法律研究"
  ],
  [
    "Research US case law, statutes, and regulations, plus live dockets from federal and state courts. A Midpage account is required.",
    "检索美国判例法、成文法、法规以及联邦和州法院实时案卷（需使用 Midpage 账号）。"
  ],
  [
    "Bird is the communications infrastructure AI agents operate: email, SMS, and WhatsApp Business, with a delivery timestamp or the exact failure reason.",
    "供 AI 智能体调用的通信基础设施，支持邮件、短信与 WhatsApp Business，并返回送达时间戳或精确失败原因。"
  ],
  [
    "Search European procurement data and manage your tender pipeline.",
    "检索欧洲招投标采购数据并管理您的投标进度管道。"
  ],
  [
    "Design, update, and publish websites with Framer",
    "使用 Framer 设计、更新并发布网站。"
  ],
  [
    "Create 3D models, worlds, materials, and asset packs from Antigravity. Inspect your Mint projects and retrieve finished assets, including GLB models.",
    "在 Antigravity 中创建 3D 模型、场景、材质与资产包，检查 Mint 项目并获取 GLB 等成品模型。"
  ],
  [
    "Export Google Antigravity agent, model, tool, and sub-agent spans through the CoreWeave Forge SDK.",
    "通过 CoreWeave Forge SDK 导出 Google Antigravity 的智能体、模型、工具与子智能体追踪跨度数据。"
  ],
  [
    "Use legal methods and guidance shared by practitioners directly in Antigravity. Discover legal agent skills and apply their authors' methodologies.",
    "直接在 Antigravity 中复用法律实务专家分享的方法论与技能指南。"
  ],
  [
    "U.S. immigration law research: published and unpublished BIA/AAO and federal cases, INA/CFR, USCIS policy, citator validity checks, and visa bulletins.",
    "美国移民法研究：涵盖 BIA/AAO 及联邦判例、INA/CFR、USCIS 政策、引注效力核查与签证排期公告。"
  ],
  [
    "Easily deploy managed PostgreSQL (pg), Kafka, OpenSearch, Clickhouse and other databases, streaming and apps. Free tier available, up and running in minutes.",
    "几分钟内轻松部署托管 PostgreSQL、Kafka、OpenSearch、ClickHouse 等数据库与流服务（提供免费额度）。"
  ],
  [
    "Search U.S. case law, federal dockets and filings, judges and oral arguments from CourtListener, and verify legal citations. Includes skills for legal research, citation checking, docket research and judge research.",
    "从 CourtListener 检索美国判例、联邦案卷、法官与口头辩论记录，并核验法律引注。"
  ],
  [
    "Search patent publications and non-patent literature, check patent status, and look up patent law and standards with Solve Intelligence.",
    "借助 Solve Intelligence 检索专利公开文献与非专利文献、查询专利状态及专利法规标准。"
  ],
  [
    "Create images and videos from your store's products, manage your media library and read store analytics with Tolstoy.",
    "使用 Tolstoy 基于店铺商品生成图文与视频素材，管理媒体库并查看店铺分析数据。"
  ],
  [
    "Search legislation, regulation, hearings and transcripts, and read your PolicyMate feed, daily briefings and upcoming events.",
    "检索立法、法规、听证会与文字记录，并阅读您的 PolicyMate 动态、每日简报与近期日程。"
  ],
  [
    "Build and manage Whenever workflow automations from Antigravity: write and save workflows, turn them on, and read the results of past runs.",
    "在 Antigravity 中构建并管理 Whenever 自动化工作流：编写保存、启用开关并查看历史运行结果。"
  ],
  [
    "Direct access to the US state trial court system, enabling legal research and insights on cases, verdicts, judges, attorneys, motions, litigation trends, and more - all grounded and sourced from trial court data and documents.",
    "直连美国州级初审法院数据系统，提供基于真实卷宗的案件、判决、法官、律师、动议及诉讼趋势研究。"
  ],
  [
    "Search what LegalQuants members know about legal AI: community discussions, curated notes and your member profile. Sign in with your LegalQuants account.",
    "检索 LegalQuants 社区关于法律 AI 的讨论、精选笔记与个人资料（需登录 LegalQuants 账号）。"
  ],
  [
    "Civil legal guidance for people handling a U.S. court case without a lawyer: assess a case, find procedural deadlines, and get next steps.",
    "面向无代理律师处理美国民事诉讼当事人的自助指引：评估案情、查找程序期限并获取下一步建议。"
  ],
  [
    "Explore Braintrust traces, investigate agent failures, manage prompts and datasets, and run evaluations from your Antigravity workspace.",
    "在 Antigravity 工作区中查看 Braintrust 追踪链路、排查智能体失败原因、管理提示词与数据集并运行评测。"
  ],
  [
    "Manage your WordPress website with AI: create drafts, update WooCommerce products, improve SEO and work with supported page builders.",
    "借助 AI 管理 WordPress 网站：创建文章草稿、更新 WooCommerce 商品、优化 SEO 并协作编辑页面构建器。"
  ],
  [
    "Work with your Ideals virtual data rooms: find and read documents, manage rooms, folders, users and permissions, and handle Q&A for due diligence.",
    "操作您的 Ideals 虚拟数据室：查找阅读文档、管理房间/目录/成员权限并处理尽职调查问答。"
  ],
  [
    "Publish files made with Antigravity as live websites on Tiiny Host with a shareable link, and list, update or delete your Tiiny Host sites.",
    "将 Antigravity 生成的文件一键发布到 Tiiny Host 在线托管并获取分享链接，支持列举、更新或删除站点。"
  ],
  [
    "Generate, run, and debug app tests on real Android and iOS devices, manage test cases, and get AI root-cause analysis on failures.",
    "在真实 Android 与 iOS 设备上生成、运行并调试应用测试，管理测试用例并获取 AI 故障根因分析。"
  ],
  [
    "Search current public developer documentation for libraries, frameworks, SDKs, and APIs, and get relevant excerpts with source links.",
    "检索主流开源库、框架、SDK 与 API 的最新公开文档，并返回附带原文链接的相关摘录。"
  ],
  [
    "DirectCase Legal Search",
    "DirectCase 法律检索"
  ],
  [
    "Legal research over national and EU law for lawyers: legislation, case law and regulatory decisions, every result linked to its source.",
    "面向律师的国家与欧盟法律检索：涵盖法规、判例与监管裁决，每条结果均附原始出处链接。"
  ],
  [
    "Ask questions across your contracts and get answers quoted from the clause text, find provisions, and redline documents in your Syntheia workspace.",
    "在 Syntheia 工作区中跨合同提问并引用条款原文作答，快速查找条款并对文档进行修订标红。"
  ],
  [
    "General guidance for licensed professionals facing licensing-board complaints, investigations, CE audits, deadlines and next steps. Not legal advice.",
    "为面临执业委员会投诉、调查、继续教育审计与期限节点持证专业人士提供的通用指引（非正式法律意见）。"
  ],
  [
    "Cited financial research on companies, sectors, countries and markets: earnings, valuation, comps, risk, themes and macro, from licensed data.",
    "基于授权数据的附引注金融研究：覆盖公司财报、估值、可比分析、风险、行业主题与宏观市场。"
  ],
  [
    "Manage Shopify store data through Matrixify: bulk import, export, update, and migrate.",
    "通过 Matrixify 批量导入、导出、更新与迁移 Shopify 店铺数据。"
  ],
  [
    "Research and note up New Zealand case law and legislation, read judgment text, and search persuasive England & Wales authority. A Res Ipsa account is required.",
    "检索新西兰判例与法规、阅读判决全文并查询英格兰与威尔士参考判例（需 Res Ipsa 账号）。"
  ],
  [
    "Reliable Polish, Lithuanian and EU legal sources – legal acts and court rulings, including ECJ rulings, plus ECHR case law. Every result has a link your agent can cite.",
    "权威的波兰、立陶宛与欧盟法律信源（含欧盟法院与欧洲人权法院判例），每条结果均提供可引用链接。"
  ],
  [
    "AI assistant for legal teams. Connect your GC AI workspace to ask legal questions grounded in your documents, draft contracts and memos, review and redline agreements, and run your team's playbooks.",
    "面向法务团队的 AI 助手，连接 GC AI 工作区基于文档问答、起草合同备忘录、审阅修订协议并执行团队合规手册。"
  ],
  [
    "Connect Harvey's legal AI to Antigravity for general legal Q&A, Vault project document analysis, and specialized knowledge source research.",
    "将 Harvey 法律 AI 接入 Antigravity，支持通用法律问答、Vault 项目文档分析与专业知识库检索。"
  ],
  [
    "Build Learnosity integrations with answers from Learnosity's own documentation, API references and integration Skills, with citations.",
    "基于 Learnosity 官方文档、API 参考与集成技能，附带出处引用快速构建 Learnosity 集成方案。"
  ],
  [
    "Run your comethru workspace: events, tickets, guests, parties, contacts, messages, conferences, door, venues, promoters and sales reports, within your role.",
    "按权限管理您的 comethru 工作区：活动、票务、嘉宾、联系人、消息、场地、推广方与销售报表。"
  ],
  [
    "Search, read and cite official legislation, case law and regulatory texts from the European Union, Luxembourg, Belgium, Spain and France.",
    "检索、阅读并引用欧盟、卢森堡、比利时、西班牙与法国的官方立法、判例和监管文本。"
  ],
  [
    "Draft client-ready legal documents through natural conversation. Every document is generated deterministically from your firm's approved precedents in Smarter Drafter.",
    "通过自然对话起草可交付客户的法律文书，每份文档均严格依据律所在 Smarter Drafter 核准的范本生成。"
  ],
  [
    "Real-time SAST guardrails, supply chain package risk enrichment, and secrets/SCA scanning of agent file edits, powered by Palo Alto Networks Cortex AppSec.",
    "由 Palo Alto Networks Cortex AppSec 提供支持的实时静态代码安全护栏、供应链依赖风险分析与密钥/SCA 扫描。"
  ],
  [
    "Connect Antigravity to Datasite to discover deal rooms, search permitted content, review Q&A, and manage supported M&A workflows under existing access controls.",
    "在现有权限控制下将 Antigravity 接入 Datasite，查找交易室、检索授权文档、审阅问答并管理并购流程。"
  ],
  [
    "Research legal topics, compare business structures, explore LLC formation packages, and connect with licensed LegalZoom attorneys via MCP.",
    "研究法律议题、对比企业架构、了解 LLC 注册方案，并通过 MCP 对接 LegalZoom 持证律师。"
  ],
  [
    "Lawstronaut Legal Research",
    "Lawstronaut 法律研究"
  ],
  [
    "Search legislation, regulations, and court decisions across jurisdictions, and retrieve source documents for legal research directly in Antigravity.",
    "在 Antigravity 中跨司法管辖区检索法规与法院判决，并直接获取原始法律文件。"
  ],
  [
    "Connect to the official Blender Lab MCP server to inspect, create, and edit 3D scenes in Blender.",
    "连接官方 Blender Lab MCP 服务器，在 Blender 中检查、创建与编辑 3D 场景。"
  ],
  [
    "Search the live web and read public pages with Bright Data. Pages come back as clean markdown, one at a time or up to five in a single call.",
    "借助 Bright Data 搜索实时网页并读取公开页面，单次调用可返回最多 5 个干净的 Markdown 页面。"
  ],
  [
    "Search your firm's documents, read source material, and run legal research tasks with DeepJudge.",
    "使用 DeepJudge 检索律所内部文档、阅读原始材料并执行法律研究任务。"
  ],
  [
    "Search global trademark registers, patent databases, and IP litigation records with Clarivate IPOne (CompuMark, Derwent, and Darts-IP).",
    "通过科睿唯安 Clarivate IPOne 检索全球商标注册库、专利数据库与知识产权诉讼记录。"
  ],
  [
    "Search, summarise and answer questions about the contracts in your Juro repository, create contracts from your Juro templates, update contract details, upload and download documents, and send contracts for review and approval.",
    "在 Juro 合同库中检索、总结与问答，基于模板创建合同、更新详情、收发文档并提交审阅审批。"
  ],
  [
    "Record work, get insights about your time.",
    "自动记录工作轨迹，洞察您的工时分配。"
  ],
  [
    "Legal AI for in-house counsel: answers and Word redlines that start from your positions and add what L Suite peers do, with linked sources.",
    "面向企业内部法务的法律 AI：立足本方立场提供解答、Word 修订标红与同行实践参考，附带出处链接。"
  ],
  [
    "Search the live web, fetch content from known URLs, and get cited answers, step-by-step reasoning, and deep research in Antigravity via Perplexity's hosted MCP server and skill.",
    "通过 Perplexity 托管 MCP 服务器与技能实现实时联网搜索、网页抓取、附引注解答、分步推理与深度研究。"
  ],
  [
    "Google Cloud: Antigravity Apps",
    "Google Cloud：Antigravity 应用"
  ],
  [
    "Build, deploy, and operate on Google Cloud from your coding agent: get a no-cost project (if eligible) and ship a full-stack web app using Cloud Run and Firebase, or work safely in an existing Google Cloud codebase with gcloud, authentication, and grounded Google Cloud documentation.",
    "直接通过编程智能体在 Google Cloud 上构建、部署与运维：符合条件可获取免费项目并用 Cloud Run 与 Firebase 上线全栈 Web 应用，或结合 gcloud 与官方文档安全维护现有云项目。"
  ],
  [
    "Google does not control the availability or functionality of third party developer tools. Your data from third party developer tools connected to your Antigravity instance may be shared with Google. Google will protect any such data in accordance with the Google Privacy Policy, found here:",
    "Google 无法控制第三方开发者工具的可用性或功能。您通过连接到 Antigravity 实例的第三方开发者工具传入的数据可能会与 Google 共享，Google 将依据《Google 隐私权政策》保护此类数据，详情请见："
  ],
  [
    "Comprehensive guide and reference for the Antigravity Customization System. Use to explain how customizations work, their loading priority, discovery mechanisms, and to guide the creation of skills, rules, plugins, hooks, and MCP servers.",
    "Antigravity 自定义系统全面指南：解释自定义加载优先级与发现机制，并指导创建技能、规则、插件、钩子与 MCP 服务器。"
  ],
  [
    "Guide and live docs workflow for Google Antigravity (AGY, `agy` CLI, App, IDE, extensions, Python SDK). Activate for questions on Antigravity features, models, sign-in, plans, Google Workspace, Gemini for business (Team Standard and Team Premium), pay-as-you-go (PAYG), pricing, billing, quotas, AI credits, upgrades, releases, or customizations—including short names (\"Neon\", \"Carbon\", \"Hydrogen\", \"Orchestrator\") when asking about models or plans, not unrelated products like Neon Postgres.",
    "Google Antigravity 官方指南与实时文档工作流：解答功能特性、模型、登录、套餐、配额、AI 点数、账单、升级发布与自定义配置等问题。"
  ],
  [
    "Interactive guide to design, create, verify, and troubleshoot scheduled background automations. Use this skill when the user wants to create an automated or recurring scheduled task (e.g. \"summarize my emails every morning\", \"every Monday send me a to-do list\") or diagnose why an existing scheduled automation missed or failed to deliver. Also triggered by the /automation slash command.",
    "交互式引导设计、创建、验证与排查后台定时自动化任务（如每天早晨汇总邮件、每周一发送待办清单），对应 /automation 命令。"
  ],
  [
    "Produces and verifies spreadsheets (.xlsx), documents (.docx), slide decks (.pptx), and PDFs (.pdf). Use when creating, editing, or filling .xlsx, .docx, .pptx, or .pdf files. Don't use for plain Markdown, source code, JSON/CSV/YAML data files, or interactive HTML widgets.",
    "生成并核验电子表格 (.xlsx)、文档 (.docx)、演示文稿 (.pptx) 与 PDF (.pdf) 文件。"
  ],
  [
    "How to render rich interactive HTML widgets inline in the chat or as standalone artifacts. Use this skill when you want to show the user diagrams, data visualizations, interactive controls, educational walkthroughs, or any rich visual content beyond plain text and markdown.",
    "在对话内联或独立产物中渲染交互式 HTML 组件，适用于图表、数据可视化、交互控件与教学演示。"
  ],
  [
    "Review, understand, update, or delete what the agent remembers across chats.",
    "查看、了解、更新或删除智能体在跨对话中记住的记忆内容。"
  ],
  [
    "Automatically migrate legacy workflows to modern skills across global and workspace configurations. Scans for existing workflows, creates target SKILL.md files, and safely archives old workflow files.",
    "自动将全局与工作区中的旧版工作流迁移为新版技能（生成 SKILL.md 并安全归档旧文件）。"
  ],
  [
    "Guidelines for interacting with GitHub and request permissions from the user when commands fail due to restrictions in the agent environment.",
    "与 GitHub 交互的操作规范，以及在命令受环境限制失败时向用户请求权限的指引。"
  ],
  [
    "How to manage and create plugins — namespaced bundles of skills, agents, rules, MCP servers and hooks that install, enable and disable as a single unit. Use this skill when the user wants to enable, disable, install or uninstall a plugin, when they want to create a new plugin, or when a new customization should be packaged into a plugin rather than left loose. Also triggered by the /plugin slash command. Don't use for the underlying customization system itself — discovery roots, loading priority, or authoring a standalone skill, agent, rule, hook or MCP server outside a plugin; see the customizations guide skill for those.",
    "管理与创建插件（将技能、智能体、规则、MCP 与钩子打包为统一启停的插件包），对应 /plugin 命令。"
  ],
  [
    "How to write and run a dynamic workflow script with the `run_workflow` tool: a Python script that orchestrates many agents with `agent`, `parallel`, `pipeline`, and `phase`. Use when a task splits into many independent or staged pieces of agent work (fan out over files, modules, bugs, or review angles, then aggregate), or when the user asks for a workflow. Don't use for a single delegated task (use a subagent) or for legacy workflow files (see migrate-workflows).",
    "指导使用 `run_workflow` 编写并运行动态 Python 多智能体编排脚本（支持并行扇出、阶段流水线与结果聚合）。"
  ],
  [
    "ONLY for the native-swarm worker whose brief says it is the narrator. It watches the board and keeps the facts behind the user's Overview (view.json) current. Coordinators and other workers: do not load this.",
    "仅限原生蜂群播报员使用：持续监听共享面板并实时更新概览视图数据。"
  ],
  [
    "Create, customize, and package UI theme plugins (color palettes, syntax highlighting, and optional Home and Chat wallpapers). Use when the user types /theme or asks to create, make, customize, change, tune, or fix a UI theme, restyle how the app looks, pick custom colors, or add a Home or Chat wallpaper. Don't use for general plugin lifecycle (use plugin) or styling standalone web apps.",
    "创建、自定义并打包界面主题插件（配色方案、代码高亮以及首页/对话壁纸），对应 /theme 命令。"
  ],
  [
    "Discover UI plugin panels relevant to the current task and surface a one-click pill in chat to open (toggle) them in the side pane. Use when a running UI plugin's panel would help with what the user is doing, or right after the user enables a new UI plugin pane and a shortcut to open it is handy.",
    "发现与当前任务相关的界面插件面板，并在对话中提供一键打开侧边栏面板的快捷按钮。"
  ],
  [
    "Instructions for the Android Compose Preview sidecar, which renders Jetpack Compose @Preview functions with `android preview render` and shows them in the Android Compose Preview pane. Use it when the user wants to see a Compose preview, or to review the result of UI changes — re-render after changing the code so that the pane shows the result.",
    "使用 Android Compose 预览工具渲染 Jetpack Compose @Preview 函数并在侧边栏实时查看界面改动效果。"
  ],
  [
    "Instructions for working with the Android Device Hub sidecar, which lists, starts, stops, creates and removes Android Virtual Devices (AVDs), lists physical devices connected to adb, and lets the user mirror and control any of them (video, touch, keyboard, mouse wheel) in the Device Hub pane. Also explains how to inspect and interact with the screen the user is mirroring, with `android layout`, `android screen` and `adb`.",
    "使用 Android 设备中心管理虚拟设备 (AVD) 与真机 adb 连接，并在面板中实时投屏、触控与检查界面布局。"
  ],
  [
    "Provides instructions for installing and using the `android` CLI. The `android` command-line tool is a critical tool for Android development and helps you create new Android projects, run Android apps on devices, manage and interact with Android virtual devices (including screenshots and UI inspection), manage Android SDK components, look up official Android documentation, and discover and install official Android skills.",
    "安装并使用 `android` 命令行工具：创建项目、真机/模拟器运行调试、管理 SDK 组件与查阅官方文档。"
  ],
  [
    "Uses Chrome DevTools MCP for accessibility (a11y) debugging and auditing based on web.dev guidelines. Use when testing semantic HTML, ARIA labels, focus states, keyboard navigation, tap targets, and color contrast.",
    "基于 web.dev 规范使用 Chrome DevTools MCP 进行无障碍 (a11y) 调试与审计（语义 HTML、ARIA、焦点与对比度）。"
  ],
  [
    "Uses Chrome DevTools MCP for inspecting, debugging, and testing cookies, session state, authentication issues, and cookie consent compliance. Use when diagnosing 401/403 errors, authentication redirects, session expiration, Cookie/Set-Cookie header issues, cookie banner consent conformance, or third-party cookie/SameSite/Partitioned cookie warnings.",
    "使用 Chrome DevTools MCP 检查并调试 Cookie、登录态、401/403 鉴权异常、SameSite 与合规策略。"
  ],
  [
    "Guides debugging and optimizing Largest Contentful Paint (LCP) using Chrome DevTools MCP tools. Use this skill whenever the user asks about LCP performance, slow page loads, Core Web Vitals optimization, or wants to understand why their page's main content takes too long to appear. Also use when the user mentions \"largest contentful paint\", \"page load speed\", \"CWV\", or wants to improve how fast their hero image or main content renders.",
    "指导使用 Chrome DevTools MCP 诊断并优化最大内容绘制 (LCP)、页面加载速度与核心 Web 指标 (CWV)。"
  ],
  [
    "Use this skill to connect to the Chrome DevTools UI for interactive debugging, UI/UX review, Q&A, showing elements/network requests/panels to the user, inspecting the user's current DevTools selection, and addressing or watching for DevTools UI comment threads.",
    "连接 Chrome DevTools 界面进行交互式调试、UI/UX 审查、查看当前选中元素/网络面板与处理批注。"
  ],
  [
    "Diagnoses and resolves memory leaks in JavaScript/Node.js applications. Use when a user reports high memory usage, OOM errors, or wants to capture, compare, or inspect heap snapshots with Chrome DevTools MCP memory tools.",
    "借助 Chrome DevTools MCP 堆快照抓取与对比，诊断并修复 JavaScript / Node.js 应用的内存泄漏与 OOM 问题。"
  ],
  [
    "Uses Chrome DevTools MCP and documentation to troubleshoot connection and target issues. Trigger this skill when list_pages, new_page, or navigate_page fail, or when the server initialization fails.",
    "排查 Chrome DevTools MCP 连接异常、页面目标不可达或服务初始化失败等问题。"
  ],
  [
    "Read, create, and manage Google Calendar events. Use when the user shares a calendar.google.com URL, asks what is on their schedule, wants an event found, created, updated, deleted, or moved, wants to RSVP, wants free/busy or scheduling conflicts checked before proposing a time, wants focus time or an out-of-office block created, wants an event quick-added from a phrase or imported from an ICS file, or wants to know where someone is working from and which timezone they are in. Don't use for Gmail, Chat, or Tasks.",
    "读取、创建并管理 Google 日历日程，支持查询安排、空闲冲突检测、回复邀请、专注时段与 ICS 导入。"
  ],
  [
    "Read, create, edit, and manage Google Docs. Use when the user shares a docs.google.com URL, asks to summarize or extract content from a doc, wants a doc drafted, edited, formatted, or commented on, wants tables, images, or smart chips inserted, wants markdown imported or synchronized with a doc, or wants a doc exported. Requires a known document ID — to find documents, use the gdrive skill from the Google Drive plugin; if it isn't installed, ask the user for the doc link. Don't use for Google Sheets, Slides, or Drive file management.",
    "读取、创建、编辑并管理 Google 文档，支持摘要提取、排版批注、插入表格图片、Markdown 同步与导出。"
  ],
  [
    "Browse, search, and manage Google Drive files and folders. Use when the user shares a drive.google.com URL, asks what is in a folder, wants a file found, downloaded, uploaded, updated in place, moved, copied, or renamed, wants a Google file exported to PDF, Markdown, or CSV, wants comments read or added, or wants sharing and permissions checked or changed. Don't use for editing the contents of a Doc, Sheet, or Slides deck.",
    "浏览、搜索并管理 Google 云端硬盘文件与文件夹，支持上传下载、移动重命名、格式导出、评论与共享权限管理。"
  ],
  [
    "Call the Gemini API from the shell with gemini-api. Use for media generation (images, TTS, music, video), file and YouTube analysis, audio/video transcription, Deep Research, and sandboxed agents.",
    "通过命令行调用 gemini-api：支持图像/语音/音乐/视频生成、文件与 YouTube 分析、音视频转写与深度研究。"
  ],
  [
    "Use this skill when writing code that calls the Gemini API for text generation, multi-turn chat, multimodal understanding, image generation, video generation, interactive world simulation (Genie 4), audio transcription (speech-to-text), speech generation (TTS), voice design, voice replication, voice remixing, music generation and editing, streaming responses, background research tasks, function calling, structured output, calibrated decisions (yes/no, choice, rubric scoring), or migrating from the old generateContent API. Covers SDK usage and best practices for Gemini models and agents in Python and TypeScript.",
    "编写调用 Gemini API 的 Python/TypeScript 代码指南，涵盖文本、多模态、生图生视频、TTS、音乐、流式、函数调用与结构化输出。"
  ],
  [
    "Use this skill when building retrieval-augmented generation (RAG) with the Gemini API: generating and searching embeddings, choosing a vector database, or using the managed File Search tool. Covers gemini-embedding-2, gemini-embedding-001, chunking, similarity search, File Search stores, metadata filters, and citations in Python and TypeScript.",
    "使用 Gemini API 构建检索增强生成 (RAG)：涵盖向量嵌入、分块、相似度检索、托管文件搜索与引用溯源。"
  ],
  [
    "Use this skill when building real-time, bidirectional audio/video streaming applications with Gemini Live 1 (gemini-live-1), Gemini Live Duplex 1 (gemini-live-duplex-1), and the Live Interactions API (WebRTC and WebSocket on v1beta), or BidiGenerateContent WebSocket apps with gemini-live-1, gemini-4-live (BidiGenerateContent history seeding), gemini-4-live-translate, and gemini-transcribe-live-1, or migrating legacy Live models (2.0/2.5/3.1/3.5/3.8). Covers interaction-scoped ephemeral auth tokens, WebRTC media tracks and DataChannel events, mode=\"immediate\" text barge-in, 2,000+ preset voices (default Fola), Tier 3 voice replication, thinking_level casing, VAD, async tools, reconnection, Duplex behavior tuning, pricing, rate limits, live translation, and live transcription. SDKs covered - google-genai (Python >= 3.7.0), @google/genai (TypeScript/JavaScript >= 3.7.0).",
    "使用 Gemini Live API 与 WebRTC/WebSocket 构建实时双向音视频流、实时翻译与实时转写应用的开发指南。"
  ],
  [
    "Use this skill for generative video editing, text-to-video, image- and video-referenced video generation, first-frame-to-video, first-and-last-frame transitions, and video extensions using Gemini Omni 1.2 Flash (gemini-omni-1.2-flash) via the official google-genai SDK. Includes workflows for pre-processing/optimizing high-resolution or long source videos with ffmpeg, stripping audio for full sound regeneration, and handling turn-by-turn video editing and parallel execution.",
    "使用 Gemini Omni 1.2 Flash 与官方 SDK 进行生成式视频剪辑、文生/图生视频、首尾帧过渡与视频延展的开发指南。"
  ],
  [
    "Use this skill when building real-time interactive world generation and simulation apps with Genie 4 (models/genie-4) over the Live Interactions API (interactions.connect via WebRTC or WebSocket), or migrating early-access raw WebRTC/WebSocket world-model prototypes to the google-genai and @google/genai SDKs. Covers ephemeral auth tokens (interactions.auth_tokens / interactions.authTokens), world_setup initialization from text and/or reference images, keyboard and action controls (user_action), mid-session prompt steering, continuous 16:9 24 fps video + 48 kHz stereo audio streaming, and session lifecycle (complete vs detach). Don't use for clip-based video generation (use gemini-omni-flash-api) or conversational voice Live API (use gemini-live-api-dev).",
    "使用 Genie 4 (models/genie-4) 与 Live Interactions API 构建实时交互式世界生成与仿真应用的开发指南。"
  ],
  [
    "Design, implement, and debug autonomous AI agents and multi-agent systems using the Google Antigravity (AGY) SDK. ACTIVATE this skill when the user wants to create, configure, or orchestrate Google Antigravity agents.",
    "使用 Google Antigravity (AGY) SDK 设计、实现与调试自主 AI 智能体及多智能体协作系统。"
  ],
  [
    "Read, write, format, and manage Google Sheets. Use when the user shares a sheets.google.com or docs.google.com/spreadsheets URL, asks to read or summarize spreadsheet data, wants cells written, formatted, sorted, merged, or validated, wants rows/columns inserted or deleted, wants charts, pivot tables, or tables added, wants CSV imported, or wants a spreadsheet created, copied, shared, or exported. Don't use for Google Docs, Slides, or Drive file management.",
    "读取、写入、格式化并管理 Google 表格，支持数据读写、排序合并、图表透视表、CSV 导入与导出共享。"
  ],
  [
    "Read, create, and edit Google Slides presentations. Use when creating presentations, when the user shares a slides.google.com URL, asks to summarize or extract content from a deck, wants slides drafted or updated, or wants a presentation exported. Don't use for Google Docs, Sheets, or Drive file management.",
    "读取、创建并编辑 Google 幻灯片，支持摘要提取、草拟更新幻灯片内容与格式导出。"
  ]
];
    const phrases = Array.isArray(rawPhrases) ? rawPhrases : Object.values(rawPhrases);
    const EXACT_MAP = new Map();
    for (let i = 0; i < phrases.length; i++) {
      const p = phrases[i];
      if (p && p[0] && p[1]) {
        EXACT_MAP.set(p[0].trim(), p[1]);
      }
    }
    try {
      const nm = window.__agZhNativeMap;
      if (nm && typeof nm === 'object') {
        for (const nk in nm) {
          if (Object.prototype.hasOwnProperty.call(nm, nk) && !EXACT_MAP.has(nk.trim())) {
            EXACT_MAP.set(nk.trim(), nm[nk]);
          }
        }
      }
    } catch (e) {}

    // 1.0.1 纯内存自动同步本机官方静态语言包（只读拉取 /i18n/en.json 与 /i18n/zh-CN.json，不改客户端、不碰实验开关）
    (function syncOfficialStaticI18n() {
      try {
        if (typeof window === 'undefined' || typeof fetch !== 'function') return;
        const loc = window.location;
        if (!loc || (loc.hostname !== '127.0.0.1' && loc.hostname !== 'localhost')) return;
        if (window.__agOfficialStaticSynced) return;
        window.__agOfficialStaticSynced = true;
        const risky = new Set([
          'w','f','t','s','m','no','in','to','on','ok','at','0 b','end','you','<1m','red',
          'week','more','wait','type','host','text','days','dark','link','rule','free','play',
          'beta','grid','send','turn','stage','title','amber','hours','month','on the','subtle',
          'memory','daemon','layout','policy','builtin','carousel','drive','basic','bearer','prd',
          'id','ip','ui','ux','go','or','of','by','as','is','be','do','up','if','an','me','my','we','he','it'
        ]);
        const hasHan = (s) => /[\u4e00-\u9fff]/.test(s);
        const isTpl = (s) => /\$[A-Z0-9_]+\$|\{[A-Za-z0-9_]+(?:,|\})/.test(s);
        const pick = (v) => (v && typeof v === 'object' && typeof v.message === 'string') ? v.message.trim() : (typeof v === 'string' ? v.trim() : '');
        const expandConstTpl = (s) => s.replace(/\$PRODUCT_NAME\$/g, 'Antigravity');
        Promise.all([
          fetch(loc.origin + '/i18n/en.json', { cache: 'force-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
          fetch(loc.origin + '/i18n/zh-CN.json', { cache: 'force-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null)
        ]).then(([enObj, zhObj]) => {
          if (!enObj || !zhObj || typeof enObj !== 'object' || typeof zhObj !== 'object') return;
          // 仅补充静态词库未收录的官方新词，绝不覆写已精校的静态纯中文词条；自动展开 $PRODUCT_NAME$ 常量占位符；官方重名冲突时优先选汉字占比更高、残留英文更少者
          const scoreZh = (s) => {
            const han = (s.match(/[\u4e00-\u9fff]/g) || []).length;
            const lat = (s.match(/[A-Za-z]/g) || []).length;
            return han * 3 - lat * 2;
          };
          const bestByEn = new Map();
          const keys = Object.keys(enObj);
          for (let i = 0; i < keys.length; i++) {
            const k = keys[i];
            const en = expandConstTpl(pick(enObj[k]));
            const zh = expandConstTpl(pick(zhObj[k]));
            if (!en || !zh || en === zh || !hasHan(zh) || isTpl(en)) continue;
            if (en.length <= 2 || risky.has(en.toLowerCase()) || /^[a-z]+$/.test(en)) continue;
            if (EXACT_MAP.has(en)) continue;
            const prev = bestByEn.get(en);
            if (!prev || scoreZh(zh) > scoreZh(prev)) {
              bestByEn.set(en, zh);
            }
          }
          let added = 0;
          bestByEn.forEach((zh, en) => {
            EXACT_MAP.set(en, zh);
            added++;
          });
          window.__agOfficialStaticSyncedCount = added;
          if (added > 0 && orbitZhPrefs.zhEnabled !== false && typeof window.reapplyAntigravityZh === 'function') {
            window.reapplyAntigravityZh();
          }
        }).catch(() => {});
      } catch (e) {}
    })();

    // 1.1 用户个性化自定义词典支持 (User Custom Dictionary - 最高优先级)
    const USER_CUSTOM_MAP = new Map();
    const ORBIT_ZH_PREFS_KEY = 'ag_orbit_zh_prefs';
    let orbitZhPrefs = { zhEnabled: true, offlineRiskEnabled: true, customWords: {} };
    try {
      if (typeof localStorage !== 'undefined') {
        const rawPrefs = localStorage.getItem(ORBIT_ZH_PREFS_KEY);
        if (rawPrefs) {
          const parsedPrefs = JSON.parse(rawPrefs);
          if (parsedPrefs && typeof parsedPrefs === 'object') {
            if (typeof parsedPrefs.zhEnabled === 'boolean') orbitZhPrefs.zhEnabled = parsedPrefs.zhEnabled;
            if (typeof parsedPrefs.offlineRiskEnabled === 'boolean') orbitZhPrefs.offlineRiskEnabled = parsedPrefs.offlineRiskEnabled;
            if (parsedPrefs.customWords && typeof parsedPrefs.customWords === 'object') orbitZhPrefs.customWords = parsedPrefs.customWords;
          }
        }
      }
    } catch (e) {}
    if (typeof window !== 'undefined') {
      window.__agZhEnabled = orbitZhPrefs.zhEnabled !== false;
      window.__agZhOfflineRiskEnabled = orbitZhPrefs.offlineRiskEnabled !== false;
    }
    function saveOrbitZhPrefs() {
      try {
        if (typeof window !== 'undefined') {
          window.__agZhEnabled = orbitZhPrefs.zhEnabled !== false;
          window.__agZhOfflineRiskEnabled = orbitZhPrefs.offlineRiskEnabled !== false;
        }
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(ORBIT_ZH_PREFS_KEY, JSON.stringify(orbitZhPrefs));
        }
      } catch (e) {}
    }
    function mergeOrbitCustomWords() {
      try {
        const cw = orbitZhPrefs && orbitZhPrefs.customWords;
        if (!cw || typeof cw !== 'object') return;
        for (const k in cw) {
          if (Object.prototype.hasOwnProperty.call(cw, k) && cw[k]) {
            USER_CUSTOM_MAP.set(k.trim(), cw[k]);
          }
        }
      } catch (e) {}
    }
    function loadUserCustomDict(dictObj) {
      USER_CUSTOM_MAP.clear();
      if (!dictObj || typeof dictObj !== 'object') return;
      for (const k in dictObj) {
        if (Object.prototype.hasOwnProperty.call(dictObj, k) && dictObj[k]) {
          USER_CUSTOM_MAP.set(k.trim(), dictObj[k]);
        }
      }
    }

    try {
      if (typeof window !== 'undefined' && window.__antigravityCustomDict) {
        loadUserCustomDict(window.__antigravityCustomDict);
      } else if (typeof localStorage !== 'undefined') {
        const savedCustom = localStorage.getItem('antigravity_user_custom_dict');
        if (savedCustom) {
          loadUserCustomDict(JSON.parse(savedCustom));
        }
      }
    } catch (e) {}

    if (typeof window !== 'undefined') {
      mergeOrbitCustomWords();
      window.updateAntigravityCustomDict = function(dictObj) {
        try {
          loadUserCustomDict(dictObj);
          mergeOrbitCustomWords();
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem('antigravity_user_custom_dict', JSON.stringify(dictObj || {}));
          }
          if (typeof window.reapplyAntigravityZh === 'function') {
            window.reapplyAntigravityZh();
          }
        } catch (e) {}
      };
    }


    // 2. 正则模式匹配库（针对动态数字、状态卡片、复合时间、拆分节点、单位）
    const patterns = [
            // 2.43.0 官方新版与官方漏译动态模式补齐
      [/^(\d+)\s+results?$/i, '$1 条结果'],
      [/^Daily\s+Limit\s+Remaining$/i, '每日剩余限额'],
      [/^Five\s+Hour\s+Limit\s+Remaining$/i, '5 小时剩余限额'],
      [/^Billing\s+is\s+not\s+enabled\s+for\s+your\s+organization\.\s*Please\s+ask\s+your\s+administrator\s+to\s+review\s+billing\s+in\s+the\s+Gemini\s+Admin\s+Console\s+at\s+(.+?)\.?$/i, '您的组织尚未启用结算功能。请联系管理员前往 Gemini 管理控制台（$1）检查结算设置。'],
      [/^Code\s+Preview$/i, '代码预览'],
      [/^your\s+Google\s+AI\s+Studio\s+key$/i, '您的 Google AI Studio 密钥'],
      [/^to\s+use\s+Gemini\s+models\s+at\s+API\s+pricing\s+for\s+chats\s+on\s+this\s+computer\.?$/i, ' 以按 API 价格在此电脑上的对话中使用 Gemini 模型。'],
      [/^Add\s+your\s+Google\s+AI\s+Studio\s+key\s+to\s+use\s+Gemini\s+models\s+at\s+API\s+pricing\s+for\s+chats\s+on\s+this\s+computer\.?$/i, '添加您的 Google AI Studio 密钥，即可按 API 价格在此电脑上的对话中使用 Gemini 模型。'],
      // 2.42.0 官方新版全量动态模式补齐（步骤进度、权限提示、额度百分比、标签/状态徽标）
      [/^Configure\s+remote\s+control,\s*network\s+secrets,\s*environment\s+variables,\s*and\s+runtime\s+settings\s+for\s+your\s+local\s+and\s+(.+?)\s+environments\.?$/i, (m, env) => '配置本地与' + (String(env).trim().toLowerCase() === 'remote' ? '远程' : env) + '环境的远程控制、网络密钥、环境变量及运行时设置。'],
      [/^Configure\s+what\s+the\s+agent\s+can\s+do\s+in\s+local\s+and\s+(.+?)\s+conversations\.?$/i, (m, env) => '配置智能体在本地与' + (String(env).trim().toLowerCase() === 'remote' ? '远程' : env) + '对话中可执行的操作。'],
      [/^Configure\s+allowed\s+and\s+denied\s+URLs\s+for\s+the\s+browser\s+subagent\s*\(invoked\s+with\s+\/browser\)\.\s*Requires\s+Google\s+Chrome\.?$/i, '配置浏览器子智能体（通过 /browser 调用）允许与禁止访问的网址。需要 Google Chrome。'],
      [/^Thinking\s*\((\d+)s\)[…\.]*$/i, '正在思考 ($1 秒)…'],
      [/^Thinking\s+for\s+(\d+)s$/i, '已思考 $1 秒'],
      [/^Thinking\s+effort\s+for\s+(.+)$/i, '$1 的思考强度'],
      [/^Using\s+browser\s*·\s*Thinking\s*\((\d+)s\)[…\.]*$/i, '正在操作浏览器 · 思考中 ($1 秒)…'],
      [/^Using\s+computer\s*·\s*Thinking\s*\((\d+)s\)[…\.]*$/i, '正在操作电脑 · 思考中 ($1 秒)…'],
      [/^Using\s+computer\s*·\s*(.+?)\s*·\s*Thinking\s*\((\d+)s\)[…\.]*$/i, '正在操作电脑 · $1 · 思考中 ($2 秒)…'],
      [/^Using\s+computer\s*·\s*(.+?)\s*·\s*Thinking[…\.]+$/i, '正在操作电脑 · $1 · 思考中…'],
      [/^Add\s+Context$/i, '添加上下文'],
      [/^Expand\s+table$/i, '展开表格'],
      [/^Collapse\s+table$/i, '收起表格'],
      [/^(\d+)\s*\/\s*(\d+)\s+steps?\.\s*Show\s+plan$/i, '$1/$2 步 · 展开计划'],
      [/^(\d+)\s*\/\s*(\d+)\s+steps?\.\s*Hide\s+plan$/i, '$1/$2 步 · 收起计划'],
      [/^(\d+)\s*\/\s*(\d+)\s+steps?$/i, '$1/$2 步'],
      [/^Plan,\s*(\d+)\s+of\s+(\d+)\s+steps?\s+done$/i, '执行计划：已完成 $1 / $2 步'],
      [/^Agent\s+permissions\s+preset:\s*([^,]+),\s*Permissions\s+cannot\s+be\s+changed\s+while\s+the\s+agent\s+is\s+running$/i, (m, p) => { const pm = { turbo: '极速模式', standard: '标准模式', safe: '安全模式', auto: '自动模式', manual: '手动审批', custom: '自定义' }; return '智能体权限预设：' + (pm[String(p).trim().toLowerCase()] || p) + '，智能体运行期间无法更改权限'; }],
      [/^Agent\s+permissions\s+preset:\s*(.+)$/i, (m, p) => { const pm = { turbo: '极速模式', standard: '标准模式', safe: '安全模式', auto: '自动模式', manual: '手动审批', custom: '自定义' }; return '智能体权限预设：' + (pm[String(p).trim().toLowerCase()] || p); }],
      [/^(\d+)%\s+left$/i, '剩余 $1%'],
      [/^(\d+)%\s+used$/i, '已用 $1%'],
      [/^\+(\d+)\s+more$/i, '+$1 更多'],
      [/^Show\s+(\d+)\s+more$/i, '展开其余 $1 项'],
      [/^See\s+(\d+)\s+more$/i, '展开其余 $1 项'],
      [/^See\s+all\s*\((\d+)\)$/i, '查看全部 ($1)'],
      [/^Comment\s*\((\d+)\)$/i, '评论 ($1)'],
      [/^Add\s*\((\d+)\)$/i, '添加 ($1)'],
      [/^(\d+)\s+items?$/i, '$1 项'],
      [/^(\d+)\s+tabs?$/i, '$1 个标签页'],
      [/^(\d+)\s+installed$/i, '已安装 $1 项'],
      [/^(\d+)\s+added$/i, '已添加 $1 项'],
      [/^Resets\s+in\s+(.+)$/i, '$1 后重置'],
      [/^Expires\s+in\s+(.+)$/i, '$1 后过期'],
      [/^Turn:\s*(\d+)\s*\/\s*(\d+)$/i, '轮次：$1/$2'],
      [/^Turns\s+(\d+)\s*[–-]\s*(\d+)$/i, '第 $1–$2 轮'],
      [/^Back\s+(\d+)s(?:\s*\(←\))?$/i, '后退 $1 秒'],
      [/^Forward\s+(\d+)s(?:\s*\(→\))?$/i, '前进 $1 秒'],
      [/^Using\s+computer\s*·\s*Thinking[…\.]+$/i, '正在操作电脑 · 思考中…'],
      [/^Using\s+browser\s*·\s*Thinking[…\.]+$/i, '正在操作浏览器 · 思考中…'],
      [/^(.+?)\s*\(latest\)$/i, '$1（最新版）'],
      [/^(.+?)\s*\(default\)$/i, '$1（默认）'],
      [/^(.+?)\s*\(archived\)$/i, '$1（已归档）'],
      [/^(.+?)\s*\(Disabled\)$/i, '$1（已禁用）'],
      [/^(.+?),\s*Installed$/i, '$1，已安装'],
      [/^(.+?),\s*Disabled$/i, '$1，已禁用'],
      [/^(.+?),\s*Offline$/i, '$1，已离线'],
      [/^(.+?),\s*Blocked$/i, '$1，已拦截'],
      [/^(.+?),\s*read-only$/i, '$1，只读'],
      [/^(.+?)\s*·\s*paused$/i, '$1 · 已暂停'],
      [/^(.+?)\s*·\s*Expired$/i, '$1 · 已过期'],
      [/^Plugins\s*·\s*(.+)$/i, '插件 · $1'],
      [/^Error\s+ID:\s*(.+)$/i, '错误 ID：$1'],
      [/^Signed\s+by\s+(.+)$/i, '签名方：$1'],
      [/^Invited\s+by\s+(.+)$/i, '邀请人：$1'],
      [/^Switch\s+to\s+([^,.]{1,32})$/i, '切换至 $1'],
      [/^Reconnect\s+([^,.]{1,32})$/i, '重新连接 $1'],
      [/^Disconnect\s+([^,.]{1,32})$/i, '断开连接 $1'],
      [/^Configure\s+([^,.]{1,28})$/i, '配置 $1'],
      [/^Open\s+in\s+([^,.]{1,32})$/i, '在 $1 中打开'],
      [/^(.+?)\s+is\s+offline$/i, '$1 已离线'],
      [/^(.+?),\s*completed$/i, '$1，已完成'],

      // 2.35.2 第二轮精准补全动态模式：模型思考强度 Extra High / SSH 空提示
      [/^\s*No\s+hosts\s+in\s+(.+?)\s+yet\s*$/gi, '在 $1 中暂无主机记录'],
      [/^选择模型，当前：(.+?)\s+Extra\s+High$/i, '选择模型，当前：$1 (极高)'],
      [/^选择模型，当前：(.+?)\s+Minimal$/i, '选择模型，当前：$1 (极简)'],
      [/^(Gemini[^\n]*?|Claude[^\n]*?|GPT[^\n]*?)\s+Extra\s+High$/i, '$1 极高'],
      [/^(Gemini[^\n]*?|Claude[^\n]*?|GPT[^\n]*?)\s+Minimal$/i, '$1 极简'],
      [/^(Gemini[^\n]*?|Claude[^\n]*?|GPT[^\n]*?)\s+High$/i, '$1 高'],
      [/^(Gemini[^\n]*?|Claude[^\n]*?|GPT[^\n]*?)\s+Medium$/i, '$1 中'],
      [/^(Gemini[^\n]*?|Claude[^\n]*?|GPT[^\n]*?)\s+Low$/i, '$1 低'],
      [/^(\d+(?:\.\d+)?)%\s+of\s+the\s+context\s+window\s+used$/i, '上下文窗口已使用 $1%'],
      [/^Already\s+saved\s+in\s+(.+)$/i, '已保存于 $1'],
      [/^Save\s+rule\s+to\s+always\s+allow\s+(.+?)\?$/i, '保存规则以始终允许“$1”吗？'],
      [/^Allow\s+(.+?)\?$/i, '允许“$1”吗？'],
      [/^Yes,\s+and\s+always\s+allow\s+'([\s\S]+?)'\s+in\s+this\s+conversation$/i, "是，且在此对话中永久允许 '$1'"],
      [/^Yes,\s+and\s+always\s+allow\s+'([\s\S]+?)'$/i, "是，且全局永久允许 '$1'"],
      [/^Conflicts\s+with\s+your\s+configured\s+Ask\s+permission:\s*(.+)$/i, '与您配置的“每次询问”权限冲突：$1'],
      [/^Requires\s+manual\s+confirmation:\s*(.+)$/i, '需要手动确认：$1'],
      [/^Writing\s+(.+)$/i, '正在写入 $1'],
      [/^Reading\s+(.+)$/i, '正在读取 $1'],
      [/^Listing\s+(.+)$/i, '正在列出 $1'],
      [/^Searching\s+(.+)$/i, '正在搜索 $1'],
      [/^Pin\s+Entire\s+(.+)$/i, '置顶整个 $1'],
      [/^\s*Remote\s+Control\s+link\s*$/gi, '远程控制链接'],
      // 2.35.2 全新动态模式：新欢迎语、SSH 拼接与提示、面包屑与快捷键
      [/^\s*Hey\s+(.+?),\s*what\s+should\s+we\s+build\s+today\??\s*$/gi, '你好 $1，今天想构建什么？'],
      [/^\s*Hey\s+there,\s*what\s+should\s+we\s+build\s+today\??\s*$/gi, '你好，今天想构建什么？'],
      [/^\s*Welcome\s+back,\s*(.+?)\.\s*Where\s+should\s+we\s+pick\s+up\??\s*$/gi, '欢迎回来，$1。我们从哪里继续？'],
      [/^\s*Welcome\s+back\.\s*Where\s+should\s+we\s+pick\s+up\??\s*$/gi, '欢迎回来。我们从哪里继续？'],
      [/^\s*Good\s+to\s+see\s+you,\s*(.+?)\.\s*What's\s+next\??\s*$/gi, '很高兴见到你，$1。接下来做什么？'],
      [/^\s*Good\s+to\s+see\s+you\.\s*What's\s+next\??\s*$/gi, '很高兴见到你。接下来做什么？'],
      [/^\s*No\s+hosts\s+in\s+(.+?)\s+yet\.\s*Type\s+one\s+above\.?\s*$/gi, '在 $1 中暂无主机记录，请在上方直接输入。'],
      [/^\s*SSH\s+config:\s*(.+?)\s*$/gi, (m, p) => 'SSH 配置文件：' + p.replace(/\(default\)/gi, '(默认)')],
      [/^\s*(\d+)\s+hidden\s+hosts?\s*$/gi, '$1 个已隐藏的主机'],
      [/^\s*Project:\s*(.+)$/gi, '项目：$1'],
      [/^\s*Select\s+Sidebar\s+Item\s+(\d+)\s*$/gi, '选择侧边栏第 $1 项'],
      [/^\s*Side\s+question\s*\(conversation\s*(.+?)\)\s*$/gi, '旁路提问 (对话 $1)'],
      [/^\s*Downloading\s+update\s*(\d+%?)\s*$/gi, '正在下载更新 $1'],
      [/^\s*Failed\s+to\s+toggle\s+plugin:\s*(.*)$/gi, '切换插件状态失败：$1'],
      [/^\s*Failed\s+to\s+toggle\s+agent:\s*(.*)$/gi, '切换智能体状态失败：$1'],
      [/^\s*Failed\s+to\s+remove\s+agent:\s*(.*)$/gi, '移除智能体失败：$1'],
      [/^\s*Failed\s+to\s+remove\s+plugin:\s*(.*)$/gi, '移除插件失败：$1'],
      [/^\s*Failed\s+to\s+delete\s+agent:\s*(.*)$/gi, '删除智能体失败：$1'],
      [/^\s*Failed\s+to\s+update\s+agent:\s*(.*)$/gi, '更新智能体失败：$1'],
      [/^\s*Opens?\s+external\s+link:\s*(.+)$/gi, '打开外部链接：$1'],
      [/^\s*View\s+archived\s+in\s+the\s+sidebar\s*\((.+?)\)\.?\s*$/gi, (m, inner) => '可在侧边栏中查看已归档项目（' + (inner === 'Customize Sidebar' ? '自定义侧边栏' : inner === 'Display options menu' ? '显示选项菜单' : inner) + '）。'],

      // 2.32.2 动态模式正则
      [/^\s*Remove\s+(.+?)\s+from\s+Recent\s*$/gi, '从最近列表中移除 $1'],
      [/^\s*Couldn't\s+connect\s+to\s+(.+)$/gi, '无法连接到 $1'],
      [/^\s*Help\s+us\s+improve\s+(.+?)\.?\s*$/gi, '帮助我们改进 $1。'],
      [/^\s*SSH:\s*(.+)$/gi, 'SSH：$1'],
      [/^\s*Message\s+from\s+(.+)$/gi, '来自 $1 的消息'],
      [/^\s*(\d+)\s+Drafts?\s*$/gi, '$1 个草稿'],

      [/^\s*(\S.*?)\s+finished\s*$/gi, '$1 已完成'],
      [/^\s*·\s*Exited\s+with\s+code\s+(-?\d+)\s*$/gi, '· 退出代码：$1'],
      [/^\s*Exited\s+with\s+code\s+(-?\d+)\s*$/gi, '退出代码：$1'],

      // 2.29.1 模型与用量动态限额、悬浮气泡、对比度警告与全量模板正则
      [/^\s*For\s+paid\s+Pro\s+plans,\s*(.+?)\s+quota\s+is\s+separate\.\s*Higher\s+(.+?)\s+quota\s*\(included\s+as\s+part\s+of\s+the\s+larger\s+Gemini\s+quota\s+bucket\)\s+is\s+available\s+on\s+Ultra\s+plans\.?\s*$/gi, '在 Pro 付费套餐中，$1 配额独立计算。升级至 Ultra 套餐可享更高的 $2 配额（包含在更大的 Gemini 共享配额池中）。'],
      [/^\s*Models\s+within\s+this\s+group:\s*(.+)$/gi, '此分组包含的模型：$1'],
      [/^\s*You\s+have\s+hit\s+your\s+(?:5-hour\s+limit|5\s*小时限额|5\s*小时配额上限),\s*so\s+the\s+(?:weekly\s+limit|每周限额|每周配额)\s+does\s+not\s+currently\s+apply\.\s*Your\s+(?:5-hour\s+limit|5\s*小时限额|5\s*小时配额上限)\s+will\s+refresh\s+in\s+(.+?)\.?\s*$/gi, (m, t) => {
        const zhT = t.replace(/(\d+)\s*days?,?\s*/gi, '$1 天 ').replace(/(\d+)\s*hours?,?\s*/gi, '$1 小时 ').replace(/(\d+)\s*minutes?,?\s*/gi, '$1 分钟 ').replace(/(\d+)\s*seconds?,?\s*/gi, '$1 秒 ').replace(/\s+/g, ' ').trim();
        return '您已达到 5 小时配额上限，因此每周配额当前暂不生效。您的 5 小时配额将在 ' + zhT + '后刷新。';
      }],
      [/^\s*You\s+have\s+hit\s+your\s+(?:5-hour\s+limit|5\s*小时限额|5\s*小时配额上限),\s*it\s+will\s+refresh\s+in\s+(.+?)\.\s*If\s+on\s+a\s+supported\s+paid\s+plan,\s*you\s+can\s+use\s+AI\s+credits\s+in\s+the\s+interim\.?\s*$/gi, (m, t) => {
        const zhT = t.replace(/(\d+)\s*days?,?\s*/gi, '$1 天 ').replace(/(\d+)\s*hours?,?\s*/gi, '$1 小时 ').replace(/(\d+)\s*minutes?,?\s*/gi, '$1 分钟 ').replace(/(\d+)\s*seconds?,?\s*/gi, '$1 秒 ').replace(/\s+/g, ' ').trim();
        return '您已达到 5 小时配额上限，将在 ' + zhT + '后刷新。若您使用的是支持此功能的付费套餐，在此期间可使用 AI 点数继续对话。';
      }],
      [/^\s*You\s+have\s+hit\s+your\s+(?:weekly\s+limit|每周限额|每周配额上限),\s*so\s+the\s+(?:5-hour\s+limit|5\s*小时限额|5\s*小时配额)\s+does\s+not\s+currently\s+apply\.\s*Your\s+(?:weekly\s+limit|每周限额|每周配额上限)\s+will\s+refresh\s+in\s+(.+?)\.?\s*$/gi, (m, t) => {
        const zhT = t.replace(/(\d+)\s*days?,?\s*/gi, '$1 天 ').replace(/(\d+)\s*hours?,?\s*/gi, '$1 小时 ').replace(/(\d+)\s*minutes?,?\s*/gi, '$1 分钟 ').replace(/(\d+)\s*seconds?,?\s*/gi, '$1 秒 ').replace(/\s+/g, ' ').trim();
        return '您已达到每周配额上限，因此 5 小时配额当前暂不生效。您的每周配额将在 ' + zhT + '后刷新。';
      }],
      [/^\s*You\s+have\s+hit\s+your\s+(?:weekly\s+limit|每周限额|每周配额上限),\s*it\s+will\s+refresh\s+in\s+(.+?)\.\s*If\s+on\s+a\s+supported\s+paid\s+plan,\s*you\s+can\s+use\s+AI\s+credits\s+in\s+the\s+interim\.?\s*$/gi, (m, t) => {
        const zhT = t.replace(/(\d+)\s*days?,?\s*/gi, '$1 天 ').replace(/(\d+)\s*hours?,?\s*/gi, '$1 小时 ').replace(/(\d+)\s*minutes?,?\s*/gi, '$1 分钟 ').replace(/(\d+)\s*seconds?,?\s*/gi, '$1 秒 ').replace(/\s+/g, ' ').trim();
        return '您已达到每周配额上限，将在 ' + zhT + '后刷新。若您使用的是支持此功能的付费套餐，在此期间可使用 AI 点数继续对话。';
      }],
      [/^\s*You\s+have\s+used\s+some\s+of\s+your\s+(?:weekly\s+limit|每周限额),?\s*it\s+will\s+fully\s+refresh\s+in\s+(.+?)\.?\s*$/gi, (m, t) => {
        const zhT = t.replace(/(\d+)\s*days?,?\s*/gi, '$1 天 ').replace(/(\d+)\s*hours?,?\s*/gi, '$1 小时 ').replace(/(\d+)\s*minutes?,?\s*/gi, '$1 分钟 ').replace(/(\d+)\s*seconds?,?\s*/gi, '$1 秒 ').replace(/\s+/g, ' ').trim();
        return '您已使用部分每周额度，将在 ' + zhT + '后完全刷新。';
      }],
      [/^\s*You\s+have\s+used\s+some\s+of\s+your\s+(?:5-hour\s+limit|5\s+hour\s+limit|5\s*小时限额),?\s*it\s+will\s+fully\s+refresh\s+in\s+(.+?)\.?\s*$/gi, (m, t) => {
        const zhT = t.replace(/(\d+)\s*days?,?\s*/gi, '$1 天 ').replace(/(\d+)\s*hours?,?\s*/gi, '$1 小时 ').replace(/(\d+)\s*minutes?,?\s*/gi, '$1 分钟 ').replace(/(\d+)\s*seconds?,?\s*/gi, '$1 秒 ').replace(/\s+/g, ' ').trim();
        return '您已使用部分 5 小时额度，将在 ' + zhT + '后完全刷新。';
      }],
      [/^\s*Individual\s+quota\s+reached\.\s*Please\s+upgrade\s+your\s+subscription\s+to\s+increase\s+your\s+limits\.\s*Resets\s+in\s+(.+?)\.?\s*$/gi, (m, t) => {
        const zhT = t.replace(/(\d+)\s*d(?:ays?)?\s*/gi, '$1 天 ').replace(/(\d+)\s*h(?:ours?)?\s*/gi, '$1 小时 ').replace(/(\d+)\s*m(?:inutes?|ins?)?\s*/gi, '$1 分钟 ').replace(/(\d+)\s*s(?:econds?|ecs?)?\s*/gi, '$1 秒 ').replace(/\s+/g, ' ').trim();
        return '已达到个人配额上限。请升级您的订阅套餐以提升额度上限。将在 ' + zhT + '后重置。';
      }],
      [/^\s*You\s+haven't\s+used\s+any\s+of\s+your\s+weekly\s+limit\.?\s*$/gi, '您尚未使用任何每周配额。'],
      [/^\s*You\s+have\s+not\s+used\s+any\s+of\s+your\s+weekly\s+limit\.?\s*$/gi, '您尚未使用任何每周配额。'],
      [/^\s*You\s+haven't\s+used\s+any\s+of\s+your\s+5-hour\s+limit\.?\s*$/gi, '您尚未使用任何 5 小时配额。'],
      [/^\s*You\s+have\s+not\s+used\s+any\s+of\s+your\s+5-hour\s+limit\.?\s*$/gi, '您尚未使用任何 5 小时配额。'],
      [/^\s*Low\s+contrast\s+ratio\s*\((.+?)\)\.\s*Text\s+may\s+be\s+hard\s+to\s+read\.?\s*$/gi, '对比度过低 ($1)，文字可能难以辨认。'],
      [/^\s*Available\s+AI\s+Credits:\s*(.+)$/gi, '可用 AI 点数：$1'],
      [/^\s*Your\s+quota\s+for\s+(.+?)\s+has\s+been\s+reached\.\s*Switch\s+to\s+another\s+available\s+model\s+to\s+continue\.?\s*$/gi, '您的 $1 模型配额已用尽，请切换至其他可用模型继续对话。'],
      [/^\s*Your\s+plan's\s+baseline\s+quota\s+will\s+refresh\s+on\s+(.+?)\.?\s*$/gi, '您套餐的基础配额将于 $1 刷新。'],
      [/^\s*Open\s+(.+?)\s+skill\s*$/gi, '打开 $1 技能'],
      [/^\s*Open\s+the\s+(.+?)\s+plugin\s*$/gi, '打开 $1 插件'],
      [/^\s*(.+?)\s+\(Experimental\)\s*$/gi, '$1 (实验性)'],
      [/^\s*(.+?)\s+on\s+this\s+computer\s*$/gi, '当前电脑上的 $1'],
      [/^\s*(.+?)\s+\(Remote\)\s*$/gi, '$1 (远程)'],
      [/^\s*Move\s+to\s+Group:\s*(.+)$/gi, '移动到分组：$1'],
      [/^\s*System\s+default\s*\((.+?)\)\s*$/gi, '系统默认 ($1)'],
      [/^\s*Search\s+Google\s+for\s+"(.+)"\s*$/gi, '使用 Google 搜索“$1”'],
      [/^\s*Agent\s+needs\s+permission\s+to\s+act\s+on\s+(.+)$/gi, '智能体需要权限才能操作 $1'],
      [/^\s*Unfold\s+lines\s+(\d+)-(\d+)\s*$/gi, '展开第 $1-$2 行'],

  // 2.29.0 全量深度爬虫补全：远程项目、云端资源、权限、悬浮提示与右键菜单
      [/^\s*New\s+Remote\s+Project\s*$/gi, '新建远程项目'],
      [/^\s*Select\s+Resource\(s\)\s*$/gi, '选择资源'],
      [/^\s*\+\s*Add\s+Resource\s*$/gi, '+ 添加资源'],
      [/^\s*Add\s+Resource\s*$/gi, '添加资源'],
      [/^\s*\+\s*Add\s+Folder\s*$/gi, '+ 添加文件夹'],
      [/^\s*Add\s+Folder\s*$/gi, '添加文件夹'],
      [/^\s*Uploaded\s+files\s+and\s+connected\s+resources\s+are\s+mounted\s+in\s+your\s+cloud\s+environment\.?\s*$/gi, '已上传的文件与已连接的资源将挂载到您的云端环境中。'],
      [/^\s*Configure\s+what\s+the\s+agent\s+can\s+do\s+in\s+local\s+and\s+remote\s+conversations\.?\s*$/gi, '配置智能体在本地与远程对话中可执行的操作权限。'],
      [/^\s*This\s+Computer\s*$/gi, '当前电脑 (本地)'],
      [/^\s*This\s+computer\s*$/gi, '当前电脑 (本地)'],
      [/^\s*Remote\s*$/gi, '远程环境'],
      [/^\s*Controls\s+permissions\s+for\s+remote\s+conversations\.?\s*$/gi, '控制远程对话的操作权限范围。'],
      [/^\s*Change(?:\.\.\.|…)\s*$/gi, '更改...'],
      [/^\s*已在\s+(\d+)\s+projects?\s*$/gi, '已在 $1 个项目中'],
      [/^\s*(\d+)\s+projects?\s*$/gi, '$1 个项目'],
      [/^\s*projects\s*$/gi, '个项目'],
      [/^\s*Remote\s+Agents\s+Data\s*$/gi, '远程智能体数据'],
      [/^\s*Delete\s+All\s+Remote\s+Agents\s+Data\??\s*$/gi, '删除所有远程智能体数据'],
      [/^\s*Delete\s+All\s+Data\s*$/gi, '删除所有数据'],
      [/^\s*(?:Permanently\s+delete\s+|永久删除\s*)?your\s+remote\s+conversations,\s*projects,\s*scheduled\s+tasks,\s*connected\s+plugins\s+and\s+settings\.\s*Data\s+in\s+the\s+desktop\s+app\s+and\s+your\s+Google\s+account\s+are\s+not\s+affected\.?\s*$/gi, '您的远程对话、项目、定时任务、已连接插件及设置。桌面客户端本地数据与您的 Google 账号不受影响。'],
      [/^\s*(\d+)\s*(?:active\s+conversations?|个?活动对话)\s+and\s+(\d+)\s*(?:archived\s+conversations?|个?已归档对话)\s*$/gi, '$1 个活动对话与 $2 个已归档对话'],
      [/^\s*and\s+(\d+)\s*archived\s+conversations?\s*$/gi, '与 $1 个已归档对话'],
      [/^\s*(\d+)\s*active\s+conversations?\s*$/gi, '$1 个活动对话'],
      [/^\s*(\d+)\s*archived\s+conversations?\s*$/gi, '$1 个已归档对话'],
      [/^\s*Weekly\s+Limit\s*剩余\s*$/gi, '每周配额剩余'],
      [/^\s*Five\s+Hour\s+Limit\s*剩余\s*$/gi, '5 小时配额剩余'],
      [/^\s*(.+?)\s+Weekly\s+Limit\s*$/gi, '$1 每周配额上限'],
      [/^\s*(.+?)\s+Five\s+Hour\s+Limit\s*$/gi, '$1 5 小时配额上限'],
      [/^\s*(\d+)%\s*left\s*$/gi, '剩余 $1%'],
      [/^\s*%\s*left\s*$/gi, '% 剩余'],
      [/^\s*(\d+)h\s+limit\s*$/gi, '$1 小时配额'],
      [/^([\s\S]+?),\s*(\d+)\s+turns?$/i, '$1，$2 轮对话'],
      [/^Turn\s+(\d+)\s+of\s+(\d+)$/i, '第 $1 / $2 轮'],
      [/^Go\s+to\s+turn\s+(\d+)\s+of\s+(\d+)$/i, '跳转到第 $1 / $2 轮'],
      [/^Shortcut\s+(.+?)\s+for\s+(.+)$/i, '“$2”的快捷键：$1'],
      [/^Remove\s+shortcut\s+(.+?)\s+for\s+(.+)$/i, '移除“$2”的快捷键 $1'],
      [/^Add\s+shortcut\s+for\s+(.+)$/i, '为“$1”添加快捷键'],
      [/^Reset\s+(.+?)\s+to\s+default$/i, '将“$1”重置为默认值'],
      [/^选择模型，当前：(.+?)\s+Medium$/i, '选择模型，当前：$1 (中)'],
      [/^选择模型，当前：(.+?)\s+High$/i, '选择模型，当前：$1 (高)'],
      [/^选择模型，当前：(.+?)\s+Low$/i, '选择模型，当前：$1 (低)'],
      [/^智能体权限预设选择器，当前：Turbo$/i, '智能体权限预设选择器，当前：极速模式'],
      [/^Updated\s+(\d+:\d+)$/i, '更新于 $1'],
      [/^Version\s+([0-9.]+.*)$/i, '版本 $1'],
      [/^(\d+)\s+File(s)?\s+With\s+Changes$/i, '$1 个文件有更改'],
      [/^(\d+)\s+task(s)?\s+running$/i, '$1 个任务正在运行'],
      [/^Show\s+(\d+)\s+earlier\s+steps?$/i, '显示更早的 $1 个步骤'],
      [/^(\d+)\s+browser\s+steps?$/i, '$1 个浏览器操作步骤'],
      [/^Context\s+window\s+about\s+(\d+)%\s+full,\s*compacted\s+since\s+the\s+last\s+response$/i, '上下文窗口已使用约 $1%（自上次回复后已自动压缩）'],
      [/^Context\s+window\s+(\d+)%\s+full$/i, '上下文窗口已使用 $1%'],

  // ==========================================
  // 2.29.0 深度补全：主屏动态欢迎、外观、快捷键、附件上限
  // ==========================================
      [/^\s*Hi\s+(.+?),\s*what\s+can\s+we\s+get\s+done\s+today\??\s*$/gi, '你好 $1，今天有什么我可以协助您的？'],
      [/^\s*what\s+can\s+we\s+get\s+done\s+today\??\s*$/gi, '今天有什么我可以协助您的？'],
      [/^\s*Chat\s*$/gi, '对话界面'],
      [/^\s*Conversation\s+Steps\s*$/gi, '对话步骤展示粒度'],
      [/^\s*Choose\s+how\s+much\s+detail\s+is\s+shown\s+during\s+a\s+conversation\.?\s*$/gi, '选择在智能体对话与执行任务期间展示的细节详细程度。'],
      [/^\s*Verbose\s*$/gi, '详细全量模式'],
      [/^\s*默认\s+Verbose\s*$/gi, '默认 详细全量模式'],
      [/^\s*Font\s*$/gi, '界面字体'],
      [/^\s*System\s+UI\s*$/gi, '系统默认字体 (System UI)'],
      [/^\s*Move\s+Conversation\s+Up\s*$/gi, '在列表中向上移动对话'],
      [/^\s*Move\s+Conversation\s+Down\s*$/gi, '在列表中向下移动对话'],
      [/^\s*Previous\s+Side\s+Panel\s+Tab\s*$/gi, '切换到上一个侧边栏标签'],
      [/^\s*Next\s+Side\s+Panel\s+Tab\s*$/gi, '切换到下一个侧边栏标签'],
      [/^\s*Mute\s+Voice\s+Speaker\s*$/gi, '静音语音扬声器输出'],
      [/^\s*切换\s+Side\s+Panel\s*$/gi, '切换侧边栏面板'],
      [/^\s*切换\s+Maximize\s+Side\s+Panel\s*$/gi, '切换最大化侧边栏面板'],
      [/^\s*Toggle\s+Side\s+Panel\s*$/gi, '切换侧边栏面板'],
      [/^\s*Toggle\s+Maximize\s+Side\s+Panel\s*$/gi, '切换最大化侧边栏面板'],
      [/^\s*Side\s+Panel\s*$/gi, '侧边栏面板'],
      [/^\s*Maximize\s+Side\s+Panel\s*$/gi, '最大化侧边栏面板'],
      [/^\s*Maximum\s+number\s+of\s+attachments\s+reached\.?\s*$/gi, '已达到附件添加数量上限'],
      [/^\s*Voice\s+mode\s*$/gi, '语音对话模式'],
      [/^\s*The\s+voice\s+used\s+in\s+Voice\s+mode\.\s*Powered\s+by\s+Gemini\s+Live\.?\s*$/gi, '语音模式下使用的音色。由 Gemini Live 驱动。'],
      [/^\s*Input\s+device\s+for\s+voice\s+mode\s+and\s+dictation\.?\s*$/gi, '用于语音模式与听写输入的麦克风设备。'],
      [/^\s*How\s+loud\s+Antigravity's\s+voice\s+is\.?\s*$/gi, '调节 Antigravity 语音播报音量大小。'],
      [/^\s*Download\s+Location\s*$/gi, '下载保存位置'],
      [/^\s*Folder\s+where\s+files\s+downloaded\s+in\s+the\s+built-in\s+browser\s+are\s+saved\.?\s*$/gi, '内置浏览器中下载文件保存的目标文件夹。'],
      [/^\s*Browsing\s+History\s*$/gi, '浏览历史记录'],
      [/^\s*Clear\s+visited\s+URLs\s+and\s+autocomplete\s+suggestions\s+from\s+the\s+built-in\s+browser\.?\s*$/gi, '清除内置浏览器中访问过的网页链接和自动补全历史建议。'],

  [/^\s*See\s+(\d+)\s+more\s*$/i, '查看另外 $1 项'],
  [/^\s*Add\s*$/i, '添加'],
  [/^\s*Details\s*$/i, '详情'],

      // ==========================================
      // 2.28 专属新增与右键菜单极速弹性匹配
      // ==========================================
      [/^\s*Built-in\s+Browser\s*$/gi, '内置浏览器'],
      [/^\s*Open\s+Links\s+In\s*$/gi, '链接打开方式'],
      [/^\s*External\s+Browser\s*$/gi, '外部浏览器'],
      [/^\s*Configure\s+link\s+opening\s+and\s+built-in\s+browser\s+preferences\.?\s*$/gi, '配置链接打开方式与内置浏览器偏好。'],
      [/^\s*Choose\s+where\s+links\s+open\s+by\s+default\s+when\s+clicked\.?\s*$/gi, '选择点击链接时默认打开的位置。'],
      [/^\s*Browser\s+Subagent\s*$/gi, '浏览器子智能体'],
      [/^\s*Browser\s+Javascript\s+Execution\s+Policy\s*$/gi, '浏览器 JavaScript 执行策略'],
      [/^\s*Browser\s+Automation\s+Operation\s+Rules\s*$/gi, '浏览器自动化操作规则'],
      [/^\s*Permission\s+Preset\s*$/gi, '权限预设'],
      [/^\s*No\s+matching\s+results\s*$/gi, '无匹配结果'],
      [/^\s*Always\s+Proceed\s*$/gi, '始终继续'],
      [/^\s*Proceed\s+in\s+Sandbox\s*$/gi, '在沙箱中继续'],
      [/^\s*Request\s+Review\s*$/gi, '请求审查'],
      [/^\s*Strict\s*$/gi, '严格'],
      [/^\s*Rename\s*$/gi, '重命名'],
      [/^\s*Pin\s*$/gi, '置顶'],
      [/^\s*Unpin\s*$/gi, '取消置顶'],
      [/^\s*Mark\s+Unread\s*$/gi, '标记为未读'],
      [/^\s*Mark\s+as\s+Unread\s*$/gi, '标记为未读'],
      [/^\s*Mark\s+Read\s*$/gi, '标记为已读'],
      [/^\s*Mark\s+as\s+Read\s*$/gi, '标记为已读'],
      [/^\s*Copy\s*$/gi, '复制'],
      [/^\s*Split\s*$/gi, '拆分'],
      [/^\s*Split\s+Right\s*$/gi, '向右拆分'],
      [/^\s*Split\s+Down\s*$/gi, '向下拆分'],
      [/^\s*Split\s+Left\s*$/gi, '向左拆分'],
      [/^\s*Split\s+Up\s*$/gi, '向上拆分'],
      [/^\s*Archive\s*$/gi, '归档'],
      [/^\s*Delete\s*$/gi, '删除'],

      // ========================================================================
      // 最新版本 2.24~2.27 动态界面与正则模式补充
      // ========================================================================
      [/^Goals\s+(\d+)$/gi, '目标 $1'],
      [/^(\d+)\s+subagents?$/gi, '$1 个子智能体'],
      [/^(.+?)\s+\((\d+)\s+subagents?\)$/gi, '$1 ($2 个子智能体)'],
      [/^You\s+have\s+used\s+some\s+of\s+your\s+weekly\s+limit,\s+it\s+will\s+fully\s+refresh\s+in\s+(.+?)\.?$/gi, '您已使用部分每周额度，将在 $1 后完全刷新。'],
      [/^You\s+have\s+used\s+some\s+of\s+your\s+5-hour\s+limit,\s+it\s+will\s+fully\s+refresh\s+in\s+(.+?)\.?$/gi, '您已使用部分 5 小时额度，将在 $1 后完全刷新。'],
      [/^it\s+will\s+fully\s+refresh\s+in\s+(.+?)\.?$/gi, '将在 $1 后完全刷新。'],
      [/^fully\s+refresh\s+in\s+(.+?)\.?$/gi, '将在 $1 后完全刷新。'],
      [/^\s*Permission\s+Preset\s*$/gi, '权限预设'],
      [/^\s*Automatically\s+decide\s+if\s+commands\s+run\.?\s*$/gi, '自动判断是否运行命令。'],
      [/^\s*Give\s+Feedback\s*$/gi, '问题反馈'],
      [/^\s*Show\s+system\s+notifications\s+when\s+your\s+action\s+is\s+needed\s+or\s+the\s+agent\s+finishes\.?\s*$/gi, '当需要您操作或智能体完成任务时显示系统通知。'],
      [/^\s*Play\s+a\s+sound\s+when\s+your\s+action\s+is\s+needed\s+or\s+the\s+agent\s+finishes\.?\s*$/gi, '当需要您操作或智能体完成任务时播放提示音。'],
      [/^\s*Set\s+the\s+volume\s+of\s+agent\s+sounds\.?\s*$/gi, '设置智能体提示音的音量。'],


      // 项目设置抽屉、权限下拉框与动态明细模式
      [/^Show\s+(\d+)\s+breakdowns?$/gi, '查看 $1 项明细'],
      [/^Rules\s*(\d+)$/gi, '规则 $1'],
      [/^Skills\s*(\d+)$/gi, '技能 $1'],
      [/^Toggle\s+(.+)$/gi, '切换 $1'],
      [/^(?:删除|Delete)\s+plugin$/gi, '删除插件'],
      [/^(?:排队|Queue)\s+until\s+after\s+the\s+current\s+turn\.?$/gi, '在本轮对话后排队'],
      [/^Interrupt\s+the\s+agent\s+and\s+send\s+immediately\.?$/gi, '打断智能体并立即发送'],
      [/^Light$/g, '浅色'],
      [/^Dark$/g, '深色'],
      [/^Contrast$/g, '对比度'],
      [/^Strong$/g, '高对比'],
      [/^Default$/g, '默认'],
      [/^Custom$/g, '自定义'],
      [/^tokens\s*\(/gi, 'tokens ('],
      [/^Other\s+(?:自定义|Customizations)$/gi, '其他自定义项'],
      [/(?:项目\s*4K|Project\s*4K)\s*interface\s*without\s*developer\s*tooling\.?/gi, '无开发工具的 4K 纯净界面。'],
      [/Choose\s+between\s+the\s+(?:默认|Default)\s+and\s+(?:项目\s*4K|Project\s*4K)\s+experience\.?/gi, '在默认与项目 4K 体验之间进行选择。'],
      [/(?:开发者-only|Developer-only)\s+tools\.\s*These\s+settings\s+are\s+stored\s+locally\s+in\s+this\s+browser\s+and\s+do\s+not\s+affect\s+other\s+users\.?/gi, '仅供开发者使用的工具。这些设置仅保存在本地浏览器中，不会影响其他用户。'],
      [/^(?:显示|Show)\s+All$/gi, '显示全部'],
      [/^(?:置顶|Pin)\s+conversation$/gi, '置顶对话'],

      [/^\s*Inherit\s+Global\s*$/gi, '继承全局'],
      [/^\s*Inherits\s+your\s+Global\s+Permissions\s+when\s+working\s+in\s+this\s+project\.?\s*$/gi, '在此项目中工作时继承您的全局权限。'],
      [/^\s*Permanently\s+delete\s+(.+?)\s+including\s+(\d+)\s+active\s+conversations?\.?\s*$/gi, '永久删除 $1，包含 $2 个活动对话。'],
      [/^\s*Permanently\s+delete\s+(.*?)\s*$/gi, '永久删除 $1'],
      // ========================================================================
      // 输入框与占位提示 (Placeholder & Composer)
      // ========================================================================
      [/^\s*Ask\s+anything,\s*@\s*to\s*mention,\s*\/(\s*for\s*actions)?\.?\s*$/gi, '向智能体提问，输入 @ 提及，输入 / 查看指令'],
      [/^\s*Ask\s+anything\s*$/gi, '向智能体提问'],
      [/^\s*@\s*to\s*mention\s*$/gi, '@ 提及'],
      [/^\s*\/\s*for\s*actions\s*$/gi, '/ 查看指令'],
      [/^\s*Message\s+input\s*$/gi, '消息输入框'],

      // ========================================================================
      // 斜杠命令 (Slash Commands) 描述文案全量深度汉化
      // ========================================================================
      [/^\s*Ask\s+a\s+quick\s+question\s+without\s+interrupting\s+the\s+main\s+conversation\.?\s*$/gi, '在不打断主对话的情况下快速提问。'],
      [/^\s*Run\s+until\s+the\s+specified\s+goal\s+is\s+completely\s+finished\.?\s*$/gi, '持续运行直至完全达成指定目标。'],
      [/^\s*Run\s+an\s+instruction\s+on\s+a\s+recurring\s+schedule\s+or\s+as\s+a\s+one-time\s+timer\.?\s*$/gi, '按循环计划或一次性定时器执行指令。'],
      [/^\s*Invoke\s+a\s+browser\s+agent\s+for\s+web\s+tasks\.?\s*$/gi, '唤起浏览器智能体执行网页自动化任务。'],
      [/^\s*Interview\s+me\s+to\s+align\s+on\s+a\s+plan\.?\s*$/gi, '通过深度访谈对齐方案与需求细节。'],
      [/^\s*Invoke\s+a\s+team\s+of\s+agents\s+to\s+autonomously\s+tackle\s+large\s+projects\.?\s*$/gi, '唤起多智能体团队协作自主攻坚大型项目。'],
      [/^\s*Reflect\s+on\s+recent\s+successes\s+or\s+corrections\s+to\s+capture\s+reusable\s+skills\s+or\s+rules\.?\s*$/gi, '复盘近期经验与纠正，沉淀可复用技能或规则。'],
      [/^\s*Invoke\s+the\s+Boost\s+multi-agent\s+orchestrator\s+for\s+complex\s+tasks\.?\s*$/gi, '唤起 Boost 多智能体编排器处理高复杂度任务。'],

      // ========================================================================
      // 官方技能 (Skills) 描述全量汉化
      // ========================================================================
      [/Comprehensive\s+guide\s+and\s+reference\s+for\s+the\s+Antigravity\s+Customization\s+System\.[\s\S]*?MCP\s+servers\.?/gi, 'Antigravity 自定义系统的全方位指南与参考，涵盖技能、规则、插件与 MCP 机制。'],
      [/Provides\s+instructions\s+for\s+installing\s+and\s+using\s+the\s+`?android`?\s+CLI\.[\s\S]*?official\s+Android\s+skills\.?/gi, '提供安装与使用 android CLI 的完整指南，包含 Android 开发、设备运行与 SDK 管理。'],
      [/Provides\s+a\s+comprehensive\s+guide,\s*quick\s+reference,\s*and\s+sitemap\s+for\s+Google\s+Antigravity\s+\(AGY\)[\s\S]*?Antigravity\s+2\.0\.?/gi, 'Google Antigravity (AGY) 官方综合指南与速查手册，包含命令行、IDE、快捷键与配置定制。'],
      [/Use\s+this\s+skill\s+when\s+writing\s+code\s+that\s+calls\s+the\s+Gemini\s+API\s+for\s+text\s+generation[\s\S]*?Python\s+and\s+TypeScript\.?/gi, '调用 Gemini API 进行文本生成、多模态理解、流式响应与函数调用的开发指南。'],
      [/This\s+skill\s+covers\s+the\s+Interactions\s+API,\s*the\s+recommended\s+way\s+to\s+use\s+Gemini\s+models[\s\S]*?TypeScript\.?/gi, '使用官方推荐的 Interactions API 开发 Gemini 智能体与模型的开发指南。'],
      [/Use\s+this\s+skill\s+when\s+building\s+real-time,\s*bidirectional\s+streaming\s+applications\s+with\s+the\s+Gemini\s+Live\s+API\.[\s\S]*?JavaScript\/TypeScript\)\.?/gi, '构建 Gemini Live API 实时双向音视频流与语音交互应用的开发指南。'],
      [/Use\s+this\s+skill\s+for\s+generative\s+video\s+editing[\s\S]*?parallel\s+execution\.?/gi, '使用 Gemini Omni 1.1 Flash 进行生成式视频编辑与文本生视频的开发指南。'],
      [/How\s+to\s+render\s+rich\s+interactive\s+HTML\s+widgets\s+inline\s+in\s+the\s+chat\s+or\s+as\s+standalone\s+artifacts\.[\s\S]*?plain\s+text\s+and\s+markdown\.?/gi, '在聊天中内联或作为独立产物渲染丰富的交互式 HTML 小部件、图表与可视化控件。'],
      [/Automatically\s+migrate\s+legacy\s+workflows\s+to\s+modern\s+skills[\s\S]*?archive\s+old\s+workflow\s+files\.?/gi, '自动将全局和工作区的旧版工作流迁移至现代化技能，安全归档旧文件。'],

      // ========================================================================
      // 代码变更、审核栏与审查按钮 (Diff & Review)
      // ========================================================================
      [/^\s*Review\s*$/g, '审核'],
      [/^\s*(\d+)\s+files?\s+changed\s*$/gi, '$1 项文件更改'],
      [/(\d+)\s+files?\s+changed/gi, '$1 项文件更改'],

      // 命令面板与对话操作强力防中英混杂规则 (置顶/重命名/归档等)
      [/^(?:Pin|置顶)\s+this\s+conversation$/gi, '置顶此对话'],
      [/^(?:Rename|重命名)\s+this\s+conversation$/gi, '重命名此对话'],
      [/^(?:Unpin|取消置顶)\s+this\s+conversation$/gi, '取消置顶此对话'],
      [/^(?:Archive|归档)\s+this\s+conversation$/gi, '归档此对话'],
      [/^(?:Delete|删除)\s+this\s+conversation$/gi, '删除此对话'],
      [/^(?:Duplicate|创建副本|复制)\s+this\s+conversation$/gi, '创建此对话副本'],
      [/^(?:Share|分享|共享)\s+this\s+conversation$/gi, '共享此对话'],
      [/^(?:Fork|分支)\s+this\s+conversation$/gi, '创建此对话分支'],
      [/^(?:Copy\s+conversation\s+markdown|复制对话\s+Markdown)$/gi, '复制对话为 Markdown'],
      [/^Copy\s+conversation\s+as\s+Markdown$/gi, '复制对话为 Markdown'],
      [/^Commands$/gi, '命令'],
      [/^Commands\s+list$/gi, '命令列表'],
      [/^Main\s+Agent$/gi, '主智能体'],
      [/^Click\s+to\s+open\s+docs$/gi, '点击查看文档'],
      [/^Click\s+to\s+open\s+documentation$/gi, '点击查看文档'],
      [/^Open\s+docs$/gi, '打开文档'],

      // 会话标题自动转译与防英文智能匹配规则
      [/^Continue\s+(?:Antigravity\s+Translation|Antigravity\s+Translate)(?:\.\.\.)?$/gi, 'Antigravity汉化推进'],
      [/^Rule\s+Review\s+And\s+Improvement(?:\.\.\.)?$/gi, '规则审查与完善'],
      [/^Antigravity\s+Localization(?:\.\.\.)?$/gi, 'Antigravity汉化'],
      [/^Troubleshooting\s+Persistence(?:\.\.\.)?$/gi, '排查持久化问题'],
      [/^Continue\s+(.+)$/gi, '继续 $1'],
      [/^Review\s+and\s+Improve(?:ment)?(?:\s+(.*))?$/gi, '审查与完善 $1'],

      // Token 使用量明细与插件标签
      [/(?:Show|显示)\s+(\d+)\s+breakdowns?\.?/gi, '查看 $1 项明细'],
      [/(?:Hide|隐藏)\s+(\d+)\s+breakdowns?\.?/gi, '隐藏 $1 项明细'],
      [/(?:Show|显示)\s+breakdowns?\.?/gi, '查看明细'],
      [/(?:Hide|隐藏)\s+breakdowns?\.?/gi, '隐藏明细'],
      [/(\d+)\s+breakdowns?/gi, '$1 项明细'],
      [/^Plugin:\s*(.+)$/gi, '插件：$1'],

      // 审核面板与分支切换下拉菜单专项规则 (前后允许任意空格，彻底覆盖单选按钮与下拉项)
      [/^\s*Uncommitted(?:\s+changes?)?\.?\s*$/gi, '未提交更改'],
      [/^\s*Agent\s+Edits\s*$/gi, '智能体编辑'],
      [/^\s*Agent\s+edits\s*$/gi, '智能体编辑'],
      [/^\s*(?:All\s+changes\s+since\s+origin\/master|自\s+origin\/master\s+以来的所有更改)\.?\s*$/gi, '自远程主分支以来的所有更改'],
      [/^\s*(?:All\s+changes\s+since\s+origin\/main|自\s+origin\/main\s+以来的所有更改)\.?\s*$/gi, '自远程主分支以来的所有更改'],
      [/^\s*All\s+changes\s+since\s+(.+?)\.?\s*$/gi, '自 $1 以来的所有更改'],
      [/^\s*All\s+changes\s+since\s*$/gi, '自此以来的所有更改'],
      [/^\s*(?:Branch\s+master|分支\s+master)\s*$/gi, '主分支 (master)'],
      [/^\s*(?:Branch\s+main|分支\s+main)\s*$/gi, '主分支 (main)'],
      [/^\s*(?:Branch\s+(.+?)|分支\s+(.+?))\s*$/gi, '分支 $1$2'],
      [/^\s*Branches\s*$/gi, '分支列表'],
      [/^\s*Staged\s+and\s+working\s+directory\s+changes\.?\s*$/gi, '暂存区更改与工作区更改'],
      [/^\s*Files\s+modified\s+by\s+agent\s+in\s+this\s+conversation\.?\s*$/gi, '智能体在本次对话中修改的文件'],
      
      // 用户截图专项修复 4 处问题 (限额重置倒计时、继承全局权限、Amend追加提交、空白字符差异)
      // 1. 限额重置倒计时 (Resets in 6d 9h / 4h 59m / 完整英文)
      [/^Resets\s+in\s+(\d+)\s*d\s*,?\s*(\d+)\s*h\s*$/gi, '$1 天 $2 小时后重置'],
      [/^Resets\s+in\s+(\d+)\s*h\s*,?\s*(\d+)\s*m\s*$/gi, '$1 小时 $2 分钟后重置'],
      [/^Resets\s+in\s+(\d+)\s*m\s*,?\s*(\d+)\s*s\s*$/gi, '$1 分钟 $2 秒后重置'],
      [/^Resets\s+in\s+(\d+)\s*d\s*$/gi, '$1 天后重置'],
      [/^Resets\s+in\s+(\d+)\s*h\s*$/gi, '$1 小时后重置'],
      [/^Resets\s+in\s+(\d+)\s*m\s*$/gi, '$1 分钟后重置'],
      [/^Resets\s+in\s+(\d+)\s*s\s*$/gi, '$1 秒后重置'],
      [/^Resets\s+in\s+(\d+)\s+days?,?\s*(\d+)\s+hours?\s*$/gi, '$1 天 $2 小时后重置'],
      [/^Resets\s+in\s+(\d+)\s+hours?,?\s*(\d+)\s+minutes?\s*$/gi, '$1 小时 $2 分钟后重置'],
      [/^Resets\s+in\s+(\d+)\s+minutes?,?\s*(\d+)\s+seconds?\s*$/gi, '$1 分钟 $2 秒后重置'],
      [/^Resets\s+in\s+(\d+)\s+days?\s*$/gi, '$1 天后重置'],
      [/^Resets\s+in\s+(\d+)\s+hours?\s*$/gi, '$1 小时后重置'],
      [/^Resets\s+in\s+(\d+)\s+minutes?\s*$/gi, '$1 分钟后重置'],
      [/^Resets\s+in\s+(\d+)\s+seconds?\s*$/gi, '$1 秒后重置'],
      [/^Resets\s+in\s*/gi, '重置倒计时：'],

      // 2. 继承全局权限全容错
      [/^Inherits\s+your\s+(?:global\s+permissions|全局\s*权限)(?:\s*[（(](?:when working in this project|当在此项目中工作时)[）)])?[.。]?\s*$/gi, '继承您的全局权限（当在此项目中工作时）。'],
      [/^Inherits\s+your\s+(?:global\s+permissions|全局\s*权限)(?:\s*[（(](?:when working in this workspace|当在此工作区中工作时)[）)])?[.。]?\s*$/gi, '继承您的全局权限（当在此工作区中工作时）。'],
      [/^Inherits\s+your\s+(?:global\s+permissions|全局\s*权限)[.。]?\s*$/gi, '继承您的全局权限。'],
      [/^Inherits\s+your\s+/gi, '继承您的 '],

      // 3. Git 提交下拉菜单 (Amend)
      [/^Amend$/gi, '修改上次提交'],
      [/^(?:Faileds+tos+Amend|失败s+tos+Amend)/gi, '修改上次提交失败'],
      [/^Faileds+tos+amend/gi, '修改上次提交失败'],
      [/^Faileds+tos+commit/gi, '提交代码失败'],
      [/^Amend\s+Commit$/gi, '修改上次提交'],
      [/^Amend\s+previous\s+commit$/gi, '修改上一次提交'],

      // 4. 差异对比 Whitespace 视图菜单
      [/^(?:Hide|隐藏)\s*Whitespaces*(?:Changes|文件更改)[.。]?$/gi, '隐藏空白字符更改'],
      [/^(?:Show|显示)\s*Whitespace\s*(?:Changes|文件更改)[.。]?$/gi, '显示空白字符更改'],
      [/^Hide\s+Whitespace$/gi, '隐藏空白字符'],
      [/^Show\s+Whitespace$/gi, '显示空白字符'],
      [/^Ignore\s+Whitespace$/gi, '忽略空白字符'],
      [/^Ignore\s+Whitespace\s+Changes$/gi, '忽略空白字符更改'],

      // 危险区域与项目删除动态正则拦截 (彻底根治夹生饭与部分替换冲突)
      [/(?:Permanently\s+delete|永久删除)\s+([^\s]+)\s+including\s+(\d+)\s*(?:active\s+conversations?|活动对话)[.。]?/gi, '永久删除“$1”，包含 $2 个活动对话。'],
      [/Permanently\s+delete\s+([^\s]+)\s+including\s+(\d+)\s*/gi, '永久删除“$1”，包含 $2 个'],
      [/including\s+(\d+)\s*(?:active\s+conversations?|活动对话)[.。]?/gi, '包含 $1 个活动对话。'],
      [/including\s+(\d+)\s*$/gi, '包含 $1 个'],
      [/^Permanently\s+delete\s+(.+)$/gi, '永久删除 $1'],
      [/^Permanently\s+delete$/gi, '永久删除'],
      [/^including$/gi, '包含'],
      [/active\s+conversations?/gi, '活动对话'],
      [/^\s*删除\s+项目\s*$/g, '删除项目'],
      [/^\s*Delete\s+Project\s*$/gi, '删除项目'],
      [/^\s*Delete\s+Workspace\s*$/gi, '删除工作区'],
      [/^\s*删除\s+工作区\s*$/g, '删除工作区'],
      [/^Danger\s+Zone$/gi, '危险区域'],
      [/This\s+action\s+cannot\s+be\s+undone\.?/gi, '此操作无法撤销。'],
      [/^Custom\s+Agents?\s*(\d*)$/gi, '自定义智能体 $1'],
      [/^Plugins?\s*(\d*)$/gi, '插件 $1'],

      // Git 动态提交描述与多段拼接捕获
      [/(?:Commit|提交)\s+(\d+)\s+file\s+changes?\s+to\s*/gi, '提交 $1 项文件更改至 '],
      [/(?:Commit|提交)\s+(\d+)\s+file\s+changes?/gi, '提交 $1 项文件更改'],
      [/(\d+)\s+file\s+changes?\s+to\s*/gi, '$1 项文件更改至 '],
      [/(\d+)\s+file\s+changes?/gi, '$1 项文件更改'],
      [/^file changes to$/gi, '文件更改至'],
      [/^file change to$/gi, '文件更改至'],
      [/^\s*changes to\s*$/gi, '更改至'],
      [/^\s*change to\s*$/gi, '更改至'],

      // Google 官方插件库与扩展说明 (Build with Antigravity / Plugins)
      [/^Build with Antigravity Plugins?$/gi, 'Antigravity 专属扩展插件'],
      [/^Build with Antigravity 插件$/gi, 'Antigravity 专属扩展插件'],
      [/^Build with Google Plugins?$/gi, 'Google 官方扩展插件'],
      [/^Build with Google 插件$/gi, 'Google 官方扩展插件'],
      [/^Build with (.+?) Plugins?$/gi, '$1 专属扩展插件'],
      [/^Build with (.+?) 插件$/gi, '$1 专属扩展插件'],
      [/(?:Plugins|插件)\s+are\s+packaged\s+collections\s+of\s+skills\s+and\s+MCPs\s+to\s+help\s+the\s+Agent(?:\s+in\s+[^.]+?)?\s*work\s+with\s+Google\s+developer\s+products\.\s*You\s+can\s+always\s+change\s+your\s+choices\s+in\s+(?:Settings|设置)\.?/gi, '插件是技能与 MCP 工具的打包集合，可帮助 Antigravity 中的智能体更好地配合 Google 开发者产品工作。您可以随时在“设置”中修改您的选择。'],
      [/are packaged collections of skills and MCPs to help the Agent in Antigravity work with Google developer products\.\s*You can always change your choices in 设置\./gi, '是技能与 MCP 工具的打包集合，可帮助 Antigravity 中的智能体更好地配合 Google 开发者产品工作。您可以随时在“设置”中修改您的选择。'],
      [/There are currently no Build with (.+?) plugins available\./gi, '当前暂无专属扩展插件可用。'],
      [/^There are currently no Build with/gi, '当前暂无可用专属扩展插件'],
      [/^No plugins available\.?$/gi, '暂无可用插件。'],
      [/^Loading plugins\.\.\.$/gi, '正在加载插件...'],
      [/^Refreshing\.\.\.$/gi, '正在刷新...'],
      [/^Refresh$/gi, '刷新'],
      [/Build applications with the Gemini Interactions API and Live API[\s\S]*?(?:streaming\.?|\.\.\.|real[\s\S]*?)?$/gi, '使用 Gemini Interactions API 和 Live API 构建应用，支持文本生成、多轮对话、流式传输、函数调用、托管智能体及实时音视频交互。'],
      [/^Build applications with the Gemini Interactions API and Live API.*/gi, '使用 Gemini Interactions API 和 Live API 构建应用，支持文本生成、多轮对话、流式传输、函数调用、托管智能体及实时音视频交互。'],

      // 复合时间跨度与限额刷新动态翻译 (如: 6 days, 5 hours -> 6 天 5 小时)
      [/(?:Last|最近)\s+(\d+)\s+days?/gi, '最近 $1 天'],
      [/(?:Last|最近)\s+(\d+)\s+hours?/gi, '最近 $1 小时'],
      [/(?:Last|最近)\s+(\d+)\s+minutes?/gi, '最近 $1 分钟'],
      [/(\d+)\s+days?,\s*(\d+)\s+hours?\s*/gi, '$1 天 $2 小时'],
      [/(\d+)\s+hours?,\s*(\d+)\s+minutes?\s*/gi, '$1 小时 $2 分钟'],
      [/(\d+)\s+minutes?,\s*(\d+)\s+seconds?\s*/gi, '$1 分钟 $2 秒'],
      [/(\d+)\s+days?\s*(?=后完全刷新)/gi, '$1 天'],
      [/(\d+)\s+hours?\s*(?=后完全刷新)/gi, '$1 小时'],
      [/(\d+)\s+minutes?\s*(?=后完全刷新)/gi, '$1 分钟'],
      [/^\s*(\d+)\s+days?\s*$/gi, '$1 天'],
      [/^\s*(\d+)\s+hours?\s*$/gi, '$1 小时'],
      [/^\s*(\d+)\s+minutes?\s*$/gi, '$1 分钟'],
      [/^\s*(\d+)\s+seconds?\s*$/gi, '$1 秒'],
      [/将在\s+([\d\w\s,天小时分钟秒]+?)\s*后完全刷新。/g, (m, p1) => '将在 ' + p1.trim() + '后完全刷新。'],
      [/\s+后完全刷新/g, '后完全刷新'],

      // 模型与用量标题与剩余标签
      // 模型选择菜单与思考强度即时拦截
      [/^Model$/g, '模型'],
      [/^Low$/g, '低'],
      [/^Medium$/g, '中'],
      [/^High$/g, '高'],
      [/(?:\(|（)Thinking(?:\)|）)/gi, '(深度思考)'],
      [/\bGemini 3\.1 Pro Low\b/g, 'Gemini 3.1 Pro 低'],
      [/\bClaude Sonnet 4\.6 \(Thinking\)/g, 'Claude Sonnet 4.6 (深度思考)'],
      [/\bClaude Opus 4\.6 \(Thinking\)/g, 'Claude Opus 4.6 (深度思考)'],
      [/^Models & Usage$/g, '模型与用量'],
      [/^模型 & Usage$/g, '模型与用量'],
      [/^& Usage$/g, '与用量'],
      [/^每周限额\s+Remaining$/g, '每周剩余限额'],
      [/^5小时限额\s+Remaining$/g, '5小时剩余限额'],
      [/^Weekly limit\s+Remaining$/g, '每周剩余限额'],
      [/^5-hour limit\s+Remaining$/g, '5小时剩余限额'],
      [/(\S+)\s+Remaining/g, '$1 剩余'],

      // 浏览器子智能体与说明拆分节点
      // 浏览器远程调试弹窗即时拦截
      [/^Remote Debugging Required$/gi, '需要启用远程调试'],
      [/Navigate to\s+(chrome:\/\/inspect\/#remote-debugging)/gi, '访问 $1'],
      [/(?:Enable|启用)\s*(?:“|")?(?:Allow|允许)?\s*remote debugging for this browser instance(?:”|")?\.?/gi, '启用“允许此浏览器实例的远程调试”。'],
      [/^Continue [Aa]nyway$/gi, '仍然继续'],
      [/^继续 Anyway$/g, '仍然继续'],
      [/^Check [Aa]gain$/gi, '重新检查'],
      [/^\s*to be installed\.?\s*$/gi, '才能使用。'],
      [/^\s*The browser subagent can be invoked by typing \/browser in the conversation input box\.?\s*$/gi, '在对话输入框中输入 /browser 即可调用浏览器子智能体。'],
      [/^\s*to be installed\.\s*The browser subagent can be invoked by typing \/browser in the conversation input box\./gi, '才能使用。在对话输入框中输入 /browser 即可调用浏览器子智能体。'],
      [/It requires Google Chrome to be installed\.\s*The browser subagent can be invoked by typing \/browser in the conversation input box\./gi, '它需要安装 Google Chrome 才能运行。您可以在对话输入框中输入 /browser 来调用浏览器子智能体。'],
      [/配置浏览器子智能体。它需要\s*Google Chrome\s*to be installed\.\s*The browser subagent can be invoked by typing \/browser in the conversation input box\./gi, '配置浏览器子智能体。它需要安装 Google Chrome 才能运行。您可以在对话输入框中输入 /browser 来调用浏览器子智能体。'],

      // MCP 权限确认弹窗专项拦截（彻底消除夹生饭）
      [/(?:Allow|允许)\s+using\s+this\s+MCP\s+(?:tool|工具)\?/gi, '允许使用此 MCP 工具？'],
      [/(?:Allow|允许)\s+using\s+this\s+(?:tool|工具)\?/gi, '允许使用此工具？'],
      [/using this MCP (?:tool|工具)\?/gi, '使用此 MCP 工具？'],
      [/using this MCP/gi, '使用此 MCP'],
      [/(?:Yes|是),\s*and\s+always\s+allow\s+in\s+this\s+conversation/gi, '是，且在此对话中永久允许'],
      [/(?:Yes|是),\s*and\s+always\s+allow\s+in\s+this\s+project/gi, '是，且在此项目中永久允许'],
      [/(?:Yes|是),\s*and\s+always\s+allow\s+in\s+this\s+workspace/gi, '是，且在此工作区中永久允许'],
      [/(?:Yes|是),\s*and\s+always\s+allow/gi, '是，且全局永久允许'],
      [/,\s*and\s+always\s+allow\s+in\s+this\s+conversation/gi, '，且在此对话中永久允许'],
      [/,\s*and\s+always\s+allow\s+in\s+this\s+project/gi, '，且在此项目中永久允许'],
      [/,\s*and\s+always\s+allow\s+in\s+this\s+workspace/gi, '，且在此工作区中永久允许'],
      [/,\s*and\s+always\s+allow/gi, '，且全局永久允许'],
      [/(?:No|否)\s*\((?:tell the agent what to do instead|告知智能体改做什么)\)/gi, '否（告知智能体改做什么）'],
      [/\(tell the agent what to do instead\)/gi, '（告知智能体改做什么）'],
      [/tell the agent what to do instead/gi, '告知智能体改做什么'],

      // 远程控制面板拆分节点
      [/Scan the code to open this device in (?:Remote Control|远程控制),\s*or/gi, '扫描二维码在远程控制中打开此设备，或'],
      [/Scan the code to open this device in/gi, '扫描二维码以在'],
      [/^copy link\.?$/gi, '复制链接'],

      // 快捷键气泡拆分与多平台按键提示
      [/(?:Enter|⏎)\s+Queues after the turn/gi, 'Enter 在本轮对话后排队'],
      [/(?:Enter|⏎)\s+Sends immediately/gi, 'Enter 立即发送'],
      [/(?:Alt\+Enter|⌥⏎)\s+Queues after the turn/gi, 'Alt+Enter 在本轮对话后排队'],
      [/(?:Alt\+Enter|⌥⏎)\s+Sends immediately/gi, 'Alt+Enter 立即发送'],
      [/(?:Alt\+Enter|⌥⏎)\s+On empty prompt,\s*sends next in queue/gi, '提示词为空时按 Alt+Enter 发送队列中的下一条'],

      // 思考耗时与拆分节点
      // ==========================================
      // ==========================================
      // 鼠标悬停浮窗 (Tooltips) 与操作提示全量覆盖
      // ==========================================
      [/^Open in Antigravity IDE$/gi, '在 Antigravity IDE 中打开'],
      [/^Open in IDE$/gi, '在 IDE 中打开'],
      [/^Maximize Pane$/gi, '最大化窗格'],
      [/^Restore Pane$/gi, '还原窗格'],
      [/^Minimize Pane$/gi, '最小化窗格'],
      [/^Close Pane$/gi, '关闭窗格'],
      [/^Toggle Secondary Side Bar$/gi, '切换辅助侧边栏'],
      [/^Toggle Side Bar$/gi, '切换侧边栏'],
      [/^Toggle Terminal$/gi, '切换终端'],
      [/^Toggle Output$/gi, '切换输出'],
      [/^Search Conversations$/gi, '搜索会话'],
      [/^Search tabs, files, plugins, subagents, artifacts, tasks\.\.\.$/gi, '搜索标签页、文件、插件、子智能体、产物、任务...'],
      [/^Search tabs, files, plugins, subagents, arti\.\.\.$/gi, '搜索标签页、文件、插件、子智能体...'],
      [/^Search in files$/gi, '在文件中搜索'],
      [/^Scroll to Bottom$/gi, '滚动至底部'],
      [/^Scroll to Top$/gi, '滚动至顶部'],
      [/^Select model, current:\s*(.+)$/gi, '选择模型，当前：$1'],
      [/^Agent permissions preset selector, current:\s*(.+)$/gi, '智能体权限预设选择器，当前：$1'],
      [/^Send message$/gi, '发送消息'],
      [/^Stop generating$/gi, '停止生成'],
      [/^Attach files?$/gi, '添加附件'],
      [/^Upload image$/gi, '上传图片'],
      [/^Voice input$/gi, '语音输入'],
      [/^Undo to this point$/gi, '撤销至此步骤'],
      [/^Copy message$/gi, '复制消息'],
      [/^Copy code$/gi, '复制代码'],
      [/^Pin conversation$/gi, '置顶对话'],
      [/^Unpin conversation$/gi, '取消置顶对话'],
      [/^Archive conversation$/gi, '归档对话'],
      [/^Delete conversation$/gi, '删除对话'],
      [/^Rename conversation$/gi, '重命名对话'],
      [/^Load older messages, showing (\d+) of (\d+)$/gi, '加载更早消息，显示 $1 / $2'],
      [/^Load older messages$/gi, '加载更早消息'],
      [/^More options$/gi, '更多选项'],
      [/^More actions$/gi, '更多操作'],
      [/^Good response$/gi, '赞同此回答'],
      [/^Bad response$/gi, '不赞同此回答'],
      [/^Regenerate response$/gi, '重新生成回答'],
      [/^Edit message$/gi, '编辑消息'],
      [/^Close tab$/gi, '关闭标签页'],
      [/^Close others$/gi, '关闭其他标签页'],
      [/^Close all$/gi, '关闭全部标签页'],
      [/^Split right$/gi, '向右拆分'],
      [/^Split down$/gi, '向下拆分'],

      // ==========================================
      // 爬虫自动化全量收割补齐规则（步骤/权限/Token/操作）
      // ==========================================
      [/^Compacting\.\.\.$/gi, '正在压缩上下文...'],
      [/^Compacting$/gi, '正在压缩上下文...'],
      [/^Compacted$/gi, '已压缩上下文'],
      [/^Worked\s+for\s+(.+?)\s*·\s*(\d+)\s+updates?$/i, (m, timeStr, cnt) => {
        const zhTime = timeStr
          .replace(/(\d+)\s*d(?:ays?)?/gi, '$1 天')
          .replace(/(\d+)\s*h(?:ours?)?/gi, '$1 小时')
          .replace(/(\d+)\s*m(?:inutes?|ins?)?/gi, '$1 分钟')
          .replace(/(\d+)\s*s(?:econds?|ecs?)?/gi, '$1 秒')
          .replace(/(\d+)\s*分钟\s+(\d+)\s*秒/, '$1 分 $2 秒')
          .replace(/\s+/g, ' ')
          .trim();
        return '已工作 ' + zhTime + ' · ' + cnt + ' 条进展';
      }],
      [/^Updated\s+(.+)$/i, '更新于 $1'],
      [/^Worked\s+for\s+(\d+(?:\.\d+)?)\s*m(?:inutes?)?\s+(\d+(?:\.\d+)?)\s*s(?:econds?)?\.?$/gi, '已工作 $1 分 $2 秒'],
      [/^Worked\s+for\s+(\d+(?:\.\d+)?)\s*m(?:inutes?)?\.?$/gi, '已工作 $1 分钟'],
      [/^Worked\s+for\s+(\d+(?:\.\d+)?)\s*s(?:econds?)?\.?$/gi, '已工作 $1 秒'],
      [/^Worked\s+for\s+a\s+moment\.?$/gi, '已短暂工作'],
      [/^Worked\s+for\s+a\s+few\s+seconds\.?$/gi, '已工作数秒'],
      [/^Worked\s+for\s+a\s+minute\.?$/gi, '已工作 1 分钟'],
      [/^Working\s+for\s+(\d+(?:\.\d+)?)\s*m(?:inutes?)?\s+(\d+(?:\.\d+)?)\s*s(?:econds?)?\.?$/gi, '已工作 $1 分 $2 秒'],
      [/^Working\s+for\s+(\d+(?:\.\d+)?)\s*m(?:inutes?)?\.?$/gi, '已工作 $1 分钟'],
      [/^Working\s+for\s+(\d+(?:\.\d+)?)\s*s(?:econds?)?\.?$/gi, '已工作 $1 秒'],
      [/^Working\s+for\s+a\s+moment\.?$/gi, '正在工作...'],
      [/^Working\.\.\.$/gi, '正在工作...'],
      [/^Edited\s+(.+)$/gi, '已编辑 $1'],
      [/^Editing\s+(.+)$/gi, '正在编辑 $1'],
      [/^Explored\s+files,\s*ran\s+commands?\.?$/gi, '已探索文件并运行命令'],
      [/^(?:(\d+)\.\s*)?Enable\s*(?:“|")?Allow\s+remote\s+debugging\s+for\s+this\s+browser\s+instance(?:”|")?\.?$/gi, '$1. 启用“允许此浏览器实例的远程调试”。'],
      [/^DevTools\s+port\s+is\s+still\s+closed\.\s*Please\s+make\s+sure\s+Chrome\s+is\s+running\s+with\s+remote\s+debugging\s+enabled\.?$/gi, 'DevTools 调试端口仍处于关闭状态。请确保 Chrome 已启用远程调试并正在运行。'],
      [/^Proceed\s+[Aa]nyway$/gi, '仍然继续'],
      [/^Check\s+[Aa]gain$/gi, '重新检查'],
      [/^Tool\s+[Aa]rguments:?$/gi, '工具参数'],
      [/^Tool\s+[Oo]utput:?$/gi, '工具输出'],
      [/^Successfully\s+navigated\s+to\s+(.+)$/gi, '已成功导航至 $1'],
      [/^Copy\s+[Ii]mage$/gi, '复制图片'],
      [/^Save\s+[Ii]mage$/gi, '保存图片'],
      [/^Save\s+[Ii]mage\s+[Aa]s\.\.\.$/gi, '图片另存为...'],
      [/^Copy\s+[Ii]mage\s+[Aa]ddress$/gi, '复制图片地址'],
      [/^Pages:?$/g, '页面'],
      [/^about:blank\s+\[selected\]$/gi, 'about:blank [已选]'],
      [/^\[selected\]$/gi, '[已选]'],
      [/^Analyzed$/gi, '已分析'],
      [/^Analyzing$/gi, '正在分析'],
      [/^Analyzed\s+(.+)$/gi, '已分析 $1'],
      [/^Analyzing\s+(.+)$/gi, '正在分析 $1'],
      [/^Review$/gi, '审查'],
      [/^(\d+)\s+files?\s+changed\s+([+\-0-9\s>]+)$/gi, '已更改 $1 个文件 $2'],
      [/^(\d+)\s+files?\s+changed$/gi, '已更改 $1 个文件'],
      [/^Every command requires approval\.?$/gi, '所有命令均需批准。'],
      [/^Ask before sensitive operations\.?$/gi, '敏感操作前询问。'],
      [/^Run all commands without restrictions\.?$/gi, '无限制运行所有命令。'],
      [/^Search for content to open$/gi, '搜索要打开的内容'],
      [/^Use Global Settings$/gi, '使用全局设置'],
      [/^This project overrides your global permission settings\.?$/gi, '此项目覆盖了您的全局权限设置。'],
      [/^Conversation Log$/gi, '会话日志'],
      [/^User message$/gi, '用户消息'],
      [/^Visit$/gi, '访问'],
      [/^Rules:\s*([\d,]+)\s*tokens?$/gi, '规则：$1 Token'],
      [/^Skills:\s*([\d,]+)\s*tokens?$/gi, '技能：$1 Token'],
      [/^Mcp Tools:\s*([\d,]+)\s*tokens?$/gi, 'MCP 工具：$1 Token'],

      // ==========================================
      // 步骤折叠条动作前缀（动名词/动词大一统）
      // ==========================================
      [/^Testing\s+(.+)$/gi, '正在测试 $1'],
      [/^Injecting\s+(.+)$/gi, '正在注入 $1'],
      [/^Run\s+inspection\s+of\s+(.+)$/gi, '运行检查 $1'],
      [/^Run\s+deep\s+inspect\s+(.+)$/gi, '运行深度检查 $1'],
      [/^Run\s+safe\s+crawler\s+(.+)$/gi, '运行安全爬虫 $1'],
      [/^Run\s+safe\s+crawler$/gi, '运行安全爬虫'],

      // 执行步骤汇总标签（复合与数量全覆盖）
      // ==========================================
      [/^(?:Explored\s+files?|Ran\s+commands?|Edited\s+files?)(?:,\s*(?:explored\s+files?|ran\s+commands?|edited\s+files?))+\.?$/i, (m) => {
        const parts = m.replace(/\.$/, '').split(/,\s*/).map(p => {
          const lo = p.trim().toLowerCase();
          if (lo.startsWith('explored file')) return '已探索文件';
          if (lo.startsWith('ran command')) return '已运行命令';
          if (lo.startsWith('edited file')) return '已编辑文件';
          return p;
        });
        return parts.join('，');
      }],
      [/^Explored,\s*ran\s+commands,\s*edited\s+files\.?$/gi, '已探索、已运行命令并编辑文件'],
      [/^Explored,\s*ran\s+commands\.?$/gi, '已探索并运行命令'],
      [/^Ran\s+commands,\s*edited\s+files\.?$/gi, '已运行命令并编辑文件'],
      [/^Explored,\s*edited\s+files\.?$/gi, '已探索并编辑文件'],
      [/^Edited\s+files,\s*ran\s+commands\.?$/gi, '已编辑文件并运行命令'],
      [/^Ran\s+commands\.?$/gi, '已运行命令'],
      [/^Edited\s+files\.?$/gi, '已编辑文件'],
      [/^Explored\s+files\.?$/gi, '已探索文件'],
      [/^Explored\s+folders\.?$/gi, '已探索文件夹'],
      [/^Explored\s+folder\.?$/gi, '已探索文件夹'],
      [/^Ran\s+(\d+)\s+commands?\.?$/gi, '已运行 $1 条命令'],
      [/^Edited\s+(\d+)\s+files?\.?$/gi, '已编辑 $1 个文件'],
      [/^Explored\s+(\d+)\s+files?\.?$/gi, '已探索 $1 个文件'],
      [/^Explored\s+(\d+)\s+folders?\.?$/gi, '已探索 $1 个文件夹'],
      [/^Explored\s+(\d+)\s+tasks?\.?$/gi, '已探索 $1 个任务'],
      [/^Explored\s+(\d+)\s+searches?\.?$/gi, '已探索 $1 次搜索'],

            // ==========================================
      // 工具执行步骤动作与状态前缀（严格限定宾语对象，严禁通配用户标题）
      // ==========================================
      [/^Ran\s+command\s+(.+)$/gi, '已运行命令 $1'],
      [/^Running\s+command\s+(.+)$/gi, '正在运行命令 $1'],
      [/^Run\s+command\s+(.+)$/gi, '运行命令 $1'],
      [/^Checked\s+task\s+Execute\s+(.+)$/gi, '检查任务 执行 $1'],
      [/^Writing\s+to\s+file\s+(.+)$/gi, '正在写入文件 $1'],
      [/^Writing\s+file\s+(.+)$/gi, '正在写入文件 $1'],
      [/^Viewing\s+file\s+(.+)$/gi, '正在查看文件 $1'],
      [/^Reading\s+file\s+(.+)$/gi, '正在读取文件 $1'],
      [/^Searching\s+code\s+in\s+(.+)$/gi, '正在 $1 中搜索代码'],
      [/^Searching\s+code\s+(.+)$/gi, '正在搜索代码 $1'],
      [/^Searching\s+the\s+web\s+for\s+(.+)$/gi, '正在网页搜索 $1'],
      [/^Searching\s+the\s+web$/gi, '正在搜索网页'],
      [/^Updating\s+file\s+(.+)$/gi, '正在更新文件 $1'],
      [/^Listing\s+files\s+in\s+(.+)$/gi, '正在列出 $1 中的文件'],
      [/^Fetching\s+content\s+from\s+(.+)$/gi, '正在从 $1 获取内容'],
      [/^Sending\s+message\s+to\s+(.+)$/gi, '正在向 $1 发送消息'],
      [/^Sent\s+message\s+to\s+(.+)$/gi, '已向 $1 发送消息'],
      [/^Killing\s+task\s+(.+)$/gi, '正在终止任务 $1'],
      [/^Killed\s+task\s+(.+)$/gi, '已终止任务 $1'],
      [/^Canceling\s+task\s+(.+)$/gi, '正在取消任务 $1'],
      [/^Canceled\s+task\s+(.+)$/gi, '已取消任务 $1'],
      [/^Launched\s+subagent\s+(.+)$/gi, '已启动子智能体 $1'],
      [/^Launching\s+subagent\s+(.+)$/gi, '正在启动子智能体 $1'],
      [/^Killing\s+task\s+(.+)$/gi, '正在终止任务 $1'],
      [/^Killed\s+task\s+(.+)$/gi, '已终止任务 $1'],
      [/^Canceling\s+task\s+(.+)$/gi, '正在取消任务 $1'],
      [/^Canceled\s+task\s+(.+)$/gi, '已取消任务 $1'],
      [/^Subagent\s+(.+?)\s+finished$/gi, '子智能体 $1 已完成'],
      [/^Subagent\s+(.+?)\s+failed$/gi, '子智能体 $1 失败'],
      [/^Launched\s+subagent\s+(.+)$/gi, '已启动子智能体 $1'],
      [/^Launching\s+subagent\s+(.+)$/gi, '正在启动子智能体 $1'],

      // ==========================================
      // 思考耗时与状态反馈
      // ==========================================
      [/^Thinking for\s*$/g, '已思考 '],
      [/^Thought for\s*$/g, '已思考 '],
      [/^Thought for a moment\.?$/gi, '已短暂思考'],
      [/^Thought for a few seconds\.?$/gi, '已思考数秒'],
      [/^Thinking for a moment\.?$/gi, '正在短暂思考'],
      [/^Thinking\.\.\.$/gi, '正在思考...'],
      [/Thought for (\d+)s/gi, '已思考 $1 秒'],
      [/Thinking for (\d+)s/gi, '已思考 $1 秒'],
      [/思考 for (\d+)s/g, '已思考 $1 秒'],
      [/思考 for (\d+) 秒/g, '已思考 $1 秒'],
      [/已思考 (\d+)s/g, '已思考 $1 秒'],

      // ==========================================
      // 步骤折叠条与差异审查按钮外壳
      // ==========================================
      [/^View changes$/gi, '查看更改'],
      [/^Hide changes$/gi, '隐藏更改'],
      [/^Review changes$/gi, '审查更改'],
      [/^Accept changes$/gi, '接受更改'],
      [/^Reject changes$/gi, '拒绝更改'],
      [/^Revert changes$/gi, '还原更改'],
      [/^Apply changes$/gi, '应用更改'],
      [/^Discard changes$/gi, '放弃更改'],
      [/^Keep changes$/gi, '保留更改'],
      [/^Accept all$/gi, '全部接受'],
      [/^Reject all$/gi, '全部拒绝'],
      [/^Diff view$/gi, '差异视图'],
      [/^Split view$/gi, '分栏视图'],
      [/^Inline view$/gi, '内联视图'],
      [/^Expand all$/gi, '全部展开'],
      [/^Collapse all$/gi, '全部折叠'],
      [/^Copy code$/gi, '复制代码'],
      [/^Run in terminal$/gi, '在终端中运行'],
      [/^Insert into terminal$/gi, '插入终端'],

      // 项目与工作区创建弹窗
      [/^Select Folder\(s\)$/gi, '选择文件夹'],
      [/^Set Project Name$/gi, '设置项目名称'],
      [/^Set Workspace Name$/gi, '设置工作区名称'],
      [/^Enter project name\.\.\.$/gi, '输入项目名称...'],
      [/^Enter workspace name\.\.\.$/gi, '输入工作区名称...'],

      // 状态空值提示（杜绝“否 xxx”）
      [/^No subagents\.?$/gi, '无子智能体'],
      [/^No file changes\.?$/gi, '无文件更改'],
      [/^No remote configured\.?$/gi, '未配置远程仓库'],
      [/^No repositories found\.?$/gi, '未找到代码仓库'],
      [/^No active terminals\.?$/gi, '无活动终端'],
      [/^No branches\.?$/gi, '无分支'],
      [/^No\s*$/g, '否'],
      [/^Yes\s*$/g, '是'],

      // 步骤栏统计项与单位（精准限定在修改前缀下，杜绝误伤）
      // 增强: 修复 Setup may take over 5 分钟 / minutes 夹生饭
      [/Setup may take over (?:(d+)s+minutes?|(d+)s*分钟).?s*Please keep this screen open during setup.?/gi, '设置可能需要超过 $1$2 分钟。在此过程中请保持此屏幕打开。'],
      [/(d+)m ago/gi, '$1 分钟前'],
      [/(d+)s ago/gi, '$1 秒前'],
      [/(d+)h ago/gi, '$1 小时前'],
      [/^(d+)s+tools?$/gi, '$1 个工具'],
      [/^Hides+breakdowns?$/gi, '隐藏明细'],

      // 增强: 登录与欢迎界面
      [/^(?:继续|Continue)\s+with\s+Google$/gi, '通过 Google 账号继续'],
      [/^Send\s+feedback\s+as\s+(.+)$/gi, '以 $1 身份发送反馈'],

      // 增强: 项目与明细统计
      [/^Show\s+(\d+)\s+breakdowns?$/gi, '显示 $1 项明细'],
      [/^(\d+)\s+active\s+conversations?$/gi, '$1 个活跃对话'],
      [/^Weekly\s+Limit\s*(?:剩余)?$/gi, '每周限额剩余'],
      [/^Five\s+Hour\s+Limit\s*(?:剩余)?$/gi, '5 小时限额剩余'],

      // 增强: 修复 Type / and select plan 碎片与半汉化
      [/^(?:类型|Type)\s*$/g, '输入'],
      [/^\s*and select\s*$/gi, '并选择'],
      [/^\s*to have the agent generate a plan\.?\s*$/gi, '以让智能体生成计划。'],
      [/(?:类型|Type)\s*(\/|／)\s*(?:and select|并选择)\s*plan\s*(?:to have the agent generate a plan\.?|以让智能体生成计划。)/gi, '输入 $1 并选择 plan 以让智能体生成计划。'],
      [/^类型\s*(\/|／)\s*and select plan to have the agent generate a plan\.?$/gi, '输入 $1 并选择 plan 以让智能体生成计划。'],
      [/^Type\s*(\/|／)\s*and select plan to have the agent generate a plan\.?$/gi, '输入 $1 并选择 plan 以让智能体生成计划。'],

      // 增强: Modified in 项目名
      [/^Modified in\s*$/g, '已在项目内修改：'],
      [/(?:Modified in|已在)\s*([A-Za-z0-9_\-\u4e00-\u9fa5]+)\s*$/gi, '已在 $1 中修改'],
      [/^Modified in\s+([A-Za-z0-9_\-\u4e00-\u9fa5]+)\s*$/gi, '已在 $1 中修改'],

      [/^Modified in\s*$/g, '已在'],
      [/(?:Modified in|已在)\s*(\d+)\s+projects?/gi, '已在 $1 个项目中修改'],
      [/Inherit\s*常规/g, '继承常规设置'],
      [/^Inherit$/g, '继承'],
      [/Notification\s*设置/g, '通知设置'],
      [/^Automatic 检查更新$/g, '自动检查更新'],
      [/^否 MCP servers installed$/g, '未安装任何 MCP 服务器'],
      [/Manage (.+) folders, agent settings, and permissions\./gi, '管理项目文件夹、智能体设置和权限。'],
      [/See all \((\d+)\)/gi, '查看全部 ($1)'],
      [/^See all$/gi, '查看全部'],
      [/^Commit$/g, '提交'],
      [/^Agent Edits$/g, '智能体编辑'],
      [/了解更多 about/g, '了解关于'],
      [/Learn more about/gi, '了解关于'],
      [/Explored (\d+) folders?/gi, '已探索 $1 个文件夹'],
      [/已探索 (\d+) folders?/g, '已探索 $1 个文件夹'],
      [/Ran (\d+) commands?/gi, '已运行 $1 条命令'],
      [/已运行 (\d+) commands?/g, '已运行 $1 条命令'],
      [/Explored (\d+) tasks?/gi, '已探索 $1 个任务'],
      [/已探索 (\d+) tasks?/g, '已探索 $1 个任务'],
      [/Explored (\d+) files?/gi, '已探索 $1 个文件'],
      [/已探索 (\d+) files?/g, '已探索 $1 个文件'],
      [/Explored (\d+) searches?/gi, '已探索 $1 次搜索'],
      [/已探索 (\d+) searches?/g, '已探索 $1 次搜索'],
      [/(\d+) agents running/gi, '$1 个智能体正在运行'],
      [/1 agent running/gi, '1 个智能体正在运行'],

      // 动态应用设置标题
      [/Manage (.+) app settings\./gi, '管理 $1 应用设置。'],
      [/管理 (.+) app settings\./g, '管理 $1 应用设置。'],

      // 相对时间与耗时
      [/^\s*(\d+)\s+seconds?\s+ago\s*$/gi, '$1 秒前'],
      [/^\s*(\d+)\s+minutes?\s+ago\s*$/gi, '$1 分钟前'],
      [/^\s*(\d+)\s+hours?\s+ago\s*$/gi, '$1 小时前'],
      [/^\s*(\d+)\s+days?\s+ago\s*$/gi, '$1 天前'],
      [/Worked for (\d+)s/gi, '已工作 $1 秒'],
      [/Worked for (\d+)m/gi, '已工作 $1 分钟'],
      [/Refreshes in (\d+) hours?, (\d+) minutes?/gi, '$1 小时 $2 分钟后刷新'],
      [/Refreshes in (\d+) minutes?/gi, '$1 分钟后刷新'],
      [/Refreshes in (\d+) hours?/gi, '$1 小时后刷新'],

      // ==========================================
      // 动态限额与用量多时序自适应大一统规则
      // ==========================================
      [/^Weekly\s+Limit(?:\s+(?:Remaining|剩余))?$/gi, '每周限额剩余'],
      [/^Five\s+Hour\s+Limit(?:\s+(?:Remaining|剩余))?$/gi, '5 小时限额剩余'],
      [/^5-Hour\s+Limit(?:\s+(?:Remaining|剩余))?$/gi, '5 小时限额剩余'],
      [/^5\s+Hour\s+Limit(?:\s+(?:Remaining|剩余))?$/gi, '5 小时限额剩余'],
      [/^Weekly\s+Limit$/gi, '每周限额'],
      [/^Five\s+Hour\s+Limit$/gi, '5 小时限额'],
      [/^View\s+Usage$/gi, '查看用量'],
      [/^Notice$/gi, '说明'],
      [/^Unavailable$/gi, '暂不可用'],
      [/^(\d+)\s+files?\s+changed\s+([+\-0-9\s>]+)$/gi, '已更改 $1 个文件 $2'],
      [/^(\d+)\s+files?\s+changed$/gi, '已更改 $1 个文件'],
      [/You have used some of your\s+(?:weekly limit|每周限额),?\s*it will fully refresh in\s*([^.]+?)(?:\.|\$)/gi, '您已使用部分每周限额，将在 $1后完全刷新。'],
      [/You have used some of your\s+(?:5-hour limit|5 hour limit|5小时限额|5 小时限额),?\s*it will fully refresh in\s*([^.]+?)(?:\.|\$)/gi, '您已使用部分 5 小时限额，将在 $1后完全刷新。'],
      [/You have used some of your\s+(.+?),?\s*it will fully refresh in\s*([^.]+?)(?:\.|\$)/gi, '您已使用部分 $1，将在 $2后完全刷新。'],
      [/(\d+)% of the customization budget is available\./gi, '自定义预算还剩 $1%。'],
      [/Your Plan: (.+)/gi, '您的套餐：$1'],

      // 修复半拼接残留项
      [/^\+\s*New 对话$/g, '+ 新建对话'],
      [/^Not in 项目$/g, '未在项目中'],
      [/^Provide 反馈$/g, '提供反馈'],
      [/^对话 Width$/g, '对话宽度'],
      [/^应用 version$/g, '应用版本'],
      [/^浏览器 settings have moved$/g, '浏览器设置已迁移'],

      // 对话历史条目右键/三点菜单与二级子菜单高优先级匹配
      [/^Mark\s+Unread$/gi, '标为未读'],
      [/^Mark\s+Read$/gi, '标为已读'],
      [/^Mark\s+as\s+Unread$/gi, '标记为未读'],
      [/^Mark\s+as\s+Read$/gi, '标记为已读'],
      [/^Mark\s+as\s+unread$/gi, '标记为未读'],
      [/^Mark\s+as\s+read$/gi, '标记为已读'],
      [/^Mark\s+all\s+as\s+read$/gi, '全部标记为已读'],
      [/^Mark\s+1\s+conversation\s+as\s+read$/gi, '将 1 个对话标记为已读'],
      [/^Mark\s+all\s+(\d+)\s+conversations\s+as\s+read$/gi, '将全部 $1 个对话标记为已读'],
      [/^Split$/gi, '拆分窗格'],
      [/^Split\s+Right$/gi, '向右拆分'],
      [/^Split\s+Down$/gi, '向下拆分'],
      [/^Split\s+Up$/gi, '向上拆分'],
      [/^Split\s+Left$/gi, '向左拆分'],
      [/^Split\s+Editor$/gi, '拆分编辑器'],
      [/^Split\s+Conversation\s+Horizontally$/gi, '水平拆分对话'],
      [/^Split\s+Conversation\s+Vertically$/gi, '垂直拆分对话'],
      [/^Split\s+Terminal$/gi, '拆分终端'],
      [/^Equalize\s+Split\s+Panes$/gi, '等分拆分窗格'],
      [/^Remove\s+From\s+Split$/gi, '从拆分中移除'],
      [/^Replace\s+With\s+New$/gi, '替换为新建'],
      [/^Restore\s+split\s+view$/gi, '恢复拆分视图'],
      [/^Close\s+split\s+view\s+and\s+go\s+to\s+forked\s+conversation$/gi, '关闭拆分视图并前往分支对话'],
      [/^Move\s+to\.\.\.$/gi, '移动到...'],
      [/^Move\s+to\s+New\s+Window$/gi, '移动到新窗口'],
      [/^Move\s+to\s+Opposite\s+Group$/gi, '移动到对侧分组'],
      [/^Move\s+to\s+Previous\s+Group$/gi, '移动到上一分组'],
      [/^Move\s+to\s+Next\s+Group$/gi, '移动到下一分组'],
      [/^Move\s+Right$/gi, '向右移动'],
      [/^Move\s+Down$/gi, '向下移动'],
      [/^Move\s+Up$/gi, '向上移动'],
      [/^Move\s+Left$/gi, '向左移动'],
      [/^Move\s+to\s+Group$/gi, '移动到分组'],
      [/^New\s+Group$/gi, '新建分组'],
      [/^Remove\s+from\s+Group$/gi, '从分组中移除'],
      [/^No\s+groups\s+yet$/gi, '暂无分组'],
      [/^No\s+groups$/gi, '暂无分组'],
      [/^A\s+group\s+with\s+this\s+name\s+already\s+exists\.?$/gi, '已存在同名分组。'],
      [/^Group\s+name$/gi, '分组名称'],
      [/^Create\s+Group$/gi, '创建分组'],
      [/^Conversation\s+Name$/gi, '对话名称'],
      [/^Conversation\s+ID$/gi, '对话 ID'],
      [/^Workspace\s+Name$/gi, '工作区名称'],
      [/^Worktree\s+Name$/gi, '工作树名称'],
      [/^Project\s+Name$/gi, '项目名称'],
      [/^Fork$/gi, '创建分支'],
      [/^Create\s+fork\s+in\s+current\s+workspace$/gi, '在当前工作区中创建分支'],
      [/^Create\s+fork\s+in\s+shared\s+workspace$/gi, '在共享工作区中创建分支'],
      [/^Create\s+fork\s+in\s+new\s+workspace$/gi, '在新工作区中创建分支'],
      [/^Creating\s+worktree\s+for\s+the\s+forked\s+conversation\.\.\.$/gi, '正在为分支对话创建工作树...'],
      [/^Creating\s+CitC\s+workspace\s+for\s+the\s+forked\s+conversation\.\.\.$/gi, '正在为分支对话创建 CitC 工作区...'],
      [/^Are\s+you\s+sure\s+you\s+want\s+to\s+delete\s+this\s+conversation\?\s*This\s+action\s+cannot\s+be\s+undone\.?$/gi, '您确定要删除此对话吗？此操作无法撤消。'],
      [/^Delete\s+Permanently$/gi, '永久删除'],
      [/^Delete\s+Conversation$/gi, '删除对话'],
      [/^Archive\s+this\s+conversation$/gi, '归档此对话'],
      [/^Unarchive$/gi, '取消归档'],
      [/^Unpin$/gi, '取消置顶'],
      [/^Pin$/gi, '置顶'],
      [/^Stop$/gi, '停止'],
      [/^Rename$/gi, '重命名'],
      [/^Delete$/gi, '删除'],
      [/^Restore$/gi, '恢复'],
      [/^Share$/gi, '分享'],
      [/^View\s+Debug$/gi, '查看调试信息'],
      [/^View\s+Debug\s+Info$/gi, '查看调试信息'],

      // 右侧栏 Tabs、状态与条目标签
      // 新版 2.29.0 动态对话轮次与相对时间正则
      // 深度交互与快捷键提示动态正则
      [/^Shortcut\s+(.+?)\s+for\s+(.+)$/gi, '用于“$2”的快捷键: $1'],
      [/^Remove shortcut\s+(.+?)\s+for\s+(.+)$/gi, '移除用于“$2”的快捷键 $1'],
      [/^Add shortcut for\s+(.+)$/gi, '为“$1”添加快捷键'],
      [/(?:已在|在)\s*(\d+)\s*projects/gi, '已在 $1 个项目中'],
      [/^(\d+)\s*projects$/gi, '$1 个项目'],
      [/(\d[\d,]*)\s*tokens?\s*\(/gi, '$1 Token ('],
      [/(\d[\d,]*)\s*tokens?\)/gi, '$1 Token)'],

      [/^(\d+)\s*turns?$/gi, '$1 轮对话'],
      [/^Turn\s+(\d+)\s+of\s+(\d+)$/gi, '第 $1 轮（共 $2 轮）'],
      [/^(\d+)\s*mo\s+ago$/, '$1 个月前'],
      [/^(\d+)\s*w\s+ago$/, '$1 周前'],
      [/^(\d+)\s*y\s+ago$/, '$1 年前'],
      [/^(\d+)\s*d\s+ago$/, '$1 天前'],
      [/^(\d+)\s*h\s+ago$/, '$1 小时前'],
      [/^(\d+)\s*m\s+ago$/, '$1 分钟前'],
      [/^(\d+)\s*s\s+ago$/, '$1 秒前'],
      [/^(\d+)mo$/, '$1 个月'],
      [/^(\d+)w$/, '$1 周'],
      [/^(\d+)y$/, '$1 年'],
      [/^(\d+)d$/, '$1 天'],
      [/^(\d+)h$/, '$1 小时'],
      [/^(\d+)m$/, '$1 分钟'],
      [/^(\d+)s$/, '$1 秒'],

      [/^Artifacts\s*\(\s*(\d+)\s+Files?\s+for\s+Conversation\s*\)$/gi, '产物文件 (本对话包含 $1 个文件)'],
      [/^Artifacts\s*\(\s*(\d+)\s+Files?\s*\)$/gi, '产物文件 ($1 个文件)'],
      [/^Artifacts\s*\(\s*(\d+)\s*\)$/gi, '产物文件 ($1)'],
      [/^Subagents\s*\(\s*(\d+)\s*\)$/gi, '子智能体 ($1)'],
      [/^Subagents\s*\(/gi, '子智能体 ('],
      [/^Subagent\s*\(/gi, '子智能体 ('],
      [/^Debug\s*\(\s*Enabled\s*\)$/gi, '调试模式 (已启用)'],
      [/^Debug\s*\(\s*Disabled\s*\)$/gi, '调试模式 (已禁用)'],
      [/^Debug\s+Mode\s+Enabled$/gi, '调试模式已启用'],
      [/^Debug\s+Mode\s+Disabled$/gi, '调试模式已禁用'],
      [/^No\s+trajectory$/gi, '无轨迹记录'],
      [/^Generation\s+Steps\s*\(\s*(\d+)\s*\)$/gi, '生成步骤 ($1)'],
      [/^Steps\s*\(\s*(\d+)\s*\)$/gi, '执行步骤 ($1)'],
      [/^Message\s+History\s*\(\s*(\d+)\s*\)$/gi, '消息历史 ($1)'],

      // 右侧栏全类型文件与相对时间复合标签正则匹配 (Media / Screenshot / Image / Recording / Video / Diff 等)
      [/^(Media|Screenshot|Image|Audio|Recording|Video|Diagram|Flowchart|Mockup|Design|Document|Notes|Note|Plan|Summary|Task|Diff|Preview|Report|Output|Data|Test|Log|Trace|Snapshot|Artifacts?|Scratchpad|Steps?)\s*\((.+?)\)$/gi, (match, prefix, timePart) => {
        const prefixMap = {
          Media: '媒体文件',
          Screenshot: '屏幕截图',
          Image: '图片文件',
          Audio: '音频文件',
          Recording: '录制文件',
          Video: '视频文件',
          Diagram: '图表文件',
          Flowchart: '流程图',
          Mockup: '原型设计',
          Design: '设计文件',
          Document: '文档文件',
          Notes: '笔记便签',
          Note: '笔记便签',
          Plan: '计划规划',
          Summary: '总结摘要',
          Task: '任务文件',
          Diff: '差异对比',
          Preview: '预览文件',
          Report: '报告文件',
          Output: '输出产物',
          Data: '数据文件',
          Test: '测试文件',
          Log: '日志文件',
          Trace: '追踪记录',
          Snapshot: '快照文件',
          Artifact: '产物文件',
          Artifacts: '产物文件',
          Scratchpad: '便签草稿',
          Steps: '执行步骤',
          Step: '执行步骤'
        };
        const zhPrefix = prefixMap[prefix] || prefix;
        let zhTime = timePart;
        zhTime = zhTime.replace(/^(?:Today|今天)\s+(\d{1,2}:\d{2})\s*AM$/i, '今天 上午 $1')
                       .replace(/^(?:Today|今天)\s+(\d{1,2}:\d{2})\s*PM$/i, '今天 下午 $1')
                       .replace(/^(?:Yesterday|昨天)\s+(\d{1,2}:\d{2})\s*AM$/i, '昨天 上午 $1')
                       .replace(/^(?:Yesterday|昨天)\s+(\d{1,2}:\d{2})\s*PM$/i, '昨天 下午 $1')
                       .replace(/^(?:Today|今天)\s+at\s+(\d{1,2}:\d{2})\s*AM$/i, '今天 上午 $1')
                       .replace(/^(?:Today|今天)\s+at\s+(\d{1,2}:\d{2})\s*PM$/i, '今天 下午 $1')
                       .replace(/^(?:Yesterday|昨天)\s+at\s+(\d{1,2}:\d{2})\s*AM$/i, '昨天 上午 $1')
                       .replace(/^(?:Yesterday|昨天)\s+at\s+(\d{1,2}:\d{2})\s*PM$/i, '昨天 下午 $1')
                       .replace(/^(?:Today|今天)\s+(\d{1,2}:\d{2})$/i, '今天 $1')
                       .replace(/^(?:Yesterday|昨天)\s+(\d{1,2}:\d{2})$/i, '昨天 $1')
                       .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2})(?:,\s*(\d{4}))?\s+(?:(AM|PM|上午|下午)\s*)?(\d{1,2}:\d{2})\s*(AM|PM)?/gi, (m, mon, day, yr, ap1, time, ap2) => {
                         const monMap = { Jan: '1', Feb: '2', Mar: '3', Apr: '4', May: '5', Jun: '6', Jul: '7', Aug: '8', Sep: '9', Oct: '10', Nov: '11', Dec: '12' };
                         const mo = monMap[mon] || mon;
                         const ap = ap1 || ap2;
                         let p = '';
                         if (ap) {
                           p = (ap.toUpperCase() === 'AM' || ap === '上午') ? '上午 ' : '下午 ';
                         }
                         return yr ? `${yr}年${mo}月${day}日 ${p}${time}`.trim() : `${mo}月${day}日 ${p}${time}`.trim();
                       });
        return `${zhPrefix} (${zhTime})`;
      }],

      // 右侧栏散落的相对时间单独模式
      [/^Media\s*\(/gi, '媒体文件 ('],
      [/^Artifacts?\s*\(/gi, '产物文件 ('],
      [/^Scratchpad\s*\(/gi, '便签草稿 ('],
      [/^Steps\s*\(/gi, '执行步骤 ('],
      [/\((?:Today|今天)\s+(\d{1,2}:\d{2})\s*AM\)/gi, '(今天 上午 $1)'],
      [/\((?:Today|今天)\s+(\d{1,2}:\d{2})\s*PM\)/gi, '(今天 下午 $1)'],
      [/\((?:Yesterday|昨天)\s+(\d{1,2}:\d{2})\s*AM\)/gi, '(昨天 上午 $1)'],
      [/\((?:Yesterday|昨天)\s+(\d{1,2}:\d{2})\s*PM\)/gi, '(昨天 下午 $1)'],
      [/\((?:Today|今天)\s+(\d{1,2}:\d{2})\)/gi, '(今天 $1)'],
      [/\((?:Yesterday|昨天)\s+(\d{1,2}:\d{2})\)/gi, '(昨天 $1)'],
      [/(?:^|\b)(?:today|Today)\s+at\s+(\d{1,2}:\d{2})\s*AM\b/gi, '今天 上午 $1'],
      [/(?:^|\b)(?:today|Today)\s+at\s+(\d{1,2}:\d{2})\s*PM\b/gi, '今天 下午 $1'],
      [/(?:^|\b)(?:yesterday|Yesterday)\s+at\s+(\d{1,2}:\d{2})\s*AM\b/gi, '昨天 上午 $1'],
      [/(?:^|\b)(?:yesterday|Yesterday)\s+at\s+(\d{1,2}:\d{2})\s*PM\b/gi, '昨天 下午 $1'],
      [/(?:^|\b)(?:tomorrow|Tomorrow)\s+at\s+(\d{1,2}:\d{2})\s*AM\b/gi, '明天 上午 $1'],
      [/(?:^|\b)(?:tomorrow|Tomorrow)\s+at\s+(\d{1,2}:\d{2})\s*PM\b/gi, '明天 下午 $1'],
      [/(?:^|\b)(?:today|Today)\s+at\s+(\d{1,2}:\d{2})\b/gi, '今天 $1'],
      [/(?:^|\b)(?:yesterday|Yesterday)\s+at\s+(\d{1,2}:\d{2})\b/gi, '昨天 $1'],
      [/(?:^|\b)(?:tomorrow|Tomorrow)\s+at\s+(\d{1,2}:\d{2})\b/gi, '明天 $1'],
      [/(?:^|\b)(?:Today|今天)\s+(\d{1,2}:\d{2})\s*AM\b/gi, '今天 上午 $1'],
      [/(?:^|\b)(?:Today|今天)\s+(\d{1,2}:\d{2})\s*PM\b/gi, '今天 下午 $1'],
      [/(?:^|\b)(?:Yesterday|昨天)\s+(\d{1,2}:\d{2})\s*AM\b/gi, '昨天 上午 $1'],
      [/(?:^|\b)(?:Yesterday|昨天)\s+(\d{1,2}:\d{2})\s*PM\b/gi, '昨天 下午 $1'],
      // 月份英文格式化 (如 Oct 24, 2026 10:30 AM 或 Oct 24 10:30 AM)
      [/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2})(?:,\s*(\d{4}))?\s+(?:(AM|PM|上午|下午)\s*)?(\d{1,2}:\d{2})\s*(AM|PM)?/gi, (m, mon, day, yr, ap1, time, ap2) => {
        const monMap = { Jan: '1', Feb: '2', Mar: '3', Apr: '4', May: '5', Jun: '6', Jul: '7', Aug: '8', Sep: '9', Oct: '10', Nov: '11', Dec: '12' };
        const mo = monMap[mon] || mon;
        const ap = ap1 || ap2;
        let p = '';
        if (ap) {
          p = (ap.toUpperCase() === 'AM' || ap === '上午') ? '上午 ' : '下午 ';
        }
        return yr ? `${yr}年${mo}月${day}日 ${p}${time}`.trim() : `${mo}月${day}日 ${p}${time}`.trim();
      }],
      [/(?:^|\b)(\d{1,2}:\d{2})\s*AM\b/g, '上午 $1'],
      [/(?:^|\b)(\d{1,2}:\d{2})\s*PM\b/g, '下午 $1'],
      [/(?:^|\b)last\s+([a-zA-Z]+)\s+at\s+(\d{1,2}:\d{2})\s*(AM|PM)?/gi, (m, day, time, ap) => {
        const dayMap = { monday: '周一', tuesday: '周二', wednesday: '周三', thursday: '周四', friday: '周五', saturday: '周六', sunday: '周日' };
        const d = dayMap[day.toLowerCase()] || day;
        const p = ap ? (ap.toUpperCase() === 'AM' ? '上午 ' : '下午 ') : '';
        return `上${d} ${p}${time}`.trim();
      }],

      // 自动化与自定义卡片精准匹配与弹性容错
      [/^Create with Prompt$/gi, '通过提示词创建'],
      [/^\+\s*New$/gi, '+ 新建'],
      [/^Search automations\.\.\.$/gi, '搜索自动化任务...'],
      [/^No automations configured\.?$/gi, '未配置任何自动化任务。'],
      [/^No automations found\.?$/gi, '未找到任何自动化任务。'],
      [/^Automations$/gi, '自动化'],
      [/^Automate recurring workflows with scheduled tasks\.?$/gi, '通过定时任务实现重复性工作流的自动化。'],
      [/^Create an automation to get started\.?$/gi, '创建一个自动化任务以开始使用。'],
      [/^Last run$/gi, '上次运行'],
      [/^Next run$/gi, '下次运行'],
      [/^Runs every$/gi, '执行周期'],
      [/^Search,\s*upload,\s*download,\s*and\s*share\s*files\.?$/gi, '搜索、上传、下载与共享文件。'],
      [/^Prototype,\s*build\s*&\s*run\s*modern\s*apps\s*that\s*users?\s*love.*?$/gi, '利用 Google Cloud 原型设计、构建并运行深受用户喜爱的现代应用程序。'],
      [/^Prototype,\s*build\s*&\s*run\s*modern\s*apps\s*that\s*user.*?$/gi, '利用 Google Cloud 原型设计、构建并运行现代应用程序...'],
      [/^Curated\s*collection\s*of\s*agent\s*skills\s*for\s*science.*?$/gi, '面向科学任务精选的智能体技能合集，加速科研发现。'],
      [/^Curated\s*collection\s*of\s*modern\s*fullstack\s*web\s*dev\s*agent\s*skills\.?$/gi, '精选的现代 Web 全栈开发智能体技能合集。'],
      [/^Automate,\s*inspect,\s*and\s*debug\s*with\s*Chrome\s*DevTools\s*and\s*Puppeteer\.?$/gi, '使用 Chrome DevTools 和 Puppeteer 执行自动化操作、页面审查与深度调试。'],
      [/^Build\s*powerful\s*autonomous\s*AI\s*agents\s*with\s*the\s*Google\s*Antigravity\s*Python\s*SDK\.?$/gi, '使用 Google Antigravity Python SDK 构建强大的自主 AI 智能体。'],
      [/^Redeemed\s+(.+?)!\s*(.+?)\s+(?:is|are)\s+back\s+to\s+100%\.?$/i, '已兑换 $1！$2 已恢复至 100%。'],
      [/^Use\s+(\d+)\s+banked\s+resets?\??$/i, '使用 $1 次配额重置额度？'],
      [/^Your\s+plan:\s*(.+)$/i, '当前套餐：$1'],
      [/^Permission:\s*(.+)$/i, '所需权限：$1'],
    ];

    function escapeRegExp(value) {
      return value.replace(/[|\\{}()[\]^$+*?.]/g, '\\$&');
    }

    function replacePhrase(value, source, target) {
      const escaped = escapeRegExp(source);
      const startsWord = /^[A-Za-z0-9]/.test(source);
      const endsWord = /[A-Za-z0-9]$/.test(source);
      const pattern = new RegExp((startsWord ? '(?<![A-Za-z0-9_])' : '') + escaped + (endsWord ? '(?![A-Za-z0-9_])' : ''), 'g');
      return value.replace(pattern, target);
    }

    function translate(value) {
      if (!value || typeof value !== 'string') return value;
      if (!/[A-Za-z]/.test(value)) return value;

      // 绝对系统路径保护：杜绝将 AppData\Local 或绝对路径中的单词乱替换
      if (/[a-zA-Z]:[\\\/]|\/Users\/|\\Users\\|node_modules|AppData[\\\/]Local/i.test(value)) {
        return value.replace(/^Analyzed\s+/i, '已分析 ')
                    .replace(/^Analyzing\s+/i, '正在分析 ')
                    .replace(/^Canceled\s+/i, '已取消 ')
                    .replace(/^Ran\s+/i, '已运行 ')
                    .replace(/^Edited\s+/i, '已编辑 ')
                    .replace(/^Editing\s+/i, '正在编辑 ');
      }

      // 提取前导与尾随空白字符，保持原生排版与换行格式
      const match = value.match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!match) return value;
      const leading = match[1];
      const core = match[2];
      const trailing = match[3];

      // 0. 用户个性化自定义词典最高优先级覆盖 (User Custom Dictionary Override)
      if (USER_CUSTOM_MAP.has(core)) {
        return leading + USER_CUSTOM_MAP.get(core) + trailing;
      }

      // 1. O(1) 绝对精准哈希匹配（全句/全词完全相等才替换，绝不从长句中抠字，绝不跨区域污染）
      if (EXACT_MAP.has(core)) {
        return leading + EXACT_MAP.get(core) + trailing;
      }

      // 2. 极少数动态数字/状态模式（带严格 ^ 和 $ 边界硬锁）
      for (let i = 0; i < patterns.length; i++) {
        const item = patterns[i];
        if (!item) continue;
        const p = Array.isArray(item) ? item[0] : item.regex;
        const r = Array.isArray(item) ? item[1] : item.replace;
        if (!p || typeof p.test !== 'function') continue;
        if (p.test(core)) {
          p.lastIndex = 0;
          const res = core.replace(p, r).replace(/“([A-Za-z][^”]*)”/g, function(_, inner) { return '“' + (EXACT_MAP.get(inner.trim()) || inner) + '”'; });
          p.lastIndex = 0;
          return leading + res + trailing;
        }
      }

      // 3. 未命中整句规则则严格原样返回，绝对严禁用 includes 子串切割造成夹生饭！
      return value;
    }
        // ========================================================================
    // 【极致性能 V3】四大降维优化引擎 (Zero-Lag Ultra-Fast Engine)
    // 1. 父子包含去重 2. 正文父级瞬时 FILTER_REJECT 硬剪枝 3. 6ms 时间切片防掉帧 4. 节点染色防重搜
    // 彻底根除超长历史对话加载时的 2~3 秒主线程阻塞卡顿，秒开性能与官方英文版完全持平！
    // ========================================================================

    const PROTECTED_CONTENT_SELECTOR = '[data-testid="agent-message-bubble"], [data-testid="agent-response"], [data-testid="user-message"], [data-testid="user-message-bubble"], [data-testid="user-message-content"], .agy-user-bubble, .agy-user-bubble-frame, [data-testid="user-input-step"], [aria-label="User message"], [aria-label="用户消息"], [data-testid="user-message-document-chip"], [data-testid="user-message-audio-display"], [data-testid="thinking-collapsible-content"], .cursor-edit, .md-code-surface, [data-testid="queued-messages-card"], [data-testid="pending-user-messages"], [data-testid="live-agent-turn"], [data-testid="live-user-turn"], [data-testid="step-plan-item"], [data-testid="artifact-view"], [data-testid="artifact-pdf-view"], [data-testid="markdown-code-block-preview"], [data-testid="markdown-frontmatter"], [data-testid="automation-instructions-markdown"], .markdown-body, .markdown-content, .prose, article, [data-testid*="preview"], [data-testid*="file-viewer"], .artifact-viewer, .artifact-view, .artifact-drawer';
    const ALLOWED_MSG_UI_SELECTOR = '[role="tooltip"], [role="menu"], [role="menuitem"], [data-radix-popper-content-wrapper], [data-radix-menu-content], [data-testid="theme-code-preview-toggle"], [data-testid="bubble-floating-actions"], [data-testid="bubble-inline-actions"], [data-testid="user-message-actions"], [data-testid="markdown-table-menu"], [data-testid="markdown-table-copy-markdown"], [data-testid="markdown-table-width-toggle"], [data-testid="markdown-table-expand"], [data-testid="step-plan-chip"], [data-testid="step-plan-header"], [data-testid*="steps-summary"], [data-testid*="tool-summary"], [data-testid="selection-popup-quote-button"], [data-testid="selection-quote-button"], [data-testid="artifact-card-header"], [data-testid="worked-for-collapsible"], [data-testid="thinking-collapsible-trigger"], [data-testid="subagent-steps-toggle"], [data-testid="subagent-node-children-toggle"], [data-testid="subagents-see-more-toggle"], [data-testid="breadcrumb-collapsible-label"], [data-testid="file-diff-accordion-toggle"], [data-testid="background-task-command-expand-toggle"], [data-testid="load-older-messages-button"], .files-changed-header, .review-button';

    function isProtectedDialogueElement(el) {
      if (!el || !el.closest) return false;
      if (el.closest('pre, code, [data-testid="user-message-content"], [data-testid="thinking-collapsible-content"], .cursor-edit')) {
        return true;
      }
      if (el.closest(PROTECTED_CONTENT_SELECTOR)) {
        if (el.closest(ALLOWED_MSG_UI_SELECTOR)) {
          return false;
        }
        return true;
      }
      return false;
    }

    function shouldSkip(node) {
      if (!node) return true;

      const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
      if (!element) return false;
      if (element.closest && element.closest('#ag-orbit-studio-host, [data-ag-studio="1"], #ag-orbit-bg-layer')) {
        return true;
      }

      // 1. 0 毫秒极速标签跳过 (svg/script/style 等非文本容器)
      const tagName = element.tagName ? element.tagName.toLowerCase() : '';
      if (tagName === 'svg' || tagName === 'path' || tagName === 'script' || tagName === 'style' || tagName === 'canvas') {
        return true;
      }

      // 2. 纯代码块或真实终端流内部跳过文本子节点，但保留其直系交互按钮 (如 Copy / Run 按钮与 Tooltip)
      const isInteractiveBtnOrFloat = !!(element.closest && element.closest('button, [role="button"], [role="tooltip"], [role="menu"], [role="menuitem"], [role="dialog"], [data-radix-popper-content-wrapper], [data-radix-menu-content], .files-changed-header, .review-button'));

      if (tagName === 'code' || tagName === 'pre' || (element.closest && element.closest('code, pre'))) {
        if (node.nodeType === Node.TEXT_NODE) return true;
        if (!isInteractiveBtnOrFloat) return true;
      }

      if (element.matches && element.matches('.monaco-editor, .terminal, .xterm, [data-lexical-editor]')) {
        // 如果包含浮动菜单/按钮则允许内部按钮遍历，不盲目整棵剪枝
        return false;
      }

      if (element.closest && element.closest('.monaco-editor, .terminal, .xterm, [data-lexical-editor]')) {
        if (!isInteractiveBtnOrFloat && node.nodeType === Node.TEXT_NODE) {
          return true;
        }
      }

      // 3. 保护输入框可编辑文本内容，但**绝对允许对 <input> / <textarea> 元素本身翻译 placeholder / aria-label / title**
      if (tagName === 'input' || tagName === 'textarea') {
        return node.nodeType === Node.TEXT_NODE;
      }
      if (element.closest && element.closest('[contenteditable="true"], [contenteditable=""]')) {
        if (node.nodeType === Node.TEXT_NODE) return true;
        if (!element.hasAttribute('placeholder') && !element.hasAttribute('aria-label') && !element.hasAttribute('data-placeholder')) {
          return false; // 放行容器查找里面的占位符 p[data-placeholder]
        }
      }

      // 4. 【核心用户数据与对话正文零污染铁幕】：统一收口，绝不允许任何正文、思考内容、气泡或引用芯片被误译！
      if (node.nodeType === Node.TEXT_NODE) {
        // 4.1 统一判断对话气泡/正文/思考内容保护区
        if (isProtectedDialogueElement(element)) {
          return true;
        }

        // 4.2 侧边栏对话行 / 历史列表行精准白名单（仅放行真实按钮或严格小写紧凑相对时间/状态词，标题绝对保护）
        if (element.closest && element.closest('[data-testid*="conversation-row"], [data-testid*="history-item"], [data-testid*="session-item"]')) {
          if (isInteractiveBtnOrFloat && !element.closest('pre, code')) {
            return false;
          }
          const nv = (node.nodeValue || '').trim();
          if (/^(?:\d+(?:s|m|h|d|w|mo|y)|just now)(?:\s+ago)?$/.test(nv) || /^Worked for\s+\d+/i.test(nv) || nv === 'Prompt Draft' || nv === 'Running' || nv === 'Unsent draft') {
            return false;
          }
          return true;
        }

        // 4.3 非正文区域的交互按钮/浮层菜单放行
        if (isInteractiveBtnOrFloat) {
          if (element.closest && element.closest('pre, code')) return true;
          return false;
        }

        // 4.4 对话流外层步骤容器兜底保护
        if (element.closest && element.closest('[data-testid*="chat-message"], [data-testid*="turn"], [data-testid*="step"], [role="log"]')) {
          if (element.closest('[class*="min-h-8"], [class*="select-none"], [data-testid*="collapsible"], [data-testid*="compact"], [data-testid*="step"] > div:first-child')) {
            return false;
          }
          return true;
        }
      }

      // 5. 保护登录认证容器避免影响认证流程，但放行其中按钮提示
      if (element.closest && element.closest('[data-testid="login-container"], .login-screen')) {
        if (node.nodeType === Node.TEXT_NODE && !isInteractiveBtnOrFloat) return true;
      }

      return false;
    }

    function translateElement(element) {
      try {
        if (!element || !element.hasAttributes || !element.hasAttributes()) return;
        if (isProtectedDialogueElement(element) && !(element.matches && element.matches('button, [role="button"]') && !element.closest('pre, code, [data-testid="user-message-content"]'))) return;
        const attrs = ['aria-label', 'title', 'placeholder', 'alt', 'data-tooltip', 'data-placeholder'];
        for (let i = 0; i < attrs.length; i++) {
          const attr = attrs[i];
          if (!element.hasAttribute(attr)) continue;
          const value = element.getAttribute(attr);
          if (!value || !/[A-Za-z]/.test(value)) continue;
          if (element.__zh_last_attr_val_v4 && element.__zh_last_attr_val_v4[attr] === value) continue;
          const translated = translate(value); if (!element.__zh_last_attr_val_v4) element.__zh_last_attr_val_v4 = {}; element.__zh_last_attr_val_v4[attr] = translated;
          if (translated !== value) {
            if (!element.__zh_orig_attr_v4) element.__zh_orig_attr_v4 = {};
            if (!Object.prototype.hasOwnProperty.call(element.__zh_orig_attr_v4, attr)) element.__zh_orig_attr_v4[attr] = value;
            element.setAttribute(attr, translated);
            if (!element.__zh_last_attr_val_v4) element.__zh_last_attr_val_v4 = {};
            element.__zh_last_attr_val_v4[attr] = translated;
          }
        }
      } catch (e) {}
    }

    // ========================================================================
    // 【方案 B】100% 纯本地离线审批风险语义翻译器 (零联网 · 零外泄 · 零封号风险)
    // ========================================================================
    function translateOfflineApprovalReason(rawText) {
      if (!rawText || typeof rawText !== 'string') return '';
      const trimmed = rawText.trim();
      if (!trimmed || trimmed.indexOf('【离线参考】') === 0) return '';

      // 1. 冻结代码片段、命令参数、分支名、路径与网址为占位符
      const tokens = [];
      function saveToken(str) {
        const idx = tokens.length;
        tokens.push(str);
        return '\uE000' + idx + '\uE001';
      }

      let work = trimmed
        .replace(/`[^`]+`/g, saveToken)
        .replace(/'[^'\r\n]+'/g, saveToken)
        .replace(/"[^"\r\n]+"/g, saveToken)
        .replace(/https?:\/\/[^\s,;'"）)]+/gi, saveToken)
        .replace(/[A-Za-z]:[\\\/][^\s,;'"）)]+/g, saveToken)
        .replace(/~[\\\/][^\s,;'"）)]+/g, saveToken);

      // 2. 高频风险短语与句式（长短语与带占位符的介词优先，语序更自然）
      const rules = [
        [/\blanding\s+work\s+on\s+a\s+shared\s+branch\b/gi, '将代码合入共享分支'],
        [/\bthat\s+may\s+trigger\s+downstream\s+effects\b/gi, '这可能会触发下游联动影响'],
        [/\bmay\s+trigger\s+downstream\s+effects\b/gi, '可能会触发下游联动影响'],
        [/\bpublishing\s+changes\s+and\s+(?:a\s+)?release\s+tags?\s+to\b/gi, '并将变更及发布标签推送至'],
        [/\bpublishing\s+changes\s+to\b/gi, '并将变更发布至'],
        [/\bpublishing\s+a\s+tag\b/gi, '发布标签'],
        [/\bshared\s+branch\b/gi, '共享分支'],
        [/\bdownstream\s+effects?\b/gi, '下游影响'],
        [/\bmay\s+trigger\b/gi, '可能触发'],
        [/\boutside\s+(?:of\s+)?the\s+sandbox\b/gi, '在沙盒隔离环境之外'],
        [/\boutside\s+(?:of\s+)?the\s+workspace\b/gi, '在当前工作区之外'],
        [/\bwith\s+administrator\s+(?:or\s+elevated\s+)?privileges?\b/gi, '以管理员权限'],
        [/\bwith\s+elevated\s+privileges?\b/gi, '以提升的系统权限'],
        [/\bwith\s+full\s+network\s+and\s+disk\s+access\b/gi, '且具备完整网络与磁盘访问权限'],
        [/\bpermanently\s+deletes?\b/gi, '将永久删除'],
        [/\brecursively\s+deletes?\b/gi, '将递归删除'],
        [/\brecursively\s+removes?\b/gi, '将递归移除'],
        [/\band\s+pushes\s+tags?\b/gi, '并推送标签'],
        [/\band\s+pushes\s+changes\b/gi, '并推送变更'],
        [/\band\s+pushes\s+commits?\b/gi, '并推送提交'],
        [/\band\s+executes\b/gi, '并执行'],
        [/\band\s+modifies\b/gi, '并修改'],
        [/\band\s+deletes\b/gi, '并删除'],
        [/\bin\s+the\s+background\b/gi, '在后台'],
        [/\bto\s+a\s+remote\s+GitHub\s+repository\b/gi, '到远程 GitHub 仓库'],
        [/\bto\s+the\s+remote\s+GitHub\s+repository\b/gi, '到该远程 GitHub 仓库'],
        [/\ba\s+remote\s+GitHub\s+repository\b/gi, '远程 GitHub 仓库'],
        [/\bremote\s+GitHub\s+repository\b/gi, '远程 GitHub 仓库'],
        [/\bremote\s+repository\b/gi, '远程仓库'],
        [/\blocal\s+repository\b/gi, '本地仓库'],
        [/\bgit\s+repository\b/gi, 'Git 仓库'],
        [/\brelease\s+tags?\b/gi, '发布标签'],
        [/\bconfiguration\s+changes\b/gi, '配置变更'],
        [/\benvironment\s+variables?\b/gi, '环境变量'],
        [/\bregistry\s+keys?\b/gi, '注册表项'],
        [/\bconfiguration\s+files?\b/gi, '配置文件'],
        [/\btemporary\s+files?\b/gi, '临时文件'],
        [/\bsensitive\s+files?\b/gi, '敏感文件'],
        [/\bsystem\s+files?\b/gi, '系统文件'],
        [/\bworking\s+directory\b/gi, '工作目录'],
        [/\bremote\s+server\b/gi, '远程服务器'],
        [/\bexternal\s+URLs?\b/gi, '外部网址'],
        [/\bnetwork\s+access\b/gi, '网络访问权限'],
        [/\bdisk\s+access\b/gi, '磁盘访问权限'],
        [/\buser\s+credentials?\b/gi, '用户凭据'],
        [/\bcredentials?\b/gi, '账号凭据'],
        [/\bconfiguration\b/gi, '配置'],

        [/\b(?:The|This)\s+script\b/gi, '此脚本'],
        [/\b(?:The|This)\s+command\b/gi, '此命令'],
        [/\b(?:The|This)\s+agent\b/gi, '智能体'],
        [/\b(?:The|This)\s+action\b/gi, '此操作'],
        [/\b(?:The|This)\s+operation\b/gi, '此操作'],
        [/\b(?:The|This)\s+tool\b/gi, '此工具'],
        [/\bThis\s+will\b/gi, '这将'],

        [/\bpushes\s+tags?\b/gi, '并推送标签'],
        [/\bpushes\s+changes\b/gi, '推送变更'],
        [/\bpushes\s+commits?\b/gi, '推送提交'],
        [/\bpushes\b/gi, '推送'],
        [/\bpublishing\b/gi, '发布'],
        [/\bpublishes\b/gi, '发布'],
        [/\bexecutes\b/gi, '将执行'],
        [/\bexecute\b/gi, '执行'],
        [/\bruns\b/gi, '将运行'],
        [/\brun\b/gi, '运行'],
        [/\binvokes\b/gi, '将调用'],
        [/\blaunches\b/gi, '将启动'],
        [/\bstarts\b/gi, '将启动'],
        [/\bdeletes\b/gi, '将删除'],
        [/\bdelete\b/gi, '删除'],
        [/\bremoves\b/gi, '将移除'],
        [/\bremove\b/gi, '移除'],
        [/\bwipes\b/gi, '将清空'],
        [/\bclears\b/gi, '将清除'],
        [/\bmodifies\b/gi, '将修改'],
        [/\bmodify\b/gi, '修改'],
        [/\bupdates\b/gi, '将更新'],
        [/\bupdate\b/gi, '更新'],
        [/\boverwrites\b/gi, '将覆盖'],
        [/\boverwrite\b/gi, '覆盖'],
        [/\breplaces\b/gi, '将替换'],
        [/\bwrites\b/gi, '将写入'],
        [/\bwrite\b/gi, '写入'],
        [/\bcreates\b/gi, '将创建'],
        [/\bcreate\b/gi, '创建'],
        [/\bappends\b/gi, '将追加'],
        [/\breads\b/gi, '将读取'],
        [/\baccesses\b/gi, '将访问'],
        [/\binspects\b/gi, '将检查'],
        [/\blists\b/gi, '将列出'],
        [/\bsearches\b/gi, '将搜索'],
        [/\bchecks\b/gi, '将校验'],
        [/\bqueries\b/gi, '将查询'],
        [/\bfetches\b/gi, '将拉取'],
        [/\bdownloads\b/gi, '将下载'],
        [/\buploads\b/gi, '将上传'],
        [/\binstalls\b/gi, '将安装'],
        [/\buninstalls\b/gi, '将卸载'],
        [/\bbuilds\b/gi, '将构建'],
        [/\bcompiles\b/gi, '将编译'],
        [/\bdeploys\b/gi, '将部署'],
        [/\brestarts\b/gi, '将重启'],
        [/\bkills\b/gi, '将终止'],
        [/\bterminates\b/gi, '将终止'],
        [/\bstops\b/gi, '将停止'],
        [/\bgrants\b/gi, '将授予'],
        [/\bescalates\b/gi, '将提升权限'],
        [/\brequests\b/gi, '请求'],
        [/\bbypasses\b/gi, '将绕过'],
        [/\bdisables\b/gi, '将禁用'],
        [/\benables\b/gi, '将启用'],
        [/\bpotentially\s+affecting\b/gi, '可能会影响'],
        [/\ballowing\b/gi, '允许'],
        [/\bmaking\s+changes\s+to\b/gi, '更改'],

        [/\bchanges\b/gi, '变更'],
        [/\bcommits?\b/gi, '提交'],
        [/\bfiles?\b/gi, '文件'],
        [/\bdirector(?:y|ies)\b/gi, '目录'],
        [/\bfolders?\b/gi, '文件夹'],
        [/\bpaths?\b/gi, '路径'],
        [/\bbranches?\b/gi, '分支'],
        [/\btags?\b/gi, '标签'],
        [/\bdesktop\b/gi, '桌面'],
        [/\bprocesses\b/gi, '进程'],
        [/\bprocess\b/gi, '进程'],
        [/\bpackages?\b/gi, '依赖包'],
        [/\bdependencies\b/gi, '依赖项'],
        [/\bpermissions?\b/gi, '权限'],
        [/\bsettings?\b/gi, '设置'],
        [/\bsystem\b/gi, '系统'],
        [/\bnetwork\b/gi, '网络'],
        [/\blocal\b/gi, '本地'],
        [/\bremote\b/gi, '远程'],
        [/\bpotentially\b/gi, '可能'],
        [/\bdirectly\b/gi, '直接'],
        [/\band\b/gi, '并'],
        [/\bfrom\b/gi, '从'],
        [/\binto\b/gi, '至'],
        [/\bto\b/gi, '到'],
        [/\bin\s+(\uE000\d+\uE001)/gi, '（位于 $1）'],
        [/\bon\b/gi, '在'],
        [/\bin\b/gi, '中'],
        [/\bfor\b/gi, '用于'],
        [/\bwith\b/gi, '附带'],
        [/\bwhich\s+may\b/gi, '这可能'],
        [/\bthat\s+could\b/gi, '可能会']
      ];

      for (let i = 0; i < rules.length; i++) {
        work = work.replace(rules[i][0], rules[i][1]);
      }

      if (!/[\u4e00-\u9fff]/.test(work)) return '';

      // 3. 还原占位符并整理中英标点间距
      work = work
        .replace(/\uE000(\d+)\uE001/g, function(_, idxStr) {
          const idx = parseInt(idxStr, 10);
          return idx >= 0 && idx < tokens.length ? ' ' + tokens[idx] + ' ' : '';
        })
        .replace(/（位于\s+/g, '（位于 ')
        .replace(/\s+）/g, '）')
        .replace(/\s+,\s*/g, '，')
        .replace(/\s*\.$/g, '。')
        .replace(/\s{2,}/g, ' ')
        .replace(/([\u4e00-\u9fff])\s+(?:a|an)\s+([\u4e00-\u9fff])/gi, '$1$2')
        .replace(/([\u4e00-\u9fff])\s+([，。；：！？])/g, '$1$2')
        .trim();

      return work;
    }

    if (typeof window !== 'undefined') {
      window.__antigravityTranslateOfflineRisk = translateOfflineApprovalReason;
    }

    function isInsideApprovalCard(el) {
      if (!el) return false;
      if (el.closest && el.closest('[data-testid="inline-permission-card"], [data-testid="computer-confirmation-card"]')) {
        return true;
      }
      let cur = el.parentElement;
      for (let depth = 0; depth < 4 && cur; depth++) {
        if (cur.querySelector && cur.querySelector('[data-testid="permission-title"], [data-testid="permission-target-editor"], [data-testid="permission-trigger-command"]')) {
          return true;
        }
        cur = cur.parentElement;
      }
      return false;
    }

    function checkCompositeElement(el) {
      try {
        if (!el) return;
        if (isProtectedDialogueElement(el)) {
          return;
        }

        // 作用域 A：上下文窗口弹窗（仅限 [data-testid="context-usage-panel"] 内，绝不误伤其他页面的 Free）
        if (el.closest && el.closest('[data-testid="context-usage-panel"]')) {
          if (el.tagName === 'SPAN' && el.childNodes && el.childNodes.length > 0) {
            for (let i = 0; i < el.childNodes.length; i++) {
              const cn = el.childNodes[i];
              if (cn && cn.nodeType === Node.TEXT_NODE && cn.nodeValue) {
                const tv = cn.nodeValue;
                if (/^\s*%\s*used\s*$/i.test(tv)) {
                  if (typeof cn.__zh_orig_v4 !== 'string') cn.__zh_orig_v4 = tv;
                  cn.nodeValue = '% 已用';
                  cn.__zh_done_v4 = true;
                  cn.__zh_last_val_v4 = cn.nodeValue;
                } else if (/^\s*of\s*$/i.test(tv)) {
                  if (typeof cn.__zh_orig_v4 !== 'string') cn.__zh_orig_v4 = tv;
                  cn.nodeValue = ' / ';
                  cn.__zh_done_v4 = true;
                  cn.__zh_last_val_v4 = cn.nodeValue;
                } else if (/^\s*tokens?\s*$/i.test(tv)) {
                  if (typeof cn.__zh_orig_v4 !== 'string') cn.__zh_orig_v4 = tv;
                  cn.nodeValue = ' Token';
                  cn.__zh_done_v4 = true;
                  cn.__zh_last_val_v4 = cn.nodeValue;
                }
              }
            }
          } else if (el.tagName === 'DT' && (el.textContent || '').trim() === 'Free') {
            if (el.firstChild && el.firstChild.nodeType === Node.TEXT_NODE && typeof el.firstChild.__zh_orig_v4 !== 'string') {
              el.firstChild.__zh_orig_v4 = el.firstChild.nodeValue;
            }
            el.textContent = '剩余可用';
            if (el.firstChild && el.firstChild.nodeType === Node.TEXT_NODE) {
              el.firstChild.__zh_done_v4 = true;
              el.firstChild.__zh_last_val_v4 = '剩余可用';
            }
            el.__zh_patched = true;
          }
        }

        // 作用域 B：审批卡片内的 Trigger Command 标签与动态英文风险说明（方案 B 离线参考）
        if (el.getAttribute && el.getAttribute('data-testid') === 'permission-trigger-command') {
          if (el.childNodes && el.childNodes.length > 0 && el.childNodes[0].nodeType === Node.TEXT_NODE) {
            if (/^Command:\s*$/i.test(el.childNodes[0].nodeValue || '')) {
              if (typeof el.childNodes[0].__zh_orig_v4 !== 'string') el.childNodes[0].__zh_orig_v4 = el.childNodes[0].nodeValue;
              el.childNodes[0].nodeValue = '命令：';
              el.childNodes[0].__zh_done_v4 = true;
            }
          }
        } else if (el.tagName === 'P' && el.children && el.children.length === 0 && isInsideApprovalCard(el)) {
          // 兼容恢复：若页内已有旧版覆盖式【离线参考】且 title 存有原文，先还原为英文原文
          const prevText = (el.textContent || '').trim();
          const savedOrig = el.getAttribute ? el.getAttribute('title') : null;
          if (prevText.indexOf('【离线参考】') === 0 && savedOrig && /[A-Za-z]{2,}/.test(savedOrig)) {
            el.textContent = savedOrig;
            if (el.removeAttribute) el.removeAttribute('title');
          }

          const rawReason = (el.textContent || '').trim();
          if (rawReason && rawReason.indexOf('【离线参考】') !== 0 && /[A-Za-z]{2,}\s+[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(rawReason)) {
            // 完整保留原文，锁定首个文本节点防止后续零散翻译污染原文
            if (el.firstChild && el.firstChild.nodeType === Node.TEXT_NODE) {
              el.firstChild.__zh_done_v4 = true;
              el.firstChild.__zh_last_val_v4 = el.firstChild.nodeValue;
            }
            if (typeof window !== 'undefined' && window.__agZhOfflineRiskEnabled === false) {
              const existSib = el.nextElementSibling;
              if (existSib && existSib.getAttribute && existSib.getAttribute('data-zh-offline-risk') === '1' && existSib.parentNode) {
                existSib.parentNode.removeChild(existSib);
              }
              delete el.__zh_offline_src;
            } else if (el.__zh_offline_src !== rawReason) {
              const zhReason = translateOfflineApprovalReason(rawReason);
              if (zhReason && el.parentNode && typeof document !== 'undefined' && document.createElement) {
                const nextSib = el.nextElementSibling;
                let noteEl = (nextSib && nextSib.getAttribute && nextSib.getAttribute('data-zh-offline-risk') === '1') ? nextSib : null;
                if (!noteEl) {
                  noteEl = document.createElement('div');
                  noteEl.setAttribute('data-zh-offline-risk', '1');
                  noteEl.__zh_skip = true;
                  noteEl.__zh_scanned_v4 = true;
                  noteEl.setAttribute('style', 'font-size: 12px; line-height: 1.5; margin: 2px 4px 4px 4px; padding: 4px 8px; border-left: 2px solid rgba(96, 165, 250, 0.7); background: rgba(59, 130, 246, 0.08); border-radius: 4px; color: inherit; opacity: 0.9;');
                  el.parentNode.insertBefore(noteEl, el.nextSibling);
                }
                noteEl.textContent = '【离线参考】' + zhReason;
                el.__zh_offline_src = rawReason;
                el.__zh_patched = true;
              }
            }
          }
        }

        // 1. 单纯只有 1 个或没有子元素的叶子文本节点合并修正
        if (el.children.length === 0) {
          const tc = el.textContent;
          if (tc && tc.indexOf('file change') !== -1) {
            const fixed = tc.replace(/(?:Commit|提交)\s+(\d+)\s+file\s+changes?\s+to/i, '提交 $1 项文件更改至');
            if (el.textContent !== fixed) {
              el.textContent = fixed;
              el.__zh_patched = true;
            }
          }
          return;
        }

        // 2. 处理 <p> / <span> 等轻量级内联文本拼接容器（例如 React 把 "No hosts in ", "~/.ssh/config", " yet. Type one above." 拆成多个 TextNode）
        if ((el.tagName === 'P' || el.tagName === 'SPAN' || el.tagName === 'DIV') && el.children.length <= 4 && el.childNodes.length <= 6) {
          const full = (el.textContent || '').trim();
          if (full && full.length < 180 && /[A-Za-z]/.test(full)) {
            if (/^No\s+hosts\s+in\s+.+?\s+yet\.\s*Type\s+one\s+above\.?$/i.test(full)) {
              for (let i = 0; i < el.childNodes.length; i++) {
                const cn = el.childNodes[i];
                if (cn.nodeType === Node.TEXT_NODE) {
                  if (/^No\s+hosts\s+in\s*$/i.test(cn.nodeValue)) cn.nodeValue = '在 ';
                  else if (/^\s*yet\.\s*Type\s+one\s+above\.?$/i.test(cn.nodeValue)) cn.nodeValue = ' 中暂无主机记录，请在上方直接输入。';
                }
              }
            } else if (/^Enter\s+\[user@\]host\[:port\],\s*or\s+pick\s+a\s+host\s+from\s+your\s+SSH\s+config\.\s*Then\s+create\s+the\s+project\s+in\s+its\s+window\.?$/i.test(full)) {
              for (let i = 0; i < el.childNodes.length; i++) {
                const cn = el.childNodes[i];
                if (cn.nodeType === Node.TEXT_NODE) {
                  cn.nodeValue = translate(cn.nodeValue);
                }
              }
            }
          }
        }
      } catch (e) {}
    }

    function translateNode(root) {
      try {
        if (!root || shouldSkip(root)) return;

        // 文本节点快速翻译与记忆
        if (root.nodeType === Node.TEXT_NODE) {
          const val = root.nodeValue;
          if (val && /[A-Za-z]/.test(val)) {
            if (root.__zh_done_v4 && root.__zh_last_val_v4 === val) {
              return;
            }
            const translated = translate(val); root.__zh_last_val_v4 = translated; root.__zh_done_v4 = true;
            if (translated !== val) {
              if (typeof root.__zh_orig_v4 !== 'string') root.__zh_orig_v4 = val;
              root.nodeValue = translated;
              root.__zh_last_val_v4 = translated;
              if (!/[A-Za-z]/.test(translated)) {
                root.__zh_done_v4 = true;
              }
            }
          }
          return;
        }

        if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;

        // 元素节点染色防重搜
        if (root.nodeType === Node.ELEMENT_NODE) {
          if (root.__zh_scanned_v4 === true) return;
          root.__zh_scanned_v4 = true;
          translateElement(root);
          checkCompositeElement(root);
        }

        // TreeWalker 硬剪枝遍历
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
          acceptNode: function(node) {
            if (shouldSkip(node)) {
              return NodeFilter.FILTER_REJECT; // 核心：瞬间丢弃整棵消息正文/代码区子树！绝不深入！
            }
            return NodeFilter.FILTER_ACCEPT;
          }
        });

        let node = walker.nextNode();
        while (node) {
          if (node.nodeType === Node.TEXT_NODE) {
            const val = node.nodeValue;
            if (val && /[A-Za-z]/.test(val)) {
              if (!(node.__zh_done_v4 && node.__zh_last_val_v4 === val)) {
                let translated = translate(val); node.__zh_last_val_v4 = translated; node.__zh_done_v4 = true;
                if (translated !== val) {
                  if (typeof node.__zh_orig_v4 !== 'string') node.__zh_orig_v4 = val;
                  node.nodeValue = translated;
                  node.__zh_last_val_v4 = translated;
                  if (!/[A-Za-z]/.test(translated)) {
                    node.__zh_done_v4 = true;
                  }
                }
              }
            }
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            if (!node.__zh_scanned_v4) {
              node.__zh_scanned_v4 = true;
              translateElement(node);
              checkCompositeElement(node);
            }
          }
          node = walker.nextNode();
        }
      } catch (e) {}
    }

    const zhThoughtCache = new Map();

    async function fetchGoogleTranslate(text) {
      if (!text || !text.trim()) return text;
      const trimmed = text.trim();
      if (zhThoughtCache.has(trimmed)) return zhThoughtCache.get(trimmed);

      if (trimmed.length > 2500) {
        const paragraphs = trimmed.split(/\n\s*\n/);
        const translatedParas = await Promise.all(paragraphs.map(p => fetchGoogleTranslate(p)));
        const combined = translatedParas.join('\n\n');
        zhThoughtCache.set(trimmed, combined);
        return combined;
      }

      const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-CN&dt=t&q=' + encodeURIComponent(trimmed);
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        if (Array.isArray(data) && Array.isArray(data[0])) {
          const translated = data[0].map(item => item && item[0] ? item[0] : '').join('');
          zhThoughtCache.set(trimmed, translated);
          return translated;
        }
      } catch (e) {
        console.warn('[Antigravity-Hans] Thought translate error:', e.message);
      }
      return null;
    }

    function isTranslationEnabled() {
      try {
        if (typeof window !== 'undefined' && window.zhTranslationBridge && typeof window.zhTranslationBridge.isEnabled === 'function') {
          return window.zhTranslationBridge.isEnabled();
        }
        if (typeof localStorage !== 'undefined') {
          const val = localStorage.getItem('antigravity_zh_translation_enabled');
          if (val === 'true') return true;
          if (val === 'false') return false;
        }
      } catch (e) {}
      return false;
    }

    function initSelectionTranslationBubble() {
      /* Selection translation completely removed to preserve pure official Quote layout */
    }

    // ========================================================================
    // 【核心调度器】6ms 时间切片非阻塞异步批处理器 (Time-Sliced Non-Blocking Batcher)
    // 彻底杜绝长任务 (Long Task)，永远保持 60fps/120fps 满帧率丝滑响应！
    // ========================================================================
    let pendingNodes = [];
    let rafScheduled = false;

    function processBatchNodes() {
      rafScheduled = false;
      if (pendingNodes.length === 0) return;

      const startTime = (typeof performance !== 'undefined') ? performance.now() : Date.now();
      const TIME_BUDGET_MS = 6; // 核心：每次微任务预算上限仅 6ms，为浏览器渲染留足 10ms，绝对 0 掉帧！

      // 1. 父子包含去重（从当前批次中剔除已被包含的后代节点）
      const rawBatch = pendingNodes.splice(0, pendingNodes.length);
      const uniqueRoots = [];
      for (let i = 0; i < rawBatch.length; i++) {
        const target = rawBatch[i];
        if (!target || !target.isConnected) continue;
        if (target.__zh_scanned_v4 === true) continue;
        
        let isContained = false;
        for (let j = 0; j < uniqueRoots.length; j++) {
          if (uniqueRoots[j].contains && uniqueRoots[j].contains(target)) {
            isContained = true;
            break;
          }
        }
        if (!isContained) {
          uniqueRoots.push(target);
        }
      }

      // 2. 带时间预算的平滑遍历
      let processedIndex = 0;
      for (let i = 0; i < uniqueRoots.length; i++) {
        const target = uniqueRoots[i];
        if (target && target.isConnected && !target.__zh_scanned_v4) {
          translateNode(target);
        }
        processedIndex = i + 1;

        // 时间预算超限判定：出让主线程给浏览器绘制下一帧！
        const now = (typeof performance !== 'undefined') ? performance.now() : Date.now();
        if (now - startTime > TIME_BUDGET_MS && processedIndex < uniqueRoots.length) {
          break;
        }
      }

      // 3. 将未完成的节点重新推入队列，调度下一帧继续无感处理
      if (processedIndex < uniqueRoots.length) {
        for (let i = processedIndex; i < uniqueRoots.length; i++) {
          pendingNodes.push(uniqueRoots[i]);
        }
        rafScheduled = true;
        if (typeof requestAnimationFrame !== 'undefined') {
          requestAnimationFrame(processBatchNodes);
        } else {
          setTimeout(processBatchNodes, 10);
        }
      }
    }

    function run() {
      try {
        if (document.documentElement) {
          document.documentElement.lang = 'zh-CN';
        }
        if (!document.getElementById('antigravity-zh-style')) {
          try {
            const style = document.createElement('style');
            style.id = 'antigravity-zh-style';
            style.textContent = `
              /* 仅针对按钮、Monaco下拉框等特定控件防折行，严格排除可编辑输入框 */
              button[role="combobox"], button[role="button"], button, .monaco-dropdown, .quick-input-filter {
                white-space: nowrap !important;
              }
              /* 彻底恢复对话输入框、文本编辑区的正常自动换行与竖向滚动，坚决杜绝任何横向滑块 */
              [data-lexical-editor], [data-lexical-editor] *, [contenteditable="true"], [contenteditable="true"] *, [role="textbox"], [role="textbox"] * {
                white-space: pre-wrap !important;
                word-break: break-word !important;
                overflow-wrap: anywhere !important;
              }
              [data-lexical-editor], [contenteditable="true"] {
                overflow-x: hidden !important;
                overflow-y: auto !important;
              }
              /* Selection quote popup css removed */
`;
            (document.head || document.documentElement).appendChild(style);
          } catch (e) {}
        }

        // 首屏快速遍历
        if (orbitZhPrefs.zhEnabled !== false) {
          const initRoot = document.body || document.documentElement;
          if (initRoot && initRoot.__zh_scanned_v4) {
            try {
              delete initRoot.__zh_last_attr_val_v4;
              delete initRoot.__zh_scanned_v4;
              delete initRoot.__zh_skip;
              delete initRoot.__zh_offline_src;
              const rw = document.createTreeWalker(initRoot, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null, false);
              let rn = rw.nextNode();
              while (rn) {
                if (rn.nodeType === Node.TEXT_NODE) {
                  delete rn.__zh_last_val_v4;
                  delete rn.__zh_done_v4;
                } else if (rn.nodeType === Node.ELEMENT_NODE) {
                  delete rn.__zh_last_attr_val_v4;
                  delete rn.__zh_scanned_v4;
                  delete rn.__zh_skip;
                  delete rn.__zh_offline_src;
                }
                rn = rw.nextNode();
              }
            } catch (e) {}
          }
          translateNode(initRoot);
        } else if (document.documentElement) {
          document.documentElement.lang = 'en';
        }

        if (typeof window !== 'undefined') {
          window.__antigravityTranslateText = translate;
          window.reapplyAntigravityZh = () => {
            try {
              if (orbitZhPrefs.zhEnabled === false) return;
              const rootEl = document.body || document.documentElement;
              if (!rootEl) return;
              delete rootEl.__zh_last_attr_val_v4;
              delete rootEl.__zh_scanned_v4;
              delete rootEl.__zh_skip;
              delete rootEl.__zh_offline_src;
              const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null, false);
              let n = walker.nextNode();
              while (n) {
                if (n.nodeType === Node.TEXT_NODE) {
                  delete n.__zh_last_val_v4;
                  delete n.__zh_done_v4;
                } else if (n.nodeType === Node.ELEMENT_NODE) {
                  delete n.__zh_last_attr_val_v4;
                  delete n.__zh_scanned_v4;
                  delete n.__zh_skip;
                  delete n.__zh_offline_src;
                }
                n = walker.nextNode();
              }
              translateNode(rootEl);
            } catch(e) {}
          };
        }

        initSelectionTranslationBubble();

        // 纯净高性能防抖观察器：完全剔除 characterData 监听
        if (typeof window !== "undefined" && window.__antigravityZhObserver) { try { window.__antigravityZhObserver.disconnect(); } catch (e) {} }
        const zhObserver = new MutationObserver((mutations) => {
          try {
            let hasAdded = false;
            for (let i = 0; i < mutations.length; i++) {
              const m = mutations[i];
              if (m.type === 'childList') {
                for (let j = 0; j < m.addedNodes.length; j++) {
                  const node = m.addedNodes[j];
                  if (!node) continue;
                  if (node.nodeType === Node.ELEMENT_NODE) {
                    if (node.__zh_scanned_v4 === true || node.__zh_skip === true) continue;
                    const tag = node.tagName ? node.tagName.toLowerCase() : '';
                    if (tag === 'svg' || tag === 'path' || tag === 'code' || tag === 'pre' || tag === 'script' || tag === 'style') {
                      continue;
                    }
                    if (node.matches && node.matches('[role="tooltip"], [role="menu"], [data-radix-popper-content-wrapper], [data-radix-menu-content]')) {
                      // 轻量浮层 / 右键菜单：直接增量翻译，绝不清空缓存，也绝不把大弹窗放在此处阻塞主线程
                      try {
                        translateNode(node);
                      } catch (err) {}
                      continue;
                    }
                    if (node.matches && node.matches('.monaco-editor, .terminal, .xterm, pre, code')) {
                      node.__zh_skip = true;
                      continue;
                    }
                  }
                  pendingNodes.push(node);
                  hasAdded = true;
                }
              } else if (m.type === 'attributes') {
                const target = m.target;
                if (target && target.isConnected) {
                  translateElement(target);
                }
              } else if (m.type === 'characterData') {
                const target = m.target;
                if (target && target.nodeType === Node.TEXT_NODE) {
                  const val = target.nodeValue;
                  if (val && /[A-Za-z]/.test(val) && val !== target.__zh_last_val_v4) {
                    const p = target.parentElement;
                    if (shouldSkip(target)) {
                      continue;
                    }
                    const trVal = translate(val);
                    if (trVal !== val) {
                      if (typeof target.__zh_orig_v4 !== 'string') target.__zh_orig_v4 = val;
                      target.nodeValue = trVal;
                      target.__zh_last_val_v4 = trVal;
                      target.__zh_done_v4 = true;
                    }
                  }
                }
              }
            }
            if (hasAdded && !rafScheduled) {
              rafScheduled = true;
              if (typeof requestAnimationFrame !== 'undefined') {
                requestAnimationFrame(processBatchNodes);
              } else {
                setTimeout(processBatchNodes, 16);
              }
            }
          } catch (e) {}
        });
        if (typeof window !== "undefined") { window.__antigravityZhObserver = zhObserver; }
        zhObserver.observe(document.documentElement || document, {
          childList: true,
          subtree: true,
          characterData: true,
          attributes: true,
          attributeFilter: ['aria-label', 'title', 'placeholder', 'alt', 'data-tooltip', 'data-placeholder'],
        });
        if (typeof window !== 'undefined') {
          const POPUP_FLOAT_SELECTOR = '[role="tooltip"], [role="menu"], [data-radix-popper-content-wrapper], [data-radix-menu-content]';
          const attachHoverHooks = () => {
            if (typeof window.__antigravityHoverCleanup === 'function') {
              try { window.__antigravityHoverCleanup(); } catch (e) {}
            }
            window.__antigravityHoverHooked = true;
            let lastScrollAt = 0;
            let hoverPopupTimer = null;
            let ctxMenuTimer = null;
            const scanPopups = () => {
              if (orbitZhPrefs.zhEnabled === false) return;
              try {
                const popups = document.querySelectorAll(POPUP_FLOAT_SELECTOR);
                for (let i = 0; i < popups.length; i++) {
                  translateNode(popups[i]);
                }
              } catch (e) {}
            };
            const onScrollOrWheel = () => {
              lastScrollAt = Date.now();
            };
            const onPointerOver = (ev) => {
              if (orbitZhPrefs.zhEnabled === false) return;
              if (Date.now() - lastScrollAt < 220) return;
              const tgt = ev && ev.target;
              if (tgt && tgt.nodeType === 1) {
                const btn = tgt.closest ? tgt.closest('button, [role="button"], a, [title], [aria-label], [data-tooltip]') : tgt;
                if (btn) translateElement(btn);
              }
              if (hoverPopupTimer) clearTimeout(hoverPopupTimer);
              hoverPopupTimer = setTimeout(scanPopups, 80);
            };
            const onContextMenu = () => {
              if (orbitZhPrefs.zhEnabled === false) return;
              if (ctxMenuTimer) clearTimeout(ctxMenuTimer);
              ctxMenuTimer = setTimeout(scanPopups, 60);
            };
            document.addEventListener('wheel', onScrollOrWheel, { capture: true, passive: true });
            document.addEventListener('scroll', onScrollOrWheel, { capture: true, passive: true });
            document.addEventListener('pointerover', onPointerOver, true);
            document.addEventListener('contextmenu', onContextMenu, true);
            window.__antigravityHoverCleanup = () => {
              if (hoverPopupTimer) { clearTimeout(hoverPopupTimer); hoverPopupTimer = null; }
              if (ctxMenuTimer) { clearTimeout(ctxMenuTimer); ctxMenuTimer = null; }
              document.removeEventListener('wheel', onScrollOrWheel, true);
              document.removeEventListener('scroll', onScrollOrWheel, true);
              document.removeEventListener('pointerover', onPointerOver, true);
              document.removeEventListener('contextmenu', onContextMenu, true);
            };
          };

          const stopZhObservers = () => {
            try { if (window.__antigravityZhObserver) window.__antigravityZhObserver.disconnect(); } catch (e) {}
            try { if (typeof window.__antigravityHoverCleanup === 'function') window.__antigravityHoverCleanup(); } catch (e) {}
            pendingNodes = [];
            rafScheduled = false;
          };

          const startZhObservers = () => {
            try {
              if (document.documentElement) document.documentElement.lang = 'zh-CN';
              if (window.__antigravityZhObserver) {
                window.__antigravityZhObserver.observe(document.documentElement || document, {
                  childList: true,
                  subtree: true,
                  characterData: true,
                  attributes: true,
                  attributeFilter: ['aria-label', 'title', 'placeholder', 'alt', 'data-tooltip', 'data-placeholder'],
                });
              }
            } catch (e) {}
            attachHoverHooks();
          };

          const restoreOriginalEnglish = () => {
            try {
              if (document.documentElement) document.documentElement.lang = 'en';
              const rootEl = document.body || document.documentElement;
              if (!rootEl) return;
              const notes = rootEl.querySelectorAll ? rootEl.querySelectorAll('[data-zh-offline-risk="1"]') : [];
              for (let i = 0; i < notes.length; i++) {
                try { if (notes[i] && notes[i].parentNode) notes[i].parentNode.removeChild(notes[i]); } catch (_) {}
              }
              const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null, false);
              let n = walker.nextNode();
              while (n) {
                if (n.nodeType === Node.TEXT_NODE) {
                  if (typeof n.__zh_orig_v4 === 'string') {
                    n.nodeValue = n.__zh_orig_v4;
                  }
                  delete n.__zh_last_val_v4;
                  delete n.__zh_done_v4;
                } else if (n.nodeType === Node.ELEMENT_NODE) {
                  if (n.__zh_orig_attr_v4) {
                    const origMap = n.__zh_orig_attr_v4;
                    for (const ak in origMap) {
                      if (Object.prototype.hasOwnProperty.call(origMap, ak)) {
                        try { n.setAttribute(ak, origMap[ak]); } catch (_) {}
                      }
                    }
                  }
                  delete n.__zh_last_attr_val_v4;
                  delete n.__zh_scanned_v4;
                  delete n.__zh_skip;
                  delete n.__zh_offline_src;
                }
                n = walker.nextNode();
              }
            } catch (e) {}
          };

          window.__agOrbitZhBridge = {
            getState: () => ({
              zhEnabled: orbitZhPrefs.zhEnabled !== false,
              offlineRiskEnabled: orbitZhPrefs.offlineRiskEnabled !== false,
              exactCount: EXACT_MAP.size,
              customWords: Object.assign({}, orbitZhPrefs.customWords || {})
            }),
            setZhEnabled: (enabled) => {
              orbitZhPrefs.zhEnabled = !!enabled;
              saveOrbitZhPrefs();
              if (orbitZhPrefs.zhEnabled) {
                startZhObservers();
                if (typeof window.reapplyAntigravityZh === 'function') window.reapplyAntigravityZh();
              } else {
                stopZhObservers();
                restoreOriginalEnglish();
              }
              return window.__agOrbitZhBridge.getState();
            },
            setOfflineRiskEnabled: (enabled) => {
              orbitZhPrefs.offlineRiskEnabled = !!enabled;
              saveOrbitZhPrefs();
              if (!orbitZhPrefs.offlineRiskEnabled) {
                try {
                  const notes = document.querySelectorAll ? document.querySelectorAll('[data-zh-offline-risk="1"]') : [];
                  for (let i = 0; i < notes.length; i++) {
                    if (notes[i] && notes[i].parentNode) notes[i].parentNode.removeChild(notes[i]);
                  }
                } catch (_) {}
              } else if (orbitZhPrefs.zhEnabled && typeof window.reapplyAntigravityZh === 'function') {
                window.reapplyAntigravityZh();
              }
              return window.__agOrbitZhBridge.getState();
            },
            reapply: () => {
              if (orbitZhPrefs.zhEnabled && typeof window.reapplyAntigravityZh === 'function') {
                window.reapplyAntigravityZh();
              }
              return window.__agOrbitZhBridge.getState();
            },
            setCustomWord: (en, zh) => {
              const k = String(en || '').trim();
              const v = String(zh || '').trim();
              if (!k || !v) return window.__agOrbitZhBridge.getState();
              if (!orbitZhPrefs.customWords || typeof orbitZhPrefs.customWords !== 'object') orbitZhPrefs.customWords = {};
              orbitZhPrefs.customWords[k] = v;
              saveOrbitZhPrefs();
              USER_CUSTOM_MAP.set(k, v);
              if (orbitZhPrefs.zhEnabled) {
                restoreOriginalEnglish();
                if (typeof window.reapplyAntigravityZh === 'function') {
                  window.reapplyAntigravityZh();
                }
              }
              return window.__agOrbitZhBridge.getState();
            },
            removeCustomWord: (en) => {
              const k = String(en || '').trim();
              if (!k) return window.__agOrbitZhBridge.getState();
              if (orbitZhPrefs.customWords && Object.prototype.hasOwnProperty.call(orbitZhPrefs.customWords, k)) {
                delete orbitZhPrefs.customWords[k];
                saveOrbitZhPrefs();
                try {
                  if (typeof window !== 'undefined' && window.__antigravityCustomDict) {
                    loadUserCustomDict(window.__antigravityCustomDict);
                  } else if (typeof localStorage !== 'undefined') {
                    const savedCustom = localStorage.getItem('antigravity_user_custom_dict');
                    loadUserCustomDict(savedCustom ? JSON.parse(savedCustom) : {});
                  } else {
                    loadUserCustomDict({});
                  }
                } catch (_) {
                  USER_CUSTOM_MAP.delete(k);
                }
                mergeOrbitCustomWords();
                restoreOriginalEnglish();
                if (orbitZhPrefs.zhEnabled && typeof window.reapplyAntigravityZh === 'function') {
                  window.reapplyAntigravityZh();
                }
              }
              return window.__agOrbitZhBridge.getState();
            }
          };

          if (orbitZhPrefs.zhEnabled !== false) {
            attachHoverHooks();
          } else {
            stopZhObservers();
          }
        }
      } catch (e) {}
    }

    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', run, { once: true });
    } else {
      run();
    }
    // Auto-cleanup any legacy built-in theme DOM/listeners so third-party themes run conflict-free
    try {
      if (typeof window.__agOrbitStudioCleanup === 'function') {
        window.__agOrbitStudioCleanup();
        delete window.__agOrbitStudioCleanup;
      }
      ['ag-orbit-bg-layer', 'ag-character-layer', 'ag-pet-fx-canvas', 'ag-orbit-theme-style', 'ag-orbit-studio-host', 'yl-sidebar-entry-row', 'yl-effort-slider', 'yl-sidebar-geo', 'yl-file-ctx-menu', 'yl-splash-overlay', 'yl-toast'].forEach(function(id) {
        try { var el = document.getElementById(id); if (el) el.remove(); } catch (_) {}
      });
      [document.documentElement, document.body].forEach(function(node) {
        if (!node || !node.classList) return;
        Array.from(node.classList).forEach(function(cls) {
          if (cls.indexOf('ag-orbit-') === 0 || cls.indexOf('yl-') === 0) node.classList.remove(cls);
        });
      });
      try { localStorage.removeItem('yunling_theme_prefs_v3'); } catch (_) {}
      try { sessionStorage.removeItem('yunling_splash_shown_session_v1'); } catch (_) {}
    } catch (_) {}
  })();
} catch (e) {
  console.warn('[Antigravity-Hans] Injected script caught exception:', e);
}
