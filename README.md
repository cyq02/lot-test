# Lottie Workspace Isolation

一个模仿 LottieFiles 个人工作台的前端项目，实现了空间（Workspace）隔离功能。

## 功能特性

### 🏠 空间隔离
- 每个 Workspace 拥有独立的存储用量和 CDN 配额
- 数据持久化到 localStorage，刷新页面不丢失
- 创建空间时校验名称唯一性
- 一键切换不同 Workspace

### 📊 仪表盘
- 响应式布局，桌面端优先
- 5 个操作卡片，支持点击交互
- 欢迎语根据当前 Workspace 动态显示

### 🎬 动画预览
- 内置示例动画预览
- 支持上传本地 Lottie JSON 文件
- 播放控制（播放/暂停/停止）

## 技术栈

- **Vite** - 快速的构建工具
- **React 18** - 函数组件 + Hooks
- **Tailwind CSS** - 原子化 CSS 框架
- **React Context + useReducer** - 状态管理
- **lottie-web** - Lottie 动画播放器
- **localStorage** - 数据持久化

## 项目结构

```
lottie-workspace-isolation/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Sidebar.jsx
    │   ├── DashboardContent.jsx
    │   ├── ActionCard.jsx
    │   ├── CreateWorkspaceModal.jsx
    │   └── AnimationPreviewModal.jsx
    └── context/
        └── WorkspaceContext.jsx
```

## 快速开始

### 安装依赖

```bash
cd lottie-workspace-isolation
npm install
```

### 启动开发服务器

```bash
npm run dev
```

然后在浏览器中打开 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

## 功能说明

### 创建 Workspace
1. 点击左侧边栏的 "Create workspace" 按钮
2. 在弹出的模态框中输入空间名称
3. 点击"创建"完成创建，自动切换到新空间

### 切换 Workspace
1. 点击左侧边栏顶部的空间名称
2. 在下拉列表中选择要切换的空间

### 预览动画
- **示例动画**: 点击 "Open sample animation" 卡片
- **上传文件**: 点击 "Upload files" 卡片，选择本地 .json 格式的 Lottie 文件

### 数据存储
所有 Workspace 数据存储在 `localStorage` 的 `lottie_workspace_data` 键下：

```js
{
  workspaces: {
    ws_1: { name: "...", storageUsed: 0, ... },
    ws_2: { name: "...", storageUsed: 0, ... }
  },
  currentWorkspaceId: "ws_1"
}
```

## 自定义配置

### Tailwind 主题
在 `tailwind.config.js` 中可以自定义主题颜色：

```js
theme: {
  extend: {
    colors: {
      primary: '#00d9ff',
      sidebar: '#1a1a2e',
    }
  }
}
```

### 默认 Workspace
在 `src/context/WorkspaceContext.jsx` 中修改 `defaultWorkspace` 对象来更改默认空间配置。

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## License

MIT
