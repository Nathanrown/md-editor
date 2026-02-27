# MD Editor

一个类似 Typora 的 Markdown 编辑器，基于 React + Vite 构建。

## 功能特性

- ✅ 实时预览（分栏/源码/预览三种模式）
- ✅ CodeMirror 6 编辑器 + 语法高亮
- ✅ 导出 Markdown / HTML / PDF
- ✅ 图片上传（自动转 Base64）
- ✅ 文件管理（新建/重命名/删除/导入 .md 文件）
- ✅ 本地存储（localStorage 自动保存）
- ✅ 亮色/暗色主题切换
- ✅ 大纲视图（自动提取标题）
- ✅ 侧栏显示/隐藏

## 快速开始

### 安装依赖

```bash
cd md-editor
npm install
```

### 启动开发服务器

```bash
npm run dev
```

浏览器访问 http://localhost:5173/

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 技术栈

- **React 19** - UI 框架
- **Vite** - 构建工具
- **CodeMirror 6** - 代码编辑器
- **markdown-it** - Markdown 解析
- **highlight.js** - 代码高亮
- **html2pdf.js** - PDF 导出

## 项目结构

```
md-editor/
├── src/
│   ├── App.jsx              # 主组件
│   ├── App.css              # 全局样式
│   ├── index.css            # 基础样式
│   ├── main.jsx             # 入口文件
│   └── components/
│       ├── Editor.jsx       # CodeMirror 编辑器
│       ├── Preview.jsx      # Markdown 渲染预览
│       ├── Sidebar.jsx      # 文件列表侧栏
│       ├── Toolbar.jsx      # 顶部工具栏
│       └── Outline.jsx      # 大纲视图
├── index.html
├── package.json
└── vite.config.js
```

## 使用说明

### 快捷操作

- **切换视图模式**：点击工具栏的「分栏」「源码」「预览」按钮
- **切换主题**：点击工具栏右侧的 🌙/☀️ 按钮
- **重命名文件**：双击侧栏文件名
- **删除文件**：悬停文件，点击 🗑️ 按钮
- **导入文件**：点击侧栏的 📥 按钮
- **插入图片**：点击工具栏的 🖼️ 按钮，选择图片

### 导出功能

- 💾 导出 `.md` 文件
- 🌐 导出 `.html` 文件（包含样式）
- 📄 导出 `.pdf` 文件

## 待开发功能

- [ ] 所见即所得模式（Typora 风格即时渲染）
- [ ] 数学公式支持（LaTeX / KaTeX）
- [ ] 表格可视化编辑
- [ ] 快捷键绑定
- [ ] 字数统计
- [ ] 自动保存状态提示
- [ ] 搜索替换

## License

MIT