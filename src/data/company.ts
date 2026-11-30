export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface Director {
  name: string;
  role: string;
  bio: string;
  focus: string;
  initials: string;
  phone?: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  highlight?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  benefits: string[];
  capabilities: string[];
  fleetFit: string;
  iconName:
    | "Users"
    | "Building2"
    | "Car"
    | "Layers"
    | "CalendarCheck"
    | "Plane"
    | "PhoneCall"
    | "Crown"
    | "Bus";
}

export interface FleetCategory {
  id: string;
  name: string;
  seating: string;
  tier: string;
  description: string;
  useCases: string[];
  highlights: string[];
  image: string;
}

export interface ClientItem {
  name: string;
  sector: "IT & Technology" | "Healthcare & Lifesciences" | "BFSI & Consulting" | "Manufacturing & Industrial" | "Government & Public Sector" | "Mobility & Enterprise";
  accent: string;
}

export const COMPANY = {
  name: "JSR Travels Pvt. Ltd.",
  shortName: "JSR Travels",
  tagline: "SMILE WITH EVERY MILE",
  positioning:
    "A trusted corporate mobility and employee transportation partner delivering technology-enabled, safe, reliable, and scalable transportation solutions for modern enterprises.",
  established: 2018,
  cin: "U63090TZ2020PTC034236",
  phone: "+91 73736 49991",
  phoneHref: "tel:+917373649991",
  secondaryPhone: "+91 95669 89601",
  whatsappHref:
    "https://wa.me/917373649991?text=Hello%20JSR%20Travels%2C%20we%20would%20like%20to%20discuss%20corporate%20mobility%20requirements.",
  email: "accounts@jsrtravels.com",
  website: "https://www.jsrtravels.com",
  address: {
    line1: "Ground Floor, 7/111, Keeranatham Pudhu Road,",
    line2: "Keeranatham, Coimbatore,",
    region: "Tamil Nadu – 641035, India.",
    full: "Ground Floor, 7/111, Keeranatham Pudhu Road, Keeranatham, Coimbatore, Tamil Nadu – 641035, India.",
    officeArea: "5,500 sq. ft. well-furnished corporate operations hub in Saravanampatti / Keeranatham",
  },
  locations: [
    {
      city: "Coimbatore",
      role: "Corporate Headquarters & Command Hub",
      description:
        "5,500 sq. ft. central operations facility, 24/7 transport desk, compliance audit unit, and primary IT/manufacturing corridor coverage.",
    },
    {
      city: "Chennai",
      role: "Regional Enterprise Hub",
      description:
        "Supporting large-scale IT parks, OMR/Siruseri tech corridors, BFSI campuses, and automotive/manufacturing units.",
    },
    {
      city: "Bengaluru",
      role: "Tech Corridor Operations",
      description:
        "24/7 shift-synchronized employee transportation and dedicated fleet operations for global technology and BPO campuses.",
    },
    {
      city: "Hyderabad",
      role: "South India Expansion Hub",
      description:
        "Enterprise staff transport, executive car rentals, and technology-monitored commute solutions across major IT & pharma zones.",
    },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Fleet", href: "/fleet" },
  { label: "Clients", href: "/clients" },
  { label: "Safety & Tech", href: "/safety-technology" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact", href: "/contact" },
];

export const KEY_STATS: StatItem[] = [
  {
    value: 1400,
    suffix: "+",
    label: "Vehicles in Operations",
    detail: "Own-cum-driver & dedicated corporate fleet across categories",
  },
  {
    value: 40,
    suffix: "+",
    label: "Corporate Locations",
    detail: "Active enterprise campuses served across South India",
  },
  {
    value: 18,
    suffix: "+",
    label: "Years Leadership Experience",
    detail: "Combined industry expertise among founders & directors",
  },
  {
    value: 600,
    suffix: "+",
    label: "Trained Chauffeurs",
    detail: "Background-verified, safety-briefed & uniformed drivers",
  },
  {
    value: 95,
    suffix: "%+",
    label: "On-Time Arrival (OTA)",
    detail: "Monitored daily against strict client SLA benchmarks",
  },
  {
    value: 5500,
    suffix: " sq.ft",
    label: "Operations Headquarters",
    detail: "Dedicated corporate command & management office in Coimbatore",
  },
];

export const DIRECTORS: Director[] = [
  {
    name: "Mr. Ashokbabu A",
    role: "Director",
    initials: "AA",
    focus: "Enterprise Strategy & Client Governance",
    bio: "Brings deep operational leadership in corporate employee transportation, enterprise SLA governance, and multi-city fleet scaling across South India.",
  },
  {
    name: "Mr. Siva R",
    role: "Director",
    initials: "SR",
    phone: "+91 95669 89601",
    focus: "Operations, Compliance & Fleet Readiness",
    bio: "Leads ground operations, statutory compliance, driver induction programs, and 24/7 site management across Coimbatore, Chennai, Bengaluru, and Hyderabad.",
  },
  {
    name: "Mr. Rajeshkumar R",
    role: "Director",
    initials: "RR",
    phone: "+91 73736 49991",
    focus: "Business Development & Technology Integration",
    bio: "Drives enterprise partnerships, digital trip-sheet & IVMS adoption, and sustainable fleet expansion including EV and CNG deployments.",
  },
];

export const ORG_STRUCTURE = [
  {
    tier: "Executive Leadership",
    roles: ["Founders / Directors"],
  },
  {
    tier: "Functional Departments",
    roles: [
      "HR & Statutory (In-House Audit Team)",
      "General Manager",
      "Finance Department (Accounts & Audit)",
    ],
  },
  {
    tier: "Operations Management",
    roles: ["Asst. General Manager", "Senior Manager", "Key Account Manager", "Operation Manager"],
  },
  {
    tier: "Site & Compliance Execution",
    roles: [
      "Site In-Charge & Supervisors",
      "Site Manager & Trackers",
      "Compliance In-Charge & Supervisors",
    ],
  },
];

export const MILESTONES: Milestone[] = [
  {
    year: "2018",
    title: "Foundation & First Fleet",
    description:
      "Established JSR Travels in Coimbatore with 10 associates and 10 fully owned vehicles, built on an own-cum-driver model with zero sub-vendor dependency.",
    highlight: "Year of Commencement",
  },
  {
    year: "2020",
    title: "Private Limited Incorporation & 24/7 Support",
    description:
      "Incorporated as JSR Travels Pvt. Ltd., expanding enterprise client partnerships with round-the-clock emergency support and technology-assisted dispatch.",
    highlight: "Private Limited Firm",
  },
  {
    year: "2022",
    title: "Multi-City Scaling & Service Recognition",
    description:
      "Recognized for service excellence while scaling to 200+ fleet vehicles and 12+ enterprise clients across IT, BPO, and manufacturing sectors.",
    highlight: "Award Recognition",
  },
  {
    year: "2023",
    title: "Female Driver Initiative & New Own Fleet",
    description:
      "Introduced brand-new owned vehicles and launched our Female Driver initiative to strengthen inclusive, safe employee transportation.",
    highlight: "Inclusive Mobility",
  },
  {
    year: "2024",
    title: "ISO Certification & Tempo Traveller Expansion",
    description:
      "Achieved ISO certification and added 20 brand-new owned Tempo Travellers to serve high-capacity corporate campus and group commute demand.",
    highlight: "ISO Certified",
  },
  {
    year: "Present",
    title: "1,400+ Vehicles Across 40+ Corporate Locations",
    description:
      "Operating 1,400+ vehicles across Chennai, Coimbatore, Bengaluru, and Hyderabad from a 5,500 sq. ft. operations hub with 100% mobile-app transparency and EV/CNG deployment.",
    highlight: "South India Enterprise Scale",
  },
];

export const CORE_VALUES = [
  {
    title: "Safety First",
    description:
      "Daily breathalyzer checks, pre-trip briefings, Suraksha induction, and IVMS camera monitoring for every commute.",
  },
  {
    title: "Operational Reliability",
    description:
      "Committed to 95%+ On-Time Arrival (OTA) and 100% On-Time Departure (OTD) across 24/7 shift schedules.",
  },
  {
    title: "Inclusive & Caring",
    description:
      "Empowering female chauffeurs, regular driver welfare & recognition programs, and respectful passenger hospitality.",
  },
  {
    title: "Financial & Statutory Integrity",
    description:
      "On-time weekly, fortnightly, and monthly driver settlements independent of client invoice cycles, backed by full statutory compliance.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "employee-transportation",
    title: "Employee Transportation Solutions (ETS)",
    shortTitle: "Employee Transportation",
    tagline: "24/7 shift-synchronized home-to-office commutes",
    description:
      "End-to-end daily employee pick-up and drop-off programs engineered for IT, ITES, BPO, and manufacturing shifts with customized routing based on employee residential clusters.",
    benefits: [
      "95%+ OTA & 100% OTD SLA tracking",
      "Customized residential cluster routing",
      "24/7 coverage including night shifts & weekends",
      "Monthly & quarterly KPI review governance",
    ],
    capabilities: [
      "100% digital trip sheets & mobile app reporting",
      "Dedicated site supervisors & QRT surprise audit vehicle",
      "Female driver options & late-night escort protocols",
    ],
    fleetFit: "Hatchbacks, Sedans, SUVs/MUVs, 12-Seaters & Tempo Travellers",
    iconName: "Users",
  },
  {
    id: "corporate-transportation",
    title: "Corporate Transportation",
    shortTitle: "Corporate Transport",
    tagline: "Reliable business travel for meetings & campus shuttles",
    description:
      "Punctual, executive-grade transportation for inter-office transfers, client visits, leadership travel, and daily corporate campus shuttles.",
    benefits: [
      "Uniformed, etiquette-trained chauffeurs",
      "Zero sub-vendor own-cum-driver accountability",
      "Centralized transport desk coordination",
    ],
    capabilities: [
      "Real-time GPS tracking & live trip visibility",
      "Flexible ad-hoc and scheduled campus shuttles",
      "Consolidated corporate billing & audit trails",
    ],
    fleetFit: "Sedans, Luxury Sedans, SUVs/MUVs & Executive Coaches",
    iconName: "Building2",
  },
  {
    id: "corporate-car-rental",
    title: "Corporate Car Rental",
    shortTitle: "Corporate Car Rental",
    tagline: "Short-term & long-term executive vehicle rentals",
    description:
      "Flexible corporate car rental packages tailored for visiting executives, project teams, and long-term departmental mobility requirements.",
    benefits: [
      "Transparent corporate rate cards",
      "Well-maintained, sanitized late-model vehicles",
      "Instant replacement vehicle assurance",
    ],
    capabilities: [
      "Technology-enabled booking & dispatch support",
      "Multi-city availability across South India hubs",
      "24/7 roadside & operations desk assistance",
    ],
    fleetFit: "Hatchbacks, Sedans, Luxury Sedans & SUVs/MUVs",
    iconName: "Car",
  },
  {
    id: "dedicated-fleet-management",
    title: "Dedicated Fleet Management",
    shortTitle: "Dedicated Fleet",
    tagline: "Exclusive vehicles & on-site teams tailored to your enterprise",
    description:
      "Custom-allocated fleets with dedicated vehicles, on-site coordinators, trackers, and compliance supervisors exclusively serving your corporate campus.",
    benefits: [
      "Exclusive fleet availability during peak shifts",
      "Dedicated Key Account Manager & Site In-Charge",
      "Full statutory & compliance document management",
    ],
    capabilities: [
      "Custom shift-roster optimization",
      "Preventive maintenance & daily vehicle inspections",
      "In-house audit team & daily MIS reporting",
    ],
    fleetFit: "Full 4-Seater to 50-Seater Custom Fleet Mix",
    iconName: "Layers",
  },
  {
    id: "corporate-event-transportation",
    title: "Corporate Event Transportation",
    shortTitle: "Corporate Events",
    tagline: "Seamless group & VIP logistics for conferences and offsites",
    description:
      "Coordinated fleet deployment for corporate conferences, townhalls, annual summits, client delegations, and multi-venue enterprise events.",
    benefits: [
      "Synchronized multi-vehicle arrival & departure",
      "On-ground marshals & dispatch supervisors",
      "VIP & delegate hospitality standards",
    ],
    capabilities: [
      "Scalable mix of luxury sedans, Tempo Travellers & coaches",
      "Dedicated event transport control desk",
      "Real-time flight & schedule coordination",
    ],
    fleetFit: "Luxury Sedans, SUVs, Tempo Travellers & Luxury Coaches",
    iconName: "CalendarCheck",
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers",
    shortTitle: "Airport Transfers",
    tagline: "Punctual executive airport pick-ups and drop-offs",
    description:
      "Dependable, flight-tracked airport transfer services for corporate leadership, international guests, and business travelers across South India.",
    benefits: [
      "Proactive buffer scheduling for zero-wait pickups",
      "Professional chauffeur meet-and-greet standards",
      "24/7 dispatch & live status updates",
    ],
    capabilities: [
      "GPS-tracked airport routes in Chennai, Bengaluru, Hyderabad & Coimbatore",
      "Luggage-friendly SUVs, sedans & executive vans",
      "Corporate-billed e-trip sheets",
    ],
    fleetFit: "Sedans, Luxury Sedans & Executive SUVs/MUVs",
    iconName: "Plane",
  },
  {
    id: "cabs-on-call",
    title: "Cabs on Call",
    shortTitle: "Cabs on Call",
    tagline: "24/7 on-demand corporate & individual dispatch",
    description:
      "Round-the-clock on-demand cab availability for unscheduled business travel, late-night office departures, and urgent departmental trips.",
    benefits: [
      "24/7 availability with rapid dispatch",
      "Competitive, transparent corporate pricing",
      "Verified drivers & GPS-monitored rides",
    ],
    capabilities: [
      "Centralized 24/7 booking & support desk",
      "Digital trip confirmation & e-billing",
      "Multiple vehicle tiers subject to availability",
    ],
    fleetFit: "Hatchbacks, Sedans & SUVs/MUVs",
    iconName: "PhoneCall",
  },
  {
    id: "luxury-car-rental",
    title: "Premium & Luxury Car Rental",
    shortTitle: "Luxury Car Rental",
    tagline: "Executive-class comfort for leadership & VIP guests",
    description:
      "High-end executive vehicles driven by senior, hospitality-trained chauffeurs for CXO commutes, board visits, and diplomatic or VIP hospitality.",
    benefits: [
      "Immaculate vehicle presentation & cabin comfort",
      "Discreet, senior-tier uniformed chauffeurs",
      "Priority dispatch & white-glove coordination",
    ],
    fleetFit: "Luxury Sedans & Premium Executive SUVs",
    capabilities: [
      "Custom itinerary & full-day standby packages",
      "Strict pre-trip detailing & safety checks",
      "Dedicated executive concierge desk",
    ],
    iconName: "Crown",
  },
  {
    id: "group-transportation",
    title: "Group Transportation",
    shortTitle: "Group Transport",
    tagline: "High-capacity campus shuttles & team travel (12 to 50 seaters)",
    description:
      "Efficient, comfortable group mobility solutions for large shift batches, industrial plant commutes, training cohorts, and corporate team outings.",
    benefits: [
      "Cost-effective per-seat corporate commute",
      "Reduced campus traffic & carbon footprint",
      "Owned Tempo Travellers & high-capacity coaches",
    ],
    capabilities: [
      "Fixed-route shuttle scheduling & live tracking",
      "12-seaters, Tempo Travellers & Luxury Coaches",
      "Strict adherence to speed & safety compliance",
    ],
    fleetFit: "12-Seater Vehicles, Tempo Travellers & Luxury Coaches (up to 50-seaters)",
    iconName: "Bus",
  },
];

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: "hatchbacks",
    name: "Hatchbacks",
    seating: "Up to 4 Passengers",
    tier: "Economy & Agile Commute",
    description:
      "Fuel-efficient, nimble city vehicles ideal for individual or small-group daily employee commutes and narrow residential pickup lanes.",
    useCases: ["Daily IT/BPO shift pickups", "Single/dual-rider urban routes", "Cabs on call"],
    highlights: ["GPS & IVMS equipped", "Air-conditioned cabins", "EV & CNG options available"],
    image: "/images/hero-fleet.jpg",
  },
  {
    id: "sedans",
    name: "Sedans",
    seating: "Up to 4 Passengers",
    tier: "Standard Corporate",
    description:
      "Comfortable, spacious corporate sedans suited for daily employee transportation, business meetings, and city-to-city corporate travel.",
    useCases: ["Executive & manager commutes", "Airport transfers", "Client & vendor visits"],
    highlights: ["Spacious luggage capacity", "Daily sanitized interiors", "Digital trip-sheet enabled"],
    image: "/images/executive-chauffeur.jpg",
  },
  {
    id: "luxury-sedans",
    name: "Luxury Sedans",
    seating: "Up to 4 Passengers",
    tier: "Executive & VIP",
    description:
      "Premium executive sedans reserved for CXOs, visiting directors, board members, and high-priority corporate hospitality.",
    useCases: ["CXO & leadership travel", "VIP airport receptions", "Corporate summits"],
    highlights: ["Senior hospitality chauffeurs", "White-glove presentation", "Priority dispatch"],
    image: "/images/executive-chauffeur.jpg",
  },
  {
    id: "suvs-muvs",
    name: "SUVs & MUVs",
    seating: "6 to 7 Passengers",
    tier: "Multi-Utility & Highway",
    description:
      "High-comfort multi-utility vehicles built for group employee routing, outstation plant visits, and executive team travel.",
    useCases: ["Multi-employee shift clusters", "Inter-city plant & campus visits", "Airport group transfers"],
    highlights: ["Generous legroom & luggage space", "Long-distance ride stability", "24/7 GPS telemetry"],
    image: "/images/ev-sustainability.jpg",
  },
  {
    id: "12-seater",
    name: "12-Seater Vehicles",
    seating: "Up to 12 Passengers",
    tier: "Mid-Capacity Shuttle",
    description:
      "Efficient mid-size passenger vans bridging the gap between sedans and large coaches for dense residential commute corridors.",
    useCases: ["Clustered campus shuttles", "Project team commutes", "Training batch transport"],
    highlights: ["High route efficiency", "Dedicated corridor scheduling", "Daily safety briefings"],
    image: "/images/hero-fleet.jpg",
  },
  {
    id: "tempo-travellers",
    name: "Tempo Travellers",
    seating: "12 to 26 Passengers",
    tier: "High-Capacity Campus Fleet",
    description:
      "Company-owned fleet of modern Tempo Travellers engineered for high-volume staff transportation, corporate offsites, and shift shuttles.",
    useCases: ["Large IT & BPO shift batches", "Manufacturing plant commutes", "Corporate offsites"],
    highlights: ["20+ owned Tempo Travellers added in 2024", "Ergonomic push-back seating", "IVMS speed & harsh-braking alerts"],
    image: "/images/ev-sustainability.jpg",
  },
  {
    id: "luxury-coaches",
    name: "Luxury Coaches",
    seating: "Up to 50 Passengers",
    tier: "Enterprise Mass Transit",
    description:
      "Full-size corporate coaches for large-scale industrial workforces, tech park feeder shuttles, and major corporate events.",
    useCases: ["Industrial & manufacturing shifts", "Tech park mass shuttles", "Large conference logistics"],
    highlights: ["4-seater to 50-seater spectrum", "Strict statutory compliance", "Scheduled preventive maintenance"],
    image: "/images/hero-fleet.jpg",
  },
];

