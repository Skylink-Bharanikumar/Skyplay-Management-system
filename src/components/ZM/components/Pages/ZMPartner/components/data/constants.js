// Animation variants
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.08,
      ease: "easeOut",
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const cardVariants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  hover: {
    y: -2,
    transition: { duration: 0.2, ease: "easeOut" },
  },
};

export const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

export const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const textVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export const tabContentVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

// Demo data
export const demoZones = ["North Zone", "South Zone", "East Zone", "West Zone"];
export const demoStates = ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh"];
export const demoDistricts = {
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Trichy"],
  Kerala: ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur"],
  Karnataka: ["Bangalore", "Mysore", "Hubli", "Mangalore"],
  "Andhra Pradesh": ["Hyderabad", "Vishakhapatnam", "Vijayawada", "Guntur"],
};
export const demoTaluks = {
  Chennai: [
    "Central Chennai",
    "North Chennai",
    "South Chennai",
    "West Chennai",
  ],
  Coimbatore: ["Coimbatore North", "Coimbatore South", "Coimbatore West"],
  Madurai: ["Madurai Central", "Madurai South", "Madurai North"],
  Trichy: ["Trichy West", "Trichy East", "Trichy Central"],
  Thiruvananthapuram: ["Thiruvananthapuram", "Neyyattinkara", "Attingal"],
  Kochi: ["Kochi Central", "Kochi North", "Kochi South"],
  Kozhikode: ["Kozhikode Central", "Kozhikode South", "Kozhikode North"],
  Thrissur: ["Thrissur Central", "Thrissur West", "Thrissur East"],
  Bangalore: [
    "Bangalore North",
    "Bangalore South",
    "Bangalore East",
    "Bangalore West",
  ],
  Mysore: ["Mysore North", "Mysore South", "Mysore West"],
  Hubli: ["Hubli Central", "Hubli East", "Hubli West"],
  Mangalore: ["Mangalore North", "Mangalore South", "Mangalore Central"],
  Hyderabad: [
    "Hyderabad Central",
    "Hyderabad West",
    "Hyderabad East",
    "Hyderabad North",
  ],
  Vishakhapatnam: ["Vizag Central", "Vizag North", "Vizag South"],
  Vijayawada: ["Vijayawada Central", "Vijayawada West", "Vijayawada East"],
  Guntur: ["Guntur Central", "Guntur East", "Guntur West"],
};

