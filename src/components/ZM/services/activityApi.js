import api from "../../../api/axios";

export const activityApi = {
  // Get Activity History (List Tasks)
  getActivityHistory: async () => {
    try {
      console.log("📤 Fetching Activity History:", {
        url: "/tasks/",
        timestamp: new Date().toISOString()
      });

      const response = await api.get("/tasks/");
      
      console.log("✅ Activity History Response:", {
        status: response.status,
        data: response.data,
        timestamp: new Date().toISOString()
      });
      
      return response.data;
    } catch (error) {
      console.error("❌ Error Fetching Activity History:", {
        error: error.response?.data || error.message,
        status: error.response?.status,
        timestamp: new Date().toISOString()
      });
      throw error.response?.data || error.message;
    }
  },

  // Get ASM List (for dropdown)
  getAsmList: async () => {
    try {
      console.log("📤 Fetching ASM List:", {
        url: "/tasks/",
        timestamp: new Date().toISOString()
      });

      const response = await api.get("/tasks/");
      
      console.log("✅ ASM List Response:", {
        status: response.status,
        data: response.data,
        timestamp: new Date().toISOString()
      });
      
      return response.data;
    } catch (error) {
      console.error("❌ Error Fetching ASM List:", {
        error: error.response?.data || error.message,
        status: error.response?.status,
        timestamp: new Date().toISOString()
      });
      throw error.response?.data || error.message;
    }
  },

  // Create a new task
  createTask: async (taskData) => {
    try {
      console.log("📤 Creating Task:", {
        url: "/tasks/",
        data: taskData,
        timestamp: new Date().toISOString()
      });

      const response = await api.post("/tasks/", taskData);
      
      console.log("✅ Task Created Successfully:", {
        status: response.status,
        data: response.data,
        timestamp: new Date().toISOString()
      });
      
      return response.data;
    } catch (error) {
      console.error("❌ Error Creating Task:", {
        error: error.response?.data || error.message,
        status: error.response?.status,
        timestamp: new Date().toISOString()
      });
      throw error.response?.data || error.message;
    }
  },

  // Update task (PUT) - Full update
  updateTask: async (taskId, taskData) => {
    try {
      console.log("📤 Updating Task:", {
        url: `/tasks/${taskId}/`,
        data: taskData,
        timestamp: new Date().toISOString()
      });

      const response = await api.put(`/tasks/${taskId}/`, taskData);
      
      console.log("✅ Task Updated Successfully:", {
        status: response.status,
        data: response.data,
        timestamp: new Date().toISOString()
      });
      
      return response.data;
    } catch (error) {
      console.error("❌ Error Updating Task:", {
        error: error.response?.data || error.message,
        status: error.response?.status,
        timestamp: new Date().toISOString()
      });
      throw error.response?.data || error.message;
    }
  },

  // Partially update task (PATCH) - Only status update
  updateTaskStatus: async (taskId, status) => {
    try {
      console.log("📤 Updating Task Status:", {
        url: `/tasks/${taskId}/`,
        data: { status },
        timestamp: new Date().toISOString()
      });

      const response = await api.patch(`/tasks/${taskId}/`, { status });
      
      console.log("✅ Task Status Updated:", {
        status: response.status,
        data: response.data,
        timestamp: new Date().toISOString()
      });
      
      return response.data;
    } catch (error) {
      console.error("❌ Error Updating Task Status:", {
        error: error.response?.data || error.message,
        status: error.response?.status,
        timestamp: new Date().toISOString()
      });
      throw error.response?.data || error.message;
    }
  },

  // Delete task - Actual deletion
  deleteTask: async (taskId) => {
    try {
      console.log("📤 Deleting Task:", {
        url: `/tasks/${taskId}/`,
        timestamp: new Date().toISOString()
      });

      const response = await api.delete(`/tasks/${taskId}/`);
      
      console.log("✅ Task Deleted Successfully:", {
        status: response.status,
        timestamp: new Date().toISOString()
      });
      
      return response.data;
    } catch (error) {
      console.error("❌ Error Deleting Task:", {
        error: error.response?.data || error.message,
        status: error.response?.status,
        timestamp: new Date().toISOString()
      });
      throw error.response?.data || error.message;
    }
  }
};

export default activityApi;