export const CORPORATE_CLIENTS: ClientItem[] = [
  // Page 9 of PDF
  { name: "Access Healthcare", sector: "Healthcare & Lifesciences", accent: "#E11D48" },
  { name: "Stanza Living", sector: "Mobility & Enterprise", accent: "#0D9488" },
  { name: "Rndsoft", sector: "IT & Technology", accent: "#0284C7" },
  { name: "Kama Ayurveda", sector: "Manufacturing & Industrial", accent: "#854D0E" },
  { name: "Qway Technologies", sector: "IT & Technology", accent: "#DC2626" },
  { name: "Ford", sector: "Manufacturing & Industrial", accent: "#1E3A8A" },
  { name: "Avantor", sector: "Healthcare & Lifesciences", accent: "#0284C7" },
  { name: "Visionet", sector: "IT & Technology", accent: "#1E293B" },
  { name: "ValueMomentum", sector: "IT & Technology", accent: "#DC2626" },
  { name: "MoveInSync", sector: "Mobility & Enterprise", accent: "#16A34A" },
  { name: "NTT DATA", sector: "IT & Technology", accent: "#2563EB" },
  { name: "Patra", sector: "BFSI & Consulting", accent: "#111827" },
  // Page 10 of PDF
  { name: "Infosys", sector: "IT & Technology", accent: "#0284C7" },
  { name: "Park Layer", sector: "IT & Technology", accent: "#65A30D" },
  { name: "RMADE", sector: "Manufacturing & Industrial", accent: "#0284C7" },
  { name: "Tamil Nadu Electricity Board (TNEB)", sector: "Government & Public Sector", accent: "#1E293B" },
  { name: "Frontline Recruitment Pvt. Ltd.", sector: "BFSI & Consulting", accent: "#15803D" },
  { name: "Saint-Gobain", sector: "Manufacturing & Industrial", accent: "#1D4ED8" },
  { name: "Sagility", sector: "Healthcare & Lifesciences", accent: "#0F172A" },
  { name: "Digit7", sector: "IT & Technology", accent: "#DB2777" },
  { name: "Expleo", sector: "IT & Technology", accent: "#6D28D9" },
  { name: "InfoVision", sector: "IT & Technology", accent: "#991B1B" },
  { name: "EqualizeRCM", sector: "Healthcare & Lifesciences", accent: "#0284C7" },
  { name: "Vista", sector: "IT & Technology", accent: "#1E1B4B" },
  // Page 11 of PDF
  { name: "SIDBI", sector: "Government & Public Sector", accent: "#0284C7" },
  { name: "GeBBS Healthcare Solutions", sector: "Healthcare & Lifesciences", accent: "#0369A1" },
  { name: "BNP Paribas", sector: "BFSI & Consulting", accent: "#059669" },
  { name: "Adecco", sector: "BFSI & Consulting", accent: "#DC2626" },
  { name: "Bonfring Technology Solutions", sector: "IT & Technology", accent: "#0284C7" },
  { name: "Shasha Consulting Inc.", sector: "BFSI & Consulting", accent: "#334155" },
  { name: "zingbus", sector: "Mobility & Enterprise", accent: "#7C3AED" },
  { name: "Akkodis", sector: "IT & Technology", accent: "#CA8A04" },
  { name: "Nielsen", sector: "BFSI & Consulting", accent: "#1E293B" },
  { name: "Pontoon", sector: "BFSI & Consulting", accent: "#0F172A" },
  { name: "GBS", sector: "BFSI & Consulting", accent: "#0284C7" },
  { name: "Acidus", sector: "IT & Technology", accent: "#0284C7" },
  { name: "Konnecting Tree", sector: "BFSI & Consulting", accent: "#B45309" },
  { name: "Janyu Tech", sector: "IT & Technology", accent: "#1D4ED8" },
  { name: "Startek", sector: "IT & Technology", accent: "#E11D48" },
  { name: "Whizlabs", sector: "IT & Technology", accent: "#EA580C" },
];

