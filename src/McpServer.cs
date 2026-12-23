using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Reflection;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;
using Microsoft.Win32;

namespace AntigravityHansManager
{
    /// <summary>
    /// 侧边栏原生插件（MCP App）安装与状态检测服务
    /// </summary>
    public static class SidebarPluginInstaller
    {
        public const string PLUGIN_DIR_NAME = "antigravity-hans";

        public static string GetPluginDir()
        {
            string userProfile = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
            return Path.Combine(userProfile, ".gemini", "config", "plugins", PLUGIN_DIR_NAME);
        }

        public static string GetPluginJsonPath()
        {
            return Path.Combine(GetPluginDir(), "plugin.json");
        }

        public static string GetMcpConfigPath()
        {
            return Path.Combine(GetPluginDir(), "mcp_config.json");
        }

        public static bool IsInstalled()
        {
            try
            {
                return File.Exists(GetPluginJsonPath()) && File.Exists(GetMcpConfigPath());
            }
            catch
            {
                return false;
            }
        }

        public static string GetConfiguredExePath()
        {
            try
            {
                string cfgPath = GetMcpConfigPath();
                if (!File.Exists(cfgPath)) return "";
                string raw = File.ReadAllText(cfgPath, Encoding.UTF8);
                JavaScriptSerializer jss = new JavaScriptSerializer();
                Dictionary<string, object> root = jss.DeserializeObject(raw) as Dictionary<string, object>;
                if (root == null || !root.ContainsKey("mcpServers")) return "";
                Dictionary<string, object> servers = root["mcpServers"] as Dictionary<string, object>;
                if (servers == null || !servers.ContainsKey("hans")) return "";
                Dictionary<string, object> hans = servers["hans"] as Dictionary<string, object>;
                if (hans == null || !hans.ContainsKey("command")) return "";
                return Convert.ToString(hans["command"]) ?? "";
            }
            catch
            {
                return "";
            }
        }

        private static string NormalizePathForCompare(string p)
        {
            if (string.IsNullOrEmpty(p)) return "";
            try
            {
                return Path.GetFullPath(p.Replace('/', '\\')).TrimEnd('\\');
            }
            catch
            {
                return p.Replace('/', '\\').TrimEnd('\\');
            }
        }

        public static bool NeedsPathUpdate(string currentExePath)
        {
            if (!IsInstalled()) return false;
            string configured = GetConfiguredExePath();
            if (string.IsNullOrEmpty(configured)) return true;
            return !string.Equals(NormalizePathForCompare(configured), NormalizePathForCompare(currentExePath), StringComparison.OrdinalIgnoreCase);
        }

        public static bool Install(string exePath, out string message)
        {
            message = "";
            try
            {
                if (string.IsNullOrEmpty(exePath) || !File.Exists(exePath))
                {
                    message = "未找到当前可执行文件路径";
                    return false;
                }

                string fullExe = Path.GetFullPath(exePath);
                string pluginDir = GetPluginDir();
                string assetsDir = Path.Combine(pluginDir, "assets");
                string skillDir = Path.Combine(pluginDir, "skills", "antigravity-hans");

                Directory.CreateDirectory(pluginDir);
                Directory.CreateDirectory(assetsDir);
                Directory.CreateDirectory(skillDir);

                UTF8Encoding utf8NoBom = new UTF8Encoding(false);
                JavaScriptSerializer jss = new JavaScriptSerializer();

                Dictionary<string, object> pluginJson = new Dictionary<string, object>();
                pluginJson["name"] = "antigravity-hans";
                pluginJson["displayName"] = "Antigravity 汉化管理中心";
                pluginJson["version"] = MainForm.APP_VERSION.TrimStart('v', 'V');
                pluginJson["description"] = "Antigravity 原生侧边栏汉化管理面板（MCP App）：实时查看模式与调试端口、一键开关纯内存中文与热刷新、搜索和编辑自定义词条并支持 AI 协同补漏译。";
                pluginJson["logo"] = "assets/logo.svg";
                pluginJson["suggestedPrompts"] = new string[]
                {
                    "打开 Antigravity 汉化管理中心面板",
                    "查看当前 Antigravity 汉化状态和自定义词条数量",
                    "帮我搜索并自定义修改界面里的漏译词条"
                };
                File.WriteAllText(GetPluginJsonPath(), FormatSimpleJson(jss.Serialize(pluginJson)), utf8NoBom);

                Dictionary<string, object> hansServer = new Dictionary<string, object>();
                hansServer["command"] = fullExe.Replace('\\', '/');
                hansServer["args"] = new string[] { "--mcp" };

                Dictionary<string, object> mcpServers = new Dictionary<string, object>();
                mcpServers["hans"] = hansServer;

                Dictionary<string, object> mcpConfig = new Dictionary<string, object>();
                mcpConfig["mcpServers"] = mcpServers;
                File.WriteAllText(GetMcpConfigPath(), FormatSimpleJson(jss.Serialize(mcpConfig)), utf8NoBom);

                string logoSvg = MainForm.ExtractEmbeddedString("plugin_logo_svg");
                if (string.IsNullOrEmpty(logoSvg))
                {
                    logoSvg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 180 180\" width=\"180\" height=\"180\"><rect x=\"16\" y=\"16\" width=\"148\" height=\"148\" rx=\"34\" fill=\"#1E2433\" stroke=\"#3A78E8\" stroke-width=\"5\"/><path d=\"M 144.248 149.062 C 151.748 154.688 162.998 150.938 152.685 140.625 C 121.748 110.625 128.310 28.125 89.873 28.125 C 51.435 28.125 57.998 110.625 27.060 140.625 C 15.810 151.875 27.998 154.688 35.498 149.062 C 64.560 129.375 62.685 94.688 89.873 94.688 C 117.060 94.688 115.185 129.375 144.248 149.062 Z\" fill=\"#F5F5F7\" transform=\"translate(90 90) scale(0.76) translate(-90 -90)\"/></svg>";
                }
                File.WriteAllText(Path.Combine(assetsDir, "logo.svg"), logoSvg, utf8NoBom);

                StringBuilder skillMd = new StringBuilder();
                skillMd.AppendLine("---");
                skillMd.AppendLine("name: antigravity-hans");
                skillMd.AppendLine("description: Manage Antigravity Chinese localization through the native sidebar panel and MCP tools. Use when the user wants to open the localization center, check memory/patch status, toggle memory localization, search custom dictionary entries, or add/update/batch-fix missing Chinese translations.");
                skillMd.AppendLine("---");
                skillMd.AppendLine();
                skillMd.AppendLine("# Antigravity 汉化管理中心");
                skillMd.AppendLine();
                skillMd.AppendLine("本插件直接复用本机绿色单文件 `Antigravity汉化管理小工具.exe --mcp` 作为 stdio MCP Server，与桌面端共用同一份 `user_custom_dict.json` 和 `zh_settings.json`。");
                skillMd.AppendLine();
                skillMd.AppendLine("## 可用工具与使用建议");
                skillMd.AppendLine("- **`open_hans_center`**：打开原生侧边栏 / 全局页「汉化管理中心」面板（支持可选参数 `initialTab`: `control` / `dict` / `about`，`initialQuery`）。");
                skillMd.AppendLine("- **`hans_get_status`**：读取当前宿主版本、调试端口、纯内存/深度固化模式、开机守护、缓存体积与词条统计。");
                skillMd.AppendLine("- **`hans_toggle_memory_zh`**：控制纯内存中文热开关（`enable` / `disable` / `reinject` / `reload`）。");
                skillMd.AppendLine("- **`hans_search_dict`**：按关键字分页检索内置与自定义词条，修改前先查是否已有相近译法。");
                skillMd.AppendLine("- **`hans_set_word` / `hans_batch_set_words`**：写入单条或批量自定义译文（自然、贴合官方术语的简体中文），默认自动热推送生效。");
                skillMd.AppendLine("- **`hans_reset_word`**：还原某条自定义词条为内置默认译文。");
                skillMd.AppendLine();
                skillMd.AppendLine("## 边界说明");
                skillMd.AppendLine("- 深度固化（修补 `app.asar`）、急救还原官方原版、开机托盘守护及 V8 8GB 快捷方式接管必须在外部桌面 `.exe` 工具中完成，切勿尝试在 MCP 内直接覆盖运行中的 `app.asar`。");
                File.WriteAllText(Path.Combine(skillDir, "SKILL.md"), skillMd.ToString(), utf8NoBom);

                message = "已安装原生侧边栏面板至 " + pluginDir + "（如未立即显示，可重启一次 Antigravity 刷新）";
                return true;
            }
            catch (Exception ex)
            {
                message = "安装侧边栏面板失败：" + ex.Message;
                return false;
            }
        }

