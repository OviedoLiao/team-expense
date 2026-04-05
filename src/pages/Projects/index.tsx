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
import { useProjectStore } from "../../stores/projectStore";
import type { Project } from "../../types";

export default function Projects() {
  const { projects, add, update, remove } = useProjectStore();
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form] = Form.useForm();

  const handleOpen = (record?: Project) => {
    setEditing(record || null);
    form.setFieldsValue(
      record
        ? { name: record.name, description: record.description }
        : { name: "", description: "" },
    );
    setVisible(true);
  };

  const handleOk = async () => {
    const values = await form.validate();
    if (editing) {
      update(editing.id, values.name, values.description || "");
      Message.success("更新成功");
    } else {
      add(values.name, values.description || "");
      Message.success("添加成功");
    }
    setVisible(false);
  };

  const columns = [
    { title: "项目名称", dataIndex: "name" },
    { title: "描述", dataIndex: "description" },
    {
      title: "创建时间",
      dataIndex: "createdAt",
      render: (v: string) => new Date(v).toLocaleString(),
    },
    {
      title: "操作",
      render: (_: unknown, record: Project) => (
        <>
          <Button type="text" size="small" onClick={() => handleOpen(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定删除该项目？"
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
      title="项目管理"
      extra={
        <Button type="primary" icon={<IconPlus />} onClick={() => handleOpen()}>
          新增项目
        </Button>
      }
    >
      <Table
        columns={columns}
        data={projects}
        rowKey="id"
        pagination={false}
      />
      <Modal
        title={editing ? "编辑项目" : "新增项目"}
        visible={visible}
        onOk={handleOk}
        onCancel={() => setVisible(false)}
        unmountOnExit
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="项目名称"
            field="name"
            rules={[{ required: true, message: "请输入项目名称" }]}
          >
            <Input placeholder="请输入项目名称" />
          </Form.Item>
          <Form.Item label="描述" field="description">
            <Input.TextArea placeholder="项目描述(选填)" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