export const OUR_GOALS = [
  {
    title: "Safety & Punctuality First",
    description:
      "Ensure every employee and associate is driven to office with uncompromising safety and punctuality.",
  },
  {
    title: "Weekly Driver Safety & Timing Sessions",
    description:
      "Schedule weekly sessions with drivers focused on road safety discipline and strict shift timings.",
  },
  {
    title: "100% Mobile App Deployment",
    description:
      "Full mobile application deployment across the fleet with adequate hands-on training for all drivers.",
  },
  {
    title: "Rewards & Recognition Program",
    description:
      "Conduct periodic Rewards and Recognition programs for high-performing drivers and site supervisors.",
  },
  {
    title: "Dedicated QRT Audit Vehicle",
    description:
      "Deploy a dedicated Quick Response Team (QRT) vehicle for surprise inspections at client locations.",
  },
  {
    title: "Client-Required OTA & OTD",
    description:
      "Consistently achieve client-mandated On-Time Arrival (OTA) and On-Time Departure (OTD) benchmarks.",
  },
];

export const COMPLIANCE_STATUTORY = [
  {
    title: "Induction Data Analysis",
    description:
      "New vehicle and driver induction details are monitored as and when induction takes place, with data analysis tailored to client requirements.",
  },
  {
    title: "95%+ OTA & 100% OTD Daily Monitoring",
    description:
      "Every vehicle is monitored scrupulously on a daily basis across all sites to achieve 95%+ On-Time Arrival and 100% On-Time Departure.",
  },
  {
    title: "Vehicle Compliance Documents",
    description:
      "All vehicle statutory and compliance documents are closely tracked and updated proactively as and when required.",
  },
  {
    title: "Active Trip GPS Tracking",
    description:
      "Vehicles are continuously monitored through a real-time GPS tracking system while performing every corporate trip.",
  },
  {
    title: "Pre-Trip Safety & Traffic Briefings",
    description:
      "Drivers receive mandatory briefings on safety protocols and traffic rules before any vehicle starts performing trips.",
  },
  {
    title: "Daily Trip Sheet Analysis & Submission",
    description:
      "Trip sheets are collected, analyzed, and submitted to corporate clients on a daily basis for complete audit transparency.",
  },
];

