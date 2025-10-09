import api from "../../../api/axios";
import { dummyZMData, dummyASMMetrics } from "../../../data/dummyASM";

// Fetch Zonal Manager Data with real API
export const fetchZonalManagerData = async () => {
  try {
    const token = sessionStorage.getItem("token");
    console.log("🔑 Token:", token ? "Present" : "Missing");

    // Get real user data from localStorage (stored during login)
    const storedName = localStorage.getItem("name");
    const storedEmail = localStorage.getItem("email");
    const storedRole = localStorage.getItem("role");

    console.log("📥 Fetching ASM data from API...");

    // Fetch ASM data from real API
    const asmResponse = await api.get("/asms", {
      headers: { Authorization: `Bearer ${token}` },
    });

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

    // Fetch historical data from the new endpoint
    console.log("📥 Fetching historical data from API...");
    const historicalResponse = await api.get("/zm-daily-target-list", {
      headers: { Authorization: `Bearer ${token}` },
    });

    console.log("📊 Historical API Response:", historicalResponse.data);

    let historicalData = [];
    if (historicalResponse.data.status === "success" && historicalResponse.data.data) {
  historicalData = historicalResponse.data.data.map((entry) => ({
  id: entry.id,
  date: entry.date,
  asmId: entry.asm.id,
  asmAssigned: `${entry.asm.user.first_name} ${entry.asm.user.last_name}`,
  
  // Target fields - ensure these match the metric keys
  applications_target: entry.application_target,
  pop_target: entry.pop_target,
  esign_target: entry.esign_target,
  calls_target: entry.calls_target,
  new_live_partners_target: entry.new_live_partners_target,
  activations_target: entry.activations_target,
  sd_collection_target: entry.sd_collection_target,
  new_taluk_target: entry.new_taluk_target,
  
  // Achievement fields
  applications_achieved: entry.application_achieve,
  pop_achieved: entry.pop_achieve,
  esign_achieved: entry.esign_achieve,
  calls_achieved: entry.calls_achieve,
  new_live_partners_achieved: entry.new_live_partners_achieve,
  activations_achieved: entry.activations_achieve,
  sd_collection_achieved: entry.sd_collection_achieve,
  new_taluk_achieved: entry.new_taluk_achieve,
  
  month: new Date(entry.date).toLocaleString('default', { month: 'long' }),
  year: new Date(entry.date).getFullYear(),
  remarks: entry.remarks || "",
}));
    }

    console.log(`📈 Processed ${historicalData.length} historical records`);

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
      config: error.config,
    });

    // Fallback to dummy data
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

// Check if ASM+Date exists
export const checkASMTargetExists = async (asmId, date) => {
  const token = sessionStorage.getItem("token");
  
  console.log("🔍 Checking existing target:", { asmId, date, token: token ? "Present" : "Missing" });

  try {
    const res = await api.get(`/zm-daily-target/?asm_id=${asmId}&date=${date}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    
    console.log("✅ Check target response:", res.data);
    
    // Handle different response formats
    if (res.data && Array.isArray(res.data)) {
      const exists = res.data.length > 0;
      if (exists) {
        console.log("⚠️ Duplicate found:", res.data[0]);
      }
      return exists ? res.data[0] : null;
    } else if (res.data && res.data.results && Array.isArray(res.data.results)) {
      const exists = res.data.results.length > 0;
      if (exists) {
        console.log("⚠️ Duplicate found:", res.data.results[0]);
      }
      return exists ? res.data.results[0] : null;
    } else if (res.data && res.data.data && Array.isArray(res.data.data)) {
      const exists = res.data.data.length > 0;
      if (exists) {
        console.log("⚠️ Duplicate found:", res.data.data[0]);
      }
      return exists ? res.data.data[0] : null;
    }
    
    return null;
  } catch (err) {
    console.error("❌ Check existing target error:", {
      message: err.message,
      status: err.response?.status,
      data: err.response?.data,
      config: err.config,
    });
    return null;
  }
};

// Submit or update targets with validation
export const submitOrUpdateTargetsToASM = async (asmId, targetsData) => {
  const token = sessionStorage.getItem("token");
  
  console.log("🚀 Starting target submission:", {
    asmId,
    targetsData,
    token: token ? "Present" : "Missing"
  });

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
      val => val && Number(val) > 0
    );

    if (!hasValidTargets) {
      throw new Error("At least one target value must be greater than 0");
    }

    // Check for duplicates before submission
    console.log("🔍 Checking for duplicate date before submission...");
    const existing = await checkASMTargetExists(asmId, targetsData.date);
    
    if (existing && existing.id) {
      console.log("❌ Duplicate date found, preventing API call");
      throw new Error(`Target already exists for ${targetsData.date}. Please select a different date.`);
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

    // Only create new target if no duplicate exists
    console.log("🆕 Creating new target");
    const response = await api.post(`/zm-daily-target/`, payload, { 
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      }
    });

    console.log("✅ API Response Success:", response.data);

    return { 
      success: true, 
      message: "Targets assigned successfully", 
      data: response.data 
    };

  } catch (error) {
    console.error("❌ API Submission Error:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
      config: {
        url: error.config?.url,
        method: error.config?.method,
        data: error.config?.data,
      },
    });

    // Check if it's our custom duplicate error
    if (error.message.includes("Target already exists for")) {
      throw error; // Re-throw our custom error
    }

    // Handle backend unique constraint error (in case our check fails)
    if (error.response?.status === 400 && 
        error.response?.data?.message?.includes("unique set")) {
      throw new Error(`Target already exists for ${targetsData.date}. Please select a different date.`);
    }

    // Provide more specific error messages for other cases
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

// Get all targets for dashboard (using the new endpoint)
export const fetchAllTargets = async () => {
  const token = sessionStorage.getItem("token");
  
  try {
    console.log("📥 Fetching all targets from API...");
    const response = await api.get("/zm-daily-target-list", {
      headers: { Authorization: `Bearer ${token}` },
    });

    console.log("✅ All targets response:", response.data);

    if (response.data.status === "success" && response.data.data) {
      return response.data.data.map((entry) => ({
        id: entry.id,
        date: entry.date,
        asmId: entry.asm.id,
        asmAssigned: `${entry.asm.user.first_name} ${entry.asm.user.last_name}`,
        // Target fields - using consistent field names
        applications_target: entry.application_target,
        pop_target: entry.pop_target,
        esign_target: entry.esign_target,
        new_taluk_target: entry.new_taluk_target,
        new_live_partners_target: entry.new_live_partners_target,
        activations_target: entry.activations_target,
        calls_target: entry.calls_target,
        sd_collection_target: entry.sd_collection_target,
        // Achievement fields
        applications_achieved: entry.application_achieve,
        pop_achieved: entry.pop_achieve,
        esign_achieved: entry.esign_achieve,
        new_taluk_achieved: entry.new_taluk_achieve,
        new_live_partners_achieved: entry.new_live_partners_achieve,
        activations_achieved: entry.activations_achieve,
        calls_achieved: entry.calls_achieve,
        sd_collection_achieved: entry.sd_collection_achieve,
        // Additional info
        month: new Date(entry.date).toLocaleString('default', { month: 'long' }),
        year: new Date(entry.date).getFullYear(),
      }));
    }

    return [];
  } catch (error) {
    console.error("❌ Error fetching all targets:", error);
    throw error;
  }
};