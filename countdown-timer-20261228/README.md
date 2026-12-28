# 倒计时前端页面

一款简单的 60 秒倒计时前端页面：

- 点击「开始」按钮，从 60 秒开始倒计时，直到 0 结束。
- 点击「复位」按钮，停止倒计时并将计时复位为 60 秒。
- 倒计时结束后再次点击「开始」，可从 60 秒重新开始。

## 目录结构

```
countdown-timer-20261228/
├── TASKS.md              # pm_agent 产出的开发任务清单
├── README.md             # 本文件
├── frontend/             # 前端（Node.js）
│   ├── index.html        # 页面结构
│   ├── style.css         # 页面样式
│   ├── countdown.js      # 倒计时核心逻辑
│   └── server.js         # Node 静态服务器
└── backend/              # 后端（Python）
    ├── app.py            # Flask 服务
    └── requirements.txt  # Python 依赖
```

## 运行方式

### 方式一：Node.js 前端静态服务器

```bash
cd frontend
node server.js
# 访问 http://localhost:3000
```

### 方式二：Python 后端（Flask）

```bash
cd backend
pip install -r requirements.txt
python app.py
# 访问 http://localhost:5000
```

## 功能说明

倒计时逻辑完全在前端 `countdown.js` 中实现：使用 `setInterval` 每秒递减剩余秒数，
并对「重复点击开始」「归零后重新开始」「复位」等场景做了处理。