export const SAFETY_INITIATIVES = [
  {
    title: "Suraksha Induction & Refresher Training",
    detail:
      "For new joinees: theory on safety rules & road signs, practical assessment training once every 6 months, and annual refresher training on all safety topics.",
    cadence: "Onboarding • 6 Months • Annual",
  },
  {
    title: "Daily Safety Briefings & Stop-Work Policy",
    detail:
      "Daily pre-trip briefing on road safety and seat belt policy, plus emergency evacuation training elucidating our strict stop-work policy.",
    cadence: "Daily Pre-Trip",
  },
  {
    title: "Daily Breathalyzer Monitoring",
    detail:
      "All drivers and supervisors are screened with breathalyzer monitoring on a daily basis before duty.",
    cadence: "Daily Screening",
  },
  {
    title: "Route Diversion Mock Drills & Certified Training",
    detail:
      "Mock drills on route diversion alongside periodical safety training conducted by certified trainers.",
    cadence: "Periodical Drills",
  },
  {
    title: "Quarterly POSH Training",
    detail:
      "Mandatory Prevention of Sexual Harassment (POSH) training delivered to all drivers and supervisors on a quarterly basis.",
    cadence: "Quarterly",
  },
  {
    title: "Driver Background Verification",
    detail:
      "Comprehensive identity, license, and background verification conducted on drivers to meet corporate safety and compliance standards.",
    cadence: "Pre-Onboarding",
  },
  {
    title: "Female Driver Initiatives",
    detail:
      "Trained female chauffeurs appointed to strengthen inclusive, safe corporate employee commuting.",
    cadence: "Active Fleet Program",
  },
  {
    title: "Vehicle Inspections & Compliance Audits",
    detail:
      "Daily vehicle health checks, sanitization, and continuous monitoring of statutory & compliance documents.",
    cadence: "Daily & Continuous",
  },
];

