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
import { useMemberStore } from "../../stores/memberStore";
import type { Member } from "../../types";

export default function Members() {
  const { members, add, update, remove } = useMemberStore();
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);
  const [form] = Form.useForm();

  const handleOpen = (record?: Member) => {
    setEditing(record || null);
    form.setFieldsValue(record ? { name: record.name, phone: record.phone } : { name: "", phone: "" });
    setVisible(true);
  };

  const handleOk = async () => {
    const values = await form.validate();
    if (editing) {
      update(editing.id, values.name, values.phone || "");
      Message.success("更新成功");
    } else {
      add(values.name, values.phone || "");
      Message.success("添加成功");
    }
    setVisible(false);
  };

  const columns = [
    { title: "姓名", dataIndex: "name" },
    { title: "联系方式", dataIndex: "phone" },
    {
      title: "创建时间",
      dataIndex: "createdAt",
      render: (v: string) => new Date(v).toLocaleString(),
    },
    {
      title: "操作",
      render: (_: unknown, record: Member) => (
        <>
          <Button type="text" size="small" onClick={() => handleOpen(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定删除该成员？"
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
      title="成员管理"
      extra={
        <Button type="primary" icon={<IconPlus />} onClick={() => handleOpen()}>
          新增成员
        </Button>
      }
    >
      <Table
        columns={columns}
        data={members}
        rowKey="id"
        pagination={false}
      />
      <Modal
        title={editing ? "编辑成员" : "新增成员"}
        visible={visible}
        onOk={handleOk}
        onCancel={() => setVisible(false)}
        unmountOnExit
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="姓名"
            field="name"
            rules={[{ required: true, message: "请输入姓名" }]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item label="联系方式" field="phone">
            <Input placeholder="手机号/邮箱(选填)" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
