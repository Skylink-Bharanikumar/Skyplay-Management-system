import api from "../../../api/axios";
import { dummyZMData, dummyASMMetrics } from "../../../data/dummyASM";

// Fetch Zonal Manager Data with real API
export const fetchZonalManagerData = async () => {
  try {
    console.log("📥 Fetching ASM data from API...");

    const asmResponse = await api.get("/asms");

    console.log("📊 ASM API Response:", asmResponse.data);

    let asmList = [];
    if (asmResponse.data.success && asmResponse.data.data) {
      asmList = asmResponse.data.data.map((asm) => ({
        id: asm.id,
        user_id: asm.user_id,
        name: asm.user_name,
        full_name: asm.full_name || asm.user_name,
        email: asm.email,
        role: asm.role,
        state: asm.state?.[0]?.name || "Not specified",
        district: asm.districts?.[0]?.name || "Not specified",
        office: asm.offices?.[0]?.name || "Not specified",
        status: "active",
      }));
    }

    console.log(`👥 Processed ${asmList.length} ASMs`);

    console.log("📥 Fetching historical data from API...");
    const historicalResponse = await api.get("/zm-daily-target-list");

    console.log("📊 Historical API Response:", historicalResponse.data);

    let historicalData = [];
    if (
      historicalResponse.data.status === "success" &&
      historicalResponse.data.data
    ) {
      historicalData = historicalResponse.data.data.map((entry) => ({
        id: entry.id,
        date: entry.date,
        asmId: entry.asm.id,
        asmAssigned: `${entry.asm.user.first_name} ${entry.asm.user.last_name}`,
        applications_target: entry.application_target,
        pop_target: entry.pop_target,
        esign_target: entry.esign_target,
        calls_target: entry.calls_target,
        new_live_partners_target: entry.new_live_partners_target,
        activations_target: entry.activations_target,
        sd_collection_target: entry.sd_collection_target,
        new_taluk_target: entry.new_taluk_target,
        applications_achieved: entry.application_achieve,
        pop_achieved: entry.pop_achieve,
        esign_achieved: entry.esign_achieve,
        calls_achieved: entry.calls_achieve,
        new_live_partners_achieved: entry.new_live_partners_achieve,
        activations_achieved: entry.activations_achieve,
        sd_collection_achieved: entry.sd_collection_achieve,
        new_taluk_achieved: entry.new_taluk_achieve,
        month: new Date(entry.date).toLocaleString("default", {
          month: "long",
        }),
        year: new Date(entry.date).getFullYear(),
        remarks: entry.remarks || "",
      }));
    }

    console.log(`📈 Processed ${historicalData.length} historical records`);

    const storedName = localStorage.getItem("name");
    const storedEmail = localStorage.getItem("email");
    const storedRole = localStorage.getItem("role");

    const zonalManager = {
      name: storedName || dummyZMData.zonalManager.name,
      email: storedEmail || dummyZMData.zonalManager.email,
      role: storedRole || dummyZMData.zonalManager.role,
      zone: dummyZMData.zonalManager.zone,
      phone: dummyZMData.zonalManager.phone,
      region: dummyZMData.zonalManager.region,
      employeeId: dummyZMData.zonalManager.employeeId,
    };

    const result = {
      zonalManager,
      asmList,
      historicalData,
      totalASMs: asmList.length,
      activeASMs: asmList.length,
      dayOpeningTime: "09:00 AM",
    };

    console.log("✅ Final ZM Data:", result);
    return result;
  } catch (error) {
    console.error("❌ API Error fetching ZM data:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });

    const storedName = localStorage.getItem("name");
    const storedEmail = localStorage.getItem("email");
    const storedRole = localStorage.getItem("role");

    console.log("🔄 Falling back to dummy data");

    return {
      zonalManager: {
        name: storedName || dummyZMData.zonalManager.name,
        email: storedEmail || dummyZMData.zonalManager.email,
        role: storedRole || dummyZMData.zonalManager.role,
        zone: dummyZMData.zonalManager.zone,
        phone: dummyZMData.zonalManager.phone,
        region: dummyZMData.zonalManager.region,
        employeeId: dummyZMData.zonalManager.employeeId,
      },
      asmList: [],
      historicalData: [],
      totalASMs: 0,
      activeASMs: 0,
      dayOpeningTime: "09:00 AM",
    };
  }
};

// Fetch ASM Profile Details - CORRECTED VERSION
export const fetchASMProfileDetails = async (date) => {
  try {
    console.log("📥 Fetching ASM profile details...", { date });

    if (!date) {
      console.warn("⚠️ Date is required for ASM profile");
      return null;
    }

    // Format date to YYYY-MM-DD
    const formattedDate = new Date(date).toISOString().split('T')[0];
    const url = `/asm/targets/?date=${encodeURIComponent(formattedDate)}`;
    console.log("🔗 ASM Profile URL:", url);

    const response = await api.get(url);

    console.log("📊 ASM Profile API Response:", response.data);

    if (response.data?.status === "success" && response.data.data && response.data.data.length > 0) {
      // Handle array response - take first profile
      const profileData = response.data.data[0];
      
      const processedData = {
        id: profileData.id,
        date: profileData.date,
        asmId: profileData.asm?.id,
        asmName: `${profileData.asm?.user?.first_name || ''} ${profileData.asm?.user?.last_name || ''}`.trim() || 'ASM',
        // Current day targets
        applications_target: profileData.application_target || 0,
        pop_target: profileData.pop_target || 0,
        esign_target: profileData.esign_target || 0,
        calls_target: profileData.calls_target || 0,
        new_live_partners_target: profileData.new_live_partners_target || 0,
        activations_target: profileData.activations_target || 0,
        sd_collection_target: profileData.sd_collection_target || 0,
        new_taluk_target: profileData.new_taluk_target || 0,
        // Current day achievements
        applications_achieved: profileData.application_achieve || 0,
        pop_achieved: profileData.pop_achieve || 0,
        esign_achieved: profileData.esign_achieve || 0,
        calls_achieved: profileData.calls_achieve || 0,
        new_live_partners_achieved: profileData.new_live_partners_achieve || 0,
        activations_achieved: profileData.activations_achieve || 0,
        sd_collection_achieved: profileData.sd_collection_achieve || 0,
        new_taluk_achieved: profileData.new_taluk_achieve || 0,
        dataSource: 'profile_api'
      };

      console.log("✅ ASM Profile processed:", processedData);
      return processedData;
    } else if (response.data?.status === "error") {
      console.warn("⚠️ ASM Profile API returned error:", response.data.message);
      return null;
    }

    console.warn("⚠️ No ASM profile data found for date:", date);
    return null;
  } catch (error) {
    console.error("❌ API Error fetching ASM profile:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    
    // Check if it's the specific "ASM profile not found" error
    if (error.response?.data?.message?.includes("ASM profile not found")) {
      console.warn("⚠️ ASM profile not found for the specified date");
      return null;
    }
    
    return null;
  }
};

// // Fetch ASM Achievement Data - CORRECTED VERSION
// export const fetchASMAchievementData = async (startDate, endDate, currentDate = null) => {
//   try {
//     console.log("📥 Fetching ASM achievement data with profile...", {
//       startDate,
//       endDate,
//       currentDate
//     });

//     // Validate dates
//     if (!startDate || !endDate) {
//       console.warn("⚠️ Missing startDate or endDate");
//       return [];
//     }

//     // Format dates properly
//     const formattedStartDate = new Date(startDate).toISOString().split('T')[0];
//     const formattedEndDate = new Date(endDate).toISOString().split('T')[0];
    
//     // Construct achievement URL - removed &include_all=true as it might not be supported
//     const achievementUrl = `/asm/targets-achievement/?start_date=${encodeURIComponent(formattedStartDate)}&end_date=${encodeURIComponent(formattedEndDate)}`;
    
//     console.log("🔗 Achievement API URL:", achievementUrl);

//     const achievementResponse = await api.get(achievementUrl);

//     console.log("📊 ASM Achievement API Response:", achievementResponse.data);

//     let achievementData = [];

//     if (achievementResponse.data?.status === "success" && achievementResponse.data.data) {
//       achievementData = achievementResponse.data.data.map((entry) => ({
//         id: entry.id,
//         date: entry.date,
//         // ASM's own targets and achievements
//         applications_target: entry.application_target || 0,
//         pop_target: entry.pop_target || 0,
//         esign_target: entry.esign_target || 0,
//         calls_target: entry.calls_target || 0,
//         new_live_partners_target: entry.new_live_partners_target || 0,
//         activations_target: entry.activations_target || 0,
//         sd_collection_target: entry.sd_collection_target || 0,
//         new_taluk_target: entry.new_taluk_target || 0,
//         applications_achieved: entry.application_achieve || 0,
//         pop_achieved: entry.pop_achieve || 0,
//         esign_achieved: entry.esign_achieve || 0,
//         calls_achieved: entry.calls_achieve || 0,
//         new_live_partners_achieved: entry.new_live_partners_achieve || 0,
//         activations_achieved: entry.activations_achieve || 0,
//         sd_collection_achieved: entry.sd_collection_achieve || 0,
//         new_taluk_achieved: entry.new_taluk_achieve || 0,
//         // ZM targets if available
//         zm_applications_target: entry.zm_targets?.application_target,
//         zm_pop_target: entry.zm_targets?.pop_target,
//         zm_esign_target: entry.zm_targets?.esign_target,
//         zm_calls_target: entry.zm_targets?.calls_target,
//         zm_new_live_partners_target: entry.zm_targets?.new_live_partners_target,
//         zm_activations_target: entry.zm_targets?.activations_target,
//         zm_sd_collection_target: entry.zm_targets?.sd_collection_target,
//         zm_new_taluk_target: entry.zm_targets?.new_taluk_target,
//         // Data source
//         dataSource: 'achievement_api',
//         hasLiveData: true
//       }));
//     }

//     console.log(`✅ Processed ${achievementData.length} achievement records`);

//     // Fetch current day profile if date is provided and not already in achievement data
//     if (currentDate) {
//       const formattedCurrentDate = new Date(currentDate).toISOString().split('T')[0];
//       const currentDateInAchievements = achievementData.some(entry => entry.date === formattedCurrentDate);
      
//       if (!currentDateInAchievements) {
//         console.log("🔄 Fetching current day ASM profile...", { currentDate: formattedCurrentDate });
//         const currentProfile = await fetchASMProfileDetails(formattedCurrentDate);
        
//         if (currentProfile) {
//           console.log("🎯 Adding current day profile to achievements");
//           achievementData.push({
//             ...currentProfile,
//             dataSource: 'profile_api',
//             hasLiveData: false
//           });
//           console.log("✅ Added current profile to achievement data");
//         } else {
//           console.log("ℹ️ No current profile found for today");
//         }
//       } else {
//         console.log("✅ Current date already exists in achievement data");
//       }
//     }

//     // Sort by date descending
//     achievementData.sort((a, b) => new Date(b.date) - new Date(a.date));

//     console.log(`🎉 Final achievement data: ${achievementData.length} records`);
//     return achievementData;

//   } catch (error) {
//     console.error("❌ API Error fetching ASM achievement data:", {
//       message: error.message,
//       status: error.response?.status,
//       data: error.response?.data,
//     });
    
//     // If achievement API fails, try to get at least the current profile
//     if (currentDate) {
//       try {
//         console.log("🔄 Falling back to current profile only...");
//         const currentProfile = await fetchASMProfileDetails(currentDate);
//         return currentProfile ? [currentProfile] : [];
//       } catch (profileError) {
//         console.error("❌ Also failed to fetch current profile:", profileError);
//       }
//     }
    
//     return [];
//   }
// };

// // Enhanced version with better error handling and retry logic
// export const fetchASMAchievementDataWithRetry = async (startDate, endDate, currentDate = null, retries = 2) => {
//   for (let attempt = 1; attempt <= retries + 1; attempt++) {
//     try {
//       console.log(`🔄 Attempt ${attempt} to fetch ASM achievement data...`);
//       const data = await fetchASMAchievementData(startDate, endDate, currentDate);
      
//       if (data.length > 0 || attempt === retries + 1) {
//         return data;
//       }
      
//       // Wait before retry
//       if (attempt <= retries) {
//         await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
//       }
//     } catch (error) {
//       console.error(`❌ Attempt ${attempt} failed:`, error.message);
      
//       if (attempt === retries + 1) {
//         throw error;
//       }
      
//       // Wait before retry
//       await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
//     }
//   }
  
//   return [];
// };

// Check if ASM+Date exists
export const checkASMTargetExists = async (asmId, date) => {
  console.log("🔍 Checking existing target:", { asmId, date });

  try {
    const res = await api.get(`/zm-daily-target/?asm_id=${asmId}&date=${date}`);

    console.log("✅ Check target response:", res.data);

    // Handle different response formats
    if (res.data && Array.isArray(res.data)) {
      const exists = res.data.length > 0;
      return exists ? res.data[0] : null;
    } else if (res.data && res.data.results && Array.isArray(res.data.results)) {
      const exists = res.data.results.length > 0;
      return exists ? res.data.results[0] : null;
    } else if (res.data && res.data.data && Array.isArray(res.data.data)) {
      const exists = res.data.data.length > 0;
      return exists ? res.data.data[0] : null;
    }

    return null;
  } catch (err) {
    console.error("❌ Check existing target error:", {
      message: err.message,
      status: err.response?.status,
      data: err.response?.data,
    });
    return null;
  }
};

// Submit or update targets with validation
export const submitOrUpdateTargetsToASM = async (asmId, targetsData) => {
  console.log("🚀 Starting target submission:", { asmId, targetsData });

  try {
    // Validate required fields
    if (!asmId) {
      throw new Error("ASM ID is required");
    }

    if (!targetsData.date) {
      throw new Error("Date is required");
    }

    // Validate that at least one target is provided and not zero
    const hasValidTargets = Object.values(targetsData.targets || {}).some(
      (val) => val && Number(val) > 0
    );

    if (!hasValidTargets) {
      throw new Error("At least one target value must be greater than 0");
    }

    // Check for duplicates before submission
    console.log("🔍 Checking for duplicate date before submission...");
    const existing = await checkASMTargetExists(asmId, targetsData.date);

    if (existing && existing.id) {
      console.log("❌ Duplicate date found, preventing API call");
      throw new Error(
        `Target already exists for ${targetsData.date}. Please select a different date.`
      );
    }

    // Map form data to API payload with proper field names
    const payload = {
      asm_id: asmId,
      date: targetsData.date,
      application_target: Number(targetsData.targets?.applications) || 0,
      pop_target: Number(targetsData.targets?.pop) || 0,
      esign_target: Number(targetsData.targets?.esign) || 0,
      new_taluk_target: Number(targetsData.targets?.new_taluk) || 0,
      new_live_partners_target: Number(targetsData.targets?.new_live_partners) || 0,
      activations_target: Number(targetsData.targets?.activations) || 0,
      calls_target: Number(targetsData.targets?.calls) || 0,
      sd_collection_target: Number(targetsData.targets?.sd_collection) || 0,
      remarks: targetsData.remarks || "",
    };

    console.log("📦 Prepared payload:", payload);

    console.log("🆕 Creating new target");
    const response = await api.post(`/zm-daily-target/`, payload);

    console.log("✅ API Response Success:", response.data);

    return {
      success: true,
      message: "Targets assigned successfully",
      data: response.data,
    };
  } catch (error) {
    console.error("❌ API Submission Error:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });

    // Check if it's our custom duplicate error
    if (error.message.includes("Target already exists for")) {
      throw error;
    }

    // Handle backend unique constraint error
    if (
      error.response?.status === 400 &&
      error.response?.data?.message?.includes("unique set")
    ) {
      throw new Error(
        `Target already exists for ${targetsData.date}. Please select a different date.`
      );
    }

    // Provide more specific error messages
    let errorMessage = "Failed to assign targets";

    if (error.response?.status === 400) {
      errorMessage = "Invalid data format or missing required fields";
    } else if (error.response?.status === 401) {
      errorMessage = "Unauthorized: Please check your authentication token";
    } else if (error.response?.status === 403) {
      errorMessage = "Forbidden: You don't have permission to perform this action";
    } else if (error.response?.status === 404) {
      errorMessage = "Not Found: The requested resource was not found";
    } else if (error.response?.status === 500) {
      errorMessage = "Server Error: Please try again later";
    } else if (!error.response) {
      errorMessage = "Network Error: Please check your internet connection";
    }

    throw new Error(errorMessage);
  }
};

// Get all targets for dashboard
export const fetchAllTargets = async () => {
  try {
    console.log("📥 Fetching all targets from API...");
    const response = await api.get("/zm-daily-target-list");

    console.log("✅ All targets response:", response.data);

    if (response.data.status === "success" && response.data.data) {
      return response.data.data.map((entry) => ({
        id: entry.id,
        date: entry.date,
        asmId: entry.asm.id,
        asmAssigned: `${entry.asm.user.first_name} ${entry.asm.user.last_name}`,
        applications_target: entry.application_target,
        pop_target: entry.pop_target,
        esign_target: entry.esign_target,
        new_taluk_target: entry.new_taluk_target,
        new_live_partners_target: entry.new_live_partners_target,
        activations_target: entry.activations_target,
        calls_target: entry.calls_target,
        sd_collection_target: entry.sd_collection_target,
        applications_achieved: entry.application_achieve,
        pop_achieved: entry.pop_achieve,
        esign_achieved: entry.esign_achieve,
        new_taluk_achieved: entry.new_taluk_achieve,
        new_live_partners_achieved: entry.new_live_partners_achieve,
        activations_achieved: entry.activations_achieve,
        calls_achieved: entry.calls_achieve,
        sd_collection_achieved: entry.sd_collection_achieve,
        month: new Date(entry.date).toLocaleString("default", {
          month: "long",
        }),
        year: new Date(entry.date).getFullYear(),
      }));
    }

    return [];
  } catch (error) {
    console.error("❌ Error fetching all targets:", error);
    throw error;
  }
};