        public static bool Uninstall(out string message)
        {
            message = "";
            try
            {
                string pluginDir = GetPluginDir();
                if (!Directory.Exists(pluginDir))
                {
                    message = "侧边栏面板尚未安装";
                    return true;
                }
                string dirName = Path.GetFileName(pluginDir.TrimEnd('\\', '/'));
                if (!string.Equals(dirName, PLUGIN_DIR_NAME, StringComparison.OrdinalIgnoreCase))
                {
                    message = "安全校验失败：目标目录名不匹配";
                    return false;
                }
                Directory.Delete(pluginDir, true);
                message = "已卸载原生侧边栏面板（重启 Antigravity 后入口完全消失）";
                return true;
            }
            catch (Exception ex)
            {
                message = "卸载侧边栏面板失败：" + ex.Message;
                return false;
            }
        }

        private static string FormatSimpleJson(string json)
        {
            if (string.IsNullOrEmpty(json)) return "{}";
            StringBuilder sb = new StringBuilder();
            int indent = 0;
            bool inStr = false;
            bool esc = false;
            for (int i = 0; i < json.Length; i++)
            {
                char c = json[i];
                if (esc)
                {
                    sb.Append(c);
                    esc = false;
                    continue;
                }
                if (c == '\\' && inStr)
                {
                    sb.Append(c);
                    esc = true;
                    continue;
                }
                if (c == '"')
                {
                    inStr = !inStr;
                    sb.Append(c);
                    continue;
                }
                if (inStr)
                {
                    sb.Append(c);
                    continue;
                }
                if (c == '{' || c == '[')
                {
                    sb.Append(c);
                    sb.Append('\n');
                    indent++;
                    sb.Append(new string(' ', indent * 2));
                }
                else if (c == '}' || c == ']')
                {
                    sb.Append('\n');
                    indent = Math.Max(0, indent - 1);
                    sb.Append(new string(' ', indent * 2));
                    sb.Append(c);
                }
                else if (c == ',')
                {
                    sb.Append(c);
                    sb.Append('\n');
                    sb.Append(new string(' ', indent * 2));
                }
                else if (c == ':')
                {
                    sb.Append(": ");
                }
                else if (!char.IsWhiteSpace(c))
                {
                    sb.Append(c);
                }
            }
            sb.Append('\n');
            return sb.ToString();
        }
    }

    /// <summary>
    /// 原生 C# 5 零外部依赖 MCP App stdio 服务端
    /// </summary>
    public static class HansMcpServer
    {
        public const string APP_RESOURCE_URI = "ui://antigravity-hans/app.html";
        public const string APP_MIME_TYPE = "text/html;profile=mcp-app";
        private static JavaScriptSerializer serializer;
        private static readonly object writeLock = new object();
        private static StreamWriter stdoutWriter;
        private static string cachedEngineRev = "unknown";

        public static void Run(string[] args)
        {
            UTF8Encoding utf8NoBom = new UTF8Encoding(false);
            serializer = new JavaScriptSerializer();
            serializer.MaxJsonLength = 32 * 1024 * 1024;
            serializer.RecursionLimit = 100;

            try
            {
                ServicePointManager.SecurityProtocol = (SecurityProtocolType)3072 | SecurityProtocolType.Tls;
            }
            catch {}

            try
            {
                string snippet = LoadZhEngineSnippet();
                if (!string.IsNullOrEmpty(snippet))
                {
                    Match mRev = Regex.Match(snippet, @"ENGINE_REV\s*=\s*'([^']+)'");
                    if (mRev.Success) cachedEngineRev = mRev.Groups[1].Value;
                    CustomDictService.Initialize(snippet);
                }
                else
                {
                    CustomDictService.Initialize("");
                }
            }
            catch (Exception ex)
            {
                LogErr("初始化词库失败: " + ex.Message);
            }

            try
            {
                Stream inStream = Console.OpenStandardInput();
                Stream outStream = Console.OpenStandardOutput();
                using (StreamReader reader = new StreamReader(inStream, utf8NoBom, false, 65536))
                using (StreamWriter writer = new StreamWriter(outStream, utf8NoBom, 65536))
                {
                    writer.AutoFlush = true;
                    writer.NewLine = "\n";
                    stdoutWriter = writer;

                    string line;
                    while ((line = reader.ReadLine()) != null)
                    {
                        if (string.IsNullOrWhiteSpace(line)) continue;
                        HandleRawLine(line);
                    }
                }
            }
            catch (Exception ex)
            {
                LogErr("MCP 主循环异常: " + ex.Message);
            }
        }

        private static void LogErr(string msg)
        {
            try
            {
                Console.Error.WriteLine("[antigravity-hans-mcp] " + msg);
            }
            catch {}
        }

        private static void SendJson(Dictionary<string, object> payload)
        {
            try
            {
                string json = serializer.Serialize(payload);
                lock (writeLock)
                {
                    if (stdoutWriter != null)
                    {
                        stdoutWriter.Write(json);
                        stdoutWriter.Write("\n");
                        stdoutWriter.Flush();
                    }
                }
            }
            catch (Exception ex)
            {
                LogErr("写出响应失败: " + ex.Message);
            }
        }

