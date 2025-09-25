import apiClient from "../../../api/apiClient";

export const deleteDatabase = async (id) => {
  const response = await apiClient.delete(`/delete-database/${id}`);
  return response;
};

export const createDatabase = async (db) => {
  const response = await apiClient.post("/create-database", db);
  return response;
};

export const getSuggestions = async(dbId) => {
  const response = await apiClient.get(`/autocomplete/${dbId}`);
  return response;
}