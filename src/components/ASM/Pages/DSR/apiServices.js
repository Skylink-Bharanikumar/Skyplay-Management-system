import api from "../../../../api/axios";

// API metrics mapping - matches exact API field names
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
 * Fetch ASM targets for a specific date
 */
export const fetchAsmTargets = async (date = null) => {
  try {
    let url = "/asm/targets/";

    if (date) {
      url += `?date=${date}`;
      console.log("Fetching ASM targets for date:", date);
    } else {
      console.log("Fetching ASM profile data (no date)");
    }

    const response = await api.get(url);
    console.log("ASM targets API response:", response.data);

    if (response.data && response.data.status === "success") {
      if (response.data.data && response.data.data.length > 0) {
        const targetData = response.data.data[0];

        // Check if any target field has a value greater than 0
        const hasTargets = Object.keys(targetData).some(
          (key) => key.endsWith("_target") && targetData[key] > 0
        );

        console.log("Target data found, hasTargets:", hasTargets, targetData);

        return {
          ...targetData,
          hasTargets: hasTargets,
        };
      } else {
        console.log("No target data found in response");
        return {
          hasTargets: false,
          asm: {
            zone_manager: { user: {} },
            states: [],
            zones: [],
            districts: [],
            offices: [],
          },
        };
      }
    } else {
      console.log("API response status not success");
      return {
        hasTargets: false,
        asm: {
          zone_manager: { user: {} },
          states: [],
          zones: [],
          districts: [],
          offices: [],
        },
      };
    }
  } catch (error) {
    console.error("API Error fetching ASM targets:", error);
    return {
      hasTargets: false,
      asm: {
        zone_manager: { user: {} },
        states: [],
        zones: [],
        districts: [],
        offices: [],
      },
    };
  }
};

/**
 * Check if targets are already set for a date
 */
export const checkExistingTargets = async (date) => {
  try {
    console.log("Checking existing targets for date:", date);
    const data = await fetchAsmTargets(date);
    
    if (data && data.hasTargets) {
      console.log("Existing targets found:", data);
      return {
        exists: true,
        data: data,
        isCompleted: data.achieve_flag === 1 // Check if achievements already submitted
      };
    }
    
    return { exists: false, data: null, isCompleted: false };
  } catch (error) {
    console.error("Error checking existing targets:", error);
    return { exists: false, data: null, isCompleted: false };
  }
};

/**
 * Set/Submit ASM targets (for target setting)
 */
