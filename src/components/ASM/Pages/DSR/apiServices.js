import api from "../../../../api/axios";

// API metrics mapping
export const apiMetricsMap = {
  applications: "application",
  pop: "pop",
  esign: "esign",
  new_taluk: "new_taluk",
  new_live_partners: "new_live_partners",
  activations: "activations",
  calls: "calls",
  sd_collection: "sd_collection",
};

/**
 * Handle API errors with proper authentication checks
 */
const handleApiError = (error, operation) => {
  console.error(`API Error ${operation}:`, error);
  
  if (error.response?.status === 401) {
    console.warn('Authentication required. Please login again.');
    throw new Error('Authentication required. Please login again.');
  }
  
  throw new Error(error.response?.data?.message || `Failed to ${operation}`);
};

/**
 * Fetch ASM targets for a specific date
 */
export const fetchAsmTargets = async (date = null) => {
  try {
    const url = date ? `/asm/targets/?date=${date}` : "/asm/targets/";
    console.log("Fetching ASM targets from:", url);
    
    const response = await api.get(url);
    console.log("ASM targets API response:", response.data);

    if (response.data?.status === "success" && response.data.data?.length > 0) {
      const targetData = response.data.data[0];
      const hasTargets = Object.keys(targetData).some(
        (key) => key.endsWith("_target") && targetData[key] > 0
      );

      return { ...targetData, hasTargets };
    }
    
    console.log("No target data found, returning default");
    return getDefaultAsmData();
  } catch (error) {
    return handleApiError(error, "fetch ASM targets");
  }
};

/**
 * Check if targets are already set for a date
 */
export const checkExistingTargets = async (date) => {
  try {
    console.log("Checking existing targets for date:", date);
    const data = await fetchAsmTargets(date);
    
    if (data?.hasTargets) {
      console.log("Existing targets found:", data);
      return {
        exists: true,
        data: data,
        isCompleted: data.achieve_flag === 1,
        isTargetOnly: data.target_flag === 1 && data.achieve_flag === 0
      };
    }
    
    console.log("No existing targets found");
    return { exists: false, data: null, isCompleted: false, isTargetOnly: false };
  } catch (error) {
    console.error("Error checking existing targets:", error);
    return { exists: false, data: null, isCompleted: false, isTargetOnly: false };
  }
};

/**
 * Set ASM targets
 */
export const setAsmTargets = async (targetData) => {
  try {
    const payload = {
      date: targetData.date,
      application_target: parseFloat(targetData.application_target) || 0,
      pop_target: parseFloat(targetData.pop_target) || 0,
      esign_target: parseFloat(targetData.esign_target) || 0,
      new_taluk_target: parseFloat(targetData.new_taluk_target) || 0,
      new_live_partners_target: parseFloat(targetData.new_live_partners_target) || 0,
      activations_target: parseFloat(targetData.activations_target) || 0,
      calls_target: parseFloat(targetData.calls_target) || 0,
      sd_collection_target: parseFloat(targetData.sd_collection_target) || 0,
      target_flag: 1,
      achieve_flag: 0,
      remarks: targetData.remarks || "",
    };

    console.log("Submitting targets with payload:", payload);

    const response = await api.post("/asm/set-target/", payload);
    
    console.log("Set targets API response:", response.data);

    if (response.data?.status === "success") {
      return { ...response.data, createdData: response.data.data || payload };
    } else {
      throw new Error(response.data?.message || "Failed to set targets");
    }
  } catch (error) {
    return handleApiError(error, "set ASM targets");
  }
};

/**
 * Submit ASM achievements - FIXED: Include all target fields
 */
