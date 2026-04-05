const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Team Expense";
pres.title = "团队记账应用";

// Color palette - Teal Trust
const C = {
  primary: "028090",
  accent: "02C39A",
  dark: "1A1A2E",
  light: "F2F3F5",
  white: "FFFFFF",
  muted: "86909C",
  textDark: "1E293B",
  cardBg: "FFFFFF",
};

// ============ Slide 1: Title ============
const s1 = pres.addSlide();
s1.background = { color: C.dark };

// Accent bar at top
s1.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.06,
  fill: { color: C.accent },
});

// Title
s1.addText("团队记账", {
  x: 0.8, y: 1.2, w: 8.4, h: 1.2,
  fontSize: 48, fontFace: "Arial", bold: true,
  color: C.white, align: "left",
});

// Subtitle
s1.addText("高效、轻量的团队消费管理工具", {
  x: 0.8, y: 2.4, w: 8.4, h: 0.6,
  fontSize: 22, fontFace: "Arial",
  color: C.muted, align: "left",
});

// Tech tags
const tags = ["React 19", "TypeScript", "Zustand", "ECharts", "Arco Design"];
tags.forEach((tag, i) => {
  s1.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.8 + i * 1.7, y: 3.4, w: 1.5, h: 0.4,
    fill: { color: C.primary },
    rectRadius: 0.05,
  });
  s1.addText(tag, {
    x: 0.8 + i * 1.7, y: 3.4, w: 1.5, h: 0.4,
    fontSize: 11, fontFace: "Arial",
    color: C.white, align: "center", valign: "middle",
  });
});

// Bottom accent
s1.addShape(pres.shapes.RECTANGLE, {
  x: 0.8, y: 4.8, w: 2, h: 0.04,
  fill: { color: C.accent },
});

// ============ Slide 2: Features ============
const s2 = pres.addSlide();
s2.background = { color: C.light };

s2.addText("核心功能", {
  x: 0.8, y: 0.4, w: 8, h: 0.7,
  fontSize: 32, fontFace: "Arial", bold: true,
  color: C.textDark,
});

const features = [
  { icon: "\u{1F465}", title: "成员管理", desc: "维护团队成员信息，新增、编辑、删除一目了然" },
  { icon: "\u{1F4C1}", title: "项目管理", desc: "按项目归集消费，清晰掌握每个项目的开支" },
  { icon: "\u{1F4C2}", title: "分类管理", desc: "灵活的消费分类体系，餐饮、交通、办公自由定义" },
  { icon: "\u{1F4DD}", title: "记账管理", desc: "快速录入消费记录，支持多维度筛选与 CSV 导出" },
  { icon: "\u{1F4CA}", title: "消费统计", desc: "ECharts 图表可视化，按成员/项目/分类多维分析" },
];

features.forEach((f, i) => {
  const y = 1.3 + i * 0.82;

  // Card background
  s2.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.8, y, w: 8.4, h: 0.72,
    fill: { color: C.cardBg },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
    rectRadius: 0.08,
  });

  // Left accent
  s2.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y, w: 0.06, h: 0.72,
    fill: { color: C.primary },
  });

  // Icon
  s2.addText(f.icon, {
    x: 1.1, y, w: 0.6, h: 0.72,
    fontSize: 24, align: "center", valign: "middle",
  });

  // Title
  s2.addText(f.title, {
    x: 1.7, y, w: 2, h: 0.72,
    fontSize: 16, fontFace: "Arial", bold: true,
    color: C.textDark, valign: "middle",
  });

  // Description
  s2.addText(f.desc, {
    x: 3.7, y, w: 5.3, h: 0.72,
    fontSize: 13, fontFace: "Arial",
    color: C.muted, valign: "middle",
  });
});

// ============ Slide 3: Architecture ============
const s3 = pres.addSlide();
s3.background = { color: C.white };

s3.addText("技术架构", {
  x: 0.8, y: 0.4, w: 8, h: 0.7,
  fontSize: 32, fontFace: "Arial", bold: true,
  color: C.textDark,
});

// Architecture layers
const layers = [
  { label: "UI 层", color: C.accent, items: ["Arco Design 组件库", "ECharts 数据图表", "React Router v7 路由"] },
  { label: "状态层", color: C.primary, items: ["Zustand 轻量状态管理", "每个实体独立 Store", "localStorage 自动持久化"] },
  { label: "工具层", color: "0E7490", items: ["金额格式化(分→元)", "CSV 导出", "ID 生成"] },
];

