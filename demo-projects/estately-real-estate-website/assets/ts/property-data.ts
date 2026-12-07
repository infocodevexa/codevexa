/* ==========================================================================
   ESTATELY — property-data.ts
   Types and the demo dataset used across every page.
   All listings, agents, projects and articles are illustrative sample data.
   ========================================================================== */

interface Property {
  id: string;
  title: string;
  type: string;
  typeLabel: string;
  listing: "sale" | "rent";
  price: number;
  priceLabel: string;
  location: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  beds: number;
  baths: number;
  area: number;
  landArea: number;
  parking: number;
  furnishing: string;
  status: string;
  featured: boolean;
  isNew: boolean;
  description: string;
  features: string[];
  amenities: string[];
  images: string[];
  agentId: string;
  rating: number;
  popularity: number;
  added: number;
  yearBuilt: number;
}

interface Agent {
  id: string;
  name: string;
  role: string;
  experience: number;
  specialization: string;
  languages: string;
  phone: string;
  email: string;
  photo: string;
  deals: number;
  bio: string;
}

interface Project {
  id: string;
  name: string;
  builder: string;
  location: string;
  city: string;
  startingPrice: string;
  status: string;
  statusKey: string;
  completion: string;
  image: string;
  type: string;
  units: string;
  description: string;
}

interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  authorImg: string;
  image: string;
  body: string;
}

interface Testimonial {
  name: string;
  property: string;
  rating: number;
  text: string;
  location: string;
  photo: string;
}

function estImg(id: string, w: number): string {
  return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + w + "&q=72";
}

const EST_PLACEHOLDER: string =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
      '<rect width="800" height="600" fill="#EDEFEA"/>' +
      '<path d="M400 210l150 110v130H250V320z" fill="#C7A66A" opacity="0.28"/>' +
      '<rect x="370" y="360" width="60" height="90" fill="#1B2522" opacity="0.22"/>' +
      '<text x="400" y="510" font-family="Georgia,serif" font-size="26" fill="#1B2522" opacity="0.55" text-anchor="middle">ESTATELY</text>' +
      "</svg>"
  );

const EST_AMENITIES: { key: string; label: string; icon: string }[] = [
  { key: "pool", label: "Swimming Pool", icon: "bi-water" },
  { key: "gym", label: "Gymnasium", icon: "bi-bicycle" },
  { key: "garden", label: "Landscaped Garden", icon: "bi-tree" },
  { key: "parking", label: "Covered Parking", icon: "bi-car-front" },
  { key: "security", label: "24×7 Security", icon: "bi-shield-check" },
  { key: "power", label: "Power Backup", icon: "bi-lightning-charge" },
  { key: "lift", label: "High-Speed Lift", icon: "bi-arrow-up-square" },
  { key: "balcony", label: "Private Balcony", icon: "bi-bounding-box" },
  { key: "clubhouse", label: "Clubhouse", icon: "bi-building" },
  { key: "play", label: "Children's Play Area", icon: "bi-emoji-smile" },
  { key: "cctv", label: "CCTV Surveillance", icon: "bi-camera-video" },
  { key: "smart", label: "Smart Home", icon: "bi-cpu" }
];

