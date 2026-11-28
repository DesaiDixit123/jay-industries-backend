import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDatabase from '../config/database.js';
import Company from '../models/Company.js';
import Banner from '../models/Banner.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Service from '../models/Service.js';
import Capability from '../models/Capability.js';
import Industry from '../models/Industry.js';
import Gallery from '../models/Gallery.js';
import FAQ from '../models/FAQ.js';
import SiteContent from '../models/SiteContent.js';

dotenv.config();

/**
 * Idempotent upsert helper:
 * - Inserts record if it does not exist.
 * - Updates record ONLY if `isDemoRecord !== false` (preserves production edits).
 * - Never touches Enquiry records.
 */
async function safeUpsert(Model, filter, data) {
  const existing = await Model.findOne(filter);
  if (existing) {
    if (existing.isDemoRecord === false) {
      return existing;
    }
    Object.assign(existing, data, { isDemoRecord: true });
    await existing.save();
    return existing;
  }
  return Model.create({ ...data, isDemoRecord: true });
}

const seedDatabase = async () => {
  try {
    await connectDatabase();
    console.log('[Seed] Starting idempotent database seed for JAY INDUSTRIES...');

    // 1. Company Profile
    await safeUpsert(
      Company,
      { key: 'primary' },
      {
        key: 'primary',
        name: 'JAY INDUSTRIES',
        tagline: 'ISO 9001:2015 Certified | "JAY" Brand Fire Fighting Equipments',
        logo: {
          wordmark: 'JAY',
          accentText: 'INDUSTRIES',
          markType: 'geometric-monogram',
          imageUrl: '',
        },
        description:
          'An ISO 9001:2015 certified, Ahmedabad-based manufacturer of "JAY" Brand Fire Fighting Equipments including M.S. & Stainless Steel Fire Hose Boxes, Fire Hose Cabinets, Fire Duct Doors, Fire Hose Reel Drums, and custom safety enclosures manufactured as per BIS specifications with ISI Mark.',
        email: 'jayindustries1617@gmail.com',
        phone: '+91 99986 86413',
        secondaryPhone: '',
        locationShort: 'Kathwada, Ahmedabad, Gujarat, India',
        address:
          'Keshav Industrial Estate, B-16, Singarwa - Bhuvaladi Rd, Bhuvaladi, Kathwada, Ahmedabad – 382430, Gujarat, India',
        workingHours: 'Mon – Sat: 09:00 AM – 06:30 PM IST',
        socialLinks: {
          linkedin: 'https://linkedin.com',
          instagram: '',
          facebook: '',
          youtube: '',
        },
        seoTitle: 'JAY INDUSTRIES | MS & SS Standard And Custom Fire Hose Box & Cabinet Manufacturer India',
        seoDescription:
          'ISO 9001:2015 certified Ahmedabad-based manufacturer of JAY Brand M.S. & Stainless Steel Fire Hose Boxes, Fire Hose Cabinets, Fire Duct Doors, Fire Hose Reel Drums, and Safety Equipments built to BIS specifications with ISI Mark.',
      }
    );

    // 2. Hero Banners (3 slides)
    const bannerRecords = [
      {
        slug: 'manufacturing-excellence',
        eyebrow: 'PRECISION INDUSTRIAL MANUFACTURING',
        title: 'Engineering Excellence.\nManufacturing the Future.',
        description:
          'Delivering precision-engineered industrial products and manufacturing solutions designed for performance, durability, and reliability.',
        desktopImage: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840180/jay-industries/hero/hero-manufacturing.jpg',
        mobileImage: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840180/jay-industries/hero/hero-manufacturing.jpg',
        imageAlt: 'Modern industrial sheet metal manufacturing facility with precision machinery',
        primaryButtonText: 'Explore Our Products',
        primaryButtonLink: '#products',
        secondaryButtonText: 'Discover Our Capabilities',
        secondaryButtonLink: '#infrastructure',
        displayOrder: 1,
        isActive: true,
      },
      {
        slug: 'fire-safety-equipment',
        eyebrow: 'BUILT FOR SAFETY',
        title: 'Protection Engineered.\nReliability Delivered.',
        description:
          'Purpose-built fire safety equipment and customized manufacturing solutions for demanding industrial and commercial applications.',
        desktopImage: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840179/jay-industries/hero/hero-fire-safety.jpg',
        mobileImage: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840179/jay-industries/hero/hero-fire-safety.jpg',
        imageAlt: 'Signal-red powder-coated mild steel fire hose cabinets and fire hose reel drums',
        primaryButtonText: 'View Product Range',
        primaryButtonLink: '#products',
        secondaryButtonText: 'Request a Quote',
        secondaryButtonLink: '#contact',
        displayOrder: 2,
        isActive: true,
      },
      {
        slug: 'custom-metal-fabrication',
        eyebrow: 'CUSTOM ENGINEERING SOLUTIONS',
        title: 'Your Requirements.\nOur Engineering.',
        description:
          'Customized steel fabrication solutions developed around your project specifications and industrial requirements.',
        desktopImage: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840177/jay-industries/hero/hero-fabrication.jpg',
        mobileImage: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840177/jay-industries/hero/hero-fabrication.jpg',
        imageAlt: 'Precision industrial steel fabrication and controlled welding operations',
        primaryButtonText: 'Explore Our Services',
        primaryButtonLink: '#services',
        secondaryButtonText: 'Discuss Your Project',
        secondaryButtonLink: '#contact',
        displayOrder: 3,
        isActive: true,
      },
    ];

    for (const banner of bannerRecords) {
      await safeUpsert(Banner, { slug: banner.slug }, banner);
    }

    // 3. Product Categories (4 categories)
    const categoryRecords = [
      {
        name: 'Fire Safety Equipment',
        slug: 'fire-safety-equipment',
        description: 'Purpose-built enclosures and protective cabinets engineered for firefighting readiness.',
        displayOrder: 1,
        isActive: true,
      },
      {
        name: 'Hose Boxes',
        slug: 'hose-boxes',
        description: 'Single-door and double-door mild steel fire hose storage cabinets.',
        displayOrder: 2,
        isActive: true,
      },
      {
        name: 'Hose Reel Drums',
        slug: 'hose-reel-drums',
        description: 'Heavy-duty wall-mounted swinging hose reel drum assemblies.',
        displayOrder: 3,
        isActive: true,
      },
      {
        name: 'Steel Fabrication',
        slug: 'steel-fabrication',
        description: 'Custom-fabricated architectural railings, safety grills, and industrial metal components.',
        displayOrder: 4,
        isActive: true,
      },
    ];

    const categoryMap = {};
    for (const cat of categoryRecords) {
      const doc = await safeUpsert(Category, { slug: cat.slug }, cat);
      categoryMap[cat.slug] = doc._id;
    }

    // 4. Products (8 demonstration records)
    const productRecords = [
      {
        name: 'M.S. Hose Box — Single Door',
        slug: 'ms-hose-box-single-door',
        categoryId: categoryMap['hose-boxes'],
        shortDescription:
          'Rigid mild steel single-door hose cabinet with clear glass viewing window and positive lock latch.',
        description:
          'Engineered for dependable protection of single fire hoses and branch pipes across industrial plants, commercial corridors, and residential risers. Fabricated from cold-rolled mild steel sheet with folded edges for structural rigidity and finished with a weather-resistant red powder coat.',
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840197/jay-industries/products/ms-hose-box-single.jpg', 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840165/jay-industries/gallery/gallery-1.jpg'],
        material: 'Cold-Rolled Mild Steel (CRCA) Sheet',
        finish: 'Signal Red Epoxy-Polyester Powder Coating',
        specifications: [
          { label: 'Door Configuration', value: 'Single Hinged Door with Viewing Glass' },
          { label: 'Mounting Type', value: 'Wall-Mounted / Stand-Mounted' },
          { label: 'Sheet Thickness', value: 'Available on Request (Multiple Gauges)' },
          { label: 'Dimensions', value: 'Standard & Custom Sizes Available on Request' },
          { label: 'Locking Mechanism', value: 'Keyed Lock with Break-Glass Key Box' },
        ],
        customizationOptions: [
          'Custom sheet metal gauge options',
          'Stainless steel or mild steel hardware',
          'Custom external dimensions and mounting brackets',
          'Screen-printed identification markings on request',
        ],
        applications: [
          'Industrial Manufacturing Plants',
          'Commercial Office Complexes',
          'Warehouses & Logistics Parks',
          'Residential High-Rise Corridors',
        ],
        isFeatured: true,
        displayOrder: 1,
        isActive: true,
      },
      {
        name: 'M.S. Hose Box — Double Door',
        slug: 'ms-hose-box-double-door',
        categoryId: categoryMap['hose-boxes'],
        shortDescription:
          'High-capacity double-door mild steel cabinet designed to house twin fire hose rolls and nozzle assemblies.',
        description:
          'Built for high-coverage fire hydrant stations requiring storage for two standard delivery hoses and a branch pipe. Features dual symmetrical doors with reinforced hinges, clear glass inspection panes, and corrosion-resistant powder-coated surfaces.',
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840196/jay-industries/products/ms-hose-box-double.jpg', 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840172/jay-industries/gallery/gallery-6.jpg'],
        material: 'Cold-Rolled Mild Steel (CRCA) Sheet',
        finish: 'Signal Red Powder-Coated Finish',
        specifications: [
          { label: 'Door Configuration', value: 'Double Hinged Doors with Dual Glass Panes' },
          { label: 'Mounting Type', value: 'Wall-Mounted / Pedestal Stand Compatible' },
          { label: 'Sheet Thickness', value: 'Available on Request' },
          { label: 'Internal Capacity', value: 'Twin Hose Storage + Branch Pipe Holder' },
          { label: 'Dimensions', value: 'Available on Request' },
        ],
        customizationOptions: [
          'Custom pedestal stand fabrication',
          'Weatherproof rubber gasket lining for outdoor installations',
          'Custom powder-coat shade and thickness',
          'Optional internal divider shelves',
        ],
        applications: [
          'External Yard Hydrant Points',
          'Heavy Industrial Facilities',
          'Large Commercial Malls & Airports',
          'Educational & Hospital Campuses',
        ],
        isFeatured: true,
        displayOrder: 2,
        isActive: true,
      },
      {
        name: 'Fire Hose Reel Drum',
        slug: 'fire-hose-reel-drum',
        categoryId: categoryMap['hose-reel-drums'],
        shortDescription:
          'Wall-mounted swinging mild steel hose reel drum engineered for smooth unwinding and reliable first-aid firefighting.',
        description:
          'Precision-formed steel side plates and a balanced central hub deliver effortless 180-degree swinging deployment during emergency response. Designed for long service life with smooth rotational alignment and durable red powder coating.',
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840193/jay-industries/products/fire-hose-reel-drum.jpg', 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840169/jay-industries/gallery/gallery-2.jpg'],
        material: 'Pressed Mild Steel Drum with Precision Hub Assembly',
        finish: 'Anti-Corrosive Red Powder Coating',
        specifications: [
          { label: 'Mounting Configuration', value: 'Swinging Wall-Mounted Bracket' },
          { label: 'Swing Range', value: '180° Smooth Pivot Bracket' },
          { label: 'Hose Compatibility', value: 'Available on Request' },
          { label: 'Inlet & Nozzle Fittings', value: 'Available on Request' },
          { label: 'Drum Dimensions', value: 'Available on Request' },
        ],
        customizationOptions: [
          'Custom wall bracket geometry',
          'Left-hand or right-hand feed orientation',
          'Supply as drum-only or integrated enclosure assembly',
        ],
        applications: [
          'Commercial Buildings & Parking Structures',
          'Manufacturing Shop Floors',
          'Hotels & Hospitality Venues',
          'Healthcare & Institutional Corridors',
        ],
        isFeatured: true,
        displayOrder: 3,
        isActive: true,
      },
      {
        name: 'Wall-Mounted Fire Hose Cabinet',
        slug: 'wall-mounted-fire-hose-cabinet',
        categoryId: categoryMap['fire-safety-equipment'],
        shortDescription:
          'Architectural wall-mounted fire hose cabinet with clean recessed styling for modern commercial interiors.',
        description:
          'Combining industrial durability with refined architectural proportions, this wall-mounted cabinet integrates cleanly into lobbies, corridors, and institutional interiors. Precision-bent flanges and concealed hardware ensure an uncluttered appearance without compromising rapid access.',
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840198/jay-industries/products/wall-mounted-cabinet.jpg', 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840202/jay-industries/services/service-hose-box.jpg'],
        material: 'Mild Steel with Optional Brushed Trim Frame',
        finish: 'Matte or Gloss Signal Red Powder Coat',
        specifications: [
          { label: 'Installation Style', value: 'Surface or Semi-Recessed Wall Mount' },
          { label: 'Door Style', value: 'Flush-Fit Single Door with Recessed Handle' },
          { label: 'Sheet Gauge', value: 'Available on Request' },
          { label: 'Viewing Window', value: 'Clear Glass / Solid Steel Door Option' },
          { label: 'Dimensions', value: 'Available on Request' },
        ],
        customizationOptions: [
          'Recessed or surface-mount flange profiles',
          'Custom architectural color matching',
          'Combined hose reel and extinguisher layout',
        ],
        applications: [
          'Corporate Office Towers',
          'Luxury Hotels & Resorts',
          'Hospitals & Diagnostic Centers',
          'Modern Residential Towers',
        ],
        isFeatured: true,
        displayOrder: 4,
        isActive: true,
      },
      {
        name: 'Customized Fire Safety Cabinet',
        slug: 'customized-fire-safety-cabinet',
        categoryId: categoryMap['fire-safety-equipment'],
        shortDescription:
          'Bespoke multi-compartment fire safety storage cabinet built to exact project drawings and site specifications.',
        description:
          'Manufactured to order for complex industrial and infrastructure sites requiring combined storage for hose reels, fire extinguishers, landing valves, and emergency gear. Engineered from client drawings with tailored ventilation louvers, shelving, and locking hardware.',
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840192/jay-industries/products/custom-safety-cabinet.jpg', 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840200/jay-industries/services/service-custom-safety.jpg'],
        material: 'Heavy-Duty Mild Steel / Stainless Steel on Request',
        finish: 'Industrial Grade Powder Coating (Custom Shades Available)',
        specifications: [
          { label: 'Configuration', value: 'Multi-Compartment Custom Layout' },
          { label: 'Ventilation', value: 'Precision Punched Louver Panels' },
          { label: 'Sheet Thickness', value: 'Available on Request' },
          { label: 'Mounting', value: 'Floor-Standing / Wall-Mounted' },
          { label: 'Dimensions', value: 'Built to Client Specifications' },
        ],
        customizationOptions: [
          'Custom internal partitioning for extinguishers & hose reels',
          'Weather-sealed outdoor cabinet construction',
          'Custom locking systems and signage cutouts',
        ],
        applications: [
          'Petrochemical & Process Facilities',
          'Power & Infrastructure Substations',
          'Large Logistics & Cold Storage Hubs',
          'Custom MEP Contracting Projects',
        ],
        isFeatured: true,
        displayOrder: 5,
        isActive: true,
      },
      {
        name: 'Industrial Steel Railing',
        slug: 'industrial-steel-railing',
        categoryId: categoryMap['steel-fabrication'],
        shortDescription:
          'Heavy-duty welded mild steel handrail and mezzanine guardrail systems engineered for industrial safety.',
        description:
          'Fabricated from structural mild steel sections and tubular profiles for staircases, elevated walkways, catwalks, and industrial mezzanines. Cleanly welded joints, smooth ground seams, and durable protective coatings ensure structural integrity and a refined finish.',
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840195/jay-industries/products/industrial-steel-railing.jpg', 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840171/jay-industries/gallery/gallery-5.jpg'],
        material: 'Structural Mild Steel Pipes & Flat Sections',
        finish: 'Primer + Industrial Enamel or Powder Coating',
        specifications: [
          { label: 'Construction', value: 'Fully Welded Modular or Custom Sections' },
          { label: 'Section Profile', value: 'Round / Square / Rectangular Tube Options' },
          { label: 'Height & Pitch', value: 'Fabricated to Site Drawings' },
          { label: 'Mounting Base', value: 'Anchor Base Plates or Core-Mounted Posts' },
          { label: 'Load Specifications', value: 'Available on Request' },
        ],
        customizationOptions: [
          'Custom balustrade spacing and kick-plates',
          'Hot-dip galvanized or matte powder-coated finishes',
          'Modular bolt-together sections for rapid site installation',
        ],
        applications: [
          'Factory Mezzanines & Catwalks',
          'Industrial Staircases & Ramps',
          'Commercial & Residential Balconies',
          'Infrastructure Walkways',
        ],
        isFeatured: false,
        displayOrder: 6,
        isActive: true,
      },
      {
        name: 'Industrial Safety Grill',
        slug: 'industrial-safety-grill',
        categoryId: categoryMap['steel-fabrication'],
        shortDescription:
          'Precision-welded mild steel perimeter, window, and machinery safety grills for industrial security.',
        description:
          'Designed to safeguard factory windows, ventilation shafts, equipment enclosures, and service zones. Built using accurately jigged mild steel bars and frames for consistent alignment, rigid weld strength, and long-term weather protection.',
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840194/jay-industries/products/industrial-safety-grill.jpg', 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840169/jay-industries/gallery/gallery-3.jpg'],
        material: 'Mild Steel Solid Bars, Angles & Channels',
        finish: 'Anti-Rust Primer & Powder-Coated Finish',
        specifications: [
          { label: 'Frame Construction', value: 'Welded M.S. Angle / Box Frame' },
          { label: 'Pattern', value: 'Linear, Mesh, or Custom Geometric Pattern' },
          { label: 'Bar Thickness', value: 'Available on Request' },
          { label: 'Dimensions', value: 'Made to Site Measurements' },
          { label: 'Installation', value: 'Bracket-Mounted or Grout-Fixed' },
        ],
        customizationOptions: [
          'Custom bar spacing and mesh apertures',
          'Hinged access panels with padlock hasps',
          'Exterior-grade zinc-rich primer coating',
        ],
        applications: [
          'Industrial Sheds & Utility Rooms',
          'Warehouse Windows & Ventilators',
          'Machinery Perimeter Guarding',
          'Commercial & Institutional Buildings',
        ],
        isFeatured: false,
        displayOrder: 7,
        isActive: true,
      },
      {
        name: 'Custom Fabricated Metal Components',
        slug: 'custom-fabricated-metal-components',
        categoryId: categoryMap['steel-fabrication'],
        shortDescription:
          'Precision sheet metal brackets, enclosures, mounting frames, and welded sub-assemblies built to drawing.',
        description:
          'End-to-end contract sheet metal fabrication for OEMs, contractors, and industrial facilities. From accurate cutting and hydraulic bending to precision welding and surface finishing, every component is produced with repeatable dimensional consistency.',
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840191/jay-industries/products/custom-metal-components.jpg', 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840187/jay-industries/manufacturing/cap-cutting-bending.jpg'],
        material: 'Mild Steel, Galvanized Iron (GI) & Sheet Metal Alloys',
        finish: 'Raw, Primer-Coated, or Powder-Coated',
        specifications: [
          { label: 'Processes', value: 'Cutting, Bending, Punching, Welding & Finishing' },
          { label: 'Batch Sizes', value: 'Prototype Runs to Bulk Production Orders' },
          { label: 'Material Thickness', value: 'Available on Request' },
          { label: 'Tolerances', value: 'Per Client Engineering Drawing' },
          { label: 'Documentation', value: 'Inspection Checklists Available on Request' },
        ],
        customizationOptions: [
          'Fabrication directly from 2D/3D CAD files or physical samples',
          'Custom hole patterns, slots, and threaded inserts',
          'Dedicated packaging for OEM assembly lines',
        ],
        applications: [
          'OEM Equipment Enclosures & Brackets',
          'MEP & HVAC Mounting Assemblies',
          'Electrical & Control Panel Housings',
          'General Industrial Infrastructure',
        ],
        isFeatured: true,
        displayOrder: 8,
        isActive: true,
      },
    ];

    for (const prod of productRecords) {
      await safeUpsert(Product, { slug: prod.slug }, prod);
    }

    // 5. Services (6 database-driven services)
    const serviceRecords = [
      {
        title: 'M.S. Hose Box Manufacturing',
        slug: 'ms-hose-box-manufacturing',
        description:
          'Dedicated production of single-door, double-door, and wall-mounted mild steel fire hose boxes with consistent folding precision and durable powder-coated finishes.',
        detailedDescription:
          'Our hose box production workflow focuses on clean sheet metal forming, rigid corner welding, smooth door hinge alignment, and uniform surface finishing for reliable long-term field performance across indoor and outdoor installations.',
        highlights: [
          'Single-door and double-door configurations',
          'Consistent powder-coat surface finish',
          'Bulk project supply readiness',
        ],
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840202/jay-industries/services/service-hose-box.jpg',
        icon: 'Box',
        displayOrder: 1,
        isActive: true,
      },
      {
        title: 'Hose Reel Drum Manufacturing',
        slug: 'hose-reel-drum-manufacturing',
        description:
          'Precision-engineered wall-mounted swinging fire hose reel drums designed for smooth rotation, balanced geometry, and dependable emergency readiness.',
        detailedDescription:
          'Each hose reel drum is formed and assembled with strict attention to concentric alignment, sturdy mounting brackets, and corrosion-resistant coatings so emergency crews can deploy hoses without binding or drag.',
        highlights: [
          'Balanced drum plates and rigid swing brackets',
          'Corrosion-resistant industrial coating',
          'Compatible with standard commercial installations',
        ],
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840203/jay-industries/services/service-hose-reel.jpg',
        icon: 'Disc',
        displayOrder: 2,
        isActive: true,
      },
      {
        title: 'Customized Fire Safety Equipment',
        slug: 'customized-fire-safety-equipment',
        description:
          'Tailored fire safety cabinets, multi-compartment housings, and bespoke protective enclosures engineered to meet unique architectural or site layouts.',
        detailedDescription:
          'When standard off-the-shelf enclosures do not fit project constraints, our fabrication team works from your specifications to deliver custom dimensions, recess flanges, louver patterns, and specialized mounting structures.',
        highlights: [
          'Built to site drawings and MEP schedules',
          'Custom compartmentation and hardware options',
          'Architectural finish matching available',
        ],
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840200/jay-industries/services/service-custom-safety.jpg',
        icon: 'ShieldCheck',
        displayOrder: 3,
        isActive: true,
      },
      {
        title: 'Precision Steel Fabrication',
        slug: 'precision-steel-fabrication',
        description:
          'End-to-end sheet metal cutting, hydraulic bending, structural welding, and assembly for industrial railings, safety grills, and custom metal components.',
        detailedDescription:
          'We partner with industrial buyers, builders, and contractors to fabricate accurate mild steel components—from structural railings and safety grills to bespoke mounting brackets and enclosures.',
        highlights: [
          'Accurate sheet cutting, forming, and welding',
          'Repeatable batch production consistency',
          'Clean weld finishing and protective coatings',
        ],
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840203/jay-industries/services/service-steel-fabrication.jpg',
        icon: 'Wrench',
        displayOrder: 4,
        isActive: true,
      },
      {
        title: 'Order Fulfilment and Delivery',
        slug: 'order-fulfilment-and-delivery',
        description:
          'Structured production scheduling, protective industrial packaging, and coordinated dispatch support for single-site and multi-phase bulk orders.',
        detailedDescription:
          'Every completed batch is carefully wrapped to prevent surface abrasion during transit, clearly labeled by project specification, and dispatched on schedule to keep your site timelines on track.',
        highlights: [
          'Protective multi-layer transit packaging',
          'Phased delivery scheduling for large projects',
          'Transparent dispatch coordination',
        ],
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840201/jay-industries/services/service-fulfilment.jpg',
        icon: 'Truck',
        displayOrder: 5,
        isActive: true,
      },
      {
        title: 'Product Consultation and Support',
        slug: 'product-consultation-and-support',
        description:
          'Responsive technical guidance on material selection, enclosure sizing, customization feasibility, and quotation planning from initial inquiry to delivery.',
        detailedDescription:
          'Our engineering sales specialists assist contractors, procurement teams, and project engineers in specifying the right enclosure gauges, mounting configurations, and fabrication approaches for their exact application.',
        highlights: [
          'Material and finish selection guidance',
          'Fast, transparent quotation turnaround',
          'Dedicated post-order coordination',
        ],
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840199/jay-industries/services/service-consultation.jpg',
        icon: 'Headphones',
        displayOrder: 6,
        isActive: true,
      },
    ];

    for (const svc of serviceRecords) {
      await safeUpsert(Service, { slug: svc.slug }, svc);
    }

    // 6. Manufacturing Capabilities / Infrastructure (6 illustrative demo items)
    const capabilityRecords = [
      {
        slug: 'sheet-metal-fabrication',
        title: 'Sheet Metal Fabrication',
        description:
          'Structured sheet metal processing workflows engineered for consistent panel geometry, clean edges, and dependable structural rigidity across every production run.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840189/jay-industries/manufacturing/cap-sheet-metal.jpg',
        displayOrder: 1,
        isActive: true,
      },
      {
        slug: 'cutting-and-bending',
        title: 'Cutting and Bending',
        description:
          'Controlled sheet shearing and precision forming operations that deliver crisp flange angles, tight enclosure seams, and repeatable dimensional accuracy.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840187/jay-industries/manufacturing/cap-cutting-bending.jpg',
        displayOrder: 2,
        isActive: true,
      },
      {
        slug: 'welding-and-assembly',
        title: 'Welding and Assembly',
        description:
          'Skilled fabrication welding and hardware assembly ensuring strong structural joints, smooth hinge movement, and reliable alignment on every enclosure and frame.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840191/jay-industries/manufacturing/cap-welding-assembly.jpg',
        displayOrder: 3,
        isActive: true,
      },
      {
        slug: 'surface-finishing',
        title: 'Surface Finishing',
        description:
          'Thorough surface pre-treatment and uniform industrial powder coating designed to resist corrosion, abrasion, and demanding environmental exposure.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840190/jay-industries/manufacturing/cap-surface-finishing.jpg',
        displayOrder: 4,
        isActive: true,
      },
      {
        slug: 'product-inspection',
        title: 'Product Inspection',
        description:
          'Stage-wise dimensional checks, finish reviews, and functional door-and-latch verification conducted prior to packaging and release.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840188/jay-industries/manufacturing/cap-inspection.jpg',
        displayOrder: 5,
        isActive: true,
      },
      {
        slug: 'packaging-and-dispatch',
        title: 'Packaging and Dispatch',
        description:
          'Damage-resistant wrapping, corner protection, and organized loading workflows built to safeguard finished products through transit to project sites.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840189/jay-industries/manufacturing/cap-packaging.jpg',
        displayOrder: 6,
        isActive: true,
      },
    ];

    for (const cap of capabilityRecords) {
      await safeUpsert(Capability, { slug: cap.slug }, cap);
    }

    // 7. Industries We Serve (8 editorial items)
    const industryRecords = [
      {
        slug: 'industrial-manufacturing',
        name: 'Oil, Gas & Power Sector',
        description:
          'Heavy-duty M.S. & S.S. fire hose cabinets, hose reel drums, and fire duct doors engineered for refineries and power plants.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840185/jay-industries/industries/ind-manufacturing.jpg',
        gridSpan: 'large',
        displayOrder: 1,
        isActive: true,
      },
      {
        slug: 'commercial-buildings',
        name: 'Commercial & Corporate Towers',
        description:
          'Clean architectural fire safety enclosures and fire duct doors tailored for modern corporate offices and retail hubs.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840181/jay-industries/industries/ind-commercial.jpg',
        gridSpan: 'standard',
        displayOrder: 2,
        isActive: true,
      },
      {
        slug: 'warehouses-and-logistics',
        name: 'Warehouses & Industrial Plants',
        description:
          'High-visibility fire safety cabinets and perimeter safety grills engineered for large-scale manufacturing and distribution centers.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840187/jay-industries/industries/ind-warehouses.jpg',
        gridSpan: 'standard',
        displayOrder: 3,
        isActive: true,
      },
      {
        slug: 'residential-projects',
        name: 'Residential Projects',
        description:
          'Simple-to-install hose boxes, fire duct doors, and precision fabricated railings for multi-story housing developments.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840186/jay-industries/industries/ind-residential.jpg',
        gridSpan: 'standard',
        displayOrder: 4,
        isActive: true,
      },
      {
        slug: 'educational-institutions',
        name: 'Educational Campuses',
        description:
          'Reliable fire safety storage solutions and protective grills suited for university campuses and schools.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840182/jay-industries/industries/ind-education.jpg',
        gridSpan: 'standard',
        displayOrder: 5,
        isActive: true,
      },
      {
        slug: 'healthcare-facilities',
        name: 'Hospitals & Healthcare',
        description:
          'Precision-finished recessed M.S. & S.S. fire safety cabinets designed for clean, accessible hospital corridors.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840183/jay-industries/industries/ind-healthcare.jpg',
        gridSpan: 'wide',
        displayOrder: 6,
        isActive: true,
      },
      {
        slug: 'infrastructure-projects',
        name: 'Airports & Infrastructure',
        description:
          'BIS-compliant and ISI-marked fire fighting equipment enclosures for airports, metro stations, and civic utilities.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840185/jay-industries/industries/ind-infrastructure.jpg',
        gridSpan: 'standard',
        displayOrder: 7,
        isActive: true,
      },
      {
        slug: 'hospitality',
        name: 'Hotels & Hospitality',
        description:
          'Aesthetically refined fire safety cabinets, fire duct doors, and custom metalwork for hotels and resorts.',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840184/jay-industries/industries/ind-hospitality.jpg',
        gridSpan: 'standard',
        displayOrder: 8,
        isActive: true,
      },
    ];

    for (const ind of industryRecords) {
      await safeUpsert(Industry, { slug: ind.slug }, ind);
    }

    // 8. Gallery (8 distinct images)
    const galleryRecords = [
      {
        slug: 'finished-fire-hose-cabinets',
        title: 'Powder-Coated M.S. Fire Hose Cabinets',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840165/jay-industries/gallery/gallery-1.jpg',
        category: 'Fire Hose Cabinets',
        aspectHint: 'landscape',
        displayOrder: 1,
        isActive: true,
      },
      {
        slug: 'hose-reel-drum-assembly',
        title: 'Precision Fire Hose Reel Drum Assembly',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840169/jay-industries/gallery/gallery-2.jpg',
        category: 'Hose Reel Drums',
        aspectHint: 'square',
        displayOrder: 2,
        isActive: true,
      },
      {
        slug: 'fabricated-metal-components',
        title: 'Custom Fabricated Mild Steel Components',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840169/jay-industries/gallery/gallery-3.jpg',
        category: 'Metal Fabrication',
        aspectHint: 'portrait',
        displayOrder: 3,
        isActive: true,
      },
      {
        slug: 'industrial-machinery-bay',
        title: 'Sheet Metal Forming & Processing Floor',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840170/jay-industries/gallery/gallery-4.jpg',
        category: 'Industrial Machinery',
        aspectHint: 'landscape',
        displayOrder: 4,
        isActive: true,
      },
      {
        slug: 'precision-welding-bay',
        title: 'Structural Steel Welding & Fabrication',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840171/jay-industries/gallery/gallery-5.jpg',
        category: 'Welding & Fabrication',
        aspectHint: 'square',
        displayOrder: 5,
        isActive: true,
      },
      {
        slug: 'finished-product-inspection',
        title: 'Finished Enclosure Inspection & Alignment',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840172/jay-industries/gallery/gallery-6.jpg',
        category: 'Quality Inspection',
        aspectHint: 'portrait',
        displayOrder: 6,
        isActive: true,
      },
      {
        slug: 'factory-environment-stock',
        title: 'Organized Raw Steel Stock & Factory Floor',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840174/jay-industries/gallery/gallery-7.jpg',
        category: 'Factory Environment',
        aspectHint: 'landscape',
        displayOrder: 7,
        isActive: true,
      },
      {
        slug: 'packaging-and-dispatch-bay',
        title: 'Protective Packaging & Dispatch Readiness',
        image: 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840175/jay-industries/gallery/gallery-8.jpg',
        category: 'Packaging & Dispatch',
        aspectHint: 'landscape',
        displayOrder: 8,
        isActive: true,
      },
    ];

    for (const item of galleryRecords) {
      await safeUpsert(Gallery, { slug: item.slug }, item);
    }

    // 9. FAQs (6 questions)
    const faqRecords = [
      {
        slug: 'what-products-do-you-manufacture',
        question: 'What products do you manufacture?',
        answer:
          'We manufacture M.S. Single-Door and Double-Door Fire Hose Boxes, Wall-Mounted Fire Hose Cabinets, Fire Hose Reel Drums, Customized Fire Safety Cabinets, Industrial Steel Railings, Safety Grills, and custom-fabricated mild steel components.',
        displayOrder: 1,
        isActive: true,
      },
      {
        slug: 'do-you-offer-customized-product-dimensions',
        question: 'Do you offer customized product dimensions?',
        answer:
          'Yes. Alongside standard commercial sizes, we manufacture fire safety enclosures and fabricated steel components to your exact dimensional drawings, wall recess requirements, and mounting specifications.',
        displayOrder: 2,
        isActive: true,
      },
      {
        slug: 'what-materials-are-available',
        question: 'What materials are available?',
        answer:
          'Our core product range is manufactured using cold-rolled mild steel (CRCA) sheets and structural mild steel sections in multiple gauge options. Galvanized steel and stainless steel fabrication options can also be discussed based on project requirements.',
        displayOrder: 3,
        isActive: true,
      },
      {
        slug: 'do-you-accept-bulk-industrial-orders',
        question: 'Do you accept bulk industrial orders?',
        answer:
          'Yes. We support both project-based bulk orders for contractors, builders, and industrial facilities as well as recurring OEM supply schedules with phased delivery coordination.',
        displayOrder: 4,
        isActive: true,
      },
      {
        slug: 'how-can-i-request-a-quotation',
        question: 'How can I request a quotation?',
        answer:
          'You can submit your product selection, required quantities, and project specifications directly through our Request a Quote form below, or reach our engineering sales desk via phone or email for immediate assistance.',
        displayOrder: 5,
        isActive: true,
      },
      {
        slug: 'do-you-provide-delivery-support',
        question: 'Do you provide delivery support?',
        answer:
          'Yes. We provide protective industrial packaging and coordinated logistics dispatch to deliver finished consignments safely to your warehouse or project site.',
        displayOrder: 6,
        isActive: true,
      },
    ];

    for (const faq of faqRecords) {
      await safeUpsert(FAQ, { slug: faq.slug }, faq);
    }

    // 10. SiteContent (All editable landing-page sections)
    const siteContentRecords = [
      {
        sectionKey: 'capability-strip',
        heading: 'Core Manufacturing Pillars',
        content: {
          items: [
            {
              title: 'Precision Engineering',
              subtitle: 'Accurate forming & dimensional consistency',
              icon: 'Compass',
            },
            {
              title: 'Custom Manufacturing',
              subtitle: 'Built around client specifications',
              icon: 'Sliders',
            },
            {
              title: 'Quality-Focused Production',
              subtitle: 'Stage-wise material & finish checks',
              icon: 'ShieldCheck',
            },
            {
              title: 'Dedicated Customer Support',
              subtitle: 'Responsive quotation & dispatch coordination',
              icon: 'Headphones',
            },
          ],
        },
        isActive: true,
      },
      {
        sectionKey: 'about',
        eyebrow: 'WHO WE ARE — ISO 9001:2015 CERTIFIED',
        heading: 'Engineering Strength.\nDelivering Confidence.',
        subheading: 'Famous "JAY" Brand Fire Fighting Equipments',
        description:
          'JAY INDUSTRIES is an ISO 9001:2015 certified, Ahmedabad-based leading manufacturer of renowned "JAY" Brand Fire Fighting Equipments—including M.S. & Stainless Steel Fire Hose Boxes, Fire Hose Cabinets, Fire Duct Doors, Fire Hose Reel Drums, and Industrial Safety Equipments.',
        content: {
          secondaryParagraph:
            'Manufactured as per BIS specifications and offered with the ISI Mark, our equipment serves airports, hospitals, hotels, power plants, oil & gas refineries, and commercial establishments. We also manufacture specialized enclosures according to customer samples, drawings, and critical project requirements—earning repeat orders for simple installation and dependable field usage.',
          sectionLabel: 'ISO 9001:2015 & BIS / ISI COMPLIANT MANUFACTURING',
          ctaText: 'Discover Our Infrastructure',
          ctaLink: '#infrastructure',
          pillars: [
            'ISO 9001:2015 Quality Systems',
            'BIS Specifications & ISI Mark',
            'M.S. & Stainless Steel Custom Builds',
            'Simple Installation & Usage',
            'Drawing & Sample-Based Fabrication',
          ],
        },
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840170/jay-industries/gallery/gallery-4.jpg', 'https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840191/jay-industries/manufacturing/cap-welding-assembly.jpg'],
        isActive: true,
      },
      {
        sectionKey: 'products',
        eyebrow: 'OUR PRODUCT RANGE',
        heading: 'Precision Built.\nPerformance Driven.',
        description:
          'Explore our engineered portfolio of fire safety cabinets, hose reel drums, and custom mild steel fabrication built for commercial and industrial longevity.',
        isActive: true,
      },
      {
        sectionKey: 'services',
        eyebrow: 'INDUSTRIAL SERVICES',
        heading: 'Industrial Solutions.\nBuilt Around Your Needs.',
        description:
          'From standard fire safety equipment manufacturing to custom drawing-based steel fabrication, our capabilities scale to your project schedule.',
        isActive: true,
      },
      {
        sectionKey: 'infrastructure',
        eyebrow: 'OUR CAPABILITIES',
        heading: 'Where Precision\nMeets Production.',
        description:
          'An integrated fabrication workflow combining disciplined sheet metal forming, controlled welding, uniform powder coating, and systematic final inspection.',
        isActive: true,
      },
      {
        sectionKey: 'industries',
        eyebrow: 'SECTORS WE SUPPORT',
        heading: 'Engineered for Diverse\nBuilt Environments.',
        description:
          'Our fire safety enclosures and custom metal fabrications serve demanding industrial, commercial, institutional, and infrastructure developments.',
        isActive: true,
      },
      {
        sectionKey: 'why-choose-us',
        eyebrow: 'WHY JAY INDUSTRIES',
        heading: 'Built on Quality.\nDriven by Commitment.',
        description:
          'Procurement teams and project engineers rely on us for consistent build quality, transparent communication, and dependable fulfillment.',
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840188/jay-industries/manufacturing/cap-inspection.jpg'],
        content: {
          benefits: [
            {
              title: 'Precision Manufacturing',
              description:
                'Accurate cutting, folding, and assembly practices that maintain tight alignment and structural integrity across every batch.',
              icon: 'Cpu',
            },
            {
              title: 'Durable Material Selection',
              description:
                'Carefully sourced mild steel sheets, structural sections, and industrial coatings selected for demanding operational environments.',
              icon: 'Layers',
            },
            {
              title: 'Customized Product Solutions',
              description:
                'Flexible fabrication for non-standard enclosure dimensions, gauge preferences, mounting styles, and architectural finishes.',
              icon: 'Settings',
            },
            {
              title: 'Quality-Focused Production',
              description:
                'Structured stage-by-stage verification of weld strength, door alignment, coating uniformity, and hardware operation.',
              icon: 'CheckCircle2',
            },
            {
              title: 'Efficient Order Coordination',
              description:
                'Clear production schedules, protective transit packaging, and reliable dispatch planning for single or phased bulk deliveries.',
              icon: 'ClipboardCheck',
            },
            {
              title: 'Dedicated Customer Assistance',
              description:
                'Direct access to knowledgeable team members for technical clarifications, rapid quotations, and responsive order updates.',
              icon: 'Users',
            },
          ],
        },
        isActive: true,
      },
      {
        sectionKey: 'process',
        eyebrow: 'HOW WE WORK',
        heading: 'A Structured Path from\nBrief to Delivery.',
        description:
          'Every standard or customized manufacturing order follows a clear five-stage execution workflow.',
        content: {
          steps: [
            {
              number: '01',
              title: 'Requirement Discussion',
              description:
                'Understanding your application, site environment, required quantities, and delivery timeline.',
              icon: 'MessageSquare',
            },
            {
              number: '02',
              title: 'Product Specifications',
              description:
                'Finalizing dimensions, steel gauge, finish shade, hardware layout, and customization drawings.',
              icon: 'FileText',
            },
            {
              number: '03',
              title: 'Quotation and Approval',
              description:
                'Providing a transparent commercial proposal with lead times for formal project sign-off.',
              icon: 'FileCheck2',
            },
            {
              number: '04',
              title: 'Manufacturing and Inspection',
              description:
                'Executing fabrication, powder coating, assembly, and multi-point dimensional and finish checks.',
              icon: 'Factory',
            },
            {
              number: '05',
              title: 'Packaging and Delivery',
              description:
                'Securing finished units in protective transit packaging for timely dispatch to your site.',
              icon: 'PackageCheck',
            },
          ],
        },
        isActive: true,
      },
      {
        sectionKey: 'gallery',
        eyebrow: 'FACILITY & PRODUCT SHOWCASE',
        heading: 'Inside Our Craft &\nProduction Floor.',
        description:
          'A visual look at our finished fire safety enclosures, custom fabricated steelwork, and industrial manufacturing environment.',
        isActive: true,
      },
      {
        sectionKey: 'quality',
        eyebrow: 'QUALITY POLICY & STANDARDS',
        heading: 'World-Class Fire Safety.\nZero Compromise.',
        description:
          'It is the Quality Policy of JAY INDUSTRIES to provide a complete range of world-class Fire Hose Boxes, Fire Hose Cabinets, Fire Hose Reels, Fire Duct Doors, and Fire Fighting & Safety Equipments that meet or exceed the stated and implied needs of our customers—achieving complete customer satisfaction while meeting national and international standards.',
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840172/jay-industries/gallery/gallery-6.jpg'],
        content: {
          certifications: ['ISO 9001:2015 Certified', 'BIS Specifications', 'ISI Marked Equipment'],
          policyCommitment:
            'Through goal-oriented Quality Management Systems, continuous improvement, disciplined workmanship, and strict adherence to regulatory requirements, we continually elevate product performance.',
          checkpoints: [
            {
              title: 'ISO 9001:2015 Quality Management',
              description:
                'Goal-oriented quality management systems driving repeatable accuracy and continuous improvement across every batch.',
            },
            {
              title: 'BIS Specifications & ISI Mark Compliance',
              description:
                'Fire fighting equipment engineered in line with BIS standards and offered with ISI Mark for critical infrastructure projects.',
            },
            {
              title: 'M.S. & S.S. Material Verification',
              description:
                'Incoming Mild Steel and Stainless Steel sheets, hardware, and fittings verified before fabrication begins.',
            },
            {
              title: 'Dimensional & Finish Inspection',
              description:
                'Fold angles, fire duct door squareness, lock alignment, and powder-coated finishes inspected thoroughly.',
            },
            {
              title: 'Final Pre-Dispatch Approval',
              description:
                'Complete operational verification for simple site installation and reliable long-term field performance.',
            },
          ],
        },
        isActive: true,
      },
      {
        sectionKey: 'faq',
        eyebrow: 'FREQUENTLY ASKED QUESTIONS',
        heading: 'Clear Answers for\nProcurement & Engineers.',
        description:
          'Quick guidance on our product range, customization capabilities, bulk ordering, and quotation process.',
        content: {
          ctaText: 'Contact Our Team',
          ctaLink: '#contact',
        },
        isActive: true,
      },
      {
        sectionKey: 'cta',
        eyebrow: 'START YOUR PROJECT',
        heading: "Let's Build Something\nThat Performs.",
        description:
          'Discuss your industrial manufacturing and fire safety equipment requirements with our team.',
        images: ['https://res.cloudinary.com/dvappeqip/image/upload/f_auto,q_auto/v1795840177/jay-industries/hero/hero-fabrication.jpg'],
        content: {
          primaryButtonText: 'Request a Custom Quote',
          primaryButtonLink: '#contact',
          secondaryButtonText: 'Contact Our Team',
          secondaryButtonLink: '#contact',
        },
        isActive: true,
      },
      {
        sectionKey: 'contact',
        eyebrow: 'REQUEST A QUOTATION',
        heading: 'Connect With Our\nEngineering Sales Team.',
        description:
          'Share your product requirements, custom dimensions, or bulk project schedule. Every enquiry is logged with a dedicated reference number for prompt follow-up.',
        isActive: true,
      },
    ];

    for (const sec of siteContentRecords) {
      await safeUpsert(SiteContent, { sectionKey: sec.sectionKey }, sec);
    }

    console.log('[Seed] Database seeding completed cleanly without touching enquiry records.');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('[Seed] Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();