layers.forEach((layer, i) => {
  const y = 1.3 + i * 1.35;

  // Layer label
  s3.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.8, y, w: 2, h: 1.15,
    fill: { color: layer.color },
    rectRadius: 0.08,
  });
  s3.addText(layer.label, {
    x: 0.8, y, w: 2, h: 1.15,
    fontSize: 16, fontFace: "Arial", bold: true,
    color: C.white, align: "center", valign: "middle",
  });

  // Items
  layer.items.forEach((item, j) => {
    s3.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 3.2 + j * 2.3, y: y + 0.1, w: 2.1, h: 0.4,
      fill: { color: C.light },
      rectRadius: 0.06,
    });
    s3.addText(item, {
      x: 3.2 + j * 2.3, y: y + 0.1, w: 2.1, h: 0.4,
      fontSize: 11, fontFace: "Arial",
      color: C.textDark, align: "center", valign: "middle",
    });
  });

  // Arrow between layers
  if (i < layers.length - 1) {
    s3.addText("\u2B07", {
      x: 1.5, y: y + 1.15, w: 0.6, h: 0.2,
      fontSize: 14, color: C.muted, align: "center",
    });
  }
});

// Data flow note
s3.addText("纯前端架构  |  零后端依赖  |  数据存储在浏览器 localStorage", {
  x: 0.8, y: 5, w: 8.4, h: 0.4,
  fontSize: 12, fontFace: "Arial",
  color: C.muted, align: "center",
});

// ============ Slide 4: Data Model ============
const s4 = pres.addSlide();
s4.background = { color: C.light };

s4.addText("数据模型", {
  x: 0.8, y: 0.4, w: 8, h: 0.7,
  fontSize: 32, fontFace: "Arial", bold: true,
  color: C.textDark,
});

const models = [
  {
    name: "Member", color: C.accent,
    fields: ["id", "name", "phone", "createdAt"],
  },
  {
    name: "Project", color: C.primary,
    fields: ["id", "name", "description", "createdAt"],
  },
  {
    name: "Category", color: "0E7490",
    fields: ["id", "name", "createdAt"],
  },
  {
    name: "Expense", color: C.dark,
    fields: ["id", "amount(分)", "memberId", "projectId", "categoryId", "description", "date", "createdAt"],
  },
];

models.forEach((m, i) => {
  const x = 0.5 + i * 2.35;
  const y = 1.3;
  const h = 3.6;

  // Card
  s4.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w: 2.15, h,
    fill: { color: C.cardBg },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
    rectRadius: 0.08,
  });

  // Header bar
  s4.addShape(pres.shapes.RECTANGLE, {
    x, y, w: 2.15, h: 0.5,
    fill: { color: m.color },
  });
  s4.addText(m.name, {
    x, y, w: 2.15, h: 0.5,
    fontSize: 16, fontFace: "Arial", bold: true,
    color: C.white, align: "center", valign: "middle",
  });

  // Fields
  m.fields.forEach((field, j) => {
    s4.addText(field, {
      x: x + 0.15, y: y + 0.6 + j * 0.38, w: 1.85, h: 0.35,
      fontSize: 11, fontFace: "Consolas",
      color: C.textDark,
    });
  });
});

// Note
s4.addText("金额以「分」存储(整数)，展示时转换为元，格式为 \u00A5xx.xx", {
  x: 0.8, y: 5.1, w: 8.4, h: 0.35,
  fontSize: 12, fontFace: "Arial",
  color: C.muted, align: "center",
});

// ============ Slide 5: Summary ============
const s5 = pres.addSlide();
s5.background = { color: C.dark };

s5.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.06,
  fill: { color: C.accent },
});

s5.addText("项目亮点", {
  x: 0.8, y: 0.8, w: 8.4, h: 0.8,
  fontSize: 36, fontFace: "Arial", bold: true,
  color: C.white,
});

const highlights = [
  { title: "零后端", desc: "纯前端实现，开箱即用，无需服务器部署" },
  { title: "类型安全", desc: "TypeScript 严格模式，编译期捕获错误" },
  { title: "轻量状态", desc: "Zustand 替代 Redux，代码量减少 60%" },
  { title: "数据可视化", desc: "ECharts 柱状图 + 饼图，消费趋势一目了然" },
];

highlights.forEach((h, i) => {
  const x = 0.8 + (i % 2) * 4.4;
  const y = 2.0 + Math.floor(i / 2) * 1.4;

  s5.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w: 4, h: 1.1,
    fill: { color: "1E293B" },
    rectRadius: 0.08,
  });
  s5.addText(h.title, {
    x: x + 0.3, y: y + 0.15, w: 3.4, h: 0.4,
    fontSize: 18, fontFace: "Arial", bold: true,
    color: C.accent,
  });
  s5.addText(h.desc, {
    x: x + 0.3, y: y + 0.55, w: 3.4, h: 0.45,
    fontSize: 13, fontFace: "Arial",
    color: C.muted,
  });
});

s5.addShape(pres.shapes.RECTANGLE, {
  x: 0.8, y: 5, w: 2, h: 0.04,
  fill: { color: C.accent },
});

pres.writeFile({ fileName: "团队记账应用介绍.pptx" }).then(() => {
  console.log("PPT created: 团队记账应用介绍.pptx");
});
