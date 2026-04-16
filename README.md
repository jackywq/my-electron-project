# 客服管理桌面端（Electron + Vue3 + TypeScript）

基于 Electron 的跨平台客服管理系统，使用 Vue 3 + TypeScript + Ant Design Vue + Pinia 构建，支持客户管理、会话管理、工单处理与桌面原生能力（通知、窗口置顶等）。

## 技术栈

- Electron 30
- Vue 3 + Vite 6
- TypeScript 5
- Ant Design Vue 4
- Pinia + Vue Router
- Axios

## 环境要求

- Node.js 18 及以上（推荐 Node.js 20 LTS）
- npm 9 及以上
- macOS / Windows / Linux

## 快速开始

```bash
# 1) 安装依赖
npm install

# 2) 开发模式（Vite + Electron）
npm run dev
```

## 常用命令

```bash
# 开发模式（带热更新）
npm run dev

# 构建前端 + Electron 主进程/预加载
npm run build

# 仅构建 Electron 侧 TypeScript
npm run build:electron

# 生产模式启动（先构建再启动）
npm run start

# 代码检查
npm run lint
```

## 目录结构

```text
my-electron-project/
├── electron/                 # Electron 进程相关代码
│   ├── main/                 # 主进程入口与窗口管理
│   ├── preload/              # 预加载脚本（安全桥接）
│   └── ipc/                  # IPC 通道与处理器
├── src/                      # Vue 渲染进程代码
│   ├── views/                # 页面视图
│   ├── stores/               # Pinia 状态管理
│   ├── services/             # API / IPC 服务层
│   └── router/               # 路由配置
├── dist/                     # 前端构建产物
├── dist-electron/            # Electron 构建产物
├── vite.config.ts
├── tsconfig.json
├── tsconfig.electron.json
└── package.json
```

## 构建与发布

当前脚本已提供跨平台构建入口（底层执行 `npm run build`）：

```bash
npm run build:win
npm run build:mac
npm run build:linux
```

如需生成安装包（`dmg` / `exe` / `AppImage` 等），可在此基础上补充 `electron-builder` 的打包命令与配置。

## 开发说明

- 主进程入口由 `package.json` 的 `main` 指向：`dist-electron/main/index.js`
- 开发模式通过环境变量 `VITE_DEV_SERVER_URL` 让 Electron 加载 Vite 地址
- 生产模式从本地文件加载：`dist/index.html`
- 为兼容 Electron 类型声明，`tsconfig.electron.json` 已启用 `skipLibCheck`

## 常见问题（FAQ）

### 1. `npm run start` 报错：`Cannot find module dist-electron/main/index.js`

原因：启动前未生成 Electron 构建产物。  
解决：使用当前脚本即可，`npm run start` 会先执行 `npm run build` 再启动。

### 2. 页面白屏，控制台提示 `Failed to load resource: net::ERR_FILE_NOT_FOUND`

原因：`file://` 场景下静态资源路径不正确。  
解决：已在 Vite 配置中区分构建时 `base`，生产构建使用相对路径。

### 3. 预加载脚本报错 `Unable to load preload script` 或 `module not found`

请确认：

- `npm run build:electron` 已成功执行；
- `dist-electron/preload/index.js` 文件存在；
- `BrowserWindow` 的 `preload` 路径指向 `dist-electron/preload/index.js`。

## 安全建议

- 保持 `contextIsolation: true`
- 保持 `nodeIntegration: false`
- 仅通过 `preload` 暴露白名单 API
- IPC 通道统一维护在 `electron/ipc/channels.ts`

## License

仅供内部学习与项目开发使用，如需开源请补充正式许可证。