export const submitAsmAchievements = async (achievementData, existingTargets = null) => {
  try {
    let payload;
    
    if (existingTargets) {
      // Use existing targets if provided
      payload = {
        date: achievementData.date,
        application_target: existingTargets.application_target || 0,
        pop_target: existingTargets.pop_target || 0,
        esign_target: existingTargets.esign_target || 0,
        new_taluk_target: existingTargets.new_taluk_target || 0,
        new_live_partners_target: existingTargets.new_live_partners_target || 0,
        activations_target: existingTargets.activations_target || 0,
        calls_target: existingTargets.calls_target || 0,
        sd_collection_target: existingTargets.sd_collection_target || 0,
        application_achieve: parseFloat(achievementData.application_achieve) || 0,
        pop_achieve: parseFloat(achievementData.pop_achieve) || 0,
        esign_achieve: parseFloat(achievementData.esign_achieve) || 0,
        new_taluk_achieve: parseFloat(achievementData.new_taluk_achieve) || 0,
        new_live_partners_achieve: parseFloat(achievementData.new_live_partners_achieve) || 0,
        activations_achieve: parseFloat(achievementData.activations_achieve) || 0,
        calls_achieve: parseFloat(achievementData.calls_achieve) || 0,
        sd_collection_achieve: parseFloat(achievementData.sd_collection_achieve) || 0,
        achieve_flag: 1,
        target_flag: 1, // Keep target flag as 1
      };
    } else {
      // Fetch existing targets first
      const existingData = await fetchAsmTargets(achievementData.date);
      
      if (!existingData || !existingData.hasTargets) {
        throw new Error("No existing targets found for this date");
      }

      payload = {
        date: achievementData.date,
        application_target: existingData.application_target || 0,
        pop_target: existingData.pop_target || 0,
        esign_target: existingData.esign_target || 0,
        new_taluk_target: existingData.new_taluk_target || 0,
        new_live_partners_target: existingData.new_live_partners_target || 0,
        activations_target: existingData.activations_target || 0,
        calls_target: existingData.calls_target || 0,
        sd_collection_target: existingData.sd_collection_target || 0,
        application_achieve: parseFloat(achievementData.application_achieve) || 0,
        pop_achieve: parseFloat(achievementData.pop_achieve) || 0,
        esign_achieve: parseFloat(achievementData.esign_achieve) || 0,
        new_taluk_achieve: parseFloat(achievementData.new_taluk_achieve) || 0,
        new_live_partners_achieve: parseFloat(achievementData.new_live_partners_achieve) || 0,
        activations_achieve: parseFloat(achievementData.activations_achieve) || 0,
        calls_achieve: parseFloat(achievementData.calls_achieve) || 0,
        sd_collection_achieve: parseFloat(achievementData.sd_collection_achieve) || 0,
        achieve_flag: 1,
        target_flag: 1, // Keep target flag as 1
      };
    }

    console.log("Submitting achievements with payload:", payload);

    const response = await api.post("/asm/set-target/", payload);
    
    console.log("Submit achievements API response:", response.data);

    if (response.data?.status === "success") {
      return response.data;
    } else {
      throw new Error(response.data?.message || "Failed to submit achievements");
    }
  } catch (error) {
    return handleApiError(error, "submit ASM achievements");
  }
};

/**
 * Update only achievements for existing targets - FIXED
 */
export const updateAchievementsOnly = async (achievementData) => {
  try {
    // First, get existing targets for the date
    const existingData = await fetchAsmTargets(achievementData.date);
    
    if (!existingData || !existingData.hasTargets) {
      throw new Error("No existing targets found for this date");
    }

    // Prepare complete payload with existing targets and new achievements
    const payload = {
      date: achievementData.date,
      application_target: existingData.application_target || 0,
      pop_target: existingData.pop_target || 0,
      esign_target: existingData.esign_target || 0,
      new_taluk_target: existingData.new_taluk_target || 0,
      new_live_partners_target: existingData.new_live_partners_target || 0,
      activations_target: existingData.activations_target || 0,
      calls_target: existingData.calls_target || 0,
      sd_collection_target: existingData.sd_collection_target || 0,
      application_achieve: parseFloat(achievementData.application_achieve) || 0,
      pop_achieve: parseFloat(achievementData.pop_achieve) || 0,
      esign_achieve: parseFloat(achievementData.esign_achieve) || 0,
      new_taluk_achieve: parseFloat(achievementData.new_taluk_achieve) || 0,
      new_live_partners_achieve: parseFloat(achievementData.new_live_partners_achieve) || 0,
      activations_achieve: parseFloat(achievementData.activations_achieve) || 0,
      calls_achieve: parseFloat(achievementData.calls_achieve) || 0,
      sd_collection_achieve: parseFloat(achievementData.sd_collection_achieve) || 0,
      achieve_flag: 1,
      target_flag: 1, // Keep target flag as 1
    };

    console.log("Updating achievements with payload:", payload);

    const response = await api.post("/asm/set-target/", payload);

    console.log("Update achievements API response:", response.data);

    if (response.data && response.data.status === "success") {
      return response.data;
    } else {
      throw new Error(response.data?.message || "Failed to update achievements");
    }
  } catch (error) {
    console.error("API Error updating achievements:", error);
    throw error;
  }
};

/**
 * Fetch ASM history for a date range
 */
export const fetchAsmHistory = async (startDate, endDate) => {
  try {
    console.log("Fetching ASM history from:", startDate, "to:", endDate);

    const response = await api.get(
      `/asm/targets-achievement/?start_date=${startDate}&end_date=${endDate}&include_all=true`
    );

    console.log("ASM history API response:", response.data);

    return response.data?.status === "success" ? response.data : { status: "success", data: [], count: 0 };
  } catch (error) {
    console.error("API Error fetching ASM history:", error);
    
    // Return empty data instead of throwing error for better UX
    if (error.response?.status === 401) {
      console.warn("Authentication required for history data");
      return { status: "success", data: [], count: 0 };
    }
    
    return { status: "success", data: [], count: 0 };
  }
};

/**
 * Generate historical data from API response
 */
