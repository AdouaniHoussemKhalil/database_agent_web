import apiClient from "../../../api/apiClient";

export const sendQuestionService = async (data) => {
  try {
    const response = await apiClient.post("/ask", data);
    return response;
  } catch (error) {
    console.error(error);
  }
};
 