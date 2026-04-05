import { useState, useMemo } from "react";
import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  DatePicker,
  Popconfirm,
  Message,
  Space,
} from "@arco-design/web-react";
import { IconPlus, IconDownload } from "@arco-design/web-react/icon";
import { useExpenseStore } from "../../stores/expenseStore";
import { useMemberStore } from "../../stores/memberStore";
import { useProjectStore } from "../../stores/projectStore";
import { useCategoryStore } from "../../stores/categoryStore";
import { formatAmount } from "../../utils/format";
import { exportToCSV } from "../../utils/export";
import type { Expense } from "../../types";
import dayjs from "dayjs";

interface FilterValues {
  memberId?: string;
  projectId?: string;
  categoryId?: string;
  dateRange?: string[];
}

export default function Expenses() {
  const { expenses, add, update, remove } = useExpenseStore();
  const { members } = useMemberStore();
  const { projects } = useProjectStore();
  const { categories } = useCategoryStore();

  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);
  const [form] = Form.useForm();
  const [filters, setFilters] = useState<FilterValues>({});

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

  const filteredExpenses = useMemo(() => {
    let result = [...expenses];
    if (filters.memberId) result = result.filter((e) => e.memberId === filters.memberId);
    if (filters.projectId) result = result.filter((e) => e.projectId === filters.projectId);
    if (filters.categoryId) result = result.filter((e) => e.categoryId === filters.categoryId);
    if (filters.dateRange && filters.dateRange.length === 2) {
      const [start, end] = filters.dateRange;
      result = result.filter((e) => e.date >= start && e.date <= end);
    }
    return result.sort((a, b) => b.date.localeCompare(a.date));
  }, [expenses, filters]);

  const handleOpen = (record?: Expense) => {
    setEditing(record || null);
    if (record) {
      form.setFieldsValue({
        amount: record.amount / 100,
        memberId: record.memberId,
        projectId: record.projectId,
        categoryId: record.categoryId,
        description: record.description,
        date: record.date,
      });
    } else {
      form.resetFields();
    }
    setVisible(true);
  };

  const handleOk = async () => {
    const values = await form.validate();
    const data = {
      amount: Math.round(values.amount * 100),
      memberId: values.memberId,
      projectId: values.projectId,
      categoryId: values.categoryId,
      description: values.description || "",
      date: values.date,
    };
    if (editing) {
      update(editing.id, data);
      Message.success("更新成功");
    } else {
      add(data);
      Message.success("添加成功");
    }
    setVisible(false);
  };

  const handleExport = () => {
    const headers = ["日期", "金额(元)", "成员", "项目", "分类", "描述"];
    const rows = filteredExpenses.map((e) => [
      e.date,
      (e.amount / 100).toFixed(2),
      memberMap[e.memberId] || "-",
      projectMap[e.projectId] || "-",
      categoryMap[e.categoryId] || "-",
      e.description,
    ]);
    exportToCSV(headers, rows, `消费记录_${dayjs().format("YYYYMMDD")}`);
    Message.success("导出成功");
  };

  const columns = [
    {
      title: "日期",
      dataIndex: "date",
      sorter: (a: Expense, b: Expense) => a.date.localeCompare(b.date),
    },
    {
      title: "金额",
      dataIndex: "amount",
      render: (v: number) => formatAmount(v),
      sorter: (a: Expense, b: Expense) => a.amount - b.amount,
    },
    {
      title: "成员",
      dataIndex: "memberId",
      render: (v: string) => memberMap[v] || "-",
    },
    {
      title: "项目",
      dataIndex: "projectId",
      render: (v: string) => projectMap[v] || "-",
    },
    {
      title: "分类",
      dataIndex: "categoryId",
      render: (v: string) => categoryMap[v] || "-",
    },
    { title: "描述", dataIndex: "description" },
    {
      title: "操作",
      render: (_: unknown, record: Expense) => (
        <>
          <Button type="text" size="small" onClick={() => handleOpen(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定删除该记录？"
            onOk={() => {
              remove(record.id);
              Message.success("删除成功");
            }}
          >
            <Button type="text" status="danger" size="small">
              删除
            </Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <Card
      title="记账管理"
      extra={
        <Space>
          <Button icon={<IconDownload />} onClick={handleExport}>
            导出CSV
          </Button>
          <Button
            type="primary"
            icon={<IconPlus />}
            onClick={() => handleOpen()}
          >
            新增记录
          </Button>
        </Space>
      }
    >
      <Space style={{ marginBottom: 16 }} wrap>
        <Select
          placeholder="筛选成员"
          style={{ width: 140 }}
          allowClear
          onChange={(v) => setFilters((f) => ({ ...f, memberId: v || undefined }))}
        >
          {members.map((m) => (
            <Select.Option key={m.id} value={m.id}>
              {m.name}
            </Select.Option>
          ))}
        </Select>
        <Select
          placeholder="筛选项目"
          style={{ width: 140 }}
          allowClear
          onChange={(v) => setFilters((f) => ({ ...f, projectId: v || undefined }))}
        >
          {projects.map((p) => (
            <Select.Option key={p.id} value={p.id}>
              {p.name}
            </Select.Option>
          ))}
        </Select>
        <Select
          placeholder="筛选分类"
          style={{ width: 140 }}
          allowClear
          onChange={(v) => setFilters((f) => ({ ...f, categoryId: v || undefined }))}
        >
          {categories.map((c) => (
            <Select.Option key={c.id} value={c.id}>
              {c.name}
            </Select.Option>
          ))}
        </Select>
        <DatePicker.RangePicker
          style={{ width: 240 }}
          onChange={(v) =>
            setFilters((f) => ({ ...f, dateRange: v || undefined }))
          }
        />
      </Space>
      <Table
        columns={columns}
        data={filteredExpenses}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />
      <Modal
        title={editing ? "编辑记录" : "新增记录"}
        visible={visible}
        onOk={handleOk}
        onCancel={() => setVisible(false)}
        unmountOnExit
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="金额(元)"
            field="amount"
            rules={[{ required: true, message: "请输入金额" }]}
          >
            <InputNumber
              placeholder="请输入金额"
              min={0.01}
              precision={2}
              style={{ width: "100%" }}
            />
          </Form.Item>
          <Form.Item
            label="成员"
            field="memberId"
            rules={[{ required: true, message: "请选择成员" }]}
          >
            <Select placeholder="请选择成员">
              {members.map((m) => (
                <Select.Option key={m.id} value={m.id}>
                  {m.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            label="项目"
            field="projectId"
            rules={[{ required: true, message: "请选择项目" }]}
          >
            <Select placeholder="请选择项目">
              {projects.map((p) => (
                <Select.Option key={p.id} value={p.id}>
                  {p.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            label="分类"
            field="categoryId"
            rules={[{ required: true, message: "请选择分类" }]}
          >
            <Select placeholder="请选择分类">
              {categories.map((c) => (
                <Select.Option key={c.id} value={c.id}>
                  {c.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item label="描述" field="description">
            <Input placeholder="消费描述(选填)" />
          </Form.Item>
          <Form.Item
            label="日期"
            field="date"
            rules={[{ required: true, message: "请选择日期" }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
