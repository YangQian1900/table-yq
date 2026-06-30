# TIA Portal 变量表格编辑器

西门子 TIA Portal 简易变量表格编辑器，基于 React + TypeScript + Ant Design 构建。

## 快速开始

### 环境要求

- Node.js >= 18.x
- npm >= 9.x

### 安装依赖

```bash
npm install
```

### 开发环境

```bash
npm run dev
```

### 生产构建

```bash
npm run build
```

构建产物输出至 `dist` 目录。

### 预览构建结果

```bash
npm run preview
```

## 项目结构

```
src/
├── types/               # TypeScript 类型定义
│   └── index.ts         # 核心数据类型（VariableRow、DataType、ColumnKey）
├── constants/           # 常量定义
│   └── index.ts         # 业务常量（数据类型选项、默认值、校验范围）
├── hooks/               # 业务逻辑 Hooks
│   ├── useVariableData.ts    # 表格数据管理（增删改、类型切换）
│   └── useValidation.ts      # 校验逻辑（名称唯一性、默认值格式）
├── components/          # UI 组件
│   └── VariableTable/       # 可编辑表格组件
│       ├── index.tsx            # 主组件（表格渲染、状态管理）
│       ├── EditableCell.tsx     # 可编辑单元格
│       └── DataTypeSelect.tsx   # 数据类型选择器
├── App.tsx             # 应用入口
└── main.tsx            # React 根节点
```

---

如需更详细的架构设计与功能说明，请参阅 [前端设计文档](./doc/前端设计.md)。
