/* ESTATELY — property-data.js (compiled from assets/ts/property-data.ts) */
"use strict";

function estImg(id, w) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + w + "&q=72"; }

const EST_PLACEHOLDER = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
  '<rect width="800" height="600" fill="#EDEFEA"/>' +
  '<path d="M400 210l150 110v130H250V320z" fill="#C7A66A" opacity="0.28"/>' +
  '<rect x="370" y="360" width="60" height="90" fill="#1B2522" opacity="0.22"/>' +
  '<text x="400" y="510" font-family="Georgia,serif" font-size="26" fill="#1B2522" opacity="0.55" text-anchor="middle">ESTATELY</text></svg>');

const EST_AMENITIES = [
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

function EP(id, title, type, typeLabel, listing, price, priceLabel, location, city, address, lat, lng, beds, baths, area, landArea, parking, furnishing, status, featured, isNew, description, features, amenities, images, agentId, rating, popularity, added, yearBuilt) {
  return { id: id, title: title, type: type, typeLabel: typeLabel, listing: listing, price: price, priceLabel: priceLabel,
    location: location, city: city, address: address, lat: lat, lng: lng, beds: beds, baths: baths, area: area,
    landArea: landArea, parking: parking, furnishing: furnishing, status: status, featured: featured, isNew: isNew,
    description: description, features: features, amenities: amenities, images: images, agentId: agentId,
    rating: rating, popularity: popularity, added: added, yearBuilt: yearBuilt };
}

const EST_PROPERTIES = [
  EP("p1", "The Verdant Villa", "villa", "Luxury Villa", "sale", 24500000, "₹2.45 Cr", "Saravanampatti, Coimbatore", "Coimbatore",
    "Saravanampatti Main Road, Coimbatore, Tamil Nadu 641035", 11.0785, 77.0005, 4, 5, 4200, 8000, 3, "Semi-Furnished", "Ready to Move", true, true,
    "A contemporary four-bedroom villa wrapped in travertine and teak, opening onto a private courtyard pool and a landscaped garden.",
    ["Double-height living room", "Private courtyard pool", "Italian marble flooring", "Modular kitchen with island", "Home automation", "Staff quarters"],
    ["pool", "garden", "parking", "security", "power", "clubhouse", "cctv", "smart"],
    [estImg("1613490493576-7fde63acd811", 1200), estImg("1600585154340-be6161a56a0c", 1200), estImg("1600210492486-724fe5c67fb0", 1200), estImg("1556909212-d5b604d0c90d", 1200), estImg("1571003123894-1f0594d2b5d9", 1200)],
    "a1", 4.9, 98, 12, 2023),
  EP("p2", "Marina Bay Residences", "apartment", "Modern Apartment", "sale", 12800000, "₹1.28 Cr", "Besant Nagar, Chennai", "Chennai",
    "Elliot's Beach Road, Besant Nagar, Chennai 600090", 12.9989, 80.2712, 3, 3, 1850, 0, 2, "Furnished", "Ready to Move", true, false,
    "A light-filled corner residence two streets from the beach, with a wraparound balcony and uninterrupted sea breezes.",
    ["Sea-facing balcony", "Imported wooden flooring", "Walk-in wardrobes", "Concierge desk", "Rooftop lounge", "EV charging"],
    ["pool", "gym", "parking", "security", "power", "lift", "balcony", "clubhouse"],
    [estImg("1545324418-cc1a3fa10c00", 1200), estImg("1502672260266-1c1ef2d93688", 1200), estImg("1600607687939-ce8a6c25118c", 1200), estImg("1616486338812-3dadae4b4ace", 1200), estImg("1493809842364-78817add7ffb", 1200)],
    "a2", 4.7, 94, 18, 2021),
  EP("p3", "Palm Grove House", "house", "Independent House", "sale", 18500000, "₹1.85 Cr", "Indiranagar, Bengaluru", "Bengaluru",
    "12th Main, Indiranagar, Bengaluru 560038", 12.9719, 77.6412, 4, 4, 3200, 4000, 2, "Semi-Furnished", "Ready to Move", true, false,
    "A quiet tree-lined address in the heart of Indiranagar — a red-brick family home with a shaded terrace and mature garden.",
    ["Private terrace garden", "Red-brick façade", "Solar water heating", "Study room", "Servant quarter", "Rainwater harvesting"],
    ["garden", "parking", "security", "power", "balcony", "cctv"],
    [estImg("1568605114967-8130f3a36994", 1200), estImg("1512917774080-9991f1c4c750", 1200), estImg("1600566753086-00f18fb6b3ea", 1200), estImg("1600607687920-4e2a09cf159d", 1200), estImg("1616594039964-ae9021a400a0", 1200)],
    "a3", 4.6, 91, 9, 2018),
  EP("p4", "Worli Sea View Apartment", "apartment", "Luxury Apartment", "sale", 42000000, "₹4.20 Cr", "Worli, Mumbai", "Mumbai",
    "Worli Sea Face, Mumbai, Maharashtra 400018", 19.0176, 72.8175, 3, 4, 2400, 0, 2, "Furnished", "Ready to Move", true, false,
    "Panoramic Arabian Sea views from the 28th floor, with a private lift lobby and interiors by an award-winning studio.",
    ["Full sea view", "Private lift lobby", "Designer interiors", "Wine cellar", "Home theatre", "24×7 concierge"],
    ["pool", "gym", "parking", "security", "power", "lift", "balcony", "clubhouse", "cctv", "smart"],
    [estImg("1502672260266-1c1ef2d93688", 1200), estImg("1600607687939-ce8a6c25118c", 1200), estImg("1600210492486-724fe5c67fb0", 1200), estImg("1616486338812-3dadae4b4ace", 1200), estImg("1556909212-d5b604d0c90d", 1200)],
    "a4", 4.9, 99, 22, 2020),
  EP("p5", "Skyline Grand Penthouse", "penthouse", "Premium Penthouse", "sale", 36000000, "₹3.60 Cr", "Jubilee Hills, Hyderabad", "Hyderabad",
    "Road No. 36, Jubilee Hills, Hyderabad 500033", 17.4239, 78.4107, 4, 5, 3800, 0, 3, "Furnished", "Ready to Move", true, true,
    "A duplex penthouse with a 1,200 sq ft private sky deck, plunge pool and sweeping views of the Hyderabad skyline.",
    ["Private sky deck", "Plunge pool", "Duplex layout", "Smart lighting", "Private gym", "Two-car covered parking"],
    ["pool", "gym", "parking", "security", "power", "lift", "balcony", "clubhouse", "smart", "cctv"],
    [estImg("1600607687939-ce8a6c25118c", 1200), estImg("1600585154340-be6161a56a0c", 1200), estImg("1616486338812-3dadae4b4ace", 1200), estImg("1571003123894-1f0594d2b5d9", 1200), estImg("1493809842364-78817add7ffb", 1200)],
    "a5", 4.8, 96, 26, 2022),
  EP("p6", "Saravanampatti Residential Plot", "plot", "Residential Plot", "sale", 6500000, "₹65 L", "Saravanampatti, Coimbatore", "Coimbatore",
    "Kalapatti Road, Saravanampatti, Coimbatore 641035", 11.0692, 77.0121, 0, 0, 0, 4800, 0, "Unfurnished", "Ready to Move", false, false,
    "A clear-title corner plot in a gated layout with approved planning permission, ready for immediate construction.",
    ["Corner plot", "Clear title", "Gated layout", "Approved plan", "Tar road access", "Underground drainage"],
    ["security", "power", "garden"],
    [estImg("1500382017468-9049fed747ef", 1200), estImg("1580587771525-78b9dba3b914", 1200), estImg("1583608205776-bfd35f0d9f83", 1200), estImg("1600047509807-ba8f99d2cdde", 1200), estImg("1605276374104-dee2a0ed3cd6", 1200)],
    "a1", 4.4, 78, 6, 0),
  EP("p7", "Prestige Tech Office Suite", "office", "Office Space", "rent", 185000, "₹1.85 L / month", "Whitefield, Bengaluru", "Bengaluru",
    "Prestige Tech Park, Whitefield, Bengaluru 560066", 12.9698, 77.7499, 0, 2, 3500, 0, 6, "Furnished", "Ready to Move", true, false,
    "Grade-A fitted office suite with 42 workstations, two cabins and a boardroom, inside a LEED-certified campus.",
    ["42 workstations", "Two cabins", "Boardroom", "Fibre connectivity", "24×7 access", "Cafeteria on floor"],
    ["parking", "security", "power", "lift", "cctv", "gym"],
    [estImg("1497366754035-f200968a6e72", 1200), estImg("1497366811353-6870744d04b2", 1200), estImg("1524758631624-e2822e304c36", 1200), estImg("1486406146926-c627a92ad1ab", 1200), estImg("1441986300917-64674bd600d8", 1200)],
    "a6", 4.5, 84, 15, 2019),
  EP("p8", "Nilgiri Hills Premium Villa", "villa", "Luxury Villa", "sale", 21000000, "₹2.10 Cr", "Coonoor Road, Ooty", "Ooty",
    "Coonoor Road, Ooty, Tamil Nadu 643001", 11.4064, 76.6932, 4, 4, 3600, 12000, 2, "Semi-Furnished", "Ready to Move", true, false,
    "A colonial-inspired hillside villa set within tea gardens, with a stone fireplace, wraparound verandah and valley views.",
    ["Valley views", "Stone fireplace", "Wraparound verandah", "Tea garden", "Pine wood ceilings", "Guest cottage"],
    ["garden", "parking", "security", "power", "balcony"],
    [estImg("1613977257363-707ba9348227", 1200), estImg("1600585154526-990dced4db0d", 1200), estImg("1600573472550-8090b5e0745e", 1200), estImg("1600607687644-c7171b42498b", 1200), estImg("1600566753086-00f18fb6b3ea", 1200)],
    "a2", 4.7, 88, 20, 2015),
  EP("p9", "Adyar Garden Apartment", "apartment", "Modern Apartment", "rent", 65000, "₹65,000 / month", "Adyar, Chennai", "Chennai",
    "Sardar Patel Road, Adyar, Chennai 600020", 13.0012, 80.2565, 2, 2, 1250, 0, 1, "Semi-Furnished", "Ready to Move", false, false,
    "A calm two-bedroom home overlooking a private garden, minutes from Adyar's schools and the Theosophical Society.",
    ["Garden view", "Modular kitchen", "Covered balcony", "Split AC in all rooms", "Dedicated parking", "Visitor parking"],
    ["gym", "parking", "security", "power", "lift", "balcony", "play"],
    [estImg("1502672260266-1c1ef2d93688", 1200), estImg("1600607687920-4e2a09cf159d", 1200), estImg("1616486338812-3dadae4b4ace", 1200), estImg("1616594039964-ae9021a400a0", 1200), estImg("1493809842364-78817add7ffb", 1200)],
    "a2", 4.5, 76, 4, 2017),
  EP("p10", "Koramangala Independent House", "house", "Independent House", "rent", 95000, "₹95,000 / month", "Koramangala, Bengaluru", "Bengaluru",
    "5th Block, Koramangala, Bengaluru 560095", 12.9352, 77.6245, 3, 3, 2400, 2400, 2, "Unfurnished", "Ready to Move", false, true,
    "A three-bedroom independent home with a private roof terrace, ideal for a family relocating to the startup district.",
    ["Private roof terrace", "Borewell + Cauvery water", "Two-car parking", "Study nook", "Pet friendly", "Backup inverter"],
    ["parking", "security", "power", "balcony", "garden"],
    [estImg("1580587771525-78b9dba3b914", 1200), estImg("1583608205776-bfd35f0d9f83", 1200), estImg("1600047509807-ba8f99d2cdde", 1200), estImg("1605276374104-dee2a0ed3cd6", 1200), estImg("1600566753086-00f18fb6b3ea", 1200)],
    "a3", 4.4, 80, 8, 2016),
  EP("p11", "Anna Nagar Retail Space", "retail", "Retail Space", "rent", 120000, "₹1.20 L / month", "Anna Nagar, Chennai", "Chennai",
    "2nd Avenue, Anna Nagar, Chennai 600040", 13.0850, 80.2101, 0, 1, 1800, 0, 3, "Unfurnished", "Ready to Move", false, false,
    "A high-visibility ground-floor retail unit on Anna Nagar's busiest avenue, with a 24 ft glass frontage.",
    ["24 ft glass frontage", "Ground floor", "Three parking bays", "Separate service entry", "Signage rights", "Power 15 kW"],
    ["parking", "security", "power", "cctv"],
    [estImg("1441986300917-64674bd600d8", 1200), estImg("1486406146926-c627a92ad1ab", 1200), estImg("1497366754035-f200968a6e72", 1200), estImg("1497366811353-6870744d04b2", 1200), estImg("1524758631624-e2822e304c36", 1200)],
    "a6", 4.3, 72, 11, 2012),
  EP("p12", "Lakeview Luxury Apartment", "apartment", "Luxury Apartment", "sale", 15900000, "₹1.59 Cr", "Gachibowli, Hyderabad", "Hyderabad",
    "Financial District Road, Gachibowli, Hyderabad 500032", 17.4401, 78.3489, 3, 3, 1980, 0, 2, "Semi-Furnished", "Under Construction", false, true,
    "A lake-facing three-bedroom residence in a 12-acre township with a clubhouse, jogging loop and co-working lounge.",
    ["Lake-facing deck", "12-acre township", "Co-working lounge", "Jogging loop", "Kids' zone", "EV-ready parking"],
    ["pool", "gym", "garden", "parking", "security", "power", "lift", "clubhouse", "play", "cctv"],
    [estImg("1600585154340-be6161a56a0c", 1200), estImg("1600607687939-ce8a6c25118c", 1200), estImg("1616486338812-3dadae4b4ace", 1200), estImg("1571003123894-1f0594d2b5d9", 1200), estImg("1600210492486-724fe5c67fb0", 1200)],
    "a5", 4.6, 86, 28, 2026)
];

const EST_AGENTS = [
  { id: "a1", name: "Aarav Menon", role: "Senior Property Advisor", experience: 12, specialization: "Luxury Villas & Plots", languages: "English, Tamil, Malayalam", phone: "+91 98400 11223", email: "aarav@estately.example", photo: "https://i.pravatar.cc/400?img=12", deals: 214, bio: "Aarav has spent twelve years matching families with architecturally significant homes across Tamil Nadu, with a focus on clear-title land and villa resale." },
  { id: "a2", name: "Divya Raghavan", role: "Coastal & Residential Specialist", experience: 9, specialization: "Apartments & Coastal Homes", languages: "English, Tamil, Hindi", phone: "+91 98410 44556", email: "divya@estately.example", photo: "https://i.pravatar.cc/400?img=45", deals: 168, bio: "Divya leads our Chennai coastal desk, advising buyers on sea-facing inventory, society governance and long-term rental yield." },
  { id: "a3", name: "Rohan Shetty", role: "Head of Residential Sales", experience: 15, specialization: "Independent Houses", languages: "English, Kannada, Hindi", phone: "+91 99000 77889", email: "rohan@estately.example", photo: "https://i.pravatar.cc/400?img=15", deals: 302, bio: "Rohan heads residential sales in Bengaluru and is known for negotiating complex independent-house transactions with multiple heirs." },
  { id: "a4", name: "Ishita Kapoor", role: "Luxury Portfolio Director", experience: 14, specialization: "Premium & Sea-View Apartments", languages: "English, Hindi, Marathi", phone: "+91 98200 33445", email: "ishita@estately.example", photo: "https://i.pravatar.cc/400?img=32", deals: 189, bio: "Ishita curates our Mumbai luxury portfolio, working discreetly with developers and private sellers on off-market inventory." },
  { id: "a5", name: "Karthik Reddy", role: "New Developments Lead", experience: 10, specialization: "Penthouses & New Projects", languages: "English, Telugu, Hindi", phone: "+91 90000 55667", email: "karthik@estately.example", photo: "https://i.pravatar.cc/400?img=68", deals: 141, bio: "Karthik advises on under-construction purchases in Hyderabad, covering RERA compliance, payment schedules and delivery risk." },
  { id: "a6", name: "Nisha Patel", role: "Commercial Property Advisor", experience: 11, specialization: "Offices & Retail Spaces", languages: "English, Hindi, Gujarati", phone: "+91 98860 99001", email: "nisha@estately.example", photo: "https://i.pravatar.cc/400?img=47", deals: 126, bio: "Nisha handles office and retail leasing for growing companies, from first suites to full-floor consolidations." }
];

const EST_PROJECTS = [
  { id: "pr1", name: "The Grove Residences", builder: "Verdant Developers", location: "Saravanampatti, Coimbatore", city: "Coimbatore", startingPrice: "₹1.15 Cr", status: "Ongoing", statusKey: "ongoing", completion: "Dec 2026", image: estImg("1600585154340-be6161a56a0c", 900), type: "Luxury Residential", units: "84 units · 3 & 4 BHK", description: "Low-rise villas and garden apartments arranged around a central green spine." },
  { id: "pr2", name: "Marina Heights", builder: "Coastal Living Group", location: "Besant Nagar, Chennai", city: "Chennai", startingPrice: "₹98 L", status: "Ready to Move", statusKey: "ready", completion: "Completed", image: estImg("1545324418-cc1a3fa10c00", 900), type: "Premium Apartments", units: "120 units · 2 & 3 BHK", description: "Sea-breeze apartments with a rooftop infinity deck and residents' club." },
  { id: "pr3", name: "Skyline One", builder: "Meridian Buildcon", location: "Jubilee Hills, Hyderabad", city: "Hyderabad", startingPrice: "₹2.40 Cr", status: "Ongoing", statusKey: "ongoing", completion: "Jun 2027", image: estImg("1600607687939-ce8a6c25118c", 900), type: "Luxury Residential", units: "48 units · 4 BHK", description: "A 32-storey tower with only two residences per floor and private lift access." },
  { id: "pr4", name: "Indiranagar Collective", builder: "Brick & Beam", location: "Indiranagar, Bengaluru", city: "Bengaluru", startingPrice: "₹1.72 Cr", status: "Upcoming", statusKey: "upcoming", completion: "Mar 2028", image: estImg("1568605114967-8130f3a36994", 900), type: "Boutique Residential", units: "24 units · 3 BHK", description: "A boutique collection of 24 homes on a quiet Indiranagar cross street." },
  { id: "pr5", name: "Tech Park North", builder: "Prestige Workspaces", location: "Whitefield, Bengaluru", city: "Bengaluru", startingPrice: "₹1.10 Cr", status: "Ongoing", statusKey: "ongoing", completion: "Sep 2026", image: estImg("1486406146926-c627a92ad1ab", 900), type: "Commercial Development", units: "4.2 lakh sq ft · Grade A", description: "LEED Platinum office campus with 1,800 workstations and retail frontage." },
  { id: "pr6", name: "Nilgiri Retreat", builder: "Highland Estates", location: "Coonoor Road, Ooty", city: "Ooty", startingPrice: "₹1.95 Cr", status: "Upcoming", statusKey: "upcoming", completion: "Nov 2027", image: estImg("1613977257363-707ba9348227", 900), type: "Luxury Residential", units: "18 units · 4 BHK villas", description: "Eighteen hillside villas set within 9 acres of working tea estate." }
];

const EST_BLOGS = [
  { id: "b1", title: "The 2026 Guide To Buying Your First Home In India", category: "Buying Guide", excerpt: "Stamp duty, registration, home loans and the paperwork nobody warns you about — a practical walkthrough of the entire purchase journey.", date: "18 Nov 2026", readTime: "9 min read", author: "Aarav Menon", authorImg: "https://i.pravatar.cc/120?img=12", image: estImg("1560518883-ce09059eeffa", 900), body: "<p>Buying your first home is equal parts financial decision and emotional milestone. The paperwork, however, is entirely practical — and entirely predictable once you know the sequence.</p><h2>Start with the loan, not the listing</h2><p>Most buyers fall in love with a property before understanding what they can borrow. Speak to two or three lenders first. A pre-approved sanction letter does two things: it tells you your real budget, and it signals seriousness to a seller.</p><h2>Understand the true cost stack</h2><ul><li>Base agreement value</li><li>Stamp duty and registration (varies by state, typically 5–8%)</li><li>GST on under-construction property</li><li>Maintenance deposit and corpus fund</li><li>Legal verification and documentation charges</li></ul><blockquote>A property you can afford is not the same as a property you can close on. Budget for the 10% that sits outside the sticker price.</blockquote><h2>Verify title before you negotiate price</h2><p>Ask for the mother deed, encumbrance certificate for the last 30 years, approved building plan and occupancy certificate. A lawyer independent of the seller should review these — not the developer's legal team.</p><h3>Documents to collect</h3><p>Sale deed, khata or property tax receipts, NOC from the society, and for apartments, the undivided share of land (UDS) schedule. Missing UDS documentation is one of the most common causes of delayed registration.</p><h2>Register, then take possession</h2><p>Registration is not complete until the deed is stamped and recorded in your name. Only then should the final tranche be released. Keep three certified copies — one for the bank, one for your file, one for the society.</p>" },
  { id: "b2", title: "Selling In A Slow Market: Pricing Strategy That Works", category: "Selling Guide", excerpt: "Why the first fourteen days on market decide your final sale price, and how to position a property without discounting it.", date: "11 Nov 2026", readTime: "7 min read", author: "Rohan Shetty", authorImg: "https://i.pravatar.cc/120?img=15", image: estImg("1580587771525-78b9dba3b914", 900), body: "<p>Buyers form an opinion about your property within the first fourteen days. That window sets the anchor for every negotiation that follows.</p><h2>Price to the market, not to your hope</h2><p>The most common seller error is pricing 12% above comparable sales in the belief that negotiation will land at market. In practice, overpriced listings lose the buyers who could actually afford them.</p><h2>Presentation beats discounting</h2><p>Professional photography, decluttering and a fresh coat of paint routinely return more than the equivalent price cut. Buyers discount what they cannot see clearly.</p><blockquote>A 3% price reduction costs more than a 3% staging budget — and the staging budget does not reset your listing history.</blockquote><h2>Know your three comparables</h2><p>Identify three properties sold in your micro-market in the last six months. If you cannot name them, you are not ready to price. Your agent should be able to produce them with dates and registered values.</p>" },
  { id: "b3", title: "Rental Yield vs Capital Appreciation: What Actually Pays", category: "Real Estate Investment", excerpt: "A clear-eyed comparison of cash-flow property and growth property, with the numbers that matter for a ten-year hold.", date: "04 Nov 2026", readTime: "8 min read", author: "Ishita Kapoor", authorImg: "https://i.pravatar.cc/120?img=32", image: estImg("1486406146926-c627a92ad1ab", 900), body: "<p>Every investor eventually chooses a side: cash flow or capital growth. The right answer depends less on the market than on your holding period.</p><h2>Gross yield is a starting point, not an answer</h2><p>Gross yield is annual rent divided by purchase price. Net yield subtracts maintenance, property tax, vacancy and management — and is typically 1.5 to 2 percentage points lower.</p><h2>Where the two strategies diverge</h2><ul><li><strong>Cash flow:</strong> established rental catchments, smaller units, higher yield, slower appreciation.</li><li><strong>Growth:</strong> emerging corridors, larger units, low initial yield, higher appreciation potential.</li></ul><blockquote>If you need the rent to service the loan, buy for yield. If you can carry the asset, buy for growth.</blockquote><h2>Model the exit before the entry</h2><p>Ask who will buy this property from you in ten years. If the answer is 'someone like me, but richer', you are relying on market sentiment rather than fundamentals.</p>" },
  { id: "b4", title: "Designing Interiors That Hold Their Value", category: "Home Interior", excerpt: "The materials, layouts and finishes that age well — and the trends that quietly date a home within five years.", date: "28 Oct 2026", readTime: "6 min read", author: "Divya Raghavan", authorImg: "https://i.pravatar.cc/120?img=45", image: estImg("1600210492486-724fe5c67fb0", 900), body: "<p>Interiors date faster than architecture. The choices that survive a decade tend to be the quietest ones.</p><h2>Invest in what you touch</h2><p>Door handles, taps, switches and flooring are used every day and are expensive to change later. Spend there. Save on decorative elements that are easy to replace.</p><h2>Neutral does not mean beige</h2><p>A restrained palette of warm whites, natural timber and one stone accent gives you room to change art and textiles without redecorating the shell.</p><h3>Three finishes that age well</h3><p>Natural oak or teak veneer, honed stone rather than polished, and matte paint over gloss. All three look better with wear rather than worse.</p>" },
  { id: "b5", title: "Market Trends: Where Indian Cities Are Heading In 2027", category: "Market Trends", excerpt: "Absorption rates, inventory overhang and the corridors gaining real infrastructure momentum across six metros.", date: "21 Oct 2026", readTime: "10 min read", author: "Karthik Reddy", authorImg: "https://i.pravatar.cc/120?img=68", image: estImg("1449844908441-8829872d2607", 900), body: "<p>Three years of strong absorption have changed the shape of most Indian metros. Inventory in prime locations is tighter than it has been in a decade.</p><h2>Supply is the constraint</h2><p>Land in established catchments is scarce and expensive. Most new supply is pushing outward along transit corridors, which shifts the definition of a 'central' address every few years.</p><h2>What to watch</h2><ul><li>Metro and suburban rail extensions</li><li>Approved but unbuilt commercial floor space</li><li>School and hospital openings, not announcements</li><li>Water and drainage infrastructure, rarely priced in</li></ul><blockquote>Infrastructure that is already funded and under construction is priced in. Infrastructure that is merely proposed is not — and may never be.</blockquote><h2>The rental market is the tell</h2><p>Rising rents in a micro-market signal genuine demand. Falling rents with rising prices signal speculation. Watch the rental market before you buy.</p>" },
  { id: "b6", title: "Managing A Rental Property Without Losing Your Weekend", category: "Property Management", excerpt: "Systems for tenant screening, maintenance and renewals that keep a rental portfolio calm rather than chaotic.", date: "14 Oct 2026", readTime: "7 min read", author: "Nisha Patel", authorImg: "https://i.pravatar.cc/120?img=47", image: estImg("1497366811353-6870744d04b2", 900), body: "<p>A rental property is a small business. Most landlord stress comes from treating it as an occasional favour to a tenant.</p><h2>Screen properly, once</h2><p>Employment verification, previous landlord reference and a credit check take two days and prevent most disputes. Do it before signing, not after.</p><h2>Document the condition</h2><p>A dated photo and video walkthrough at handover protects both parties. It also makes the security deposit conversation straightforward at exit.</p><h3>Build a maintenance reserve</h3><p>Set aside 1% of property value annually. Appliances fail in clusters, and a reserve turns an emergency into a scheduled repair.</p>" }
];

const EST_TESTIMONIALS = [
  { name: "Sneha & Vikram Rao", property: "The Verdant Villa, Coimbatore", rating: 5, text: "We viewed eleven villas over four months. Estately was the only agency that told us which ones not to buy — and why. That honesty is why we bought through them.", location: "Coimbatore", photo: "https://i.pravatar.cc/160?img=44" },
  { name: "Arjun Krishnan", property: "Marina Bay Residences, Chennai", rating: 5, text: "The documentation review alone saved us from a title issue that two other agents had missed. The team handled registration end to end.", location: "Chennai", photo: "https://i.pravatar.cc/160?img=13" },
  { name: "Priya Deshmukh", property: "Worli Sea View Apartment, Mumbai", rating: 5, text: "Discreet, fast and genuinely knowledgeable about the building's history. I was shown three apartments and bought the second — no pressure at all.", location: "Mumbai", photo: "https://i.pravatar.cc/160?img=48" },
  { name: "Rahul & Meera Nair", property: "Palm Grove House, Bengaluru", rating: 4, text: "We needed a pet-friendly independent house within a month of relocating. Estately found it in nine days and negotiated a fair rent.", location: "Bengaluru", photo: "https://i.pravatar.cc/160?img=33" },
  { name: "Sanjay Bhatt", property: "Prestige Tech Office Suite, Bengaluru", rating: 5, text: "Leasing 3,500 sq ft for a growing team is complicated. Nisha handled fit-out timelines, the landlord's legal team and our board approval.", location: "Bengaluru", photo: "https://i.pravatar.cc/160?img=52" }
];

const EST_LOCATIONS = [
  "Saravanampatti, Coimbatore", "RS Puram, Coimbatore", "Peelamedu, Coimbatore", "Kalapatti, Coimbatore",
  "Besant Nagar, Chennai", "Adyar, Chennai", "Anna Nagar, Chennai", "Velachery, Chennai", "OMR, Chennai",
  "Indiranagar, Bengaluru", "Koramangala, Bengaluru", "Whitefield, Bengaluru", "Jayanagar, Bengaluru", "Hebbal, Bengaluru",
  "Worli, Mumbai", "Bandra West, Mumbai", "Powai, Mumbai", "Andheri East, Mumbai",
  "Jubilee Hills, Hyderabad", "Gachibowli, Hyderabad", "Banjara Hills, Hyderabad", "Kondapur, Hyderabad",
  "Coonoor Road, Ooty", "Ooty Town, Ooty"
];

const EST_DATA = {
  properties: EST_PROPERTIES, agents: EST_AGENTS, projects: EST_PROJECTS, blogs: EST_BLOGS,
  testimonials: EST_TESTIMONIALS, locations: EST_LOCATIONS, amenities: EST_AMENITIES,
  placeholder: EST_PLACEHOLDER, img: estImg
};

window["EST_DATA"] = EST_DATA;
