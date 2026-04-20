export const SITE = {
  name: "SS Infra Developers",
  tagline: "Quality // Location // Investment",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "info@ssinfradevelopers.com",
  address: "3rd Floor, Capital Arcade, MG Road, Hazratganj, Lucknow",
  addressFull: "3rd Floor, Capital Arcade, MG Road, Hazratganj, Lucknow, UP 226001",
  rera: "UPRERAPRJ12345",
  instagram: "https://www.instagram.com/ss_infra_developers/",
  linkedin: "#",
  established: 2009,
};

export const STATS = [
  { value: 500, suffix: "+", label: "Happy Clients" },
  { value: 50, suffix: "+", label: "Plots Sold" },
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 200, suffix: "+", label: "Acres Developed" },
];

export const VALUES = [
  {
    icon: "⚖️",
    title: "Integrity",
    desc: "Transparent dealings, clear title documentation, and zero hidden charges — always. Every transaction is backed by honesty.",
  },
  {
    icon: "🏆",
    title: "Excellence",
    desc: "Premium plots in Lucknow's prime locations, curated for long-term capital appreciation and quality of life.",
  },
  {
    icon: "🤝",
    title: "Client First",
    desc: "Every decision is guided by what's best for our client's investment. We guide you from site visit to registry.",
  },
];

export const SERVICES = [
  {
    icon: "🏗️",
    title: "Property Sales",
    desc: "Residential and commercial plots in Lucknow's most sought-after zones. RERA registered, clear titles, ready to register.",
  },
  {
    icon: "🏢",
    title: "Property Management",
    desc: "End-to-end management of your real estate assets — maintenance, tenant management, and regular portfolio reporting.",
  },
  {
    icon: "📈",
    title: "Investment Consulting",
    desc: "Strategic real estate investment advice backed by 15+ years of Lucknow market expertise. Maximise your returns.",
  },
  {
    icon: "📄",
    title: "Legal Documentation",
    desc: "RERA compliance, title deed verification, registry paperwork — our legal team handles every document with precision.",
  },
];

export const TEAM = [
  {
    name: "Suresh Sharma",
    title: "CMD — Chairman & Managing Director",
    bio: "With over 20 years in Lucknow's real estate market, Suresh has led SS Infra from a boutique land firm to one of the city's most trusted developers. His vision for quality and transparency has set the benchmark in the industry.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&q=80&fit=crop&crop=face",
  },
  {
    name: "Amit Verma",
    title: "Director — Business Development",
    bio: "Amit brings sharp market intelligence and an extensive network across Lucknow's residential and commercial corridors. He has been instrumental in identifying SS Infra's most successful land acquisitions to date.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&q=80&fit=crop&crop=face",
  },
  {
    name: "Priya Singh",
    title: "Head — Client Relations",
    bio: "Priya ensures every client receives a seamless, white-glove experience from first enquiry through post-registry support. Her dedication to client satisfaction has earned SS Infra a 97% referral rate.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&q=80&fit=crop&crop=face",
  },
];

export type PlotType = "Residential" | "Commercial" | "Agricultural";

export interface Plot {
  id: number;
  ref: string;
  name: string;
  location: string;
  city: string;
  type: PlotType;
  price: string;
  sqm: number;
  tag?: "NEW" | "HOT" | "SOLD";
  image: string;
}

export const PLOTS: Plot[] = [
  {
    id: 1,
    ref: "GN-01",
    name: "Sunrise Estate",
    location: "Gomti Nagar, Lucknow",
    city: "Lucknow",
    type: "Residential",
    price: "₹2.4 Cr",
    sqm: 2400,
    tag: "HOT",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80&fit=crop",
  },
  {
    id: 2,
    ref: "NH-02",
    name: "NH-27 Commercial Hub",
    location: "Sultanpur Road, Lucknow",
    city: "Lucknow",
    type: "Commercial",
    price: "₹4.5 Cr",
    sqm: 5000,
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80&fit=crop",
  },
  {
    id: 3,
    ref: "VK-03",
    name: "Green Valley Estate",
    location: "Vibhuti Khand, Lucknow",
    city: "Lucknow",
    type: "Residential",
    price: "₹3.2 Cr",
    sqm: 3200,
    tag: "HOT",
    image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&q=80&fit=crop",
  },
  {
    id: 4,
    ref: "HZ-04",
    name: "City Gate Plot",
    location: "Hazratganj, Lucknow",
    city: "Lucknow",
    type: "Commercial",
    price: "₹2.8 Cr",
    sqm: 1800,
    image: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=600&q=80&fit=crop",
  },
  {
    id: 5,
    ref: "SP-05",
    name: "Riverside Land",
    location: "Gomti Riverside, Lucknow",
    city: "Lucknow",
    type: "Residential",
    price: "₹3.8 Cr",
    sqm: 4200,
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80&fit=crop",
  },
  {
    id: 6,
    ref: "AG-06",
    name: "Amar Path Agri Land",
    location: "Amar Shaheed Path, Lucknow",
    city: "Lucknow",
    type: "Agricultural",
    price: "₹1.2 Cr",
    sqm: 8500,
    image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&q=80&fit=crop",
  },
];

export const LISTINGS = [
  { name: "Sunrise Estate", location: "Gomti Nagar, Lucknow", sqm: "2,400 sq.m.", ref: "GN-01" },
  { name: "NH-27 Commercial Hub", location: "Sultanpur Road, Lucknow", sqm: "5,000 sq.m.", ref: "NH-02" },
  { name: "Green Valley Estate", location: "Vibhuti Khand, Lucknow", sqm: "3,200 sq.m.", ref: "VK-03" },
  { name: "City Gate Plot", location: "Hazratganj, Lucknow", sqm: "1,800 sq.m.", ref: "HZ-04" },
  { name: "Riverside Land", location: "Gomti Riverside, Lucknow", sqm: "4,200 sq.m.", ref: "SP-05" },
  { name: "Amar Path Agri Land", location: "Amar Shaheed Path, Lucknow", sqm: "8,500 sq.m.", ref: "AG-06" },
  { name: "Shaheed Path Plots", location: "Shaheed Path, Lucknow", sqm: "2,100 sq.m.", ref: "SH-07" },
  { name: "Kanpur Road Strip", location: "Kanpur Road, Lucknow", sqm: "6,200 sq.m.", ref: "KR-08" },
];

export const WHY_US = [
  { num: "01", title: "RERA Registered", desc: "Every plot is fully RERA compliant, ensuring complete transparency and legal security." },
  { num: "02", title: "Clear Title Deeds", desc: "100% clear title documentation — no disputes, no encumbrances, peace of mind guaranteed." },
  { num: "03", title: "Prime Locations", desc: "Strategically located plots in Lucknow's fastest-growing residential and commercial zones." },
  { num: "04", title: "End-to-End Support", desc: "From site visits to registry — our team guides you through every step of the purchase." },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#plots" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];