export const demoASMs = [
  // North Zone - Tamil Nadu
  {
    id: "ASM001",
    name: "Rajesh Kumar",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Chennai",
    taluk: "Central Chennai",
  },
  {
    id: "ASM002",
    name: "Suresh Venkat",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Chennai",
    taluk: "North Chennai",
  },
  {
    id: "ASM003",
    name: "Priya Iyer",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Chennai",
    taluk: "South Chennai",
  },
  {
    id: "ASM004",
    name: "Karthik Balaji",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Coimbatore",
    taluk: "Coimbatore North",
  },
  {
    id: "ASM005",
    name: "Deepa Raman",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Coimbatore",
    taluk: "Coimbatore South",
  },
  {
    id: "ASM006",
    name: "Mohan Kumar",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Madurai",
    taluk: "Madurai Central",
  },
  {
    id: "ASM007",
    name: "Lakshmi S",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Madurai",
    taluk: "Madurai South",
  },
  {
    id: "ASM008",
    name: "Ravi Chandran",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Trichy",
    taluk: "Trichy West",
  },
  {
    id: "ASM009",
    name: "Geetha R",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Trichy",
    taluk: "Trichy East",
  },

  // South Zone - Kerala
  {
    id: "ASM010",
    name: "Priya Sharma",
    zone: "South Zone",
    state: "Kerala",
    district: "Thiruvananthapuram",
    taluk: "Thiruvananthapuram",
  },
  {
    id: "ASM011",
    name: "Anil Nair",
    zone: "South Zone",
    state: "Kerala",
    district: "Thiruvananthapuram",
    taluk: "Neyyattinkara",
  },
  {
    id: "ASM012",
    name: "Santhosh P",
    zone: "South Zone",
    state: "Kerala",
    district: "Kochi",
    taluk: "Kochi Central",
  },
  {
    id: "ASM013",
    name: "Meera Menon",
    zone: "South Zone",
    state: "Kerala",
    district: "Kochi",
    taluk: "Kochi North",
  },
  {
    id: "ASM014",
    name: "Rahul K",
    zone: "South Zone",
    state: "Kerala",
    district: "Kozhikode",
    taluk: "Kozhikode Central",
  },
  {
    id: "ASM015",
    name: "Anjali S",
    zone: "South Zone",
    state: "Kerala",
    district: "Kozhikode",
    taluk: "Kozhikode South",
  },
  {
    id: "ASM016",
    name: "Vikram N",
    zone: "South Zone",
    state: "Kerala",
    district: "Thrissur",
    taluk: "Thrissur Central",
  },
  {
    id: "ASM017",
    name: "Divya M",
    zone: "South Zone",
    state: "Kerala",
    district: "Thrissur",
    taluk: "Thrissur West",
  },

  // East Zone - Karnataka
  {
    id: "ASM018",
    name: "Arun Patel",
    zone: "East Zone",
    state: "Karnataka",
    district: "Bangalore",
    taluk: "Bangalore North",
  },
  {
    id: "ASM019",
    name: "Nisha Reddy",
    zone: "East Zone",
    state: "Karnataka",
    district: "Bangalore",
    taluk: "Bangalore South",
  },
  {
    id: "ASM020",
    name: "Praveen Kumar",
    zone: "East Zone",
    state: "Karnataka",
    district: "Bangalore",
    taluk: "Bangalore East",
  },
  {
    id: "ASM021",
    name: "Swathi G",
    zone: "East Zone",
    state: "Karnataka",
    district: "Bangalore",
    taluk: "Bangalore West",
  },
  {
    id: "ASM022",
    name: "Ramesh Hegde",
    zone: "East Zone",
    state: "Karnataka",
    district: "Mysore",
    taluk: "Mysore North",
  },
  {
    id: "ASM023",
    name: "Pooja S",
    zone: "East Zone",
    state: "Karnataka",
    district: "Mysore",
    taluk: "Mysore South",
  },
  {
    id: "ASM024",
    name: "Manjunath K",
    zone: "East Zone",
    state: "Karnataka",
    district: "Hubli",
    taluk: "Hubli Central",
  },
  {
    id: "ASM025",
    name: "Shilpa R",
    zone: "East Zone",
    state: "Karnataka",
    district: "Hubli",
    taluk: "Hubli East",
  },
  {
    id: "ASM026",
    name: "Vishwas M",
    zone: "East Zone",
    state: "Karnataka",
    district: "Mangalore",
    taluk: "Mangalore North",
  },
  {
    id: "ASM027",
    name: "Anita P",
    zone: "East Zone",
    state: "Karnataka",
    district: "Mangalore",
    taluk: "Mangalore South",
  },

  // West Zone - Andhra Pradesh
  {
    id: "ASM028",
    name: "Sneha Reddy",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Hyderabad",
    taluk: "Hyderabad Central",
  },
  {
    id: "ASM029",
    name: "Rajiv Verma",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Hyderabad",
    taluk: "Hyderabad West",
  },
  {
    id: "ASM030",
    name: "Kiran Kumar",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Hyderabad",
    taluk: "Hyderabad East",
  },
  {
    id: "ASM031",
    name: "Sunitha R",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Vishakhapatnam",
    taluk: "Vizag Central",
  },
  {
    id: "ASM032",
    name: "Srinivas Rao",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Vishakhapatnam",
    taluk: "Vizag North",
  },
  {
    id: "ASM033",
    name: "Madhavi L",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Vijayawada",
    taluk: "Vijayawada Central",
  },
  {
    id: "ASM034",
    name: "Pavan K",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Vijayawada",
    taluk: "Vijayawada West",
  },
  {
    id: "ASM035",
    name: "Latha S",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Guntur",
    taluk: "Guntur Central",
  },
  {
    id: "ASM036",
    name: "Harish V",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Guntur",
    taluk: "Guntur East",
  },

  // Additional ASMs for better coverage
  {
    id: "ASM037",
    name: "Aravind Joshi",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Chennai",
    taluk: "West Chennai",
  },
  {
    id: "ASM038",
    name: "Bhavana R",
    zone: "South Zone",
    state: "Kerala",
    district: "Kochi",
    taluk: "Kochi South",
  },
  {
    id: "ASM039",
    name: "Chandan M",
    zone: "East Zone",
    state: "Karnataka",
    district: "Mysore",
    taluk: "Mysore West",
  },
  {
    id: "ASM040",
    name: "Dinesh P",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Vishakhapatnam",
    taluk: "Vizag South",
  },
];

export const demoPartners = [
  {
    id: "P001",
    name: "Tech Solutions Inc",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Chennai",
    taluk: "Central Chennai",
    category: "primary",
    status: "active",
    totalAmount: 50000,
    amountPaid: 50000,
  },
  {
    id: "P002",
    name: "Global Enterprises",
    zone: "South Zone",
    state: "Kerala",
    district: "Thiruvananthapuram",
    taluk: "Thiruvananthapuram",
    category: "secondary",
    status: "active",
    totalAmount: 50000,
    amountPaid: 25000,
  },
  {
    id: "P003",
    name: "Innovate Corp",
    zone: "East Zone",
    state: "Karnataka",
    district: "Bangalore",
    taluk: "Bangalore North",
    category: "primary",
    status: "active",
    totalAmount: 50000,
    amountPaid: 50000,
  },
  {
    id: "P004",
    name: "Future Systems",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Hyderabad",
    taluk: "Hyderabad Central",
    category: "trial",
    status: "active",
    totalAmount: 50000,
    amountPaid: 10000,
  },
  {
    id: "P005",
    name: "Smart Solutions",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Coimbatore",
    taluk: "Coimbatore North",
    category: "secondary",
    status: "active",
    totalAmount: 50000,
    amountPaid: 25000,
  },
  {
    id: "P006",
    name: "Digital Innovations",
    zone: "South Zone",
    state: "Kerala",
    district: "Kochi",
    taluk: "Kochi Central",
    category: "primary",
    status: "active",
    totalAmount: 50000,
    amountPaid: 50000,
  },
  {
    id: "P007",
    name: "NextGen Tech",
    zone: "East Zone",
    state: "Karnataka",
    district: "Mysore",
    taluk: "Mysore North",
    category: "trial",
    status: "active",
    totalAmount: 50000,
    amountPaid: 15000,
  },
  {
    id: "P008",
    name: "Cloud Systems",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Vishakhapatnam",
    taluk: "Vizag Central",
    category: "secondary",
    status: "active",
    totalAmount: 50000,
    amountPaid: 30000,
  },
  {
    id: "P009",
    name: "Data Dynamics",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Madurai",
    taluk: "Madurai Central",
    category: "primary",
    status: "active",
    totalAmount: 50000,
    amountPaid: 50000,
  },
  {
    id: "P010",
    name: "AI Ventures",
    zone: "South Zone",
    state: "Kerala",
    district: "Kozhikode",
    taluk: "Kozhikode Central",
    category: "trial",
    status: "inactive",
    totalAmount: 50000,
    amountPaid: 5000,
  },
];

