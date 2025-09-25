import apiClient from "../../../api/apiClient";

export const getConnections = async () => {
  const response = await apiClient.get("/get-connections");
  return response;
};

export const createConnection = async (connection) => {
  const response = await apiClient.post("/create-connections", connection);
  return response;
};

export const deleteConnection = async (id) => {
  const response = await apiClient.delete(`/delete-connection/${id}`);
  return response;
};

export const updateConnection = async (id, data) => {
  const response = await apiClient.put(`/update-connection/${id}`, data);
  return response;
};

export const updateConnectionAccess = async (id, data) => {
  const response = await apiClient.put(`/update-connection/${id}`, data);
  return response;
};
