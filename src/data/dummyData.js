// dummyData.js
// Place this file in: src/data/dummyData.js

export const dummyZonalManagers = [
  {
    id: 1,
    name: "Rajesh Kumar",
    zone: "North",
    email: "rajesh.kumar@company.com",
    phone: "+91 9876543210",
    region: "Northern Region",
    districts: ["Delhi", "Haryana", "Punjab", "Uttar Pradesh", "Uttarakhand"]
  },
  {
    id: 2,
    name: "Priya Sharma",
    zone: "South",
    email: "priya.sharma@company.com",
    phone: "+91 9876543211",
    region: "Southern Region",
    districts: ["Karnataka", "Tamil Nadu", "Kerala", "Andhra Pradesh", "Telangana"]
  },
  {
    id: 3,
    name: "Amit Patel",
    zone: "West",
    email: "amit.patel@company.com",
    phone: "+91 9876543212",
    region: "Western Region",
    districts: ["Maharashtra", "Gujarat", "Goa", "Rajasthan", "Madhya Pradesh"]
  },
  {
    id: 4,
    name: "Sneha Reddy",
    zone: "East",
    email: "sneha.reddy@company.com",
    phone: "+91 9876543213",
    region: "Eastern Region",
    districts: ["West Bengal", "Odisha", "Bihar", "Jharkhand", "Assam"]
  }
];

export const dummyDistricts = [
  {
    id: 1,
    name: "Bangalore Urban",
    state: "Karnataka",
    taluks: ["Bangalore North", "Bangalore South", "Bangalore East", "Bangalore West", "Anekal"],
    asmId: 2
  },
  {
    id: 2,
    name: "Chennai",
    state: "Tamil Nadu",
    taluks: ["Chennai Central", "Chennai North", "Chennai South", "Chennai West"],
    asmId: 2
  },
  {
    id: 3,
    name: "Mumbai City",
    state: "Maharashtra",
    taluks: ["Mumbai South", "Mumbai North", "Mumbai East", "Mumbai West"],
    asmId: 3
  },
  {
    id: 4,
    name: "Delhi",
    state: "Delhi",
    taluks: ["Central Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi"],
    asmId: 1
  },
  {
    id: 5,
    name: "Hyderabad",
    state: "Telangana",
    taluks: ["Hyderabad East", "Hyderabad West", "Secunderabad", "Rangareddy"],
    asmId: 2
  }
];

export const dummyTaluks = [
  {
    id: 1,
    name: "Bangalore North",
    district: "Bangalore Urban",
    villages: ["Yelahanka", "Yeshwanthpur", "Hebbal", "Jalahalli"],
    population: 2500000
  },
  {
    id: 2,
    name: "Bangalore South",
    district: "Bangalore Urban",
    villages: ["Jaynagar", "JP Nagar", "Banashankari", "Uttarahalli"],
    population: 2200000
  },
  {
    id: 3,
    name: "Chennai Central",
    district: "Chennai",
    villages: ["T Nagar", "Mylapore", "Triplicane", "Egmore"],
    population: 1800000
  },
  {
    id: 4,
    name: "Mumbai South",
    district: "Mumbai City",
    villages: ["Colaba", "Nariman Point", "Churchgate", "Marine Lines"],
    population: 1500000
  }
];

export const dummyAsmData = {
  asmName: "John Doe",
  date: new Date().toISOString(),
metrics: {
  applications: 20,        // Applications
  pop: 20,                 // POP
  esign: 25,               // E-Sign
  calls: 40,               // Calls
  new_live_partners: 15,   // New Live Partners
  activations: 10,         // Activations
  sd_collection: 35000,    // SD Collection
  new_taluk: 3            // New Taluk
},
  zonalManager: dummyZonalManagers[1], // Priya Sharma (South zone)
  districts: dummyDistricts.filter(district => district.asmId === 2),
  taluks: dummyTaluks
};