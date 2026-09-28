/**
 * Batch 11 — Week 9 articles.
 *
 * Article 27 from Search Console (unfiltered export, 2026-08-20):
 *   plastic instrument housing        32 imp, pos 44.9, 0 clicks
 *   switch plastic housing manufacturer 2 imp, pos 18.0
 * That is the largest non-brand query on the site after the process
 * comparisons (batch 10). We have /products/electrical-switch-housings
 * but no article, and batch 7's enclosure piece is about generic
 * instrument boxes — IP ratings and panel cut-outs — not electrical
 * accessories, which is a different industry and a different buyer.
 *
 * Article 28 has NO query evidence yet and is a deliberate market bet:
 * we already mould motorcycle mudguards, Pakistan assembles millions of
 * motorcycles a year, and the site says nothing about it.
 */
import type { Article } from "./articles";

export const articlesBatch11: Article[] = [
  // ===================================================================
  // ARTICLE 27 — Electrical switch and socket housings
  // ===================================================================
  {
    slug: "electrical-switch-socket-housing-manufacturing-pakistan",
    title: "Electrical Switch and Socket Housings — What Moulding Them Properly Requires",
    excerpt:
      "Flame retardancy, creepage distance, insert moulding for terminals and the colour stability that decides whether a switch plate still looks new after two years. A sourcing guide for Pakistan's electrical accessory industry.",
    publishedAt: "2026-09-28",
    updatedAt: "2026-09-28",
    readingMinutes: 12,
    keywords: [
      "electrical switch housing manufacturer Pakistan",
      "plastic instrument housing",
      "switch plastic housing manufacturer",
      "socket housing moulding Pakistan",
      "distribution box plastic manufacturer",
      "MCB casing manufacturer Pakistan",
      "flame retardant plastic moulding",
    ],
    heroImg: "/products/enclosure-2.webp",
    metaTitle: "Electrical Switch & Socket Housing Manufacturing in Pakistan (2026)",
    metaDescription:
      "How switch and socket housings are moulded in Pakistan: flame-retardant materials, creepage distance, insert moulding for terminals, colour stability and tooling cost.",
    body: [
      {
        h2: "The short answer",
        paragraphs: [
          "An electrical housing is not a normal moulded part. It has one requirement no other product category shares: **if something inside it fails, it must not catch fire, and if it does ignite, it must put itself out.** Everything about the material choice follows from that.",
          "The three things that separate a proper electrical housing from a cheap one are **flame retardancy** (the material must self-extinguish), **creepage and clearance distance** (enough plastic between live parts that current cannot track across the surface), and **dimensional stability** (the contacts must stay where the design put them, for years, at temperature).",
          "The fourth, which buyers underrate until customers complain, is **colour stability**. A white switch plate that goes yellow in eighteen months looks broken even though it works perfectly, and it is the single most common warranty complaint in this category.",
        ],
      },
      {
        h2: "Flame retardancy: the requirement that drives everything",
        paragraphs: [
          "A switch carries live current a few millimetres from plastic. A loose terminal, a bad connection or an overload creates heat, and heat inside a sealed housing has nowhere to go. The plastic must not sustain a flame.",
          "### The tests that matter",
          "**UL94** rates how a material behaves when it burns. **V-0** is the level serious electrical work specifies: the sample self-extinguishes within ten seconds and does not drip flaming particles. V-2 allows flaming drips, which is exactly how a fault inside a switch becomes a fire in the wall cavity.",
          "**Glow wire testing (IEC 60695)** is the one that matters most for accessories. A heated wire is pressed against the part to simulate an overheating connection. Good housings are specified at 850C for parts holding live connections and 650C for parts that do not.",
          "**The trap:** a material being flame retardant is not the same as a **part** being flame retardant. Wall thickness changes the rating. A grade rated V-0 at 1.5mm may only reach V-2 at 0.8mm. If your design thins a wall to save material, the rating can quietly disappear. Always confirm the rating **at your wall thickness**, not at the datasheet thickness.",
          "### What this rules out",
          "Plain polypropylene and plain ABS are not flame retardant. They are fine for a cover that touches nothing live, and wrong for anything enclosing a connection. Using standard ABS because it moulds nicely and costs less is the most common corner cut in this category, and it is invisible until there is a fault.",
        ],
      },
      {
        h2: "Which material for which part",
        paragraphs: [
          "**Urea formaldehyde and melamine (thermosets).** The traditional choice for switch plates and holders across South Asia, and still widely used. Excellent heat resistance, naturally flame retardant, hard surface, and they do not soften when hot. The trade-offs are real: they are brittle, they cannot be recycled, flash needs trimming, and cycle times are long because the material cures rather than cools.",
          "**Flame-retardant ABS.** The modern default for plates, covers and bodies. Good surface finish, takes colour well, moulds fast, reasonable cost. Weaker on heat than thermosets, so it belongs where the part is not in direct contact with a heat-generating connection.",
          "**Polycarbonate, FR grade.** For parts that must be tough and heat-resistant — distribution box lids, MCB casings, anything that gets knocked or carries load. More expensive, needs careful drying before moulding, and it is unforgiving if you skip that step.",
          "**PBT and nylon, usually glass-filled.** For the internal parts that actually hold the contacts. Excellent dimensional stability at temperature, good electrical properties, high heat resistance. This is what a terminal block or contact carrier should be made from.",
          "A practical split most Pakistani manufacturers land on: **thermoset or FR ABS for the visible plate, glass-filled PBT or nylon for the internal contact carrier.** Material choice generally is covered in our guide to [choosing between PP, ABS, HDPE and nylon](/articles/choosing-plastic-material-pp-abs-hdpe-nylon).",
        ],
      },
      {
        h2: "Creepage, clearance and why walls cannot be thinned freely",
        paragraphs: [
          "**Clearance** is the shortest distance through air between two live parts. **Creepage** is the shortest distance along the surface of the plastic. Both have minimum values set by voltage, and creepage is the one that catches people out.",
          "Current can track along a plastic surface, especially once dust and humidity settle on it — and Pakistani conditions supply both generously. Over time that tracking carbonises the surface and creates a conductive path where there was none. The part has not broken; it has slowly turned into a conductor.",
          "Two design consequences. First, **you cannot thin a wall between live parts to save material** — that distance is a safety dimension, not a cost lever. Second, **ribs and grooves between terminals are functional**, because creepage is measured along the surface and a groove lengthens the path without widening the part.",
          "Material matters here too. The **CTI (Comparative Tracking Index)** rates a plastic's resistance to surface tracking. Higher CTI materials allow shorter creepage distances for the same voltage, which is how compact designs stay safe.",
        ],
      },
      {
        h2: "Insert moulding for terminals",
        paragraphs: [
          "Most switch and socket bodies need brass terminals held rigidly in plastic. Two ways to do it.",
          "**Insert moulding** places the brass in the mould and forms the plastic around it. One operation, the strongest possible grip, and no gap for moisture to enter. The cost is cycle time — an operator loads inserts every shot, so the cycle is limited by human speed, not cooling.",
          "**Post-assembly** moulds a pocket and presses or heat-stakes the terminal in afterwards. Faster moulding, but a separate operation and a joint that can loosen under repeated thermal cycling. A loose terminal is a resistive connection, a resistive connection makes heat, and heat is how the flame retardancy gets tested for real.",
          "For anything carrying mains current, insert moulding is the right answer. The general trade-offs around inserts and bosses are covered in our [enclosure and instrument housing guide](/articles/plastic-enclosures-instrument-housings-pakistan).",
        ],
      },
      {
        h2: "Colour stability — the complaint you will actually get",
        paragraphs: [
          "Functionally irrelevant, commercially decisive. White and ivory switch plates yellow, and customers read yellowing as failure.",
          "Three causes. **UV** from daylight, which matters more than people expect on plates near windows. **Heat** from the connection behind the plate, which ages the polymer from the inside. And **the material itself** — plain ABS yellows readily, and some flame-retardant additive packages accelerate it.",
          "What actually prevents it: a **UV-stabilised grade**, a pigment package chosen for lightfastness rather than just shade, and virgin material. Recycled or regrind content in a white cosmetic part is a guarantee of colour drift between batches, quite apart from yellowing over time.",
          "**Ask for a batch-to-batch colour tolerance in writing**, and ask what the supplier does when a batch drifts. A plate that does not match the one installed next to it last year is a rejected order, even though both work perfectly.",
        ],
      },
      {
        h2: "Tooling and order economics",
        paragraphs: [
          "Switch housings are small parts sold in large numbers at low unit prices, which means **cavity count decides whether the project works**. A single-cavity tool on a part worth a few rupees will never pay for itself.",
          "**Family moulds are the norm here.** A switch assembly is a plate, a body, a rocker and sometimes a cover. If the ratio between them is fixed — and in a switch it always is — one family tool produces a complete matched set every shot. One setup, one tooling cost, and no risk of running short of rockers while holding a mountain of plates.",
          "**Budget for tool modification.** Electrical parts go through more design revisions than almost any other category, because fit with the brass, the wall box and the faceplate only gets proven once real parts exist. A moulder with an [in-house tool room](/services/mould-making) turns a dimension correction into a two-day job; one who sends tooling out turns it into three weeks.",
          "Order economics and how volume drives the whole decision are covered in our [minimum order quantity guide](/articles/minimum-order-quantity-plastic-moulding-pakistan).",
        ],
      },
      {
        h2: "What to ask a supplier before you commit",
        paragraphs: [
          "**What UL94 rating, at what wall thickness?** If the answer is a grade name with no thickness attached, the rating has not been thought about.",
          "**What glow wire temperature does the part meet?** 850C for parts holding live connections, 650C elsewhere.",
          "**Virgin or regrind?** Get it in writing for flame-retardant and white cosmetic parts. Regrind degrades both the flame retardancy and the colour.",
          "**Can you insert-mould the brass?** And if so, how is insert placement checked — because a misplaced insert is a scrap part that looks fine.",
          "**What is your batch-to-batch colour tolerance**, and what happens when a batch drifts?",
          "**Is the tool room in-house?** In this category you will need modifications, so the answer changes your timeline more than the price does.",
        ],
      },
      {
        h2: "Bottom line",
        paragraphs: [
          "Electrical housings are a category where the cheap option and the correct option look identical on the shelf and behave very differently in a fault. Flame retardancy at the real wall thickness, creepage distance treated as a safety dimension rather than a cost lever, insert-moulded terminals, and a UV-stable virgin cosmetic grade — those four decisions separate a housing that lasts from one that yellows, loosens and eventually fails.",
          "None of it is exotic. It is ordinary moulding done to the right specification, by someone who knows why the specification exists.",
          "We mould [electrical switch housings](/products/electrical-switch-housings) and related components in Gujranwala, with our own tool room. [Send us your part or sample](/contact) and we will quote it with the material grade and rating stated explicitly, not left vague.",
        ],
      },
    ],
    faqs: [
      {
        q: "What plastic are electrical switch housings made from?",
        a: "Traditionally urea formaldehyde or melamine thermosets, which are naturally flame retardant and heat resistant and are still widely used for switch plates. Modern designs often use flame-retardant ABS for plates and covers, FR polycarbonate for tougher parts like distribution box lids, and glass-filled PBT or nylon for the internal parts that carry the contacts. Plain ABS and plain polypropylene are not suitable for anything enclosing a live connection.",
      },
      {
        q: "What does UL94 V-0 mean for a switch housing?",
        a: "It means the material self-extinguishes within ten seconds after the flame is removed and does not drip flaming particles. V-2, by contrast, permits flaming drips, which is how a fault inside a switch can ignite material below it. Critically, the rating depends on wall thickness — a grade rated V-0 at 1.5mm may only achieve V-2 at 0.8mm, so always confirm the rating at your actual wall thickness.",
      },
      {
        q: "What is creepage distance and why does it matter?",
        a: "Creepage is the shortest distance along a plastic surface between two live parts, as opposed to clearance, which is the distance through air. Current can slowly track along a surface once dust and humidity settle on it, carbonising a conductive path over time. Minimum creepage distances are set by voltage, which means the wall between live parts is a safety dimension and cannot be thinned to save material.",
      },
      {
        q: "Why do white switch plates turn yellow?",
        a: "Three causes act together: UV exposure from daylight, heat from the electrical connection behind the plate ageing the polymer from the inside, and the material itself — plain ABS yellows readily and some flame-retardant additive packages accelerate it. Preventing it requires a UV-stabilised grade, a lightfast pigment package and virgin material, since regrind causes both colour drift between batches and faster yellowing.",
      },
      {
        q: "Should terminals be insert-moulded or fitted afterwards?",
        a: "For anything carrying mains current, insert-moulded. Placing the brass in the mould and forming plastic around it gives the strongest grip and leaves no gap for moisture. Fitting terminals afterwards moulds faster but creates a joint that can loosen under repeated thermal cycling, and a loose terminal is a resistive connection that generates heat — the exact condition the flame retardancy is there to survive.",
      },
      {
        q: "Why are family moulds common for switch components?",
        a: "Because a switch assembly uses its parts in a fixed ratio — one plate, one body, one rocker. A family mould produces a complete matched set every shot, which means one setup, one tooling cost, and no possibility of running short of one component while holding excess stock of another. Since these are low-value parts sold in volume, spreading a single tooling cost across the whole set is usually what makes the project viable.",
      },
    ],
  },

  // ===================================================================
  // ARTICLE 28 — Motorcycle plastic parts
  // ===================================================================
  {
    slug: "motorcycle-plastic-parts-manufacturing-pakistan",
    title: "Motorcycle Plastic Parts Manufacturing in Pakistan — Mudguards, Covers and Lenses",
    excerpt:
      "Which motorcycle parts are injection moulded, why UV degradation is the number one field failure in Pakistan, how colour matching to painted tanks actually works, and what tooling costs for large parts like mudguards.",
    publishedAt: "2026-09-28",
    updatedAt: "2026-09-28",
    readingMinutes: 12,
    keywords: [
      "motorcycle plastic parts manufacturer Pakistan",
      "motorcycle mudguard manufacturer Pakistan",
      "bike plastic parts Gujranwala",
      "motorcycle body parts moulding",
      "motorcycle side cover manufacturer",
      "two wheeler plastic components Pakistan",
    ],
    heroImg: "/products/mudguard-2.webp",
    metaTitle: "Motorcycle Plastic Parts Manufacturing in Pakistan — A Guide (2026)",
    metaDescription:
      "Mudguards, side covers, chain covers and lenses: materials, UV stability, colour matching, tooling cost and what to specify when sourcing motorcycle plastics in Pakistan.",
    body: [
      {
        h2: "The short answer",
        paragraphs: [
          "Pakistan assembles motorcycles in enormous numbers, overwhelmingly in the 70cc to 125cc range, and a large share of every bike's visible surface is injection-moulded plastic. Mudguards, side covers, chain covers, tool boxes, headlight housings, indicator lenses, handle covers and number plate holders are all moulded parts.",
          "Two requirements dominate everything else. **UV stability**, because a part that survives a lab test will still chalk, fade and crack after two summers in direct Pakistani sun. And **colour**, because a side cover that does not match the painted tank makes an otherwise good bike look wrong on the showroom floor.",
          "The third, specific to this category, is **size**. A rear mudguard is a large part. Large parts need large tonnage, and large tonnage is where tooling and moulding cost climb steeply.",
        ],
      },
      {
        h2: "Which parts are injection moulded",
        paragraphs: [
          "**Mudguards, front and rear.** The largest moulded parts on most bikes. They take road impact, stone strike and constant vibration, and they flex in use — so the material has to bend without cracking, not just resist a single blow.",
          "**Side covers and panels.** Cosmetic, colour-matched to the tank, usually clipped on. Surface finish matters more here than strength.",
          "**Chain cover.** Functional, exposed to oil, grit and heat. Needs chemical resistance and stiffness to avoid rubbing the chain.",
          "**Tool box and battery box.** Hidden, structural, and a legitimate place to save money with a cheaper grade and regrind content.",
          "**Headlight housing and indicator lenses.** The housing is usually ABS; the lenses are clear or amber and need a transparent material that does not haze or yellow.",
          "**Handle covers, switch housings, levers and grips.** Small parts, high volume, often family-moulded together.",
          "**Number plate holder and mudflap.** Simple, and frequently the first part to fail because it is the part nobody specified properly.",
        ],
      },
      {
        h2: "Materials: what goes where and why",
        paragraphs: [
          "**Polypropylene for mudguards.** PP flexes without cracking, absorbs impact, resists chemicals and costs little. A mudguard needs to deform and spring back when a stone hits it or a foot catches it. Often specified as an impact-modified or copolymer grade, because homopolymer PP goes brittle in cold weather.",
          "**ABS for cosmetic covers and housings.** Better surface finish than PP, takes colour and texture beautifully, stiffer. The catch is that **ABS is poor in UV** on its own — it chalks and yellows outdoors. It is the right choice only with a UV-stabilised grade, or with a painted or coated finish.",
          "**ASA instead of ABS where UV matters most.** ASA is essentially ABS with far better weathering. It costs more and is less commonly stocked locally, but for an unpainted coloured part that lives in the sun it is the technically correct answer.",
          "**Polycarbonate or PMMA for lenses.** PC for impact resistance where a lens might take a knock; PMMA for better clarity and scratch resistance at lower cost. Both need proper drying before moulding — skip it and you get streaks and silver marks that no amount of polishing fixes.",
          "**Nylon for levers and load-bearing brackets**, where stiffness and fatigue resistance matter more than looks.",
        ],
      },
      {
        h2: "UV degradation: the failure that defines this market",
        paragraphs: [
          "This is the biggest difference between a part specified for Pakistan and a part specified off a European datasheet. Sustained intense sun does three things to an unprotected moulded part.",
          "**Chalking.** The surface degrades into a powdery layer. A black mudguard turns grey and matt, and wiping it leaves residue on the cloth.",
          "**Fading.** Pigments break down. Reds and blues go first; black holds up best, which is one reason so much of the local market is black.",
          "**Embrittlement.** Polymer chains break down near the surface and the part loses its ability to flex. A mudguard that absorbed impacts happily in year one cracks on the same impact in year three. This is the failure that actually strands people.",
          "What prevents it: a **UV-stabilised grade with a real additive package**, adequate **carbon black** in black parts (genuinely one of the best UV protectants available), and **virgin material** on the outer surface. Regrind concentrates already-degraded polymer, so a part moulded from heavily reground material starts life partway through its own ageing.",
          "**Ask what UV package the grade carries and whether it is validated for outdoor use.** A supplier who cannot answer is quoting a commodity grade, and your part will show it in the second summer.",
        ],
      },
      {
        h2: "Colour matching, and why it is harder than it looks",
        paragraphs: [
          "A moulded side cover has to sit next to a **painted** steel tank and read as the same colour. Two completely different processes producing one apparent shade.",
          "**Moulded colour and painted colour age differently.** They may match on day one and diverge within a year as the plastic fades at a different rate to the paint. Matching under showroom light is not the same as matching after a year outdoors.",
          "**Texture changes perceived colour.** The same masterbatch looks different on a gloss surface and a grained one, because finish changes how light scatters. Approve colour on a sample with the **final texture**, never on a flat plaque.",
          "**Masterbatch batches drift.** Agree a colour tolerance in writing and keep a signed physical reference sample at both ends. That one step prevents most colour disputes.",
          "The practical route many assemblers take is to **paint the plastic covers too**, using the same paint as the tank. It costs more and adds an operation, but it removes the matching problem entirely.",
        ],
      },
      {
        h2: "Tooling: why large parts cost what they do",
        paragraphs: [
          "A rear mudguard has a large projected area, and clamping force scales with projected area. A part that would mould happily on a small press may need several hundred tonnes purely because of its footprint — which makes both the tool and the machine time expensive.",
          "**Warpage is the main technical battle on large flat parts.** A mudguard is big, relatively thin and curved, and it wants to distort as it cools. Fighting that takes balanced cooling in the tool, a sensible gate position, and an ejection system that does not push the part out of shape. It is why the first trial on a large tool rarely produces a perfect part.",
          "**Budget for tool modification, not just tool build.** Large cosmetic parts almost always need a correction after first samples — a gate moved, cooling rebalanced, a rib added. A moulder with an [in-house tool room](/services/mould-making) handles that in days; one who subcontracts tooling turns it into weeks.",
          "**Small parts subsidise large ones.** Handle covers, levers and switch parts are cheap to tool and run fast, and that mix is what makes large-part work viable. Our [machines and capacity](/machines) page lists the tonnage range we run.",
        ],
      },
      {
        h2: "OEM versus aftermarket",
        paragraphs: [
          "**OEM work** means supplying an assembler: higher volumes, fixed schedules, tighter documentation, real pressure on price. Colour consistency matters enormously because parts are fitted to new bikes side by side.",
          "**Aftermarket** means replacement parts through the trade: smaller batches, more variety, more forgiving on exact shade, better margins — but more part numbers, so more tools and more changeovers.",
          "The two need different things from a supplier. OEM rewards consistency and schedule reliability; aftermarket rewards flexibility and a willingness to run small quantities. Decide which you are before choosing a moulder, because a plant optimised for one is usually mediocre at the other.",
          "Either way, **own your tooling in writing** — who owns the mould, where it is stored, what happens if you move. Our guide to [switching moulding supplier](/articles/switching-plastic-moulding-supplier-pakistan) covers what goes wrong when that is left vague.",
        ],
      },
      {
        h2: "Bottom line",
        paragraphs: [
          "Motorcycle plastics look like simple mouldings and are not. The parts are large, visible, colour-critical and they live outdoors in some of the harshest sun anywhere. Specify a UV-stabilised grade, agree colour tolerance against a textured sample, budget for tool correction on the big parts, and keep virgin material on anything on the outside.",
          "Get those right and moulded motorcycle parts are a genuinely good product to make in Pakistan — the volumes are there, the industry is local, and import substitution keeps pushing more of it onshore.",
          "We mould [motorcycle mudguards](/products/motorcycle-mudguards) and related components in Gujranwala. [Send us a sample or drawing](/contact) and we will quote it with the material grade and UV package stated.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which plastic is used for motorcycle mudguards?",
        a: "Polypropylene, usually an impact-modified or copolymer grade. A mudguard has to flex and spring back when a stone strikes it or a foot catches it, and PP does that without cracking while resisting road chemicals and costing little. Homopolymer PP is avoided because it turns brittle in cold weather. Cosmetic covers are more often ABS or ASA, which give a better surface finish.",
      },
      {
        q: "Why do motorcycle plastic parts fade and crack in Pakistan?",
        a: "Sustained intense UV does three things: it chalks the surface into a powdery layer, it breaks down pigments so colours fade, and it embrittles the polymer near the surface so a part that once flexed on impact begins to crack instead. The fixes are a UV-stabilised grade with a proper additive package, adequate carbon black in black parts, and virgin material on the outer surface rather than heavy regrind.",
      },
      {
        q: "Is ABS or ASA better for motorcycle covers?",
        a: "ASA, if the part is coloured and unpainted and lives in the sun. ASA is essentially ABS with substantially better weathering resistance, so it holds colour and surface far longer outdoors. ABS is cheaper and more widely stocked and is fine where the part will be painted or coated, or where a good UV-stabilised ABS grade is specified. Plain unstabilised ABS outdoors will chalk and yellow.",
      },
      {
        q: "How do you colour-match moulded covers to a painted tank?",
        a: "Approve the colour on a sample with the final surface texture, never a flat plaque, because texture changes how light scatters and therefore how the colour reads. Agree a batch-to-batch tolerance in writing and keep a signed physical reference at both ends. Be aware that moulded colour and paint age at different rates, so a day-one match can drift within a year — which is why many assemblers simply paint the plastic covers with the same paint as the tank.",
      },
      {
        q: "Why is tooling for a mudguard expensive?",
        a: "Because clamping force scales with the projected area of the part, so a large mudguard needs a much bigger press than its wall thickness alone would suggest — which raises both tool cost and machine rate. Large, thin, curved parts also fight warpage as they cool, so the tool needs balanced cooling, a well-chosen gate position and an ejection system that will not distort the part. Expect to budget for a tool correction after first samples.",
      },
      {
        q: "Can one supplier handle both OEM and aftermarket motorcycle parts?",
        a: "Some can, but the two demand different things. OEM work rewards consistency, tight colour control and schedule reliability at high volume. Aftermarket rewards flexibility, many part numbers and a willingness to run smaller batches. A plant set up for one is often mediocre at the other, so be clear which you need and ask what the supplier currently runs that resembles your mix.",
      },
    ],
  },
];