        private static void SendResult(object id, object result)
        {
            Dictionary<string, object> resp = new Dictionary<string, object>();
            resp["jsonrpc"] = "2.0";
            resp["id"] = id;
            resp["result"] = result;
            SendJson(resp);
        }

        private static void SendError(object id, int code, string message)
        {
            Dictionary<string, object> err = new Dictionary<string, object>();
            err["code"] = code;
            err["message"] = message ?? "Internal error";

            Dictionary<string, object> resp = new Dictionary<string, object>();
            resp["jsonrpc"] = "2.0";
            resp["id"] = id;
            resp["error"] = err;
            SendJson(resp);
        }

        private static void HandleRawLine(string line)
        {
            object id = null;
            bool hasId = false;
            try
            {
                Dictionary<string, object> req = serializer.DeserializeObject(line) as Dictionary<string, object>;
                if (req == null)
                {
                    SendError(null, -32700, "Invalid JSON-RPC object");
                    return;
                }

                if (req.ContainsKey("id"))
                {
                    id = req["id"];
                    hasId = (id != null);
                }

                string method = req.ContainsKey("method") ? (Convert.ToString(req["method"]) ?? "") : "";
                Dictionary<string, object> paramDict = req.ContainsKey("params") ? (req["params"] as Dictionary<string, object>) : null;

                // Notification 无 id，不回包
                if (!hasId)
                {
                    return;
                }

                if (method == "initialize")
                {
                    HandleInitialize(id, paramDict);
                }
                else if (method == "ping")
                {
                    SendResult(id, new Dictionary<string, object>());
                }
                else if (method == "resources/list")
                {
                    HandleResourcesList(id);
                }
                else if (method == "resources/read")
                {
                    HandleResourcesRead(id, paramDict);
                }
                else if (method == "tools/list")
                {
                    HandleToolsList(id);
                }
                else if (method == "tools/call")
                {
                    HandleToolsCall(id, paramDict);
                }
                else
                {
                    SendError(id, -32601, "Method not found: " + method);
                }
            }
            catch (Exception ex)
            {
                LogErr("处理请求异常: " + ex.Message);
                if (hasId) SendError(id, -32603, ex.Message);
            }
        }

        private static void HandleInitialize(object id, Dictionary<string, object> paramDict)
        {
            string proto = "2025-03-26";
            if (paramDict != null && paramDict.ContainsKey("protocolVersion"))
            {
                string reqProto = Convert.ToString(paramDict["protocolVersion"]);
                if (!string.IsNullOrEmpty(reqProto)) proto = reqProto;
            }

            Dictionary<string, object> toolsCap = new Dictionary<string, object>();
            toolsCap["listChanged"] = false;

            Dictionary<string, object> resCap = new Dictionary<string, object>();
            resCap["subscribe"] = false;
            resCap["listChanged"] = false;

            Dictionary<string, object> caps = new Dictionary<string, object>();
            caps["tools"] = toolsCap;
            caps["resources"] = resCap;

            Dictionary<string, object> info = new Dictionary<string, object>();
            info["name"] = "antigravity-hans";
            info["version"] = MainForm.APP_VERSION.TrimStart('v', 'V');

            Dictionary<string, object> res = new Dictionary<string, object>();
            res["protocolVersion"] = proto;
            res["capabilities"] = caps;
            res["serverInfo"] = info;

            SendResult(id, res);
        }

        private static void HandleResourcesList(object id)
        {
            Dictionary<string, object> uiMeta = new Dictionary<string, object>();
            uiMeta["prefersBorder"] = false;

            Dictionary<string, object> meta = new Dictionary<string, object>();
            meta["ui"] = uiMeta;

            Dictionary<string, object> item = new Dictionary<string, object>();
            item["uri"] = APP_RESOURCE_URI;
            item["name"] = "Antigravity 汉化管理中心";
            item["description"] = "Antigravity 原生侧边栏汉化控制与自定义词库面板";
            item["mimeType"] = APP_MIME_TYPE;
            item["_meta"] = meta;

            Dictionary<string, object> res = new Dictionary<string, object>();
            res["resources"] = new object[] { item };
            SendResult(id, res);
        }

        private static void HandleResourcesRead(object id, Dictionary<string, object> paramDict)
        {
            string uri = paramDict != null && paramDict.ContainsKey("uri") ? (Convert.ToString(paramDict["uri"]) ?? "") : "";
            if (!string.Equals(uri, APP_RESOURCE_URI, StringComparison.Ordinal))
            {
                SendError(id, -32002, "Resource not found: " + uri);
                return;
            }

            string html = LoadAppHtml();
            if (string.IsNullOrEmpty(html))
            {
                SendError(id, -32603, "UI HTML resource is empty or missing");
                return;
            }

            Dictionary<string, object> uiMeta = new Dictionary<string, object>();
            uiMeta["prefersBorder"] = false;

            Dictionary<string, object> meta = new Dictionary<string, object>();
            meta["ui"] = uiMeta;

            Dictionary<string, object> content = new Dictionary<string, object>();
            content["uri"] = APP_RESOURCE_URI;
            content["mimeType"] = APP_MIME_TYPE;
            content["text"] = html;
            content["_meta"] = meta;

            Dictionary<string, object> res = new Dictionary<string, object>();
            res["contents"] = new object[] { content };
            SendResult(id, res);
        }

        private static Dictionary<string, object> BuildProp(string type, string desc, string[] enumValues)
        {
            Dictionary<string, object> p = new Dictionary<string, object>();
            p["type"] = type;
            if (!string.IsNullOrEmpty(desc)) p["description"] = desc;
            if (enumValues != null && enumValues.Length > 0) p["enum"] = enumValues;
            return p;
        }

        private static Dictionary<string, object> BuildSchema(Dictionary<string, object> props, string[] required)
        {
            Dictionary<string, object> s = new Dictionary<string, object>();
            s["type"] = "object";
            s["properties"] = props ?? new Dictionary<string, object>();
            if (required != null && required.Length > 0) s["required"] = required;
            return s;
        }

        private static Dictionary<string, object> BuildTool(string name, string title, string desc, Dictionary<string, object> schema, Dictionary<string, object> meta)
        {
            Dictionary<string, object> t = new Dictionary<string, object>();
            t["name"] = name;
            t["title"] = title;
            t["description"] = desc;
            t["inputSchema"] = schema;
            if (meta != null) t["_meta"] = meta;
            return t;
        }