const EST_PROPERTIES: Property[] = [
  {
    id: "p1", title: "The Verdant Villa", type: "villa", typeLabel: "Luxury Villa", listing: "sale",
    price: 24500000, priceLabel: "₹2.45 Cr", location: "Saravanampatti, Coimbatore", city: "Coimbatore",
    address: "Saravanampatti Main Road, Coimbatore, Tamil Nadu 641035",
    lat: 11.0785, lng: 77.0005, beds: 4, baths: 5, area: 4200, landArea: 8000, parking: 3,
    furnishing: "Semi-Furnished", status: "Ready to Move", featured: true, isNew: true,
    description: "A contemporary four-bedroom villa wrapped in travertine and teak, opening onto a private courtyard pool and a landscaped garden.",
    features: ["Double-height living room", "Private courtyard pool", "Italian marble flooring", "Modular kitchen with island", "Home automation", "Staff quarters"],
    amenities: ["pool", "garden", "parking", "security", "power", "clubhouse", "cctv", "smart"],
    images: [estImg("1613490493576-7fde63acd811", 1200), estImg("1600585154340-be6161a56a0c", 1200), estImg("1600210492486-724fe5c67fb0", 1200), estImg("1556909212-d5b604d0c90d", 1200), estImg("1571003123894-1f0594d2b5d9", 1200)],
    agentId: "a1", rating: 4.9, popularity: 98, added: 12, yearBuilt: 2023
  },
  {
    id: "p2", title: "Marina Bay Residences", type: "apartment", typeLabel: "Modern Apartment", listing: "sale",
    price: 12800000, priceLabel: "₹1.28 Cr", location: "Besant Nagar, Chennai", city: "Chennai",
    address: "Elliot's Beach Road, Besant Nagar, Chennai 600090",
    lat: 12.9989, lng: 80.2712, beds: 3, baths: 3, area: 1850, landArea: 0, parking: 2,
    furnishing: "Furnished", status: "Ready to Move", featured: true, isNew: false,
    description: "A light-filled corner residence two streets from the beach, with a wraparound balcony and uninterrupted sea breezes.",
    features: ["Sea-facing balcony", "Imported wooden flooring", "Walk-in wardrobes", "Concierge desk", "Rooftop lounge", "EV charging"],
    amenities: ["pool", "gym", "parking", "security", "power", "lift", "balcony", "clubhouse"],
    images: [estImg("1545324418-cc1a3fa10c00", 1200), estImg("1502672260266-1c1ef2d93688", 1200), estImg("1600607687939-ce8a6c25118c", 1200), estImg("1616486338812-3dadae4b4ace", 1200), estImg("1493809842364-78817add7ffb", 1200)],
    agentId: "a2", rating: 4.7, popularity: 94, added: 18, yearBuilt: 2021
  },
  {
    id: "p3", title: "Palm Grove House", type: "house", typeLabel: "Independent House", listing: "sale",
    price: 18500000, priceLabel: "₹1.85 Cr", location: "Indiranagar, Bengaluru", city: "Bengaluru",
    address: "12th Main, Indiranagar, Bengaluru 560038",
    lat: 12.9719, lng: 77.6412, beds: 4, baths: 4, area: 3200, landArea: 4000, parking: 2,
    furnishing: "Semi-Furnished", status: "Ready to Move", featured: true, isNew: false,
    description: "A quiet tree-lined address in the heart of Indiranagar — a red-brick family home with a shaded terrace and mature garden.",
    features: ["Private terrace garden", "Red-brick façade", "Solar water heating", "Study room", "Servant quarter", "Rainwater harvesting"],
    amenities: ["garden", "parking", "security", "power", "balcony", "cctv"],
    images: [estImg("1568605114967-8130f3a36994", 1200), estImg("1512917774080-9991f1c4c750", 1200), estImg("1600566753086-00f18fb6b3ea", 1200), estImg("1600607687920-4e2a09cf159d", 1200), estImg("1616594039964-ae9021a400a0", 1200)],
    agentId: "a3", rating: 4.6, popularity: 91, added: 9, yearBuilt: 2018
  },
  {
    id: "p4", title: "Worli Sea View Apartment", type: "apartment", typeLabel: "Luxury Apartment", listing: "sale",
    price: 42000000, priceLabel: "₹4.20 Cr", location: "Worli, Mumbai", city: "Mumbai",
    address: "Worli Sea Face, Mumbai, Maharashtra 400018",
    lat: 19.0176, lng: 72.8175, beds: 3, baths: 4, area: 2400, landArea: 0, parking: 2,
    furnishing: "Furnished", status: "Ready to Move", featured: true, isNew: false,
    description: "Panoramic Arabian Sea views from the 28th floor, with a private lift lobby and interiors by an award-winning studio.",
    features: ["Full sea view", "Private lift lobby", "Designer interiors", "Wine cellar", "Home theatre", "24×7 concierge"],
    amenities: ["pool", "gym", "parking", "security", "power", "lift", "balcony", "clubhouse", "cctv", "smart"],
    images: [estImg("1502672260266-1c1ef2d93688", 1200), estImg("1600607687939-ce8a6c25118c", 1200), estImg("1600210492486-724fe5c67fb0", 1200), estImg("1616486338812-3dadae4b4ace", 1200), estImg("1556909212-d5b604d0c90d", 1200)],
    agentId: "a4", rating: 4.9, popularity: 99, added: 22, yearBuilt: 2020
  },
  {
    id: "p5", title: "Skyline Grand Penthouse", type: "penthouse", typeLabel: "Premium Penthouse", listing: "sale",
    price: 36000000, priceLabel: "₹3.60 Cr", location: "Jubilee Hills, Hyderabad", city: "Hyderabad",
    address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
    lat: 17.4239, lng: 78.4107, beds: 4, baths: 5, area: 3800, landArea: 0, parking: 3,
    furnishing: "Furnished", status: "Ready to Move", featured: true, isNew: true,
    description: "A duplex penthouse with a 1,200 sq ft private sky deck, plunge pool and sweeping views of the Hyderabad skyline.",
    features: ["Private sky deck", "Plunge pool", "Duplex layout", "Smart lighting", "Private gym", "Two-car covered parking"],
    amenities: ["pool", "gym", "parking", "security", "power", "lift", "balcony", "clubhouse", "smart", "cctv"],
    images: [estImg("1600607687939-ce8a6c25118c", 1200), estImg("1600585154340-be6161a56a0c", 1200), estImg("1616486338812-3dadae4b4ace", 1200), estImg("1571003123894-1f0594d2b5d9", 1200), estImg("1493809842364-78817add7ffb", 1200)],
    agentId: "a5", rating: 4.8, popularity: 96, added: 26, yearBuilt: 2022
  },
  {
    id: "p6", title: "Saravanampatti Residential Plot", type: "plot", typeLabel: "Residential Plot", listing: "sale",
    price: 6500000, priceLabel: "₹65 L", location: "Saravanampatti, Coimbatore", city: "Coimbatore",
    address: "Kalapatti Road, Saravanampatti, Coimbatore 641035",
    lat: 11.0692, lng: 77.0121, beds: 0, baths: 0, area: 0, landArea: 4800, parking: 0,
    furnishing: "Unfurnished", status: "Ready to Move", featured: false, isNew: false,
    description: "A clear-title corner plot in a gated layout with approved planning permission, ready for immediate construction.",
    features: ["Corner plot", "Clear title", "Gated layout", "Approved plan", "Tar road access", "Underground drainage"],
    amenities: ["security", "power", "garden"],
    images: [estImg("1500382017468-9049fed747ef", 1200), estImg("1580587771525-78b9dba3b914", 1200), estImg("1583608205776-bfd35f0d9f83", 1200), estImg("1600047509807-ba8f99d2cdde", 1200), estImg("1605276374104-dee2a0ed3cd6", 1200)],
    agentId: "a1", rating: 4.4, popularity: 78, added: 6, yearBuilt: 0
  },
  {
    id: "p7", title: "Prestige Tech Office Suite", type: "office", typeLabel: "Office Space", listing: "rent",
    price: 185000, priceLabel: "₹1.85 L / month", location: "Whitefield, Bengaluru", city: "Bengaluru",
    address: "Prestige Tech Park, Whitefield, Bengaluru 560066",
    lat: 12.9698, lng: 77.7499, beds: 0, baths: 2, area: 3500, landArea: 0, parking: 6,
    furnishing: "Furnished", status: "Ready to Move", featured: true, isNew: false,
    description: "Grade-A fitted office suite with 42 workstations, two cabins and a boardroom, inside a LEED-certified campus.",
    features: ["42 workstations", "Two cabins", "Boardroom", "Fibre connectivity", "24×7 access", "Cafeteria on floor"],
    amenities: ["parking", "security", "power", "lift", "cctv", "gym"],
    images: [estImg("1497366754035-f200968a6e72", 1200), estImg("1497366811353-6870744d04b2", 1200), estImg("1524758631624-e2822e304c36", 1200), estImg("1486406146926-c627a92ad1ab", 1200), estImg("1441986300917-64674bd600d8", 1200)],
    agentId: "a6", rating: 4.5, popularity: 84, added: 15, yearBuilt: 2019
  },
  {
    id: "p8", title: "Nilgiri Hills Premium Villa", type: "villa", typeLabel: "Luxury Villa", listing: "sale",
    price: 21000000, priceLabel: "₹2.10 Cr", location: "Coonoor Road, Ooty", city: "Ooty",
    address: "Coonoor Road, Ooty, Tamil Nadu 643001",
    lat: 11.4064, lng: 76.6932, beds: 4, baths: 4, area: 3600, landArea: 12000, parking: 2,
    furnishing: "Semi-Furnished", status: "Ready to Move", featured: true, isNew: false,
    description: "A colonial-inspired hillside villa set within tea gardens, with a stone fireplace, wraparound verandah and valley views.",
    features: ["Valley views", "Stone fireplace", "Wraparound verandah", "Tea garden", "Pine wood ceilings", "Guest cottage"],
    amenities: ["garden", "parking", "security", "power", "balcony"],
    images: [estImg("1613977257363-707ba9348227", 1200), estImg("1600585154526-990dced4db0d", 1200), estImg("1600573472550-8090b5e0745e", 1200), estImg("1600607687644-c7171b42498b", 1200), estImg("1600566753086-00f18fb6b3ea", 1200)],
    agentId: "a2", rating: 4.7, popularity: 88, added: 20, yearBuilt: 2015
  },
  {
    id: "p9", title: "Adyar Garden Apartment", type: "apartment", typeLabel: "Modern Apartment", listing: "rent",
    price: 65000, priceLabel: "₹65,000 / month", location: "Adyar, Chennai", city: "Chennai",
    address: "Sardar Patel Road, Adyar, Chennai 600020",
    lat: 13.0012, lng: 80.2565, beds: 2, baths: 2, area: 1250, landArea: 0, parking: 1,
    furnishing: "Semi-Furnished", status: "Ready to Move", featured: false, isNew: false,
    description: "A calm two-bedroom home overlooking a private garden, minutes from Adyar's schools and the Theosophical Society.",
    features: ["Garden view", "Modular kitchen", "Covered balcony", "Split AC in all rooms", "Dedicated parking", "Visitor parking"],
    amenities: ["gym", "parking", "security", "power", "lift", "balcony", "play"],
    images: [estImg("1502672260266-1c1ef2d93688", 1200), estImg("1600607687920-4e2a09cf159d", 1200), estImg("1616486338812-3dadae4b4ace", 1200), estImg("1616594039964-ae9021a400a0", 1200), estImg("1493809842364-78817add7ffb", 1200)],
    agentId: "a2", rating: 4.5, popularity: 76, added: 4, yearBuilt: 2017
  },
  {
    id: "p10", title: "Koramangala Independent House", type: "house", typeLabel: "Independent House", listing: "rent",
    price: 95000, priceLabel: "₹95,000 / month", location: "Koramangala, Bengaluru", city: "Bengaluru",
    address: "5th Block, Koramangala, Bengaluru 560095",
    lat: 12.9352, lng: 77.6245, beds: 3, baths: 3, area: 2400, landArea: 2400, parking: 2,
    furnishing: "Unfurnished", status: "Ready to Move", featured: false, isNew: true,
    description: "A three-bedroom independent home with a private roof terrace, ideal for a family relocating to the startup district.",
    features: ["Private roof terrace", "Borewell + Cauvery water", "Two-car parking", "Study nook", "Pet friendly", "Backup inverter"],
    amenities: ["parking", "security", "power", "balcony", "garden"],
    images: [estImg("1580587771525-78b9dba3b914", 1200), estImg("1583608205776-bfd35f0d9f83", 1200), estImg("1600047509807-ba8f99d2cdde", 1200), estImg("1605276374104-dee2a0ed3cd6", 1200), estImg("1600566753086-00f18fb6b3ea", 1200)],
    agentId: "a3", rating: 4.4, popularity: 80, added: 8, yearBuilt: 2016
  },
  {
    id: "p11", title: "Anna Nagar Retail Space", type: "retail", typeLabel: "Retail Space", listing: "rent",
    price: 120000, priceLabel: "₹1.20 L / month", location: "Anna Nagar, Chennai", city: "Chennai",
    address: "2nd Avenue, Anna Nagar, Chennai 600040",
    lat: 13.0850, lng: 80.2101, beds: 0, baths: 1, area: 1800, landArea: 0, parking: 3,
    furnishing: "Unfurnished", status: "Ready to Move", featured: false, isNew: false,
    description: "A high-visibility ground-floor retail unit on Anna Nagar's busiest avenue, with a 24 ft glass frontage.",
    features: ["24 ft glass frontage", "Ground floor", "Three parking bays", "Separate service entry", "Signage rights", "Power 15 kW"],
    amenities: ["parking", "security", "power", "cctv"],
    images: [estImg("1441986300917-64674bd600d8", 1200), estImg("1486406146926-c627a92ad1ab", 1200), estImg("1497366754035-f200968a6e72", 1200), estImg("1497366811353-6870744d04b2", 1200), estImg("1524758631624-e2822e304c36", 1200)],
    agentId: "a6", rating: 4.3, popularity: 72, added: 11, yearBuilt: 2012
  },
  {
    id: "p12", title: "Lakeview Luxury Apartment", type: "apartment", typeLabel: "Luxury Apartment", listing: "sale",
    price: 15900000, priceLabel: "₹1.59 Cr", location: "Gachibowli, Hyderabad", city: "Hyderabad",
    address: "Financial District Road, Gachibowli, Hyderabad 500032",
    lat: 17.4401, lng: 78.3489, beds: 3, baths: 3, area: 1980, landArea: 0, parking: 2,
    furnishing: "Semi-Furnished", status: "Under Construction", featured: false, isNew: true,
    description: "A lake-facing three-bedroom residence in a 12-acre township with a clubhouse, jogging loop and co-working lounge.",
    features: ["Lake-facing deck", "12-acre township", "Co-working lounge", "Jogging loop", "Kids' zone", "EV-ready parking"],
    amenities: ["pool", "gym", "garden", "parking", "security", "power", "lift", "clubhouse", "play", "cctv"],
    images: [estImg("1600585154340-be6161a56a0c", 1200), estImg("1600607687939-ce8a6c25118c", 1200), estImg("1616486338812-3dadae4b4ace", 1200), estImg("1571003123894-1f0594d2b5d9", 1200), estImg("1600210492486-724fe5c67fb0", 1200)],
    agentId: "a5", rating: 4.6, popularity: 86, added: 28, yearBuilt: 2026
  }
];