export const TECH_INITIATIVES = [
  {
    title: "Info Track: Attic IVMS Telemetry",
    detail:
      "In-Vehicle Monitoring System (IVMS) tracking vehicle speed levels, harsh braking, excessive acceleration, idle time, lane-to-lane shifting, and sharp cutting.",
  },
  {
    title: "Camera-Based Driver Behavior Monitoring",
    detail:
      "Camera-fitted vehicles ensure driver alertness on duty, sending live video and warning signals to the transport desk on yawning, frequent eye blinking, or drinking water while driving.",
  },
  {
    title: "Real-Time GPS Vehicle Tracking",
    detail:
      "Live location visibility for every active trip, ensuring transparency and safety for both employees and enterprise transport desks.",
  },
  {
    title: "100% Mobile App & Digital Trip Sheets",
    detail:
      "Paperless digital trip-sheet collection, analysis, and daily submission to enterprise clients.",
  },
  {
    title: "Centralized Transport Monitoring & QRT",
    detail:
      "24/7 centralized command desk supported by a dedicated Quick Response Team (QRT) vehicle for surprise site audits.",
  },
  {
    title: "Shift Scheduling & Operational Reporting",
    detail:
      "Automated route coordination synchronized with IT/BPO shift rosters plus daily, monthly, and quarterly SLA reporting.",
  },
];

