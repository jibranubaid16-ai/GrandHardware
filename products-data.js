/**
 * Grand Hardware - Product Data Repository
 * Standardized "Aluminium" spelling, verified Google Reviews link,
 * upgraded watermark-free photography, and exact dimensions for zero CLS.
 * Preserves all 17 existing products without fabricating prices or specifications.
 */

const SITE_CONFIG = {
  businessName: "Grand Hardware",
  tagline: "House of Aluminium",
  phoneDisplay: "+91 82405 22314",
  phoneRaw: "+918240522314",
  whatsappNumber: "918240522314",
  email: "grandhardware37@gmail.com",
  address: "37 Grant Street, Near Elite Cinema (Opp. Hotel Heera), Dharmatala, Kolkata, West Bengal 700013",
  mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Grand+Hardware+37+Grant+Street+Kolkata+700013",
  googleReviewsUrl: "https://share.google/FyhdFIi80wvkYeMtG"
};

const PRODUCTS_DATA = [
  {
    id: "top-section",
    slug: "top-section",
    name: "Top Aluminium Section",
    category: "Aluminium Sections",
    isAluminiumSection: true,
    shortDesc: "Upper guide rail and header profile designed for smooth sliding window and door track assemblies.",
    fullDesc: "The Top Aluminium Section is an essential upper track extrusion crafted for sliding window frames, door systems, and architectural partition assemblies. Made from architectural aluminium, it supports smooth alignment and secure retention of sliding panels while resisting wear and weather exposure.",
    applications: [
      "Sliding window upper tracks",
      "Door frame header assemblies",
      "Office partition top guides",
      "Cabinet and display case sliding tracks"
    ],
    features: [
      "Precision-extruded architectural aluminium profile",
      "Corrosion-resistant finish options for long-term durability",
      "Designed for standard sliding rollers and guide wheels",
      "Supports smooth, quiet sliding movement"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/aluminium-track-profiles.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Silver anodized aluminium top track section profiles for sliding windows and doors",
    profileType: "top"
  },
  {
    id: "bottom-section",
    slug: "bottom-section",
    name: "Bottom Aluminium Section",
    category: "Aluminium Sections",
    isAluminiumSection: true,
    shortDesc: "Heavy-duty bottom track profile with integrated roller groove for sliding window and door sashes.",
    fullDesc: "The Bottom Aluminium Section forms the load-bearing lower track for sliding door and window systems. It features internal grooves suited to sliding roller wheels, helping panels glide reliably with steady drainage performance.",
    applications: [
      "Sliding window lower tracks",
      "Balcony and patio sliding door tracks",
      "Commercial entrance sliding systems",
      "Glass partition base rails"
    ],
    features: [
      "Load-bearing lower track extrusion",
      "Formed roller groove for smooth panel movement",
      "Available in mill, anodized or powder-coated finishes",
      "Installs with standard fabrication fasteners"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/aluminium-track-profiles.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Extruded aluminium bottom track profile with roller groove for sliding doors and windows",
    profileType: "bottom"
  },
  {
    id: "a-section",
    slug: "a-section",
    name: "A Section",
    category: "Aluminium Sections",
    isAluminiumSection: true,
    shortDesc: "Versatile A-style architectural profile for mullion joints, structural framing and corner reinforcement.",
    fullDesc: "The A Section aluminium profile is used for structural framing, window mullion connections, and clean joint covers. Its A-shaped geometry adds rigidity while offering a neat architectural finish for modern interiors and shopfronts.",
    applications: [
      "Window and door frame mullions",
      "Architectural partition joint caps",
      "Framing connections for commercial glazing",
      "Custom metal fabrication and enclosures"
    ],
    features: [
      "Distinctive A-shape geometry for structural strength",
      "Clean metallic finish suited to modern interiors",
      "Lightweight yet sturdy extruded construction",
      "Compatible with standard corner keys and brackets"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/office-glass-partition.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Architectural aluminium mullion and partition framing system built with extruded sections",
    profileType: "asection"
  },
  {
    id: "runner",
    slug: "runner",
    name: "Runner Aluminium Section",
    category: "Aluminium Sections",
    isAluminiumSection: true,
    shortDesc: "Dual-track guide runner extrusion for multi-panel sliding doors and partition frames.",
    fullDesc: "The Runner Aluminium Section accommodates multi-track sliding panels in residential and commercial spaces. Its guide channels provide stability, reduce panel wobble and support effortless sliding movement.",
    applications: [
      "Multi-panel sliding patio doors",
      "Wardrobe and cabinet sliding doors",
      "Commercial glass partition systems",
      "Showroom display tracks"
    ],
    features: [
      "Dual-channel guide track extrusion",
      "Geometry designed to reduce sliding friction",
      "Resistant to bending, warping and surface wear",
      "Available for single and bulk fabrication orders"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/aluminium-track-profiles.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Dual-track aluminium runner guide sections for sliding doors and windows",
    profileType: "runner"
  },
  {
    id: "inter-lock",
    slug: "inter-lock",
    name: "Inter Lock Section",
    category: "Aluminium Sections",
    isAluminiumSection: true,
    shortDesc: "Interlocking vertical sash profile for weather sealing, dust protection and sash connection.",
    fullDesc: "The Inter Lock Section is used on meeting stiles of sliding windows and doors. When panels close, opposing Inter Lock profiles engage to help block wind, dust, rainwater and outside noise.",
    applications: [
      "Sliding window meeting stiles",
      "Sliding door interlocking sash edges",
      "Acoustic glass partition seals",
      "Exterior sliding glazing"
    ],
    features: [
      "Precision interlocking lip geometry",
      "Supports brush seals and rubber weather gaskets",
      "Adds stability when sliding panels are locked",
      "Durable extruded aluminium profile"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/euro-casement-window.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Dark anodized aluminium window sash frame demonstrating clean interlocking stile finish",
    profileType: "interlock"
  },
  {
    id: "t-clip",
    slug: "t-clip",
    name: "T-Clip Section",
    category: "Aluminium Sections",
    isAluminiumSection: true,
    shortDesc: "T-shaped retention clip extrusion for glass glazing, trim fastening and panel securing.",
    fullDesc: "The T-Clip Section is a versatile T-profile used for glass glazing retainers, panel mounting and architectural trim fixings. Its T-stem allows secure snap-in or screw-fixed installation across aluminium window and door frames.",
    applications: [
      "Glass panel glazing clips",
      "Ceiling tile and panel framing",
      "Decorative architectural trim strips",
      "Frame panel retention"
    ],
    features: [
      "Precision T-bar geometry for positive retention",
      "Straightforward cut-to-length installation",
      "Corrosion-resistant aluminium construction",
      "Clean finished edge appearance"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/aluminium-extrusions-detail.webp",
    imageWidth: 1400,
    imageHeight: 934,
    alt: "Precision extruded aluminium glazing clip and framing profile cross-sections",
    profileType: "tclip"
  },
  {
    id: "angle",
    slug: "angle",
    name: "Aluminium Angle Section",
    category: "Aluminium Sections",
    isAluminiumSection: true,
    shortDesc: "Standard L-shaped structural angle section for corner joints, brackets and general metalwork.",
    fullDesc: "The Aluminium Angle Section is a staple component in aluminium fabrication. Featuring clean 90-degree L-shaped geometry, it is widely used for frame corner reinforcements, mounting brackets, edge protection and custom structural work.",
    applications: [
      "Window and door frame corner brackets",
      "Structural framework reinforcement",
      "Shelf supports and mounting hardware",
      "Architectural edge trim and protection"
    ],
    features: [
      "Rigid 90-degree extruded L-profile",
      "Strong strength-to-weight ratio",
      "Easy to drill, cut and fasten",
      "Suited to indoor and outdoor fabrication"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/aluminium-angles-tubes.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Brushed silver 90-degree aluminium L-angle sections alongside square tubes and U-channels",
    profileType: "angle"
  },
  {
    id: "square-tube",
    slug: "square-tube",
    name: "Aluminium Square Tube",
    category: "Aluminium Sections",
    isAluminiumSection: true,
    shortDesc: "Hollow square extrusion for structural posts, partition framing and fabricated structures.",
    fullDesc: "The Aluminium Square Tube is a hollow box-section extrusion suited to posts, architectural partition grids, modular furniture frames and commercial display structures where rigidity and clean lines matter.",
    applications: [
      "Support posts and partition uprights",
      "Office partition frame grids",
      "Display racks, furniture and workbench frames",
      "Architectural enclosures and railings"
    ],
    features: [
      "Uniform hollow box-section geometry",
      "Allows concealed routing or internal stiffeners",
      "Clean metallic finish for visible frames",
      "High dimensional consistency for fabrication"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/aluminium-angles-tubes.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Hollow brushed aluminium square tube extrusions stocked at Grand Hardware Kolkata",
    profileType: "squaretube"
  },
  {
    id: "muslim",
    slug: "muslim",
    name: "Muslim Section",
    category: "Aluminium Sections",
    isAluminiumSection: true,
    shortDesc: "Widely used aluminium partition section for commercial office glass partitions and door mullions.",
    fullDesc: "The Muslim Section is a standard architectural profile specified across India for commercial glass partitions, aluminium door mullions and office cabin frames. Built with clip slots, it enables clean fitting of glass panes and composite panels.",
    applications: [
      "Office cabin glass partitions",
      "Commercial door frame mullions",
      "Aluminium composite panel (ACP) framing",
      "Shopfront interior divisions"
    ],
    features: [
      "Industry-standard partition profile geometry",
      "Designed for snap-fit glass bead channels",
      "Reliable rigidity for full-height partitions",
      "Compatible with standard door hinges and hardware"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/office-glass-partition.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Commercial office glass partition framed in anodized aluminium sections",
    profileType: "muslim"
  },
  {
    id: "euro-section",
    slug: "euro-section",
    name: "EURO Section",
    category: "Aluminium Sections",
    isAluminiumSection: true,
    shortDesc: "European groove window profile system for modern casement and acoustic glazing frames.",
    fullDesc: "The EURO Section brings standardized Euro-groove hardware compatibility to architectural windows and doors. It is suited to projects requiring multi-point locking hardware, clean sightlines and dependable sealing.",
    applications: [
      "Casement and tilt-and-turn windows",
      "Modern residential glazing",
      "Commercial facade framing",
      "Acoustic door and window assemblies"
    ],
    features: [
      "Standard Euro-groove channel for multi-point locks",
      "Designed for modern sealing and gasket systems",
      "Clean architectural sightlines",
      "Suited to residential and commercial projects"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/euro-casement-window.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Dark charcoal anodized EURO groove aluminium casement window in natural daylight",
    profileType: "euro"
  },
  {
    id: "industrial-profiles",
    slug: "industrial-profiles",
    name: "Industrial Aluminium Profiles",
    category: "Aluminium Sections",
    isAluminiumSection: false,
    shortDesc: "Heavy-duty structural aluminium extrusions for fabrication rigs, guards and enclosures.",
    fullDesc: "Structural aluminium profiles supplied for industrial fabrication, workstation frames, machine guards and custom project builds.",
    applications: [
      "Machine enclosures and guards",
      "Conveyor and frame assemblies",
      "Custom workshop structures"
    ],
    features: [
      "High structural rigidity",
      "Modular assembly compatibility",
      "Bulk supply enquiries welcome"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/aluminium-stock-bundles.webp",
    imageWidth: 800,
    imageHeight: 320,
    alt: "Grand Hardware and ALOM architectural aluminium extrusion bundles stocked for wholesale",
    profileType: "squaretube"
  },
  {
    id: "aluminium-channels",
    slug: "aluminium-channels",
    name: "Aluminium Channels",
    category: "Aluminium Sections",
    isAluminiumSection: false,
    shortDesc: "U-channel extrusions for glass edge protection, framing and structural rail applications.",
    fullDesc: "Standard U-channel aluminium sections suited to perimeter framing, glass edge capping, partition base tracks and general architectural work.",
    applications: [
      "Glass edge protection",
      "Partition base channels",
      "Structural U-rails and trims"
    ],
    features: [
      "Consistent channel geometry",
      "Clean metallic finish",
      "Easy handling and cutting"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/aluminium-angles-tubes.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Anodized aluminium U-channel extrusions for glass edging and framing",
    profileType: "top"
  },
  {
    id: "window-profiles",
    slug: "window-profiles",
    name: "Aluminium Window Profiles",
    category: "Door & Window Profiles",
    isAluminiumSection: false,
    shortDesc: "Range of window section profiles for casement, sliding and fixed glass window frames.",
    fullDesc: "Our Aluminium Window Profiles provide durable, low-maintenance structural framing for residential buildings, office complexes and commercial spaces across Kolkata and India.",
    applications: [
      "Residential window frames",
      "Office glass windows",
      "Fixed glazing and skylights"
    ],
    features: [
      "Weather-resistant framing",
      "Low maintenance over long service life",
      "Multiple finishes available on enquiry"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/euro-casement-window.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Modern slim-frame aluminium casement window supplied by Grand Hardware Kolkata",
    profileType: "window"
  },
  {
    id: "door-window-profiles",
    slug: "door-window-profiles",
    name: "Aluminium Door & Window Profiles",
    category: "Door & Window Profiles",
    isAluminiumSection: false,
    shortDesc: "Integrated profile systems for swing doors, sliding glass entrances and architectural frames.",
    fullDesc: "Architectural aluminium door and window frame profiles built to handle regular residential and commercial traffic while standing up to Kolkata's climate.",
    applications: [
      "Commercial entrances",
      "Balcony doors",
      "Shopfront glazing frames"
    ],
    features: [
      "Sturdy frame sections",
      "Anodized and powder-coated finish options",
      "Compatible with standard hinges and locks"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/bottom-aluminium-section.webp",
    imageWidth: 550,
    imageHeight: 550,
    alt: "White framed aluminium patio glass door and window assembly",
    profileType: "door"
  },
  {
    id: "sliding-profiles",
    slug: "sliding-profiles",
    name: "Aluminium Sliding Profiles",
    category: "Door & Window Profiles",
    isAluminiumSection: false,
    shortDesc: "2-track and 3-track sliding and folding door profile systems for balconies and interiors.",
    fullDesc: "Versatile sliding and multi-panel profile systems suitable for modern balcony enclosures, patio doors, residential windows and office glass partitions.",
    applications: [
      "Balcony enclosures",
      "Patio sliding and folding doors",
      "Residential sliding windows"
    ],
    features: [
      "Mesh track configuration options",
      "Built for smooth roller travel",
      "Available for single homes and bulk projects"
    ],
    specs: "Exact sizes, wall thicknesses and lengths can be confirmed with our Kolkata sales desk.",
    material: "Aluminium",
    image: "assets/images/products/square-tube-channel.webp",
    imageWidth: 736,
    imageHeight: 736,
    alt: "Silver aluminium multi-panel glass folding and sliding door system",
    profileType: "runner"
  },
  {
    id: "hardware-fittings",
    slug: "hardware-fittings",
    name: "Aluminium Hardware Fittings",
    category: "Hardware Fittings",
    isAluminiumSection: false,
    shortDesc: "Window handles, door hinges, sliding rollers, friction stays and fabrication accessories.",
    fullDesc: "Hardware accessories and fittings sourced for dependable integration with aluminium doors, windows, partitions and cabinets.",
    applications: [
      "Door and window assembly",
      "Sliding roller and track replacement",
      "Cabinet and partition fitting"
    ],
    features: [
      "Practical mechanical reliability",
      "Corrosion-resistant finishes",
      "Compatible with common aluminium profiles"
    ],
    specs: "Available models and finishes can be confirmed with our Kolkata sales desk.",
    material: "Aluminium & Stainless Steel",
    image: "assets/images/products/aluminium-hardware-fittings.webp",
    imageWidth: 900,
    imageHeight: 676,
    alt: "Architectural door handles, matte-black and steel hinges, rollers and friction stays",
    profileType: "hardware"
  },
  {
    id: "kitchen-fittings",
    slug: "kitchen-fittings",
    name: "Kitchen Storage Fittings",
    category: "Hardware Fittings",
    isAluminiumSection: false,
    shortDesc: "Modular aluminium glass cabinet profiles, profile handles and kitchen storage hardware.",
    fullDesc: "Practical modular kitchen hardware including dark aluminium glass shutter profiles, cabinet handles, edging solutions and storage fittings for home interiors.",
    applications: [
      "Modular kitchen aluminium shutters",
      "Drawer profile handles",
      "Pantry and cabinet hardware"
    ],
    features: [
      "Rust-resistant construction",
      "Clean modern fluted-glass and aluminium aesthetics",
      "Matched fittings available at our Grant Street store"
    ],
    specs: "Available models and finishes can be confirmed with our Kolkata sales desk.",
    material: "Aluminium & Steel",
    image: "assets/images/products/kitchen-aluminium-cabinets.webp",
    imageWidth: 736,
    imageHeight: 920,
    alt: "Black anodized aluminium fluted-glass modular kitchen cabinet profile shutters",
    profileType: "hardware"
  }
];

function getAllProducts() {
  return PRODUCTS_DATA;
}

function getProductById(id) {
  return PRODUCTS_DATA.find(p => p.id === id) || null;
}

function getRelatedProducts(currentId, limit = 4) {
  const current = getProductById(currentId);
  if (!current) return PRODUCTS_DATA.slice(0, limit);
  const sameCat = PRODUCTS_DATA.filter(p => p.id !== currentId && p.category === current.category);
  const others = PRODUCTS_DATA.filter(p => p.id !== currentId && p.category !== current.category);
  return [...sameCat, ...others].slice(0, limit);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SITE_CONFIG, PRODUCTS_DATA, getAllProducts, getProductById, getRelatedProducts };
}