const EST_AGENTS: Agent[] = [
  { id: "a1", name: "Aarav Menon", role: "Senior Property Advisor", experience: 12, specialization: "Luxury Villas & Plots", languages: "English, Tamil, Malayalam", phone: "+91 98400 11223", email: "aarav@estately.example", photo: "https://i.pravatar.cc/400?img=12", deals: 214, bio: "Aarav has spent twelve years matching families with architecturally significant homes across Tamil Nadu, with a focus on clear-title land and villa resale." },
  { id: "a2", name: "Divya Raghavan", role: "Coastal & Residential Specialist", experience: 9, specialization: "Apartments & Coastal Homes", languages: "English, Tamil, Hindi", phone: "+91 98410 44556", email: "divya@estately.example", photo: "https://i.pravatar.cc/400?img=45", deals: 168, bio: "Divya leads our Chennai coastal desk, advising buyers on sea-facing inventory, society governance and long-term rental yield." },
  { id: "a3", name: "Rohan Shetty", role: "Head of Residential Sales", experience: 15, specialization: "Independent Houses", languages: "English, Kannada, Hindi", phone: "+91 99000 77889", email: "rohan@estately.example", photo: "https://i.pravatar.cc/400?img=15", deals: 302, bio: "Rohan heads residential sales in Bengaluru and is known for negotiating complex independent-house transactions with multiple heirs." },
  { id: "a4", name: "Ishita Kapoor", role: "Luxury Portfolio Director", experience: 14, specialization: "Premium & Sea-View Apartments", languages: "English, Hindi, Marathi", phone: "+91 98200 33445", email: "ishita@estately.example", photo: "https://i.pravatar.cc/400?img=32", deals: 189, bio: "Ishita curates our Mumbai luxury portfolio, working discreetly with developers and private sellers on off-market inventory." },
  { id: "a5", name: "Karthik Reddy", role: "New Developments Lead", experience: 10, specialization: "Penthouses & New Projects", languages: "English, Telugu, Hindi", phone: "+91 90000 55667", email: "karthik@estately.example", photo: "https://i.pravatar.cc/400?img=68", deals: 141, bio: "Karthik advises on under-construction purchases in Hyderabad, covering RERA compliance, payment schedules and delivery risk." },
  { id: "a6", name: "Nisha Patel", role: "Commercial Property Advisor", experience: 11, specialization: "Offices & Retail Spaces", languages: "English, Hindi, Gujarati", phone: "+91 98860 99001", email: "nisha@estately.example", photo: "https://i.pravatar.cc/400?img=47", deals: 126, bio: "Nisha handles office and retail leasing for growing companies, from first suites to full-floor consolidations." }
];

