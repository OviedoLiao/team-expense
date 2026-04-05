import { useMemo } from "react";
import { Card, Grid, Statistic, Table } from "@arco-design/web-react";
import ReactECharts from "echarts-for-react";
import { useExpenseStore } from "../../stores/expenseStore";
import { useMemberStore } from "../../stores/memberStore";
import { useProjectStore } from "../../stores/projectStore";
import { useCategoryStore } from "../../stores/categoryStore";
import { formatAmount } from "../../utils/format";

const { Row, Col } = Grid;

export default function Statistics() {
  const { expenses } = useExpenseStore();
  const { members } = useMemberStore();
  const { projects } = useProjectStore();
  const { categories } = useCategoryStore();

  const memberMap = useMemo(
    () => Object.fromEntries(members.map((m) => [m.id, m.name])),
    [members],
  );
  const projectMap = useMemo(
    () => Object.fromEntries(projects.map((p) => [p.id, p.name])),
    [projects],
  );
  const categoryMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.name])),
    [categories],
  );

  const totalAmount = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses],
  );

  const memberStats = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of expenses) {
      map[e.memberId] = (map[e.memberId] || 0) + e.amount;
    }
    return Object.entries(map)
      .map(([id, amount]) => ({ name: memberMap[id] || id, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenses, memberMap]);

  const projectStats = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of expenses) {
      map[e.projectId] = (map[e.projectId] || 0) + e.amount;
    }
    return Object.entries(map)
      .map(([id, amount]) => ({ name: projectMap[id] || id, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenses, projectMap]);

  const categoryStats = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of expenses) {
      map[e.categoryId] = (map[e.categoryId] || 0) + e.amount;
    }
    return Object.entries(map)
      .map(([id, amount]) => ({ name: categoryMap[id] || id, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenses, categoryMap]);

  const memberBarOption = {
    tooltip: { trigger: "axis" as const },
    xAxis: {
      type: "category" as const,
      data: memberStats.map((s) => s.name),
      axisLabel: { rotate: memberStats.length > 5 ? 30 : 0 },
    },
    yAxis: {
      type: "value" as const,
      axisLabel: { formatter: (v: number) => `¥${(v / 100).toFixed(0)}` },
    },
    series: [
      {
        type: "bar" as const,
        data: memberStats.map((s) => s.amount),
        itemStyle: { color: "#165dff" },
      },
    ],
    grid: { bottom: 60 },
  };

  const projectPieOption = {
    tooltip: {
      formatter: (p: { name: string; value: number }) =>
        `${p.name}: ${formatAmount(p.value)}`,
    },
    series: [
      {
        type: "pie" as const,
        radius: ["40%", "70%"],
        data: projectStats.map((s) => ({ name: s.name, value: s.amount })),
        label: { formatter: "{b}: {d}%" },
      },
    ],
  };

  const categoryPieOption = {
    tooltip: {
      formatter: (p: { name: string; value: number }) =>
        `${p.name}: ${formatAmount(p.value)}`,
    },
    series: [
      {
        type: "pie" as const,
        radius: ["40%", "70%"],
        data: categoryStats.map((s) => ({ name: s.name, value: s.amount })),
        label: { formatter: "{b}: {d}%" },
      },
    ],
  };

  const summaryColumns = [
    { title: "名称", dataIndex: "name" },
    {
      title: "金额",
      dataIndex: "amount",
      render: (v: number) => formatAmount(v),
    },
  ];

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <Statistic
          title="总消费金额"
          value={formatAmount(totalAmount)}
          styleValue={{ color: "#165dff", fontSize: 28 }}
        />
        <div style={{ color: "#86909c", marginTop: 4 }}>
          共 {expenses.length} 条消费记录
        </div>
      </Card>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="按成员消费排行" style={{ marginBottom: 16 }}>
            {memberStats.length > 0 ? (
              <ReactECharts option={memberBarOption} style={{ height: 300 }} />
            ) : (
              <div style={{ textAlign: "center", padding: 40, color: "#86909c" }}>
                暂无数据
              </div>
            )}
          </Card>
        </Col>
        <Col span={12}>
          <Card title="按成员消费明细" style={{ marginBottom: 16 }}>
            <Table
              columns={summaryColumns}
              data={memberStats}
              rowKey="name"
              pagination={false}
              border={false}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="按项目消费占比" style={{ marginBottom: 16 }}>
            {projectStats.length > 0 ? (
              <ReactECharts option={projectPieOption} style={{ height: 300 }} />
            ) : (
              <div style={{ textAlign: "center", padding: 40, color: "#86909c" }}>
                暂无数据
              </div>
            )}
          </Card>
        </Col>
        <Col span={12}>
          <Card title="按项目消费明细" style={{ marginBottom: 16 }}>
            <Table
              columns={summaryColumns}
              data={projectStats}
              rowKey="name"
              pagination={false}
              border={false}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="按分类消费占比" style={{ marginBottom: 16 }}>
            {categoryStats.length > 0 ? (
              <ReactECharts option={categoryPieOption} style={{ height: 300 }} />
            ) : (
              <div style={{ textAlign: "center", padding: 40, color: "#86909c" }}>
                暂无数据
              </div>
            )}
          </Card>
        </Col>
        <Col span={12}>
          <Card title="按分类消费明细" style={{ marginBottom: 16 }}>
            <Table
              columns={summaryColumns}
              data={categoryStats}
              rowKey="name"
              pagination={false}
              border={false}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
