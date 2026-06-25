# 乌东文旅平台 — 第1组「衣·非遗商品」

银饰/蜡染/刺绣商品电商平台

## 成员分工

| 角色 | 负责方向 | 主要任务 |
|------|---------|---------|
| 后端负责人 | 接口层 | 数据库设计、所有接口开发、接口联调 |
| Web前端 | PC Web端 | React页面开发，调用后端接口 |
| 小程序端 | 微信小程序 | 小程序页面开发，调用后端接口 |
| 管理后台 | 后台管理端 | 管理端页面开发，协助后端完善管理接口 |

## 技术栈

- **后端**: Midway (Node.js) + TypeORM + MySQL (端口 3000)
- **Web端**: React 18 + Vite + React Router + Axios (端口 5173)
- **小程序**: 原生微信小程序
- **管理后台**: React 18 + Vite + Ant Design + Axios (端口 5174)

## 运行说明

### 后端
```bash
cd backend
npm install
npm run dev
```

### Web端
```bash
cd web
npm install
npm run dev
```

### 管理后台
```bash
cd admin
npm install
npm run dev
```

### 小程序
用微信开发者工具打开 `miniprogram/` 目录，开发时需开启「不校验合法域名」。

## 目录结构

```
wudong/
├── backend/          # Midway 后端（接口层）
│   ├── src/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── entity/
│   │   └── config/
│   ├── sql/init.sql
│   └── docs/         # Postman 测试截图
├── web/              # React + Vite（PC Web 端）
├── miniprogram/      # 微信小程序
├── admin/            # React + Vite（后台管理端）
└── README.md
```