const EST_PROJECTS: Project[] = [
  { id: "pr1", name: "The Grove Residences", builder: "Verdant Developers", location: "Saravanampatti, Coimbatore", city: "Coimbatore", startingPrice: "₹1.15 Cr", status: "Ongoing", statusKey: "ongoing", completion: "Dec 2026", image: estImg("1600585154340-be6161a56a0c", 900), type: "Luxury Residential", units: "84 units · 3 & 4 BHK", description: "Low-rise villas and garden apartments arranged around a central green spine." },
  { id: "pr2", name: "Marina Heights", builder: "Coastal Living Group", location: "Besant Nagar, Chennai", city: "Chennai", startingPrice: "₹98 L", status: "Ready to Move", statusKey: "ready", completion: "Completed", image: estImg("1545324418-cc1a3fa10c00", 900), type: "Premium Apartments", units: "120 units · 2 & 3 BHK", description: "Sea-breeze apartments with a rooftop infinity deck and residents' club." },
  { id: "pr3", name: "Skyline One", builder: "Meridian Buildcon", location: "Jubilee Hills, Hyderabad", city: "Hyderabad", startingPrice: "₹2.40 Cr", status: "Ongoing", statusKey: "ongoing", completion: "Jun 2027", image: estImg("1600607687939-ce8a6c25118c", 900), type: "Luxury Residential", units: "48 units · 4 BHK", description: "A 32-storey tower with only two residences per floor and private lift access." },
  { id: "pr4", name: "Indiranagar Collective", builder: "Brick & Beam", location: "Indiranagar, Bengaluru", city: "Bengaluru", startingPrice: "₹1.72 Cr", status: "Upcoming", statusKey: "upcoming", completion: "Mar 2028", image: estImg("1568605114967-8130f3a36994", 900), type: "Boutique Residential", units: "24 units · 3 BHK", description: "A boutique collection of 24 homes on a quiet Indiranagar cross street." },
  { id: "pr5", name: "Tech Park North", builder: "Prestige Workspaces", location: "Whitefield, Bengaluru", city: "Bengaluru", startingPrice: "₹1.10 Cr", status: "Ongoing", statusKey: "ongoing", completion: "Sep 2026", image: estImg("1486406146926-c627a92ad1ab", 900), type: "Commercial Development", units: "4.2 lakh sq ft · Grade A", description: "LEED Platinum office campus with 1,800 workstations and retail frontage." },
  { id: "pr6", name: "Nilgiri Retreat", builder: "Highland Estates", location: "Coonoor Road, Ooty", city: "Ooty", startingPrice: "₹1.95 Cr", status: "Upcoming", statusKey: "upcoming", completion: "Nov 2027", image: estImg("1613977257363-707ba9348227", 900), type: "Luxury Residential", units: "18 units · 4 BHK villas", description: "Eighteen hillside villas set within 9 acres of working tea estate." }
];