        private static void HandleToolsList(object id)
        {
            List<object> tools = new List<object>();

            // 1. open_hans_center (MCP App 入口工具：aux_pane + global)
            Dictionary<string, object> openProps = new Dictionary<string, object>();
            openProps["initialTab"] = BuildProp("string", "初始切换的标签页（可选）", new string[] { "control", "dict", "about" });
            openProps["initialQuery"] = BuildProp("string", "打开词条页时的初始搜索关键字（可选）", null);

            Dictionary<string, object> epAux = new Dictionary<string, object>();
            epAux["type"] = "aux_pane";
            epAux["title"] = "汉化管理中心";

            Dictionary<string, object> epGlobal = new Dictionary<string, object>();
            epGlobal["type"] = "global";
            epGlobal["title"] = "汉化管理中心";

            Dictionary<string, object> agyUiMeta = new Dictionary<string, object>();
            agyUiMeta["entrypoints"] = new object[] { epAux, epGlobal };

            Dictionary<string, object> uiMeta = new Dictionary<string, object>();
            uiMeta["resourceUri"] = APP_RESOURCE_URI;

            Dictionary<string, object> openMeta = new Dictionary<string, object>();
            openMeta["ui"] = uiMeta;
            openMeta["com.google.antigravity/ui"] = agyUiMeta;

            tools.Add(BuildTool(
                "open_hans_center",
                "汉化管理中心",
                "打开 Antigravity 汉化管理中心原生面板，可实时查看汉化状态、热控纯内存中文并可视化管理自定义词条。",
                BuildSchema(openProps, null),
                openMeta
            ));

            // 2. hans_get_status
            tools.Add(BuildTool(
                "hans_get_status",
                "获取汉化状态",
                "读取当前 Antigravity 安装目录、版本、运行与调试端口状态、纯内存/深度固化模式、开机守护、缓存体积及词条统计。",
                BuildSchema(new Dictionary<string, object>(), null),
                null
            ));

            // 3. hans_toggle_memory_zh
            Dictionary<string, object> toggleProps = new Dictionary<string, object>();
            toggleProps["action"] = BuildProp("string", "操作类型：enable 开启并热注、disable 停用并刷新、reinject 强制重注、reload 无损刷新窗口", new string[] { "enable", "disable", "reinject", "reload" });
            tools.Add(BuildTool(
                "hans_toggle_memory_zh",
                "控制纯内存汉化",
                "在纯内存模式下开启/停用中文、强制重注汉化引擎或无损刷新 Antigravity 窗口。",
                BuildSchema(toggleProps, new string[] { "action" }),
                null
            ));

            // 4. hans_search_dict
            Dictionary<string, object> searchProps = new Dictionary<string, object>();
            searchProps["query"] = BuildProp("string", "搜索英文原文或中文译文（为空则返回全部）", null);
            searchProps["onlyCustom"] = BuildProp("boolean", "是否仅返回已自定义覆写的词条", null);
            searchProps["page"] = BuildProp("integer", "页码，从 1 开始", null);
            searchProps["pageSize"] = BuildProp("integer", "每页条数，1~200，默认 60", null);
            tools.Add(BuildTool(
                "hans_search_dict",
                "搜索汉化词库",
                "分页检索内置与用户自定义词条，返回英文原文、默认译文、生效译文与自定义状态。",
                BuildSchema(searchProps, null),
                null
            ));

            // 5. hans_set_word
            Dictionary<string, object> setProps = new Dictionary<string, object>();
            setProps["en"] = BuildProp("string", "英文原文（精确匹配或新增词条）", null);
            setProps["zh"] = BuildProp("string", "自定义中文译文（留空或与默认相同则还原）", null);
            setProps["applyNow"] = BuildProp("boolean", "保存后是否立即热推送到运行中的客户端（默认 true）", null);
            tools.Add(BuildTool(
                "hans_set_word",
                "设置自定义词条",
                "添加或修改一条自定义中文翻译，写入共享 user_custom_dict.json 并可选立即热生效。",
                BuildSchema(setProps, new string[] { "en", "zh" }),
                null
            ));

            // 6. hans_batch_set_words
            Dictionary<string, object> entryItemProps = new Dictionary<string, object>();
            entryItemProps["en"] = BuildProp("string", "英文原文", null);
            entryItemProps["zh"] = BuildProp("string", "自定义中文译文", null);
            Dictionary<string, object> batchArray = new Dictionary<string, object>();
            batchArray["type"] = "array";
            batchArray["description"] = "待批量写入的词条列表";
            batchArray["items"] = BuildSchema(entryItemProps, new string[] { "en", "zh" });

            Dictionary<string, object> batchProps = new Dictionary<string, object>();
            batchProps["entries"] = batchArray;
            batchProps["applyNow"] = BuildProp("boolean", "写入后是否立即热生效（默认 true）", null);
            tools.Add(BuildTool(
                "hans_batch_set_words",
                "批量设置自定义词条",
                "一次性添加或更新多条自定义中文翻译，并可选立即热推送到 Antigravity 窗口。",
                BuildSchema(batchProps, new string[] { "entries" }),
                null
            ));

            // 7. hans_reset_word
            Dictionary<string, object> resetProps = new Dictionary<string, object>();
            resetProps["en"] = BuildProp("string", "要还原为默认译文的英文原文", null);
            resetProps["applyNow"] = BuildProp("boolean", "还原后是否立即热生效（默认 true）", null);
            tools.Add(BuildTool(
                "hans_reset_word",
                "还原词条默认译文",
                "移除指定英文词条的自定义覆写，恢复为内置默认译文并可选立即热生效。",
                BuildSchema(resetProps, new string[] { "en" }),
                null
            ));

            // 8. App-only 工具（visibility: ["app"]，仅面板界面可调用）
            Dictionary<string, object> appOnlyUi = new Dictionary<string, object>();
            appOnlyUi["visibility"] = new string[] { "app" };
            Dictionary<string, object> appOnlyMeta = new Dictionary<string, object>();
            appOnlyMeta["ui"] = appOnlyUi;

            tools.Add(BuildTool(
                "hans_app_apply_hot",
                "全部热生效",
                "将全部自定义词条立即热推送到运行中的 Antigravity 窗口。",
                BuildSchema(new Dictionary<string, object>(), null),
                appOnlyMeta
            ));

            Dictionary<string, object> clearProps = new Dictionary<string, object>();
            clearProps["applyNow"] = BuildProp("boolean", "清空后是否立即热生效（默认 true）", null);
            tools.Add(BuildTool(
                "hans_app_clear_custom",
                "清空自定义词条",
                "清空 user_custom_dict.json 中的全部自定义词条。",
                BuildSchema(clearProps, null),
                appOnlyMeta
            ));

            tools.Add(BuildTool(
                "hans_app_export_dict",
                "导出自定义词库",
                "读取并导出当前自定义词库 JSON 文本。",
                BuildSchema(new Dictionary<string, object>(), null),
                appOnlyMeta
            ));

            Dictionary<string, object> importProps = new Dictionary<string, object>();
            importProps["json"] = BuildProp("string", "键值对格式 JSON 字符串", null);
            importProps["applyNow"] = BuildProp("boolean", "导入后是否立即热生效（默认 true）", null);
            tools.Add(BuildTool(
                "hans_app_import_dict",
                "导入自定义词库",
                "导入 JSON 键值并合并到共享自定义词库。",
                BuildSchema(importProps, new string[] { "json" }),
                appOnlyMeta
            ));

            tools.Add(BuildTool(
                "hans_app_clean_cache",
                "清理临时缓存",
                "清理 Antigravity 临时渲染缓存并返回最新缓存体积。",
                BuildSchema(new Dictionary<string, object>(), null),
                appOnlyMeta
            ));

            tools.Add(BuildTool(
                "hans_app_launch_desktop_manager",
                "打开桌面守护端",
                "唤醒已驻留托盘的桌面版管理工具，或启动新的桌面 GUI 窗口。",
                BuildSchema(new Dictionary<string, object>(), null),
                appOnlyMeta
            ));

            Dictionary<string, object> res = new Dictionary<string, object>();
            res["tools"] = tools.ToArray();
            SendResult(id, res);
        }

