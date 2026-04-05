import { useState } from "react";
import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  Popconfirm,
  Message,
} from "@arco-design/web-react";
import { IconPlus } from "@arco-design/web-react/icon";
import { useCategoryStore } from "../../stores/categoryStore";
import type { Category } from "../../types";

export default function Categories() {
  const { categories, add, update, remove } = useCategoryStore();
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form] = Form.useForm();

  const handleOpen = (record?: Category) => {
    setEditing(record || null);
    form.setFieldsValue(record ? { name: record.name } : { name: "" });
    setVisible(true);
  };

  const handleOk = async () => {
    const values = await form.validate();
    if (editing) {
      update(editing.id, values.name);
      Message.success("更新成功");
    } else {
      add(values.name);
      Message.success("添加成功");
    }
    setVisible(false);
  };

  const columns = [
    { title: "分类名称", dataIndex: "name" },
    {
      title: "创建时间",
      dataIndex: "createdAt",
      render: (v: string) => new Date(v).toLocaleString(),
    },
    {
      title: "操作",
      render: (_: unknown, record: Category) => (
        <>
          <Button type="text" size="small" onClick={() => handleOpen(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定删除该分类？"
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
      title="分类管理"
      extra={
        <Button type="primary" icon={<IconPlus />} onClick={() => handleOpen()}>
          新增分类
        </Button>
      }
    >
      <Table
        columns={columns}
        data={categories}
        rowKey="id"
        pagination={false}
      />
      <Modal
        title={editing ? "编辑分类" : "新增分类"}
        visible={visible}
        onOk={handleOk}
        onCancel={() => setVisible(false)}
        unmountOnExit
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="分类名称"
            field="name"
            rules={[{ required: true, message: "请输入分类名称" }]}
          >
            <Input placeholder="例如：餐饮、交通、办公用品" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