export const generateHistoricalData = (apiData) => {
  if (!apiData?.data || !Array.isArray(apiData.data)) {
    console.log("No valid data available for generating historical data");
    return [];
  }

  console.log("Generating historical data from:", apiData.data);

  return apiData.data.map((entry, index) => {
    const date = new Date(entry.date);
    const dayStr = date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const isCompleted = entry.target_flag === 1 && entry.achieve_flag === 1;
    const isTargetOnly = entry.target_flag === 1 && entry.achieve_flag === 0;

    return {
      id: entry.id || `entry-${index}-${Date.now()}`,
      date: entry.date,
      displayDate: dayStr,
      day: date.getDate(),
      month: date.toLocaleString("default", { month: "short" }),
      year: date.getFullYear(),
      remarks: entry.remarks || (isTargetOnly ? `Targets set for ${dayStr}` : `Daily report for ${dayStr}`),
      status: isCompleted ? "completed" : isTargetOnly ? "targets_set" : "pending",
      target_flag: entry.target_flag,
      achieve_flag: entry.achieve_flag,

      // Target fields
      applications_target: entry.application_target || 0,
      pop_target: entry.pop_target || 0,
      esign_target: entry.esign_target || 0,
      new_taluk_target: entry.new_taluk_target || 0,
      new_live_partners_target: entry.new_live_partners_target || 0,
      activations_target: entry.activations_target || 0,
      calls_target: entry.calls_target || 0,
      sd_collection_target: entry.sd_collection_target || 0,

      // Achievement fields
      applications_achieved: entry.application_achieve || 0,
      pop_achieved: entry.pop_achieve || 0,
      esign_achieved: entry.esign_achieve || 0,
      new_taluk_achieved: entry.new_taluk_achieve || 0,
      new_live_partners_achieved: entry.new_live_partners_achieve || 0,
      activations_achieved: entry.activations_achieve || 0,
      calls_achieved: entry.calls_achieve || 0,
      sd_collection_achieved: entry.sd_collection_achieve || 0,
    };
  });
};

/**
 * Transform API data to component structure
 */
export const transformAsmData = (data) => {
  if (!data) {
    console.log("No data provided to transformAsmData");
    return getDefaultAsmData();
  }

  console.log("Transforming ASM data:", data);

  const asm = data.asm || {};
  const zoneManager = asm.zone_manager || {};
  const user = zoneManager.user || {};

  const zonalManagerName = user.first_name && user.last_name 
    ? `${user.first_name} ${user.last_name}` 
    : data.zonal_manager_name || "Not Assigned";

  return {
    zonalManager: {
      name: zonalManagerName,
      email: user.email || "N/A",
      phone: zoneManager.phone || "N/A",
      region: asm.states?.[0]?.name || data.region || "N/A",
      zone: asm.zones?.[0]?.name || data.zone || "N/A",
    },
    districts: asm.districts?.map(district => ({
      id: district.id || Math.random(),
      name: district.name || "Unknown District",
      state: asm.states?.[0]?.name || "N/A",
      taluks: asm.offices?.map(office => office.name) || [],
    })) || [],
    dayOpeningTime: "09:00 AM",
    dayClosingTime: "06:00 PM",
    metrics: {
      application_target: data.application_target || 0,
      pop_target: data.pop_target || 0,
      esign_target: data.esign_target || 0,
      new_taluk_target: data.new_taluk_target || 0,
      new_live_partners_target: data.new_live_partners_target || 0,
      activations_target: data.activations_target || 0,
      calls_target: data.calls_target || 0,
      sd_collection_target: data.sd_collection_target || 0,
    },
    achievements: {
      application_achieve: data.application_achieve || 0,
      pop_achieve: data.pop_achieve || 0,
      esign_achieve: data.esign_achieve || 0,
      new_taluk_achieve: data.new_taluk_achieve || 0,
      new_live_partners_achieve: data.new_live_partners_achieve || 0,
      activations_achieve: data.activations_achieve || 0,
      calls_achieve: data.calls_achieve || 0,
      sd_collection_achieve: data.sd_collection_achieve || 0,
    },
    target_flag: data.target_flag,
    achieve_flag: data.achieve_flag,
  };
};

/**
 * Get default ASM data structure
 */
export const getDefaultAsmData = () => {
  return {
    zonalManager: {
      name: "Not Assigned",
      email: "N/A",
      phone: "N/A",
      region: "N/A",
      zone: "N/A",
    },
    districts: [],
    dayOpeningTime: "09:00 AM",
    dayClosingTime: "06:00 PM",
    metrics: {
      application_target: 0,
      pop_target: 0,
      esign_target: 0,
      new_taluk_target: 0,
      new_live_partners_target: 0,
      activations_target: 0,
      calls_target: 0,
      sd_collection_target: 0,
    },
    achievements: {
      application_achieve: 0,
      pop_achieve: 0,
      esign_achieve: 0,
      new_taluk_achieve: 0,
      new_live_partners_achieve: 0,
      activations_achieve: 0,
      calls_achieve: 0,
      sd_collection_achieve: 0,
    },
    target_flag: 0,
    achieve_flag: 0,
  };
};