const EST_BLOGS: BlogPost[] = [
  { id: "b1", title: "The 2026 Guide To Buying Your First Home In India", category: "Buying Guide", excerpt: "Stamp duty, registration, home loans and the paperwork nobody warns you about — a practical walkthrough of the entire purchase journey.", date: "18 Nov 2026", readTime: "9 min read", author: "Aarav Menon", authorImg: "https://i.pravatar.cc/120?img=12", image: estImg("1560518883-ce09059eeffa", 900), body: "<p>Buying your first home is equal parts financial decision and emotional milestone. The paperwork, however, is entirely practical — and entirely predictable once you know the sequence.</p><h2>Start with the loan, not the listing</h2><p>Most buyers fall in love with a property before understanding what they can borrow. Speak to two or three lenders first. A pre-approved sanction letter does two things: it tells you your real budget, and it signals seriousness to a seller.</p><h2>Understand the true cost stack</h2><ul><li>Base agreement value</li><li>Stamp duty and registration (varies by state, typically 5–8%)</li><li>GST on under-construction property</li><li>Maintenance deposit and corpus fund</li><li>Legal verification and documentation charges</li></ul><blockquote>A property you can afford is not the same as a property you can close on. Budget for the 10% that sits outside the sticker price.</blockquote><h2>Verify title before you negotiate price</h2><p>Ask for the mother deed, encumbrance certificate for the last 30 years, approved building plan and occupancy certificate. A lawyer independent of the seller should review these — not the developer's legal team.</p><h3>Documents to collect</h3><p>Sale deed, khata or property tax receipts, NOC from the society, and for apartments, the undivided share of land (UDS) schedule. Missing UDS documentation is one of the most common causes of delayed registration.</p><h2>Register, then take possession</h2><p>Registration is not complete until the deed is stamped and recorded in your name. Only then should the final tranche be released. Keep three certified copies — one for the bank, one for your file, one for the society.</p>" },
  { id: "b2", title: "Selling In A Slow Market: Pricing Strategy That Works", category: "Selling Guide", excerpt: "Why the first fourteen days on market decide your final sale price, and how to position a property without discounting it.", date: "11 Nov 2026", readTime: "7 min read", author: "Rohan Shetty", authorImg: "https://i.pravatar.cc/120?img=15", image: estImg("1580587771525-78b9dba3b914", 900), body: "<p>Buyers form an opinion about your property within the first fourteen days. That window sets the anchor for every negotiation that follows.</p><h2>Price to the market, not to your hope</h2><p>The most common seller error is pricing 12% above comparable sales in the belief that negotiation will land at market. In practice, overpriced listings lose the buyers who could actually afford them.</p><h2>Presentation beats discounting</h2><p>Professional photography, decluttering and a fresh coat of paint routinely return more than the equivalent price cut. Buyers discount what they cannot see clearly.</p><blockquote>A 3% price reduction costs more than a 3% staging budget — and the staging budget does not reset your listing history.</blockquote><h2>Know your three comparables</h2><p>Identify three properties sold in your micro-market in the last six months. If you cannot name them, you are not ready to price. Your agent should be able to produce them with dates and registered values.</p>" },
  { id: "b3", title: "Rental Yield vs Capital Appreciation: What Actually Pays", category: "Real Estate Investment", excerpt: "A clear-eyed comparison of cash-flow property and growth property, with the numbers that matter for a ten-year hold.", date: "04 Nov 2026", readTime: "8 min read", author: "Ishita Kapoor", authorImg: "https://i.pravatar.cc/120?img=32", image: estImg("1486406146926-c627a92ad1ab", 900), body: "<p>Every investor eventually chooses a side: cash flow or capital growth. The right answer depends less on the market than on your holding period.</p><h2>Gross yield is a starting point, not an answer</h2><p>Gross yield is annual rent divided by purchase price. Net yield subtracts maintenance, property tax, vacancy and management — and is typically 1.5 to 2 percentage points lower.</p><h2>Where the two strategies diverge</h2><ul><li><strong>Cash flow:</strong> established rental catchments, smaller units, higher yield, slower appreciation.</li><li><strong>Growth:</strong> emerging corridors, larger units, low initial yield, higher appreciation potential.</li></ul><blockquote>If you need the rent to service the loan, buy for yield. If you can carry the asset, buy for growth.</blockquote><h2>Model the exit before the entry</h2><p>Ask who will buy this property from you in ten years. If the answer is 'someone like me, but richer', you are relying on market sentiment rather than fundamentals.</p>" },
  { id: "b4", title: "Designing Interiors That Hold Their Value", category: "Home Interior", excerpt: "The materials, layouts and finishes that age well — and the trends that quietly date a home within five years.", date: "28 Oct 2026", readTime: "6 min read", author: "Divya Raghavan", authorImg: "https://i.pravatar.cc/120?img=45", image: estImg("1600210492486-724fe5c67fb0", 900), body: "<p>Interiors date faster than architecture. The choices that survive a decade tend to be the quietest ones.</p><h2>Invest in what you touch</h2><p>Door handles, taps, switches and flooring are used every day and are expensive to change later. Spend there. Save on decorative elements that are easy to replace.</p><h2>Neutral does not mean beige</h2><p>A restrained palette of warm whites, natural timber and one stone accent gives you room to change art and textiles without redecorating the shell.</p><h3>Three finishes that age well</h3><p>Natural oak or teak veneer, honed stone rather than polished, and matte paint over gloss. All three look better with wear rather than worse.</p>" },
  { id: "b5", title: "Market Trends: Where Indian Cities Are Heading In 2027", category: "Market Trends", excerpt: "Absorption rates, inventory overhang and the corridors gaining real infrastructure momentum across six metros.", date: "21 Oct 2026", readTime: "10 min read", author: "Karthik Reddy", authorImg: "https://i.pravatar.cc/120?img=68", image: estImg("1449844908441-8829872d2607", 900), body: "<p>Three years of strong absorption have changed the shape of most Indian metros. Inventory in prime locations is tighter than it has been in a decade.</p><h2>Supply is the constraint</h2><p>Land in established catchments is scarce and expensive. Most new supply is pushing outward along transit corridors, which shifts the definition of a 'central' address every few years.</p><h2>What to watch</h2><ul><li>Metro and suburban rail extensions</li><li>Approved but unbuilt commercial floor space</li><li>School and hospital openings, not announcements</li><li>Water and drainage infrastructure, rarely priced in</li></ul><blockquote>Infrastructure that is already funded and under construction is priced in. Infrastructure that is merely proposed is not — and may never be.</blockquote><h2>The rental market is the tell</h2><p>Rising rents in a micro-market signal genuine demand. Falling rents with rising prices signal speculation. Watch the rental market before you buy.</p>" },
  { id: "b6", title: "Managing A Rental Property Without Losing Your Weekend", category: "Property Management", excerpt: "Systems for tenant screening, maintenance and renewals that keep a rental portfolio calm rather than chaotic.", date: "14 Oct 2026", readTime: "7 min read", author: "Nisha Patel", authorImg: "https://i.pravatar.cc/120?img=47", image: estImg("1497366811353-6870744d04b2", 900), body: "<p>A rental property is a small business. Most landlord stress comes from treating it as an occasional favour to a tenant.</p><h2>Screen properly, once</h2><p>Employment verification, previous landlord reference and a credit check take two days and prevent most disputes. Do it before signing, not after.</p><h2>Document the condition</h2><p>A dated photo and video walkthrough at handover protects both parties. It also makes the security deposit conversation straightforward at exit.</p><h3>Build a maintenance reserve</h3><p>Set aside 1% of property value annually. Appliances fail in clusters, and a reserve turns an emergency into a scheduled repair.</p>" }
];

