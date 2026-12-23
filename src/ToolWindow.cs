using System.Collections.Generic;
using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.IO;
using System.Net;
using System.Net.WebSockets;
using System.Reflection;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Win32;
using System.Runtime.InteropServices;

namespace AntigravityHansManager
{
    internal static class Program
    {
        [DllImport("user32.dll")]
        private static extern bool SetForegroundWindow(IntPtr hWnd);
        [DllImport("user32.dll")]
        private static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
        private const int SW_RESTORE = 9;

        [STAThread]
        private static void Main(string[] args)
        {
            if (args != null && args.Length > 0)
            {
                for (int i = 0; i < args.Length; i++)
                {
                    if (string.Equals(args[i], "--mcp", StringComparison.OrdinalIgnoreCase))
                    {
                        HansMcpServer.Run(args);
                        return;
                    }
                }
            }

            Application.SetUnhandledExceptionMode(UnhandledExceptionMode.CatchException);
            Application.ThreadException += (s, e) => {
                MessageBox.Show("程序发生异常: " + (e.Exception != null ? e.Exception.Message : "未知错误"), "提示", MessageBoxButtons.OK, MessageBoxIcon.Error);
            };
            AppDomain.CurrentDomain.UnhandledException += (s, e) => {
                MessageBox.Show("程序发生异常: " + (e.ExceptionObject != null ? e.ExceptionObject.ToString() : "未知错误"), "提示", MessageBoxButtons.OK, MessageBoxIcon.Error);
            };
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            bool startInTray = false;
            if (args != null && args.Length > 0)
            {
                for (int i = 0; i < args.Length; i++)
                {
                    if (string.Equals(args[i], "/auto-heal", StringComparison.OrdinalIgnoreCase))
                    {
                        MainForm.RunSilentHeal();
                        return;
                    }
                    if (string.Equals(args[i], "/tray", StringComparison.OrdinalIgnoreCase))
                    {
                        startInTray = true;
                    }
                }
            }

            bool isFirstInstance;
            using (Mutex mutex = new Mutex(true, "Global\\AntigravityHansManager_SingleInstance_Mutex", out isFirstInstance))
            {
                if (!isFirstInstance)
                {
                    // 优先触发跨进程命名事件唤醒已驻留系统托盘的实例主窗口
                    try
                    {
                        using (EventWaitHandle showEvt = EventWaitHandle.OpenExisting("Global\\AntigravityHansManager_ShowWindow_Event"))
                        {
                            showEvt.Set();
                            return;
                        }
                    }
                    catch {}

                    try
                    {
                        Process current = Process.GetCurrentProcess();
                        foreach (Process p in Process.GetProcessesByName(current.ProcessName))
                        {
                            if (p.Id != current.Id && p.MainWindowHandle != IntPtr.Zero)
                            {
                                ShowWindow(p.MainWindowHandle, SW_RESTORE);
                                SetForegroundWindow(p.MainWindowHandle);
                                break;
                            }
                        }
                    }
                    catch {}
                    return;
                }

                try
                {
                    Application.Run(new MainForm(startInTray));
                }
                catch (Exception ex)
                {
                    MessageBox.Show("程序启动错误: " + ex.Message, "提示", MessageBoxButtons.OK, MessageBoxIcon.Error);
                }
            }
        }
    }

    public class M3Card : Panel
    {
        public int CornerRadius { get; set; }
        public Color CardBackColor { get; set; }
        public Color CardBottomColor { get; set; }
        public Color BorderColor { get; set; }
        public Color TopHighlightColor { get; set; }
        public Color AccentColor { get; set; }