        private static Dictionary<string, object> MakeTextResult(string text, object structuredContent, bool isError)
        {
            Dictionary<string, object> textBlock = new Dictionary<string, object>();
            textBlock["type"] = "text";
            textBlock["text"] = text ?? "";

            Dictionary<string, object> res = new Dictionary<string, object>();
            res["content"] = new object[] { textBlock };
            if (structuredContent != null) res["structuredContent"] = structuredContent;
            if (isError) res["isError"] = true;
            return res;
        }

        private static string GetStr(Dictionary<string, object> args, string key, string defVal)
        {
            if (args == null || !args.ContainsKey(key) || args[key] == null) return defVal;
            return Convert.ToString(args[key]) ?? defVal;
        }

        private static bool GetBool(Dictionary<string, object> args, string key, bool defVal)
        {
            if (args == null || !args.ContainsKey(key) || args[key] == null) return defVal;
            object v = args[key];
            if (v is bool) return (bool)v;
            bool parsed;
            if (bool.TryParse(Convert.ToString(v), out parsed)) return parsed;
            return defVal;
        }

        private static int GetInt(Dictionary<string, object> args, string key, int defVal)
        {
            if (args == null || !args.ContainsKey(key) || args[key] == null) return defVal;
            int parsed;
            if (int.TryParse(Convert.ToString(args[key]), out parsed)) return parsed;
            return defVal;
        }

