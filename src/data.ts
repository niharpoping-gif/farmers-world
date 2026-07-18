import { Product, TickerItem, TrustPoint, AudienceSegment, WhyUsItem, StepItem } from './types';

export const TICKER_ITEMS: TickerItem[] = [
  { id: 't1', text: '🌾 CURRENT STOCK: High-yield SC501 drought-tolerant maize seeds available now at Nakedi Rd store. Call +267 319 1686 to reserve bulk orders.' },
  { id: 't2', text: '💧 IRRIGATION ALERT: Save up to 40% water with our professional drip line systems. Request a custom design from our engineers today.' },
  { id: 't3', text: '🚜 NEW SHIPMENT: Heavy-duty walk-behind petrol cultivators (7HP) and 3-inch petrol water pumps just landed in Gaborone!' },
  { id: 't4', text: '💡 WINTER CROPPING TIP: Ensure proper soil testing before fertilizer application. Talk to our in-store agronomists for custom formulations.' },
  { id: 't5', text: '📍 VISIT OUR STORE: Plot 6382/C, Nakedi Rd, Broadhurst Industrial, Gaborone. Your one-stop shop for Botswana farming success.' },
  { id: 't6', text: '☀️ SOLAR PUMPING: Go grid-free! Check out our stainless steel solar borehole pumps with built-in controllers and solar panel packages.' }
];

export const TRUST_POINTS: TrustPoint[] = [
  {
    id: 'tr1',
    title: 'Gaborone Local Presence',
    description: 'We run a fully stocked retail depot at Plot 6382/C, Nakedi Road, Broadhurst Industrial. Walk in to inspect tools and machinery first-hand.',
    iconName: 'MapPin'
  },
  {
    id: 'tr2',
    title: 'Direct Phone Advisory',
    description: 'Get immediate stock checks, technical specs, and bulk pricing by calling +267 319 1686. We speak the language of Botswana’s growers.',
    iconName: 'PhoneCall'
  },
  {
    id: 'tr3',
    title: 'Water Management Experts',
    description: 'Specialized drip lines, solar pumps, and micro-sprinklers designed specifically for semi-arid environments like Gaborone and Kweneng.',
    iconName: 'Droplet'
  },
  {
    id: 'tr4',
    title: 'In-Stock Spare Parts',
    description: 'We do not leave you stranded. We stock complete backup spares and replacement filters for all pumps, sprayers, and tillers we sell.',
    iconName: 'Wrench'
  }
];

export const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    id: 'aud1',
    title: 'Smallholder Farmers',
    description: 'Maximize your production and protect your investment on active family acreage. We supply starter drip kits, manual seeders, drought-hardy hybrid seeds, and ergonomic hand tools that reduce hard labor and optimize resource use.',
    benefits: [
      'Affordable gravity-fed irrigation kits (no power required)',
      'High-yield seed packets calibrated for dry soil conditions',
      'Hands-on technical tips and in-store crop spacing guides'
    ],
    audienceType: 'Smallholder'
  },
  {
    id: 'aud2',
    title: 'Commercial Growers',
    description: 'Optimize crop yields, control input overheads, and scale your automated crop production. We offer professional-grade HDPE piping, diesel water pumps, bulk certified seeds, heavy machinery, and custom agronomic consultations.',
    benefits: [
      'Bulk fertilizer pricing and structured delivery schedules',
      'Advanced drip irrigation design and solar borehole solutions',
      'Direct contact with machinery specialists for maintenance'
    ],
    audienceType: 'Commercial'
  },
  {
    id: 'aud3',
    title: 'Agri-Businesses & Co-ops',
    description: 'Ensure stable supply lines, wholesale access, and dependable equipment hire or spare parts. We partner with agricultural cooperatives, landscaping contractors, and municipal nurseries across Botswana to provide reliable procurement.',
    benefits: [
      'Flexible wholesale agreements and pre-order pricing',
      'Bespoke chemical and fertilizer distribution services',
      'Direct technical training on equipment operation for farm workers'
    ],
    audienceType: 'Agri-Business'
  }
];

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    id: 'why1',
    title: 'In-Store Agronomic Support',
    description: 'Visit us on Nakedi Road to meet real crop and irrigation advisors. We don’t just sell bags and boxes; we evaluate your water output, soil quality, and target crops to suggest the optimal setup.',
    iconName: 'UserCheck'
  },
  {
    id: 'why2',
    title: 'Arid-Climate Engineering',
    description: 'Botswana’s extreme heat and water scarcity demand smart design. Our drip lines, filtration kits, and solar pumps are hand-selected to operate efficiently with sandy borehole water and high solar radiation.',
    iconName: 'Sun'
  },
  {
    id: 'why3',
    title: 'No Hidden Fees: Price by Enquiry',
    description: 'We believe in honest, custom quotes tailored to your transport logistics and scale. By offering direct enquiries via phone or contact form, we guarantee the best possible price for our clients.',
    iconName: 'FileText'
  },
  {
    id: 'why4',
    title: 'Complete Spares & Servicing Depot',
    description: 'A tool is only as good as its spare parts. Our service desk is always stocked with replacement knapsack nozzles, engine filters, drip fittings, and pump impellers, keeping your farm running continuously.',
    iconName: 'ShieldCheck'
  }
];

