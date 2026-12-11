/**
 * Content for the commodity guide pages (/commodity/<slug>/).
 * One entry per cargo type. Edit text here; the page template picks it up automatically.
 */
export type Guide = {
  slug: string;
  group: string;
  title: string;
  summary: string;
  fit: string;
  packing: string[];
  docs: string[];
  rules: string[];
  problems: [string, string][];
  hs: [string, string][];
};

export const GUIDES: Guide[] = [
  {
    slug: "food-and-edible-goods", group: "Food and agriculture", title: "Food and edible goods",
    summary: "Dry, well-sealed food is best protected from heat, humidity and taint throughout an ASEAN port-to-port or worldwide journey. This guide focuses on preventing damage and supporting buyer clearance.",
    fit: "A standard 20-foot or 40-foot dry container is usually appropriate for shelf-stable food; reserve controlled-temperature capacity for the conditions printed on the product.",
    packing: [
      "Use new, food-grade cartons or bags, and keep food well away from chemicals, soap and anything with a strong smell.",
      "Inspect the container before loading and reject any with residue, stains or odours.",
      "Palletise cartons, shrink-wrap each pallet and add corner boards so stacked cartons keep their shape.",
      "Add desiccant or a container liner when the route passes through humid ports or the journey is long.",
    ],
    docs: [
      "Product specification sheets and ingredient lists",
      "Certificate of origin where the importer needs it for duty or permits",
      "Health or analysis certificate if the destination authority asks for one",
      "Import permit or licence where the destination requires one",
    ],
    rules: [
      "Labels must meet destination rules on language, ingredients, allergens and expiry or best-before dates.",
      "Many countries require food importers to be registered or licensed before goods arrive.",
      "Meat, dairy, eggs and some plant products often need special permits, or are restricted altogether.",
    ],
    problems: [
      ["Condensation and mould", "Warm cargo loaded into a cold container sweats. Let goods settle at ambient temperature first, and use liners and desiccant on humid routes."],
      ["Odour taint", "Food absorbs smells from neighbouring cargo. Ship it in its own container, or load it well away from chemicals."],
      ["Short shelf life on arrival", "Transit and clearance eat into shelf life. Confirm the remaining shelf life your buyer needs before you book."],
    ],
    hs: [
      ["Chapters 16 to 21", "Prepared foods: meat and fish preparations, sugar goods, cocoa, cereal and bakery products, vegetable and fruit preparations, miscellaneous food"],
      ["Chapter 04", "Dairy produce, birds' eggs and natural honey"],
      ["Chapter 15", "Animal and vegetable fats and oils"],
    ],  },
  {
    slug: "refrigerated-and-perishable-goods", group: "Food and agriculture", title: "Refrigerated and perishable goods",
    summary: "Fresh and frozen goods retain quality only while temperature, ventilation and handling remain under control. The emphasis here is an uninterrupted cold chain from packing point to consignee.",
    fit: "Sea movement calls for a tested reefer, while air cargo needs early bookings and tight airport cutoffs because perishable freight has little delay tolerance.",
    packing: [
      "Pre-cool the product to its carrying temperature before loading. A reefer holds temperature; it does not cool warm cargo.",
      "Pre-trip the reefer and confirm it reaches the set temperature while empty.",
      "Use ventilated cartons for fresh produce and stack so air can flow through and around the load, never blocking the floor channels.",
      "Keep the load below the red load line and leave space at the door end so cold air circulates.",
    ],
    docs: [
      "Temperature and ventilation instructions for the carrier",
      "Phytosanitary or health certificate where the destination requires one",
      "Temperature data-logger reports on request",
      "Import permit for animal or plant products where applicable",
    ],
    rules: [
      "Chilled and frozen products have different set points; set them as the product specification says, not as a rule of thumb.",
      "Plant and animal products usually need official certificates, and some are barred from certain origins.",
      "Mixed loads should only combine products that share temperature, humidity and ventilation needs.",
    ],
    problems: [
      ["Cold chain break", "A gap between the packing house and the reefer ruins fresh produce. Plan gate-in times tightly and keep the product chilled while it waits."],
      ["Ripening and chilling injury", "Some fruit ripens too fast, and some is damaged by temperatures that are too low. Follow the product's own carrying range."],
      ["Power loss at a terminal", "Ask your forwarder about plug-in times and monitoring, and keep a logger in the cargo to document any excursion."],
    ],
    hs: [
      ["Chapters 02 and 03", "Meat and edible offal; fish and seafood"],
      ["Chapters 07 and 08", "Edible vegetables; edible fruit and nuts"],
      ["Chapter 04", "Dairy produce and eggs"],
    ],  },
  {
    slug: "processed-and-packaged-food", group: "Food and agriculture", title: "Processed and packaged food",
    summary: "Shelf-stable convenience foods can move efficiently across Southeast Asian borders, but market-specific labels and remaining-life requirements often determine acceptance. Prepare the pack and market file before dispatch.",
    fit: "A dry 20-foot or 40-foot unit normally handles shelf-stable lines; heat-sensitive chocolate or similar products may justify temperature-controlled carriage.",
    packing: [
      "Use sealed, undamaged primary packaging and strong outer cartons rated for stacking weight.",
      "Pack heavier cartons at the bottom and keep tins, jars and glass from pressing on softer packaging.",
      "Protect against heat: avoid loading chocolate, confectionery or oils into a hot container in a sunny yard.",
      "Mark each carton with product name, batch or lot number and expiry date.",
    ],
    docs: [
      "Batch or lot list with production and expiry dates",
      "Certificate of analysis or health certificate where required",
      "Label artwork or a label compliance check for the destination",
      "Import licence or registration number of the importer",
    ],
    rules: [
      "Labels must meet destination rules on language, nutrition panel, ingredients, allergens and importer details.",
      "Some additives, colours and preservatives allowed in one market are restricted in another.",
      "Many markets require a minimum remaining shelf life on arrival.",
    ],
    problems: [
      ["Label rejection", "Check the label against destination requirements before production, because relabelling after arrival is slow and costly."],
      ["Heat damage", "Melted or separated products are common in summer. Ask about temperature-controlled options for sensitive lines."],
      ["Dented or leaking packs", "Stack within the cartons' rated load and use edge protection so pallets survive handling."],
    ],
    hs: [
      ["Chapters 19 and 20", "Cereal, flour and bakery products; vegetable, fruit and nut preparations"],
      ["Chapter 21", "Miscellaneous edible preparations, including sauces and soups"],
      ["Chapter 22", "Beverages (water, soft drinks, alcoholic drinks)"],
    ],  },
  {
    slug: "spices", group: "Food and agriculture", title: "Spices",
    summary: "Spices lose quality when dampness, pests or foreign aromas enter the pack. Clean, dry handling also helps a shipment meet food and residue requirements.",
    fit: "Standard dry containers suit most spice cargo. On humid monsoon legs or long routes, isolate the lot and protect it from odorous neighbouring freight.",
    packing: [
      "Use new multi-wall bags or lined cartons that are sealed and food-grade.",
      "Dry the product to its specified moisture level before packing, and avoid bagging when it is still warm.",
      "Line the container and use desiccant, particularly for monsoon-season or long transits.",
      "Do not load spices with chemicals, fish products, tea or other aromatic cargo.",
    ],
    docs: [
      "Certificate of analysis for moisture and contaminants where requested",
      "Phytosanitary certificate where the destination requires one",
      "Fumigation certificate if the cargo was treated",
      "Certificate of origin for duty preferences",
    ],
    rules: [
      "Many countries set residue and contaminant limits, including for pesticides and mould toxins.",
      "Some destinations require fumigation or heat treatment, and a treated container may need clear warnings on the doors.",
      "Food import registration and labelling rules apply to packaged retail spices.",
    ],
    problems: [
      ["Mould and caking", "Excess moisture causes both. Control moisture at packing and use liners and desiccant."],
      ["Cross-contamination of flavour", "Keep different spices apart and in their own sealed packs."],
      ["Rejected on residue tests", "Ask suppliers for recent lab results and keep records of treatments."],
    ],
    hs: [
      ["Chapter 09", "Coffee, tea, maté and spices, including pepper (0904), nutmeg and cardamom (0908), seeds such as cumin (0909) and ginger, saffron and turmeric (0910)"],
      ["Chapter 21", "Sauces, mixed seasonings and condiments"],
    ],  },
  {
    slug: "rice", group: "Food and agriculture", title: "Rice",
    summary: "Rice can be affected by excess humidity, insects and changing moisture levels between origin and destination. Clean packing and complete plant-health records help protect grain quality on arrival.",
    fit: "Bagged rice fits a 20-foot or 40-foot dry container; loose rice generally needs a lined container and a controlled loading method.",
    packing: [
      "Check that grain moisture is at a safe storage level, generally around 14% or below, before loading.",
      "Use clean, dry, odour-free containers and line the walls with kraft paper or a bulk liner.",
      "Stack bags in a tight, interlocked pattern and brace the door end so the load cannot shift.",
      "Add desiccant bags or ventilation measures for long voyages through warm, humid ports.",
    ],
    docs: [
      "Phytosanitary certificate",
      "Fumigation certificate where treatment was applied",
      "Quality or analysis certificate showing grade, moisture and broken grain",
      "Certificate of origin",
    ],
    rules: [
      "Phytosanitary rules protect importing countries from pests; most require a certificate issued at origin.",
      "Importers may need permits or fall under quotas and minimum import price rules in some markets.",
      "Pesticide and contaminant limits can apply, including for arsenic and heavy metals in certain markets.",
    ],
    problems: [
      ["Moisture damage and mould", "Container sweat is the main risk. Use liners, desiccant and well-ventilated loading."],
      ["Insect infestation", "Clean containers, proper fumigation and dry grain prevent most infestations."],
      ["Weight shortage claims", "Weigh at loading and agree tolerance with the buyer, since bags lose or gain moisture in transit."],
    ],
    hs: [
      ["Heading 1006", "Rice, including paddy, husked, semi-milled or milled and broken rice"],
      ["Heading 1101 to 1104", "Cereal flours and milled products, where relevant"],
    ],  },
  {
    slug: "wheat-and-grains", group: "Food and agriculture", title: "Wheat and grains",
    summary: "Bulk or bagged grain must arrive dry, pest-free and within contracted grade. Moisture management and traceable inspection records are the first safeguards.",
    fit: "Choose bagged dry-container service for smaller lots, or liner-equipped containers and bulk vessels for larger volumes, subject to route and handling limits.",
    packing: [
      "Test moisture at loading and reject grain above the agreed level.",
      "Inspect containers for cleanliness, holes and previous cargo residues.",
      "Use a bulk liner for loose grain, and make sure the liner is sealed and supported at the door.",
      "Distribute weight evenly: grain is dense and can overload one end of a container.",
    ],
    docs: [
      "Phytosanitary certificate",
      "Certificate of quality and quantity from an independent inspector",
      "Fumigation certificate if applicable",
      "Import permit or quota certificate where required",
    ],
    rules: [
      "Most countries inspect grain on arrival for pests, weed seeds and contaminants.",
      "Maximum limits apply for mycotoxins and pesticide residues, and they vary by market.",
      "Genetically modified grain faces specific approval and labelling rules in some markets.",
    ],
    problems: [
      ["Heating and spoilage", "Moist grain can heat itself. Control moisture at origin and avoid long waits in hot yards."],
      ["Contamination", "Pests and residues from earlier cargo can get in. Inspect each container."],
      ["Disputes over grade", "Use an independent surveyor at loading and keep retained samples."],
    ],
    hs: [
      ["Chapter 10", "Cereals, including wheat (1001), rye, barley, oats, maize (1005), rice (1006) and sorghum (1007)"],
      ["Chapter 11", "Products of the milling industry, including flours"],
    ],  },
  {
    slug: "cotton", group: "Food and agriculture", title: "Cotton",
    summary: "Raw cotton needs dry, secure handling because damp fibre, heat and contamination can reduce grade and create safety concerns. The origin bale record should follow the shipment.",
    fit: "Compressed 40-foot dry or high-cube units are common; the final decision should balance bale volume, tare and destination payload limits.",
    packing: [
      "Use tightly pressed bales wrapped in intact covering with strapping that is not rusty or loose.",
      "Load into dry containers with clean floors, and avoid contact with oil, grease or chemicals.",
      "Stow bales snugly and brace the door end, since bales can re-expand and push against doors.",
      "Keep bales off wet floors and cover the cargo if the yard is rainy.",
    ],
    docs: [
      "Quality or classing certificate showing grade and staple length",
      "Phytosanitary certificate where required",
      "Certificate of origin",
      "Weight certificate from loading",
    ],
    rules: [
      "Cotton is a plant product, so importing countries may require a phytosanitary certificate.",
      "Carriers can restrict or inspect cargo with fire risk, and bales with signs of heating may be refused.",
      "Origin and sustainability documentation is increasingly asked for by brands and retailers.",
    ],
    problems: [
      ["Fire and smouldering", "Never load bales that are damp, oily or hot. Report any heating and follow carrier instructions."],
      ["Moisture and staining", "Use dry containers and tarpaulin cover during loading."],
      ["Count and weight disputes", "Mark every bale and record weights at loading."],
    ],
    hs: [
      ["Heading 5201 to 5203", "Cotton not carded or combed, cotton waste, and carded or combed cotton"],
      ["Heading 5205 and 5208", "Cotton yarn and woven cotton fabric, if you ship processed products"],
    ],  },
  {
    slug: "agricultural-inputs", group: "Food and agriculture", title: "Agricultural inputs",
    summary: "Seeds and fertiliser products are tied to planting calendars and can deteriorate or react in unsuitable conditions. Permits and transport classification should precede booking.",
    fit: "Dry 20-foot units carry many bagged inputs. Select climate-controlled space for sensitive seed lots and obtain dangerous-goods approval for regulated fertiliser or chemical inputs.",
    packing: [
      "Use strong, moisture-resistant bags or drums with sealed closures, and label them clearly.",
      "Keep fertilisers away from food, seed and fibre cargo to prevent contamination.",
      "For seed lots, keep them in cool, dry conditions and avoid contact with chemicals.",
      "Stow bags in an interlocked pattern and use dunnage to protect against moisture from the floor.",
    ],
    docs: [
      "Certificate of analysis for fertilisers",
      "Phytosanitary certificate and seed quality certificate for seeds",
      "Safety data sheet for pesticides and chemical inputs",
      "Import permit or product registration where required",
    ],
    rules: [
      "Some fertilisers, such as ammonium nitrate, are classed as dangerous goods and have special rules.",
      "Pesticides must usually be registered in the destination country.",
      "Seeds often need phytosanitary certificates and may be restricted by variety.",
    ],
    problems: [
      ["Caking and moisture damage", "Fertiliser clumps when it absorbs water. Use sealed bags, liners and dry containers."],
      ["Missed season", "A late shipment can lose a whole crop cycle. Plan transit and clearance with a buffer."],
      ["Misdeclared hazard class", "Check each product's safety data sheet and declare it correctly."],
    ],
    hs: [
      ["Chapter 31", "Fertilisers"],
      ["Heading 3808", "Insecticides, fungicides, herbicides and similar products"],
      ["Heading 1209", "Seeds, fruit and spores for sowing"],
    ],  },
  {
    slug: "general-agricultural-produce", group: "Food and agriculture", title: "General agricultural produce",
    summary: "Farm produce should be clean, dry and separated into traceable lots before export. Plant-health controls are especially important for raw products moving between countries.",
    fit: "Match the unit to the commodity: ventilated or dry containers for suitable dry produce, and reefers for fresh items needing temperature control.",
    packing: [
      "Clean and dry produce before packing, and remove soil, stones and plant debris.",
      "Use ventilated bags or crates for products that give off moisture or heat.",
      "Fumigate or treat where the destination demands, and keep certificates with the shipment.",
      "Separate lots by origin and harvest date so any problem can be traced.",
    ],
    docs: [
      "Phytosanitary certificate",
      "Fumigation or heat-treatment certificate where applicable",
      "Certificate of origin",
      "Quality inspection report",
    ],
    rules: [
      "Plant-health inspections can stop shipments that contain pests, soil or restricted species.",
      "Wood used for packing must meet ISPM 15 treatment and marking standards.",
      "Some products have quotas, tariffs or seasonal import windows.",
    ],
    problems: [
      ["Pest findings at the border", "Clean packing, treated wood and correct fumigation prevent most holds."],
      ["Spoilage in transit", "Ventilate, dry and match the container type to the product."],
      ["Grade disputes", "Use an independent inspector at loading and keep samples."],
    ],
    hs: [
      ["Chapters 06 to 14", "Live plants, vegetables, fruit, coffee and spices, cereals, oil seeds, plaiting materials and vegetable products"],
      ["Chapter 12", "Oil seeds and oleaginous fruits; industrial and medicinal plants"],
    ],  },
  {
    slug: "beauty-and-personal-care", group: "Consumer goods, retail and e-commerce", title: "Beauty and personal care",
    summary: "Creams, liquids and sprays are vulnerable to leaks, heat, freeze damage and transport restrictions. Market registration and formulation controls are equally important.",
    fit: "Most finished cosmetics fit dry containers. Temperature-sensitive formulas may need controlled transit, while aerosols and alcohol-based goods require dangerous-goods review.",
    packing: [
      "Seal bottles and tubes, and use inner dividers or void fill to stop movement and breakage.",
      "Place liquids upright in leak-proof cartons, with absorbent material inside when needed.",
      "Keep products out of extreme heat or cold, since many formulations separate if frozen or overheated.",
      "Label cartons with product name, batch and handling instructions.",
    ],
    docs: [
      "Safety data sheet for products containing flammable or hazardous ingredients",
      "Ingredient list and product registration or notification",
      "Certificate of free sale or manufacturing certificate where requested",
      "Dangerous goods declaration for aerosols and flammables",
    ],
    rules: [
      "Aerosols, nail polish, perfumes and alcohol-based products can be classed as dangerous goods for air and sea transport.",
      "Cosmetics usually need registration or notification before sale, and ASEAN markets follow the ASEAN Cosmetic Directive.",
      "Ingredient restrictions, labelling language and claims rules differ between markets.",
    ],
    problems: [
      ["Leakage", "Seal closures, pack upright and use absorbent material, since one leaking bottle can ruin a whole carton."],
      ["Heat or freeze damage", "Ask about temperature-controlled transport for sensitive items."],
      ["Held at customs for registration", "Confirm the importer's registration or product notification before shipping."],
    ],
    hs: [
      ["Heading 3303 to 3307", "Perfumes, beauty and make-up preparations, hair preparations and oral hygiene products"],
      ["Heading 3401", "Soap and cleansing preparations"],
    ],  },
  {
    slug: "e-commerce-goods", group: "Consumer goods, retail and e-commerce", title: "E-commerce goods",
    summary: "Marketplace stock must be counted, labelled and packed for the receiving fulfilment network. A compliant carton at origin prevents rework and rejected deliveries later.",
    fit: "Use sea freight for regular full or shared-container volumes and air for urgent or valuable lines. Compare both with the available calculators.",
    packing: [
      "Follow the marketplace or fulfilment centre's carton size, weight and labelling rules.",
      "Use uniform cartons with the same quantity per carton, and mark a clear carton count (for example 3 of 20).",
      "Apply product barcodes and shipping labels on the correct side of the carton before shipment.",
      "Palletise to the receiving warehouse's pallet height and weight limits.",
    ],
    docs: [
      "Detailed packing list that matches carton labels",
      "Product compliance and safety documents",
      "Importer of record details and tax registration",
      "Marketplace shipment plan or booking reference",
    ],
    rules: [
      "Classification follows the product, not the sales channel, and the same duty and regulations apply.",
      "Some products, such as batteries, need extra safety documents or special handling.",
      "Fulfilment centres may reject or charge for non-compliant cartons or labels.",
    ],
    problems: [
      ["Receiving delays and fees", "Check carton and label rules before packing and keep a clean carton count."],
      ["Mixed cartons", "Avoid mixing different products in one carton unless the receiver allows it."],
      ["Landed-cost surprises", "Calculate freight, duty and tax up front, using the chargeable weight calculator for air."],
    ],
    hs: [
      ["Depends on the product", "Classification follows what the goods are, so use the chapter for the item itself"],
      ["Chapter 39, 61 to 63, 84 and 85", "Common starting chapters for plastics, apparel and textiles, machinery and electrical goods sold online"],
    ],  },
  {
    slug: "toys", group: "Consumer goods, retail and e-commerce", title: "Toys",
    summary: "Toy products combine retail presentation with safety obligations and fragile packouts. Testing for the target market and preventing carton crush protect the saleable condition.",
    fit: "A 40-foot high cube is often economical for lightweight, bulky toys, while individual carton strength determines safe stacking.",
    packing: [
      "Use strong outer cartons and keep retail boxes from pressing on each other.",
      "Pack heavy items low and light, bulky items on top, and avoid stacking above the cartons' rated limit.",
      "Fill voids to stop movement, and protect packaging corners from crushing.",
      "Keep cartons dry: board packaging and plush toys suffer in humid containers.",
    ],
    docs: [
      "Safety test reports for the destination market",
      "Declaration of conformity or equivalent certificate",
      "Product and packaging labelling samples",
      "Battery documentation for electronic toys",
    ],
    rules: [
      "Toys must meet the safety standard of the destination, such as EN 71 in Europe or ASTM F963 in the United States.",
      "Small parts, chemicals and age-grading rules are checked strictly.",
      "Battery-powered toys need correct battery declarations, especially for lithium cells.",
    ],
    problems: [
      ["Crushed retail boxes", "Use stronger outer cartons and respect stacking limits."],
      ["Failing a safety check", "Test products before production and keep reports available for clearance."],
      ["Humidity damage", "Use liners and desiccant on humid routes."],
    ],
    hs: [
      ["Heading 9503", "Tricycles, scooters, dolls, puzzles and other toys"],
      ["Heading 9504 and 9505", "Games and festive articles"],
    ],  },
  {
    slug: "furniture-and-wood-products", group: "Furniture, home and hospitality", title: "Furniture and wood products",
    summary: "Furniture is costly to replace when finishes are scratched or wet during transit. Secure wrapping, measured bracing and compliant wood packaging keep it protected.",
    fit: "A 40-foot high cube is typical for finished furniture, and flat-pack design can improve cube utilisation. Large or fragile pieces may need bespoke crating.",
    packing: [
      "Wrap surfaces in foam or blanket material, and use corner protectors on every edge.",
      "Pack in strong cartons or crates, with void fill so pieces cannot rub against each other.",
      "Brace the load against movement and keep fragile pieces such as glass tops upright and separate.",
      "Use dry, well-ventilated containers, since damp air can swell or stain wood.",
    ],
    docs: [
      "Wood treatment or ISPM 15 certificate for wooden packaging",
      "Timber legality or origin documents where required",
      "Fumigation certificate if applicable",
      "Product assembly and parts lists",
    ],
    rules: [
      "Wooden pallets, crates and dunnage must meet ISPM 15 treatment and carry the mark.",
      "Some markets, including the EU and the US, enforce timber legality rules that need supply-chain records.",
      "Finishes and fabrics may be covered by flammability or chemical safety rules.",
    ],
    problems: [
      ["Scratches and dents", "Wrap every piece and use edge protection."],
      ["Moisture and mould", "Dry wood and use desiccant for long routes."],
      ["Held for wood packaging", "Use treated and marked pallets or non-wood alternatives."],
    ],
    hs: [
      ["Heading 9401 and 9403", "Seats and other furniture"],
      ["Chapter 44", "Wood and articles of wood, including joinery and carpentry (4418)"],
      ["Heading 9406", "Prefabricated buildings"],
    ],  },
  {
    slug: "mattresses-foam-and-cushioned-goods", group: "Furniture, home and hospitality", title: "Mattresses, foam and cushioned goods",
    summary: "Mattresses and foam products must not be overcompressed or exposed to damp. Controlled rolling can save freight volume without permanently deforming the goods.",
    fit: "Compressed lines suit 40-foot high-cube units. Compare freight and handling, since uncompressed goods use substantially more space.",
    packing: [
      "Compress and roll only to the manufacturer's limit, since over-compression can permanently deform foam.",
      "Seal each item in plastic to guard against moisture, dust and dirt.",
      "Load in tight blocks and avoid heavy cargo on top.",
      "Keep goods away from sharp edges and from damp floors.",
    ],
    docs: [
      "Fire-safety or flammability test reports where required",
      "Material and composition declaration",
      "Fumigation or treatment certificate where required",
      "Product labels with country of origin",
    ],
    rules: [
      "Many countries impose flammability standards on mattresses and upholstered goods.",
      "Used mattresses and bedding are often restricted or banned.",
      "Labelling rules apply, including material content and care information.",
    ],
    problems: [
      ["Foam that does not recover", "Follow compression limits and avoid long storage in compressed form."],
      ["Water damage", "Wrap in sealed plastic and use dry containers."],
      ["Failing safety rules", "Test to the destination standard before production."],
    ],
    hs: [
      ["Heading 9404", "Mattress supports, mattresses, cushions, pillows and similar stuffed articles"],
      ["Heading 9401", "Seats, including upholstered seats"],
    ],  },
  {
    slug: "home-accessories-and-household-items", group: "Furniture, home and hospitality", title: "Home accessories and household items",
    summary: "Decorative and household lines often mix fragile, heavy and painted components. Segregation and carton traceability matter as much as the packing method.",
    fit: "A 40-foot high cube suits most lightweight mixed assortments. Group cartons by size and breakage risk so receiving checks remain manageable.",
    packing: [
      "Use individual wrapping or dividers for glass, ceramic and metal décor.",
      "Pack heavy items at the bottom and mark fragile cartons clearly.",
      "Fill voids so pieces cannot rattle, and protect printed or painted finishes from rubbing.",
      "Keep a clear carton list, because mixed cartons are hard to reconcile on arrival.",
    ],
    docs: [
      "Detailed packing list by carton",
      "Product safety or material declarations, especially for items that touch food",
      "Wood or plant-material treatment certificates where applicable",
      "Labels in the destination language where required",
    ],
    rules: [
      "Items that contact food, such as kitchenware, may need migration or safety tests.",
      "Natural materials such as wood, rattan and bamboo may need plant-health treatment.",
      "Electrical household goods have their own safety standards.",
    ],
    problems: [
      ["Breakage in mixed loads", "Group fragile items and use dividers."],
      ["Paint and finish marks", "Wrap each piece and avoid friction."],
      ["Confusion on arrival", "Match carton marks to the packing list line by line."],
    ],
    hs: [
      ["Heading 3924 and 7323", "Household articles of plastic and of iron or steel"],
      ["Heading 6911 to 6912", "Ceramic tableware and kitchenware"],
      ["Heading 9405", "Lamps and lighting fittings"],
    ],  },
  {
    slug: "textiles-and-apparel", group: "Textiles and apparel", title: "Textiles and apparel",
    summary: "Garments and fabric need dry, odour-free handling and accurate carton identity. Fibre, origin and restricted-substance records support customs clearance.",
    fit: "Light apparel commonly ships in 40-foot high cubes; hanging goods need container rail fittings and a secure loading plan.",
    packing: [
      "Pack garments dry and in sealed polybags, inside strong cartons.",
      "Use desiccant and keep cartons off the floor on pallets or dunnage.",
      "Choose consistent carton sizes to build a tight, stable load.",
      "For hanging garments, use proper garment-on-hanger equipment and secure the rails.",
    ],
    docs: [
      "Textile or fibre content declaration",
      "Certificate of origin, often needed for preferential duty",
      "Quota or visa documents where applicable",
      "Test reports for restricted substances where required",
    ],
    rules: [
      "Labels must show fibre content, origin and care information in the destination's format.",
      "Some markets restrict certain chemicals and dyes in textiles.",
      "Origin rules decide whether preferential duty applies, so keep supplier records.",
    ],
    problems: [
      ["Mould and odour", "Dry the goods, seal in polybags and use desiccant."],
      ["Colour transfer", "Separate dark and light items, and avoid damp transit."],
      ["Carton mix-ups", "Print size and colour breakdowns on carton labels."],
    ],
    hs: [
      ["Chapter 61 and 62", "Knitted and woven apparel"],
      ["Chapter 63", "Other made-up textile articles, including bed linen and towels"],
      ["Chapters 50 to 60", "Textile fibres, yarn and fabrics"],
    ],  },
  {
    slug: "pharmaceuticals-and-healthcare", group: "Healthcare and pharmaceuticals", title: "Pharmaceuticals and healthcare products",
    summary: "Medicinal products depend on verified temperature control, sealed custody and complete batch evidence. The suitable mode is one that maintains the validated range through every handover.",
    fit: "Air carriage is usual for time-critical or temperature-sensitive medicines. Stable products may use sea or a monitored reefer, subject to validated packaging.",
    packing: [
      "Pack to the product's labelled storage range, commonly 2 to 8°C or 15 to 25°C, using validated insulated shippers or a controlled container.",
      "Place calibrated data loggers inside the cargo and keep the readings with the shipment records.",
      "Keep products sealed in tamper-evident packaging and separate from non-pharmaceutical cargo.",
      "Plan pick-up, airport handling and delivery so the product never waits unattended.",
    ],
    docs: [
      "Import permit or licence held by the consignee",
      "Certificate of analysis and batch release documents",
      "Good Distribution Practice (GDP) records for the route",
      "Temperature logger data and a shipper qualification record",
    ],
    rules: [
      "Importers and distributors normally need a licence from the health authority, such as the Health Sciences Authority in Singapore.",
      "Controlled substances need special permits for each shipment.",
      "Transport should follow Good Distribution Practice, with documented temperature control and chain of custody.",
    ],
    problems: [
      ["Temperature excursion", "Use validated packaging, pre-condition coolants and avoid waiting on the tarmac or in a hot warehouse."],
      ["Customs delay", "Check permits and consignee licences before departure, because delays can exhaust the packaging's holding time."],
      ["Missing records", "Keep logger data, batch numbers and handover records for every leg."],
    ],
    hs: [
      ["Chapter 30", "Pharmaceutical products, including medicaments (3004) and vaccines (3002)"],
      ["Heading 3005", "Wadding, gauze, bandages and similar articles"],
      ["Chapter 29", "Organic chemicals, including active ingredients"],
    ],  },
  {
    slug: "medical-devices", group: "Healthcare and pharmaceuticals", title: "Medical devices",
    summary: "Medical equipment combines high value with calibration and sterility risks. Registration in the destination market should be confirmed before the shipment is released.",
    fit: "Air freight suits urgent or sensitive instruments; sea carriage may suit large systems when crate, shock and moisture protection are engineered.",
    packing: [
      "Use manufacturer-approved packaging with shock-absorbing foam and rigid outer protection.",
      "Add shock and tilt indicators for sensitive equipment, so any rough handling is visible.",
      "Keep sterile products sealed in their original packaging and out of damp or dusty conditions.",
      "Crate heavy equipment, secure it to the base and protect displays and moving parts.",
    ],
    docs: [
      "Device registration or listing for the destination market",
      "Certificate of conformity or quality system certificate",
      "Sterilisation and expiry information where relevant",
      "Import licence held by the consignee",
    ],
    rules: [
      "Most markets require medical devices to be registered or listed before import and sale.",
      "Classification by risk level affects the documents and licences needed.",
      "Devices containing batteries or radioactive sources have extra transport rules.",
    ],
    problems: [
      ["Calibration loss", "Use shock-absorbing packaging and indicators, and recalibrate after delivery if needed."],
      ["Held for registration", "Check registration status of both product and importer before shipping."],
      ["Damage to sterile packaging", "Protect with rigid outer cartons and avoid stacking."],
    ],
    hs: [
      ["Heading 9018", "Instruments and appliances used in medical, surgical or dental sciences"],
      ["Heading 9019 to 9022", "Therapy appliances, orthopaedic items and X-ray apparatus"],
      ["Heading 3006", "Pharmaceutical goods such as sterile surgical suture and first-aid kits"],
    ],  },
  {
    slug: "electronics-and-semiconductors", group: "Electronics and technology", title: "Electronics and semiconductors",
    summary: "Electronic goods require protection from electrostatic discharge, moisture, shock and theft. A model-level invoice and approval file can prevent customs and carrier holds.",
    fit: "Air movement suits urgent, high-value or small-volume parts. Dry container service is generally suitable for larger sealed consignments.",
    packing: [
      "Use anti-static packaging for components and keep moisture-sensitive parts sealed with desiccant and humidity indicators.",
      "Cushion products inside rigid cartons and avoid pressure on screens and connectors.",
      "Use discreet outer packaging with no brand or content marks to reduce theft.",
      "Seal pallets and containers and record seal numbers at loading.",
    ],
    docs: [
      "Detailed invoice with model numbers and serial numbers where relevant",
      "Export licence or classification record for controlled items",
      "Battery safety test summary for products with lithium cells",
      "Radio and product approval certificates for the destination",
    ],
    rules: [
      "Some electronics and technology are subject to export controls, so check licensing before you ship.",
      "Lithium batteries are dangerous goods with strict packing, labelling and quantity limits.",
      "Many markets require type approval for radio equipment and safety marking for mains products.",
    ],
    problems: [
      ["Static and moisture damage", "Use anti-static bags, sealed packs and desiccant."],
      ["Theft and pilferage", "Use plain packaging, sealed containers and secure handling."],
      ["Held for approvals", "Check certifications and import rules before booking."],
    ],
    hs: [
      ["Heading 8541 and 8542", "Semiconductor devices, including photovoltaic cells, and integrated circuits"],
      ["Heading 8471", "Computers and data-processing machines"],
      ["Heading 8517", "Telephones, smartphones and network equipment"],
    ],  },
  {
    slug: "scientific-and-technical-equipment", group: "Electronics and technology", title: "Scientific and technical equipment",
    summary: "Precision instruments can lose calibration through vibration, impact or humidity. The transport plan should follow manufacturer movement limits rather than a standard load pattern.",
    fit: "Custom air packaging is common for delicate devices; larger systems are crated for sea transport with tilt, shock and climate measures.",
    packing: [
      "Use manufacturer packaging or custom-fitted foam, and secure instruments so they cannot move inside the crate.",
      "Fit shock, tilt and humidity indicators and keep a record of their condition at each handover.",
      "Drain liquids and secure moving parts according to the manufacturer's transport instructions.",
      "Choose climate-controlled handling and storage if the equipment is temperature sensitive.",
    ],
    docs: [
      "Equipment specification and manual",
      "Export classification and licence where applicable",
      "Calibration certificate",
      "Temporary import or carnet documents for demonstration equipment",
    ],
    rules: [
      "Some instruments are dual-use and need an export licence.",
      "Equipment containing lasers, radiation sources or hazardous substances has special rules.",
      "Equipment sent for exhibition or repair may qualify for temporary import arrangements.",
    ],
    problems: [
      ["Out-of-tolerance on arrival", "Use shock protection and plan recalibration after delivery."],
      ["Customs holds for dual-use items", "Classify early and obtain licences before shipment."],
      ["Moisture damage", "Use sealed bags and desiccant, and keep cargo out of damp storage."],
    ],
    hs: [
      ["Chapter 90", "Optical, measuring, checking, precision and medical instruments"],
      ["Heading 9027 and 9030", "Instruments for physical or chemical analysis; oscilloscopes and measuring instruments"],
      ["Heading 9031", "Measuring or checking instruments, appliances and machines not specified elsewhere"],
    ],  },
  {
    slug: "paper-packaging-and-materials", group: "Packaging and paper", title: "Paper packaging and materials",
    summary: "Paper and board lose strength when wet and may crush if stacked poorly. Reel security and pallet height should be treated as separate handling controls.",
    fit: "Dry 20-foot or 40-foot units suit most rolls and cartons, subject to reel weight and stacking strength.",
    packing: [
      "Wrap reels and pallets in waterproof film and protect reel edges with covers and caps.",
      "Stand reels upright and brace them so they cannot roll or shift.",
      "Use dry containers with sound roofs, and add desiccant for humid routes.",
      "Do not stack pallets above the board's rated stacking strength.",
    ],
    docs: [
      "Product specification including grammage and moisture content",
      "Forest certification such as FSC or PEFC if the buyer requires it",
      "Phytosanitary or fumigation certificate for wood-based packaging",
      "Certificate of origin",
    ],
    rules: [
      "Wooden pallets and dunnage must meet ISPM 15.",
      "Recovered paper and waste may be controlled under waste-trade regulations.",
      "Food-contact paper and board may need safety documentation.",
    ],
    problems: [
      ["Water damage", "Check the container for leaks and wrap pallets in waterproof film."],
      ["Crushed edges", "Use edge protectors and respect stacking limits."],
      ["Reel movement", "Brace reels firmly and fill gaps."],
    ],
    hs: [
      ["Chapter 48", "Paper and paperboard; articles of paper pulp, including cartons and boxes (4819)"],
      ["Heading 4707", "Recovered (waste and scrap) paper or paperboard"],
    ],  },
  {
    slug: "packaging-materials", group: "Packaging and paper", title: "Packaging materials",
    summary: "Packaging components are usually volume-limited, compressible and sensitive to dirt or deformation. A well-packed high cube can reduce freight cost per unit.",
    fit: "A 40-foot high cube is generally the starting option, provided soft goods are protected and the container fills safely.",
    packing: [
      "Compress and bale film, foam and flat-pack boxes where the material allows, to reduce volume.",
      "Keep products clean, dry and covered, particularly food-grade packaging.",
      "Use strong outer cartons or wraps and stack within their limits.",
      "Fill the container height fully, since light cargo wastes the upper space.",
    ],
    docs: [
      "Material composition declaration",
      "Food-contact compliance certificate where applicable",
      "Wood packaging treatment certificate for pallets",
      "Certificate of origin",
    ],
    rules: [
      "Packaging that touches food or medicine must meet safety rules.",
      "Some markets limit or tax certain plastics, and recycled content claims may need proof.",
      "Pallets and crates must meet ISPM 15 if made from wood.",
    ],
    problems: [
      ["High freight cost per unit", "Use compression and flat-pack designs, and fill the container height."],
      ["Dirt and moisture", "Wrap pallets and use clean, dry containers."],
      ["Deformed products", "Avoid heavy stacking on soft or thin-walled items."],
    ],
    hs: [
      ["Heading 3923", "Plastic articles for the conveyance or packing of goods"],
      ["Heading 3920", "Other plates, sheets, film and foil of plastics"],
      ["Heading 4415 and 7010", "Wooden packing cases and pallets; glass bottles and jars"],
    ],  },
  {
    slug: "heavy-machinery-and-industrial-equipment", group: "Machinery and industrial equipment", title: "Heavy machinery and industrial equipment",
    summary: "Industrial machinery requires engineering-led planning for lifting, blocking, lashing and access. Carrier acceptance depends on accurate dimensions and verified weight.",
    fit: "Containerised units remain the choice only when they fit; larger or taller plant moves on flat racks or as break-bulk with specialist handling.",
    packing: [
      "Get exact dimensions, weight and centre of gravity, and confirm them with the carrier before booking.",
      "Drain fluids, disconnect batteries and secure moving parts according to the manufacturer's instructions.",
      "Use correct lifting points, and lash with rated chains or straps to certified anchor points.",
      "Protect unpainted metal surfaces with rust-preventive coating or VCI wrapping.",
    ],
    docs: [
      "Technical drawings with dimensions and weights",
      "Lashing and securing plan",
      "Certificate of origin and equipment specification",
      "Route survey and permits for oversize or overweight road moves",
    ],
    rules: [
      "Road, rail and port limits on weight and size apply along the entire route, not only at the terminal.",
      "Used equipment may need inspection, cleaning or import licences.",
      "Equipment containing hazardous fluids or batteries follows dangerous goods rules.",
    ],
    problems: [
      ["Out-of-gauge surprises", "Confirm exact dimensions with the carrier before the booking is accepted."],
      ["Shifting cargo", "Use calculated lashing with rated equipment, and inspect before departure."],
      ["Corrosion", "Apply protective coating and use covers during transit."],
    ],
    hs: [
      ["Chapter 84", "Nuclear reactors, boilers, machinery and mechanical appliances"],
      ["Heading 8426 and 8429", "Cranes; bulldozers, graders and excavators"],
      ["Heading 8501", "Electric motors and generators"],
    ],  },
  {
    slug: "metals-and-fabricated-goods", group: "Machinery and industrial equipment", title: "Metals and fabricated goods",
    summary: "Fabricated and raw metal needs protection against moisture, impact and load movement. Dense cargo makes payload and axle limits the controlling constraint.",
    fit: "A 20-foot container is often used for heavy metal; weight must remain evenly distributed and below all road and terminal limits.",
    packing: [
      "Apply rust-preventive oil, VCI paper or film to bare metal surfaces.",
      "Use strong pallets, skids or crates rated for the load, and strap items firmly.",
      "Place heavy items low and centred, and use blocking to stop movement.",
      "Protect edges and machined faces from impact with wooden blocks or foam.",
    ],
    docs: [
      "Mill certificate or material test certificate",
      "Certificate of origin",
      "Dimensional or quality inspection report",
      "Anti-dumping or safeguard documentation where relevant",
    ],
    rules: [
      "Some metal products face anti-dumping or safeguard duties in various markets.",
      "Material traceability is often a contract requirement, so keep mill certificates linked to heat or batch numbers.",
      "Scrap metal is regulated and may need inspection for radioactivity.",
    ],
    problems: [
      ["Rust", "Use protective oil or VCI packaging and keep cargo dry."],
      ["Overweight containers", "Check weights against container and road limits."],
      ["Shifting loads", "Block and brace, and use anchored strapping."],
    ],
    hs: [
      ["Chapters 72 and 73", "Iron and steel; articles of iron or steel"],
      ["Chapters 74 to 76", "Copper, nickel and aluminium and their articles"],
      ["Heading 7308", "Structures and parts of structures of iron or steel"],
    ],  },
  {
    slug: "automotive-parts-and-accessories", group: "Machinery and industrial equipment", title: "Automotive parts and accessories",
    summary: "Vehicle parts need clean, corrosion-controlled packing and exact part identification. Safety-critical items also require market approvals and, for batteries, hazard review.",
    fit: "Standard containers suit boxed lots or crated components; urgent service parts may travel by air.",
    packing: [
      "Pack parts in individual protective wrap, with VCI paper or oil on bare steel components.",
      "Use strong cartons with dividers, and label with part numbers and quantities.",
      "Keep fluids drained and secure batteries separately according to their rules.",
      "Palletise heavy components and strap or wrap them firmly.",
    ],
    docs: [
      "Parts list with part numbers and quantities",
      "Certificate of conformity or approvals for safety-critical parts",
      "Battery safety documentation for lithium or lead-acid batteries",
      "Certificate of origin",
    ],
    rules: [
      "Safety-critical parts such as tyres, brakes and airbags may need approval marks.",
      "Used parts and remanufactured goods are restricted in some markets.",
      "Batteries, aerosols and fluids are dangerous goods with special rules.",
    ],
    problems: [
      ["Rust and corrosion", "Use VCI packaging and desiccant."],
      ["Wrong part supplied", "Check part numbers and carton labels against the packing list."],
      ["Counterfeit concerns at customs", "Keep brand authorisation documents available."],
    ],
    hs: [
      ["Heading 8708", "Parts and accessories of motor vehicles"],
      ["Heading 4011", "New pneumatic tyres of rubber"],
      ["Heading 8507", "Electric accumulators, including lithium-ion batteries"],
    ],  },
  {
    slug: "tools-and-hardware", group: "Machinery and industrial equipment", title: "Tools and hardware",
    summary: "Tools and hardware are dense, abrasive and corrosion-prone. Carton strength and package weight directly affect handling safety and damage rates.",
    fit: "Payload may limit a load before cube. Confirm container payload and road restrictions for both 20-foot and 40-foot choices.",
    packing: [
      "Use heavy-duty cartons and keep the weight per carton manageable for handling.",
      "Wrap sharp edges and separate loose items to avoid cuts and damage.",
      "Add VCI paper or oil and desiccant to protect against rust.",
      "Palletise and strap firmly, with weight spread evenly.",
    ],
    docs: [
      "Product list with item numbers and quantities",
      "Certificate of conformity for power tools",
      "Battery documentation for cordless tools",
      "Certificate of origin",
    ],
    rules: [
      "Power tools must meet electrical safety standards in the destination market.",
      "Cordless tools with lithium batteries follow dangerous goods rules.",
      "Some blades and sharp tools face restrictions in certain countries.",
    ],
    problems: [
      ["Torn cartons", "Use stronger cartons and keep weight per carton reasonable."],
      ["Rust", "Use VCI and desiccant, and keep cargo dry."],
      ["Overweight pallets", "Check pallet weight against handling and container limits."],
    ],
    hs: [
      ["Heading 8201 to 8205", "Hand tools such as spades, saws, spanners and hammers"],
      ["Heading 8467", "Tools for working in the hand, pneumatic, hydraulic or with self-contained motor"],
      ["Heading 7318 and 8302", "Screws, bolts and nuts; base-metal mountings and fittings"],
    ],  },
  {
    slug: "solar-and-renewable-energy-equipment", group: "Machinery and industrial equipment", title: "Solar and renewable energy equipment",
    summary: "Solar modules are thin, valuable and vulnerable to micro-cracks. Upright palletisation and shock-free handling are essential, while batteries introduce separate rules.",
    fit: "Panels generally move in 40-foot units on approved pallets. Inverters and heavy equipment may require specialist handling and a separate plan.",
    packing: [
      "Keep panels upright on their long edge in manufacturer-approved pallets, never flat or stacked beyond the rated limit.",
      "Brace pallets so they cannot slide, and avoid pressure on glass and frames.",
      "Protect junction boxes and connectors, and keep the cargo dry.",
      "Handle with forklifts or lifting gear following the manufacturer's instructions to avoid micro-cracks.",
    ],
    docs: [
      "Product datasheet and test certificates",
      "Certificate of origin, which often decides duty treatment",
      "Battery safety documents for storage systems",
      "Warranty and serial number lists",
    ],
    rules: [
      "Some markets apply anti-dumping or countervailing duties on solar products, depending on origin.",
      "Energy storage batteries are dangerous goods with strict rules.",
      "Certification to local grid and safety standards may be required before sale or installation.",
    ],
    problems: [
      ["Micro-cracks and glass breakage", "Use approved pallets, keep panels upright and avoid shocks."],
      ["Duty surprises", "Check origin and trade remedy rules before you ship."],
      ["Water ingress", "Keep connectors sealed and cargo dry."],
    ],
    hs: [
      ["Heading 8541", "Photovoltaic cells and modules, and other semiconductor devices"],
      ["Heading 8504", "Electrical transformers and static converters, including inverters"],
      ["Heading 8507", "Electric accumulators for energy storage"],
    ],  },
  {
    slug: "steel", group: "Machinery and industrial equipment", title: "Steel",
    summary: "Steel coils, sheets and sections are dense and may rust or shift during movement. Moisture control and certified blocking are essential handling controls.",
    fit: "A 20-foot container or specialist bulk service is common for heavy steel, with floor, road and lifting limits checked along the route.",
    packing: [
      "Place coils on cradles or timber bearers, eye to the side or sky as the method requires, and block them against rolling.",
      "Wrap in waterproof paper or film, and add VCI protection for long voyages.",
      "Keep dunnage dry and use treated timber.",
      "Spread load weight evenly along the container floor to avoid exceeding axle or floor limits.",
    ],
    docs: [
      "Mill test certificate for every heat or batch",
      "Certificate of origin",
      "Inspection report and packing list with bundle or coil numbers",
      "Trade remedy documentation where relevant",
    ],
    rules: [
      "Many countries impose safeguard measures, quotas or anti-dumping duties on steel.",
      "Specifications such as grade and coating must match the contract and the importer's declaration.",
      "Weight limits for containers, roads and cranes apply along the whole route.",
    ],
    problems: [
      ["Rust and water stains", "Use waterproof wrap, VCI and dry dunnage."],
      ["Cargo shift", "Use calculated blocking and rated lashing."],
      ["Documentation mismatches", "Match coil or bundle numbers across all documents."],
    ],
    hs: [
      ["Heading 7208 to 7212", "Flat-rolled products of iron or non-alloy steel"],
      ["Heading 7213 to 7215", "Bars and rods"],
      ["Heading 7306 and 7308", "Tubes and pipes; structures of iron or steel"],
    ],  },
  {
    slug: "chemicals-and-hazardous-goods", group: "Chemicals and industrial materials", title: "Chemicals and hazardous goods",
    summary: "Regulated chemicals need correct classification before a carrier, vessel or aircraft accepts them. Packing, segregation and emergency documents form one control system.",
    fit: "Dangerous-goods acceptance varies by mode and carrier. Submit the safety data sheet and UN details at quotation stage and allow extra booking time.",
    packing: [
      "Classify the product from its safety data sheet and use UN-approved packaging marked for that class and packing group.",
      "Apply the correct hazard labels, UN number and proper shipping name on every package.",
      "Segregate incompatible materials, and never load oxidisers with flammables or acids with bases.",
      "Secure drums and IBCs against movement, and check closures and seals before loading.",
    ],
    docs: [
      "Safety data sheet (SDS) in the required format",
      "Dangerous goods declaration signed by a trained shipper",
      "Container packing certificate for sea freight",
      "Emergency response information",
    ],
    rules: [
      "Sea freight follows the IMDG Code and air freight follows the IATA Dangerous Goods Regulations.",
      "Staff who prepare dangerous goods shipments must hold current training for the mode of transport.",
      "Misdeclaring a hazardous product can lead to fines, cargo seizure and safety incidents.",
    ],
    problems: [
      ["Cargo refused by the carrier", "Share the SDS and classification at the quoting stage and get acceptance in writing."],
      ["Incorrect packaging marks", "Use only approved packaging and check the markings before pick-up."],
      ["Leaks and reactions in transit", "Segregate properly, seal closures and add absorbent and containment as required."],
    ],
    hs: [
      ["Chapters 28 and 29", "Inorganic and organic chemicals"],
      ["Chapter 32 and 38", "Dyes, paints and miscellaneous chemical products"],
      ["Heading 3808", "Pesticides, disinfectants and similar products"],
    ],  },
  {
    slug: "rubber-and-plastic-goods", group: "Chemicals and industrial materials", title: "Rubber and plastic goods",
    summary: "Rubber and plastics can deform in heat or absorb odour and contamination. Clean, cool packing and conservative stacking preserve product condition.",
    fit: "Resin and raw materials commonly use palletised 20-foot units; finished, light goods often fit 40-foot high cubes.",
    packing: [
      "Keep rubber and plastic away from heat sources and direct sun, and avoid loading hot cargo.",
      "Stack within the packaging's limit and avoid point loads that cause permanent marks.",
      "Use clean, dry, odour-free containers, as rubber absorbs smells and plastic resin picks up dust.",
      "Wrap pallets of resin tightly to keep out moisture and dirt.",
    ],
    docs: [
      "Material specification or datasheet",
      "Certificate of analysis for resin and compounds",
      "Food-contact or safety compliance statements where relevant",
      "Certificate of origin",
    ],
    rules: [
      "Some plastics and additives are restricted for safety or environmental reasons.",
      "Waste and scrap plastic are subject to import controls in many countries.",
      "Rubber latex products may carry labelling for allergies in medical or consumer use.",
    ],
    problems: [
      ["Heat deformation", "Avoid hot yards and consider ventilated or temperature-controlled options."],
      ["Contamination", "Keep resin bags sealed and containers clean."],
      ["Permanent crush marks", "Respect stacking limits and use protective boards."],
    ],
    hs: [
      ["Chapter 39", "Plastics and articles thereof, including primary forms and finished goods"],
      ["Chapter 40", "Rubber and articles thereof, including tyres (4011)"],
      ["Heading 3920 and 3923", "Plastic film and plastic packaging"],
    ],  },
  {
    slug: "industrial-and-chemical-supplies-non-dg", group: "Chemicals and industrial materials", title: "Industrial and chemical supplies (non-DG)",
    summary: "Non-dangerous industrial liquids and powders still require leak control and chemical-market compliance. A safe transport declaration does not eliminate all import requirements.",
    fit: "Use sealed drums, totes or IBCs in 20-foot or 40-foot units, then verify whether the destination treats the chemical as a registered import.",
    packing: [
      "Use sealed drums, jerricans or IBCs with secure closures, and check for leaks before loading.",
      "Place liquids on pallets with drip trays or liners, and keep them away from food and fragile cargo.",
      "Brace and block drums and totes to stop movement, and do not stack above their rating.",
      "Mark cartons with product names and handling instructions.",
    ],
    docs: [
      "Safety data sheet showing non-DG status",
      "Certificate of analysis",
      "Import permit or chemical registration where required",
      "Certificate of origin",
    ],
    rules: [
      "A product that is not classed as dangerous for transport may still be regulated as a chemical for import.",
      "Many countries require chemical inventories or registration for importers.",
      "Mode matters: a product that is not dangerous by sea can still be restricted by air.",
    ],
    problems: [
      ["Leaks and stains", "Use sound packaging, liners and drip trays."],
      ["Misclassification", "Check the safety data sheet carefully and ask the carrier to confirm."],
      ["Blocked at import", "Confirm chemical registration or permits for the destination."],
    ],
    hs: [
      ["Heading 3402 and 3403", "Cleaning agents; lubricating preparations"],
      ["Heading 3506", "Prepared glues and adhesives"],
      ["Chapter 38", "Miscellaneous chemical products"],
    ],  },
  {
    slug: "stone-and-mineral-products", group: "Building and construction materials", title: "Stone and mineral products",
    summary: "Stone is heavy and susceptible to chipped corners and floor overloading. A measured load plan should account for actual weight and route handling limits.",
    fit: "Twenty-foot containers are common for dense stone, although pieces, crates and road limits may require fewer units or specialist carriage.",
    packing: [
      "Use strong wooden crates or bundles with edge protection, and separate pieces with foam or cardboard.",
      "Place the heaviest items low and centred, and distribute weight along the container length.",
      "Block and brace so nothing can shift, using timber and strapping rated for the weight.",
      "Use treated wood and ISPM 15 marked pallets or crates.",
    ],
    docs: [
      "Packing list with dimensions and weights of each piece or bundle",
      "Certificate of origin",
      "Quality or inspection report",
      "Wood packaging treatment certificate",
    ],
    rules: [
      "Container, road and port weight limits apply, and loads often have to be spread over more containers than expected.",
      "Some markets apply duties or trade remedies by stone type and origin.",
      "Silica dust handling rules may affect storage and processing, but are not a transport restriction as such.",
    ],
    problems: [
      ["Chipped edges and corners", "Use edge protectors and spacers, and handle with proper equipment."],
      ["Overweight containers", "Check weight per container before loading."],
      ["Shifted cargo", "Block, brace and strap before closing doors."],
    ],
    hs: [
      ["Heading 2515 and 2516", "Marble, travertine, granite, porphyry and basalt, crude or roughly trimmed"],
      ["Heading 6802", "Worked monumental or building stone"],
      ["Chapter 25", "Salt, sulphur, earths and stone, plastering materials, lime and cement"],
    ],  },
  {
    slug: "granite-and-quartz-slabs", group: "Building and construction materials", title: "Granite and quartz slabs",
    summary: "Natural and engineered slabs can crack or scratch if frames, faces or weight are unmanaged. Validate the packing method with the exporter and carrier.",
    fit: "Move slabs in rated A-frames or bundles in 20-foot or 40-foot units, keeping the low centre of gravity and route payload limits in view.",
    packing: [
      "Use A-frames or bundles with the slabs standing on their long edge, with protective spacers between each slab.",
      "Secure the frames to the container floor with blocking and rated lashing.",
      "Protect polished faces and edges with foam or plastic between slabs.",
      "Load so weight is spread evenly, and keep the centre of gravity low.",
    ],
    docs: [
      "Slab list with sizes, thickness and weights",
      "Quality inspection report and photographs at loading",
      "Certificate of origin",
      "Wood packaging treatment certificate",
    ],
    rules: [
      "Some markets apply anti-dumping and other trade measures to stone and quartz surfaces, depending on origin and product type.",
      "Engineered quartz is often classified separately from natural stone, so confirm the classification before you ship.",
      "Weight limits for road and port handling apply.",
    ],
    problems: [
      ["Cracked slabs", "Use correct A-frames, stand slabs on edge and handle with slab-rated equipment."],
      ["Surface scratches", "Separate polished faces and avoid grit or dirt between slabs."],
      ["Shift in transit", "Block, brace and lash frames to certified points."],
    ],
    hs: [
      ["Heading 6802", "Worked monumental or building stone, including polished slabs"],
      ["Heading 2515 and 2516", "Marble and granite in blocks or rough slabs"],
      ["Heading 6810", "Articles of cement, concrete or artificial stone, often considered for engineered quartz"],
    ],  },
  {
    slug: "ceramics-and-tiles", group: "Building and construction materials", title: "Ceramics and tiles",
    summary: "Ceramic products fail under impact and, in bulk, are constrained first by weight. Strong pallets and a level load prevent breakage and falling stacks.",
    fit: "A 20-foot unit often reaches payload before cube for tiles. Sanitaryware and boxed products may need individual cushioning.",
    packing: [
      "Use strong cartons with edge and corner protection, and tile boxes that fit securely on pallets.",
      "Use good-quality pallets and wrap them tightly, with straps to keep the load unified.",
      "Stack within limits and do not mix heavy tile pallets with fragile goods.",
      "Block the load at the door end so pallets cannot lean or fall.",
    ],
    docs: [
      "Product specification including size, grade and shade lot",
      "Certificate of origin",
      "Quality or conformity certificate where required",
      "Packing list with pallet and box counts",
    ],
    rules: [
      "Some markets apply trade remedies or safety requirements to tiles.",
      "Sanitary ceramics may need water-efficiency or product safety approvals.",
      "Pallet wood must meet ISPM 15.",
    ],
    problems: [
      ["Breakage", "Use strong packaging, good pallets and edge protection."],
      ["Shade differences", "Keep batches together and label each shade lot clearly."],
      ["Overweight loads", "Check pallet and container weights before loading."],
    ],
    hs: [
      ["Heading 6907 and 6908", "Ceramic tiles and flags, unglazed and glazed"],
      ["Heading 6910", "Ceramic sinks, baths and sanitary fixtures"],
      ["Heading 6911 to 6914", "Ceramic tableware and other ceramic articles"],
    ],  },
  {
    slug: "glassware-and-fragile-goods", group: "Building and construction materials", title: "Glassware and fragile goods",
    summary: "Glass depends on cushioning, orientation and a settled load to survive transit. Fragile handling also needs a record of packing and loading state.",
    fit: "Conventional containers can carry protected glass; air freight may reduce handling for high-value or low-volume consignments.",
    packing: [
      "Wrap each item individually and use dividers inside strong double-wall cartons.",
      "Fill every void so items cannot move, and keep the top of the carton firm.",
      "Mark cartons clearly as fragile and with orientation arrows, and keep them upright.",
      "Load fragile cartons on top, away from heavy cargo, and brace the load.",
    ],
    docs: [
      "Packing list with carton counts and item descriptions",
      "Product safety certificate for items touching food",
      "Certificate of origin",
      "Insurance certificate for high-value goods",
    ],
    rules: [
      "Glassware used with food or drink may need food-contact compliance.",
      "Lead crystal and decorated glass can be subject to chemical limits in some markets.",
      "Insurance terms often require specific packaging standards for fragile goods.",
    ],
    problems: [
      ["Breakage", "Use double-wall cartons, dividers and complete void fill."],
      ["Rattles and abrasion", "Wrap each item and prevent movement."],
      ["Claim disputes", "Photograph packing and loading, and keep records."],
    ],
    hs: [
      ["Heading 7013", "Glassware for table, kitchen, toilet, office and indoor decoration"],
      ["Heading 7010", "Glass containers for packing, such as bottles and jars"],
      ["Heading 7005 to 7009", "Float glass, safety glass and mirrors"],
    ],  },
  {
    slug: "non-metal-construction-materials", group: "Building and construction materials", title: "Non-metal construction materials",
    summary: "Cement, plaster and insulation are exposed to moisture, dust and weight damage. Dry packaging and careful stacking are the controlling measures.",
    fit: "Bagged heavy materials suit 20-foot units, while light boards or insulation commonly use 40-foot high cubes.",
    packing: [
      "Use moisture-proof bags and wrap pallets in waterproof film, since cement and plaster set when damp.",
      "Keep dusty materials sealed and separate from food and clean goods.",
      "Stack within bag and pallet limits, and brace so the load stays stable.",
      "Use dry containers with sound roofs and add liners where needed.",
    ],
    docs: [
      "Product datasheet and safety data sheet",
      "Certificate of conformity to building standards where required",
      "Certificate of origin",
      "Test reports for fire or strength performance where requested",
    ],
    rules: [
      "Building products often have to meet national or regional standards and carry marks of conformity.",
      "Some materials, such as fibre cement and mineral wool, have workplace safety rules.",
      "Trade remedies may apply to cement and some building products by origin.",
    ],
    problems: [
      ["Hardened or caked product", "Seal bags, wrap pallets and use dry containers."],
      ["Torn bags and dust", "Use stronger bags and handle carefully."],
      ["Fails local standards", "Check conformity requirements for the destination before ordering."],
    ],
    hs: [
      ["Heading 2523", "Portland cement and other hydraulic cements"],
      ["Heading 6806 and 6809", "Mineral wool and insulation; plaster articles"],
      ["Heading 6810 and 6811", "Articles of cement, concrete or artificial stone; fibre-cement articles"],
    ],
  },
];