        private static void HandleToolsCall(object id, Dictionary<string, object> paramDict)
        {
            string toolName = paramDict != null && paramDict.ContainsKey("name") ? (Convert.ToString(paramDict["name"]) ?? "") : "";
            Dictionary<string, object> args = paramDict != null && paramDict.ContainsKey("arguments") ? (paramDict["arguments"] as Dictionary<string, object>) : null;
            if (args == null) args = new Dictionary<string, object>();

            try
            {
                if (toolName == "open_hans_center")
                {
                    CustomDictService.ReloadUserCustomFile();
                    Dictionary<string, object> status = BuildStatusSnapshot();
                    Dictionary<string, object> sc = new Dictionary<string, object>();
                    sc["status"] = status;
                    string initTab = GetStr(args, "initialTab", "");
                    string initQuery = GetStr(args, "initialQuery", "");
                    if (!string.IsNullOrEmpty(initTab)) sc["initialTab"] = initTab;
                    if (!string.IsNullOrEmpty(initQuery)) sc["initialQuery"] = initQuery;
                    string summary = string.Format("已打开 Antigravity 汉化管理中心（宿主 {0}，词条 {1} 条，自定义 {2} 条）。",
                        Convert.ToString(status["hostVersion"]),
                        Convert.ToString(status["dictTotal"]),
                        Convert.ToString(status["dictCustomCount"]));
                    SendResult(id, MakeTextResult(summary, sc, false));
                }
                else if (toolName == "hans_get_status")
                {
                    CustomDictService.ReloadUserCustomFile();
                    Dictionary<string, object> status = BuildStatusSnapshot();
                    string mode = Convert.ToBoolean(status["isPatched"]) ? "深度固化"
                        : (Convert.ToBoolean(status["memoryZhEnabled"]) ? "纯内存中文" : "官方原版");
                    string text = string.Format("模式：{0} | 宿主：v{1} | 调试端口：{2} | 词条：{3}（自定义 {4}） | 缓存：{5:F1} MB | 侧边栏插件：{6}",
                        mode,
                        Convert.ToString(status["hostVersion"]),
                        Convert.ToInt32(status["cdpPort"]),
                        Convert.ToInt32(status["dictTotal"]),
                        Convert.ToInt32(status["dictCustomCount"]),
                        Convert.ToDouble(status["cacheBytes"]) / (1024.0 * 1024.0),
                        Convert.ToBoolean(status["pluginInstalled"]) ? "已安装" : "未安装");
                    SendResult(id, MakeTextResult(text, status, false));
                }
                else if (toolName == "hans_toggle_memory_zh")
                {
                    string action = GetStr(args, "action", "").ToLowerInvariant();
                    SendResult(id, ExecuteToggleMemoryZh(action));
                }
                else if (toolName == "hans_search_dict")
                {
                    CustomDictService.ReloadUserCustomFile();
                    string query = GetStr(args, "query", "");
                    bool onlyCustom = GetBool(args, "onlyCustom", false);
                    int page = GetInt(args, "page", 1);
                    int pageSize = GetInt(args, "pageSize", 60);
                    Dictionary<string, object> data = SearchDictionary(query, onlyCustom, page, pageSize);
                    string text = string.Format("共匹配 {0} 条（词库总计 {1} 条，自定义 {2} 条），当前第 {3} 页返回 {4} 条。",
                        data["filtered"], data["total"], data["customCount"], data["page"],
                        ((object[])data["items"]).Length);
                    SendResult(id, MakeTextResult(text, data, false));
                }
                else if (toolName == "hans_set_word")
                {
                    CustomDictService.ReloadUserCustomFile();
                    string en = GetStr(args, "en", "").Trim();
                    string zh = GetStr(args, "zh", "").Trim();
                    bool applyNow = GetBool(args, "applyNow", true);
                    if (string.IsNullOrEmpty(en))
                    {
                        SendResult(id, MakeTextResult("参数 en（英文原文）不能为空", null, true));
                        return;
                    }
                    CustomDictService.SetCustomWord(en, zh);
                    string hotMsg = applyNow ? TryPushCustomDictHot() : "（已保存，未热推送）";
                    string msg = string.Format("已保存词条「{0}」→「{1}」{2}", en, string.IsNullOrEmpty(zh) ? "(还原默认)" : zh, hotMsg);
                    Dictionary<string, object> sc = new Dictionary<string, object>();
                    sc["message"] = msg;
                    sc["en"] = en;
                    sc["zh"] = zh;
                    sc["customCount"] = CustomDictService.GetCustomCount();
                    SendResult(id, MakeTextResult(msg, sc, false));
                }
                else if (toolName == "hans_batch_set_words")
                {
                    CustomDictService.ReloadUserCustomFile();
                    object[] entries = args.ContainsKey("entries") ? (args["entries"] as object[]) : null;
                    if (entries == null)
                    {
                        System.Collections.ArrayList al = args.ContainsKey("entries") ? (args["entries"] as System.Collections.ArrayList) : null;
                        if (al != null) entries = al.ToArray();
                    }
                    if (entries == null || entries.Length == 0)
                    {
                        SendResult(id, MakeTextResult("entries 列表不能为空", null, true));
                        return;
                    }
                    int count = 0;
                    for (int i = 0; i < entries.Length; i++)
                    {
                        Dictionary<string, object> item = entries[i] as Dictionary<string, object>;
                        if (item == null) continue;
                        string en = GetStr(item, "en", "").Trim();
                        string zh = GetStr(item, "zh", "").Trim();
                        if (string.IsNullOrEmpty(en)) continue;
                        CustomDictService.SetCustomWord(en, zh);
                        count++;
                    }
                    bool applyNow = GetBool(args, "applyNow", true);
                    string hotMsg = applyNow ? TryPushCustomDictHot() : "（已保存，未热推送）";
                    string msg = string.Format("已批量更新 {0} 条词条{1}", count, hotMsg);
                    Dictionary<string, object> sc = new Dictionary<string, object>();
                    sc["message"] = msg;
                    sc["updatedCount"] = count;
                    sc["customCount"] = CustomDictService.GetCustomCount();
                    SendResult(id, MakeTextResult(msg, sc, false));
                }
                else if (toolName == "hans_reset_word")
                {
                    CustomDictService.ReloadUserCustomFile();
                    string en = GetStr(args, "en", "").Trim();
                    if (string.IsNullOrEmpty(en))
                    {
                        SendResult(id, MakeTextResult("参数 en 不能为空", null, true));
                        return;
                    }
                    bool applyNow = GetBool(args, "applyNow", true);
                    CustomDictService.ResetWord(en);
                    string hotMsg = applyNow ? TryPushCustomDictHot() : "（已还原，未热推送）";
                    string msg = string.Format("已将「{0}」还原为默认译文{1}", en, hotMsg);
                    Dictionary<string, object> sc = new Dictionary<string, object>();
                    sc["message"] = msg;
                    sc["customCount"] = CustomDictService.GetCustomCount();
                    SendResult(id, MakeTextResult(msg, sc, false));
                }
                else if (toolName == "hans_app_apply_hot")
                {
                    CustomDictService.ReloadUserCustomFile();
                    string hotErr;
                    int port = CdpMemoryInjector.DetectActivePort();
                    if (port <= 0)
                    {
                        SendResult(id, MakeTextResult("未检测到 Antigravity 调试端口（客户端可能未带调试参数启动）", null, true));
                        return;
                    }
                    bool ok = CdpMemoryInjector.PushCustomDictToClient(port, CustomDictService.GetCustomDictJson(), out hotErr);
                    if (!ok)
                    {
                        SendResult(id, MakeTextResult("热推送失败：" + hotErr, null, true));
                        return;
                    }
                    string msg = "已将 " + CustomDictService.GetCustomCount() + " 条自定义词条热推送至端口 " + port;
                    Dictionary<string, object> sc = new Dictionary<string, object>();
                    sc["message"] = msg;
                    SendResult(id, MakeTextResult(msg, sc, false));
                }
                else if (toolName == "hans_app_clear_custom")
                {
                    CustomDictService.ClearAllCustom();
                    bool applyNow = GetBool(args, "applyNow", true);
                    string hotMsg = applyNow ? TryPushCustomDictHot() : "";
                    string msg = "已清空全部自定义词条" + hotMsg;
                    Dictionary<string, object> sc = new Dictionary<string, object>();
                    sc["message"] = msg;
                    SendResult(id, MakeTextResult(msg, sc, false));
                }
                else if (toolName == "hans_app_export_dict")
                {
                    CustomDictService.ReloadUserCustomFile();
                    string json = CustomDictService.GetCustomDictJson();
                    Dictionary<string, object> sc = new Dictionary<string, object>();
                    sc["json"] = json;
                    sc["count"] = CustomDictService.GetCustomCount();
                    SendResult(id, MakeTextResult("已导出自定义词库", sc, false));
                }
                else if (toolName == "hans_app_import_dict")
                {
                    string json = GetStr(args, "json", "");
                    if (string.IsNullOrWhiteSpace(json))
                    {
                        SendResult(id, MakeTextResult("导入内容不能为空", null, true));
                        return;
                    }
                    CustomDictService.ReloadUserCustomFile();
                    bool ok = CustomDictService.ImportJson(json);
                    if (!ok)
                    {
                        SendResult(id, MakeTextResult("JSON 解析或导入失败，请检查格式", null, true));
                        return;
                    }
                    bool applyNow = GetBool(args, "applyNow", true);
                    string hotMsg = applyNow ? TryPushCustomDictHot() : "";
                    string msg = "已合并导入，当前自定义词条共 " + CustomDictService.GetCustomCount() + " 条" + hotMsg;
                    Dictionary<string, object> sc = new Dictionary<string, object>();
                    sc["message"] = msg;
                    SendResult(id, MakeTextResult(msg, sc, false));
                }
                else if (toolName == "hans_app_clean_cache")
                {
                    long cleaned = CacheCleaner.CleanCache();
                    long remain = CacheCleaner.GetCacheSize();
                    double freedMb = cleaned / (1024.0 * 1024.0);
                    string msg = string.Format("缓存清理完成，释放约 {0:F1} MB（剩余 {1:F1} MB）", freedMb, remain / (1024.0 * 1024.0));
                    Dictionary<string, object> sc = new Dictionary<string, object>();
                    sc["message"] = msg;
                    sc["cacheBytes"] = remain;
                    SendResult(id, MakeTextResult(msg, sc, false));
                }
                else if (toolName == "hans_app_launch_desktop_manager")
                {
                    bool woken = false;
                    try
                    {
                        using (EventWaitHandle evt = EventWaitHandle.OpenExisting("Global\\AntigravityHansManager_ShowWindow_Event"))
                        {
                            evt.Set();
                            woken = true;
                        }
                    }
                    catch {}

                    string msg;
                    if (woken)
                    {
                        msg = "已唤醒驻留托盘的桌面版汉化管理中心";
                    }
                    else
                    {
                        string exePath = Assembly.GetExecutingAssembly().Location;
                        ProcessStartInfo psi = new ProcessStartInfo();
                        psi.FileName = exePath;
                        psi.UseShellExecute = true;
                        psi.WorkingDirectory = Path.GetDirectoryName(exePath);
                        Process.Start(psi);
                        msg = "已启动桌面版汉化管理中心";
                    }
                    Dictionary<string, object> sc = new Dictionary<string, object>();
                    sc["message"] = msg;
                    SendResult(id, MakeTextResult(msg, sc, false));
                }
                else
                {
                    SendResult(id, MakeTextResult("未知工具：" + toolName, null, true));
                }
            }
            catch (Exception ex)
            {
                SendResult(id, MakeTextResult("执行工具失败：" + ex.Message, null, true));
            }
        }