export const demoAssignments = [
  {
    id: "A001",
    asmId: "ASM001",
    partnerId: "P001",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Chennai",
    taluk: "Central Chennai",
    asmName: "Rajesh Kumar",
    partnerName: "Tech Solutions Inc",
  },
  {
    id: "A002",
    asmId: "ASM018",
    partnerId: "P003",
    zone: "East Zone",
    state: "Karnataka",
    district: "Bangalore",
    taluk: "Bangalore North",
    asmName: "Arun Patel",
    partnerName: "Innovate Corp",
  },
  {
    id: "A003",
    asmId: "ASM010",
    partnerId: "P002",
    zone: "South Zone",
    state: "Kerala",
    district: "Thiruvananthapuram",
    taluk: "Thiruvananthapuram",
    asmName: "Priya Sharma",
    partnerName: "Global Enterprises",
  },
  {
    id: "A004",
    asmId: "ASM028",
    partnerId: "P004",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Hyderabad",
    taluk: "Hyderabad Central",
    asmName: "Sneha Reddy",
    partnerName: "Future Systems",
  },
  {
    id: "A005",
    asmId: "ASM004",
    partnerId: "P005",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Coimbatore",
    taluk: "Coimbatore North",
    asmName: "Karthik Balaji",
    partnerName: "Smart Solutions",
  },
  {
    id: "A006",
    asmId: "ASM012",
    partnerId: "P006",
    zone: "South Zone",
    state: "Kerala",
    district: "Kochi",
    taluk: "Kochi Central",
    asmName: "Santhosh P",
    partnerName: "Digital Innovations",
  },
  {
    id: "A007",
    asmId: "ASM022",
    partnerId: "P007",
    zone: "East Zone",
    state: "Karnataka",
    district: "Mysore",
    taluk: "Mysore North",
    asmName: "Ramesh Hegde",
    partnerName: "NextGen Tech",
  },
  {
    id: "A008",
    asmId: "ASM031",
    partnerId: "P008",
    zone: "West Zone",
    state: "Andhra Pradesh",
    district: "Vishakhapatnam",
    taluk: "Vizag Central",
    asmName: "Sunitha R",
    partnerName: "Cloud Systems",
  },
  {
    id: "A009",
    asmId: "ASM006",
    partnerId: "P009",
    zone: "North Zone",
    state: "Tamil Nadu",
    district: "Madurai",
    taluk: "Madurai Central",
    asmName: "Mohan Kumar",
    partnerName: "Data Dynamics",
  },
];

// Category configuration
export const categoryConfig = {
  primary: {
    label: "Primary",
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    description: "Paid ≥ Total Amount"
  },
  secondary: {
    label: "Secondary",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    description: "Paid ≥ 50% of Total"
  },
  trial: {
    label: "Trial",
    color: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    description: "Paid < 50% of Total"
  }
};

// Status configuration
export const statusConfig = {
  active: {
    label: "Active",
    color: "text-green-600",
    bgColor: "bg-green-50",
    dotColor: "bg-green-500"
  },
  inactive: {
    label: "Inactive",
    color: "text-gray-600",
    bgColor: "bg-gray-50",
    dotColor: "bg-gray-500"
  }
};

// Helper functions
export const calculateCategory = (totalAmount, amountPaid) => {
  if (!totalAmount || !amountPaid) return "trial";

  const total = parseFloat(totalAmount);
  const paid = parseFloat(amountPaid);

  if (paid >= total) return "primary";
  if (paid >= total * 0.5) return "secondary";
  return "trial";
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

export const getFilteredData = (data, filters) => {
  return data.filter(item =>
    (!filters.zone || item.zone === filters.zone) &&
    (!filters.state || item.state === filters.state) &&
    (!filters.district || item.district === filters.district) &&
    (!filters.taluk || item.taluk === filters.taluk) &&
    (!filters.asm || item.asmId === filters.asm)
  );
};