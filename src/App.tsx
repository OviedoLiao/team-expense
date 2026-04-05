import { Layout, Menu } from "@arco-design/web-react";
import {
  IconUserGroup,
  IconFolder,
  IconApps,
  IconFile,
  IconDashboard,
} from "@arco-design/web-react/icon";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

const Sider = Layout.Sider;
const Content = Layout.Content;

const menuItems = [
  { key: "/members", icon: <IconUserGroup />, label: "成员管理" },
  { key: "/projects", icon: <IconFolder />, label: "项目管理" },
  { key: "/categories", icon: <IconApps />, label: "分类管理" },
  { key: "/expenses", icon: <IconFile />, label: "记账管理" },
  { key: "/statistics", icon: <IconDashboard />, label: "消费统计" },
];

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Layout style={{ height: "100vh" }}>
      <Sider
        theme="dark"
        breakpoint="lg"
        style={{ width: 200, background: "#232324" }}
      >
        <div
          style={{
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          团队记账
        </div>
        <Menu
          theme="dark"
          selectedKeys={[location.pathname]}
          onClickMenuItem={(key) => navigate(key)}
          style={{ width: "100%" }}
        >
          {menuItems.map((item) => (
            <Menu.Item key={item.key}>
              {item.icon}
              {item.label}
            </Menu.Item>
          ))}
        </Menu>
      </Sider>
      <Layout>
        <Content
          style={{
            padding: 24,
            overflow: "auto",
            background: "#f2f3f5",
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