export const SUSTAINABILITY_PILLARS = [
  {
    title: "Electric Vehicle (EV) Deployment",
    description:
      "Active deployment of electric sedans and zero-tailpipe-emission fleet options as part of JSR's Go Green initiative for corporate campuses.",
    tag: "Zero Tailpipe Emission",
  },
  {
    title: "CNG Vehicle Deployment",
    description:
      "Clean-fuel Compressed Natural Gas (CNG) vehicles integrated into daily employee transport operations to lower particulate emissions.",
    tag: "Clean Fuel Fleet",
  },
  {
    title: "Optimized Route Planning",
    description:
      "Residential-cluster route optimization and high-capacity shuttle consolidation (12-seaters to 50-seaters) to minimize redundant vehicle kilometers.",
    tag: "Route Efficiency",
  },
  {
    title: "Reduced Vehicle Idle Time",
    description:
      "IVMS idle-time telemetry paired with eco-driving training to eliminate unnecessary engine idling at pickup points and campus gates.",
    tag: "Telemetry-Backed",
  },
  {
    title: "Fuel-Efficient Fleet Maintenance",
    description:
      "Preventive maintenance schedules, tire-pressure checks, and regular servicing to keep every vehicle operating at peak fuel efficiency.",
    tag: "Preventive Care",
  },
  {
    title: "Responsible Driver Training",
    description:
      "Periodic driver coaching on smooth acceleration, steady cruising, and eco-friendly route adherence.",
    tag: "Eco-Driving Culture",
  },
];

