import apiClient from "../../../api/apiClient";

export const loginService = async (username, password) => {
  const formData = new URLSearchParams();
  formData.append("username", username);
  formData.append("password", password);

  const response = await apiClient.post("/login", formData, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });

  return response;
};