        private static Dictionary<string, object> ExecuteToggleMemoryZh(string action)
        {
            string appPath;
            string hostVer;
            LocateAntigravity(out appPath, out hostVer);
            string asarPath = string.IsNullOrEmpty(appPath) ? "" : Path.Combine(appPath, "resources", "app.asar");
            bool isPatched = !string.IsNullOrEmpty(asarPath) && MainForm.CheckIsPatched(asarPath);
            int port = CdpMemoryInjector.DetectActivePort();

            if (isPatched && (action == "enable" || action == "disable"))
            {
                return MakeTextResult("当前为深度固化模式（已修改 app.asar），如需切回纯内存模式，请打开桌面守护端点击「恢复原版」。", null, true);
            }

            if (action == "enable")
            {
                WriteMemoryZhSetting(true);
                if (port <= 0)
                {
                    Dictionary<string, object> sc = new Dictionary<string, object>();
                    sc["message"] = "已设为开启纯内存中文，但未检测到活动调试端口（重启客户端后自动生效）";
                    sc["status"] = BuildStatusSnapshot();
                    return MakeTextResult(Convert.ToString(sc["message"]), sc, false);
                }
                string script = LoadZhEngineSnippet();
                if (string.IsNullOrEmpty(script))
                {
                    return MakeTextResult("未能读取内置汉化引擎脚本", null, true);
                }
                string err;
                bool ok = CdpMemoryInjector.InjectScript(port, script, out err, true);
                if (!ok)
                {
                    return MakeTextResult("热注汉化引擎失败：" + err, null, true);
                }
                CustomDictService.ReloadUserCustomFile();
                string dictErr;
                CdpMemoryInjector.PushCustomDictToClient(port, CustomDictService.GetCustomDictJson(), out dictErr);
                Dictionary<string, object> scOk = new Dictionary<string, object>();
                scOk["message"] = "已开启纯内存中文并完成热注入（端口 " + port + "）";
                scOk["status"] = BuildStatusSnapshot();
                return MakeTextResult(Convert.ToString(scOk["message"]), scOk, false);
            }
            else if (action == "disable")
            {
                WriteMemoryZhSetting(false);
                bool reloaded = (port > 0) && CdpMemoryInjector.ReloadPages(port);
                Dictionary<string, object> sc = new Dictionary<string, object>();
                sc["message"] = reloaded
                    ? "已停用纯内存中文并无损刷新窗口为英文原版"
                    : "已将纯内存中文设为停用（未检测到调试端口，重启后生效）";
                sc["status"] = BuildStatusSnapshot();
                return MakeTextResult(Convert.ToString(sc["message"]), sc, false);
            }
            else if (action == "reinject")
            {
                if (port <= 0) return MakeTextResult("未检测到活动调试端口，无法热注入", null, true);
                string script = LoadZhEngineSnippet();
                if (string.IsNullOrEmpty(script)) return MakeTextResult("未能读取内置汉化引擎脚本", null, true);
                string err;
                bool ok = CdpMemoryInjector.InjectScript(port, script, out err, true);
                if (!ok) return MakeTextResult("强制热注失败：" + err, null, true);
                CustomDictService.ReloadUserCustomFile();
                string dictErr;
                CdpMemoryInjector.PushCustomDictToClient(port, CustomDictService.GetCustomDictJson(), out dictErr);
                Dictionary<string, object> sc = new Dictionary<string, object>();
                sc["message"] = "已强制重新注入汉化引擎与自定义词库（端口 " + port + "）";
                sc["status"] = BuildStatusSnapshot();
                return MakeTextResult(Convert.ToString(sc["message"]), sc, false);
            }
            else if (action == "reload")
            {
                if (port <= 0) return MakeTextResult("未检测到活动调试端口，无法刷新窗口", null, true);
                bool ok = CdpMemoryInjector.ReloadPages(port);
                if (!ok) return MakeTextResult("未发现可刷新的本地渲染窗口", null, true);
                Dictionary<string, object> sc = new Dictionary<string, object>();
                sc["message"] = "已发送无损刷新指令，当前汉化开关状态保持不变";
                sc["status"] = BuildStatusSnapshot();
                return MakeTextResult(Convert.ToString(sc["message"]), sc, false);
            }
            else
            {
                return MakeTextResult("不支持的 action：" + action + "（仅支持 enable / disable / reinject / reload）", null, true);
            }
        }

        private static string TryPushCustomDictHot()
        {
            try
            {
                int port = CdpMemoryInjector.DetectActivePort();
                if (port <= 0) return "（已落盘，当前未检测到调试端口，下次启动生效）";
                string err;
                bool ok = CdpMemoryInjector.PushCustomDictToClient(port, CustomDictService.GetCustomDictJson(), out err);
                return ok ? "，已热生效" : ("（已落盘，热推未完成：" + err + "）");
            }
            catch (Exception ex)
            {
                return "（已落盘，热推异常：" + ex.Message + "）";
            }
        }

        private static Dictionary<string, object> SearchDictionary(string query, bool onlyCustom, int page, int pageSize)
        {
            if (page < 1) page = 1;
            if (pageSize < 1) pageSize = 60;
            if (pageSize > 200) pageSize = 200;

            string kw = (query ?? "").Trim().ToLowerInvariant();
            List<DictEntry> all = CustomDictService.GetAllEntries();
            List<DictEntry> matched = new List<DictEntry>();

            for (int i = 0; i < all.Count; i++)
            {
                DictEntry e = all[i];
                if (onlyCustom && !e.IsCustom) continue;
                if (!string.IsNullOrEmpty(kw))
                {
                    bool hitEn = e.English != null && e.English.ToLowerInvariant().IndexOf(kw, StringComparison.Ordinal) >= 0;
                    bool hitDef = e.DefaultZh != null && e.DefaultZh.ToLowerInvariant().IndexOf(kw, StringComparison.Ordinal) >= 0;
                    bool hitCus = e.CustomZh != null && e.CustomZh.ToLowerInvariant().IndexOf(kw, StringComparison.Ordinal) >= 0;
                    if (!hitEn && !hitDef && !hitCus) continue;
                }
                matched.Add(e);
            }

            int totalPages = Math.Max(1, (int)Math.Ceiling(matched.Count / (double)pageSize));
            if (page > totalPages) page = totalPages;

            int start = (page - 1) * pageSize;
            int count = Math.Min(pageSize, Math.Max(0, matched.Count - start));
            List<object> pageItems = new List<object>(count);
            for (int i = 0; i < count; i++)
            {
                DictEntry e = matched[start + i];
                Dictionary<string, object> row = new Dictionary<string, object>();
                row["en"] = e.English;
                row["defaultZh"] = e.DefaultZh;
                row["customZh"] = e.IsCustom ? e.CustomZh : "";
                row["activeZh"] = e.ActiveZh;
                row["isCustom"] = e.IsCustom;
                pageItems.Add(row);
            }

            Dictionary<string, object> result = new Dictionary<string, object>();
            result["total"] = all.Count;
            result["customCount"] = CustomDictService.GetCustomCount();
            result["filtered"] = matched.Count;
            result["page"] = page;
            result["pageSize"] = pageSize;
            result["items"] = pageItems.ToArray();
            return result;
        }

