# 倒计时前端页面 —— 开发任务清单

> 产出方：pm_agent（项目经理）
> 需求：开发一款倒计时前端页面，点击「开始」按钮进行 60 秒倒计时直到 0 结束；点击「复位」按钮将计时复位到 60 秒。

## 技术栈约定

- 前端：Node.js（原生 JavaScript + Node 静态服务器）
- 后端：Python（Flask）
- 目录结构：`frontend/` 存放前端代码，`backend/` 存放后端代码

## 任务清单

### 任务 1：前端页面结构 `frontend/index.html`

功能实现描述：

- 页面使用 HTML5 标准结构，`<html lang="zh-CN">`，声明 `charset=UTF-8` 与 `viewport`。
- 页面标题为「倒计时」。
- 页面主体包含三部分：
  - 一个标题（`<h1>`）显示「倒计时」；
  - 一个计时显示区（`<div id="timer">`），初始内容为 `60`，用于展示剩余秒数；
  - 一个按钮区，包含两个按钮：「开始」（`id="start-btn"`）与「复位」（`id="reset-btn"`），二者均设置 `type="button"`，避免默认表单提交行为。
- 通过 `<link>` 引入 `style.css`，通过 `<script>` 引入 `countdown.js`。

### 任务 2：页面样式 `frontend/style.css`

功能实现描述：

- 页面整体居中布局，深色或浅色主题均可，但需保证计时数字醒目、大字号显示。
- 计时显示区使用大号字体（如 96px）与等宽字体，保证数字变化时布局不抖动。
- 按钮具备基础样式与悬停/点击反馈，两个按钮并列居中排列，间距合理。
- 保证在移动端与桌面端均有良好的可读性（响应式字号）。

### 任务 3：倒计时核心逻辑 `frontend/countdown.js`

功能实现描述：

- 定义常量 `TOTAL_SECONDS = 60`（倒计时总秒数）。
- 维护两个状态变量：`remaining`（剩余秒数，初始 60）与 `intervalId`（定时器句柄，初始 null）。
- 实现 `render()`：将 `remaining` 渲染到 `#timer` 元素。
- 实现 `start()`（开始倒计时）：
  - 若 `intervalId !== null`，说明已在倒计时中，直接返回，防止重复启动导致多个定时器叠加；
  - 若 `remaining === 0`，说明已结束，先将其复位为 `TOTAL_SECONDS` 再开始（即从 0 状态点开始可重新倒计时）；
  - 使用 `setInterval` 每 1000ms 执行一次：`remaining` 减 1 并刷新显示；当 `remaining <= 0` 时，将其置为 0、停止定时器并显示 0。
- 实现 `reset()`（复位）：停止定时器，将 `remaining` 复位为 `TOTAL_SECONDS`，刷新显示。
- 绑定「开始」「复位」按钮的 click 事件；页面加载后调用一次 `render()` 初始化显示。

### 任务 4：Node.js 前端静态服务器 `frontend/server.js`

功能实现描述：

- 使用 Node.js 内置 `http` 模块提供静态文件服务，端口默认 3000，可通过环境变量 `PORT` 覆盖。
- 根路径 `/` 映射到 `index.html`。
- 提供常见 MIME 类型映射（`.html`/`.css`/`.js`/`.json`/`.png`/`.ico`）。
- 对请求路径做路径穿越防护（禁止访问 `frontend/` 目录之外的文件），非法路径返回 403，文件不存在返回 404。
- 启动成功后向控制台输出访问地址。

### 任务 5：Python 后端 `backend/app.py`

功能实现描述：

- 使用 Flask 搭建后端，静态目录指向 `frontend/`。
- `GET /` 返回 `frontend/index.html`。
- `GET /<path:filename>` 提供前端静态资源（CSS/JS）。
- `GET /api/health` 返回 JSON 健康检查信息（`status: "ok"`）。
- 服务监听 `0.0.0.0:5000`；`debug` 开关由环境变量 `FLASK_DEBUG` 控制（默认关闭）。

### 任务 6：依赖与文档

功能实现描述：

- `backend/requirements.txt`：声明 Python 依赖 `flask`。
- `README.md`：说明项目用途、目录结构、前端（Node）与后端（Python）两种运行方式及功能说明。
