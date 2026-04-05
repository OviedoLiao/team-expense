import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App";
import Members from "./pages/Members";
import Projects from "./pages/Projects";
import Categories from "./pages/Categories";
import Expenses from "./pages/Expenses";
import Statistics from "./pages/Statistics";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Navigate to="/expenses" replace /> },
      { path: "members", element: <Members /> },
      { path: "projects", element: <Projects /> },
      { path: "categories", element: <Categories /> },
      { path: "expenses", element: <Expenses /> },
      { path: "statistics", element: <Statistics /> },
    ],
  },
]);

export default router;