const EST_TESTIMONIALS: Testimonial[] = [
  { name: "Sneha & Vikram Rao", property: "The Verdant Villa, Coimbatore", rating: 5, text: "We viewed eleven villas over four months. Estately was the only agency that told us which ones not to buy — and why. That honesty is why we bought through them.", location: "Coimbatore", photo: "https://i.pravatar.cc/160?img=44" },
  { name: "Arjun Krishnan", property: "Marina Bay Residences, Chennai", rating: 5, text: "The documentation review alone saved us from a title issue that two other agents had missed. The team handled registration end to end.", location: "Chennai", photo: "https://i.pravatar.cc/160?img=13" },
  { name: "Priya Deshmukh", property: "Worli Sea View Apartment, Mumbai", rating: 5, text: "Discreet, fast and genuinely knowledgeable about the building's history. I was shown three apartments and bought the second — no pressure at all.", location: "Mumbai", photo: "https://i.pravatar.cc/160?img=48" },
  { name: "Rahul & Meera Nair", property: "Palm Grove House, Bengaluru", rating: 4, text: "We needed a pet-friendly independent house within a month of relocating. Estately found it in nine days and negotiated a fair rent.", location: "Bengaluru", photo: "https://i.pravatar.cc/160?img=33" },
  { name: "Sanjay Bhatt", property: "Prestige Tech Office Suite, Bengaluru", rating: 5, text: "Leasing 3,500 sq ft for a growing team is complicated. Nisha handled fit-out timelines, the landlord's legal team and our board approval.", location: "Bengaluru", photo: "https://i.pravatar.cc/160?img=52" }
];

