import { Routes, Route } from "react-router-dom";
import { ConnectionProvider } from "../../contexts/ConnectionContext";
import ProtectedRoute from "./ProtectedRoute";
import Layout from "../Layout";
import Connections from "../../features/connections/components/Connections";
import { QueryNotebook } from "../../features/sql-notebook/components/QueryNotebook";
import LoginPage from "../../features/auth/components/LoginPage";
import RegisterPage from "../../features/auth/components/RegisterPage";
import { ConnectionFormWrapper } from "../../features/connections/components/ConnectionFormWrapper";
import { Databases } from "../../features/databases/components/Databases";

export const routes = {
  login: "/login",
  connections: "/connections",
  addConnection: "/connections/add",
  updateConnection: "/connections/edit",
  sql_convertor: "/use-sql-convertor",
  databases: "/databases",
};

export const ProtectedComponent = ({ children }) => {
  return (
    <ProtectedRoute>
      <ConnectionProvider>
        <Layout>{children}</Layout>
      </ConnectionProvider>
    </ProtectedRoute>
  );
};

export const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedComponent>
            <QueryNotebook />
          </ProtectedComponent>
        }
      />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path={routes.sql_convertor}
        element={
          <ProtectedComponent>
            <QueryNotebook />
          </ProtectedComponent>
        }
      />
      <Route
        path={routes.connections}
        element={
          <ProtectedComponent>
            <Connections />
          </ProtectedComponent>
        }
      />
      <Route
        path={routes.databases}
        element={
          <ProtectedComponent>
            <Databases />
          </ProtectedComponent>
        }
      />
      <Route
        path={`${routes.addConnection}`}
        element={
          <ProtectedComponent>
            <ConnectionFormWrapper />
          </ProtectedComponent>
        }
      />
      <Route
        path={`${routes.updateConnection}/:id`}
        element={
          <ProtectedComponent>
            <ConnectionFormWrapper />
          </ProtectedComponent>
        }
      />
      <Route
        path="*"
        element={
          <ProtectedComponent>
            <QueryNotebook />
          </ProtectedComponent>
        }
      />
    </Routes>
  );
};
