// activityApi.js
import api from "../../../../api/axios";

export const activityApi = {
  // Get all tasks (we'll filter client-side)
  getTasks: async () => {
    const response = await api.get("/tasks/");
    return response.data;
  },

  // markTaskAsRead: async (taskId) => {
  //   const response = await api.patch(`/tasks/${taskId}/`, { status: "read" });
  //   return response.data;
  // },

  updateTaskStatus: async (taskId, status) => {
    const response = await api.patch(`/tasks/${taskId}/`, { 
      status: status
    });
    return response.data;
  }
}