        public M3Card()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.ResizeRedraw, true);
            DoubleBuffered = true;
            CornerRadius = 12;
            CardBackColor = Color.FromArgb(23, 23, 28);
            CardBottomColor = Color.FromArgb(23, 23, 28);
            BorderColor = Color.FromArgb(45, 45, 52);
            TopHighlightColor = Color.Transparent;
            AccentColor = Color.Transparent;
            BackColor = Color.FromArgb(11, 11, 14);
        }

        protected override void OnControlAdded(ControlEventArgs e)
        {
            base.OnControlAdded(e);
            if (e.Control != null && (e.Control is Label))
            {
                e.Control.BackColor = Color.Transparent;
            }
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            base.OnPaint(e);
            try
            {
                if (Width <= 4 || Height <= 4) return;
                Graphics g = e.Graphics;
                g.SmoothingMode = SmoothingMode.AntiAlias;
                g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                Rectangle rect = new Rectangle(0, 0, Width - 1, Height - 1);
                using (GraphicsPath path = CreateRoundedRectanglePath(rect, CornerRadius))
                {
                    if (path != null)
                    {
                        if (CardBackColor == CardBottomColor)
                        {
                            using (SolidBrush sb = new SolidBrush(CardBackColor))
                            {
                                g.FillPath(sb, path);
                            }
                        }
                        else
                        {
                            using (LinearGradientBrush lgb = new LinearGradientBrush(rect, CardBackColor, CardBottomColor, LinearGradientMode.Vertical))
                            {
                                g.FillPath(lgb, path);
                            }
                        }
                        if (BorderColor != Color.Transparent)
                        {
                            using (Pen pen = new Pen(BorderColor, 1f))
                            {
                                g.DrawPath(pen, path);
                            }
                        }
                        if (TopHighlightColor != Color.Transparent)
                        {
                            using (Pen hiPen = new Pen(Color.FromArgb(55, TopHighlightColor), 1f))
                            {
                                g.DrawLine(hiPen, CornerRadius, 1, Width - 1 - CornerRadius, 1);
                            }
                        }
                    }
                }
            }
            catch {}
        }

        public static void PaintAlignedHostBackground(Control ctrl, Graphics g)
        {
            if (ctrl == null || g == null) return;
            Control parent = ctrl.Parent;
            if (parent is M3Card)
            {
                M3Card card = (M3Card)parent;
                if (card.CardBackColor == card.CardBottomColor)
                {
                    using (SolidBrush sb = new SolidBrush(card.CardBackColor))
                    {
                        g.FillRectangle(sb, 0, 0, ctrl.Width, ctrl.Height);
                    }
                }
                else
                {
                    Rectangle gradRect = new Rectangle(-ctrl.Left, -ctrl.Top, Math.Max(card.Width - 1, 1), Math.Max(card.Height - 1, 1));
                    using (LinearGradientBrush bg = new LinearGradientBrush(gradRect, card.CardBackColor, card.CardBottomColor, LinearGradientMode.Vertical))
                    {
                        g.FillRectangle(bg, 0, 0, ctrl.Width, ctrl.Height);
                    }
                }
            }
            else
            {
                Color c = (parent != null && parent.BackColor != Color.Transparent) ? parent.BackColor : Color.FromArgb(11, 11, 14);
                using (SolidBrush sb = new SolidBrush(c))
                {
                    g.FillRectangle(sb, 0, 0, ctrl.Width, ctrl.Height);
                }
            }
        }

        public static GraphicsPath CreateRoundedRectanglePath(Rectangle rect, int radius)
        {
            GraphicsPath path = new GraphicsPath();
            if (rect.Width <= 4 || rect.Height <= 4)
            {
                path.AddRectangle(rect);
                return path;
            }
            int d = radius * 2;
            if (d > rect.Width) d = rect.Width;
            if (d > rect.Height) d = rect.Height;
            if (d <= 0) d = 2;
            path.AddArc(rect.X, rect.Y, d, d, 180, 90);
            path.AddArc(rect.Right - d, rect.Y, d, d, 270, 90);
            path.AddArc(rect.Right - d, rect.Bottom - d, d, d, 0, 90);
            path.AddArc(rect.X, rect.Bottom - d, d, d, 90, 90);
            path.CloseFigure();
            return path;
        }
    }

    public class AntigravityLogoBox : Control
    {
        public AntigravityLogoBox()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer, true);
            DoubleBuffered = true;
            Size = new Size(36, 36);
            BackColor = Color.FromArgb(18, 18, 22);
        }

        protected override void OnPaintBackground(PaintEventArgs pevent)
        {
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            try
            {
                Graphics g = e.Graphics;
                g.SmoothingMode = SmoothingMode.AntiAlias;
                g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                M3Card.PaintAlignedHostBackground(this, g);
                Rectangle boxRect = new Rectangle(0, 0, Width - 1, Height - 1);
                using (GraphicsPath bgPath = M3Card.CreateRoundedRectanglePath(boxRect, 9))
                {
                    using (SolidBrush bgBrush = new SolidBrush(Color.FromArgb(28, 28, 35)))
                    {
                        g.FillPath(bgBrush, bgPath);
                    }
                    using (Pen rimPen = new Pen(Color.FromArgb(52, 52, 62), 1f))
                    {
                        g.DrawPath(rimPen, bgPath);
                    }
                }
                // 还原 Antigravity 官方流线圆弧 A 徽标 (viewBox 180x180)
                float pad = 5f;
                float s = (Math.Min(Width, Height) - pad * 2f) / 180f;
                float ox = (Width - 180f * s) / 2f;
                float oy = (Height - 180f * s) / 2f;
                using (GraphicsPath iconPath = new GraphicsPath())
                {
                    iconPath.AddBezier(
                        ox + 144.248f * s, oy + 149.062f * s,
                        ox + 151.748f * s, oy + 154.688f * s,
                        ox + 162.998f * s, oy + 150.938f * s,
                        ox + 152.685f * s, oy + 140.625f * s);
                    iconPath.AddBezier(
                        ox + 152.685f * s, oy + 140.625f * s,
                        ox + 121.748f * s, oy + 110.625f * s,
                        ox + 128.310f * s, oy + 28.125f * s,
                        ox + 89.873f * s, oy + 28.125f * s);
                    iconPath.AddBezier(
                        ox + 89.873f * s, oy + 28.125f * s,
                        ox + 51.435f * s, oy + 28.125f * s,
                        ox + 57.998f * s, oy + 110.625f * s,
                        ox + 27.060f * s, oy + 140.625f * s);
                    iconPath.AddBezier(
                        ox + 27.060f * s, oy + 140.625f * s,
                        ox + 15.810f * s, oy + 151.875f * s,
                        ox + 27.998f * s, oy + 154.688f * s,
                        ox + 35.498f * s, oy + 149.062f * s);
                    iconPath.AddBezier(
                        ox + 35.498f * s, oy + 149.062f * s,
                        ox + 64.560f * s, oy + 129.375f * s,
                        ox + 62.685f * s, oy + 94.688f * s,
                        ox + 89.873f * s, oy + 94.688f * s);
                    iconPath.AddBezier(
                        ox + 89.873f * s, oy + 94.688f * s,
                        ox + 117.060f * s, oy + 94.688f * s,
                        ox + 115.185f * s, oy + 129.375f * s,
                        ox + 144.248f * s, oy + 149.062f * s);
                    iconPath.CloseFigure();
                    using (SolidBrush wb = new SolidBrush(Color.FromArgb(245, 245, 247)))
                    {
                        g.FillPath(wb, iconPath);
                    }
                }
            }
            catch {}
        }
    }

    public class M3ToggleSwitch : Control
    {
        private bool isChecked = false;
        private bool isHovered = false;
        public event EventHandler CheckedChanged;

        public bool Checked
        {
            get { return isChecked; }
            set
            {
                if (isChecked != value)
                {
                    isChecked = value;
                    Invalidate();
                    if (CheckedChanged != null) CheckedChanged(this, EventArgs.Empty);
                }
            }
        }

        public M3ToggleSwitch()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer, true);
            DoubleBuffered = true;
            Size = new Size(40, 22);
            Cursor = Cursors.Hand;
            BackColor = Color.FromArgb(23, 23, 28);
        }

        protected override void OnPaintBackground(PaintEventArgs pevent)
        {
        }

        protected override void OnMouseEnter(EventArgs e) { isHovered = true; Invalidate(); base.OnMouseEnter(e); }
        protected override void OnMouseLeave(EventArgs e) { isHovered = false; Invalidate(); base.OnMouseLeave(e); }
        protected override void OnClick(EventArgs e)
        {
            Checked = !Checked;
            base.OnClick(e);
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            try
            {
                Graphics g = e.Graphics;
                g.SmoothingMode = SmoothingMode.AntiAlias;
                g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                M3Card.PaintAlignedHostBackground(this, g);
                Rectangle track = new Rectangle(1, 1, Width - 3, Height - 3);
                int r = track.Height / 2;
                using (GraphicsPath tp = M3Card.CreateRoundedRectanglePath(track, r))
                {
                    if (isChecked)
                    {
                        Color bg = isHovered ? Color.FromArgb(61, 127, 240) : Color.FromArgb(47, 113, 227);
                        using (SolidBrush tb = new SolidBrush(bg))
                        {
                            g.FillPath(tb, tp);
                        }
                    }
                    else
                    {
                        Color bg = isHovered ? Color.FromArgb(52, 52, 62) : Color.FromArgb(39, 39, 47);
                        using (SolidBrush tb = new SolidBrush(bg))
                        {
                            g.FillPath(tb, tp);
                        }
                        using (Pen pen = new Pen(Color.FromArgb(62, 62, 74), 1f))
                        {
                            g.DrawPath(pen, tp);
                        }
                    }
                }
                int knobSize = track.Height - 6;
                int knobX = isChecked ? (track.Right - knobSize - 3) : (track.Left + 3);
                int knobY = track.Top + 3;
                using (SolidBrush kb = new SolidBrush(isChecked ? Color.White : Color.FromArgb(182, 183, 192)))
                {
                    g.FillEllipse(kb, knobX, knobY, knobSize, knobSize);
                }
            }
            catch {}
        }
    }

    public class M3Button : Control
    {
        public bool IsPrimary { get; set; }
        public bool IsAccent { get; set; }
        public bool IsDanger { get; set; }
        public bool IsSelected { get; set; }
        public bool IsSegmentedTab { get; set; }
        public bool IsSidebarNav { get; set; }
        public int NavIconType { get; set; }
        public int CornerRadius { get; set; }
        private bool isHovered = false;
        private bool isPressed = false;

        public M3Button()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.Selectable, true);
            DoubleBuffered = true;
            TabStop = false;
            CornerRadius = 8;
            Cursor = Cursors.Hand;
            Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Bold);
            BackColor = Color.FromArgb(23, 23, 28);
        }

        protected override void OnPaintBackground(PaintEventArgs pevent)
        {
        }

        protected override void OnTextChanged(EventArgs e)
        {
            base.OnTextChanged(e);
            Invalidate();
        }

        protected override void OnEnabledChanged(EventArgs e)
        {
            base.OnEnabledChanged(e);
            Invalidate();
        }

        protected override void OnMouseEnter(EventArgs e) { isHovered = true; Invalidate(); base.OnMouseEnter(e); }
        protected override void OnMouseLeave(EventArgs e) { isHovered = false; isPressed = false; Invalidate(); base.OnMouseLeave(e); }
        protected override void OnMouseDown(MouseEventArgs mevent)
        {
            if (mevent.Button == MouseButtons.Left) { isPressed = true; Invalidate(); }
            base.OnMouseDown(mevent);
        }
        protected override void OnMouseUp(MouseEventArgs mevent)
        {
            if (isPressed) { isPressed = false; Invalidate(); }
            base.OnMouseUp(mevent);
        }

        private void DrawSidebarIcon(Graphics g, int x, int cy, Color col)
        {
            using (Pen p = new Pen(col, 1.4f))
            {
                p.StartCap = LineCap.Round;
                p.EndCap = LineCap.Round;
                if (NavIconType == 1)
                {
                    // 汉化控制：极简三行滑块图标
                    g.DrawLine(p, x, cy - 4, x + 12, cy - 4);
                    g.DrawLine(p, x, cy, x + 12, cy);
                    g.DrawLine(p, x, cy + 4, x + 12, cy + 4);
                    using (SolidBrush b = new SolidBrush(col))
                    {
                        g.FillEllipse(b, x + 7.5f, cy - 6f, 4f, 4f);
                        g.FillEllipse(b, x + 2.5f, cy - 2f, 4f, 4f);
                        g.FillEllipse(b, x + 7.5f, cy + 2f, 4f, 4f);
                    }
                }
                else if (NavIconType == 2)
                {
                    // 词条自定义：文档卡片列表图标
                    using (GraphicsPath rp = M3Card.CreateRoundedRectanglePath(new Rectangle(x, cy - 6, 12, 12), 2))
                    {
                        g.DrawPath(p, rp);
                    }
                    g.DrawLine(p, x + 3, cy - 2, x + 9, cy - 2);
                    g.DrawLine(p, x + 3, cy + 1, x + 9, cy + 1);
                    g.DrawLine(p, x + 3, cy + 4, x + 7, cy + 4);
                }
                else if (NavIconType == 3)
                {
                    // 关于与支持：极简信息圆环图标
                    g.DrawEllipse(p, x, cy - 6, 12, 12);
                    using (SolidBrush b = new SolidBrush(col))
                    {
                        g.FillEllipse(b, x + 5.1f, cy - 3.6f, 2f, 2f);
                    }
                    g.DrawLine(p, x + 6, cy - 0.5f, x + 6, cy + 3.5f);
                }
            }
        }

        protected override void OnPaint(PaintEventArgs pevent)
        {
            try
            {
                if (Width <= 4 || Height <= 4) return;
                Graphics g = pevent.Graphics;
                g.SmoothingMode = SmoothingMode.AntiAlias;
                g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                M3Card.PaintAlignedHostBackground(this, g);
                Rectangle rect = new Rectangle(0, 0, Width - 1, Height - 1);

                Color bg = Color.Transparent;
                Color fg;
                Color border = Color.Transparent;

                if (IsSidebarNav)
                {
                    if (IsSelected)
                    {
                        bg = Color.FromArgb(35, 35, 43);
                        border = Color.FromArgb(49, 49, 59);
                        fg = Color.FromArgb(255, 255, 255);
                    }
                    else if (isPressed)
                    {
                        bg = Color.FromArgb(30, 30, 38);
                        fg = Color.FromArgb(236, 236, 240);
                    }
                    else if (isHovered)
                    {
                        bg = Color.FromArgb(26, 26, 33);
                        fg = Color.FromArgb(236, 236, 240);
                    }
                    else
                    {
                        fg = Color.FromArgb(168, 169, 178);
                    }

                    using (GraphicsPath path = M3Card.CreateRoundedRectanglePath(rect, CornerRadius))
                    {
                        if (path != null)
                        {
                            if (bg != Color.Transparent)
                            {
                                using (SolidBrush sb = new SolidBrush(bg)) { g.FillPath(sb, path); }
                            }
                            if (border != Color.Transparent)
                            {
                                using (Pen pen = new Pen(border, 1f)) { g.DrawPath(pen, path); }
                            }
                        }
                    }

                    Color iconCol = IsSelected ? Color.FromArgb(245, 245, 247) : (isHovered ? Color.FromArgb(210, 211, 220) : Color.FromArgb(136, 137, 144));
                    DrawSidebarIcon(g, 13, Height / 2, iconCol);
                    Rectangle textRect = new Rectangle(35, 0, Width - 42, Height);
                    TextRenderer.DrawText(g, Text, Font, textRect, fg, TextFormatFlags.Left | TextFormatFlags.VerticalCenter | TextFormatFlags.EndEllipsis);
                    return;
                }

                if (!Enabled)
                {
                    fg = Color.FromArgb(108, 109, 118);
                    bg = Color.FromArgb(28, 28, 34);
                    border = Color.FromArgb(40, 40, 48);
                }
                else if (IsPrimary || IsAccent)
                {
                    fg = Color.FromArgb(255, 255, 255);
                    if (isPressed)
                    {
                        bg = Color.FromArgb(37, 94, 196);
                        border = Color.FromArgb(56, 114, 214);
                    }
                    else if (isHovered)
                    {
                        bg = Color.FromArgb(61, 127, 240);
                        border = Color.FromArgb(88, 148, 246);
                    }
                    else
                    {
                        bg = Color.FromArgb(47, 113, 227);
                        border = Color.FromArgb(66, 128, 235);
                    }
                }
                else if (IsDanger)
                {
                    fg = Color.FromArgb(243, 174, 174);
                    if (isPressed)
                    {
                        bg = Color.FromArgb(50, 24, 26);
                        border = Color.FromArgb(130, 46, 50);
                    }
                    else if (isHovered)
                    {
                        bg = Color.FromArgb(58, 28, 31);
                        border = Color.FromArgb(156, 56, 60);
                    }
                    else
                    {
                        bg = Color.FromArgb(42, 23, 25);
                        border = Color.FromArgb(117, 39, 39);
                    }
                }
                else if (IsSelected)
                {
                    fg = Color.FromArgb(255, 255, 255);
                    bg = Color.FromArgb(36, 36, 44);
                    border = Color.FromArgb(58, 58, 70);
                }
                else
                {
                    fg = Color.FromArgb(232, 233, 238);
                    if (isPressed)
                    {
                        bg = Color.FromArgb(32, 32, 39);
                        border = Color.FromArgb(52, 52, 62);
                    }
                    else if (isHovered)
                    {
                        bg = Color.FromArgb(48, 48, 57);
                        border = Color.FromArgb(68, 68, 80);
                    }
                    else if (IsSegmentedTab)
                    {
                        fg = Color.FromArgb(168, 169, 178);
                        bg = Color.Transparent;
                        border = Color.Transparent;
                    }
                    else
                    {
                        bg = Color.FromArgb(38, 38, 45);
                        border = Color.FromArgb(56, 56, 66);
                    }
                }

                using (GraphicsPath path = M3Card.CreateRoundedRectanglePath(rect, CornerRadius))
                {
                    if (path != null)
                    {
                        if (bg != Color.Transparent)
                        {
                            using (SolidBrush sb = new SolidBrush(bg))
                            {
                                g.FillPath(sb, path);
                            }
                        }
                        if (border != Color.Transparent)
                        {
                            using (Pen pen = new Pen(border, 1f))
                            {
                                g.DrawPath(pen, path);
                            }
                        }
                    }
                }

                TextRenderer.DrawText(g, Text, Font, rect, fg, TextFormatFlags.HorizontalCenter | TextFormatFlags.VerticalCenter | TextFormatFlags.EndEllipsis);
            }
            catch {}
        }
    }

    public class M3PillBadge : Control
    {
        public bool IsSuccess { get; set; }
        public bool IsWarning { get; set; }
        public bool IsSafeMode { get; set; }
        public string BadgeText { get; set; }

        public M3PillBadge()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer, true);
            DoubleBuffered = true;
            BadgeText = "正在检测";
            Font = new Font("Microsoft YaHei UI", 8.2f, FontStyle.Bold);
            Size = new Size(192, 30);
            BackColor = Color.FromArgb(18, 18, 22);
        }

        protected override void OnPaintBackground(PaintEventArgs pevent)
        {
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            try
            {
                if (Width <= 4 || Height <= 4) return;
                Graphics g = e.Graphics;
                g.SmoothingMode = SmoothingMode.AntiAlias;
                g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                M3Card.PaintAlignedHostBackground(this, g);
                Rectangle rect = new Rectangle(0, 0, Width - 1, Height - 1);

                Color bg;
                Color border;
                Color textCol;
                Color dotColor;

                if (IsSafeMode)
                {
                    bg = Color.FromArgb(22, 34, 24);
                    border = Color.FromArgb(64, 98, 51);
                    textCol = Color.FromArgb(176, 210, 163);
                    dotColor = Color.FromArgb(122, 174, 102);
                }
                else if (IsSuccess)
                {
                    bg = Color.FromArgb(20, 31, 52);
                    border = Color.FromArgb(47, 113, 227);
                    textCol = Color.FromArgb(156, 190, 221);
                    dotColor = Color.FromArgb(106, 159, 203);
                }
                else if (IsWarning)
                {
                    bg = Color.FromArgb(42, 36, 18);
                    border = Color.FromArgb(115, 95, 34);
                    textCol = Color.FromArgb(243, 201, 73);
                    dotColor = Color.FromArgb(243, 201, 73);
                }
                else
                {
                    bg = Color.FromArgb(26, 26, 32);
                    border = Color.FromArgb(48, 48, 56);
                    textCol = Color.FromArgb(188, 189, 198);
                    dotColor = Color.FromArgb(136, 137, 144);
                }

                using (GraphicsPath path = M3Card.CreateRoundedRectanglePath(rect, 8))
                {
                    if (path != null)
                    {
                        using (SolidBrush brush = new SolidBrush(bg))
                        {
                            g.FillPath(brush, path);
                        }
                        using (Pen pen = new Pen(border, 1f))
                        {
                            g.DrawPath(pen, path);
                        }
                    }
                }

                int dotX = 14;
                int dotY = Height / 2;
                using (SolidBrush haloBrush = new SolidBrush(Color.FromArgb(50, dotColor)))
                {
                    g.FillEllipse(haloBrush, dotX - 5, dotY - 5, 10, 10);
                }
                using (SolidBrush dotBrush = new SolidBrush(dotColor))
                {
                    g.FillEllipse(dotBrush, dotX - 3, dotY - 3, 6, 6);
                }

                Rectangle textRect = new Rectangle(24, 0, Width - 28, Height);
                TextRenderer.DrawText(g, BadgeText, Font, textRect, textCol, TextFormatFlags.Left | TextFormatFlags.VerticalCenter | TextFormatFlags.EndEllipsis);
            }
            catch {}
        }
    }

    public class M3LinearProgressBar : Control
    {
        private System.Windows.Forms.Timer animTimer;
        private int offset = 0;
        private bool isRunning = false;

        public M3LinearProgressBar()
        {
            DoubleBuffered = true;
            Height = 2;
            BackColor = Color.FromArgb(18, 18, 22);
            animTimer = new System.Windows.Forms.Timer();
            animTimer.Interval = 16;
            animTimer.Tick += (s, e) =>
            {
                try
                {
                    offset = (offset + 10) % (Math.Max(Width, 1) + 180);
                    Invalidate();
                }
                catch {}
            };
        }

        public void Start()
        {
            isRunning = true;
            offset = 0;
            Visible = true;
            BringToFront();
            if (animTimer != null) animTimer.Start();
        }

        public void Stop()
        {
            isRunning = false;
            if (animTimer != null) animTimer.Stop();
            Visible = false;
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing && animTimer != null)
            {
                animTimer.Stop();
                animTimer.Dispose();
                animTimer = null;
            }
            base.Dispose(disposing);
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            base.OnPaint(e);
            try
            {
                if (!isRunning || Width <= 0 || Height <= 0) return;
                Graphics g = e.Graphics;
                int barWidth = 180;
                Rectangle barRect = new Rectangle(offset - barWidth, 0, barWidth, Height);
                using (LinearGradientBrush brush = new LinearGradientBrush(barRect, Color.FromArgb(47, 113, 227), Color.FromArgb(106, 159, 203), 0f))
                {
                    g.FillRectangle(brush, barRect);
                }
            }
            catch {}
        }
    }

    public class AgyDarkColorTable : ProfessionalColorTable
    {
        public override Color MenuBorder { get { return Color.FromArgb(48, 48, 56); } }
        public override Color MenuItemBorder { get { return Color.FromArgb(56, 56, 66); } }
        public override Color MenuItemSelected { get { return Color.FromArgb(38, 38, 46); } }
        public override Color ToolStripDropDownBackground { get { return Color.FromArgb(23, 23, 28); } }
        public override Color ImageMarginGradientBegin { get { return Color.FromArgb(23, 23, 28); } }
        public override Color ImageMarginGradientMiddle { get { return Color.FromArgb(23, 23, 28); } }
        public override Color ImageMarginGradientEnd { get { return Color.FromArgb(23, 23, 28); } }
        public override Color SeparatorDark { get { return Color.FromArgb(42, 42, 50); } }
        public override Color SeparatorLight { get { return Color.FromArgb(23, 23, 28); } }
    }

    public static class CacheCleaner
    {
        public static long GetCacheSize()
        {
            string appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
            string[] subDirs = new string[] { "Cache", "Code Cache", "GPUCache", "DawnWebGPUCache", @"Crashpad\reports" };
            long total = 0;
            foreach (string sub in subDirs)
            {
                string p = Path.Combine(appData, "antigravity", sub);
                total += GetDirSize(p);
            }
            return total;
        }

        private static long GetDirSize(string dirPath)
        {
            if (!Directory.Exists(dirPath)) return 0;
            long size = 0;
            try
            {
                string[] files = Directory.GetFiles(dirPath, "*", SearchOption.AllDirectories);
                foreach (string f in files)
                {
                    try { size += new FileInfo(f).Length; } catch {}
                }
            }
            catch {}
            return size;
        }

        public static long CleanCache()
        {
            string appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
            string[] subDirs = new string[] { "Cache", "Code Cache", "GPUCache", "DawnWebGPUCache", @"Crashpad\reports" };
            long cleaned = 0;
            foreach (string sub in subDirs)
            {
                string dir = Path.Combine(appData, "antigravity", sub);
                if (!Directory.Exists(dir)) continue;
                try
                {
                    string[] files = Directory.GetFiles(dir, "*", SearchOption.AllDirectories);
                    foreach (string f in files)
                    {
                        try
                        {
                            FileInfo fi = new FileInfo(f);
                            long len = fi.Length;
                            fi.Delete();
                            cleaned += len;
                        }
                        catch {}
                    }
                }
                catch {}
            }
            return cleaned;
        }
    }

    /// <summary>
    /// 词条模型与用户自定义词库管理服务
    /// </summary>
    public class DictEntry
    {
        public string English { get; set; }
        public string DefaultZh { get; set; }
        public string CustomZh { get; set; }
        public bool IsCustom { get { return !string.IsNullOrEmpty(CustomZh) && CustomZh != DefaultZh; } }
        public string ActiveZh { get { return IsCustom ? CustomZh : DefaultZh; } }
    }

    public static class CustomDictService
    {
        private static List<DictEntry> allEntries = new List<DictEntry>();
        private static Dictionary<string, string> customMap = new Dictionary<string, string>(StringComparer.Ordinal);
        private static bool isInitialized = false;

        public static string GetConfigFilePath()
        {
            string appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
            string dir = Path.Combine(appData, "Antigravity");
            if (!Directory.Exists(dir)) Directory.CreateDirectory(dir);
            return Path.Combine(dir, "user_custom_dict.json");
        }

        public static void Initialize(string rawSnippet)
        {
            if (isInitialized && allEntries.Count > 0) return;
            allEntries.Clear();
            customMap.Clear();

            // 1. 读取用户本地已有的自定义词库
            LoadUserCustomFile();

            // 2. 从内置脚本中正则提取默认词条
            if (!string.IsNullOrEmpty(rawSnippet))
            {
                MatchCollection matches = Regex.Matches(rawSnippet, @"\[\s*""((?:\\.|[^""\\])*)""\s*,\s*""((?:\\.|[^""\\])*)""\s*\]");
                Dictionary<string, string> seen = new Dictionary<string, string>(StringComparer.Ordinal);
                foreach (Match m in matches)
                {
                    string en = UnescapeJsString(m.Groups[1].Value);
                    string zh = UnescapeJsString(m.Groups[2].Value);
                    if (!seen.ContainsKey(en))
                    {
                        seen[en] = zh;
                        DictEntry entry = new DictEntry();
                        entry.English = en;
                        entry.DefaultZh = zh;
                        if (customMap.ContainsKey(en))
                        {
                            entry.CustomZh = customMap[en];
                        }
                        allEntries.Add(entry);
                    }
                }
            }

            // 3. 将用户额外新增的独有词条也挂入列表
            foreach (var kvp in customMap)
            {
                bool exists = false;
                foreach (var e in allEntries)
                {
                    if (e.English == kvp.Key) { exists = true; break; }
                }
                if (!exists)
                {
                    DictEntry ne = new DictEntry();
                    ne.English = kvp.Key;
                    ne.DefaultZh = "(用户自增词条)";
                    ne.CustomZh = kvp.Value;
                    allEntries.Add(ne);
                }
            }

            isInitialized = true;
        }

        private static void LoadUserCustomFile()
        {
            try
            {
                string path = GetConfigFilePath();
                if (File.Exists(path))
                {
                    string json = File.ReadAllText(path, Encoding.UTF8);
                    ParseJsonToMap(json, customMap);
                }
            }
            catch {}
        }

        public static void ReloadUserCustomFile()
        {
            try
            {
                customMap.Clear();
                LoadUserCustomFile();

                // 先更新现有词条并移除已被外部删除的用户自增词条
                for (int i = allEntries.Count - 1; i >= 0; i--)
                {
                    DictEntry e = allEntries[i];
                    if (customMap.ContainsKey(e.English))
                    {
                        e.CustomZh = customMap[e.English];
                    }
                    else
                    {
                        if (e.DefaultZh == "(用户自增词条)")
                        {
                            allEntries.RemoveAt(i);
                        }
                        else
                        {
                            e.CustomZh = null;
                        }
                    }
                }

                // 挂入外部新增的独有词条
                foreach (var kvp in customMap)
                {
                    bool exists = false;
                    for (int i = 0; i < allEntries.Count; i++)
                    {
                        if (allEntries[i].English == kvp.Key) { exists = true; break; }
                    }
                    if (!exists)
                    {
                        DictEntry ne = new DictEntry();
                        ne.English = kvp.Key;
                        ne.DefaultZh = "(用户自增词条)";
                        ne.CustomZh = kvp.Value;
                        allEntries.Add(ne);
                    }
                }
            }
            catch {}
        }

        public static void SaveUserCustomFile()
        {
            try
            {
                string path = GetConfigFilePath();
                string json = SerializeMapToJson(customMap);
                File.WriteAllText(path, json, Encoding.UTF8);
            }
            catch {}
        }

        public static List<DictEntry> GetAllEntries()
        {
            return allEntries;
        }

        public static int GetCustomCount()
        {
            return customMap.Count;
        }

        public static void SetCustomWord(string en, string zh)
        {
            if (string.IsNullOrEmpty(en)) return;
            en = en.Trim();
            zh = (zh ?? "").Trim();

            DictEntry found = null;
            foreach (var e in allEntries)
            {
                if (e.English == en) { found = e; break; }
            }

            if (found != null)
            {
                if (string.IsNullOrEmpty(zh) || zh == found.DefaultZh)
                {
                    found.CustomZh = null;
                    if (customMap.ContainsKey(en)) customMap.Remove(en);
                }
                else
                {
                    found.CustomZh = zh;
                    customMap[en] = zh;
                }
            }
            else
            {
                if (!string.IsNullOrEmpty(zh))
                {
                    DictEntry ne = new DictEntry();
                    ne.English = en;
                    ne.DefaultZh = "(用户自增词条)";
                    ne.CustomZh = zh;
                    allEntries.Add(ne);
                    customMap[en] = zh;
                }
            }
            SaveUserCustomFile();
        }

        public static void ResetWord(string en)
        {
            if (string.IsNullOrEmpty(en)) return;
            en = en.Trim();
            foreach (var e in allEntries)
            {
                if (e.English == en)
                {
                    e.CustomZh = null;
                    break;
                }
            }
            if (customMap.ContainsKey(en)) customMap.Remove(en);
            SaveUserCustomFile();
        }

        public static void ClearAllCustom()
        {
            customMap.Clear();
            foreach (var e in allEntries)
            {
                e.CustomZh = null;
            }
            SaveUserCustomFile();
        }

        public static string GetCustomDictJson()
        {
            return SerializeMapToJson(customMap);
        }

        public static bool ImportJson(string json)
        {
            try
            {
                Dictionary<string, string> imported = new Dictionary<string, string>(StringComparer.Ordinal);
                ParseJsonToMap(json, imported);
                foreach (var kvp in imported)
                {
                    SetCustomWord(kvp.Key, kvp.Value);
                }
                SaveUserCustomFile();
                return true;
            }
            catch
            {
                return false;
            }
        }

        private static void ParseJsonToMap(string json, Dictionary<string, string> map)
        {
            if (string.IsNullOrEmpty(json)) return;
            MatchCollection mc = Regex.Matches(json, @"\""((?:\\.|[^\""\\])*)\""\s*:\s*\""((?:\\.|[^\""\\])*)\""");
            foreach (Match m in mc)
            {
                string k = UnescapeJsString(m.Groups[1].Value);
                string v = UnescapeJsString(m.Groups[2].Value);
                map[k] = v;
            }
        }

        private static string SerializeMapToJson(Dictionary<string, string> map)
        {
            StringBuilder sb = new StringBuilder();
            sb.AppendLine("{");
            int idx = 0;
            foreach (var kvp in map)
            {
                sb.Append("  ");
                sb.Append(CdpMemoryInjector.ToJsonString(kvp.Key));
                sb.Append(": ");
                sb.Append(CdpMemoryInjector.ToJsonString(kvp.Value));
                if (idx < map.Count - 1) sb.Append(",");
                sb.AppendLine();
                idx++;
            }
            sb.Append("}");
            return sb.ToString();
        }

        private static string UnescapeJsString(string str)
        {
            if (string.IsNullOrEmpty(str)) return "";
            return str.Replace("\\\"", "\"")
                      .Replace("\\\\", "\\")
                      .Replace("\\n", "\n")
                      .Replace("\\r", "\r")
                      .Replace("\\t", "\t");
        }
    }

    /// <summary>
    /// 原生 CDP 调试协议与纯内存无痕注入引擎
    /// 零 Python · 纯后台静默无黑框 · 绝不改动本地磁盘 asar · 零封号
    /// </summary>
    public static class CdpMemoryInjector
    {
        public static bool ProbeCdpActive(int port)
        {
            try
            {
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(string.Format("http://127.0.0.1:{0}/json", port));
                req.Timeout = 400;
                req.ReadWriteTimeout = 400;
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                {
                    return resp.StatusCode == HttpStatusCode.OK;
                }
            }
            catch
            {
                return false;
            }
        }

        public static int DetectActivePort()
        {
            try
            {
                string appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
                string[] candidateFiles = new string[]
                {
                    Path.Combine(appData, "Antigravity", "DevToolsActivePort"),
                    Path.Combine(appData, "antigravity", "DevToolsActivePort")
                };

                foreach (string portFile in candidateFiles)
                {
                    if (File.Exists(portFile))
                    {
                        string[] lines = File.ReadAllLines(portFile);
                        if (lines != null && lines.Length > 0)
                        {
                            int p;
                            if (int.TryParse(lines[0].Trim(), out p) && p > 0)
                            {
                                if (ProbeCdpActive(p)) return p;
                            }
                        }
                    }
                }
            }
            catch {}

            if (ProbeCdpActive(9222)) return 9222;
            if (ProbeCdpActive(23664)) return 23664;

            return 0;
        }

        private static readonly object injectCacheLock = new object();
        private static readonly HashSet<string> injectedWsCache = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        public static void ClearInjectedCache()
        {
            lock (injectCacheLock) { injectedWsCache.Clear(); }
        }

        private static bool IsLocalAppUrl(string block)
        {
            Match mUrl = Regex.Match(block, @"""url""\s*:\s*""([^""]*)""");
            if (!mUrl.Success) return false;
            string u = mUrl.Groups[1].Value;
            if (string.IsNullOrEmpty(u)) return false;
            return u.StartsWith("http://127.0.0.1:", StringComparison.OrdinalIgnoreCase) ||
                   u.StartsWith("http://localhost:", StringComparison.OrdinalIgnoreCase) ||
                   u.StartsWith("file://", StringComparison.OrdinalIgnoreCase) ||
                   u.StartsWith("vscode-file://", StringComparison.OrdinalIgnoreCase) ||
                   u.StartsWith("app://", StringComparison.OrdinalIgnoreCase);
        }

        public static bool InjectScript(int port, string script, out string error)
        {
            return InjectScript(port, script, out error, true);
        }

        public static bool InjectScript(int port, string script, out string error, bool forceReinject)
        {
            error = "";
            try
            {
                string jsonUrl = string.Format("http://127.0.0.1:{0}/json", port);
                string json = "";
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(jsonUrl);
                req.Timeout = 2500;
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                using (StreamReader sr = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                {
                    json = sr.ReadToEnd();
                }

                List<string> pageWsUrls = new List<string>();
                List<string> fallbackWsUrls = new List<string>();

                MatchCollection targetMatches = Regex.Matches(json, @"\{[^{}]*""webSocketDebuggerUrl""\s*:\s*""(ws://[^""]+)""[^{}]*\}");
                foreach (Match tm in targetMatches)
                {
                    string block = tm.Value;
                    string ws = tm.Groups[1].Value;
                    bool isPage = block.Contains("\"type\":\"page\"") || Regex.IsMatch(block, @"""type""\s*:\s*""page""");
                    if (isPage && IsLocalAppUrl(block))
                    {
                        pageWsUrls.Add(ws);
                    }
                    else if ((block.Contains("\"type\":\"iframe\"") || Regex.IsMatch(block, @"""type""\s*:\s*""iframe""")) &&
                             (block.Contains("plugin://") || block.Contains("127.0.0.1")))
                    {
                        fallbackWsUrls.Add(ws);
                    }
                }

                List<string> targetUrls = pageWsUrls.Count > 0 ? pageWsUrls : fallbackWsUrls;
                if (targetUrls.Count == 0)
                {
                    error = "未发现活动的前端渲染窗口 (等待页面就绪中)";
                    return false;
                }

                bool anyAttempted = false;
                bool anySuccess = false;
                foreach (string wsUrl in targetUrls)
                {
                    if (!forceReinject)
                    {
                        lock (injectCacheLock)
                        {
                            if (injectedWsCache.Contains(wsUrl)) continue;
                        }
                    }
                    anyAttempted = true;
                    if (ExecuteScriptOnWs(wsUrl, script))
                    {
                        anySuccess = true;
                        lock (injectCacheLock) { injectedWsCache.Add(wsUrl); }
                    }
                }

                if (!anyAttempted) return true;
                if (!anySuccess)
                {
                    error = "向渲染窗口发送注入指令超时或连接失败";
                    return false;
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex.Message;
                return false;
            }
        }

        public static bool PushCustomDictToClient(int port, string dictJson, out string error)
        {
            error = "";
            if (port <= 0)
            {
                error = "客户端未运行或未开启调试端口";
                return false;
            }
            string js = "(function(){ try { var d = " + (string.IsNullOrEmpty(dictJson) ? "{}" : dictJson) + "; window.__antigravityCustomDict = d; if(typeof window.updateAntigravityCustomDict === 'function'){ window.updateAntigravityCustomDict(d); } else if(typeof window.reapplyAntigravityZh === 'function'){ window.reapplyAntigravityZh(); } } catch(e){} })();";
            return InjectScript(port, js, out error);
        }

        private static bool ExecuteScriptOnWs(string wsUrl, string script)
        {
            try
            {
                using (ClientWebSocket ws = new ClientWebSocket())
                {
                    CancellationTokenSource cts = new CancellationTokenSource(5000);
                    ws.ConnectAsync(new Uri(wsUrl), cts.Token).Wait();
                    if (ws.State != WebSocketState.Open) return false;

                    SendWsText(ws, "{\"id\":1,\"method\":\"Page.enable\",\"params\":{}}");

                    string addScriptJson = "{\"id\":2,\"method\":\"Page.addScriptToEvaluateOnNewDocument\",\"params\":{\"source\":" + ToJsonString(script) + "}}";
                    SendWsText(ws, addScriptJson);

                    string evalJson = "{\"id\":3,\"method\":\"Runtime.evaluate\",\"params\":{\"expression\":" + ToJsonString(script) + ",\"userGesture\":true,\"awaitPromise\":true}}";
                    SendWsText(ws, evalJson);

                    try
                    {
                        byte[] buffer = new byte[4096];
                        CancellationTokenSource recvCts = new CancellationTokenSource(2500);
                        var recvTask = ws.ReceiveAsync(new ArraySegment<byte>(buffer), recvCts.Token);
                        recvTask.Wait();
                    }
                    catch {}

                    try { ws.CloseAsync(WebSocketCloseStatus.NormalClosure, "Done", CancellationToken.None).Wait(300); } catch {}
                    return true;
                }
            }
            catch
            {
                return false;
            }
        }

        private static void SendWsText(ClientWebSocket ws, string text)
        {
            byte[] bytes = Encoding.UTF8.GetBytes(text);
            ws.SendAsync(new ArraySegment<byte>(bytes), WebSocketMessageType.Text, true, CancellationToken.None).Wait();
        }

        public static string ToJsonString(string text)
        {
            StringBuilder sb = new StringBuilder();
            sb.Append('"');
            foreach (char c in text)
            {
                switch (c)
                {
                    case '\\': sb.Append("\\\\"); break;
                    case '\"': sb.Append("\\\""); break;
                    case '\n': sb.Append("\\n"); break;
                    case '\r': sb.Append("\\r"); break;
                    case '\t': sb.Append("\\t"); break;
                    case '\b': sb.Append("\\b"); break;
                    case '\f': sb.Append("\\f"); break;
                    default:
                        if (c < ' ')
                        {
                            sb.AppendFormat("\\u{0:x4}", (int)c);
                        }
                        else
                        {
                            sb.Append(c);
                        }
                        break;
                }
            }
            sb.Append('"');
            return sb.ToString();
        }

        private static bool ReloadPageOnWs(string wsUrl)
        {
            try
            {
                using (ClientWebSocket ws = new ClientWebSocket())
                {
                    CancellationTokenSource cts = new CancellationTokenSource(5000);
                    ws.ConnectAsync(new Uri(wsUrl), cts.Token).Wait();
                    if (ws.State != WebSocketState.Open) return false;

                    string evalJson = "{\"id\":1,\"method\":\"Runtime.evaluate\",\"params\":{\"expression\":" + ToJsonString("window.__antigravityStandaloneZhInstalled = false; location.reload();") + ",\"userGesture\":true}}";
                    SendWsText(ws, evalJson);

                    try
                    {
                        byte[] buffer = new byte[4096];
                        CancellationTokenSource recvCts = new CancellationTokenSource(1500);
                        var recvTask = ws.ReceiveAsync(new ArraySegment<byte>(buffer), recvCts.Token);
                        recvTask.Wait();
                    }
                    catch {}

                    try { ws.CloseAsync(WebSocketCloseStatus.NormalClosure, "Done", CancellationToken.None).Wait(300); } catch {}
                    return true;
                }
            }
            catch
            {
                return false;
            }
        }

        public static bool ReloadPages(int port)
        {
            try
            {
                string jsonUrl = string.Format("http://127.0.0.1:{0}/json", port);
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(jsonUrl);
                req.Timeout = 2500;
                string json = "";
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                using (StreamReader sr = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                {
                    json = sr.ReadToEnd();
                }

                List<string> pageWsUrls = new List<string>();
                MatchCollection targetMatches = Regex.Matches(json, @"\{[^{}]*""webSocketDebuggerUrl""\s*:\s*""(ws://[^""]+)""[^{}]*\}");
                foreach (Match tm in targetMatches)
                {
                    string block = tm.Value;
                    string ws = tm.Groups[1].Value;
                    bool isPage = block.Contains("\"type\":\"page\"") || Regex.IsMatch(block, @"""type""\s*:\s*""page""");
                    if (isPage && IsLocalAppUrl(block))
                    {
                        pageWsUrls.Add(ws);
                    }
                }

                if (pageWsUrls.Count == 0) return false;

                int okCount = 0;
                foreach (string ws in pageWsUrls)
                {
                    if (ReloadPageOnWs(ws)) okCount++;
                }
                if (okCount > 0)
                {
                    ClearInjectedCache();
                }
                return okCount > 0;
            }
            catch { return false; }
        }
    }


    /// <summary>
    /// 原生极速微创 ASAR 打补丁引擎
    /// 0.05 秒就地动态修补 preload.js · 彻底免除内嵌数兆字节 ASAR 归档 · 体积暴降 90%
    /// 跨官方版本自适应兼容 · 零封号 · 零外部依赖
    /// </summary>
    public static class MiniAsarPatcher
    {
        public static bool ApplyPatch(string asarPath, string zhSnippet, out string error)
        {
            error = "";
            try
            {
                if (!File.Exists(asarPath))
                {
                    error = "未找到目标 app.asar 文件";
                    return false;
                }

                byte[] asarBytes = File.ReadAllBytes(asarPath);
                if (asarBytes.Length < 16)
                {
                    error = "目标 app.asar 文件损坏或过小";
                    return false;
                }

                uint u0 = BitConverter.ToUInt32(asarBytes, 0);
                uint u4 = BitConverter.ToUInt32(asarBytes, 4);
                uint u8 = BitConverter.ToUInt32(asarBytes, 8);
                uint u12 = BitConverter.ToUInt32(asarBytes, 12);

                int headerLen = (int)u12;
                if (headerLen <= 0 || 16 + headerLen > asarBytes.Length)
                {
                    error = "无法解析 ASAR 头部结构";
                    return false;
                }

                string headerJson = Encoding.UTF8.GetString(asarBytes, 16, headerLen);
                int oldDataBaseOffset = (int)(8 + u4);
                int oldDataPayloadSize = asarBytes.Length - oldDataBaseOffset;
                if (oldDataBaseOffset <= 0 || oldDataPayloadSize <= 0)
                {
                    error = "ASAR 数据区结构异常";
                    return false;
                }

                MatchCollection matches = Regex.Matches(headerJson, @"""preload\.js""\s*:\s*\{[\s\S]*?""offset""\s*:\s*""\d+""[\s\S]*?\}\}");
                if (matches.Count == 0)
                {
                    error = "未在 ASAR 头部树中找到 preload.js 节点";
                    return false;
                }

                // 核心修复：精准定位真正的 dist/preload.js (ASAR 文件树末尾项且大小大于 1000 字节)
                Match mPreload = null;
                for (int i = matches.Count - 1; i >= 0; i--)
                {
                    Match mSz = Regex.Match(matches[i].Value, @"""size""\s*:\s*(\d+)");
                    if (mSz.Success && int.Parse(mSz.Groups[1].Value) > 1000)
                    {
                        mPreload = matches[i];
                        break;
                    }
                }
                if (mPreload == null) mPreload = matches[matches.Count - 1];

                string preloadBlock = mPreload.Value;
                Match mSize = Regex.Match(preloadBlock, @"""size""\s*:\s*(\d+)");
                Match mOffset = Regex.Match(preloadBlock, @"""offset""\s*:\s*""(\d+)""");
                if (!mSize.Success || !mOffset.Success)
                {
                    error = "未能解析 preload.js 的 size 或 offset";
                    return false;
                }

                int oldPreloadSize = int.Parse(mSize.Groups[1].Value);
                int oldPreloadOffset = int.Parse(mOffset.Groups[1].Value);

                int absOldPreloadStart = oldDataBaseOffset + oldPreloadOffset;
                if (absOldPreloadStart + oldPreloadSize > asarBytes.Length)
                {
                    error = "preload.js 偏移量超出文件物理边界";
                    return false;
                }

                byte[] oldPreloadBytes = new byte[oldPreloadSize];
                Array.Copy(asarBytes, absOldPreloadStart, oldPreloadBytes, 0, oldPreloadSize);
                string oldPreloadStr = Encoding.UTF8.GetString(oldPreloadBytes);

                string baseCode = oldPreloadStr;
                int idxMarker = baseCode.IndexOf("/* __ANTIGRAVITY_ZH_ENGINE_V2__ */");
                if (idxMarker > 0)
                {
                    baseCode = baseCode.Substring(0, idxMarker);
                }

                // 自动拦截与汉化操作系统原生右键菜单 (showContextMenu)
                if (!baseCode.Contains("__zh_native_menu_dict"))
                {
                    string menuHook = @"
const __zh_native_menu_dict = {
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
  'Cut': '剪切',
  'Paste': '粘贴',
  'Select All': '全选',
  'Undo': '撤销',
  'Redo': '重做',
  'Reload': '重新加载',
  'Force Reload': '强制重新加载',
  'Inspect Element': '检查元素',
  'Open in File Explorer': '在文件资源管理器中打开',
  'Reveal in File Explorer': '在文件资源管理器中显示',
  'Reveal in Finder': '在访达中显示',
  'Close': '关闭',
  'Close Other Tabs': '关闭其他标签页',
  'Close Tabs to the Right': '关闭右侧标签页',
  'Close Saved Tabs': '关闭已保存标签页',
  'Close All': '全部关闭',
  'Move to...': '移动到...',
  'Move to Group': '移动到分组',
  'Move to New Window': '移动到新窗口',
  'New Group': '新建分组',
  'Remove from Group': '从分组中移除',
  'Remove from Recent': '从最近使用中移除',
  'Hide from this list': '从此列表中隐藏',
  'Show in the list again': '重新在列表中显示',
  'Open in File Manager': '在文件资源管理器中打开',
  'Open in Side Panel': '在侧边栏中打开',
  'Open in tab': '在新标签页中打开',
  'Undo to this point': '撤销到此节点',
  'Connect': '连接',
  'Open SSH Host': '打开 SSH 远程主机',
  'Connect to SSH Host': '连接到 SSH 远程主机',
  'Customize Sidebar': '自定义侧边栏',
  'Clear filter': '清除筛选',
  'Table options': '表格操作选项',
  'More options': '更多选项',
  'Return to Inbox': '放回收件箱',
  'Resolve': '标记为已解决',
  'Open conversation': '打开对话',
  'Reply in thread': '在子线程中回复',
  'Pin This Conversation': '置顶此对话',
  'Unpin This Conversation': '取消置顶此对话',
  'Archive This Conversation': '归档此对话',
  'Delete This Conversation': '删除此对话',
  'Connect to WSL': '连接到 WSL',
  'Reopen Locally': '在本地重新打开',
  'New Window': '新建窗口',
  'Review in Hub': '在主界面中审核',
  'Stop all agents': '停止全部智能体',
  'No agents running': '暂无运行中的智能体',
  'Quit': '退出',
  'Actual Size': '实际大小',
  'Toggle Developer Tools': '切换开发者工具',
  'Zoom In': '放大',
  'Zoom Out': '缩小',
  'Check for Updates': '检查更新',
  'Docs': '文档',
  'Open in Code Search': '在代码搜索中打开',
  'Hide from Sidebar': '从侧边栏隐藏',
  'Fork in Current Folder': '在当前文件夹中分叉',
  'Fork in New Git Worktree': '在新的 Git 工作树中分叉',
  'Reply in Thread': '在子线程中回复',
  'Needs confirmation': '需要确认',
  'Needs permission': '需要权限',
  'Pin Entire Project': '置顶整个项目',
  'Unpin Project': '取消置顶项目',
  'Pin Entire Workspace': '置顶整个工作区',
  'Unpin Workspace': '取消置顶工作区',
  'Fork': '分叉',
  'Fork in Current Workspace': '在当前工作区中分叉',
  'Fork in Shared Workspace': '在共享工作区中分叉',
  'Fork in New Workspace': '在新工作区中分叉',
  'Stop': '停止',
  'Share': '分享',
  'Restore': '恢复',
  'Delete Permanently': '永久删除',
  'View Debug': '查看调试信息',
  'Open Trajectory Debug View': '打开执行轨迹调试视图',
  'Copy Trajectory ID': '复制执行轨迹 ID',
  'Move to New Group': '移动到新建分组',
  'Jump to Previous Prompt': '跳转到上一条提示',
  'Jump to Next Prompt': '跳转到下一条提示',
  'Download Diagnostics': '下载诊断日志',
  'Toggle Between Light/Dark Themes': '切换浅色/深色主题',
  'Zoom': '缩放',
  'Reset Zoom': '重置界面缩放',
  'Application Menu': '应用菜单',
  'Snooze': '稍后提醒',
  'Wake now': '立即唤醒',
  'In 1 hour': '1 小时后',
  'In 3 hours': '3 小时后',
  'Tomorrow': '明天',
  'Next week': '下周',
  'Stop all desktop agents': '停止全部桌面智能体',
  'Quote in reply': '引用回复',
  'Copy message link': '复制消息链接',
  'Copy thread link': '复制子线程链接',
  'Copy text': '复制文本',
  'Open parent conversation': '打开父级对话',
  'Show in Sidebar': '在侧边栏显示',
  'Never allow': '永不允许',
  'Delete all': '全部删除',
  'Agent': '智能体'
};

function __zh_translateMenuLabel(str) {
  if (!str || typeof str !== 'string') return str;
  const t = str.trim();
  if (__zh_native_menu_dict[t]) return str.replace(t, __zh_native_menu_dict[t]);
  if (/^Move\s+to\s+Group:\s*(.+)$/i.test(t)) return t.replace(/^Move\s+to\s+Group:\s*(.+)$/i, '移动到分组：$1');
  if (/^Remove\s+(.+?)\s+from\s+Recent$/i.test(t)) return t.replace(/^Remove\s+(.+?)\s+from\s+Recent$/i, '从最近使用中移除 $1');
  if (/^Open\s+in\s+(.+)$/i.test(t)) return t.replace(/^Open\s+in\s+(.+)$/i, '在 $1 中打开');
  if (/^Pin\s+Entire\s+(.+)$/i.test(t)) return t.replace(/^Pin\s+Entire\s+(.+)$/i, '置顶整个 $1');
  if (/^Unpin\s+(.+)$/i.test(t)) return t.replace(/^Unpin\s+(.+)$/i, '取消置顶 $1');
  return str;
}

function __zh_translateMenuItems(items) {
  if (!Array.isArray(items)) return items;
  return items.map(item => {
    if (!item || typeof item !== 'object') return item;
    const cloned = { ...item };
    if (typeof cloned.label === 'string') {
      cloned.label = __zh_translateMenuLabel(cloned.label);
    }
    if (typeof cloned.sublabel === 'string') {
      cloned.sublabel = __zh_translateMenuLabel(cloned.sublabel);
    }
    if (Array.isArray(cloned.submenu)) {
      cloned.submenu = __zh_translateMenuItems(cloned.submenu);
    }
    return cloned;
  });
}

try {
  const _origIpcInvoke = electron_1.ipcRenderer.invoke;
  electron_1.ipcRenderer.invoke = function(channel, ...args) {
    if (channel === 'window:show-context-menu' && Array.isArray(args[0])) {
      args[0] = __zh_translateMenuItems(args[0]);
    }
    return _origIpcInvoke.apply(this, [channel, ...args]);
  };
} catch (e) {}
";

                    int idxReq = baseCode.IndexOf("const electron_1 = require(\"electron\");");
                    if (idxReq >= 0)
                    {
                        baseCode = baseCode.Insert(idxReq + "const electron_1 = require(\"electron\");".Length, "\r\n" + menuHook);
                    }

                    baseCode = baseCode.Replace(
                        "showContextMenu: (items) => electron_1.ipcRenderer.invoke('window:show-context-menu', items),",
                        "showContextMenu: (items) => electron_1.ipcRenderer.invoke('window:show-context-menu', __zh_translateMenuItems(items)),"
                    );
                }

                string newPreloadStr = baseCode.TrimEnd() + "\n\n/* __ANTIGRAVITY_ZH_ENGINE_V2__ */\n" + zhSnippet;
                byte[] newPreloadBytes = Encoding.UTF8.GetBytes(newPreloadStr);

                string newHash;
                using (var sha = System.Security.Cryptography.SHA256.Create())
                {
                    byte[] hashBytes = sha.ComputeHash(newPreloadBytes);
                    StringBuilder sbH = new StringBuilder();
                    foreach (byte b in hashBytes) sbH.Append(b.ToString("x2"));
                    newHash = sbH.ToString();
                }

                string newPreloadBlock = string.Format(
                    "\"preload.js\":{{\"size\":{0},\"offset\":\"{1}\",\"integrity\":{{\"algorithm\":\"SHA256\",\"hash\":\"{2}\",\"blockSize\":4194304,\"blocks\":[\"{2}\"]}}}}",
                    newPreloadBytes.Length,
                    oldDataPayloadSize,
                    newHash
                );

                string newHeaderJson = headerJson.Substring(0, mPreload.Index) + newPreloadBlock + headerJson.Substring(mPreload.Index + mPreload.Length);
                byte[] newHeaderJsonBytes = Encoding.UTF8.GetBytes(newHeaderJson);

                int jsonLen = newHeaderJsonBytes.Length;
                int jsonPadding = (4 - (jsonLen % 4)) % 4;
                uint newHeaderPicklePayloadSize = (uint)(jsonLen + jsonPadding + 8);
                uint newHeaderStrSize = (uint)(jsonLen + jsonPadding + 4);

                byte[] newPickleHeader = new byte[16];
                Buffer.BlockCopy(BitConverter.GetBytes((uint)4), 0, newPickleHeader, 0, 4);
                Buffer.BlockCopy(BitConverter.GetBytes(newHeaderPicklePayloadSize), 0, newPickleHeader, 4, 4);
                Buffer.BlockCopy(BitConverter.GetBytes(newHeaderStrSize), 0, newPickleHeader, 8, 4);
                Buffer.BlockCopy(BitConverter.GetBytes((uint)jsonLen), 0, newPickleHeader, 12, 4);

                string tmpAsar = asarPath + ".tmp_patch";
                using (FileStream fs = new FileStream(tmpAsar, FileMode.Create, FileAccess.Write, FileShare.None))
                {
                    fs.Write(newPickleHeader, 0, 16);
                    fs.Write(newHeaderJsonBytes, 0, jsonLen);
                    if (jsonPadding > 0)
                    {
                        byte[] pad = new byte[jsonPadding];
                        fs.Write(pad, 0, jsonPadding);
                    }
                    fs.Write(asarBytes, oldDataBaseOffset, oldDataPayloadSize);
                    fs.Write(newPreloadBytes, 0, newPreloadBytes.Length);
                }

                if (File.Exists(asarPath)) File.Delete(asarPath);
                File.Move(tmpAsar, asarPath);
                return true;
            }
            catch (Exception ex)
            {
                error = ex.Message;
                return false;
            }
        }
    }

    public class MainForm : Form
    {
        [DllImport("dwmapi.dll")]
        private static extern int DwmSetWindowAttribute(IntPtr hwnd, int attr, ref int attrValue, int attrSize);
        [DllImport("user32.dll", CharSet = CharSet.Unicode)]
        private static extern IntPtr SendMessage(IntPtr hWnd, int msg, int wParam, string lParam);
        private const int EM_SETCUEBANNER = 0x1501;

        // 左侧导航栏与右侧页头
        private Panel panelSidebar;
        private AntigravityLogoBox logoBox;
        private Label lblAppTitle;
        private Label lblVerPill;
        private Label lblSubTitle;
        private M3PillBadge pillStatus;
        private M3LinearProgressBar progressBar;

        private Label lblPageTitle;
        private Label lblPageDesc;
        private M3Button btnNavControl;
        private M3Button btnNavDict;
        private M3Button btnNavAbout;

        // 三个主工作面板
        private Panel panelControl;
        private Panel panelDict;
        private Panel panelAbout;

        // 面板三：关于与更新日志控件
        private M3Card cardSponsor;
        private M3Card cardQrFrame;
        private PictureBox picSponsor;
        private Label lblSponsorQuote;
        private Label lblSponsorDesc;
        private M3Card cardChangelog;
        private Label lblChangelogHeader;
        private Label lblChangelogSource;
        private M3Button btnRefreshChangelog;
        private M3Card boxChangelog;
        private TextBox txtChangelog;
        private bool isLoadingChangelog = false;
        private bool hasLoadedChangelog = false;
        private M3Card cardCopyright;
        private Label lblCopyrightHeader;
        private Label lblCopyrightBody;
        private Label btnSponsorFooter;
        private M3Button btnOpenGitHub;

        // 面板一：汉化控制中心控件
        private M3Card cardSafeMode;
        private Label lblSafeModeHeader;
        private Label lblSafeModeDesc;
        private M3Button btnSafeStart;
        private M3Button btnReloadWindow;

        private M3Card cardSolidMode;
        private Label lblSolidModeHeader;
        private Label lblSolidModeDesc;
        private M3Button btnInstall;
        private M3Button btnRestore;

        private M3Card cardSettings;
        private Label lblSettingsHeader;
        private M3ToggleSwitch chkAutoHeal;
        private Label lblAutoHealTitle;
        private Label lblAutoHealDesc;
        private M3ToggleSwitch chkLargeMemory;
        private Label lblLargeMemoryTitle;
        private Label lblLargeMemoryDesc;
        private M3ToggleSwitch chkHookShortcut;
        private Label lblHookShortcutTitle;
        private Label lblHookShortcutDesc;

        private M3Card cardSidebarPlugin;
        private Label lblSidebarPluginHeader;
        private Label lblSidebarPluginStatus;
        private M3Button btnSidebarPlugin;

        private M3Card cardMaintenance;
        private Label lblMaintHeader;
        private Label lblCacheSize;
        private M3Button btnCleanCache;

        // 面板二：词条自定义中心控件
        private M3Card cardDictSearch;
        private M3Card boxSearchInput;
        private TextBox txtSearch;
        private Label lblDictStats;
        private M3ToggleSwitch chkOnlyCustom;
        private Label lblOnlyCustomText;

        private M3Card cardDictList;
        private ListView listDict;
        private Font listHeaderFont;
        private Font listCustomFont;

        private M3Card cardDictEdit;
        private Label lblEditTitle;
        private M3Card boxEditEn;
        private M3Card boxEditZh;
        private TextBox txtEditEn;
        private TextBox txtEditZh;
        private M3Button btnSaveWord;
        private M3Button btnResetWord;

        private M3Button btnApplyHot;
        private M3Button btnExportDict;
        private M3Button btnImportDict;
        private M3Button btnClearAllCustom;

        private Label lblTip;
        private string appPath = "";
        private string hostVersion = "";
        private System.Windows.Forms.Timer pollTimer;
        private bool memoryZhEnabled = true;

        public const string APP_VERSION = "v1.0.0";
        private string latestVersion = "";
        private string latestDownloadUrl = "";
        private string latestReleaseNotes = "";
        private bool isCheckingUpdate = false;
        private bool isInitializing = true;
        private M3Button btnUpdateNotice;
        private M3Button btnCheckUpdate;

        // 系统托盘常驻与单实例唤醒机制
        private NotifyIcon trayIcon;
        private ContextMenuStrip trayMenu;
        private ToolStripMenuItem trayItemAutostart;
        private bool allowRealExit = false;
        private bool startMinimizedToTray = false;
        private bool trayTipShown = false;
        private EventWaitHandle showWindowEvent;
        private Thread showEventThread;
        private volatile bool stopShowEventThread = false;

        public MainForm() : this(false) {}

        public MainForm(bool startInTray)
        {
            startMinimizedToTray = startInTray;
            InitializeComponent();
            InitSystemTray();
            StartShowWindowListener();
            LocateAntigravity();
            LoadConfig();
            InitDictionaryData();
            RefreshState();
            StartBackgroundPoll();
            CheckUpdateAsync(true);
            isInitializing = false;

            if (startMinimizedToTray)
            {
                WindowState = FormWindowState.Minimized;
                ShowInTaskbar = false;
                Opacity = 0;
                Shown += (s, e) =>
                {
                    if (startMinimizedToTray)
                    {
                        startMinimizedToTray = false;
                        Hide();
                        Opacity = 1;
                    }
                };
            }
        }

        private void InitSystemTray()
        {
            try
            {
                trayMenu = new ContextMenuStrip();
                trayMenu.ShowImageMargin = false;
                trayMenu.Renderer = new ToolStripProfessionalRenderer(new AgyDarkColorTable());
                trayMenu.BackColor = Color.FromArgb(23, 23, 28);
                trayMenu.ForeColor = Color.FromArgb(245, 245, 247);
                trayMenu.Font = new Font("Microsoft YaHei UI", 9f);

                ToolStripMenuItem itemOpen = new ToolStripMenuItem("打开主控面板");
                itemOpen.Click += (s, e) => ShowFromTray();

                ToolStripMenuItem itemInject = new ToolStripMenuItem("立即热注入 / 刷新汉化");
                itemInject.Click += (s, e) => TriggerManualHotInject();

                ToolStripMenuItem itemRelaunch = new ToolStripMenuItem("以纯汉化模式启动 / 重启 Antigravity");
                itemRelaunch.Click += (s, e) => LaunchOrRestartZhAntigravity();

                trayItemAutostart = new ToolStripMenuItem("开机静默进托盘守护");
                trayItemAutostart.CheckOnClick = true;
                trayItemAutostart.Checked = CheckAutoHealRegistry();
                trayItemAutostart.Click += (s, e) =>
                {
                    if (chkAutoHeal != null) chkAutoHeal.Checked = trayItemAutostart.Checked;
                    else SetAutoHealRegistry(trayItemAutostart.Checked);
                };

                ToolStripMenuItem itemExit = new ToolStripMenuItem("彻底退出守护");
                itemExit.Click += (s, e) =>
                {
                    allowRealExit = true;
                    try { if (trayIcon != null) trayIcon.Visible = false; } catch {}
                    Close();
                };

                trayMenu.Items.Add(itemOpen);
                trayMenu.Items.Add(itemInject);
                trayMenu.Items.Add(itemRelaunch);
                trayMenu.Items.Add(new ToolStripSeparator());
                trayMenu.Items.Add(trayItemAutostart);
                trayMenu.Items.Add(new ToolStripSeparator());
                trayMenu.Items.Add(itemExit);

                trayIcon = new NotifyIcon();
                trayIcon.Icon = Icon ?? SystemIcons.Application;
                trayIcon.Text = "Antigravity 汉化守护 " + APP_VERSION;
                trayIcon.ContextMenuStrip = trayMenu;
                trayIcon.Visible = true;
                trayIcon.DoubleClick += (s, e) => ShowFromTray();
                trayIcon.MouseClick += (s, e) =>
                {
                    if (e.Button == MouseButtons.Left) ShowFromTray();
                };
            }
            catch {}
        }

        private void StartShowWindowListener()
        {
            try
            {
                showWindowEvent = new EventWaitHandle(false, EventResetMode.AutoReset, "Global\\AntigravityHansManager_ShowWindow_Event");
                stopShowEventThread = false;
                showEventThread = new Thread(() =>
                {
                    while (!stopShowEventThread)
                    {
                        try
                        {
                            if (showWindowEvent != null && showWindowEvent.WaitOne(500))
                            {
                                if (stopShowEventThread) break;
                                if (IsHandleCreated && !IsDisposed)
                                {
                                    BeginInvoke(new Action(ShowFromTray));
                                }
                            }
                        }
                        catch { break; }
                    }
                });
                showEventThread.IsBackground = true;
                showEventThread.Start();
            }
            catch {}
        }

        private void ShowFromTray()
        {
            try
            {
                Opacity = 1;
                ShowInTaskbar = true;
                Show();
                if (WindowState == FormWindowState.Minimized) WindowState = FormWindowState.Normal;
                Activate();
                BringToFront();
            }
            catch {}
        }

        private void HideToTray(bool showBalloon)
        {
            try
            {
                ShowInTaskbar = false;
                Hide();
                if (showBalloon && !trayTipShown && trayIcon != null)
                {
                    trayTipShown = true;
                    trayIcon.ShowBalloonTip(2400, "已缩至右下角系统托盘", "重启 Antigravity 将自动挂回简体中文汉化，右键托盘图标可彻底退出。", ToolTipIcon.Info);
                }
            }
            catch {}
        }

        private void TriggerManualHotInject()
        {
            ThreadPool.QueueUserWorkItem((st) =>
            {
                try
                {
                    int port = CdpMemoryInjector.DetectActivePort();
                    if (port <= 0)
                    {
                        if (trayIcon != null) trayIcon.ShowBalloonTip(2500, "未检测到调试端口", "当前 Antigravity 未带调试参数启动，可右键托盘选择“以纯汉化模式启动 / 重启 Antigravity”。", ToolTipIcon.Warning);
                        return;
                    }
                    string script = ExtractEmbeddedString("zh_engine_snippet_js");
                    if (string.IsNullOrEmpty(script))
                    {
                        string localJs = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "resources", "zh_engine_snippet.js");
                        if (File.Exists(localJs)) script = File.ReadAllText(localJs, Encoding.UTF8);
                    }
                    if (!string.IsNullOrEmpty(script))
                    {
                        string err;
                        bool ok = CdpMemoryInjector.InjectScript(port, script, out err, true);
                        if (trayIcon != null)
                        {
                            trayIcon.ShowBalloonTip(1800, ok ? "汉化已刷新" : "热注入提示", ok ? "已成功向运行中的 Antigravity 热重载最新版纯汉化引擎。" : ("注入失败：" + err), ok ? ToolTipIcon.Info : ToolTipIcon.Warning);
                        }
                    }
                }
                catch {}
            });
        }

        private void LaunchOrRestartZhAntigravity()
        {
            if (string.IsNullOrEmpty(appPath)) LocateAntigravity();
            string exePath = string.IsNullOrEmpty(appPath) ? "" : Path.Combine(appPath, "Antigravity.exe");
            if (string.IsNullOrEmpty(exePath) || !File.Exists(exePath))
            {
                MessageBox.Show("未能找到 Antigravity.exe 主程序！", "提示", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                return;
            }
            Process[] procs = Process.GetProcessesByName("Antigravity");
            if (procs != null && procs.Length > 0)
            {
                int port = CdpMemoryInjector.DetectActivePort();
                if (port > 0)
                {
                    TriggerManualHotInject();
                    return;
                }
                DialogResult dr = MessageBox.Show("检测到 Antigravity 正在以原版模式运行（未开启调试端口）。\n\n是否关闭当前窗口并立即以「纯汉化守护模式」重新启动？", "以纯汉化模式重启", MessageBoxButtons.YesNo, MessageBoxIcon.Question);
                if (dr != DialogResult.Yes) return;
                foreach (Process p in procs)
                {
                    try { p.Kill(); } catch {}
                }
                Thread.Sleep(700);
            }
            CdpMemoryInjector.ClearInjectedCache();
            bool useMem = chkLargeMemory == null || chkLargeMemory.Checked;
            string launchArgs = "--remote-debugging-port=23664" + (useMem ? " --js-flags=\"--max-old-space-size=8192\"" : "");
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo(exePath, launchArgs);
                psi.WorkingDirectory = appPath;
                Process.Start(psi);
                memoryZhEnabled = true;
                SaveConfig();
            }
            catch (Exception ex)
            {
                MessageBox.Show("启动失败: " + ex.Message, "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        protected override void OnHandleCreated(EventArgs e)
        {
            base.OnHandleCreated(e);
            try
            {
                int darkMode = 1;
                // DWMWA_USE_IMMERSIVE_DARK_MODE (Win10 20H1+ = 20, 兼容旧版 = 19)
                if (DwmSetWindowAttribute(Handle, 20, ref darkMode, sizeof(int)) != 0)
                {
                    DwmSetWindowAttribute(Handle, 19, ref darkMode, sizeof(int));
                }
                int cornerPref = 2; // DWMWCP_ROUND
                DwmSetWindowAttribute(Handle, 33, ref cornerPref, sizeof(int));
                // Win11 沉浸式深色标题栏 (#0B0B0E) 与细边框 (#2D2D34) — COLORREF (0x00BBGGRR)
                int captionColor = 0x000E0B0B;
                DwmSetWindowAttribute(Handle, 35, ref captionColor, sizeof(int));
                int borderColor = 0x00342D2D;
                DwmSetWindowAttribute(Handle, 34, ref borderColor, sizeof(int));
            }
            catch {}
        }

        private void InitializeComponent()
        {
            Text = "Antigravity 汉化管理中心 " + APP_VERSION;
            ClientSize = new Size(840, 640);
            StartPosition = FormStartPosition.CenterScreen;
            FormBorderStyle = FormBorderStyle.FixedSingle;
            MaximizeBox = false;
            BackColor = Color.FromArgb(11, 11, 14);
            ForeColor = Color.FromArgb(245, 245, 247);
            Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Regular);

            try
            {
                Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
            }
            catch
            {
                try
                {
                    string icoPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "app.ico");
                    if (File.Exists(icoPath)) Icon = new Icon(icoPath);
                }
                catch {}
            }

            progressBar = new M3LinearProgressBar();
            progressBar.Location = new Point(0, 0);
            progressBar.Width = 840;
            progressBar.Visible = false;
            Controls.Add(progressBar);

            // ====================================================================
            // 1. 左侧边栏 (完全对齐 Antigravity 官方设置页侧边栏 #121216)
            // ====================================================================
            panelSidebar = new Panel();
            panelSidebar.Location = new Point(0, 0);
            panelSidebar.Size = new Size(224, 640);
            panelSidebar.BackColor = Color.FromArgb(18, 18, 22);

            Panel sidebarDivider = new Panel();
            sidebarDivider.Location = new Point(223, 0);
            sidebarDivider.Size = new Size(1, 640);
            sidebarDivider.BackColor = Color.FromArgb(36, 36, 43);
            panelSidebar.Controls.Add(sidebarDivider);

            logoBox = new AntigravityLogoBox();
            logoBox.Location = new Point(18, 20);
            logoBox.Size = new Size(36, 36);

            lblAppTitle = new Label();
            lblAppTitle.Text = "Antigravity";
            lblAppTitle.Font = new Font("Microsoft YaHei UI", 11.2f, FontStyle.Bold);
            lblAppTitle.ForeColor = Color.FromArgb(255, 255, 255);
            lblAppTitle.BackColor = Color.Transparent;
            lblAppTitle.Location = new Point(62, 18);
            lblAppTitle.AutoSize = true;

            Label lblBrandSub = new Label();
            lblBrandSub.Text = "汉化中心";
            lblBrandSub.Font = new Font("Microsoft YaHei UI", 8.2f);
            lblBrandSub.ForeColor = Color.FromArgb(168, 169, 178);
            lblBrandSub.BackColor = Color.Transparent;
            lblBrandSub.Location = new Point(63, 41);
            lblBrandSub.AutoSize = true;

            lblVerPill = new Label();
            lblVerPill.Text = APP_VERSION;
            lblVerPill.Font = new Font("Microsoft YaHei UI", 7.6f, FontStyle.Bold);
            lblVerPill.ForeColor = Color.FromArgb(156, 190, 221);
            lblVerPill.Location = new Point(0, 0);
            lblVerPill.Size = new Size(52, 18);
            lblVerPill.TextAlign = ContentAlignment.MiddleCenter;

            M3Card cardVerPill = new M3Card();
            cardVerPill.Location = new Point(122, 40);
            cardVerPill.Size = new Size(52, 18);
            cardVerPill.CornerRadius = 5;
            cardVerPill.CardBackColor = Color.FromArgb(24, 34, 52);
            cardVerPill.CardBottomColor = Color.FromArgb(24, 34, 52);
            cardVerPill.BorderColor = Color.FromArgb(47, 113, 227);
            cardVerPill.BackColor = Color.FromArgb(18, 18, 22);
            cardVerPill.Controls.Add(lblVerPill);

            btnUpdateNotice = new M3Button();
            btnUpdateNotice.Text = "发现新版";
            btnUpdateNotice.Font = new Font("Microsoft YaHei UI", 8f, FontStyle.Bold);
            btnUpdateNotice.Location = new Point(16, 68);
            btnUpdateNotice.Size = new Size(190, 26);
            btnUpdateNotice.CornerRadius = 6;
            btnUpdateNotice.IsPrimary = true;
            btnUpdateNotice.Visible = false;
            btnUpdateNotice.Click += (s, e) => PromptUpdateDialog();

            // 侧边栏分组一：偏好设置
            Label lblNavGroup1 = new Label();
            lblNavGroup1.Text = "偏好设置";
            lblNavGroup1.Font = new Font("Microsoft YaHei UI", 8f, FontStyle.Bold);
            lblNavGroup1.ForeColor = Color.FromArgb(118, 119, 128);
            lblNavGroup1.BackColor = Color.Transparent;
            lblNavGroup1.Location = new Point(18, 108);
            lblNavGroup1.AutoSize = true;

            btnNavControl = new M3Button();
            btnNavControl.Text = "汉化控制";
            btnNavControl.Font = new Font("Microsoft YaHei UI", 9.2f, FontStyle.Regular);
            btnNavControl.Location = new Point(12, 130);
            btnNavControl.Size = new Size(198, 36);
            btnNavControl.IsSidebarNav = true;
            btnNavControl.NavIconType = 1;
            btnNavControl.IsSelected = true;
            btnNavControl.CornerRadius = 8;
            btnNavControl.Click += (s, e) => SwitchTab(0);

            btnNavDict = new M3Button();
            btnNavDict.Text = "词条自定义";
            btnNavDict.Font = new Font("Microsoft YaHei UI", 9.2f, FontStyle.Regular);
            btnNavDict.Location = new Point(12, 170);
            btnNavDict.Size = new Size(198, 36);
            btnNavDict.IsSidebarNav = true;
            btnNavDict.NavIconType = 2;
            btnNavDict.IsSelected = false;
            btnNavDict.CornerRadius = 8;
            btnNavDict.Click += (s, e) => SwitchTab(1);

            // 侧边栏分组二：项目与支持
            Label lblNavGroup2 = new Label();
            lblNavGroup2.Text = "项目与支持";
            lblNavGroup2.Font = new Font("Microsoft YaHei UI", 8f, FontStyle.Bold);
            lblNavGroup2.ForeColor = Color.FromArgb(118, 119, 128);
            lblNavGroup2.BackColor = Color.Transparent;
            lblNavGroup2.Location = new Point(18, 224);
            lblNavGroup2.AutoSize = true;

            btnNavAbout = new M3Button();
            btnNavAbout.Text = "关于";
            btnNavAbout.Font = new Font("Microsoft YaHei UI", 9.2f, FontStyle.Regular);
            btnNavAbout.Location = new Point(12, 246);
            btnNavAbout.Size = new Size(198, 36);
            btnNavAbout.IsSidebarNav = true;
            btnNavAbout.NavIconType = 3;
            btnNavAbout.IsSelected = false;
            btnNavAbout.CornerRadius = 8;
            btnNavAbout.Click += (s, e) => SwitchTab(2);

            // 侧边栏底部状态区
            Panel sepSidebarBottom = new Panel();
            sepSidebarBottom.Location = new Point(16, 488);
            sepSidebarBottom.Size = new Size(190, 1);
            sepSidebarBottom.BackColor = Color.FromArgb(36, 36, 43);

            pillStatus = new M3PillBadge();
            pillStatus.Location = new Point(16, 502);
            pillStatus.Size = new Size(190, 30);

            lblSubTitle = new Label();
            lblSubTitle.Text = "正在侦测本地客户端...";
            lblSubTitle.Font = new Font("Microsoft YaHei UI", 8f);
            lblSubTitle.ForeColor = Color.FromArgb(136, 137, 144);
            lblSubTitle.BackColor = Color.Transparent;
            lblSubTitle.Location = new Point(18, 538);
            lblSubTitle.Size = new Size(188, 38);

            btnSponsorFooter = new Label();
            btnSponsorFooter.Text = "请作者喝瓶冰阔乐";
            btnSponsorFooter.Font = new Font("Microsoft YaHei UI", 8.4f, FontStyle.Bold);
            btnSponsorFooter.ForeColor = Color.FromArgb(243, 201, 73);
            btnSponsorFooter.BackColor = Color.Transparent;
            btnSponsorFooter.Location = new Point(14, 594);
            btnSponsorFooter.Size = new Size(194, 24);
            btnSponsorFooter.TextAlign = ContentAlignment.MiddleCenter;
            btnSponsorFooter.Cursor = Cursors.Hand;
            btnSponsorFooter.Click += (s, e) => {
                if (!string.IsNullOrEmpty(latestVersion))
                {
                    PromptUpdateDialog();
                }
                else
                {
                    SwitchTab(2);
                }
            };

            panelSidebar.Controls.Add(logoBox);
            panelSidebar.Controls.Add(lblAppTitle);
            panelSidebar.Controls.Add(lblBrandSub);
            panelSidebar.Controls.Add(cardVerPill);
            panelSidebar.Controls.Add(btnUpdateNotice);
            panelSidebar.Controls.Add(lblNavGroup1);
            panelSidebar.Controls.Add(btnNavControl);
            panelSidebar.Controls.Add(btnNavDict);
            panelSidebar.Controls.Add(lblNavGroup2);
            panelSidebar.Controls.Add(btnNavAbout);
            panelSidebar.Controls.Add(sepSidebarBottom);
            panelSidebar.Controls.Add(pillStatus);
            panelSidebar.Controls.Add(lblSubTitle);
            panelSidebar.Controls.Add(btnSponsorFooter);
            Controls.Add(panelSidebar);

            // ====================================================================
            // 2. 右侧主内容区页头 (完全复刻 Antigravity 设置页大标题风格)
            // ====================================================================
            lblPageTitle = new Label();
            lblPageTitle.Text = "汉化控制";
            lblPageTitle.Font = new Font("Microsoft YaHei UI", 14.5f, FontStyle.Bold);
            lblPageTitle.ForeColor = Color.FromArgb(255, 255, 255);
            lblPageTitle.BackColor = Color.Transparent;
            lblPageTitle.Location = new Point(252, 22);
            lblPageTitle.AutoSize = true;

            lblPageDesc = new Label();
            lblPageDesc.Text = "纯内存热注、深度固化与守护设置";
            lblPageDesc.Font = new Font("Microsoft YaHei UI", 8.5f);
            lblPageDesc.ForeColor = Color.FromArgb(148, 150, 160);
            lblPageDesc.BackColor = Color.Transparent;
            lblPageDesc.Location = new Point(253, 52);
            lblPageDesc.Size = new Size(558, 20);

            Controls.Add(lblPageTitle);
            Controls.Add(lblPageDesc);

            // ====================================================================
            // 3. 面板一：汉化控制中心 (panelControl · 宽 560)
            // ====================================================================
            panelControl = new Panel();
            panelControl.Location = new Point(252, 84);
            panelControl.Size = new Size(560, 514);
            panelControl.BackColor = Color.FromArgb(11, 11, 14);

            // 分组一：纯内存模式
            Label lblSecSafe = new Label();
            lblSecSafe.Text = "纯内存模式";
            lblSecSafe.Font = new Font("Microsoft YaHei UI", 8.6f, FontStyle.Bold);
            lblSecSafe.ForeColor = Color.FromArgb(168, 169, 178);
            lblSecSafe.Location = new Point(2, 0);
            lblSecSafe.AutoSize = true;
            panelControl.Controls.Add(lblSecSafe);

            cardSafeMode = new M3Card();
            cardSafeMode.Location = new Point(0, 20);
            cardSafeMode.Size = new Size(560, 92);

            lblSafeModeHeader = new Label();
            lblSafeModeHeader.Text = "纯内存中文";
            lblSafeModeHeader.Font = new Font("Microsoft YaHei UI", 9.5f, FontStyle.Bold);
            lblSafeModeHeader.ForeColor = Color.FromArgb(245, 245, 247);
            lblSafeModeHeader.Location = new Point(18, 10);
            lblSafeModeHeader.AutoSize = true;

            lblSafeModeDesc = new Label();
            lblSafeModeDesc.Text = "不改原版签名，自动同步本机官方词典并补全漏译";
            lblSafeModeDesc.Font = new Font("Microsoft YaHei UI", 8.2f);
            lblSafeModeDesc.ForeColor = Color.FromArgb(156, 158, 168);
            lblSafeModeDesc.Location = new Point(18, 30);
            lblSafeModeDesc.Size = new Size(524, 18);

            btnSafeStart = new M3Button();
            btnSafeStart.Text = "安全启动官方原版";
            btnSafeStart.IsPrimary = true;
            btnSafeStart.Location = new Point(18, 52);
            btnSafeStart.Size = new Size(408, 31);
            btnSafeStart.Click += BtnSafeStart_Click;

            btnReloadWindow = new M3Button();
            btnReloadWindow.Text = "刷新窗口";
            btnReloadWindow.IsPrimary = false;
            btnReloadWindow.Location = new Point(436, 52);
            btnReloadWindow.Size = new Size(106, 31);
            btnReloadWindow.Enabled = false;
            btnReloadWindow.Click += BtnReloadWindow_Click;

            cardSafeMode.Controls.Add(lblSafeModeHeader);
            cardSafeMode.Controls.Add(lblSafeModeDesc);
            cardSafeMode.Controls.Add(btnSafeStart);
            cardSafeMode.Controls.Add(btnReloadWindow);
            panelControl.Controls.Add(cardSafeMode);

            // 分组二：深度固化
            Label lblSecSolid = new Label();
            lblSecSolid.Text = "深度固化";
            lblSecSolid.Font = new Font("Microsoft YaHei UI", 8.6f, FontStyle.Bold);
            lblSecSolid.ForeColor = Color.FromArgb(168, 169, 178);
            lblSecSolid.Location = new Point(2, 120);
            lblSecSolid.AutoSize = true;
            panelControl.Controls.Add(lblSecSolid);

            cardSolidMode = new M3Card();
            cardSolidMode.Location = new Point(0, 140);
            cardSolidMode.Size = new Size(560, 92);

            lblSolidModeHeader = new Label();
            lblSolidModeHeader.Text = "微创固化补丁";
            lblSolidModeHeader.Font = new Font("Microsoft YaHei UI", 9.5f, FontStyle.Bold);
            lblSolidModeHeader.ForeColor = Color.FromArgb(245, 245, 247);
            lblSolidModeHeader.Location = new Point(18, 10);
            lblSolidModeHeader.AutoSize = true;

            lblSolidModeDesc = new Label();
            lblSolidModeDesc.Text = "支持原生右键汉化与直接启动，随时可一键还原";
            lblSolidModeDesc.Font = new Font("Microsoft YaHei UI", 8.2f);
            lblSolidModeDesc.ForeColor = Color.FromArgb(156, 158, 168);
            lblSolidModeDesc.Location = new Point(18, 30);
            lblSolidModeDesc.Size = new Size(524, 18);

            btnInstall = new M3Button();
            btnInstall.Text = "深度固化";
            btnInstall.IsPrimary = false;
            btnInstall.Location = new Point(18, 52);
            btnInstall.Size = new Size(256, 31);
            btnInstall.Click += BtnInstall_Click;

            btnRestore = new M3Button();
            btnRestore.Text = "恢复原版";
            btnRestore.IsDanger = true;
            btnRestore.Location = new Point(286, 52);
            btnRestore.Size = new Size(256, 31);
            btnRestore.Click += BtnRestore_Click;

            cardSolidMode.Controls.Add(lblSolidModeHeader);
            cardSolidMode.Controls.Add(lblSolidModeDesc);
            cardSolidMode.Controls.Add(btnInstall);
            cardSolidMode.Controls.Add(btnRestore);
            panelControl.Controls.Add(cardSolidMode);

            // 分组三：守护与偏好 (复刻官方设置行列表)
            lblSettingsHeader = new Label();
            lblSettingsHeader.Text = "守护与偏好";
            lblSettingsHeader.Font = new Font("Microsoft YaHei UI", 8.6f, FontStyle.Bold);
            lblSettingsHeader.ForeColor = Color.FromArgb(168, 169, 178);
            lblSettingsHeader.Location = new Point(2, 240);
            lblSettingsHeader.AutoSize = true;
            panelControl.Controls.Add(lblSettingsHeader);

            cardSettings = new M3Card();
            cardSettings.Location = new Point(0, 260);
            cardSettings.Size = new Size(560, 146);

            // 第 1 行：开机静默托盘守护
            lblAutoHealTitle = new Label();
            lblAutoHealTitle.Text = "开机托盘守护";
            lblAutoHealTitle.ForeColor = Color.FromArgb(245, 245, 247);
            lblAutoHealTitle.Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Bold);
            lblAutoHealTitle.Location = new Point(18, 7);
            lblAutoHealTitle.AutoSize = true;
            lblAutoHealTitle.Cursor = Cursors.Hand;

            lblAutoHealDesc = new Label();
            lblAutoHealDesc.Text = "静默常驻托盘，重启客户端自动挂回中文";
            lblAutoHealDesc.Font = new Font("Microsoft YaHei UI", 8f);
            lblAutoHealDesc.ForeColor = Color.FromArgb(156, 158, 168);
            lblAutoHealDesc.Location = new Point(18, 25);
            lblAutoHealDesc.Size = new Size(466, 16);

            chkAutoHeal = new M3ToggleSwitch();
            chkAutoHeal.Location = new Point(502, 13);
            chkAutoHeal.CheckedChanged += (s, e) => { if (isInitializing) return; SaveConfig(); try { SetAutoHealRegistry(chkAutoHeal.Checked); if (trayItemAutostart != null) trayItemAutostart.Checked = chkAutoHeal.Checked; } catch {} };
            lblAutoHealTitle.Click += (s, e) => { chkAutoHeal.Checked = !chkAutoHeal.Checked; };

            Panel sep1 = new Panel();
            sep1.Location = new Point(18, 48);
            sep1.Size = new Size(524, 1);
            sep1.BackColor = Color.FromArgb(38, 38, 44);

            // 第 2 行：V8 大内存守护
            lblLargeMemoryTitle = new Label();
            lblLargeMemoryTitle.Text = "V8 8GB 大内存";
            lblLargeMemoryTitle.ForeColor = Color.FromArgb(245, 245, 247);
            lblLargeMemoryTitle.Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Bold);
            lblLargeMemoryTitle.Location = new Point(18, 56);
            lblLargeMemoryTitle.AutoSize = true;
            lblLargeMemoryTitle.Cursor = Cursors.Hand;

            lblLargeMemoryDesc = new Label();
            lblLargeMemoryDesc.Text = "拉满 8GB 堆内存上限，减少长会话崩溃";
            lblLargeMemoryDesc.Font = new Font("Microsoft YaHei UI", 8f);
            lblLargeMemoryDesc.ForeColor = Color.FromArgb(156, 158, 168);
            lblLargeMemoryDesc.Location = new Point(18, 74);
            lblLargeMemoryDesc.Size = new Size(466, 16);

            chkLargeMemory = new M3ToggleSwitch();
            chkLargeMemory.Location = new Point(502, 62);
            chkLargeMemory.Checked = true;
            chkLargeMemory.CheckedChanged += (s, e) => { if (isInitializing) return; SaveConfig(); try { ApplyAllShortcutArgs(chkLargeMemory.Checked, chkHookShortcut != null && chkHookShortcut.Checked); } catch {} };
            lblLargeMemoryTitle.Click += (s, e) => { chkLargeMemory.Checked = !chkLargeMemory.Checked; };

            Panel sep2 = new Panel();
            sep2.Location = new Point(18, 97);
            sep2.Size = new Size(524, 1);
            sep2.BackColor = Color.FromArgb(38, 38, 44);

            // 第 3 行：接管快捷方式
            lblHookShortcutTitle = new Label();
            lblHookShortcutTitle.Text = "接管官方快捷方式";
            lblHookShortcutTitle.ForeColor = Color.FromArgb(245, 245, 247);
            lblHookShortcutTitle.Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Bold);
            lblHookShortcutTitle.Location = new Point(18, 105);
            lblHookShortcutTitle.AutoSize = true;
            lblHookShortcutTitle.Cursor = Cursors.Hand;

            lblHookShortcutDesc = new Label();
            lblHookShortcutDesc.Text = "自动写入 23664 调试与大内存参数";
            lblHookShortcutDesc.Font = new Font("Microsoft YaHei UI", 8f);
            lblHookShortcutDesc.ForeColor = Color.FromArgb(156, 158, 168);
            lblHookShortcutDesc.Location = new Point(18, 123);
            lblHookShortcutDesc.Size = new Size(466, 16);

            chkHookShortcut = new M3ToggleSwitch();
            chkHookShortcut.Location = new Point(502, 111);
            chkHookShortcut.Checked = true;
            chkHookShortcut.CheckedChanged += (s, e) => { if (isInitializing) return; SaveConfig(); try { ApplyAllShortcutArgs(chkLargeMemory.Checked, chkHookShortcut.Checked); } catch {} };
            lblHookShortcutTitle.Click += (s, e) => { chkHookShortcut.Checked = !chkHookShortcut.Checked; };

            cardSettings.Controls.Add(lblAutoHealTitle);
            cardSettings.Controls.Add(lblAutoHealDesc);
            cardSettings.Controls.Add(chkAutoHeal);
            cardSettings.Controls.Add(sep1);
            cardSettings.Controls.Add(lblLargeMemoryTitle);
            cardSettings.Controls.Add(lblLargeMemoryDesc);
            cardSettings.Controls.Add(chkLargeMemory);
            cardSettings.Controls.Add(sep2);
            cardSettings.Controls.Add(lblHookShortcutTitle);
            cardSettings.Controls.Add(lblHookShortcutDesc);
            cardSettings.Controls.Add(chkHookShortcut);
            panelControl.Controls.Add(cardSettings);

            // 底部对称双卡片网格：原生侧边栏面板（左） + 缓存清理（右）
            cardSidebarPlugin = new M3Card();
            cardSidebarPlugin.Location = new Point(0, 416);
            cardSidebarPlugin.Size = new Size(274, 94);

            lblSidebarPluginHeader = new Label();
            lblSidebarPluginHeader.Text = "原生侧边栏面板";
            lblSidebarPluginHeader.Font = new Font("Microsoft YaHei UI", 9.2f, FontStyle.Bold);
            lblSidebarPluginHeader.ForeColor = Color.FromArgb(245, 245, 247);
            lblSidebarPluginHeader.Location = new Point(16, 11);
            lblSidebarPluginHeader.AutoSize = true;

            lblSidebarPluginStatus = new Label();
            lblSidebarPluginStatus.Text = "未安装，一键接入原生侧边栏";
            lblSidebarPluginStatus.Font = new Font("Microsoft YaHei UI", 7.9f);
            lblSidebarPluginStatus.ForeColor = Color.FromArgb(156, 158, 168);
            lblSidebarPluginStatus.Location = new Point(16, 31);
            lblSidebarPluginStatus.Size = new Size(242, 18);

            btnSidebarPlugin = new M3Button();
            btnSidebarPlugin.Text = "安装侧边栏";
            btnSidebarPlugin.IsPrimary = true;
            btnSidebarPlugin.Location = new Point(16, 53);
            btnSidebarPlugin.Size = new Size(242, 30);
            btnSidebarPlugin.Click += BtnSidebarPlugin_Click;

            cardSidebarPlugin.Controls.Add(lblSidebarPluginHeader);
            cardSidebarPlugin.Controls.Add(lblSidebarPluginStatus);
            cardSidebarPlugin.Controls.Add(btnSidebarPlugin);
            panelControl.Controls.Add(cardSidebarPlugin);

            cardMaintenance = new M3Card();
            cardMaintenance.Location = new Point(286, 416);
            cardMaintenance.Size = new Size(274, 94);

            lblMaintHeader = new Label();
            lblMaintHeader.Text = "缓存清理";
            lblMaintHeader.Font = new Font("Microsoft YaHei UI", 9.2f, FontStyle.Bold);
            lblMaintHeader.ForeColor = Color.FromArgb(245, 245, 247);
            lblMaintHeader.Location = new Point(16, 11);
            lblMaintHeader.AutoSize = true;

            lblCacheSize = new Label();
            lblCacheSize.Text = "正在计算缓存体积...";
            lblCacheSize.Font = new Font("Microsoft YaHei UI", 7.9f);
            lblCacheSize.ForeColor = Color.FromArgb(156, 158, 168);
            lblCacheSize.Location = new Point(16, 31);
            lblCacheSize.Size = new Size(242, 18);

            btnCleanCache = new M3Button();
            btnCleanCache.Text = "清理缓存";
            btnCleanCache.Location = new Point(16, 53);
            btnCleanCache.Size = new Size(242, 30);
            btnCleanCache.Click += BtnCleanCache_Click;

            cardMaintenance.Controls.Add(lblMaintHeader);
            cardMaintenance.Controls.Add(lblCacheSize);
            cardMaintenance.Controls.Add(btnCleanCache);
            panelControl.Controls.Add(cardMaintenance);

            Controls.Add(panelControl);

            // ====================================================================
            // 4. 面板二：词条自定义中心 (panelDict · 宽 560)
            // ====================================================================
            panelDict = new Panel();
            panelDict.Location = new Point(252, 84);
            panelDict.Size = new Size(560, 514);
            panelDict.BackColor = Color.FromArgb(11, 11, 14);
            panelDict.Visible = false;

            cardDictSearch = new M3Card();
            cardDictSearch.Location = new Point(0, 0);
            cardDictSearch.Size = new Size(560, 52);

            boxSearchInput = new M3Card();
            boxSearchInput.Location = new Point(12, 10);
            boxSearchInput.Size = new Size(236, 32);
            boxSearchInput.CornerRadius = 8;
            boxSearchInput.CardBackColor = Color.FromArgb(15, 15, 19);
            boxSearchInput.CardBottomColor = Color.FromArgb(15, 15, 19);
            boxSearchInput.BorderColor = Color.FromArgb(48, 48, 56);

            txtSearch = new TextBox();
            txtSearch.Location = new Point(10, 6);
            txtSearch.Size = new Size(216, 20);
            txtSearch.BackColor = Color.FromArgb(15, 15, 19);
            txtSearch.ForeColor = Color.FromArgb(245, 245, 247);
            txtSearch.BorderStyle = BorderStyle.None;
            txtSearch.Font = new Font("Microsoft YaHei UI", 9f);
            txtSearch.TextChanged += (s, e) => FilterDictionary();
            txtSearch.HandleCreated += (s, e) => { try { SendMessage(txtSearch.Handle, EM_SETCUEBANNER, 0, "搜索英文或中文词条..."); } catch {} };
            boxSearchInput.Controls.Add(txtSearch);

            lblDictStats = new Label();
            lblDictStats.Text = "共 0 条词条 (自定义 0)";
            lblDictStats.Location = new Point(256, 18);
            lblDictStats.AutoSize = true;
            lblDictStats.ForeColor = Color.FromArgb(168, 169, 178);
            lblDictStats.Font = new Font("Microsoft YaHei UI", 8.2f);

            lblOnlyCustomText = new Label();
            lblOnlyCustomText.Text = "仅自定义";
            lblOnlyCustomText.Location = new Point(448, 18);
            lblOnlyCustomText.AutoSize = true;
            lblOnlyCustomText.ForeColor = Color.FromArgb(215, 216, 224);
            lblOnlyCustomText.Font = new Font("Microsoft YaHei UI", 8.2f);
            lblOnlyCustomText.Cursor = Cursors.Hand;

            chkOnlyCustom = new M3ToggleSwitch();
            chkOnlyCustom.Location = new Point(506, 15);
            chkOnlyCustom.CheckedChanged += (s, e) => FilterDictionary();
            lblOnlyCustomText.Click += (s, e) => { chkOnlyCustom.Checked = !chkOnlyCustom.Checked; };

            cardDictSearch.Controls.Add(boxSearchInput);
            cardDictSearch.Controls.Add(lblDictStats);
            cardDictSearch.Controls.Add(lblOnlyCustomText);
            cardDictSearch.Controls.Add(chkOnlyCustom);
            panelDict.Controls.Add(cardDictSearch);

            // 列表卡片（暗黑自绘表头与行）
            cardDictList = new M3Card();
            cardDictList.Location = new Point(0, 62);
            cardDictList.Size = new Size(560, 294);

            listDict = new ListView();
            listDict.Location = new Point(8, 8);
            listDict.Size = new Size(544, 278);
            listDict.View = View.Details;
            listDict.FullRowSelect = true;
            listDict.GridLines = false;
            listDict.OwnerDraw = true;
            listDict.HeaderStyle = ColumnHeaderStyle.Nonclickable;
            listDict.BackColor = Color.FromArgb(18, 18, 22);
            listDict.ForeColor = Color.FromArgb(232, 233, 238);
            listDict.BorderStyle = BorderStyle.None;
            listDict.Font = new Font("Microsoft YaHei UI", 8.6f);
            listHeaderFont = new Font("Microsoft YaHei UI", 8.2f, FontStyle.Bold);
            listCustomFont = new Font("Microsoft YaHei UI", 8.5f, FontStyle.Bold);
            try
            {
                PropertyInfo dbProp = typeof(Control).GetProperty("DoubleBuffered", BindingFlags.Instance | BindingFlags.NonPublic);
                if (dbProp != null) dbProp.SetValue(listDict, true, null);
            }
            catch {}
            ImageList rowSpacer = new ImageList();
            rowSpacer.ImageSize = new Size(1, 25);
            listDict.SmallImageList = rowSpacer;
            listDict.Columns.Add("英文原文", 232);
            listDict.Columns.Add("中文翻译 (生效中)", 220);
            listDict.Columns.Add("状态", 70);
            listDict.DrawColumnHeader += ListDict_DrawColumnHeader;
            listDict.DrawItem += (s, e) => {};
            listDict.DrawSubItem += ListDict_DrawSubItem;
            listDict.SelectedIndexChanged += ListDict_SelectedIndexChanged;

            cardDictList.Controls.Add(listDict);
            panelDict.Controls.Add(cardDictList);

            // 编辑卡片
            cardDictEdit = new M3Card();
            cardDictEdit.Location = new Point(0, 366);
            cardDictEdit.Size = new Size(560, 96);

            lblEditTitle = new Label();
            lblEditTitle.Text = "编辑词条（保存后点下方按钮热生效）";
            lblEditTitle.Location = new Point(14, 10);
            lblEditTitle.AutoSize = true;
            lblEditTitle.ForeColor = Color.FromArgb(156, 158, 168);
            lblEditTitle.Font = new Font("Microsoft YaHei UI", 8.2f);

            boxEditEn = new M3Card();
            boxEditEn.Location = new Point(14, 34);
            boxEditEn.Size = new Size(196, 32);
            boxEditEn.CornerRadius = 8;
            boxEditEn.CardBackColor = Color.FromArgb(15, 15, 19);
            boxEditEn.CardBottomColor = Color.FromArgb(15, 15, 19);
            boxEditEn.BorderColor = Color.FromArgb(48, 48, 56);

            txtEditEn = new TextBox();
            txtEditEn.Location = new Point(10, 6);
            txtEditEn.Size = new Size(176, 20);
            txtEditEn.BackColor = Color.FromArgb(15, 15, 19);
            txtEditEn.ForeColor = Color.FromArgb(245, 245, 247);
            txtEditEn.BorderStyle = BorderStyle.None;
            txtEditEn.HandleCreated += (s, e) => { try { SendMessage(txtEditEn.Handle, EM_SETCUEBANNER, 0, "英文原词"); } catch {} };
            boxEditEn.Controls.Add(txtEditEn);

            boxEditZh = new M3Card();
            boxEditZh.Location = new Point(218, 34);
            boxEditZh.Size = new Size(196, 32);
            boxEditZh.CornerRadius = 8;
            boxEditZh.CardBackColor = Color.FromArgb(15, 15, 19);
            boxEditZh.CardBottomColor = Color.FromArgb(15, 15, 19);
            boxEditZh.BorderColor = Color.FromArgb(48, 48, 56);

            txtEditZh = new TextBox();
            txtEditZh.Location = new Point(10, 6);
            txtEditZh.Size = new Size(176, 20);
            txtEditZh.BackColor = Color.FromArgb(15, 15, 19);
            txtEditZh.ForeColor = Color.FromArgb(245, 245, 247);
            txtEditZh.BorderStyle = BorderStyle.None;
            txtEditZh.HandleCreated += (s, e) => { try { SendMessage(txtEditZh.Handle, EM_SETCUEBANNER, 0, "中文翻译"); } catch {} };
            boxEditZh.Controls.Add(txtEditZh);

            btnSaveWord = new M3Button();
            btnSaveWord.Text = "保存";
            btnSaveWord.Location = new Point(424, 34);
            btnSaveWord.Size = new Size(58, 32);
            btnSaveWord.IsPrimary = true;
            btnSaveWord.Click += BtnSaveWord_Click;

            btnResetWord = new M3Button();
            btnResetWord.Text = "还原";
            btnResetWord.Location = new Point(488, 34);
            btnResetWord.Size = new Size(58, 32);
            btnResetWord.IsDanger = true;
            btnResetWord.Click += BtnResetWord_Click;

            cardDictEdit.Size = new Size(560, 82);
            cardDictEdit.Controls.Add(lblEditTitle);
            cardDictEdit.Controls.Add(boxEditEn);
            cardDictEdit.Controls.Add(boxEditZh);
            cardDictEdit.Controls.Add(btnSaveWord);
            cardDictEdit.Controls.Add(btnResetWord);
            panelDict.Controls.Add(cardDictEdit);

            // 底部操作栏按钮组
            btnApplyHot = new M3Button();
            btnApplyHot.Text = "应用并热生效";
            btnApplyHot.IsPrimary = true;
            btnApplyHot.Location = new Point(0, 464);
            btnApplyHot.Size = new Size(230, 34);
            btnApplyHot.Click += BtnApplyHot_Click;

            btnExportDict = new M3Button();
            btnExportDict.Text = "导出";
            btnExportDict.Location = new Point(240, 464);
            btnExportDict.Size = new Size(100, 34);
            btnExportDict.Click += BtnExportDict_Click;

            btnImportDict = new M3Button();
            btnImportDict.Text = "导入";
            btnImportDict.Location = new Point(350, 464);
            btnImportDict.Size = new Size(100, 34);
            btnImportDict.Click += BtnImportDict_Click;

            btnClearAllCustom = new M3Button();
            btnClearAllCustom.Text = "清空";
            btnClearAllCustom.IsDanger = true;
            btnClearAllCustom.Location = new Point(460, 464);
            btnClearAllCustom.Size = new Size(100, 34);
            btnClearAllCustom.Click += BtnClearAllCustom_Click;

            panelDict.Controls.Add(btnApplyHot);
            panelDict.Controls.Add(btnExportDict);
            panelDict.Controls.Add(btnImportDict);
            panelDict.Controls.Add(btnClearAllCustom);

            Controls.Add(panelDict);

            // ====================================================================
            // 5. 面板三：关于与更新日志 (panelAbout · 宽 560)
            // ====================================================================
            panelAbout = new Panel();
            panelAbout.Location = new Point(252, 84);
            panelAbout.Size = new Size(560, 514);
            panelAbout.BackColor = Color.FromArgb(11, 11, 14);
            panelAbout.Visible = false;

            // 左上：赞赏支持卡片 (宽 208, 高 310)
            cardSponsor = new M3Card();
            cardSponsor.Location = new Point(0, 0);
            cardSponsor.Size = new Size(208, 310);

            cardQrFrame = new M3Card();
            cardQrFrame.Location = new Point(24, 24);
            cardQrFrame.Size = new Size(160, 160);
            cardQrFrame.CornerRadius = 12;
            cardQrFrame.CardBackColor = Color.White;
            cardQrFrame.CardBottomColor = Color.White;
            cardQrFrame.BorderColor = Color.FromArgb(220, 224, 232);

            picSponsor = new PictureBox();
            picSponsor.Location = new Point(8, 8);
            picSponsor.Size = new Size(144, 144);
            picSponsor.SizeMode = PictureBoxSizeMode.Zoom;
            picSponsor.BackColor = Color.White;
            picSponsor.Image = ExtractEmbeddedImage("sponsor_qr_png");
            cardQrFrame.Controls.Add(picSponsor);

            lblSponsorQuote = new Label();
            lblSponsorQuote.Text = "请作者喝瓶冰阔乐";
            lblSponsorQuote.Font = new Font("Microsoft YaHei UI", 10f, FontStyle.Bold);
            lblSponsorQuote.ForeColor = Color.FromArgb(243, 201, 73);
            lblSponsorQuote.Location = new Point(0, 204);
            lblSponsorQuote.Size = new Size(208, 24);
            lblSponsorQuote.TextAlign = ContentAlignment.MiddleCenter;

            lblSponsorDesc = new Label();
            lblSponsorDesc.Text = "自愿赞赏 · 微信扫码";
            lblSponsorDesc.Font = new Font("Microsoft YaHei UI", 8.2f);
            lblSponsorDesc.ForeColor = Color.FromArgb(156, 158, 168);
            lblSponsorDesc.Location = new Point(8, 234);
            lblSponsorDesc.Size = new Size(192, 24);
            lblSponsorDesc.TextAlign = ContentAlignment.MiddleCenter;

            cardSponsor.Controls.Add(cardQrFrame);
            cardSponsor.Controls.Add(lblSponsorQuote);
            cardSponsor.Controls.Add(lblSponsorDesc);
            panelAbout.Controls.Add(cardSponsor);

            // 右上：GitHub 实时更新日志卡片 (宽 340, 高 310)
            cardChangelog = new M3Card();
            cardChangelog.Location = new Point(220, 0);
            cardChangelog.Size = new Size(340, 310);

            lblChangelogHeader = new Label();
            lblChangelogHeader.Text = "更新日志";
            lblChangelogHeader.Font = new Font("Microsoft YaHei UI", 9.6f, FontStyle.Bold);
            lblChangelogHeader.ForeColor = Color.FromArgb(245, 245, 247);
            lblChangelogHeader.Location = new Point(16, 13);
            lblChangelogHeader.AutoSize = true;

            lblChangelogSource = new Label();
            lblChangelogSource.Text = "GitHub";
            lblChangelogSource.Font = new Font("Microsoft YaHei UI", 7.8f);
            lblChangelogSource.ForeColor = Color.FromArgb(136, 137, 144);
            lblChangelogSource.Location = new Point(82, 15);
            lblChangelogSource.Size = new Size(176, 18);

            btnRefreshChangelog = new M3Button();
            btnRefreshChangelog.Text = "刷新";
            btnRefreshChangelog.Font = new Font("Microsoft YaHei UI", 8f, FontStyle.Bold);
            btnRefreshChangelog.Location = new Point(272, 10);
            btnRefreshChangelog.Size = new Size(54, 24);
            btnRefreshChangelog.CornerRadius = 6;
            btnRefreshChangelog.Click += (s, e) => LoadGithubChangelogAsync(true);

            Panel sepChangelog = new Panel();
            sepChangelog.Location = new Point(14, 40);
            sepChangelog.Size = new Size(312, 1);
            sepChangelog.BackColor = Color.FromArgb(38, 38, 44);

            boxChangelog = new M3Card();
            boxChangelog.Location = new Point(12, 48);
            boxChangelog.Size = new Size(316, 250);
            boxChangelog.CornerRadius = 8;
            boxChangelog.CardBackColor = Color.FromArgb(15, 15, 19);
            boxChangelog.CardBottomColor = Color.FromArgb(15, 15, 19);
            boxChangelog.BorderColor = Color.FromArgb(42, 42, 50);

            txtChangelog = new TextBox();
            txtChangelog.Location = new Point(10, 10);
            txtChangelog.Size = new Size(296, 230);
            txtChangelog.Multiline = true;
            txtChangelog.ReadOnly = true;
            txtChangelog.WordWrap = true;
            txtChangelog.ScrollBars = ScrollBars.Vertical;
            txtChangelog.BorderStyle = BorderStyle.None;
            txtChangelog.TabStop = false;
            txtChangelog.BackColor = Color.FromArgb(15, 15, 19);
            txtChangelog.ForeColor = Color.FromArgb(212, 213, 222);
            txtChangelog.Font = new Font("Microsoft YaHei UI", 8.4f);
            txtChangelog.Text = GetBuiltinChangelogText();
            boxChangelog.Controls.Add(txtChangelog);

            cardChangelog.Controls.Add(lblChangelogHeader);
            cardChangelog.Controls.Add(lblChangelogSource);
            cardChangelog.Controls.Add(btnRefreshChangelog);
            cardChangelog.Controls.Add(sepChangelog);
            cardChangelog.Controls.Add(boxChangelog);
            panelAbout.Controls.Add(cardChangelog);

            // 下方：极简项目信息与快捷入口 (宽 560, 高 170)
            cardCopyright = new M3Card();
            cardCopyright.Location = new Point(0, 326);
            cardCopyright.Size = new Size(560, 154);

            lblCopyrightHeader = new Label();
            lblCopyrightHeader.Text = "Antigravity 汉化管理中心  " + APP_VERSION;
            lblCopyrightHeader.Font = new Font("Microsoft YaHei UI", 9.6f, FontStyle.Bold);
            lblCopyrightHeader.ForeColor = Color.FromArgb(245, 245, 247);
            lblCopyrightHeader.Location = new Point(20, 18);
            lblCopyrightHeader.Size = new Size(520, 22);

            lblCopyrightBody = new Label();
            lblCopyrightBody.Text = "维护者：YunLingHUI (GitHub: @MoFenginto)\n免费开源，仅供个人学习与效率提升，严禁商业倒卖。";
            lblCopyrightBody.Font = new Font("Microsoft YaHei UI", 8.4f);
            lblCopyrightBody.ForeColor = Color.FromArgb(156, 158, 168);
            lblCopyrightBody.Location = new Point(20, 46);
            lblCopyrightBody.Size = new Size(520, 42);

            btnCheckUpdate = new M3Button();
            btnCheckUpdate.Text = "检查更新";
            btnCheckUpdate.Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Bold);
            btnCheckUpdate.Location = new Point(20, 102);
            btnCheckUpdate.Size = new Size(252, 34);
            btnCheckUpdate.Click += (s, e) => CheckUpdateAsync(false);

            btnOpenGitHub = new M3Button();
            btnOpenGitHub.Text = "GitHub 主页";
            btnOpenGitHub.IsPrimary = true;
            btnOpenGitHub.Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Bold);
            btnOpenGitHub.Location = new Point(288, 102);
            btnOpenGitHub.Size = new Size(252, 34);
            btnOpenGitHub.Click += (s, e) => {
                try {
                    Process.Start("https://github.com/MoFenginto/Antigravity-Hans");
                } catch {}
            };

            cardCopyright.Controls.Add(lblCopyrightHeader);
            cardCopyright.Controls.Add(lblCopyrightBody);
            cardCopyright.Controls.Add(btnCheckUpdate);
            cardCopyright.Controls.Add(btnOpenGitHub);
            panelAbout.Controls.Add(cardCopyright);

            Controls.Add(panelAbout);

            // ====================================================================
            // 6. 右侧底部极简状态条
            // ====================================================================
            lblTip = new Label();
            lblTip.Text = "";
            lblTip.Font = new Font("Microsoft YaHei UI", 8.2f);
            lblTip.ForeColor = Color.FromArgb(136, 137, 144);
            lblTip.BackColor = Color.FromArgb(11, 11, 14);
            lblTip.Location = new Point(252, 608);
            lblTip.Size = new Size(560, 20);
            lblTip.TextAlign = ContentAlignment.MiddleLeft;
            Controls.Add(lblTip);
        }

        private void ListDict_DrawColumnHeader(object sender, DrawListViewColumnHeaderEventArgs e)
        {
            try
            {
                using (SolidBrush bg = new SolidBrush(Color.FromArgb(26, 26, 33)))
                {
                    e.Graphics.FillRectangle(bg, e.Bounds);
                }
                using (Pen bPen = new Pen(Color.FromArgb(45, 45, 52), 1f))
                {
                    e.Graphics.DrawLine(bPen, e.Bounds.Left, e.Bounds.Bottom - 1, e.Bounds.Right, e.Bounds.Bottom - 1);
                    e.Graphics.DrawLine(bPen, e.Bounds.Right - 1, e.Bounds.Top + 4, e.Bounds.Right - 1, e.Bounds.Bottom - 5);
                }
                Rectangle tr = new Rectangle(e.Bounds.X + 8, e.Bounds.Y, Math.Max(0, e.Bounds.Width - 12), e.Bounds.Height);
                TextRenderer.DrawText(e.Graphics, e.Header.Text, listHeaderFont ?? listDict.Font, tr, Color.FromArgb(168, 169, 178), TextFormatFlags.Left | TextFormatFlags.VerticalCenter | TextFormatFlags.EndEllipsis);
            }
            catch {}
        }

        private void ListDict_DrawSubItem(object sender, DrawListViewSubItemEventArgs e)
        {
            try
            {
                bool isSel = e.Item.Selected;
                bool isCustom = (e.Item.SubItems.Count > 2 && e.Item.SubItems[2].Text == "已自定义");
                Color rowBg = isSel
                    ? Color.FromArgb(32, 46, 74)
                    : ((e.ItemIndex % 2 == 0) ? Color.FromArgb(18, 18, 22) : Color.FromArgb(22, 22, 27));

                using (SolidBrush bg = new SolidBrush(rowBg))
                {
                    e.Graphics.FillRectangle(bg, e.Bounds);
                }

                Color fg = isSel
                    ? Color.FromArgb(255, 255, 255)
                    : (isCustom ? Color.FromArgb(155, 209, 137) : (e.ColumnIndex == 2 ? Color.FromArgb(136, 137, 144) : Color.FromArgb(230, 231, 237)));

                Rectangle tr = new Rectangle(e.Bounds.X + 8, e.Bounds.Y, Math.Max(0, e.Bounds.Width - 12), e.Bounds.Height);
                Font f = isCustom ? (listCustomFont ?? listDict.Font) : listDict.Font;
                TextRenderer.DrawText(e.Graphics, e.SubItem.Text, f, tr, fg, TextFormatFlags.Left | TextFormatFlags.VerticalCenter | TextFormatFlags.EndEllipsis);
            }
            catch {}
        }

        private void SwitchTab(bool isControl)
        {
            SwitchTab(isControl ? 0 : 1);
        }

        private void SwitchTab(int tabIndex)
        {
            btnNavControl.IsSelected = (tabIndex == 0);
            btnNavDict.IsSelected = (tabIndex == 1);
            btnNavAbout.IsSelected = (tabIndex == 2);
            if (panelSidebar != null)
            {
                panelSidebar.Invalidate(true);
                panelSidebar.Update();
            }

            if (lblPageTitle != null && lblPageDesc != null)
            {
                if (tabIndex == 0)
                {
                    SetLabelSafely(lblPageTitle, "汉化控制");
                    SetLabelSafely(lblPageDesc, "纯内存热注、深度固化与守护设置");
                }
                else if (tabIndex == 1)
                {
                    SetLabelSafely(lblPageTitle, "词条自定义");
                    SetLabelSafely(lblPageDesc, "搜索、修改并热推界面词条");
                }
                else
                {
                    SetLabelSafely(lblPageTitle, "关于");
                    SetLabelSafely(lblPageDesc, "版本信息与更新日志");
                }
            }

            panelControl.Visible = (tabIndex == 0);
            panelDict.Visible = (tabIndex == 1);
            panelAbout.Visible = (tabIndex == 2);

            if (tabIndex == 1)
            {
                CustomDictService.ReloadUserCustomFile();
                FilterDictionary();
            }
            else if (tabIndex == 2 && !hasLoadedChangelog)
            {
                LoadGithubChangelogAsync(false);
            }
        }

        private static string GetBuiltinChangelogText()
        {
            return "v1.0.0 (2026-12-23)\r\n"
                 + "• 全新 Antigravity 原生石墨黑双栏界面\r\n"
                 + "• 对齐 2.43.0 官方简体中文词库，精简旧版冗余词条\r\n"
                 + "• 纯内存模式支持自动同步本机官方静态语言包\r\n"
                 + "• 新增「刷新窗口」按钮与 GitHub 更新日志";
        }

        private static string FormatMarkdownForTextBox(string md)
        {
            if (string.IsNullOrEmpty(md)) return "";
            string s = md.Replace("\r\n", "\n").Replace("\r", "\n");
            s = Regex.Replace(s, @"(?m)^#{1,6}\s*", "");
            s = Regex.Replace(s, @"\*\*(.*?)\*\*", "$1");
            s = Regex.Replace(s, @"`([^`]+)`", "$1");
            s = Regex.Replace(s, @"\[([^\]]+)\]\([^\)]+\)", "$1");
            s = Regex.Replace(s, @"(?m)^\s*[-*]\s+", "• ");
            s = Regex.Replace(s, @"\n{3,}", "\n\n");
            return s.Trim().Replace("\n", "\r\n");
        }

        private static string ParseReleasesJsonToText(string json)
        {
            if (string.IsNullOrEmpty(json)) return "";
            List<string> sections = new List<string>();
            MatchCollection tagMatches = Regex.Matches(json, @"""tag_name""\s*:\s*""([^""]+)""");
            for (int i = 0; i < tagMatches.Count && i < 6; i++)
            {
                int start = tagMatches[i].Index;
                int end = (i + 1 < tagMatches.Count) ? tagMatches[i + 1].Index : json.Length;
                string chunk = json.Substring(start, end - start);
                string tag = tagMatches[i].Groups[1].Value.Trim();

                string dateStr = "";
                Match mDate = Regex.Match(chunk, @"""published_at""\s*:\s*""(\d{4}-\d{2}-\d{2})");
                if (mDate.Success) dateStr = "  (" + mDate.Groups[1].Value + ")";

                string body = "";
                Match mBody = Regex.Match(chunk, @"""body""\s*:\s*""((?:[^""\\]|\\.)*)""");
                if (mBody.Success)
                {
                    try { body = Regex.Unescape(mBody.Groups[1].Value); }
                    catch { body = mBody.Groups[1].Value.Replace("\\r\\n", "\n").Replace("\\n", "\n").Replace("\\\"", "\""); }
                }

                string cleanBody = FormatMarkdownForTextBox(body);
                if (string.IsNullOrEmpty(cleanBody)) cleanBody = "• 常规维护与稳定性优化";
                sections.Add("【" + tag + "】" + dateStr + "\r\n" + cleanBody);
            }
            return string.Join("\r\n\r\n", sections.ToArray());
        }

        private void LoadGithubChangelogAsync(bool forceRefresh)
        {
            if (isLoadingChangelog) return;
            if (hasLoadedChangelog && !forceRefresh) return;
            isLoadingChangelog = true;

            if (btnRefreshChangelog != null)
            {
                btnRefreshChangelog.Enabled = false;
                btnRefreshChangelog.Text = "加载中";
            }
            SetLabelSafely(lblChangelogSource, "正在从 GitHub 获取...", Color.FromArgb(156, 190, 221));

            Task.Factory.StartNew(() =>
            {
                string resultText = "";
                string sourceNote = "";

                try
                {
                    ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12 | (SecurityProtocolType)3072;

                    // 优先拉取 GitHub Releases API（实时获取各版本 Release 说明）
                    try
                    {
                        HttpWebRequest req = (HttpWebRequest)WebRequest.Create("https://api.github.com/repos/MoFenginto/Antigravity-Hans/releases?per_page=6");
                        req.Method = "GET";
                        req.UserAgent = "Antigravity-Hans-Manager/" + APP_VERSION;
                        req.Accept = "application/vnd.github+json";
                        req.Timeout = 6000;
                        req.ReadWriteTimeout = 6000;

                        using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                        using (StreamReader sr = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                        {
                            string json = sr.ReadToEnd();
                            string parsed = ParseReleasesJsonToText(json);
                            if (!string.IsNullOrEmpty(parsed))
                            {
                                resultText = parsed;
                                sourceNote = "已同步 GitHub Releases";
                            }
                        }
                    }
                    catch {}

                    // 若 API 触发限流或失败，自动无缝回退拉取仓库主分支 CHANGELOG.md（免限流）
                    if (string.IsNullOrEmpty(resultText))
                    {
                        try
                        {
                            HttpWebRequest rawReq = (HttpWebRequest)WebRequest.Create("https://raw.githubusercontent.com/MoFenginto/Antigravity-Hans/main/CHANGELOG.md");
                            rawReq.Method = "GET";
                            rawReq.UserAgent = "Antigravity-Hans-Manager/" + APP_VERSION;
                            rawReq.Timeout = 6000;
                            rawReq.ReadWriteTimeout = 6000;

                            using (HttpWebResponse rawResp = (HttpWebResponse)rawReq.GetResponse())
                            using (StreamReader sr = new StreamReader(rawResp.GetResponseStream(), Encoding.UTF8))
                            {
                                string md = sr.ReadToEnd();
                                string formatted = FormatMarkdownForTextBox(md);
                                if (!string.IsNullOrEmpty(formatted))
                                {
                                    resultText = formatted;
                                    sourceNote = "已同步 GitHub 仓库日志";
                                }
                            }
                        }
                        catch {}
                    }
                }
                catch {}

                bool syncedOnline = !string.IsNullOrEmpty(resultText);
                if (!syncedOnline)
                {
                    resultText = GetBuiltinChangelogText() + "\r\n\r\n（当前网络未连上 GitHub，已显示内置日志，可点右上角「刷新」重试）";
                    sourceNote = "离线内置日志";
                }

                try
                {
                    if (IsHandleCreated && !IsDisposed)
                    {
                        BeginInvoke(new Action(() =>
                        {
                            isLoadingChangelog = false;
                            if (syncedOnline) hasLoadedChangelog = true;
                            if (btnRefreshChangelog != null)
                            {
                                btnRefreshChangelog.Enabled = true;
                                btnRefreshChangelog.Text = "刷新";
                            }
                            if (txtChangelog != null)
                            {
                                txtChangelog.Text = resultText;
                                txtChangelog.SelectionStart = 0;
                                txtChangelog.SelectionLength = 0;
                            }
                            SetLabelSafely(
                                lblChangelogSource,
                                sourceNote,
                                syncedOnline ? Color.FromArgb(155, 209, 137) : Color.FromArgb(168, 169, 178)
                            );
                        }));
                    }
                }
                catch { isLoadingChangelog = false; }
            });
        }

        private static void SetLabelSafely(Label lbl, string text, Color? color = null)
        {
            if (lbl == null) return;
            bool changed = false;
            if (lbl.Text != text)
            {
                lbl.Text = text;
                changed = true;
            }
            if (color.HasValue && lbl.ForeColor != color.Value)
            {
                lbl.ForeColor = color.Value;
                changed = true;
            }
            if (changed && lbl.Parent != null)
            {
                lbl.Parent.Invalidate(lbl.Bounds, false);
            }
        }

        private Image ExtractEmbeddedImage(string resourceName)
        {
            try
            {
                Assembly asm = Assembly.GetExecutingAssembly();
                using (Stream stream = asm.GetManifestResourceStream(resourceName))
                {
                    if (stream != null)
                    {
                        return Image.FromStream(stream);
                    }
                }
            }
            catch {}
            try
            {
                string localPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "resources", "sponsor_qr.png");
                if (File.Exists(localPath))
                {
                    return Image.FromFile(localPath);
                }
            }
            catch {}
            return null;
        }

        private void InitDictionaryData()
        {
            try
            {
                string snippet = ExtractEmbeddedString("zh_engine_snippet_js");
                if (string.IsNullOrEmpty(snippet))
                {
                    string localJs = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "resources", "zh_engine_snippet.js");
                    if (File.Exists(localJs)) snippet = File.ReadAllText(localJs, Encoding.UTF8);
                }
                CustomDictService.Initialize(snippet);
            }
            catch {}
        }

        private void FilterDictionary()
        {
            try
            {
                listDict.BeginUpdate();
                listDict.Items.Clear();

                string q = (txtSearch.Text ?? "").Trim().ToLower();
                bool onlyCustom = chkOnlyCustom.Checked;
                var list = CustomDictService.GetAllEntries();
                int customCount = 0;
                int shown = 0;

                foreach (var item in list)
                {
                    if (item.IsCustom) customCount++;

                    if (onlyCustom && !item.IsCustom) continue;

                    if (!string.IsNullOrEmpty(q))
                    {
                        bool matchEn = item.English != null && item.English.ToLower().Contains(q);
                        bool matchZh = item.ActiveZh != null && item.ActiveZh.ToLower().Contains(q);
                        if (!matchEn && !matchZh) continue;
                    }

                    if (shown < 300)
                    {
                        ListViewItem lvi = new ListViewItem(item.English);
                        lvi.SubItems.Add(item.ActiveZh);
                        lvi.SubItems.Add(item.IsCustom ? "已自定义" : "默认");
                        lvi.BackColor = (shown % 2 == 0) ? Color.FromArgb(16, 19, 27) : Color.FromArgb(21, 25, 35);
                        if (item.IsCustom)
                        {
                            lvi.ForeColor = Color.FromArgb(134, 239, 172);
                            lvi.Font = new Font("Microsoft YaHei UI", 8.8f, FontStyle.Bold);
                        }
                        else
                        {
                            lvi.ForeColor = Color.FromArgb(209, 213, 219);
                        }
                        listDict.Items.Add(lvi);
                        shown++;
                    }
                }

                listDict.EndUpdate();
                lblDictStats.Text = string.Format("共 {0} 条 (自定义 {1})", list.Count, customCount);
            }
            catch {}
        }

        private void ListDict_SelectedIndexChanged(object sender, EventArgs e)
        {
            try
            {
                if (listDict.SelectedItems.Count > 0)
                {
                    ListViewItem item = listDict.SelectedItems[0];
                    txtEditEn.Text = item.Text;
                    txtEditZh.Text = item.SubItems.Count > 1 ? item.SubItems[1].Text : "";
                }
            }
            catch {}
        }

        private void BtnSaveWord_Click(object sender, EventArgs e)
        {
            string en = (txtEditEn.Text ?? "").Trim();
            string zh = (txtEditZh.Text ?? "").Trim();
            if (string.IsNullOrEmpty(en))
            {
                MessageBox.Show("请先指定英文原词！", "提示", MessageBoxButtons.OK, MessageBoxIcon.Information);
                return;
            }
            CustomDictService.SetCustomWord(en, zh);
            FilterDictionary();
            lblTip.Text = "词条修改已保存至本地自定义词库";
            lblTip.ForeColor = Color.FromArgb(168, 218, 181);
        }

        private void BtnResetWord_Click(object sender, EventArgs e)
        {
            string en = (txtEditEn.Text ?? "").Trim();
            if (string.IsNullOrEmpty(en)) return;
            CustomDictService.ResetWord(en);
            FilterDictionary();
            lblTip.Text = "已恢复该词条的默认官方翻译";
            lblTip.ForeColor = Color.FromArgb(185, 190, 198);
        }

        private void BtnApplyHot_Click(object sender, EventArgs e)
        {
            progressBar.Start();
            lblTip.Text = "正在保存词库并向 Antigravity 客户端热注入...";
            Application.DoEvents();

            CustomDictService.SaveUserCustomFile();
            string json = CustomDictService.GetCustomDictJson();

            int port = cachedCdpPort > 0 ? cachedCdpPort : CdpMemoryInjector.DetectActivePort();
            if (port > 0)
            {
                string err;
                bool ok = CdpMemoryInjector.PushCustomDictToClient(port, json, out err);
                progressBar.Stop();
                if (ok)
                {
                    SetLabelSafely(lblTip, "已成功热注入至客户端！界面词条已毫秒级更新生效", Color.FromArgb(168, 218, 181));
                }
                else
                {
                    SetLabelSafely(lblTip, "词库已保存至磁盘；注入提示: " + err, Color.FromArgb(245, 195, 110));
                }
            }
            else
            {
                progressBar.Stop();
                SetLabelSafely(lblTip, "自定义词库已保存！下次启动 Antigravity 时将自动以最高优先级生效", Color.FromArgb(168, 218, 181));
            }
        }

        private void BtnExportDict_Click(object sender, EventArgs e)
        {
            try
            {
                SaveFileDialog sfd = new SaveFileDialog();
                sfd.Title = "导出个性化词库";
                sfd.Filter = "JSON 文件 (*.json)|*.json";
                sfd.FileName = "antigravity_user_dict.json";
                if (sfd.ShowDialog() == DialogResult.OK)
                {
                    string json = CustomDictService.GetCustomDictJson();
                    File.WriteAllText(sfd.FileName, json, Encoding.UTF8);
                    MessageBox.Show("词库已成功导出到:\n" + sfd.FileName, "导出完成", MessageBoxButtons.OK, MessageBoxIcon.Information);
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show("导出失败: " + ex.Message, "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void BtnImportDict_Click(object sender, EventArgs e)
        {
            try
            {
                OpenFileDialog ofd = new OpenFileDialog();
                ofd.Title = "导入个性化词库";
                ofd.Filter = "JSON 文件 (*.json)|*.json|全部文件 (*.*)|*.*";
                if (ofd.ShowDialog() == DialogResult.OK)
                {
                    string json = File.ReadAllText(ofd.FileName, Encoding.UTF8);
                    if (CustomDictService.ImportJson(json))
                    {
                        FilterDictionary();
                        MessageBox.Show("成功导入并合并词库！", "导入成功", MessageBoxButtons.OK, MessageBoxIcon.Information);
                    }
                    else
                    {
                        MessageBox.Show("未能识别有效的词库 JSON 格式！", "提示", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    }
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show("导入失败: " + ex.Message, "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void BtnClearAllCustom_Click(object sender, EventArgs e)
        {
            DialogResult res = MessageBox.Show(
                "确定要清空全部自定义词条并恢复所有官方默认翻译吗？\n\n此操作不可逆，建议先导出备份。",
                "确认清空",
                MessageBoxButtons.YesNo,
                MessageBoxIcon.Question
            );
            if (res == DialogResult.Yes)
            {
                CustomDictService.ClearAllCustom();
                FilterDictionary();
                lblTip.Text = "已清空所有自定义词条";
                lblTip.ForeColor = Color.FromArgb(185, 190, 198);
            }
        }

        private volatile int cachedCdpPort = 0;
        private volatile bool isDetectingPort = false;

        private void StartBackgroundPoll()
        {
            pollTimer = new System.Windows.Forms.Timer();
            pollTimer.Interval = 2500;
            pollTimer.Tick += (s, e) =>
            {
                RefreshStateUi();

                if (!isDetectingPort)
                {
                    isDetectingPort = true;
                    ThreadPool.QueueUserWorkItem((st) =>
                    {
                        try
                        {
                            Process[] procs = Process.GetProcessesByName("Antigravity");
                            bool isRunning = procs != null && procs.Length > 0;
                            if (!isRunning)
                            {
                                CdpMemoryInjector.ClearInjectedCache();
                            }
                            int detected = isRunning ? CdpMemoryInjector.DetectActivePort() : 0;
                            cachedCdpPort = detected;

                            if (IsHandleCreated && !IsDisposed)
                            {
                                BeginInvoke(new Action(() =>
                                {
                                    RefreshStateUi();
                                    if (trayIcon != null)
                                    {
                                        string tip = isRunning
                                            ? (detected > 0 ? "汉化守护运行中 (已连接端口 " + detected + ")" : "汉化守护待命中 (客户端未开调试端口)")
                                            : "汉化守护待命中 (等待 Antigravity 启动)";
                                        if (tip.Length > 63) tip = tip.Substring(0, 63);
                                        trayIcon.Text = tip;
                                    }
                                }));
                            }

                            // 零浪费精准自动热挂：无论旧 asar 是否固化过，只要端口就绪且开启纯内存模式，发现新窗口即自动热注最新引擎（已注过的窗口自动跳过）
                            if (isRunning && detected > 0 && memoryZhEnabled)
                            {
                                string script = ExtractEmbeddedString("zh_engine_snippet_js");
                                if (string.IsNullOrEmpty(script))
                                {
                                    string localJs = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "resources", "zh_engine_snippet.js");
                                    if (File.Exists(localJs)) script = File.ReadAllText(localJs, Encoding.UTF8);
                                }
                                if (!string.IsNullOrEmpty(script))
                                {
                                    string err;
                                    CdpMemoryInjector.InjectScript(detected, script, out err, false);
                                }
                            }
                        }
                        catch {}
                        finally
                        {
                            isDetectingPort = false;
                        }
                    });
                }
            };
            pollTimer.Start();
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                if (pollTimer != null)
                {
                    pollTimer.Stop();
                    pollTimer.Dispose();
                    pollTimer = null;
                }
                if (listHeaderFont != null)
                {
                    listHeaderFont.Dispose();
                    listHeaderFont = null;
                }
                if (listCustomFont != null)
                {
                    listCustomFont.Dispose();
                    listCustomFont = null;
                }
            }
            base.Dispose(disposing);
        }

        private void LocateAntigravity()
        {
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
                        hostVersion = vi.ProductVersion ?? vi.FileVersion ?? "2.23.0";
                    }
                }
            }
            catch {}
        }

        private void LoadConfig()
        {
            try
            {
                chkAutoHeal.Checked = CheckAutoHealRegistry();
                bool hookShortcut = true;
                bool largeMemory = true;

                string appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
                string cfgPath = Path.Combine(appData, "Antigravity", "zh_settings.json");
                if (File.Exists(cfgPath))
                {
                    string content = File.ReadAllText(cfgPath);
                    Match mHook = Regex.Match(content, @"[""']hook_shortcut[""']\s*:\s*(true|false)", RegexOptions.IgnoreCase);
                    if (mHook.Success)
                    {
                        hookShortcut = mHook.Groups[1].Value.Equals("true", StringComparison.OrdinalIgnoreCase);
                    }
                    Match mMem = Regex.Match(content, @"[""']large_memory_guardian[""']\s*:\s*(true|false)", RegexOptions.IgnoreCase);
                    if (mMem.Success)
                    {
                        largeMemory = mMem.Groups[1].Value.Equals("true", StringComparison.OrdinalIgnoreCase);
                    }
                    Match mMemoryZh = Regex.Match(content, @"[""']memory_zh_enabled[""']\s*:\s*(true|false)", RegexOptions.IgnoreCase);
                    if (mMemoryZh.Success)
                    {
                        memoryZhEnabled = mMemoryZh.Groups[1].Value.Equals("true", StringComparison.OrdinalIgnoreCase);
                    }
                }
                if (chkLargeMemory != null) chkLargeMemory.Checked = largeMemory;
                if (chkHookShortcut != null) chkHookShortcut.Checked = hookShortcut;
                ApplyAllShortcutArgs(largeMemory, hookShortcut);
            }
            catch {}
        }

        private void SaveConfig()
        {
            try
            {
                string appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
                string agDir = Path.Combine(appData, "Antigravity");
                if (!Directory.Exists(agDir)) Directory.CreateDirectory(agDir);
                string cfgPath = Path.Combine(agDir, "zh_settings.json");
                bool hookVal = chkHookShortcut != null && chkHookShortcut.Checked;
                bool memVal = chkLargeMemory != null && chkLargeMemory.Checked;
                bool autoHealVal = chkAutoHeal != null && chkAutoHeal.Checked;
                string json = "{\n  \"auto_translate_thought\": false,\n  \"auto_heal_daemon\": " + (autoHealVal ? "true" : "false") + ",\n  \"large_memory_guardian\": " + (memVal ? "true" : "false") + ",\n  \"hook_shortcut\": " + (hookVal ? "true" : "false") + ",\n  \"memory_zh_enabled\": " + (memoryZhEnabled ? "true" : "false") + "\n}";
                File.WriteAllText(cfgPath, json, Encoding.UTF8);
            }
            catch {}
        }

        protected override void OnFormClosing(FormClosingEventArgs e)
        {
            if (!allowRealExit && e.CloseReason == CloseReason.UserClosing && trayIcon != null)
            {
                e.Cancel = true;
                try { SaveConfig(); } catch {}
                HideToTray(true);
                return;
            }
            try
            {
                stopShowEventThread = true;
                if (showWindowEvent != null) { try { showWindowEvent.Set(); showWindowEvent.Dispose(); } catch {} showWindowEvent = null; }
                if (trayIcon != null) { try { trayIcon.Visible = false; trayIcon.Dispose(); } catch {} trayIcon = null; }
                SaveConfig();
            }
            catch {}
            base.OnFormClosing(e);
        }

        private static string GetRealDesktopPath()
        {
            try
            {
                using (var key = Microsoft.Win32.Registry.CurrentUser.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders"))
                {
                    if (key != null)
                    {
                        object val = key.GetValue("Desktop");
                        if (val != null)
                        {
                            string expanded = Environment.ExpandEnvironmentVariables(val.ToString());
                            if (Directory.Exists(expanded)) return expanded;
                        }
                    }
                }
            }
            catch {}
            return Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
        }

        private void ApplyAllShortcutArgs(bool enableMemory, bool enableDebugPort)
        {
            try
            {
                Type shellType = Type.GetTypeFromProgID("WScript.Shell");
                if (shellType == null) return;
                dynamic shell = Activator.CreateInstance(shellType);

                List<string> args = new List<string>();
                if (enableDebugPort)
                {
                    args.Add("--remote-debugging-port=23664");
                }
                if (enableMemory)
                {
                    args.Add("--js-flags=\"--max-old-space-size=8192\"");
                }
                string finalArgs = string.Join(" ", args.ToArray());

                List<string> lnkTargets = new List<string>();
                string realDesktop = GetRealDesktopPath();
                if (Directory.Exists(realDesktop))
                {
                    lnkTargets.Add(Path.Combine(realDesktop, "Antigravity.lnk"));
                }

                string defaultDesktop = Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
                if (Directory.Exists(defaultDesktop))
                {
                    lnkTargets.Add(Path.Combine(defaultDesktop, "Antigravity.lnk"));
                }

                // 同步接管 Windows 任务栏固定的 Antigravity 快捷方式
                try
                {
                    string taskbarPinDir = Path.Combine(
                        Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),
                        @"Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar"
                    );
                    if (Directory.Exists(taskbarPinDir))
                    {
                        string[] pinFiles = Directory.GetFiles(taskbarPinDir, "*Antigravity*.lnk", SearchOption.TopDirectoryOnly);
                        foreach (string pf in pinFiles)
                        {
                            if (!lnkTargets.Contains(pf)) lnkTargets.Add(pf);
                        }
                    }
                }
                catch {}

                string startMenu = Environment.GetFolderPath(Environment.SpecialFolder.Programs);
                if (Directory.Exists(startMenu))
                {
                    lnkTargets.Add(Path.Combine(startMenu, "Antigravity.lnk"));
                    lnkTargets.Add(Path.Combine(startMenu, "Antigravity IDE", "Antigravity IDE.lnk"));

                    try
                    {
                        string[] files = Directory.GetFiles(startMenu, "*Antigravity*.lnk", SearchOption.AllDirectories);
                        foreach (string f in files)
                        {
                            if (!lnkTargets.Contains(f)) lnkTargets.Add(f);
                        }
                    }
                    catch {}
                }

                foreach (string lnk in lnkTargets)
                {
                    if (File.Exists(lnk))
                    {
                        try
                        {
                            dynamic sc = shell.CreateShortcut(lnk);
                            string tgt = "";
                            try { tgt = sc.TargetPath ?? ""; } catch {}
                            if (!string.Equals(Path.GetFileName(tgt), "Antigravity.exe", StringComparison.OrdinalIgnoreCase))
                            {
                                continue;
                            }
                            sc.Arguments = finalArgs;
                            sc.Save();
                        }
                        catch {}
                    }
                }

                if (enableDebugPort)
                {
                    string primaryDesktopLnk = Path.Combine(realDesktop, "Antigravity.lnk");
                    if (!File.Exists(primaryDesktopLnk) && !string.IsNullOrEmpty(appPath))
                    {
                        string exePath = Path.Combine(appPath, "Antigravity.exe");
                        if (File.Exists(exePath))
                        {
                            try
                            {
                                dynamic sc = shell.CreateShortcut(primaryDesktopLnk);
                                sc.TargetPath = exePath;
                                sc.WorkingDirectory = appPath;
                                sc.Arguments = finalArgs;
                                sc.IconLocation = exePath + ",0";
                                sc.Description = "Google Antigravity Agentic IDE";
                                sc.Save();
                            }
                            catch {}
                        }
                    }
                }
            }
            catch {}
        }

        private bool CheckAutoHealRegistry()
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

        private void SetAutoHealRegistry(bool enable)
        {
            try
            {
                using (RegistryKey key = Registry.CurrentUser.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Run", true))
                {
                    if (key != null)
                    {
                        // 统一迁移到 /tray 静默托盘守护项，清理旧的自愈重复项
                        key.DeleteValue("AntigravityAutoHeal", false);
                        if (enable)
                        {
                            string exe = Application.ExecutablePath;
                            key.SetValue("AntigravityYunlingTray", "\"" + exe + "\" /tray");
                        }
                        else
                        {
                            key.DeleteValue("AntigravityYunlingTray", false);
                        }
                    }
                }
            }
            catch {}
        }

        public static bool CheckIsPatched(string asarPath)
        {
            try
            {
                if (!File.Exists(asarPath)) return false;

                using (FileStream fs = new FileStream(asarPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite))
                {
                    if (fs.Length < 32) return false;

                    byte[] headerBuf = new byte[16];
                    if (fs.Read(headerBuf, 0, 16) != 16) return false;
                    uint u4 = BitConverter.ToUInt32(headerBuf, 4);
                    uint u12 = BitConverter.ToUInt32(headerBuf, 12);
                    int headerLen = (int)u12;
                    long dataBaseOffset = 8L + (long)u4;
                    if (headerLen <= 0 || 16L + headerLen > fs.Length || dataBaseOffset <= 16L || dataBaseOffset >= fs.Length) return false;

                    byte[] jsonBuf = new byte[headerLen];
                    if (fs.Read(jsonBuf, 0, headerLen) != headerLen) return false;
                    string headerJson = Encoding.UTF8.GetString(jsonBuf);

                    // 精准定位真正的 dist/preload.js（与 MiniAsarPatcher 一致，排除 node_modules 下的极小占位文件）
                    MatchCollection matches = Regex.Matches(headerJson, @"""preload\.js""\s*:\s*\{[\s\S]*?""offset""\s*:\s*""\d+""[\s\S]*?\}\}");
                    Match targetPreload = null;
                    for (int i = matches.Count - 1; i >= 0; i--)
                    {
                        Match mSz = Regex.Match(matches[i].Value, @"""size""\s*:\s*(\d+)");
                        if (mSz.Success && int.Parse(mSz.Groups[1].Value) > 1000)
                        {
                            targetPreload = matches[i];
                            break;
                        }
                    }
                    if (targetPreload == null && matches.Count > 0) targetPreload = matches[matches.Count - 1];
                    if (targetPreload == null) return false;

                    Match mSize = Regex.Match(targetPreload.Value, @"""size""\s*:\s*(\d+)");
                    Match mOffset = Regex.Match(targetPreload.Value, @"""offset""\s*:\s*""(\d+)""");
                    if (!mSize.Success || !mOffset.Success) return false;

                    int pSize = int.Parse(mSize.Groups[1].Value);
                    long pOffset = long.Parse(mOffset.Groups[1].Value);
                    long absStart = dataBaseOffset + pOffset;
                    if (pSize <= 0 || absStart < dataBaseOffset || absStart + pSize > fs.Length) return false;

                    byte[] preloadBuf = new byte[pSize];
                    fs.Seek(absStart, SeekOrigin.Begin);
                    int totalRead = 0;
                    while (totalRead < pSize)
                    {
                        int n = fs.Read(preloadBuf, totalRead, pSize - totalRead);
                        if (n <= 0) break;
                        totalRead += n;
                    }
                    if (totalRead <= 0) return false;

                    string preloadText = Encoding.UTF8.GetString(preloadBuf, 0, totalRead);
                    return preloadText.IndexOf("__ANTIGRAVITY_ZH_ENGINE_V2__", StringComparison.Ordinal) >= 0
                        || preloadText.IndexOf("__zh_native_menu_dict", StringComparison.Ordinal) >= 0;
                }
            }
            catch
            {
                return false;
            }
        }

        private void RefreshState()
        {
            RefreshStateUi();
        }

        private void RefreshStateUi()
        {
            try
            {
                if (string.IsNullOrEmpty(appPath))
                {
                    lblSubTitle.Text = "未找到 Antigravity 安装目录";
                    pillStatus.IsSuccess = false;
                    pillStatus.IsWarning = true;
                    pillStatus.IsSafeMode = false;
                    pillStatus.BadgeText = "未安装";
                    pillStatus.Invalidate();
                RefreshSidebarPluginCard();
                    return;
                }

                string verStr = !string.IsNullOrEmpty(hostVersion) ? ("v" + hostVersion) : "v2.23.0";
                string asarPath = Path.Combine(appPath, "resources", "app.asar");
                bool isPatched = CheckIsPatched(asarPath);

                Process[] procs = Process.GetProcessesByName("Antigravity");
                bool isRunning = procs != null && procs.Length > 0;
                int cdpPort = cachedCdpPort;

                if (btnReloadWindow != null)
                {
                    bool canReload = isRunning && cdpPort > 0;
                    if (btnReloadWindow.Enabled != canReload)
                    {
                        btnReloadWindow.Enabled = canReload;
                        btnReloadWindow.Invalidate();
                    }
                }

                if (isPatched)
                {
                    SetLabelSafely(lblSubTitle, "宿主 " + verStr + "\n深度固化就绪", Color.FromArgb(156, 190, 221));
                    pillStatus.IsSuccess = true;
                    pillStatus.IsWarning = false;
                    pillStatus.IsSafeMode = false;
                    pillStatus.BadgeText = "深度固化";

                    btnSafeStart.Text = "当前为深度固化模式";
                    btnSafeStart.IsPrimary = false;
                    btnSafeStart.IsDanger = false;
                    btnSafeStart.Enabled = false;
                    btnSafeStart.Invalidate();
                    SetLabelSafely(lblSafeModeDesc, "如需切回纯内存模式，请先点击下方「恢复原版」");
                }
                else if (isRunning && cdpPort > 0)
                {
                    btnSafeStart.Enabled = true;
                    if (memoryZhEnabled)
                    {
                        SetLabelSafely(lblSubTitle, "宿主 " + verStr + "\n端口 " + cdpPort + " · 纯内存中文", Color.FromArgb(156, 158, 168));
                        pillStatus.IsSuccess = false;
                        pillStatus.IsWarning = false;
                        pillStatus.IsSafeMode = true;
                        pillStatus.BadgeText = "纯内存中文";

                        btnSafeStart.Text = "停用纯内存中文";
                        btnSafeStart.IsPrimary = false;
                        btnSafeStart.IsDanger = true;
                        btnSafeStart.Invalidate();
                        SetLabelSafely(lblSafeModeDesc, "纯内存中文运行中，点击可无损切回英文原版");
                    }
                    else
                    {
                        SetLabelSafely(lblSubTitle, "宿主 " + verStr + "\n端口 " + cdpPort + " 已就绪", Color.FromArgb(156, 158, 168));
                        pillStatus.IsSuccess = false;
                        pillStatus.IsWarning = false;
                        pillStatus.IsSafeMode = false;
                        pillStatus.BadgeText = "官方原版";

                        btnSafeStart.Text = "开启纯内存中文";
                        btnSafeStart.IsPrimary = true;
                        btnSafeStart.IsDanger = false;
                        btnSafeStart.Invalidate();
                        SetLabelSafely(lblSafeModeDesc, "不改原版签名，自动同步本机官方词典并补全漏译");
                    }
                }
                else
                {
                    btnSafeStart.Enabled = true;
                    SetLabelSafely(lblSubTitle, "宿主 " + verStr + "\n等待客户端启动", Color.FromArgb(136, 137, 144));
                    pillStatus.IsSuccess = false;
                    pillStatus.IsWarning = false;
                    pillStatus.IsSafeMode = false;
                    pillStatus.BadgeText = "官方原版";

                    btnSafeStart.Text = "安全启动官方原版";
                    btnSafeStart.IsPrimary = true;
                    btnSafeStart.IsDanger = false;
                    btnSafeStart.Invalidate();
                    SetLabelSafely(lblSafeModeDesc, "不改原版签名，自动同步本机官方词典并补全漏译");
                }
                pillStatus.Invalidate();
                RefreshSidebarPluginCard();

                ThreadPool.QueueUserWorkItem((state) =>
                {
                    try
                    {
                        long sz = CacheCleaner.GetCacheSize();
                        string szStr = sz > 0 ? (sz / 1024.0 / 1024.0).ToString("F1") + " MB" : "0 MB";
                        if (IsHandleCreated && !IsDisposed)
                        {
                            BeginInvoke(new Action(() =>
                            {
                                try
                                {
                                    if (!IsDisposed)
                                    {
                                        SetLabelSafely(lblCacheSize, "可释放临时缓存体积: " + szStr, Color.FromArgb(148, 163, 184));
                                    }
                                }
                                catch {}
                            }));
                        }
                    }
                    catch {}
                });
            }
            catch {}
        }

        private static bool KillAntigravityProcesses()
        {
            try
            {
                Process[] procs = Process.GetProcessesByName("Antigravity");
                foreach (Process p in procs)
                {
                    try
                    {
                        if (!p.HasExited)
                        {
                            p.Kill();
                            p.WaitForExit(3000);
                        }
                    }
                    catch {}
                }
                Thread.Sleep(600);
                return true;
            }
            catch
            {
                return false;
            }
        }

        private bool EnsureProcessClosed()
        {
            Process[] procs = Process.GetProcessesByName("Antigravity");
            if (procs.Length == 0) return true;

            DialogResult res = MessageBox.Show(
                "检测到 Antigravity 客户端或其后台服务正在运行。\n\n为确保补丁安全原子冷写入，是否由小工具一键安全退出所有相关进程并立即完成固化？\n\n(点击【是】自动退出并汉化；点击【否】取消)",
                "确认安全退出",
                MessageBoxButtons.YesNo,
                MessageBoxIcon.Question
            );

            if (res != DialogResult.Yes) return false;

            if (KillAntigravityProcesses())
            {
                return true;
            }
            else
            {
                MessageBox.Show("安全退出进程失败，请手动退出 Antigravity 客户端后重试。", "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
                return false;
            }
        }

        private static void SafeWriteFileWithRetry(string path, byte[] data, int maxRetry = 10, int delayMs = 300)
        {
            for (int i = 0; i < maxRetry; i++)
            {
                try
                {
                    File.WriteAllBytes(path, data);
                    return;
                }
                catch (IOException)
                {
                    if (i == maxRetry - 1) throw;
                    Thread.Sleep(delayMs);
                }
            }
        }

        private static void SafeCopyFileWithRetry(string src, string dst, bool overwrite = true, int maxRetry = 10, int delayMs = 300)
        {
            for (int i = 0; i < maxRetry; i++)
            {
                try
                {
                    File.Copy(src, dst, overwrite);
                    return;
                }
                catch (IOException)
                {
                    if (i == maxRetry - 1) throw;
                    Thread.Sleep(delayMs);
                }
            }
        }

        private void RefreshSidebarPluginCard()
        {
            if (btnSidebarPlugin == null || lblSidebarPluginStatus == null) return;
            try
            {
                string currentExe = Application.ExecutablePath;
                if (!SidebarPluginInstaller.IsInstalled())
                {
                    SetLabelSafely(lblSidebarPluginStatus, "未安装，一键接入原生侧边栏", Color.FromArgb(156, 158, 168));
                    btnSidebarPlugin.Text = "安装侧边栏";
                    btnSidebarPlugin.IsPrimary = true;
                    btnSidebarPlugin.IsDanger = false;
                }
                else if (SidebarPluginInstaller.NeedsPathUpdate(currentExe))
                {
                    SetLabelSafely(lblSidebarPluginStatus, "路径已变更，点击同步更新", Color.FromArgb(243, 201, 73));
                    btnSidebarPlugin.Text = "更新路径";
                    btnSidebarPlugin.IsPrimary = true;
                    btnSidebarPlugin.IsDanger = false;
                }
                else
                {
                    SetLabelSafely(lblSidebarPluginStatus, "已接入 Antigravity 左侧栏", Color.FromArgb(168, 218, 181));
                    btnSidebarPlugin.Text = "卸载面板";
                    btnSidebarPlugin.IsPrimary = false;
                    btnSidebarPlugin.IsDanger = true;
                }
                btnSidebarPlugin.Invalidate();
            }
            catch {}
        }

        private void BtnSidebarPlugin_Click(object sender, EventArgs e)
        {
            string currentExe = Application.ExecutablePath;
            string msg;
            bool ok;
            if (!SidebarPluginInstaller.IsInstalled() || SidebarPluginInstaller.NeedsPathUpdate(currentExe))
            {
                ok = SidebarPluginInstaller.Install(currentExe, out msg);
            }
            else
            {
                DialogResult res = MessageBox.Show(
                    "确定卸载 Antigravity 原生侧边栏「汉化管理中心」面板吗？\n\n(卸载后不会影响你的自定义词库与桌面小工具)",
                    "确认卸载侧边栏面板",
                    MessageBoxButtons.YesNo,
                    MessageBoxIcon.Question
                );
                if (res != DialogResult.Yes) return;
                ok = SidebarPluginInstaller.Uninstall(out msg);
            }
            RefreshSidebarPluginCard();
            if (lblTip != null)
            {
                lblTip.Text = msg;
                lblTip.ForeColor = ok ? Color.FromArgb(168, 218, 181) : Color.FromArgb(243, 174, 174);
            }
        }

        private void BtnReloadWindow_Click(object sender, EventArgs e)
        {
            Process[] procs = Process.GetProcessesByName("Antigravity");
            bool isRunning = procs != null && procs.Length > 0;
            int detected = isRunning ? CdpMemoryInjector.DetectActivePort() : 0;

            if (!isRunning || detected <= 0)
            {
                lblTip.Text = "未检测到可刷新的 Antigravity 调试端口 (需通过快捷方式或本工具启动)";
                lblTip.ForeColor = Color.FromArgb(245, 195, 110);
                return;
            }

            progressBar.Start();
            lblTip.Text = "正在无损刷新 Antigravity 窗口...";
            lblTip.ForeColor = Color.FromArgb(145, 215, 250);
            Application.DoEvents();

            ThreadPool.QueueUserWorkItem((state) =>
            {
                bool ok = CdpMemoryInjector.ReloadPages(detected);
                Thread.Sleep(350);

                if (IsHandleCreated && !IsDisposed)
                {
                    BeginInvoke(new Action(() =>
                    {
                        progressBar.Stop();
                        RefreshState();
                        if (ok)
                        {
                            lblTip.Text = "已发送无损刷新指令，当前汉化开关状态保持不变";
                            lblTip.ForeColor = Color.FromArgb(168, 218, 181);
                        }
                        else
                        {
                            lblTip.Text = "刷新提示：未发现活动中的本地渲染窗口";
                            lblTip.ForeColor = Color.FromArgb(245, 195, 110);
                        }
                    }));
                }
            });
        }

        private void BtnSafeStart_Click(object sender, EventArgs e)
        {
            if (string.IsNullOrEmpty(appPath))
            {
                MessageBox.Show("未能找到 Antigravity 安装目录！", "提示", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                return;
            }

            string exePath = Path.Combine(appPath, "Antigravity.exe");
            if (!File.Exists(exePath))
            {
                MessageBox.Show("未能找到 Antigravity.exe 主程序！", "提示", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                return;
            }

            Process[] procs = Process.GetProcessesByName("Antigravity");
            bool isAlreadyRunning = procs != null && procs.Length > 0;
            int detected = isAlreadyRunning ? CdpMemoryInjector.DetectActivePort() : 0;

            if (isAlreadyRunning && detected > 0 && memoryZhEnabled)
            {
                progressBar.Start();
                lblTip.Text = "正在停用纯内存汉化并切回官方纯英文...";
                lblTip.ForeColor = Color.FromArgb(245, 195, 110);
                Application.DoEvents();

                memoryZhEnabled = false;
                SaveConfig();

                ThreadPool.QueueUserWorkItem((state) =>
                {
                    CdpMemoryInjector.ReloadPages(detected);
                    Thread.Sleep(500);

                    if (IsHandleCreated && !IsDisposed)
                    {
                        BeginInvoke(new Action(() =>
                        {
                            progressBar.Stop();
                            RefreshState();
                            lblTip.Text = "已成功停用纯内存汉化，窗口已无损切回官方纯正英文";
                            lblTip.ForeColor = Color.FromArgb(185, 190, 198);
                        }));
                    }
                });
                return;
            }

            if (isAlreadyRunning && detected > 0 && !memoryZhEnabled)
            {
                progressBar.Start();
                lblTip.Text = "正在向运行中窗口注入纯内存中文...";
                lblTip.ForeColor = Color.FromArgb(145, 215, 250);
                Application.DoEvents();

                memoryZhEnabled = true;
                SaveConfig();

                string injectScript = ExtractEmbeddedString("zh_engine_snippet_js");
                if (string.IsNullOrEmpty(injectScript))
                {
                    string localJs = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "resources", "zh_engine_snippet.js");
                    if (File.Exists(localJs)) injectScript = File.ReadAllText(localJs, Encoding.UTF8);
                }

                ThreadPool.QueueUserWorkItem((state) =>
                {
                    string lastError;
                    bool ok = CdpMemoryInjector.InjectScript(detected, injectScript, out lastError);
                    Thread.Sleep(300);

                    if (IsHandleCreated && !IsDisposed)
                    {
                        BeginInvoke(new Action(() =>
                        {
                            progressBar.Stop();
                            RefreshState();
                            if (ok)
                            {
                                lblTip.Text = "纯内存静默汉化成功！官方 asar 零改动，零封号风险";
                                lblTip.ForeColor = Color.FromArgb(168, 218, 181);
                            }
                            else
                            {
                                lblTip.Text = "注入提示: " + (!string.IsNullOrEmpty(lastError) ? lastError : "请检查窗口状态");
                            }
                        }));
                    }
                });
                return;
            }

            if (isAlreadyRunning && detected == 0)
            {
                DialogResult dr = MessageBox.Show(
                    "检测到 Antigravity 客户端正在运行，但当前未开放纯内存调试通道（无法直接挂载内存补丁）。\n\n是否需要为您安全重启客户端以立即开启纯内存中文？\n\n(点击【是】自动退出并重新启动；点击【否】返回)",
                    "提示",
                    MessageBoxButtons.YesNo,
                    MessageBoxIcon.Question
                );
                if (dr == DialogResult.Yes)
                {
                    KillAntigravityProcesses();
                    isAlreadyRunning = false;
                }
                else
                {
                    lblTip.Text = "提示: 请先退出客户端再点击启动，或点击下方的【一键深度固化汉化】";
                    lblTip.ForeColor = Color.FromArgb(245, 195, 110);
                    return;
                }
            }

            memoryZhEnabled = true;
            SaveConfig();

            progressBar.Start();
            lblTip.Text = "正在拉起官方原版并建立纯内存通道...";
            lblTip.ForeColor = Color.FromArgb(145, 215, 250);
            Application.DoEvents();

            int port = 23664;
            if (!isAlreadyRunning)
            {
                ProcessStartInfo psi = new ProcessStartInfo();
                psi.FileName = exePath;
                psi.WorkingDirectory = appPath;
                psi.UseShellExecute = true;
                string args = "--remote-debugging-port=" + port;
                if (chkLargeMemory.Checked)
                {
                    args += " --js-flags=\"--max-old-space-size=8192\"";
                }
                psi.Arguments = args;

                try
                {
                    Process.Start(psi);
                    lblTip.Text = "官方客户端已安全拉起，正在等待前端页面就绪并注入...";
                }
                catch (Exception ex)
                {
                    progressBar.Stop();
                    MessageBox.Show("启动失败: " + ex.Message, "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    return;
                }
            }

            string startupScript = ExtractEmbeddedString("zh_engine_snippet_js");
            if (string.IsNullOrEmpty(startupScript))
            {
                string localJs = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "resources", "zh_engine_snippet.js");
                if (File.Exists(localJs)) startupScript = File.ReadAllText(localJs, Encoding.UTF8);
            }

            if (string.IsNullOrEmpty(startupScript))
            {
                progressBar.Stop();
                MessageBox.Show("未能获取到纯内存汉化引擎脚本！", "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
                return;
            }

            ThreadPool.QueueUserWorkItem((state) =>
            {
                bool injectedSuccess = false;
                string lastError = "";

                for (int attempt = 0; attempt < 60; attempt++)
                {
                    Thread.Sleep(350);

                    int currentPort = CdpMemoryInjector.DetectActivePort();
                    if (currentPort > 0) port = currentPort;

                    if (CdpMemoryInjector.ProbeCdpActive(port))
                    {
                        cachedCdpPort = port;
                        if (CdpMemoryInjector.InjectScript(port, startupScript, out lastError))
                        {
                            injectedSuccess = true;
                            break;
                        }
                    }
                }

                if (IsHandleCreated && !IsDisposed)
                {
                    BeginInvoke(new Action(() =>
                    {
                        progressBar.Stop();
                        RefreshState();

                        if (injectedSuccess)
                        {
                            SetLabelSafely(lblTip, "纯内存静默汉化成功！官方 asar 零改动，零封号风险", Color.FromArgb(168, 218, 181));
                        }
                        else
                        {
                            SetLabelSafely(lblTip, "注入提示: " + (!string.IsNullOrEmpty(lastError) ? lastError : "等待页面就绪超时"), Color.FromArgb(245, 195, 110));
                        }
                    }));
                }
            });
        }

        private void BtnInstall_Click(object sender, EventArgs e)
        {
            if (string.IsNullOrEmpty(appPath))
            {
                MessageBox.Show("未能找到 Antigravity 安装目录！", "提示", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                return;
            }

            if (!EnsureProcessClosed()) return;

            progressBar.Start();
            lblTip.Text = "正在执行就地微创动态打补丁 (零环境依赖 · 耗时 0.05 秒)...";
            lblTip.ForeColor = Color.FromArgb(168, 199, 250);
            Application.DoEvents();

            Stopwatch sw = Stopwatch.StartNew();
            try
            {
                string resDir = Path.Combine(appPath, "resources");
                string asarPath = Path.Combine(resDir, "app.asar");
                string backupPath = Path.Combine(resDir, "app.asar.official_backup");

                // 1. 若尚未存在出厂原版备份，自动备份当前官方原版
                if (File.Exists(asarPath) && !File.Exists(backupPath) && !CheckIsPatched(asarPath))
                {
                    SafeCopyFileWithRetry(asarPath, backupPath, true, 10, 300);
                }

                // 2. 提取内嵌的轻量汉化引擎代码 (仅 274KB)
                string zhSnippet = ExtractEmbeddedString("zh_engine_snippet_js");
                if (string.IsNullOrEmpty(zhSnippet))
                {
                    string localJs = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "resources", "zh_engine_snippet.js");
                    if (File.Exists(localJs)) zhSnippet = File.ReadAllText(localJs, Encoding.UTF8);
                }

                if (string.IsNullOrEmpty(zhSnippet))
                {
                    progressBar.Stop();
                    MessageBox.Show("未找到内嵌汉化引擎脚本！", "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    return;
                }

                // 3. 执行原生极速微创打补丁 (耗时 0.05 秒)
                string patchErr;
                bool patchOk = MiniAsarPatcher.ApplyPatch(asarPath, zhSnippet, out patchErr);
                if (!patchOk)
                {
                    progressBar.Stop();
                    MessageBox.Show("就地微创打补丁失败: " + patchErr, "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    return;
                }

                if (chkLargeMemory.Checked)
                {
                    ApplyAllShortcutArgs(chkLargeMemory.Checked, chkHookShortcut != null && chkHookShortcut.Checked);
                }

                sw.Stop();
                progressBar.Stop();
                RefreshState();

                SetLabelSafely(
                    lblTip,
                    string.Format("深度固化汉化成功！耗时 {0:F2} 秒（直接双击官方图标即可启动）", sw.Elapsed.TotalSeconds),
                    Color.FromArgb(168, 218, 181)
                );
            }
            catch (Exception ex)
            {
                progressBar.Stop();
                MessageBox.Show("固化汉化失败: " + ex.Message, "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void BtnRestore_Click(object sender, EventArgs e)
        {
            if (string.IsNullOrEmpty(appPath)) return;

            string resDir = Path.Combine(appPath, "resources");
            string asarPath = Path.Combine(resDir, "app.asar");
            string backupPath = Path.Combine(resDir, "app.asar.official_backup");

            if (!CheckIsPatched(asarPath))
            {
                RefreshState();
                MessageBox.Show("当前客户端已经是官方出厂英文原版（未固化修改），无需恢复！\n\n您可以随时在上方开启【安全纯内存静默模式】（零改动），或点击左侧开启【深度固化模式】。", "提示", MessageBoxButtons.OK, MessageBoxIcon.Information);
                return;
            }

            if (!EnsureProcessClosed()) return;

            progressBar.Start();
            lblTip.Text = "正在恢复官方出厂英文原版...";
            Application.DoEvents();

            try
            {
                if (File.Exists(backupPath))
                {
                    SafeCopyFileWithRetry(backupPath, asarPath, true, 10, 300);
                }
                else
                {
                    string localBackup = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "resources", "app.asar.official_backup");
                    if (File.Exists(localBackup))
                    {
                        SafeCopyFileWithRetry(localBackup, asarPath, true, 10, 300);
                    }
                    else
                    {
                        byte[] officialBytes = ExtractEmbeddedBytes("core_official_backup");
                        if (officialBytes != null && officialBytes.Length > 0)
                        {
                            File.WriteAllBytes(asarPath, officialBytes);
                        }
                        else
                        {
                            progressBar.Stop();
                            MessageBox.Show("未在客户端目录或内嵌资源中检测到官方出厂备份文件 app.asar.official_backup！", "提示", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                            return;
                        }
                    }
                }

                ApplyAllShortcutArgs(false, false);
                progressBar.Stop();
                RefreshState();

                lblTip.Text = "已成功恢复为官方出厂英文原版";
                lblTip.ForeColor = Color.FromArgb(168, 218, 181);
                MessageBox.Show("已成功恢复为官方出厂英文原版！", "恢复成功", MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
            catch (Exception ex)
            {
                progressBar.Stop();
                MessageBox.Show("恢复失败: " + ex.Message, "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void BtnCleanCache_Click(object sender, EventArgs e)
        {
            long cleaned = CacheCleaner.CleanCache();
            if (cleaned > 0)
            {
                string mb = (cleaned / 1024.0 / 1024.0).ToString("F1") + " MB";
                lblCacheSize.Text = "缓存已清理！释放空间: " + mb;
                MessageBox.Show("成功清理 " + mb + " 缓存垃圾！", "清理完成", MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
            else
            {
                lblCacheSize.Text = "当前无多余缓存垃圾需要清理";
                MessageBox.Show("当前已是极致纯净状态，无多余缓存垃圾。", "提示", MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
        }

        public static byte[] ExtractEmbeddedBytes(string resName)
        {
            try
            {
                Assembly asm = Assembly.GetExecutingAssembly();
                using (Stream s = asm.GetManifestResourceStream(resName))
                {
                    if (s == null) return null;
                    byte[] buf = new byte[s.Length];
                    s.Read(buf, 0, buf.Length);
                    return buf;
                }
            }
            catch
            {
                return null;
            }
        }

        public static string ExtractEmbeddedString(string resName)
        {
            byte[] bytes = ExtractEmbeddedBytes(resName);
            if (bytes == null || bytes.Length == 0) return null;
            return Encoding.UTF8.GetString(bytes);
        }

        public static void RunSilentHeal()
        {
            try
            {
                string localApp = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
                string appDir = Path.Combine(localApp, "Programs", "antigravity");
                if (!Directory.Exists(appDir)) return;
                string asarPath = Path.Combine(appDir, "resources", "app.asar");
                if (CheckIsPatched(asarPath)) return;

                string zhSnippet = ExtractEmbeddedString("zh_engine_snippet_js");
                if (!string.IsNullOrEmpty(zhSnippet))
                {
                    string err;
                    MiniAsarPatcher.ApplyPatch(asarPath, zhSnippet, out err);
                }
            }
            catch {}
        }
        #region 在线更新引擎 (Auto Updater)

        public void CheckUpdateAsync(bool silent)
        {
            if (isCheckingUpdate) return;
            isCheckingUpdate = true;
            if (!silent && btnCheckUpdate != null)
            {
                btnCheckUpdate.Text = "正在检查更新...";
                btnCheckUpdate.Enabled = false;
            }

            Task.Factory.StartNew(() =>
            {
                string newVer = "";
                string downloadUrl = "";
                string notes = "";
                bool hasUpdate = false;
                string errorMsg = "";

                try
                {
                    ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12 | (SecurityProtocolType)3072;

                    // 方案一：通过 GitHub Web 页面 302 重定向 HEAD 请求秒级解析最新 Tag (零 API 速率限制，绝对免 403)
                    try
                    {
                        HttpWebRequest headReq = (HttpWebRequest)WebRequest.Create("https://github.com/MoFenginto/Antigravity-Hans/releases/latest");
                        headReq.Method = "HEAD";
                        headReq.AllowAutoRedirect = false;
                        headReq.UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
                        headReq.Timeout = 5000;
                        headReq.ReadWriteTimeout = 5000;

                        using (HttpWebResponse headResp = (HttpWebResponse)headReq.GetResponse())
                        {
                            string loc = headResp.Headers["Location"];
                            if (!string.IsNullOrEmpty(loc))
                            {
                                Match m = Regex.Match(loc, @"/releases/tag/(v[0-9\.]+)");
                                if (m.Success)
                                {
                                    newVer = m.Groups[1].Value.Trim();
                                    downloadUrl = "https://github.com/MoFenginto/Antigravity-Hans/releases/download/" + newVer + "/Antigravity-Hans-Manager.exe";
                                    hasUpdate = IsNewerVersion(APP_VERSION, newVer);
                                }
                            }
                        }
                    }
                    catch {}

                    // 方案二：如果方案一未获取到，降级通过 api.github.com
                    if (string.IsNullOrEmpty(newVer))
                    {
                        HttpWebRequest req = (HttpWebRequest)WebRequest.Create("https://api.github.com/repos/MoFenginto/Antigravity-Hans/releases/latest");
                        req.Method = "GET";
                        req.UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
                        req.Accept = "application/vnd.github.v3+json";
                        req.Timeout = 5000;
                        req.ReadWriteTimeout = 5000;

                        using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                        {
                            if (resp.StatusCode == HttpStatusCode.OK)
                            {
                                using (StreamReader reader = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                                {
                                    string json = reader.ReadToEnd();
                                    Match mTag = Regex.Match(json, @"""tag_name""\s*:\s*""([^""]+)""");
                                    if (mTag.Success) newVer = mTag.Groups[1].Value.Trim();

                                    Match mBody = Regex.Match(json, @"""body""\s*:\s*""((?:[^""\\]|\\.)*)""");
                                    if (mBody.Success)
                                    {
                                        try { notes = Regex.Unescape(mBody.Groups[1].Value); } catch { notes = mBody.Groups[1].Value; }
                                    }

                                    MatchCollection mUrls = Regex.Matches(json, @"""browser_download_url""\s*:\s*""([^""]+\.exe)""");
                                    foreach (Match m in mUrls)
                                    {
                                        string url = m.Groups[1].Value;
                                        if (url.IndexOf("Antigravity", StringComparison.OrdinalIgnoreCase) >= 0 ||
                                            url.IndexOf("Manager", StringComparison.OrdinalIgnoreCase) >= 0)
                                        {
                                            downloadUrl = url;
                                            break;
                                        }
                                    }
                                    if (string.IsNullOrEmpty(downloadUrl) && mUrls.Count > 0)
                                    {
                                        downloadUrl = mUrls[0].Groups[1].Value;
                                    }

                                    if (!string.IsNullOrEmpty(newVer))
                                    {
                                        hasUpdate = IsNewerVersion(APP_VERSION, newVer);
                                    }
                                }
                            }
                        }
                    }
                }
                catch (Exception ex)
                {
                    errorMsg = ex.Message;
                }

                try
                {
                    BeginInvoke(new Action(() =>
                    {
                        isCheckingUpdate = false;
                        if (btnCheckUpdate != null)
                        {
                            btnCheckUpdate.Text = "检查最新版本";
                            btnCheckUpdate.Enabled = true;
                        }

                        if (hasUpdate)
                        {
                            latestVersion = newVer;
                            latestDownloadUrl = downloadUrl;
                            latestReleaseNotes = notes;

                            if (btnUpdateNotice != null)
                            {
                                btnUpdateNotice.Text = "升级 " + newVer;
                                btnUpdateNotice.Visible = true;
                            }

                            if (btnSponsorFooter != null)
                            {
                                btnSponsorFooter.Text = "[ 发现新版 " + newVer + " · 点击升级 ]";
                                btnSponsorFooter.ForeColor = Color.FromArgb(122, 174, 102);
                            }

                            if (!silent)
                            {
                                PromptUpdateDialog();
                            }
                        }
                        else
                        {
                            if (!silent)
                            {
                                if (!string.IsNullOrEmpty(errorMsg) && string.IsNullOrEmpty(newVer))
                                {
                                    MessageBox.Show("检查更新遇到网络问题，请稍后再试或直接访问 GitHub 主页。\n\n详情: " + errorMsg, "检查更新", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                                }
                                else
                                {
                                    MessageBox.Show("当前已是最新版本 (" + APP_VERSION + ")，无需更新。", "检查更新", MessageBoxButtons.OK, MessageBoxIcon.Information);
                                }
                            }
                        }
                    }));
                }
                catch {}
            });
        }

        public static bool IsNewerVersion(string currentVer, string latestVer)
        {
            try
            {
                Version cur = ParseSemanticVersion(currentVer);
                Version lat = ParseSemanticVersion(latestVer);
                return lat > cur;
            }
            catch
            {
                return false;
            }
        }

        private static Version ParseSemanticVersion(string ver)
        {
            if (string.IsNullOrEmpty(ver)) return new Version(0, 0, 0, 0);
            string clean = Regex.Replace(ver.Trim(), @"^[^\d]+", "");
            string[] rawParts = clean.Split('.');
            int major = 0, minor = 0, build = 0, rev = 0;
            if (rawParts.Length > 0) int.TryParse(Regex.Replace(rawParts[0], @"\D", ""), out major);
            if (rawParts.Length > 1) int.TryParse(Regex.Replace(rawParts[1], @"\D", ""), out minor);
            if (rawParts.Length > 2) int.TryParse(Regex.Replace(rawParts[2], @"\D", ""), out build);
            if (rawParts.Length > 3) int.TryParse(Regex.Replace(rawParts[3], @"\D", ""), out rev);
            return new Version(major, minor, build, rev);
        }

        private void PromptUpdateDialog()
        {
            if (string.IsNullOrEmpty(latestVersion)) return;

            string msg = "检测到 Antigravity 汉化小工具存在新版本！\n\n"
                       + "本地当前版本：" + APP_VERSION + "\n"
                       + "远端最新版本：" + latestVersion + "\n\n";

            if (!string.IsNullOrEmpty(latestReleaseNotes))
            {
                string displayNotes = latestReleaseNotes.Replace("\r", "");
                if (displayNotes.Length > 320) displayNotes = displayNotes.Substring(0, 320) + "\n...";
                msg += "【更新说明】：\n" + displayNotes + "\n\n";
            }

            msg += "是否立即自动下载并完成无痕原地热升级？\n（更新过程将自动重启小工具，不影响正在运行的 Antigravity 客户端）";

            DialogResult dr = MessageBox.Show(msg, "发现新版本 " + latestVersion, MessageBoxButtons.YesNo, MessageBoxIcon.Information);
            if (dr == DialogResult.Yes)
            {
                StartSelfUpdateDownload(latestDownloadUrl, latestVersion);
            }
        }

        private void StartSelfUpdateDownload(string downloadUrl, string versionTag)
        {
            if (string.IsNullOrEmpty(downloadUrl) || !downloadUrl.EndsWith(".exe", StringComparison.OrdinalIgnoreCase))
            {
                DialogResult dr = MessageBox.Show("未能在 Releases 中直接找到单文件安装包，是否打开网页手动下载？", "提示", MessageBoxButtons.YesNo, MessageBoxIcon.Question);
                if (dr == DialogResult.Yes)
                {
                    try { Process.Start(string.IsNullOrEmpty(downloadUrl) ? "https://github.com/MoFenginto/Antigravity-Hans/releases/latest" : downloadUrl); } catch {}
                }
                return;
            }

            try
            {
                using (UpdateDownloadForm form = new UpdateDownloadForm(downloadUrl, Application.ExecutablePath, versionTag))
                {
                    form.ShowDialog(this);
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show("启动更新器失败: " + ex.Message, "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        public static void ExecuteSelfUpdateBat(string newExePath)
        {
            try
            {
                string currentExe = Application.ExecutablePath;
                string exeName = Path.GetFileName(currentExe);
                string tempBat = Path.Combine(Path.GetTempPath(), "antigravity_hans_update.bat");

                StringBuilder sb = new StringBuilder();
                sb.AppendLine("@echo off");
                sb.AppendLine("chcp 936 >nul 2>&1");
                sb.AppendLine("title 正在更新 Antigravity 汉化小工具...");
                sb.AppendLine("set RETRIES=0");
                sb.AppendLine(":WAIT_LOOP");
                sb.AppendLine("tasklist /fi \"imagename eq " + exeName + "\" 2>nul | find /i \"" + exeName + "\" >nul");
                sb.AppendLine("if not errorlevel 1 (");
                sb.AppendLine("    timeout /t 1 /nobreak >nul 2>&1");
                sb.AppendLine("    set /a RETRIES+=1");
                sb.AppendLine("    if %RETRIES% leq 15 goto WAIT_LOOP");
                sb.AppendLine("    taskkill /f /im \"" + exeName + "\" >nul 2>&1");
                sb.AppendLine(")");
                sb.AppendLine("timeout /t 1 /nobreak >nul 2>&1");
                sb.AppendLine("copy /y \"" + newExePath + "\" \"" + currentExe + "\" >nul 2>&1");
                sb.AppendLine("if errorlevel 1 (");
                sb.AppendLine("    move /y \"" + newExePath + "\" \"" + currentExe + "\" >nul 2>&1");
                sb.AppendLine(")");
                sb.AppendLine("del /f /q \"" + newExePath + "\" >nul 2>&1");
                sb.AppendLine("start \"\" \"" + currentExe + "\"");
                sb.AppendLine("(goto) 2>nul & del /f /q \"%~f0\"");

                File.WriteAllText(tempBat, sb.ToString(), Encoding.GetEncoding(936));

                ProcessStartInfo psi = new ProcessStartInfo();
                psi.FileName = tempBat;
                psi.CreateNoWindow = true;
                psi.UseShellExecute = false;
                psi.WindowStyle = ProcessWindowStyle.Hidden;
                Process.Start(psi);

                Environment.Exit(0);
            }
            catch (Exception ex)
            {
                MessageBox.Show("启动自动更新脚本失败: " + ex.Message, "更新错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        #endregion
    }

    public class UpdateDownloadForm : Form
    {
        [DllImport("dwmapi.dll")]
        private static extern int DwmSetWindowAttribute(IntPtr hwnd, int attr, ref int attrValue, int attrSize);
        [DllImport("user32.dll", CharSet = CharSet.Unicode)]
        private static extern IntPtr SendMessage(IntPtr hWnd, int msg, int wParam, string lParam);
        private const int EM_SETCUEBANNER = 0x1501;

        private Label lblTitle;
        private Label lblStatus;
        private ProgressBar progressBar;
        private M3Button btnCancel;
        private WebClient webClient;
        private string downloadUrl;
        private string targetExePath;
        private string tempNewExe;

        protected override void OnHandleCreated(EventArgs e)
        {
            base.OnHandleCreated(e);
            try
            {
                int darkMode = 1;
                if (DwmSetWindowAttribute(Handle, 20, ref darkMode, sizeof(int)) != 0)
                {
                    DwmSetWindowAttribute(Handle, 19, ref darkMode, sizeof(int));
                }
            }
            catch {}
        }

        public UpdateDownloadForm(string url, string targetPath, string versionTag)
        {
            downloadUrl = url;
            targetExePath = targetPath;
            tempNewExe = Path.Combine(Path.GetTempPath(), "Antigravity-Hans-Manager.new.exe");

            Text = "在线更新 - Antigravity 汉化小工具";
            ClientSize = new Size(460, 180);
            StartPosition = FormStartPosition.CenterParent;
            FormBorderStyle = FormBorderStyle.FixedDialog;
            MaximizeBox = false;
            MinimizeBox = false;
            BackColor = Color.FromArgb(14, 17, 24);
            ForeColor = Color.FromArgb(241, 245, 249);
            Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Regular);

            lblTitle = new Label();
            lblTitle.Text = "正在下载新版本 " + versionTag + "...";
            lblTitle.Font = new Font("Microsoft YaHei UI", 10.5f, FontStyle.Bold);
            lblTitle.ForeColor = Color.FromArgb(243, 244, 246);
            lblTitle.Location = new Point(24, 20);
            lblTitle.Size = new Size(410, 24);

            lblStatus = new Label();
            lblStatus.Text = "正在连接 GitHub 下载节点，请稍候...";
            lblStatus.Font = new Font("Microsoft YaHei UI", 8.5f);
            lblStatus.ForeColor = Color.FromArgb(156, 163, 175);
            lblStatus.Location = new Point(25, 48);
            lblStatus.Size = new Size(410, 20);

            progressBar = new ProgressBar();
            progressBar.Location = new Point(25, 76);
            progressBar.Size = new Size(405, 22);
            progressBar.Minimum = 0;
            progressBar.Maximum = 100;
            progressBar.Value = 0;

            btnCancel = new M3Button();
            btnCancel.Text = "取消";
            btnCancel.Location = new Point(335, 120);
            btnCancel.Size = new Size(95, 34);
            btnCancel.Click += (s, e) => {
                if (webClient != null && webClient.IsBusy) webClient.CancelAsync();
                DialogResult = DialogResult.Cancel;
                Close();
            };

            Controls.Add(lblTitle);
            Controls.Add(lblStatus);
            Controls.Add(progressBar);
            Controls.Add(btnCancel);

            Shown += (s, e) => StartDownload();
        }

        private void StartDownload()
        {
            try
            {
                if (File.Exists(tempNewExe))
                {
                    try { File.Delete(tempNewExe); } catch {}
                }

                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12 | (SecurityProtocolType)3072;
                webClient = new WebClient();
                webClient.Headers.Add("User-Agent", "Antigravity-Hans-Downloader");

                webClient.DownloadProgressChanged += (s, e) => {
                    progressBar.Value = Math.Min(100, Math.Max(0, e.ProgressPercentage));
                    double receivedMb = (double)e.BytesReceived / 1024.0 / 1024.0;
                    double totalMb = (double)e.TotalBytesToReceive / 1024.0 / 1024.0;
                    if (totalMb > 0.1)
                    {
                        lblStatus.Text = string.Format("已下载: {0:F1} MB / {1:F1} MB ({2}%)", receivedMb, totalMb, e.ProgressPercentage);
                    }
                    else
                    {
                        lblStatus.Text = string.Format("已下载: {0:F1} MB...", receivedMb);
                    }
                };

                webClient.DownloadFileCompleted += (s, e) => {
                    if (e.Cancelled)
                    {
                        try { if (File.Exists(tempNewExe)) File.Delete(tempNewExe); } catch {}
                        return;
                    }

                    if (e.Error != null)
                    {
                        try { if (File.Exists(tempNewExe)) File.Delete(tempNewExe); } catch {}
                        DialogResult dr = MessageBox.Show("下载更新遇到错误: " + e.Error.Message + "\\n\\n是否打开 GitHub Releases 页面直接手动下载？", "更新失败", MessageBoxButtons.YesNo, MessageBoxIcon.Warning);
                        if (dr == DialogResult.Yes)
                        {
                            try { Process.Start(downloadUrl); } catch {}
                        }
                        Close();
                        return;
                    }

                    FileInfo fi = new FileInfo(tempNewExe);
                    if (!fi.Exists || fi.Length < 500 * 1024)
                    {
                        try { if (File.Exists(tempNewExe)) File.Delete(tempNewExe); } catch {}
                        MessageBox.Show("下载的文件大小异常，请稍后再试或前往 GitHub 手动下载。", "更新提示", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                        Close();
                        return;
                    }

                    lblStatus.Text = "下载完成，正在准备原子替换并重启...";
                    progressBar.Value = 100;
                    btnCancel.Enabled = false;

                    MainForm.ExecuteSelfUpdateBat(tempNewExe);
                };

                webClient.DownloadFileAsync(new Uri(downloadUrl), tempNewExe);
            }
            catch (Exception ex)
            {
                MessageBox.Show("初始化下载失败: " + ex.Message, "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
                Close();
            }
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                if (webClient != null)
                {
                    if (webClient.IsBusy) webClient.CancelAsync();
                    webClient.Dispose();
                    webClient = null;
                }
            }
            base.Dispose(disposing);
        }
    }
}