        private static string GetSettingsPath()
        {
            string appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
            return Path.Combine(appData, "Antigravity", "zh_settings.json");
        }

        private static bool ReadMemoryZhSetting()
        {
            try
            {
                string cfgPath = GetSettingsPath();
                if (!File.Exists(cfgPath)) return true;
                string content = File.ReadAllText(cfgPath, Encoding.UTF8);
                Match m = Regex.Match(content, @"[""']memory_zh_enabled[""']\s*:\s*(true|false)", RegexOptions.IgnoreCase);
                if (m.Success) return m.Groups[1].Value.Equals("true", StringComparison.OrdinalIgnoreCase);
            }
            catch {}
            return true;
        }

        private static void WriteMemoryZhSetting(bool enabled)
        {
            try
            {
                string cfgPath = GetSettingsPath();
                string dir = Path.GetDirectoryName(cfgPath);
                if (!Directory.Exists(dir)) Directory.CreateDirectory(dir);

                Dictionary<string, object> map = new Dictionary<string, object>();
                if (File.Exists(cfgPath))
                {
                    try
                    {
                        string existing = File.ReadAllText(cfgPath, Encoding.UTF8);
                        Dictionary<string, object> parsed = serializer.DeserializeObject(existing) as Dictionary<string, object>;
                        if (parsed != null) map = parsed;
                    }
                    catch {}
                }
                map["memory_zh_enabled"] = enabled;

                StringBuilder sb = new StringBuilder();
                sb.AppendLine("{");
                int idx = 0;
                foreach (var kvp in map)
                {
                    sb.Append("  ");
                    sb.Append(CdpMemoryInjector.ToJsonString(kvp.Key));
                    sb.Append(": ");
                    if (kvp.Value is bool)
                    {
                        sb.Append(((bool)kvp.Value) ? "true" : "false");
                    }
                    else
                    {
                        sb.Append(serializer.Serialize(kvp.Value));
                    }
                    if (idx < map.Count - 1) sb.Append(",");
                    sb.AppendLine();
                    idx++;
                }
                sb.Append("}");
                File.WriteAllText(cfgPath, sb.ToString(), new UTF8Encoding(false));
            }
            catch (Exception ex)
            {
                LogErr("保存 zh_settings.json 失败: " + ex.Message);
            }
        }

        private static bool CheckAutoHealRegistry()
        {
            try
            {
                using (RegistryKey key = Registry.CurrentUser.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Run", false))
                {
                    if (key != null)
                    {
                        return key.GetValue("AntigravityYunlingTray") != null || key.GetValue("AntigravityAutoHeal") != null;
                    }
                }
            }
            catch {}
            return false;
        }

        private static void LocateAntigravity(out string appPath, out string hostVersion)
        {
            appPath = "";
            hostVersion = "";
            try
            {
                string localApp = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
                string candidate = Path.Combine(localApp, "Programs", "antigravity");
                if (Directory.Exists(candidate))
                {
                    appPath = candidate;
                }
                else
                {
                    string candidate2 = Path.Combine(localApp, "antigravity");
                    if (Directory.Exists(candidate2)) appPath = candidate2;
                }

                if (!string.IsNullOrEmpty(appPath))
                {
                    string exe = Path.Combine(appPath, "Antigravity.exe");
                    if (File.Exists(exe))
                    {
                        FileVersionInfo vi = FileVersionInfo.GetVersionInfo(exe);
                        hostVersion = vi.ProductVersion ?? vi.FileVersion ?? "";
                    }
                }
            }
            catch {}
        }

        private static Dictionary<string, object> BuildStatusSnapshot()
        {
            string appPath;
            string hostVer;
            LocateAntigravity(out appPath, out hostVer);
            string asarPath = string.IsNullOrEmpty(appPath) ? "" : Path.Combine(appPath, "resources", "app.asar");
            bool isPatched = !string.IsNullOrEmpty(asarPath) && MainForm.CheckIsPatched(asarPath);

            bool isRunning = false;
            try
            {
                Process[] procs = Process.GetProcessesByName("Antigravity");
                isRunning = procs != null && procs.Length > 0;
            }
            catch {}

            int cdpPort = isRunning ? CdpMemoryInjector.DetectActivePort() : 0;
            long cacheBytes = 0;
            try { cacheBytes = CacheCleaner.GetCacheSize(); } catch {}

            Dictionary<string, object> status = new Dictionary<string, object>();
            status["appVersion"] = MainForm.APP_VERSION;
            status["engineRev"] = cachedEngineRev;
            status["appPath"] = appPath;
            status["hostVersion"] = hostVer;
            status["isPatched"] = isPatched;
            status["isRunning"] = isRunning;
            status["cdpPort"] = cdpPort;
            status["memoryZhEnabled"] = ReadMemoryZhSetting();
            status["autoHealEnabled"] = CheckAutoHealRegistry();
            status["cacheBytes"] = cacheBytes;
            status["dictTotal"] = CustomDictService.GetAllEntries().Count;
            status["dictCustomCount"] = CustomDictService.GetCustomCount();
            status["dictConfigPath"] = CustomDictService.GetConfigFilePath();
            status["settingsPath"] = GetSettingsPath();
            status["pluginDir"] = SidebarPluginInstaller.GetPluginDir();
            status["pluginInstalled"] = SidebarPluginInstaller.IsInstalled();
            return status;
        }

        private static string LoadZhEngineSnippet()
        {
            string snippet = MainForm.ExtractEmbeddedString("zh_engine_snippet_js");
            if (string.IsNullOrEmpty(snippet))
            {
                string localJs = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "resources", "zh_engine_snippet.js");
                if (File.Exists(localJs)) snippet = File.ReadAllText(localJs, Encoding.UTF8);
            }
            return snippet;
        }

        private static string LoadAppHtml()
        {
            try
            {
                string overridePath = Environment.GetEnvironmentVariable("HANS_APP_HTML");
                if (!string.IsNullOrEmpty(overridePath) && File.Exists(overridePath))
                {
                    return File.ReadAllText(overridePath, Encoding.UTF8);
                }
            }
            catch {}
            string embedded = MainForm.ExtractEmbeddedString("mcp_app_html");
            if (!string.IsNullOrEmpty(embedded)) return embedded;
            string localHtml = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "resources", "mcp_app.html");
            if (File.Exists(localHtml)) return File.ReadAllText(localHtml, Encoding.UTF8);
            return "";
        }
    }
}
