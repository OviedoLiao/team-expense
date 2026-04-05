# 团队记账

基于 React + Vite + TypeScript 的团队记账应用，数据存储在浏览器 localStorage 中。

## 技术栈

| 类别 | 选型 |
|------|------|
| 包管理 | pnpm |
| 框架 | React 19 + Vite + TypeScript |
| UI 库 | Arco Design |
| 路由 | React Router v7 |
| 状态管理 | Zustand |
| 图表 | ECharts |
| 代码格式化 | Prettier |

## 项目结构

```
src/
├── main.tsx                 # 入口，挂载 RouterProvider
├── App.tsx                  # 布局组件（侧边栏菜单 + 内容区）
├── router.tsx               # 路由配置
├── types.ts                 # TypeScript 类型定义
├── utils/
│   ├── storage.ts           # localStorage 封装 + ID 生成
│   ├── format.ts            # 金额格式化（分→元）
│   └── export.ts            # CSV 导出工具
├── stores/
│   ├── memberStore.ts       # 成员状态管理
│   ├── projectStore.ts      # 项目状态管理
│   ├── categoryStore.ts     # 分类状态管理
│   └── expenseStore.ts      # 记账状态管理
└── pages/
    ├── Members/index.tsx    # 成员管理
    ├── Projects/index.tsx   # 项目管理
    ├── Categories/index.tsx # 分类管理
    ├── Expenses/index.tsx   # 记账管理
    └── Statistics/index.tsx # 消费统计
```

## 启动方式

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览构建结果
pnpm preview
```

## 功能概览

### 成员管理 `/members`
- 增删改查团队成员（姓名、联系方式）

### 项目管理 `/projects`
- 增删改查项目（名称、描述）

### 分类管理 `/categories`
- 增删改查消费分类（如餐饮、交通、办公用品等）

### 记账管理 `/expenses`
- 新增、编辑、删除消费记录（金额、成员、项目、分类、描述、日期）
- 按成员、项目、分类、日期范围筛选
- 导出 CSV 文件

### 消费统计 `/statistics`
- 总消费金额统计
- 按成员消费排行（柱状图）
- 按项目消费占比（饼图）
- 按分类消费占比（饼图）
- 各维度消费明细表格

## 数据存储

所有数据以 JSON 格式存储在浏览器 localStorage 中，key 如下：

| 数据 | Key |
|------|-----|
| 成员 | `team_expense_members` |
| 项目 | `team_expense_projects` |
| 分类 | `team_expense_categories` |
| 记账 | `team_expense_expenses` |

金额以「分」（整数）存储，展示时转换为元，显示为 `¥xx.xx` 格式。
