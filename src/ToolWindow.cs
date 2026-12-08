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
            Application.SetUnhandledExceptionMode(UnhandledExceptionMode.CatchException);
            Application.ThreadException += (s, e) => {
                MessageBox.Show("程序发生异常: " + (e.Exception != null ? e.Exception.Message : "未知错误"), "提示", MessageBoxButtons.OK, MessageBoxIcon.Error);
            };
            AppDomain.CurrentDomain.UnhandledException += (s, e) => {
                MessageBox.Show("程序发生异常: " + (e.ExceptionObject != null ? e.ExceptionObject.ToString() : "未知错误"), "提示", MessageBoxButtons.OK, MessageBoxIcon.Error);
            };
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            if (args != null && args.Length > 0 && string.Equals(args[0], "/auto-heal", StringComparison.OrdinalIgnoreCase))
            {
                MainForm.RunSilentHeal();
                return;
            }

            bool isFirstInstance;
            using (Mutex mutex = new Mutex(true, "Global\\AntigravityHansManager_SingleInstance_Mutex", out isFirstInstance))
            {
                if (!isFirstInstance)
                {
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
                    Application.Run(new MainForm());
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
            CardBackColor = Color.FromArgb(22, 25, 33);
            CardBottomColor = Color.FromArgb(18, 20, 27);
            BorderColor = Color.FromArgb(44, 50, 64);
            TopHighlightColor = Color.FromArgb(62, 70, 88);
            AccentColor = Color.Transparent;
            BackColor = Color.FromArgb(11, 13, 18);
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
                Rectangle rect = new Rectangle(0, 0, Width - 1, Height - 1);
                using (GraphicsPath path = CreateRoundedRectanglePath(rect, CornerRadius))
                {
                    if (path != null)
                    {
                        using (LinearGradientBrush lgb = new LinearGradientBrush(rect, CardBackColor, CardBottomColor, LinearGradientMode.Vertical))
                        {
                            g.FillPath(lgb, path);
                        }
                        using (Pen pen = new Pen(BorderColor, 1f))
                        {
                            g.DrawPath(pen, path);
                        }
                        if (TopHighlightColor != Color.Transparent)
                        {
                            using (Pen hiPen = new Pen(Color.FromArgb(85, TopHighlightColor), 1f))
                            {
                                g.DrawLine(hiPen, CornerRadius, 1, Width - 1 - CornerRadius, 1);
                            }
                        }
                        if (AccentColor != Color.Transparent)
                        {
                            int barHeight = Math.Max(16, Height - 28);
                            int barY = (Height - barHeight) / 2;
                            Rectangle barRect = new Rectangle(2, barY, 3, barHeight);
                            using (GraphicsPath barPath = CreateRoundedRectanglePath(barRect, 2))
                            {
                                if (barPath != null)
                                {
                                    using (SolidBrush ab = new SolidBrush(AccentColor))
                                    {
                                        g.FillPath(ab, barPath);
                                    }
                                }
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
                Rectangle gradRect = new Rectangle(-ctrl.Left, -ctrl.Top, Math.Max(card.Width - 1, 1), Math.Max(card.Height - 1, 1));
                using (LinearGradientBrush bg = new LinearGradientBrush(gradRect, card.CardBackColor, card.CardBottomColor, LinearGradientMode.Vertical))
                {
                    g.FillRectangle(bg, 0, 0, ctrl.Width, ctrl.Height);
                }
            }
            else
            {
                Color c = (parent != null && parent.BackColor != Color.Transparent) ? parent.BackColor : Color.FromArgb(11, 13, 18);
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
            Size = new Size(46, 46);
            BackColor = Color.FromArgb(20, 24, 34);
        }

        protected override void OnPaintBackground(PaintEventArgs pevent)
        {
            // 由 OnPaint 负责完整双缓冲背景填充，杜绝重影与闪烁
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            try
            {
                Graphics g = e.Graphics;
                g.SmoothingMode = SmoothingMode.AntiAlias;
                M3Card.PaintAlignedHostBackground(this, g);
                Rectangle boxRect = new Rectangle(0, 0, Width - 1, Height - 1);
                using (GraphicsPath bgPath = M3Card.CreateRoundedRectanglePath(boxRect, 11))
                {
                    using (LinearGradientBrush bgBrush = new LinearGradientBrush(boxRect, Color.FromArgb(37, 99, 235), Color.FromArgb(109, 40, 217), 45f))
                    {
                        g.FillPath(bgBrush, bgPath);
                    }
                    using (Pen rimPen = new Pen(Color.FromArgb(120, 147, 197, 253), 1f))
                    {
                        g.DrawPath(rimPen, bgPath);
                    }
                }
                // 绘制优雅极简 A 字流线徽标
                using (GraphicsPath iconPath = new GraphicsPath())
                {
                    float cx = Width / 2f;
                    float cy = Height / 2f;
                    PointF[] outer = new PointF[] {
                        new PointF(cx, cy - 12f),
                        new PointF(cx + 10.5f, cy + 10.5f),
                        new PointF(cx + 4.5f, cy + 10.5f),
                        new PointF(cx, cy + 1.5f),
                        new PointF(cx - 4.5f, cy + 10.5f),
                        new PointF(cx - 10.5f, cy + 10.5f)
                    };
                    iconPath.AddPolygon(outer);
                    using (SolidBrush wb = new SolidBrush(Color.FromArgb(245, 250, 255)))
                    {
                        g.FillPath(wb, iconPath);
                    }
                    using (SolidBrush dotB = new SolidBrush(Color.FromArgb(125, 211, 252)))
                    {
                        g.FillEllipse(dotB, cx - 2.6f, cy + 5.8f, 5.2f, 5.2f);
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
            Size = new Size(44, 24);
            Cursor = Cursors.Hand;
            BackColor = Color.FromArgb(20, 23, 31);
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
                M3Card.PaintAlignedHostBackground(this, g);
                Rectangle track = new Rectangle(1, 2, Width - 3, Height - 5);
                int r = track.Height / 2;
                using (GraphicsPath tp = M3Card.CreateRoundedRectanglePath(track, r))
                {
                    if (isChecked)
                    {
                        Color c1 = isHovered ? Color.FromArgb(56, 189, 248) : Color.FromArgb(37, 99, 235);
                        Color c2 = isHovered ? Color.FromArgb(96, 165, 250) : Color.FromArgb(59, 130, 246);
                        using (LinearGradientBrush tb = new LinearGradientBrush(track, c1, c2, 0f))
                        {
                            g.FillPath(tb, tp);
                        }
                        using (Pen pen = new Pen(Color.FromArgb(147, 197, 253), 1f))
                        {
                            g.DrawPath(pen, tp);
                        }
                    }
                    else
                    {
                        Color bg = isHovered ? Color.FromArgb(55, 62, 78) : Color.FromArgb(38, 43, 55);
                        using (SolidBrush tb = new SolidBrush(bg))
                        {
                            g.FillPath(tb, tp);
                        }
                        using (Pen pen = new Pen(Color.FromArgb(72, 80, 99), 1f))
                        {
                            g.DrawPath(pen, tp);
                        }
                    }
                }
                int knobSize = track.Height - 4;
                int knobX = isChecked ? (track.Right - knobSize - 2) : (track.Left + 2);
                int knobY = track.Top + 2;
                using (SolidBrush kb = new SolidBrush(isChecked ? Color.White : Color.FromArgb(176, 184, 200)))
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
        public int CornerRadius { get; set; }
        private bool isHovered = false;
        private bool isPressed = false;

        public M3Button()
        {
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.Selectable, true);
            DoubleBuffered = true;
            TabStop = false;
            CornerRadius = 9;
            Cursor = Cursors.Hand;
            Font = new Font("Microsoft YaHei UI", 9.5f, FontStyle.Bold);
            BackColor = Color.FromArgb(20, 23, 31);
        }

        protected override void OnPaintBackground(PaintEventArgs pevent)
        {
            // 完全由 OnPaint 精确铺设对齐父背景，彻底消除 Win32 Button 系统蓝角与文本重影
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

        protected override void OnPaint(PaintEventArgs pevent)
        {
            try
            {
                if (Width <= 4 || Height <= 4) return;
                Graphics g = pevent.Graphics;
                g.SmoothingMode = SmoothingMode.AntiAlias;
                M3Card.PaintAlignedHostBackground(this, g);
                Rectangle rect = new Rectangle(0, 0, Width - 1, Height - 1);

                Color bgTop;
                Color bgBottom;
                Color fg;
                Color border;
                bool drawBottomIndicator = false;

                if (!Enabled)
                {
                    fg = Color.FromArgb(110, 118, 134);
                    bgTop = Color.FromArgb(26, 29, 37);
                    bgBottom = Color.FromArgb(22, 25, 32);
                    border = Color.FromArgb(40, 45, 56);
                }
                else if (IsPrimary || IsAccent)
                {
                    fg = Color.FromArgb(255, 255, 255);
                    border = Color.FromArgb(96, 165, 250);
                    if (isPressed)
                    {
                        bgTop = Color.FromArgb(29, 78, 216);
                        bgBottom = Color.FromArgb(30, 64, 175);
                    }
                    else if (isHovered)
                    {
                        bgTop = Color.FromArgb(59, 145, 255);
                        bgBottom = Color.FromArgb(37, 110, 245);
                    }
                    else
                    {
                        bgTop = Color.FromArgb(48, 128, 246);
                        bgBottom = Color.FromArgb(29, 95, 224);
                    }
                }
                else if (IsDanger)
                {
                    fg = Color.FromArgb(254, 180, 180);
                    if (isPressed) { bgTop = Color.FromArgb(44, 24, 28); bgBottom = Color.FromArgb(36, 20, 24); border = Color.FromArgb(135, 55, 62); }
                    else if (isHovered) { bgTop = Color.FromArgb(62, 32, 38); bgBottom = Color.FromArgb(48, 25, 30); border = Color.FromArgb(168, 70, 80); }
                    else { bgTop = Color.FromArgb(45, 28, 32); bgBottom = Color.FromArgb(34, 22, 26); border = Color.FromArgb(110, 48, 56); }
                }
                else if (IsSelected)
                {
                    fg = Color.FromArgb(255, 255, 255);
                    border = Color.FromArgb(59, 130, 246);
                    bgTop = Color.FromArgb(34, 48, 74);
                    bgBottom = Color.FromArgb(26, 36, 56);
                    drawBottomIndicator = IsSegmentedTab;
                }
                else
                {
                    fg = Color.FromArgb(226, 232, 240);
                    if (isPressed) { bgTop = Color.FromArgb(28, 32, 42); bgBottom = Color.FromArgb(24, 27, 36); border = Color.FromArgb(55, 63, 80); }
                    else if (isHovered) { bgTop = Color.FromArgb(44, 50, 65); bgBottom = Color.FromArgb(36, 41, 54); border = Color.FromArgb(84, 96, 122); }
                    else if (IsSegmentedTab) { fg = Color.FromArgb(148, 163, 184); bgTop = Color.Transparent; bgBottom = Color.Transparent; border = Color.Transparent; }
                    else { bgTop = Color.FromArgb(34, 38, 48); bgBottom = Color.FromArgb(28, 32, 41); border = Color.FromArgb(56, 63, 78); }
                }

                using (GraphicsPath path = M3Card.CreateRoundedRectanglePath(rect, CornerRadius))
                {
                    if (path != null)
                    {
                        if (bgTop != Color.Transparent)
                        {
                            using (LinearGradientBrush lgb = new LinearGradientBrush(rect, bgTop, bgBottom, LinearGradientMode.Vertical))
                            {
                                g.FillPath(lgb, path);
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

                if (drawBottomIndicator)
                {
                    int indW = Math.Max(28, Width / 2);
                    int indX = (Width - indW) / 2;
                    using (SolidBrush ib = new SolidBrush(Color.FromArgb(96, 165, 250)))
                    {
                        g.FillRectangle(ib, indX, Height - 3, indW, 2);
                    }
                }

                TextRenderer.DrawText(g, Text, Font, rect, fg, TextFormatFlags.HorizontalCenter | TextFormatFlags.VerticalCenter);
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
            Font = new Font("Microsoft YaHei UI", 8.5f, FontStyle.Bold);
            Size = new Size(192, 32);
            BackColor = Color.FromArgb(20, 24, 34);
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
                M3Card.PaintAlignedHostBackground(this, g);
                Rectangle rect = new Rectangle(0, 0, Width - 1, Height - 1);

                Color bg;
                Color border;
                Color textCol;
                Color dotColor;

                if (IsSafeMode)
                {
                    bg = Color.FromArgb(16, 44, 32);
                    border = Color.FromArgb(34, 110, 68);
                    textCol = Color.FromArgb(134, 239, 172);
                    dotColor = Color.FromArgb(74, 222, 128);
                }
                else if (IsSuccess)
                {
                    bg = Color.FromArgb(20, 38, 82);
                    border = Color.FromArgb(50, 96, 200);
                    textCol = Color.FromArgb(147, 197, 253);
                    dotColor = Color.FromArgb(96, 165, 250);
                }
                else if (IsWarning)
                {
                    bg = Color.FromArgb(52, 38, 18);
                    border = Color.FromArgb(128, 90, 28);
                    textCol = Color.FromArgb(253, 230, 138);
                    dotColor = Color.FromArgb(251, 191, 36);
                }
                else
                {
                    bg = Color.FromArgb(30, 34, 44);
                    border = Color.FromArgb(62, 70, 86);
                    textCol = Color.FromArgb(203, 213, 225);
                    dotColor = Color.FromArgb(148, 163, 184);
                }

                using (GraphicsPath path = M3Card.CreateRoundedRectanglePath(rect, Height / 2))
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

                int dotRadius = 3;
                int dotX = 15;
                int dotY = Height / 2;
                using (SolidBrush haloBrush = new SolidBrush(Color.FromArgb(60, dotColor)))
                {
                    g.FillEllipse(haloBrush, dotX - 6, dotY - 6, 12, 12);
                }
                using (SolidBrush dotBrush = new SolidBrush(dotColor))
                {
                    g.FillEllipse(dotBrush, dotX - dotRadius, dotY - dotRadius, dotRadius * 2, dotRadius * 2);
                }

                Rectangle textRect = new Rectangle(24, 0, Width - 28, Height);
                TextRenderer.DrawText(g, BadgeText, Font, textRect, textCol, TextFormatFlags.HorizontalCenter | TextFormatFlags.VerticalCenter);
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
            Height = 3;
            BackColor = Color.FromArgb(18, 22, 30);
            animTimer = new System.Windows.Forms.Timer();
            animTimer.Interval = 18;
            animTimer.Tick += (s, e) =>
            {
                try
                {
                    offset = (offset + 8) % (Math.Max(Width, 1) + 150);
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
                int barWidth = 150;
                Rectangle barRect = new Rectangle(offset - barWidth, 0, barWidth, Height);
                using (LinearGradientBrush brush = new LinearGradientBrush(barRect, Color.FromArgb(56, 189, 248), Color.FromArgb(129, 140, 248), 0f))
                {
                    g.FillRectangle(brush, barRect);
                }
            }
            catch {}
        }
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

        public static bool InjectScript(int port, string script, out string error)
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
                List<string> otherWsUrls = new List<string>();

                MatchCollection targetMatches = Regex.Matches(json, @"\{[^{}]*""webSocketDebuggerUrl""\s*:\s*""(ws://[^""]+)""[^{}]*\}");
                foreach (Match tm in targetMatches)
                {
                    string block = tm.Value;
                    string ws = tm.Groups[1].Value;
                    if (block.Contains("\"type\":\"page\"") || Regex.IsMatch(block, @"""type""\s*:\s*""page"""))
                    {
                        pageWsUrls.Add(ws);
                    }
                    else if ((block.Contains("\"type\":\"iframe\"") || Regex.IsMatch(block, @"""type""\s*:\s*""iframe""")) &&
                             (block.Contains("plugin://") || block.Contains("127.0.0.1")))
                    {
                        pageWsUrls.Add(ws);
                    }
                    else if (!block.Contains("\"type\":\"worker\"") && !Regex.IsMatch(block, @"""type""\s*:\s*""worker"""))
                    {
                        otherWsUrls.Add(ws);
                    }
                }

                List<string> targetUrls = pageWsUrls.Count > 0 ? pageWsUrls : otherWsUrls;
                if (targetUrls.Count == 0)
                {
                    MatchCollection allWs = Regex.Matches(json, @"""webSocketDebuggerUrl""\s*:\s*""(ws://[^""]+)""");
                    foreach (Match m in allWs)
                    {
                        targetUrls.Add(m.Groups[1].Value);
                    }
                }

                if (targetUrls.Count == 0)
                {
                    error = "未发现活动的前端渲染窗口 (等待页面就绪中)";
                    return false;
                }

                bool anySuccess = false;
                foreach (string wsUrl in targetUrls)
                {
                    if (ExecuteScriptOnWs(wsUrl, script))
                    {
                        anySuccess = true;
                    }
                }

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

                MatchCollection allWs = Regex.Matches(json, @"""webSocketDebuggerUrl""\s*:\s*""(ws://[^""]+)""");
                foreach (Match m in allWs)
                {
                    string ws = m.Groups[1].Value;
                    ExecuteScriptOnWs(ws, "window.__antigravityStandaloneZhInstalled = false; location.reload();");
                }
                return true;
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
  'Delete all': '全部删除'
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

        // 顶部 Header 与导航栏
        private M3Card cardHeader;
        private AntigravityLogoBox logoBox;
        private Label lblAppTitle;
        private Label lblVerPill;
        private Label lblSubTitle;
        private M3PillBadge pillStatus;
        private M3LinearProgressBar progressBar;

        private M3Card cardNavBar;
        private M3Button btnNavControl;
        private M3Button btnNavDict;
        private M3Button btnNavAbout;

        // 三个主工作面板
        private Panel panelControl;
        private Panel panelDict;
        private Panel panelAbout;

        // 面板三：关于与致谢控件
        private M3Card cardSponsor;
        private M3Card cardQrFrame;
        private PictureBox picSponsor;
        private Label lblSponsorQuote;
        private Label lblSponsorDesc;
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

        public const string APP_VERSION = "v2.39.0";
        private string latestVersion = "";
        private string latestDownloadUrl = "";
        private string latestReleaseNotes = "";
        private bool isCheckingUpdate = false;
        private bool isInitializing = true;
        private M3Button btnUpdateNotice;
        private M3Button btnCheckUpdate;

        public MainForm()
        {
            InitializeComponent();
            LocateAntigravity();
            LoadConfig();
            InitDictionaryData();
            RefreshState();
            StartBackgroundPoll();
            CheckUpdateAsync(true);
            isInitializing = false;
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
            }
            catch {}
        }

        private void InitializeComponent()
        {
            Text = "Antigravity 汉化管理中心 " + APP_VERSION;
            ClientSize = new Size(660, 756);
            StartPosition = FormStartPosition.CenterScreen;
            FormBorderStyle = FormBorderStyle.FixedSingle;
            MaximizeBox = false;
            BackColor = Color.FromArgb(11, 13, 18);
            ForeColor = Color.FromArgb(241, 245, 249);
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
            progressBar.Width = 660;
            progressBar.Visible = false;
            Controls.Add(progressBar);

            // ====================================================================
            // 1. 顶部 Header 英雄卡片 (宽 620)
            // ====================================================================
            cardHeader = new M3Card();
            cardHeader.Location = new Point(20, 14);
            cardHeader.Size = new Size(620, 82);
            cardHeader.CardBackColor = Color.FromArgb(24, 29, 41);
            cardHeader.CardBottomColor = Color.FromArgb(18, 22, 31);
            cardHeader.BorderColor = Color.FromArgb(48, 56, 74);

            logoBox = new AntigravityLogoBox();
            logoBox.Location = new Point(16, 18);

            lblAppTitle = new Label();
            lblAppTitle.Text = "Antigravity 汉化工具";
            lblAppTitle.Font = new Font("Microsoft YaHei UI", 12.5f, FontStyle.Bold);
            lblAppTitle.ForeColor = Color.FromArgb(248, 250, 252);
            lblAppTitle.Location = new Point(74, 16);
            lblAppTitle.AutoSize = true;

            lblVerPill = new Label();
            lblVerPill.Text = APP_VERSION;
            lblVerPill.Font = new Font("Microsoft YaHei UI", 8f, FontStyle.Bold);
            lblVerPill.ForeColor = Color.FromArgb(147, 197, 253);
            lblVerPill.Location = new Point(0, 0);
            lblVerPill.Size = new Size(58, 22);
            lblVerPill.TextAlign = ContentAlignment.MiddleCenter;

            M3Card cardVerPill = new M3Card();
            cardVerPill.Location = new Point(256, 17);
            cardVerPill.Size = new Size(58, 22);
            cardVerPill.CornerRadius = 6;
            cardVerPill.CardBackColor = Color.FromArgb(30, 50, 92);
            cardVerPill.CardBottomColor = Color.FromArgb(24, 40, 74);
            cardVerPill.BorderColor = Color.FromArgb(59, 130, 246);
            cardVerPill.TopHighlightColor = Color.Transparent;
            cardVerPill.Controls.Add(lblVerPill);

            btnUpdateNotice = new M3Button();
            btnUpdateNotice.Text = "发现新版";
            btnUpdateNotice.Font = new Font("Microsoft YaHei UI", 8f, FontStyle.Bold);
            btnUpdateNotice.Location = new Point(320, 16);
            btnUpdateNotice.Size = new Size(88, 24);
            btnUpdateNotice.CornerRadius = 6;
            btnUpdateNotice.IsPrimary = true;
            btnUpdateNotice.Visible = false;
            btnUpdateNotice.Click += (s, e) => PromptUpdateDialog();

            lblSubTitle = new Label();
            lblSubTitle.Text = "正在侦测本地客户端与运行状态...";
            lblSubTitle.Font = new Font("Microsoft YaHei UI", 8.5f);
            lblSubTitle.ForeColor = Color.FromArgb(148, 163, 184);
            lblSubTitle.Location = new Point(75, 48);
            lblSubTitle.Size = new Size(335, 18);

            pillStatus = new M3PillBadge();
            pillStatus.Location = new Point(414, 25);
            pillStatus.Size = new Size(190, 32);

            cardHeader.Controls.Add(logoBox);
            cardHeader.Controls.Add(lblAppTitle);
            cardHeader.Controls.Add(cardVerPill);
            cardHeader.Controls.Add(btnUpdateNotice);
            cardHeader.Controls.Add(lblSubTitle);
            cardHeader.Controls.Add(pillStatus);
            Controls.Add(cardHeader);

            // ====================================================================
            // 2. 一体化现代胶囊分段导航栏 (宽 620)
            // ====================================================================
            cardNavBar = new M3Card();
            cardNavBar.Location = new Point(20, 104);
            cardNavBar.Size = new Size(620, 42);
            cardNavBar.CornerRadius = 11;
            cardNavBar.CardBackColor = Color.FromArgb(18, 21, 29);
            cardNavBar.CardBottomColor = Color.FromArgb(16, 19, 26);
            cardNavBar.TopHighlightColor = Color.Transparent;

            btnNavControl = new M3Button();
            btnNavControl.Text = "汉化控制中心";
            btnNavControl.Location = new Point(5, 4);
            btnNavControl.Size = new Size(200, 34);
            btnNavControl.IsSegmentedTab = true;
            btnNavControl.IsSelected = true;
            btnNavControl.CornerRadius = 8;
            btnNavControl.Click += (s, e) => SwitchTab(0);

            btnNavDict = new M3Button();
            btnNavDict.Text = "词条自定义中心";
            btnNavDict.Location = new Point(210, 4);
            btnNavDict.Size = new Size(200, 34);
            btnNavDict.IsSegmentedTab = true;
            btnNavDict.IsSelected = false;
            btnNavDict.CornerRadius = 8;
            btnNavDict.Click += (s, e) => SwitchTab(1);

            btnNavAbout = new M3Button();
            btnNavAbout.Text = "关于与致谢支持";
            btnNavAbout.Location = new Point(415, 4);
            btnNavAbout.Size = new Size(200, 34);
            btnNavAbout.IsSegmentedTab = true;
            btnNavAbout.IsSelected = false;
            btnNavAbout.CornerRadius = 8;
            btnNavAbout.Click += (s, e) => SwitchTab(2);

            cardNavBar.Controls.Add(btnNavControl);
            cardNavBar.Controls.Add(btnNavDict);
            cardNavBar.Controls.Add(btnNavAbout);
            Controls.Add(cardNavBar);

            // ====================================================================
            // 3. 面板一：汉化控制中心 (panelControl)
            // ====================================================================
            panelControl = new Panel();
            panelControl.Location = new Point(20, 154);
            panelControl.Size = new Size(620, 540);
            panelControl.BackColor = Color.FromArgb(11, 13, 18);

            // 模式一：纯内存极光卡片
            cardSafeMode = new M3Card();
            cardSafeMode.Location = new Point(0, 0);
            cardSafeMode.Size = new Size(620, 108);
            cardSafeMode.AccentColor = Color.FromArgb(56, 189, 248);

            lblSafeModeHeader = new Label();
            lblSafeModeHeader.Text = "模式一 · 安全纯内存静默模式 (零封号 · 官方推荐)";
            lblSafeModeHeader.Font = new Font("Microsoft YaHei UI", 10f, FontStyle.Bold);
            lblSafeModeHeader.ForeColor = Color.FromArgb(125, 211, 252);
            lblSafeModeHeader.Location = new Point(20, 13);
            lblSafeModeHeader.AutoSize = true;

            lblSafeModeDesc = new Label();
            lblSafeModeDesc.Text = "官方 ASAR 保持 100% 原版数字签名；通过内存通道无痕注入，随用随开、零风险。";
            lblSafeModeDesc.Font = new Font("Microsoft YaHei UI", 8.5f);
            lblSafeModeDesc.ForeColor = Color.FromArgb(148, 163, 184);
            lblSafeModeDesc.Location = new Point(20, 36);
            lblSafeModeDesc.Size = new Size(580, 18);

            btnSafeStart = new M3Button();
            btnSafeStart.Text = "安全启动官方原版 (纯内存中文)";
            btnSafeStart.IsPrimary = true;
            btnSafeStart.Location = new Point(20, 60);
            btnSafeStart.Size = new Size(582, 36);
            btnSafeStart.Click += BtnSafeStart_Click;

            cardSafeMode.Controls.Add(lblSafeModeHeader);
            cardSafeMode.Controls.Add(lblSafeModeDesc);
            cardSafeMode.Controls.Add(btnSafeStart);
            panelControl.Controls.Add(cardSafeMode);

            // 模式二：深度固化星辰紫卡片
            cardSolidMode = new M3Card();
            cardSolidMode.Location = new Point(0, 116);
            cardSolidMode.Size = new Size(620, 108);
            cardSolidMode.AccentColor = Color.FromArgb(129, 140, 248);

            lblSolidModeHeader = new Label();
            lblSolidModeHeader.Text = "模式二 · 深度固化模式 (打开即中文 · 原生右键全拦截)";
            lblSolidModeHeader.Font = new Font("Microsoft YaHei UI", 10f, FontStyle.Bold);
            lblSolidModeHeader.ForeColor = Color.FromArgb(224, 231, 255);
            lblSolidModeHeader.Location = new Point(20, 13);
            lblSolidModeHeader.AutoSize = true;

            lblSolidModeDesc = new Label();
            lblSolidModeDesc.Text = "0.05 秒微创补丁写入客户端，支持原生右键菜单汉化与直接双击启动；支持一键还原。";
            lblSolidModeDesc.Font = new Font("Microsoft YaHei UI", 8.5f);
            lblSolidModeDesc.ForeColor = Color.FromArgb(148, 163, 184);
            lblSolidModeDesc.Location = new Point(20, 36);
            lblSolidModeDesc.Size = new Size(580, 18);

            btnInstall = new M3Button();
            btnInstall.Text = "一键深度固化汉化";
            btnInstall.IsPrimary = false;
            btnInstall.Location = new Point(20, 60);
            btnInstall.Size = new Size(284, 36);
            btnInstall.Click += BtnInstall_Click;

            btnRestore = new M3Button();
            btnRestore.Text = "恢复官方出厂原版";
            btnRestore.IsDanger = true;
            btnRestore.Location = new Point(318, 60);
            btnRestore.Size = new Size(284, 36);
            btnRestore.Click += BtnRestore_Click;

            cardSolidMode.Controls.Add(lblSolidModeHeader);
            cardSolidMode.Controls.Add(lblSolidModeDesc);
            cardSolidMode.Controls.Add(btnInstall);
            cardSolidMode.Controls.Add(btnRestore);
            panelControl.Controls.Add(cardSolidMode);

            // 系统偏好与守护：翡翠青现代 Switch 开关卡片
            cardSettings = new M3Card();
            cardSettings.Location = new Point(0, 232);
            cardSettings.Size = new Size(620, 212);
            cardSettings.AccentColor = Color.FromArgb(52, 211, 153);

            lblSettingsHeader = new Label();
            lblSettingsHeader.Text = "功能偏好与系统守护";
            lblSettingsHeader.Font = new Font("Microsoft YaHei UI", 10f, FontStyle.Bold);
            lblSettingsHeader.ForeColor = Color.FromArgb(226, 232, 240);
            lblSettingsHeader.Location = new Point(20, 12);
            lblSettingsHeader.AutoSize = true;

            // 第 1 行：版本更新自愈守护
            lblAutoHealTitle = new Label();
            lblAutoHealTitle.Text = "开启版本更新自愈守护 (推荐常开 · 永久免维护)";
            lblAutoHealTitle.ForeColor = Color.FromArgb(241, 245, 249);
            lblAutoHealTitle.Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Bold);
            lblAutoHealTitle.Location = new Point(20, 44);
            lblAutoHealTitle.AutoSize = true;
            lblAutoHealTitle.Cursor = Cursors.Hand;

            lblAutoHealDesc = new Label();
            lblAutoHealDesc.Text = "官方后台升级覆盖后，开机自动检测并静默恢复汉化，无需手动重刷";
            lblAutoHealDesc.Font = new Font("Microsoft YaHei UI", 8f);
            lblAutoHealDesc.ForeColor = Color.FromArgb(148, 163, 184);
            lblAutoHealDesc.Location = new Point(20, 64);
            lblAutoHealDesc.Size = new Size(510, 16);

            chkAutoHeal = new M3ToggleSwitch();
            chkAutoHeal.Location = new Point(552, 48);
            chkAutoHeal.CheckedChanged += (s, e) => { if (isInitializing) return; SaveConfig(); try { SetAutoHealRegistry(chkAutoHeal.Checked); } catch {} };
            lblAutoHealTitle.Click += (s, e) => { chkAutoHeal.Checked = !chkAutoHeal.Checked; };

            // 分隔细线 1
            Panel sep1 = new Panel();
            sep1.Location = new Point(20, 88);
            sep1.Size = new Size(580, 1);
            sep1.BackColor = Color.FromArgb(36, 41, 54);

            // 第 2 行：V8 大内存守护
            lblLargeMemoryTitle = new Label();
            lblLargeMemoryTitle.Text = "开启 V8 8GB 大内存守护 (防长会话黑屏崩溃)";
            lblLargeMemoryTitle.ForeColor = Color.FromArgb(241, 245, 249);
            lblLargeMemoryTitle.Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Bold);
            lblLargeMemoryTitle.Location = new Point(20, 98);
            lblLargeMemoryTitle.AutoSize = true;
            lblLargeMemoryTitle.Cursor = Cursors.Hand;

            lblLargeMemoryDesc = new Label();
            lblLargeMemoryDesc.Text = "拉满 8GB 堆内存上限，彻底杜绝千步超大历史会话 ArrayBuffer 溢出";
            lblLargeMemoryDesc.Font = new Font("Microsoft YaHei UI", 8f);
            lblLargeMemoryDesc.ForeColor = Color.FromArgb(148, 163, 184);
            lblLargeMemoryDesc.Location = new Point(20, 118);
            lblLargeMemoryDesc.Size = new Size(510, 16);

            chkLargeMemory = new M3ToggleSwitch();
            chkLargeMemory.Location = new Point(552, 102);
            chkLargeMemory.Checked = true;
            chkLargeMemory.CheckedChanged += (s, e) => { if (isInitializing) return; SaveConfig(); try { ApplyAllShortcutArgs(chkLargeMemory.Checked, chkHookShortcut != null && chkHookShortcut.Checked); } catch {} };
            lblLargeMemoryTitle.Click += (s, e) => { chkLargeMemory.Checked = !chkLargeMemory.Checked; };

            // 分隔细线 2
            Panel sep2 = new Panel();
            sep2.Location = new Point(20, 142);
            sep2.Size = new Size(580, 1);
            sep2.BackColor = Color.FromArgb(36, 41, 54);

            // 第 3 行：接管快捷方式
            lblHookShortcutTitle = new Label();
            lblHookShortcutTitle.Text = "接管桌面与开始菜单快捷方式 (点官方图标即中文)";
            lblHookShortcutTitle.ForeColor = Color.FromArgb(241, 245, 249);
            lblHookShortcutTitle.Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Bold);
            lblHookShortcutTitle.Location = new Point(20, 152);
            lblHookShortcutTitle.AutoSize = true;
            lblHookShortcutTitle.Cursor = Cursors.Hand;

            lblHookShortcutDesc = new Label();
            lblHookShortcutDesc.Text = "一键为快捷方式注入调试与内存参数，无需每次从小工具点击启动";
            lblHookShortcutDesc.Font = new Font("Microsoft YaHei UI", 8f);
            lblHookShortcutDesc.ForeColor = Color.FromArgb(148, 163, 184);
            lblHookShortcutDesc.Location = new Point(20, 172);
            lblHookShortcutDesc.Size = new Size(510, 16);

            chkHookShortcut = new M3ToggleSwitch();
            chkHookShortcut.Location = new Point(552, 156);
            chkHookShortcut.Checked = true;
            chkHookShortcut.CheckedChanged += (s, e) => { if (isInitializing) return; SaveConfig(); try { ApplyAllShortcutArgs(chkLargeMemory.Checked, chkHookShortcut.Checked); } catch {} };
            lblHookShortcutTitle.Click += (s, e) => { chkHookShortcut.Checked = !chkHookShortcut.Checked; };

            cardSettings.Controls.Add(lblSettingsHeader);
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

            // 维护与清理：琥珀金强调条卡片
            cardMaintenance = new M3Card();
            cardMaintenance.Location = new Point(0, 452);
            cardMaintenance.Size = new Size(620, 74);
            cardMaintenance.AccentColor = Color.FromArgb(245, 158, 11);

            lblMaintHeader = new Label();
            lblMaintHeader.Text = "客户端瘦身与缓存清理";
            lblMaintHeader.Font = new Font("Microsoft YaHei UI", 10f, FontStyle.Bold);
            lblMaintHeader.ForeColor = Color.FromArgb(226, 232, 240);
            lblMaintHeader.Location = new Point(20, 14);
            lblMaintHeader.AutoSize = true;

            lblCacheSize = new Label();
            lblCacheSize.Text = "正在计算冗余缓存体积...";
            lblCacheSize.Font = new Font("Microsoft YaHei UI", 8.5f);
            lblCacheSize.ForeColor = Color.FromArgb(148, 163, 184);
            lblCacheSize.Location = new Point(20, 39);
            lblCacheSize.AutoSize = true;

            btnCleanCache = new M3Button();
            btnCleanCache.Text = "一键清理缓存";
            btnCleanCache.Location = new Point(486, 18);
            btnCleanCache.Size = new Size(116, 38);
            btnCleanCache.Click += BtnCleanCache_Click;

            cardMaintenance.Controls.Add(lblMaintHeader);
            cardMaintenance.Controls.Add(lblCacheSize);
            cardMaintenance.Controls.Add(btnCleanCache);
            panelControl.Controls.Add(cardMaintenance);

            Controls.Add(panelControl);

            // ====================================================================
            // 4. 面板二：词条自定义中心 (panelDict)
            // ====================================================================
            panelDict = new Panel();
            panelDict.Location = new Point(20, 154);
            panelDict.Size = new Size(620, 540);
            panelDict.BackColor = Color.FromArgb(11, 13, 18);
            panelDict.Visible = false;

            // 搜索卡片
            cardDictSearch = new M3Card();
            cardDictSearch.Location = new Point(0, 0);
            cardDictSearch.Size = new Size(620, 60);

            boxSearchInput = new M3Card();
            boxSearchInput.Location = new Point(14, 13);
            boxSearchInput.Size = new Size(274, 34);
            boxSearchInput.CornerRadius = 8;
            boxSearchInput.CardBackColor = Color.FromArgb(14, 17, 24);
            boxSearchInput.CardBottomColor = Color.FromArgb(14, 17, 24);
            boxSearchInput.BorderColor = Color.FromArgb(52, 60, 78);
            boxSearchInput.TopHighlightColor = Color.Transparent;

            txtSearch = new TextBox();
            txtSearch.Location = new Point(10, 7);
            txtSearch.Size = new Size(254, 22);
            txtSearch.BackColor = Color.FromArgb(14, 17, 24);
            txtSearch.ForeColor = Color.FromArgb(241, 245, 249);
            txtSearch.BorderStyle = BorderStyle.None;
            txtSearch.Font = new Font("Microsoft YaHei UI", 9.5f);
            txtSearch.TextChanged += (s, e) => FilterDictionary();
            txtSearch.HandleCreated += (s, e) => { try { SendMessage(txtSearch.Handle, EM_SETCUEBANNER, 0, "输入英文或中文关键词搜索词条..."); } catch {} };
            boxSearchInput.Controls.Add(txtSearch);

            lblDictStats = new Label();
            lblDictStats.Text = "共 3,400+ 条词条 (已自定义 0 项)";
            lblDictStats.Location = new Point(296, 21);
            lblDictStats.AutoSize = true;
            lblDictStats.ForeColor = Color.FromArgb(147, 197, 253);
            lblDictStats.Font = new Font("Microsoft YaHei UI", 8.5f, FontStyle.Bold);

            lblOnlyCustomText = new Label();
            lblOnlyCustomText.Text = "仅自定义";
            lblOnlyCustomText.Location = new Point(502, 21);
            lblOnlyCustomText.AutoSize = true;
            lblOnlyCustomText.ForeColor = Color.FromArgb(203, 213, 225);
            lblOnlyCustomText.Font = new Font("Microsoft YaHei UI", 8.5f);
            lblOnlyCustomText.Cursor = Cursors.Hand;

            chkOnlyCustom = new M3ToggleSwitch();
            chkOnlyCustom.Location = new Point(560, 18);
            chkOnlyCustom.CheckedChanged += (s, e) => FilterDictionary();
            lblOnlyCustomText.Click += (s, e) => { chkOnlyCustom.Checked = !chkOnlyCustom.Checked; };

            cardDictSearch.Controls.Add(boxSearchInput);
            cardDictSearch.Controls.Add(lblDictStats);
            cardDictSearch.Controls.Add(lblOnlyCustomText);
            cardDictSearch.Controls.Add(chkOnlyCustom);
            panelDict.Controls.Add(cardDictSearch);

            // 列表卡片
            cardDictList = new M3Card();
            cardDictList.Location = new Point(0, 68);
            cardDictList.Size = new Size(620, 294);

            listDict = new ListView();
            listDict.Location = new Point(10, 10);
            listDict.Size = new Size(600, 274);
            listDict.View = View.Details;
            listDict.FullRowSelect = true;
            listDict.GridLines = false;
            listDict.HeaderStyle = ColumnHeaderStyle.Nonclickable;
            listDict.BackColor = Color.FromArgb(16, 19, 27);
            listDict.ForeColor = Color.FromArgb(226, 232, 240);
            listDict.BorderStyle = BorderStyle.None;
            listDict.Font = new Font("Microsoft YaHei UI", 8.8f);
            ImageList rowSpacer = new ImageList();
            rowSpacer.ImageSize = new Size(1, 24);
            listDict.SmallImageList = rowSpacer;
            listDict.Columns.Add("英文原文 (原版)", 268);
            listDict.Columns.Add("中文翻译 (生效中)", 230);
            listDict.Columns.Add("状态", 78);
            listDict.SelectedIndexChanged += ListDict_SelectedIndexChanged;

            cardDictList.Controls.Add(listDict);
            panelDict.Controls.Add(cardDictList);

            // 编辑卡片
            cardDictEdit = new M3Card();
            cardDictEdit.Location = new Point(0, 370);
            cardDictEdit.Size = new Size(620, 100);

            lblEditTitle = new Label();
            lblEditTitle.Text = "选中上方词条修改自定义翻译 (或输入新英文添加个性化翻译)";
            lblEditTitle.Location = new Point(16, 10);
            lblEditTitle.AutoSize = true;
            lblEditTitle.ForeColor = Color.FromArgb(148, 163, 184);
            lblEditTitle.Font = new Font("Microsoft YaHei UI", 8.5f);

            boxEditEn = new M3Card();
            boxEditEn.Location = new Point(16, 33);
            boxEditEn.Size = new Size(224, 32);
            boxEditEn.CornerRadius = 8;
            boxEditEn.CardBackColor = Color.FromArgb(14, 17, 24);
            boxEditEn.CardBottomColor = Color.FromArgb(14, 17, 24);
            boxEditEn.BorderColor = Color.FromArgb(52, 60, 78);
            boxEditEn.TopHighlightColor = Color.Transparent;

            txtEditEn = new TextBox();
            txtEditEn.Location = new Point(10, 6);
            txtEditEn.Size = new Size(204, 20);
            txtEditEn.BackColor = Color.FromArgb(14, 17, 24);
            txtEditEn.ForeColor = Color.FromArgb(241, 245, 249);
            txtEditEn.BorderStyle = BorderStyle.None;
            txtEditEn.HandleCreated += (s, e) => { try { SendMessage(txtEditEn.Handle, EM_SETCUEBANNER, 0, "英文原词 (例如: Connect)"); } catch {} };
            boxEditEn.Controls.Add(txtEditEn);

            boxEditZh = new M3Card();
            boxEditZh.Location = new Point(248, 33);
            boxEditZh.Size = new Size(224, 32);
            boxEditZh.CornerRadius = 8;
            boxEditZh.CardBackColor = Color.FromArgb(14, 17, 24);
            boxEditZh.CardBottomColor = Color.FromArgb(14, 17, 24);
            boxEditZh.BorderColor = Color.FromArgb(52, 60, 78);
            boxEditZh.TopHighlightColor = Color.Transparent;

            txtEditZh = new TextBox();
            txtEditZh.Location = new Point(10, 6);
            txtEditZh.Size = new Size(204, 20);
            txtEditZh.BackColor = Color.FromArgb(14, 17, 24);
            txtEditZh.ForeColor = Color.FromArgb(241, 245, 249);
            txtEditZh.BorderStyle = BorderStyle.None;
            txtEditZh.HandleCreated += (s, e) => { try { SendMessage(txtEditZh.Handle, EM_SETCUEBANNER, 0, "自定义中文翻译..."); } catch {} };
            boxEditZh.Controls.Add(txtEditZh);

            btnSaveWord = new M3Button();
            btnSaveWord.Text = "保存";
            btnSaveWord.Location = new Point(482, 33);
            btnSaveWord.Size = new Size(58, 32);
            btnSaveWord.IsPrimary = true;
            btnSaveWord.Click += BtnSaveWord_Click;

            btnResetWord = new M3Button();
            btnResetWord.Text = "还原";
            btnResetWord.Location = new Point(546, 33);
            btnResetWord.Size = new Size(58, 32);
            btnResetWord.IsDanger = true;
            btnResetWord.Click += BtnResetWord_Click;

            Label lblHintEdit = new Label();
            lblHintEdit.Text = "提示：左侧为英文原词，右侧为您的自定义翻译；点击“保存”存入词库后点下方即可即时热生效。";
            lblHintEdit.Location = new Point(16, 73);
            lblHintEdit.AutoSize = true;
            lblHintEdit.ForeColor = Color.FromArgb(100, 116, 139);
            lblHintEdit.Font = new Font("Microsoft YaHei UI", 8f);

            cardDictEdit.Controls.Add(lblEditTitle);
            cardDictEdit.Controls.Add(boxEditEn);
            cardDictEdit.Controls.Add(boxEditZh);
            cardDictEdit.Controls.Add(btnSaveWord);
            cardDictEdit.Controls.Add(btnResetWord);
            cardDictEdit.Controls.Add(lblHintEdit);
            panelDict.Controls.Add(cardDictEdit);

            // 底部操作栏按钮组
            btnApplyHot = new M3Button();
            btnApplyHot.Text = "保存并热生效 (一键注入客户端)";
            btnApplyHot.IsPrimary = true;
            btnApplyHot.Location = new Point(0, 480);
            btnApplyHot.Size = new Size(242, 38);
            btnApplyHot.Click += BtnApplyHot_Click;

            btnExportDict = new M3Button();
            btnExportDict.Text = "导出词库";
            btnExportDict.Location = new Point(252, 480);
            btnExportDict.Size = new Size(116, 38);
            btnExportDict.Click += BtnExportDict_Click;

            btnImportDict = new M3Button();
            btnImportDict.Text = "导入词库";
            btnImportDict.Location = new Point(378, 480);
            btnImportDict.Size = new Size(116, 38);
            btnImportDict.Click += BtnImportDict_Click;

            btnClearAllCustom = new M3Button();
            btnClearAllCustom.Text = "清空自定义";
            btnClearAllCustom.IsDanger = true;
            btnClearAllCustom.Location = new Point(504, 480);
            btnClearAllCustom.Size = new Size(116, 38);
            btnClearAllCustom.Click += BtnClearAllCustom_Click;

            panelDict.Controls.Add(btnApplyHot);
            panelDict.Controls.Add(btnExportDict);
            panelDict.Controls.Add(btnImportDict);
            panelDict.Controls.Add(btnClearAllCustom);

            Controls.Add(panelDict);

            // ====================================================================
            // 面板三：关于与致谢支持 (panelAbout)
            // ====================================================================
            panelAbout = new Panel();
            panelAbout.Location = new Point(20, 154);
            panelAbout.Size = new Size(620, 540);
            panelAbout.BackColor = Color.FromArgb(11, 13, 18);
            panelAbout.Visible = false;

            cardSponsor = new M3Card();
            cardSponsor.Location = new Point(0, 0);
            cardSponsor.Size = new Size(620, 286);
            cardSponsor.AccentColor = Color.FromArgb(245, 158, 11);

            cardQrFrame = new M3Card();
            cardQrFrame.Location = new Point(220, 16);
            cardQrFrame.Size = new Size(180, 180);
            cardQrFrame.CornerRadius = 12;
            cardQrFrame.CardBackColor = Color.White;
            cardQrFrame.CardBottomColor = Color.White;
            cardQrFrame.BorderColor = Color.FromArgb(226, 232, 240);
            cardQrFrame.TopHighlightColor = Color.Transparent;

            picSponsor = new PictureBox();
            picSponsor.Location = new Point(8, 8);
            picSponsor.Size = new Size(164, 164);
            picSponsor.SizeMode = PictureBoxSizeMode.Zoom;
            picSponsor.BackColor = Color.White;
            picSponsor.Image = ExtractEmbeddedImage("sponsor_qr_png");
            cardQrFrame.Controls.Add(picSponsor);

            lblSponsorQuote = new Label();
            lblSponsorQuote.Text = "“请作者喝瓶冰阔乐吧！”";
            lblSponsorQuote.Font = new Font("Microsoft YaHei UI", 12f, FontStyle.Bold);
            lblSponsorQuote.ForeColor = Color.FromArgb(251, 191, 36);
            lblSponsorQuote.Location = new Point(0, 206);
            lblSponsorQuote.Size = new Size(620, 26);
            lblSponsorQuote.TextAlign = ContentAlignment.MiddleCenter;

            lblSponsorDesc = new Label();
            lblSponsorDesc.Text = "纯自愿赞赏 · 微信扫码即付 · 您的支持是持续维护与快速适配新版本的最大动力";
            lblSponsorDesc.Font = new Font("Microsoft YaHei UI", 8.5f);
            lblSponsorDesc.ForeColor = Color.FromArgb(148, 163, 184);
            lblSponsorDesc.Location = new Point(0, 236);
            lblSponsorDesc.Size = new Size(620, 20);
            lblSponsorDesc.TextAlign = ContentAlignment.MiddleCenter;

            cardSponsor.Controls.Add(cardQrFrame);
            cardSponsor.Controls.Add(lblSponsorQuote);
            cardSponsor.Controls.Add(lblSponsorDesc);
            panelAbout.Controls.Add(cardSponsor);

            cardCopyright = new M3Card();
            cardCopyright.Location = new Point(0, 296);
            cardCopyright.Size = new Size(620, 230);
            cardCopyright.AccentColor = Color.FromArgb(59, 130, 246);

            lblCopyrightHeader = new Label();
            lblCopyrightHeader.Text = "作者版权归属与项目官方主页";
            lblCopyrightHeader.Font = new Font("Microsoft YaHei UI", 10f, FontStyle.Bold);
            lblCopyrightHeader.ForeColor = Color.FromArgb(241, 245, 249);
            lblCopyrightHeader.Location = new Point(20, 14);
            lblCopyrightHeader.Size = new Size(580, 22);

            lblCopyrightBody = new Label();
            lblCopyrightBody.Text = "开发者 / 维护者：YunLingHUI (GitHub: MoFenginto)\n1. 【完全免费】：本工具由 YunLingHUI 自主研发与维护，永久免费供个人开发者学习与日常效率提升使用。\n2. 【严禁倒卖】：严禁任何个人、商家或机构将本程序（或其任何衍生模块）倒卖、转售、打包捆绑或用于任何形式的商业收费牟利。\n3. 【严禁篡改】：未经作者授权，严禁擅自反编译、恶意修改逻辑、剥离作者信息与赞赏通道进行二次分发。\n4. 【免责声明】：本程序通过纯内存或微创方式提供辅助，不触碰官方云端协议，因个人环境异常造成的任何影响作者概不负责。";
            lblCopyrightBody.Font = new Font("Microsoft YaHei UI", 8.2f);
            lblCopyrightBody.ForeColor = Color.FromArgb(148, 163, 184);
            lblCopyrightBody.Location = new Point(20, 40);
            lblCopyrightBody.Size = new Size(580, 128);

            btnCheckUpdate = new M3Button();
            btnCheckUpdate.Text = "检查最新版本";
            btnCheckUpdate.Font = new Font("Microsoft YaHei UI", 9.5f, FontStyle.Bold);
            btnCheckUpdate.Location = new Point(30, 176);
            btnCheckUpdate.Size = new Size(266, 38);
            btnCheckUpdate.Click += (s, e) => CheckUpdateAsync(false);

            btnOpenGitHub = new M3Button();
            btnOpenGitHub.Text = "访问 GitHub 官方主页 (Star 支持)";
            btnOpenGitHub.IsPrimary = true;
            btnOpenGitHub.Font = new Font("Microsoft YaHei UI", 9.5f, FontStyle.Bold);
            btnOpenGitHub.Location = new Point(324, 176);
            btnOpenGitHub.Size = new Size(266, 38);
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
            // 5. 底部固定状态提示栏
            // ====================================================================
            btnSponsorFooter = new Label();
            btnSponsorFooter.Text = "[ 请作者喝瓶冰阔乐 ]";
            btnSponsorFooter.Font = new Font("Microsoft YaHei UI", 9f, FontStyle.Bold);
            btnSponsorFooter.ForeColor = Color.FromArgb(251, 191, 36);
            btnSponsorFooter.BackColor = Color.FromArgb(11, 13, 18);
            btnSponsorFooter.Location = new Point(20, 696);
            btnSponsorFooter.Size = new Size(620, 24);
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
            Controls.Add(btnSponsorFooter);

            lblTip = new Label();
            lblTip.Text = "© 2026 YunLingHUI (MoFenginto) 版权所有 · 永久免费 · 严禁倒卖商用";
            lblTip.Font = new Font("Microsoft YaHei UI", 8.5f);
            lblTip.ForeColor = Color.FromArgb(100, 116, 139);
            lblTip.BackColor = Color.FromArgb(11, 13, 18);
            lblTip.Location = new Point(20, 724);
            lblTip.Size = new Size(620, 24);
            lblTip.TextAlign = ContentAlignment.MiddleCenter;
            Controls.Add(lblTip);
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
            if (cardNavBar != null)
            {
                cardNavBar.Invalidate(true);
                cardNavBar.Update();
            }

            panelControl.Visible = (tabIndex == 0);
            panelDict.Visible = (tabIndex == 1);
            panelAbout.Visible = (tabIndex == 2);

            if (tabIndex == 1)
            {
                FilterDictionary();
            }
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
                lblDictStats.Text = string.Format("共 {0} 条词条 (已自定义 {1} 项)", list.Count, customCount);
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
                            int detected = isRunning ? CdpMemoryInjector.DetectActivePort() : 0;
                            cachedCdpPort = detected;

                            if (IsHandleCreated && !IsDisposed)
                            {
                                BeginInvoke(new Action(() =>
                                {
                                    RefreshStateUi();
                                }));
                            }

                            if (isRunning && detected > 0 && memoryZhEnabled && !CheckIsPatched(Path.Combine(appPath ?? "", "resources", "app.asar")))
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
                                    CdpMemoryInjector.InjectScript(detected, script, out err);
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
            if (disposing && pollTimer != null)
            {
                pollTimer.Stop();
                pollTimer.Dispose();
                pollTimer = null;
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
            try
            {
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
                bool isPatchedCore = CheckIsPatched(Path.Combine(appPath ?? "", "resources", "app.asar"));
                if (enableDebugPort && !isPatchedCore)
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
                        object val = key.GetValue("AntigravityAutoHeal");
                        return val != null;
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
                        if (enable)
                        {
                            string exe = Application.ExecutablePath;
                            key.SetValue("AntigravityAutoHeal", "\"" + exe + "\" /auto-heal");
                        }
                        else
                        {
                            key.DeleteValue("AntigravityAutoHeal", false);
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
                    return;
                }

                string verStr = !string.IsNullOrEmpty(hostVersion) ? ("v" + hostVersion) : "v2.23.0";
                string asarPath = Path.Combine(appPath, "resources", "app.asar");
                bool isPatched = CheckIsPatched(asarPath);

                Process[] procs = Process.GetProcessesByName("Antigravity");
                bool isRunning = procs != null && procs.Length > 0;
                int cdpPort = cachedCdpPort;

                if (isPatched)
                {
                    SetLabelSafely(lblSubTitle, "宿主版本: (" + verStr + ") | 深度固化汉化就绪", Color.FromArgb(168, 218, 181));
                    pillStatus.IsSuccess = true;
                    pillStatus.IsWarning = false;
                    pillStatus.IsSafeMode = false;
                    pillStatus.BadgeText = "深度固化汉化版 (" + verStr + ")";

                    btnSafeStart.Text = "当前处于深度固化模式 (官方 asar 已汉化)";
                    btnSafeStart.IsPrimary = false;
                    btnSafeStart.IsDanger = false;
                    btnSafeStart.Enabled = false;
                    btnSafeStart.Invalidate();
                    SetLabelSafely(lblSafeModeDesc, "如需切换为纯内存零改动模式，请先点击下方“恢复官方出厂原版”。");
                }
                else if (isRunning && cdpPort > 0)
                {
                    btnSafeStart.Enabled = true;
                    if (memoryZhEnabled)
                    {
                        SetLabelSafely(lblSubTitle, "宿主版本: (" + verStr + ") | 安全纯内存中文运行中 (Port:" + cdpPort + ")", Color.FromArgb(145, 215, 250));
                        pillStatus.IsSuccess = false;
                        pillStatus.IsWarning = false;
                        pillStatus.IsSafeMode = true;
                        pillStatus.BadgeText = "纯内存静默中文 (运行中)";

                        btnSafeStart.Text = "停用纯内存汉化 (一键切回英文)";
                        btnSafeStart.IsPrimary = false;
                        btnSafeStart.IsDanger = true;
                        btnSafeStart.Invalidate();
                        SetLabelSafely(lblSafeModeDesc, "当前纯内存中文生效中。点击按钮一秒无损切回官方纯英文。");
                    }
                    else
                    {
                        SetLabelSafely(lblSubTitle, "宿主版本: (" + verStr + ") | 官方纯英文环境 (调试管道已就绪)", Color.FromArgb(185, 190, 198));
                        pillStatus.IsSuccess = false;
                        pillStatus.IsWarning = false;
                        pillStatus.IsSafeMode = false;
                        pillStatus.BadgeText = "官方出厂原版 (运行中)";

                        btnSafeStart.Text = "开启纯内存中文 (一键热注入)";
                        btnSafeStart.IsPrimary = true;
                        btnSafeStart.IsDanger = false;
                        btnSafeStart.Invalidate();
                        SetLabelSafely(lblSafeModeDesc, "官方 ASAR 保持 100% 原版签名；点击一键在运行中开启纯内存中文。");
                    }
                }
                else
                {
                    btnSafeStart.Enabled = true;
                    SetLabelSafely(lblSubTitle, "宿主版本: (" + verStr + ") | 官方纯净英文原版", Color.FromArgb(185, 190, 198));
                    pillStatus.IsSuccess = false;
                    pillStatus.IsWarning = false;
                    pillStatus.IsSafeMode = false;
                    pillStatus.BadgeText = "官方纯净英文原版";

                    btnSafeStart.Text = "安全启动官方原版 (纯内存中文)";
                    btnSafeStart.IsPrimary = true;
                    btnSafeStart.IsDanger = false;
                    btnSafeStart.Invalidate();
                    SetLabelSafely(lblSafeModeDesc, "官方 ASAR 保持 100% 原版签名；通过内存通道无痕注入，随用随开。");
                }
                pillStatus.Invalidate();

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
                                btnSponsorFooter.Text = "[ 发现新版本 " + newVer + "，点击立即一键升级 ]";
                                btnSponsorFooter.ForeColor = Color.FromArgb(52, 211, 153);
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
