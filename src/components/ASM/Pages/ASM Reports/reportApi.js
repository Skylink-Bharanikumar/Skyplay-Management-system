import api from "../../../../api/axios";

// Get all SD collections
export const getSDCollections = async () => {
  try {
    const response = await api.get("/sdcollection/");
    return response.data;
  } catch (error) {
    console.error("Error fetching SD collections:", error);
    throw error;
  }
};

// Create new SD collection
export const createSDCollection = async (sdData) => {
  try {
    const response = await api.post("/sdcollection/", sdData);
    return response.data;
  } catch (error) {
    console.error("Error creating SD collection:", error);
    throw error;
  }
};

// Update SD collection
export const updateSDCollection = async (id, sdData) => {
  try {
    const response = await api.put(`/sdcollection/${id}/`, sdData);
    return response.data;
  } catch (error) {
    console.error("Error updating SD collection:", error);
    throw error;
  }
};

// Delete SD collection
export const deleteSDCollection = async (id) => {
  try {
    const response = await api.delete(`/sdcollection/${id}/`);
    return response.data;
  } catch (error) {
    console.error("Error deleting SD collection:", error);
    throw error;
  }
};