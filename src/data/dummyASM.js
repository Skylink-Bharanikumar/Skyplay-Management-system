// Dummy ASM Data
export const dummyASMs = [
  {
    id: "asm001",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@company.com",
    phone: "+91 98765 43210",
    zone: "South",
    district: "Coimbatore",
    status: "active",
    joinedDate: "2023-01-15"
  },
  {
    id: "asm002",
    name: "Priya Sharma",
    email: "priya.sharma@company.com",
    phone: "+91 98765 43211",
    zone: "South",
    district: "Chennai",
    status: "active",
    joinedDate: "2023-02-20"
  },
  {
    id: "asm003",
    name: "Amit Patel",
    email: "amit.patel@company.com",
    phone: "+91 98765 43212",
    zone: "South",
    district: "Bangalore",
    status: "active",
    joinedDate: "2023-03-10"
  },
  {
    id: "asm004",
    name: "Sneha Reddy",
    email: "sneha.reddy@company.com",
    phone: "+91 98765 43213",
    zone: "South",
    district: "Hyderabad",
    status: "active",
    joinedDate: "2023-04-05"
  },
  {
    id: "asm005",
    name: "Vikram Singh",
    email: "vikram.singh@company.com",
    phone: "+91 98765 43214",
    zone: "South",
    district: "Madurai",
    status: "active",
    joinedDate: "2023-05-12"
  },
  {
    id: "asm006",
    name: "Ananya Iyer",
    email: "ananya.iyer@company.com",
    phone: "+91 98765 43215",
    zone: "South",
    district: "Kochi",
    status: "active",
    joinedDate: "2023-06-18"
  },
  {
    id: "asm007",
    name: "Karthik Nair",
    email: "karthik.nair@company.com",
    phone: "+91 98765 43216",
    zone: "South",
    district: "Thiruvananthapuram",
    status: "active",
    joinedDate: "2023-07-22"
  }
];

// Dummy Zonal Manager Data
export const dummyZMData = {
  zonalManager: {
    name: "Suresh Menon",
    email: "suresh.menon@company.com",
    phone: "+91 98765 00000",
    zone: "South Zone",
    region: "South India",
    employeeId: "ZM001"
  },
  totalASMs: 7,
  activeASMs: 7,
  dayOpeningTime: "09:00 AM",
  dayClosingTime: "06:00 PM",
  metrics: {
    applications: 500,
    pop: 300,
    esign: 250,
    calls: 1000,
    new_live_partners: 100,
    activations: 200,
    sd_collection: 50000,
    new_taluk: 5,
    
  }
};

// Dummy metrics data for each ASM
export const dummyASMMetrics = {
  asm001: {
    applications_target: 450, applications_achieved: 420,
    pop_target: 280, pop_achieved: 265,
    esign_target: 220, esign_achieved: 210,
    calls_target: 950, calls_achieved: 920,
    new_live_partners_target: 90, new_live_partners_achieved: 85,
    activations_target: 180, activations_achieved: 175,
    sd_collection_target: 45000, sd_collection_achieved: 42000,
    new_taluk_target: 4, new_taluk_achieved: 4,
    
  },
  asm002: {
    applications_target: 480, applications_achieved: 460,
    pop_target: 300, pop_achieved: 290,
    esign_target: 240, esign_achieved: 235,
    calls_target: 1000, calls_achieved: 980,
    new_live_partners_target: 95, new_live_partners_achieved: 92,
    activations_target: 190, activations_achieved: 185,
    sd_collection_target: 48000, sd_collection_achieved: 46500,
    new_taluk_target: 5, new_taluk_achieved: 4,
    
  },
  asm003: {
    applications_target: 420, applications_achieved: 400,
    pop_target: 260, pop_achieved: 245,
    esign_target: 200, esign_achieved: 190,
    calls_target: 900, calls_achieved: 870,
    new_live_partners_target: 85, new_live_partners_achieved: 80,
    activations_target: 170, activations_achieved: 165,
    sd_collection_target: 42000, sd_collection_achieved: 40000,
    new_taluk_target: 3, new_taluk_achieved: 3,
    
  },
  asm004: {
    applications_target: 500, applications_achieved: 485,
    pop_target: 320, pop_achieved: 310,
    esign_target: 260, esign_achieved: 255,
    calls_target: 1050, calls_achieved: 1020,
    new_live_partners_target: 100, new_live_partners_achieved: 98,
    activations_target: 200, activations_achieved: 195,
    sd_collection_target: 52000, sd_collection_achieved: 50500,
    new_taluk_target: 6, new_taluk_achieved: 5,
    
  },
  asm005: {
    applications_target: 460, applications_achieved: 440,
    pop_target: 290, pop_achieved: 275,
    esign_target: 230, esign_achieved: 220,
    calls_target: 980, calls_achieved: 950,
    new_live_partners_target: 92, new_live_partners_achieved: 88,
    activations_target: 185, activations_achieved: 180,
    sd_collection_target: 47000, sd_collection_achieved: 45000,
    new_taluk_target: 4, new_taluk_achieved: 4,
    
  },
  asm006: {
    applications_target: 440, applications_achieved: 425,
    pop_target: 270, pop_achieved: 255,
    esign_target: 210, esign_achieved: 200,
    calls_target: 920, calls_achieved: 890,
    new_live_partners_target: 88, new_live_partners_achieved: 85,
    activations_target: 175, activations_achieved: 170,
    sd_collection_target: 44000, sd_collection_achieved: 42000,
    new_taluk_target: 3, new_taluk_achieved: 3,
    
  },
  asm007: {
    applications_target: 470, applications_achieved: 455,
    pop_target: 295, pop_achieved: 285,
    esign_target: 235, esign_achieved: 230,
    calls_target: 990, calls_achieved: 970,
    new_live_partners_target: 94, new_live_partners_achieved: 91,
    activations_target: 188, activations_achieved: 183,
    sd_collection_target: 49000, sd_collection_achieved: 47500,
    new_taluk_target: 5, new_taluk_achieved: 4,
    
  }
};