export const setAsmTargets = async (targetData) => {
  try {
    // Prepare payload for target setting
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

    const response = await api.post("/asm/set-target/", payload, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log("Set targets API response:", response.data);

    if (response.data && response.data.status === "success") {
      return {
        ...response.data,
        createdData: response.data.data || payload,
      };
    } else {
      throw new Error(response.data?.message || "Failed to set targets");
    }
  } catch (error) {
    console.error("API Error setting ASM targets:", error);
    throw error;
  }
};

/**
 * Submit ASM achievements (for achievement reporting)
 */
export const submitAsmAchievements = async (achievementData) => {
  try {
    // Prepare payload for achievement submission
    const payload = {
      date: achievementData.date,
      application_achieve: parseFloat(achievementData.application_achieve) || 0,
      pop_achieve: parseFloat(achievementData.pop_achieve) || 0,
      esign_achieve: parseFloat(achievementData.esign_achieve) || 0,
      new_taluk_achieve: parseFloat(achievementData.new_taluk_achieve) || 0,
      new_live_partners_achieve: parseFloat(achievementData.new_live_partners_achieve) || 0,
      activations_achieve: parseFloat(achievementData.activations_achieve) || 0,
      calls_achieve: parseFloat(achievementData.calls_achieve) || 0,
      sd_collection_achieve: parseFloat(achievementData.sd_collection_achieve) || 0,
      target_flag: 1,
      achieve_flag: 1,
      remarks: achievementData.remarks || "",
    };

    console.log("Submitting achievements with payload:", payload);

    const response = await api.post("/asm/set-target/", payload, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log("Submit achievements API response:", response.data);

    if (response.data && response.data.status === "success") {
      return response.data;
    } else {
      throw new Error(
        response.data?.message || "Failed to submit achievements"
      );
    }
  } catch (error) {
    console.error("API Error submitting ASM achievements:", error);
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

    if (response.data && response.data.status === "success") {
      return response.data;
    } else {
      return { status: "success", data: [], count: 0 };
    }
  } catch (error) {
    console.error("API Error fetching ASM history:", error);
    return { status: "success", data: [], count: 0 };
  }
};

/**
 * Generate historical data from API response
 */
export const generateHistoricalData = (apiData) => {
  if (!apiData || !apiData.data || !Array.isArray(apiData.data)) {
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

    const monthStr = date.toLocaleString("default", { month: "short" });
    const year = date.getFullYear();
    const day = date.getDate();

    // Determine status based on target_flag and achieve_flag
    const isCompleted = entry.target_flag === 1 && entry.achieve_flag === 1;
    const isTargetOnly = entry.target_flag === 1 && entry.achieve_flag === 0;

    const historicalEntry = {
      id: entry.id || index,
      date: entry.date,
      displayDate: dayStr,
      day: day,
      month: monthStr,
      year: year,
      remarks: entry.remarks || (isTargetOnly ? `Targets set for ${dayStr}` : `Daily report for ${dayStr}`),
      status: isCompleted ? "completed" : isTargetOnly ? "targets_set" : "pending",
      target_flag: entry.target_flag,
      achieve_flag: entry.achieve_flag,

      // Map API fields to our metric keys
      applications_target: entry.application_target || 0,
      applications_achieved: entry.application_achieve || 0,
      pop_target: entry.pop_target || 0,
      pop_achieved: entry.pop_achieve || 0,
      esign_target: entry.esign_target || 0,
      esign_achieved: entry.esign_achieve || 0,
      new_taluk_target: entry.new_taluk_target || 0,
      new_taluk_achieved: entry.new_taluk_achieve || 0,
      new_live_partners_target: entry.new_live_partners_target || 0,
      new_live_partners_achieved: entry.new_live_partners_achieve || 0,
      activations_target: entry.activations_target || 0,
      activations_achieved: entry.activations_achieve || 0,
      calls_target: entry.calls_target || 0,
      calls_achieved: entry.calls_achieve || 0,
      sd_collection_target: entry.sd_collection_target || 0,
      sd_collection_achieved: entry.sd_collection_achieve || 0,
    };

    console.log("Generated historical entry:", historicalEntry);
    return historicalEntry;
  });
};

/**
 * Transform API data to component structure with proper null checks
 */
export const transformAsmData = (data) => {
  if (!data) {
    console.log("No data provided to transformAsmData");
    return getDefaultAsmData();
  }

  console.log("Transforming ASM data:", data);

  // Safe data extraction with fallbacks
  const asm = data.asm || {};
  const zoneManager = asm.zone_manager || {};
  const user = zoneManager.user || {};

  const zonalManagerName =
    user.first_name && user.last_name
      ? `${user.first_name} ${user.last_name}`
      : data.zonal_manager_name || "Not Assigned";

  const region = asm.states?.[0]?.name || data.region || "N/A";
  const zone = asm.zones?.[0]?.name || data.zone || "N/A";

  const districts =
    asm.districts?.map((district) => ({
      id: district.id || Math.random(),
      name: district.name || "Unknown District",
      state: asm.states?.[0]?.name || "N/A",
      taluks: asm.offices?.map((office) => office.name) || [],
    })) ||
    data.districts ||
    [];

  // Transform metrics data
  const transformedData = {
    zonalManager: {
      name: zonalManagerName,
      email: user.email || "N/A",
      phone: zoneManager.phone || "N/A",
      region: region,
      zone: zone,
    },
    districts: districts,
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
    // Include achievement data if available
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

  console.log("Transformed ASM data:", transformedData);
  return transformedData;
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