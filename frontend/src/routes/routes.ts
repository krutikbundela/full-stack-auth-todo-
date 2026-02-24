import { createBrowserRouter } from "react-router";
import { Route } from "../shared/types/enum";
import Layout from "../shared/layout/Layout";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";

export const routes = [
  {
    path: Route.HOME,
    Component: Layout,
    children: [
      { path: Route.LOGIN, Component: LoginPage },
      { path: Route.SIGNUP, Component: RegisterPage },
    ],
  },
];

export const router = createBrowserRouter(routes);