export const STEP_ITEMS: StepItem[] = [
  {
    id: 'step1',
    stepNumber: '01',
    title: 'Browse Our Catalog',
    description: 'Explore our curated range of tools, irrigation lines, fertilizers, and machines on this website or in our Gaborone store.'
  },
  {
    id: 'step2',
    stepNumber: '02',
    title: 'Get Free Technical Consultation',
    description: 'Call us at +267 319 1686 or submit an online request. Our specialists will configure the correct specs for your boreholes and acreage.'
  },
  {
    id: 'step3',
    stepNumber: '03',
    title: 'Visit Plot 6382/C or Order Transport',
    description: 'Pick up your ready products from our Broadhurst depot, or coordinate directly with our team to arrange bulk transport to your farm.'
  }
];

export const PRODUCTS: Product[] = [
  // --- Category: tools ---
  {
    id: 'tool1',
    name: 'Falken Heavy-Duty Farmer Wheelbarrow',
    description: 'Deep, heavy-gauge steel tray wheelbarrow with high-tensile frame, solid steel axle, and thick puncture-proof polyurethane tire. Engineered to traverse rough, stony Botswana farmland without failing.',
    category: 'tools',
    iconName: 'Wrench',
    specifications: [
      'Tray Capacity: 85 Litres / 150 kg',
      'Tire: Puncture-Proof Solid Polyurethane',
      'Frame: 32mm Continuous tubular steel',
      'Finish: Corrosion-resistant epoxy coating'
    ],
    badge: 'Popular'
  },
  {
    id: 'tool2',
    name: 'Lasher Carbon Steel Digging Spade',
    description: 'Heavy-duty digging spade forged from high-quality carbon steel. Features a reinforced steel collar, premium hardwood shaft, and ergonomic polypropylene D-grip handle. Ideal for breaking heavy clay soils.',
    category: 'tools',
    iconName: 'Hammer',
    specifications: [
      'Blade: Forged high-carbon steel',
      'Handle Type: Polypropylene Ergonomic D-Grip',
      'Shaft: Kiln-dried African hardwood',
      'Weight: 2.1 kg'
    ]
  },
  {
    id: 'tool3',
    name: 'Professional Bypass Pruning Shears',
    description: 'Premium orchard shears with high-carbon SK5 steel blades and non-slip aluminum alloy handles. Hard-chrome plated blades reduce sap build-up, and the integrated sap groove prevents sticking during heavy pruning.',
    category: 'tools',
    iconName: 'Scissors',
    specifications: [
      'Blade Material: SK5 High-Carbon Steel',
      'Max Cutting Capacity: 22mm diameter branches',
      'Handles: Non-slip cushioned aluminum alloy',
      'Spring: Heavy-duty replaceable coil spring'
    ]
  },
  {
    id: 'tool4',
    name: 'Digital Agritech Soil NPK & pH Meter',
    description: 'Professional digital testing probe for rapid determination of soil pH, soil moisture levels, and primary nutrient concentration (Nitrogen, Phosphorus, Potassium). Essential for targeted and economic fertilizer use.',
    category: 'tools',
    iconName: 'Activity',
    specifications: [
      'Probe Length: 200mm dual metal sensory rods',
      'Parameters: pH, Moisture, Temperature, NPK index',
      'Display: High-contrast LCD with backlight',
      'Power: 9V battery (included)'
    ],
    badge: 'New'
  },
  {
    id: 'tool5',
    name: 'Lasher Professional Pick Mattock',
    description: 'Versatile dual-purpose cultivating tool featuring a pick point on one side for breaking shale and hardened soil, and a wide mattock cutter on the other for slicing roots, digging trenches, and clearing brush.',
    category: 'tools',
    iconName: 'Hammer',
    specifications: [
      'Head Weight: 2.3 kg',
      'Material: Forged high-grade alloy steel',
      'Handle Length: 900mm',
      'Handle Material: Shock-absorbing high-density fiberglass'
    ]
  },
  {
    id: 'tool6',
    name: 'UV-Treated Plastic Harvesting Crates',
    description: 'Heavy-duty, stackable, and nestable perforated picking crates designed for maximum ventilation. Made from high-density virgin HDPE with specialized UV stabilizers to prevent cracking in Botswana sun.',
    category: 'tools',
    iconName: 'Box',
    specifications: [
      'Dimensions: 600mm x 400mm x 300mm',
      'Load Capacity: 30 kg static load',
      'Material: UV-Stabilized HDPE',
      'Design: Open perforated mesh pattern'
    ]
  },
  {
    id: 'tool7',
    name: 'Premium Knapsack Sprayer (16 Litre)',
    description: 'Heavy-duty crop protection knapsack sprayer with manual piston pump, wide opening for safe filling, adjustable pressure nozzle, and comfortable padded cross-shoulder carrying straps.',
    category: 'tools',
    iconName: 'Shield',
    specifications: [
      'Tank Capacity: 16 Litres',
      'Working Pressure: 2.0 to 4.5 Bar',
      'Hose: Reinforced braided PVC (1.2m)',
      'Lance: Extendable stainless steel telescopic lance'
    ],
    badge: 'Best Seller'
  },
  {
    id: 'tool8',
    name: 'Acoustic Bird & Pest Repeller Guard',
    description: 'Solar-powered sonic pest repelling system designed to emit multi-frequency ultrasonic sound sweeps and high-intensity strobe flashes. Safely deters birds, monkeys, and wild pests from active vegetable fields.',
    category: 'tools',
    iconName: 'Volume2',
    specifications: [
      'Coverage Area: Up to 150 square meters',
      'Power Source: Solar panel + rechargeable batteries',
      'Frequencies: 13.5 kHz - 45.5 kHz adjustable',
      'Casing: IP65 weather-proof ABS polymer'
    ]
  },

  // --- Category: irrigation ---
  {
    id: 'irr1',
    name: 'Aquadrop Professional 16mm Drip Line Roll',
    description: 'Premium-grade cylindrical inline drip lateral line with pressure-compensating emitters. Built-in labyrinth flow paths provide exceptional resistance to sand clog, ideal for Gaborone borehole water.',
    category: 'irrigation',
    iconName: 'Droplet',
    specifications: [
      'Diameter: 16mm',
      'Emitter Spacing: 30cm spacing standard',
      'Flow Rate: 1.6 Litres per hour per emitter',
      'Coil Length: 400 meter master roll',
      'Wall Thickness: 1.0mm (heavy wall durable)'
    ],
    badge: 'Core Stock'
  },
  {
    id: 'irr2',
    name: 'Stainless Steel Solar Borehole Pump (24V)',
    description: 'Submersible stainless steel multi-stage screw pump powered directly by 24V solar panels. Includes a smart external MPPT controller to optimize pump revolutions under varying cloud cover.',
    category: 'irrigation',
    iconName: 'Sun',
    specifications: [
      'Voltage: 24V DC input',
      'Max Head: 85 meters vertical lift',
      'Max Flow Rate: 2,500 Litres per hour',
      'Outlet Diameter: 1-inch BSP',
      'Materials: Grade 304 Stainless steel body'
    ],
    badge: 'Recommended'
  },
  {
    id: 'irr3',
    name: 'Pro-Flo Brass Impact Sprinkler Head',
    description: 'Classic double-nozzle overhead agricultural sprinkler forged from solid brass. Features adjustable deflector plates, anti-splash arm, and stainless steel trip springs for smooth part or full-circle coverage.',
    category: 'irrigation',
    iconName: 'Wind',
    specifications: [
      'Thread: 3/4-inch BSP Male Thread',
      'Coverage Radius: 12.5m to 16.5m radius',
      'Operating Pressure: 2.5 to 5.0 Bar',
      'Flow Range: 1.2 to 3.4 cubic meters per hour'
    ]
  },
  {
    id: 'irr4',
    name: 'Gravity-Fed Micro-Drip Starter Kit',
    description: 'All-in-one water-saving irrigation package engineered for small plots, backyard gardens, and tunnels. Operates efficiently under low-pressure gravity feed from a standard elevated water tank.',
    category: 'irrigation',
    iconName: 'Package',
    specifications: [
      'Coverage: Configured to water up to 100 square meters',
      'Included: 100m drip line, punch tool, elbow fittings, tap connector, and mesh filter',
      'Required Head: Minimum 1.5m elevated tank height',
      'Assembly: Simple DIY push-fit connectors'
    ],
    badge: 'Starter Pack'
  },
  {
    id: 'irr5',
    name: 'Smart Dual-Zone Digital Tap Timer',
    description: 'Weatherproof automatic electronic watering scheduler. Integrates two independent motorized valves and customizable cycle times, saving significant water and labour on diversified vegetable crops.',
    category: 'irrigation',
    iconName: 'Clock',
    specifications: [
      'Inlet: 3/4-inch or 1-inch female BSP threads',
      'Batteries: 2x AA alkaline (not included)',
      'Watering Duration: 1 minute up to 240 minutes per zone',
      'Rain Delay: Programmed 24h, 48h, or 72h pauses'
    ]
  },
  {
    id: 'irr6',
    name: 'High-Density HDPE Water Pipe (Class 10)',
    description: 'Heavy-wall high-density polyethylene distribution pipe. Rated for continuous 10 Bar pressure, highly flexible, and heavily UV-stabilized to endure surface exposure across rough open fields.',
    category: 'irrigation',
    iconName: 'Activity',
    specifications: [
      'Outer Diameter: 32mm',
      'Pressure Class: Class 10 (PN10)',
      'Wall Thickness: 2.0mm',
      'Roll Length: 100 meters standard'
    ]
  },
  {
    id: 'irr7',
    name: 'Dual-Chamber Disc Water Filter (2-inch)',
    description: 'Super-robust plastic disc filtration unit featuring a massive surface area and easy-release stainless steel clamp. Highly effective at capturing organic sand and fine silt common in local groundwater.',
    category: 'irrigation',
    iconName: 'Filter',
    specifications: [
      'Inlet/Outlet: 2-inch BSP Male Threads',
      'Filtration Grade: 120 Mesh / 130 Micron',
      'Max Flow Rate: 25 cubic meters per hour',
      'Body Material: Polypropylene housing'
    ]
  },
  {
    id: 'irr8',
    name: 'Solar-Powered Irrigation Controller Valve',
    description: 'Heavy-duty 2-inch latching solenoid valve integrated with an independent solar-charging micro-controller. Ideal for remote farm zones where mains AC electricity is unavailable.',
    category: 'irrigation',
    iconName: 'Cpu',
    specifications: [
      'Solenoid: 9V DC Latching',
      'Enclosure: IP68 completely waterproof rating',
      'Schedule Limits: Up to 6 independent start times per day',
      'Power: Solar panel with built-in backup battery'
    ]
  },

  // --- Category: inputs ---
  {
    id: 'inp1',
    name: 'Certified Hybrid Maize Seed (SC501)',
    description: 'Elite medium-maturity hybrid maize seed highly popular across Botswana. Offers exceptional drought tolerance, quick cob-filling capabilities, and strong resistance to grey leaf spot and cob rot.',
    category: 'inputs',
    iconName: 'Leaf',
    specifications: [
      'Maturity: 120-130 days (Medium early)',
      'Potential Yield: 6.5 to 8.5 Tonnes per hectare',
      'Spacing: 75cm x 25cm recommended planting',
      'Packaging: 10 kg & 25 kg robust woven bags'
    ],
    badge: 'Best Seller'
  },
  {
    id: 'inp2',
    name: 'Premium Compound D Fertilizer (7:14:7)',
    description: 'Basal crop fertilizer enriched with sulphur and zinc. Granular formula optimized for fast root development, sturdy stalks, and general early establishment of maize, sorghum, and vegetable crops.',
    category: 'inputs',
    iconName: 'Layers',
    specifications: [
      'NPK Ratio: 7% Nitrogen, 14% Phosphate, 7% Potash',
      'Secondary: 6.5% Sulphur, 0.5% Zinc',
      'Form: Free-flowing granular',
      'Application Rate: 250-400 kg per hectare basal'
    ]
  },
  {
    id: 'inp3',
    name: 'High-Yield Waltham Butternut Seed (F1)',
    description: 'Vigorous hybrid winter squash seed producing exceptionally uniform pear-shaped fruits with thick, rich orange flesh and tiny seed cavities. Superb shelf-life and high commercial market value.',
    category: 'inputs',
    iconName: 'Leaf',
    specifications: [
      'Type: Waltham Hybrid F1 Butternut',
      'Days to Maturity: 95-105 days from sowing',
      'Fruit Weight: 1.5 kg to 2.2 kg average',
      'Disease Resistance: Powdery Mildew tolerance'
    ],
    badge: 'Market Favorite'
  },
  {
    id: 'inp4',
    name: 'Enriched Cattle Manure Organic Compost',
    description: 'Fully composted and weed-free organic matter sourced from local kraals. Finely sifted and enriched with calcium to improve moisture retention, sand structure, and organic soil biology.',
    category: 'inputs',
    iconName: 'Sprout',
    specifications: [
      'Moisture Content: 15-20% standard dry bulk',
      'Organic Matter: > 45%',
      'Weed Seed Count: Zero (Thermally treated)',
      'Packaging: Large 50 kg bulk bags'
    ]
  },
  {
    id: 'inp5',
    name: 'Sorghum Kalahari Drought-Resistant Seed',
    description: 'Highly specialized local sorghum cultivar bred specifically for sandy soils and ultra-low rainfall. Produces high panicle weights and is ideal for both household consumption and livestock milling.',
    category: 'inputs',
    iconName: 'Leaf',
    specifications: [
      'Variety: Kalahari Red Dwarf Sorghum',
      'Drought Index: Class-A Extreme heat survivor',
      'Maturity: 100 days early maturity',
      'Yield Potential: 3.5 to 4.5 Tonnes per Hectare'
    ]
  },
  {
    id: 'inp6',
    name: 'Calcium Ammonium Nitrate (CAN 28%)',
    description: 'High-quality nitrogenous top-dressing fertilizer with calcium. Provides critical nitrogen in both fast-acting nitrate form and sustained-release ammonium form without acidifying dryland soil.',
    category: 'inputs',
    iconName: 'Layers',
    specifications: [
      'Nitrogen Content: 28% Total Nitrogen',
      'Calcium Content: 13% Calcium Oxide',
      'Form: White dust-free prills',
      'Application: Mid-season top dressing for leafy crops'
    ]
  },
  {
    id: 'inp7',
    name: 'Eco-Shield Organic Neem Bio-Pesticide',
    description: 'Concentrated natural insect growth regulator extracted from pure neem seeds. Effectively controls spider mites, whiteflies, aphids, and diamondback moth larvae on high-value leafy vegetables.',
    category: 'inputs',
    iconName: 'Shield',
    specifications: [
      'Active Ingredient: Pure Cold-Pressed Neem Oil (Azadirachtin)',
      'Dosage: 3ml - 5ml per Litre of water',
      'Harvest Safety: Zero-day pre-harvest interval',
      'Eco Rating: 100% biodegradable, bee-safe on dry application'
    ],
    badge: 'Organic'
  },
  {
    id: 'inp8',
    name: 'Poultry Layer Concentrate (Feed Booster)',
    description: 'Highly concentrated protein, vitamin, and mineral premix designed to be blended with local maize meal. Dramatically improves eggshell thickness, yolk colour, and daily laying percentages.',
    category: 'inputs',
    iconName: 'Package',
    specifications: [
      'Protein Base: 35% Crude Protein',
      'Additives: Calcium, Phosphorus, Lysine, Methionine',
      'Mixing Ratio: 1 part concentrate to 2 parts maize meal',
      'Bag Weight: 50 kg bag'
    ]
  },

  // --- Category: machinery ---
  {
    id: 'mach1',
    name: 'Agropower Petrol Walk-Behind Cultivator (7HP)',
    description: 'Commercial walk-behind rototiller featuring a robust 4-stroke 212cc petrol engine, dual-directional tines, and heavy-duty steel gear transmission. Easily prepares seedbeds, tills orchard rows, and mixes soil inputs.',
    category: 'machinery',
    iconName: 'Settings',
    specifications: [
      'Engine: 7.0 Horsepower, 4-stroke, Air-Cooled OHV',
      'Tilling Width: 750mm to 1050mm adjustable',
      'Tilling Depth: 150mm - 300mm',
      'Gearbox: 2 Forward, 1 Reverse gear manual transmission'
    ],
    badge: 'Top Seller'
  },
  {
    id: 'mach2',
    name: 'Heavy-Duty 3-inch Petrol Water Pump',
    description: 'High-displacement, self-priming centrifugal water pump driven by a commercial petrol engine. Heavy-duty cast iron impeller and mechanical silicon-carbide seals provide exceptional durability against sandy water.',
    category: 'machinery',
    iconName: 'Activity',
    specifications: [
      'Inlet/Outlet: 3-inch (80mm) diameter',
      'Max Delivery: 60,000 Litres per hour (1000L/min)',
      'Max Lift Head: 30 meters vertical',
      'Engine: 6.5HP 196cc pull-start petrol engine'
    ],
    badge: 'Core Stock'
  },
  {
    id: 'mach3',
    name: 'Pro-Mist Motorized 20L Orchard Sprayer',
    description: 'High-capacity motorized knapsack mist blower powered by a durable 2-stroke petrol engine. Features a wide fan-assisted spray nozzle for massive fogging coverage in commercial orchards, citrus rows, and animal pens.',
    category: 'machinery',
    iconName: 'Shield',
    specifications: [
      'Engine: 42cc, 2-stroke petrol engine (1.2 kW)',
      'Tank Capacity: 20 Litres',
      'Horizontal Spray Range: Up to 12 meters horizontal reach',
      'Liquid Output: 0.5 - 4.0 Litres per minute adjustable'
    ]
  },
  {
    id: 'mach4',
    name: 'Hand-Push Precision Single-Row Seeder',
    description: 'Vigorous manual walk-behind precision planter. Features an adjustable gear drive, transparent seed hopper, and specialized seed-selection discs to plant, cover, and compact seeds at exact depths.',
    category: 'machinery',
    iconName: 'PenTool',
    specifications: [
      'Sowing Depth: 35mm - 78mm adjustable',
      'Inter-Seed Spacing: Custom interchangeable gear cogs',
      'Seed Compatibility: Maize, beans, sorghum, sunflower, groundnuts',
      'Weight: 11 kg dry'
    ],
    badge: 'Best Value'
  },
  {
    id: 'mach5',
    name: 'Agropower Motorized Maize Sheller Machine',
    description: 'High-speed stationary maize shelling unit designed to strip dry grains off the cob without cracking the seed. Powered by an electric or petrol motor, saving weeks of manual work.',
    category: 'machinery',
    iconName: 'Cpu',
    specifications: [
      'Shelling Efficiency: > 98%',
      'Processing Capacity: 800 - 1000 kg of cobs per hour',
      'Required Power: 2.2 kW Electric or 5.5HP Petrol engine',
      'Weight: 55 kg'
    ]
  },
  {
    id: 'mach6',
    name: 'Portable Remote Farmstead Generator (3.5kVA)',
    description: 'Compact, low-noise petrol generator fitted with automatic voltage regulation (AVR). Ideal for running livestock electric fencing, lighting remote worker quarters, or operating power tools in off-grid fields.',
    category: 'machinery',
    iconName: 'Tv',
    specifications: [
      'Max Output: 3.5 kVA / 3500 Watts',
      'Rated Output: 2.8 kVA continuous load',
      'Engine Type: 4-Stroke petrol with low-oil shutdown sensor',
      'Outlets: 2x 230V AC sockets, 1x 12V DC outlet'
    ]
  },
  {
    id: 'mach7',
    name: 'Solar-Powered 5km Fence Energizer Kit',
    description: 'High-power electric fence charger housed in an IP65 weatherproof casing. Includes a built-in solar panel and 12V deep-cycle storage battery. Delivers painful but safe electrical pulses to deter predators and confine cattle.',
    category: 'machinery',
    iconName: 'Sun',
    specifications: [
      'Stored Energy: 1.5 Joules input energy',
      'Effective Distance: Powers up to 5 km of multi-strand wire fencing',
      'Battery: Built-in 12V/12Ah rechargeable lead-acid',
      'Casing: Heavy-duty UV-stabilized polycarbonate'
    ],
    badge: 'Solar'
  },
  {
    id: 'mach8',
    name: 'Diesel Hammer Mill & Feed Grinder (10HP)',
    description: 'Industrial-grade farm milling station powered by a high-torque 10HP diesel engine. Rapidly crushes dried maize stalks, cobs, sorghum panicles, and Lucerne hay into customizable livestock feed sizes.',
    category: 'machinery',
    iconName: 'Settings',
    specifications: [
      'Engine Type: 10HP Single-Cylinder Water-Cooled Diesel',
      'Output Capacity: 150 kg - 400 kg per hour depending on sieve size',
      'Sieve Sizes: Interchangeable 2mm, 4mm, and 6mm screens included',
      'Feeding System: Dual hopper system (Grains & Roughage)'
    ]
  }
];