const EST_LOCATIONS: string[] = [
  "Saravanampatti, Coimbatore", "RS Puram, Coimbatore", "Peelamedu, Coimbatore", "Kalapatti, Coimbatore",
  "Besant Nagar, Chennai", "Adyar, Chennai", "Anna Nagar, Chennai", "Velachery, Chennai", "OMR, Chennai",
  "Indiranagar, Bengaluru", "Koramangala, Bengaluru", "Whitefield, Bengaluru", "Jayanagar, Bengaluru", "Hebbal, Bengaluru",
  "Worli, Mumbai", "Bandra West, Mumbai", "Powai, Mumbai", "Andheri East, Mumbai",
  "Jubilee Hills, Hyderabad", "Gachibowli, Hyderabad", "Banjara Hills, Hyderabad", "Kondapur, Hyderabad",
  "Coonoor Road, Ooty", "Ooty Town, Ooty"
];

const EST_DATA = {
  properties: EST_PROPERTIES,
  agents: EST_AGENTS,
  projects: EST_PROJECTS,
  blogs: EST_BLOGS,
  testimonials: EST_TESTIMONIALS,
  locations: EST_LOCATIONS,
  amenities: EST_AMENITIES,
  placeholder: EST_PLACEHOLDER,
  img: estImg
};

(window as unknown as Record<string, unknown>)["EST_DATA"] = EST_DATA;
