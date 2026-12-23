@echo off
chcp 936 >nul 2>&1
title Antigravity 汉化小工具 一键脱机编译脚本
echo =======================================================
echo   Antigravity 汉化管理小工具 原生脱机编译流水线
echo   100% 原生零依赖 · 系统自带 csc.exe 极速编译
echo   双栖模式：单文件桌面 GUI + 原生侧边栏 MCP App
echo =======================================================
echo.

set CSC=C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe

if not exist "%CSC%" (
    echo [错误] 未在系统中检测到 .NET Framework 4.0/4.8 编译器
    echo %CSC%
    pause
    exit /b 1
)

echo [1/3] 校验依赖资源文件...
if not exist "resources\app.ico" (
    echo [错误] 未找到 resources\app.ico 图标文件！
    pause
    exit /b 1
)
if not exist "resources\zh_engine_snippet.js" (
    echo [错误] 未找到 resources\zh_engine_snippet.js 汉化引擎脚本！
    pause
    exit /b 1
)
if not exist "resources\sponsor_qr.png" (
    echo [错误] 未找到 resources\sponsor_qr.png 微信赞赏码！
    pause
    exit /b 1
)
if not exist "resources\app.asar.patched" (
    echo [错误] 未找到 resources\app.asar.patched 深度补丁归档！
    pause
    exit /b 1
)
if not exist "resources\app.asar.official_backup" (
    echo [错误] 未找到 resources\app.asar.official_backup 官方备份归档！
    pause
    exit /b 1
)
if not exist "resources\mcp_app.html" (
    echo [错误] 未找到 resources\mcp_app.html 侧边栏单文件界面！
    pause
    exit /b 1
)
if not exist "resources\plugin_logo.svg" (
    echo [错误] 未找到 resources\plugin_logo.svg 侧边栏矢量图标！
    pause
    exit /b 1
)
if not exist "src\ToolWindow.cs" (
    echo [错误] 未找到 src\ToolWindow.cs 源码！
    pause
    exit /b 1
)
if not exist "src\McpServer.cs" (
    echo [错误] 未找到 src\McpServer.cs MCP 服务端源码！
    pause
    exit /b 1
)

echo [2/3] 正在调用 csc.exe 编译生成单文件可执行程序...
if exist "Antigravity-Hans-Manager.exe" del /f /q "Antigravity-Hans-Manager.exe" >nul 2>&1

"%CSC%" /target:winexe /platform:anycpu /optimize+ /codepage:65001 /utf8output /reference:System.Web.Extensions.dll /win32icon:resources\app.ico /resource:resources\app.asar.patched,core_patched_asar /resource:resources\app.asar.official_backup,core_official_backup /resource:resources\zh_engine_snippet.js,zh_engine_snippet_js /resource:resources\sponsor_qr.png,sponsor_qr_png /resource:resources\mcp_app.html,mcp_app_html /resource:resources\plugin_logo.svg,plugin_logo_svg /out:Antigravity-Hans-Manager.exe src\ToolWindow.cs src\McpServer.cs

if errorlevel 1 (
    echo.
    echo [失败] 编译失败，请检查报错日志！
    pause
    exit /b 1
)

echo.
echo [3/3] 编译成功！
echo 输出文件: %~dp0Antigravity-Hans-Manager.exe
echo.
pause