export const ENQUIRY_CATEGORIES = [
  "Corporate Employee Transportation",
  "Corporate Fleet Requirements",
  "Corporate Car Rental",
  "Airport Transportation",
  "Vehicle Attachment / Vendor Partnership",
  "Careers",
  "General Enquiries",
] as const;

export interface FaqItem {
  question: string;
  answer: string;
  tag: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    tag: "Affordable Rental",
    question: "What are the cheapest car rental services in Coimbatore?",
    answer:
      "For travelers and organizations looking for the cheapest car rental services in Coimbatore without compromising safety or vehicle hygiene, economy hatchbacks and standard corporate sedans offer the best value. At JSR Travels Pvt. Ltd., our hatchback and sedan rental packages feature transparent rate cards, zero sub-vendor markups, and well-maintained, sanitized vehicles operating from our Coimbatore hub. Call +91 73736 49991 or submit an enquiry for an affordable short-term or long-term quote.",
  },
  {
    tag: "Chauffeur Driven",
    question: "How does car rental in Coimbatore with driver work?",
    answer:
      "JSR Travels provides 24/7 car rental in Coimbatore with driver across hatchbacks, sedans, luxury sedans, SUVs, Tempo Travellers, and coaches. Built on an own-cum-driver model since 2018, every vehicle is paired with a uniformed, background-verified, Suraksha-trained chauffeur who undergoes daily breathalyzer screening and quarterly POSH training. Trips include real-time GPS and IVMS monitoring plus digital trip sheets for airport transfers, daily office commutes, outstation visits, and corporate travel.",
  },
  {
    tag: "Pricing Comparison",
    question:
      "What determines self drive rental cars in Coimbatore price compared to chauffeur-driven cabs?",
    answer:
      "When comparing self drive rental cars in Coimbatore price against chauffeur-driven rentals, self-drive rates typically factor in base rental duration, refundable security deposits, mileage caps, fuel, and renter liability for tolls or minor damage. JSR Travels operates exclusively as a chauffeur-driven corporate and executive car rental provider—meaning your quote covers a verified driver, preventive maintenance, and 24/7 command-desk support with no self-drive deposit or driving fatigue. Contact our desk for a customized rate card.",
  },
  {
    tag: "Executive & VIP",
    question: "What luxury car rental services in Coimbatore are available?",
    answer:
      "Our luxury car rental services in Coimbatore are tailored for CXOs, board members, international delegations, and VIP corporate hospitality. JSR Travels offers immaculate luxury sedans and premium executive SUVs driven by senior, hospitality-trained chauffeurs with white-glove presentation, priority dispatch, and custom full-day standby packages for airport pickups, corporate summits, and executive itineraries.",
  },
  {
    tag: "Driver Policy",
    question: "Do you offer car rental services in Coimbatore without driver?",
    answer:
      "No—JSR Travels Pvt. Ltd. specializes exclusively in chauffeur-driven car rental rather than car rental services in Coimbatore without driver. Our own-cum-driver model with 600+ verified chauffeurs ensures strict statutory compliance, daily pre-trip safety briefings, breathalyzer screening, and 95%+ On-Time Arrival, giving families, corporate guests, and business travelers a safer, hassle-free alternative to self-drive cars.",
  },
  {
    tag: "Chauffeur Advantage",
    question:
      "How does JSR compare to the best self drive car rental in Coimbatore?",
    answer:
      "Travelers researching the best self drive car rental in Coimbatore often choose JSR Travels' chauffeur-driven service when reliability, safety governance, and convenience matter most. Instead of navigating unfamiliar traffic or managing parking and deposits yourself, you get an ISO-certified fleet of 1,400+ vehicles, live GPS and Info Track IVMS monitoring, instant replacement backup, and 24/7 support from our 5,500 sq. ft. Coimbatore headquarters.",
  },
  {
    tag: "Family & Group",
    question:
      "What are the best car rental services in Coimbatore for family travel?",
    answer:
      "For car rental services in Coimbatore for family trips, outstation visits, and airport pickups, JSR Travels recommends our 6-to-7-seater SUVs and MUVs or 12-seater and Tempo Traveller vehicles (up to 26 passengers). Every family-friendly vehicle features air-conditioned cabins, generous luggage space, daily sanitization, GPS tracking, and courteous, background-verified chauffeurs for a comfortable, stress-free journey.",
  },
  {
    tag: "Short-Term Booking",
    question: "Can I book a one day car rental in Coimbatore with driver?",
    answer:
      "Yes, you can easily book a one day car rental in Coimbatore with driver through our 24/7 Cabs on Call and short-term rental desk. Whether you need a hatchback, sedan, SUV, or luxury sedan for single-day business meetings, local errands, or Coimbatore airport pickups and drops, our team provides rapid dispatch, digital trip confirmation, and transparent billing.",
  },
];
