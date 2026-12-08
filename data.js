// Complete dataset for Grade 9 Biology — Module 2, Lesson 3: Cycling of Matter (Pages 39–44)
// Covers all 23 pages of textbook notes, teacher slides, easy-flow summaries, YouTube Shorts, Pg. 44 H.W., and slide quizzes.

window.BIO_DATA = {
  topics: [
    {
      id: "foundations",
      title: "Cycles in the Biosphere",
      subtitle: "Matter, Nutrients, Conservation of Mass & Food Webs",
      badge: "Module 1",
      color: "#0ea5e9",
      pages: "pp. 39, Slides 2–3"
    },
    {
      id: "water",
      title: "The Water Cycle",
      subtitle: "Evaporation (90%), Transpiration (10%), Condensation, Precipitation, Percolation & Runoff",
      badge: "Module 2",
      color: "#0284c7",
      pages: "p. 40, Slides 4–6"
    },
    {
      id: "carbon",
      title: "Carbon & Oxygen Cycles",
      subtitle: "Photosynthesis, Cellular Respiration, Fossil Fuels & Calcium Carbonate (CaCO₃)",
      badge: "Module 3",
      color: "#059669",
      pages: "p. 41, Slides 7–10"
    },
    {
      id: "nitrogen",
      title: "The Nitrogen Cycle",
      subtitle: "78% N₂, Fixation (NH₄⁺), Nitrification (NO₂⁻/NO₃⁻), Denitrification & Human Impacts",
      badge: "Module 4",
      color: "#7c3aed",
      pages: "pp. 42–43, Slides 11–14"
    },
    {
      id: "phosphorus",
      title: "Phosphorus Cycle & H.W.",
      subtitle: "Biotic Soil Cycle, Abiotic Rock Uplift/Weathering, Algal Blooms & Pg. 44 Homework",
      badge: "Module 5",
      color: "#d97706",
      pages: "pp. 43–44, Slides 15–18"
    }
  ],

  videoLinks: [
    { topic: "water", title: "Water Cycle Quick Visual", url: "https://youtube.com/shorts/iqupTV6mXSE?si=Jg0ZzJp2cDr5GJ2g" },
    { topic: "carbon", title: "Carbon & Oxygen: Fast Cycle", url: "https://youtube.com/shorts/cQO5wEhZjEc?si=jt9lcJMl3jeceDAW" },
    { topic: "carbon", title: "Carbon & Oxygen: Slow Cycle", url: "https://youtube.com/shorts/okokh3nFjiA?si=gi8Fd5lkOhb8SzfL" },
    { topic: "carbon", title: "Carbon Cycle Deep Dive", url: "https://youtube.com/shorts/zRlX4hbn8u0?si=NBwd0gf9qlO0kOqY" },
    { topic: "nitrogen", title: "Nitrogen Cycle Overview", url: "https://youtube.com/shorts/LkO73_8rxzk?si=8p9qQq0Q9IQEB9du" },
    { topic: "nitrogen", title: "Nitrogen Fixation & Bacteria", url: "https://youtube.com/shorts/GSH-o-Qx4oQ?si=xr-VQO7MPdoTTYpW" },
    { topic: "phosphorus", title: "Phosphorus Cycle & Algal Blooms (1)", url: "https://youtube.com/shorts/N2Wb0fra8cE?si=9AuiDCoqRjkFNpRT" },
    { topic: "phosphorus", title: "Phosphorus Cycle & Algal Blooms (2)", url: "https://youtube.com/shorts/jr5rz7jjqjY?si=XRWvyweX46c7vdhN" }
  ],

  cramNotes: [
    {
      id: "cram-foundations-1",
      topic: "foundations",
      tag: "Core Principles • p. 39",
      title: "Matter, Nutrients & Conservation of Mass",
      points: [
        "<strong>Focus Question:</strong> <em>How does matter flow through an ecosystem?</em>",
        "<strong>Law of Conservation of Mass:</strong> Matter is neither created nor destroyed. All new life on Earth is built from existing atoms.",
        "<strong>Matter:</strong> Anything that takes up space and has mass (examples: <code>H₂O</code>, <code>O₂</code>, <code>CO₂</code>).",
        "<strong>Nutrient:</strong> A chemical substance that an organism must obtain from its environment to sustain life and survive (examples: carbon <code>C</code>, nitrogen <code>N</code>, phosphorus <code>P</code>).",
        "<strong>Cycle (Review Vocab):</strong> A series of events that occur in a regular repeating pattern."
      ],
      trap: "Energy flows one-way and decreases up the food web, while MATTER and NUTRIENTS cycle endlessly through the biosphere!"
    },
    {
      id: "cram-foundations-2",
      topic: "foundations",
      tag: "Biogeochemical Cycle • p. 39",
      title: "What Does 'Biogeochemical' Mean?",
      points: [
        "<strong>Biogeochemical Cycle:</strong> The exchange of matter through the biosphere involving both living organisms and physical processes.",
        "<strong>Bio</strong> = Living organisms (plants, animals, bacteria, decomposers).",
        "<strong>Geo</strong> = Geological / Earth processes (rocks, soil, uplift, sedimentation, weathering).",
        "<strong>Chemical</strong> = Chemical processes (photosynthesis, cellular respiration, nitrification, dissolving).",
        "<strong>4 Biosphere Cycles:</strong> (1) <strong>Water cycle</strong> (matter) and (2) <strong>Carbon & Oxygen</strong>, (3) <strong>Nitrogen</strong>, (4) <strong>Phosphorus</strong> cycles (nutrients)."
      ],
      trap: "Chemistry Connection (Fig. 16 & 17): Algae and plants are at the lowest level of the food chain. As matter moves up, (1) some reacts to release energy for life functions, (2) some is stored, and (3) much is discarded — yet all matter is conserved."
    },
    {
      id: "cram-water-1",
      topic: "water",
      tag: "Water Cycle • p. 40",
      title: "How Water Moves Through the Biosphere",
      points: [
        "<strong>Solar Energy:</strong> Drives the water cycle by heating Earth's surface water.",
        "<strong>1. Evaporation (~90%):</strong> Water evaporates from oceans, lakes, and rivers into the atmosphere as water vapor.",
        "<strong>Transpiration (~10%):</strong> Water vapor evaporates from the surfaces (leaves) of plants.",
        "<strong>2. Condensation:</strong> Water vapor rises, cools, and condenses into tiny liquid droplets around <strong>dust particles</strong> in the atmosphere, forming clouds.",
        "<strong>3. Precipitation:</strong> Water returns from clouds to Earth's surface as rain, snow, sleet, or hail.",
        "<strong>4. Percolation (Infiltration):</strong> Surface water leaks/moves down through soil to enter <strong>groundwater (aquifers)</strong>.",
        "<strong>Runoff:</strong> Surface water flows over land into streams, rivers, lakes, and back to oceans."
      ],
      flow: "Evaporation + transpiration → water vapor → cooling → condensation (around dust) → clouds → precipitation → runoff / percolation → groundwater → bodies of water → evaporation again",
      trap: "Remember the split: ~90% of atmospheric water vapor comes from oceans/lakes/rivers (evaporation) and ~10% comes from plants (transpiration). Also note: Water Resource Engineers are civil engineers who design systems ensuring clean, uncontaminated water!"
    },
    {
      id: "cram-carbon-1",
      topic: "carbon",
      tag: "Short-Term Carbon & Oxygen • p. 41",
      title: "Fast Cycle: Photosynthesis, Respiration & Decay",
      points: [
        "<strong>Essential Molecules:</strong> Carbon and oxygen form carbon dioxide (<code>CO₂</code>) and simple sugars/carbohydrates (<code>C₆H₁₂O₆</code>).",
        "<strong>1. Photosynthesis:</strong> Plants and algae use light energy to convert <code>CO₂</code> and water into sugar (carbohydrates) and release oxygen (<code>O₂</code>):<br><code>6CO₂ + 6H₂O —(light energy)→ C₆H₁₂O₆ + 6O₂</code>",
        "<strong>2. Cellular Respiration:</strong> Living organisms consume oxygen and break down glucose, releasing <code>CO₂</code>, water, and ATP energy:<br><code>C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (ATP)</code>",
        "<strong>3. Decomposition & Animal Waste:</strong> When organisms die or produce waste, decomposers break down organic matter, releasing <code>CO₂</code> to the atmosphere and adding carbon to soil."
      ],
      flow: "CO₂ → Photosynthesis → Plants → Organisms → Cellular Respiration → CO₂ (Fast cycle: Atmosphere ↔ plants ↔ animals ↔ soil/water)"
    },
    {
      id: "cram-carbon-2",
      topic: "carbon",
      tag: "Long-Term Carbon & Oxygen • p. 41",
      title: "Slow Cycle: Fossil Fuels & Calcium Carbonate (CaCO₃)",
      points: [
        "<strong>Fossil Fuel Formation:</strong> Organic matter buried underground for millions of years converts into fossil fuels (<strong>coal, oil, natural gas</strong>).",
        "<strong>Combustion:</strong> Burning fossil fuels (or wood/vegetation) rapidly releases stored <code>CO₂</code> back into the atmosphere.",
        "<strong>Bicarbonate & Calcium Carbonate:</strong> <code>CO₂</code> diffuses/dissolves in ocean water to form bicarbonate (<code>HCO₃⁻</code>), which combines with calcium to form <strong>calcium carbonate (<code>CaCO₃</code>)</strong>.",
        "<strong>Limestone Deposits:</strong> Marine organisms use <code>CaCO₃</code> to build shells. When they die, shells sink to the ocean floor, forming vast limestone/chalk deposits (e.g., <strong>White Cliffs of Dover, England</strong>).",
        "<strong>Weathering & Erosion:</strong> Slowly break down limestone rock, releasing trapped carbon and oxygen back into the environment."
      ],
      flow: "Sea-creature shells (CaCO₃) → ocean floor deposits → Limestone rock → Weathering & erosion → Carbon returns to environment",
      trap: "Quiz Favorite: Carbon and oxygen enter a LONG-TERM cycle when they combine with calcium to form calcium carbonate (CaCO₃) or when buried organic matter becomes fossil fuels!"
    },
    {
      id: "cram-nitrogen-1",
      topic: "nitrogen",
      tag: "Nitrogen Cycle Steps • pp. 42–43",
      title: "From Atmospheric N₂ to Proteins & Back",
      points: [
        "<strong>Largest Reservoir:</strong> Atmosphere is <strong>78.08% nitrogen gas (<code>N₂</code>)</strong> (vs 20.95% <code>O₂</code>, 0.93% Argon, 0.038% <code>CO₂</code>). Plants and animals CANNOT use <code>N₂</code> directly!",
        "<strong>1. Nitrogen Fixation:</strong> Specialized bacteria (in soil & plant root nodules, plus aquatic cyanobacteria) and <strong>lightning / electrical storms</strong> capture and convert <code>N₂</code> into usable ammonium (<code>NH₄⁺</code>) or nitrogen-oxygen compounds.",
        "<strong>2. Nitrification:</strong> Soil nitrifying bacteria convert ammonium (<code>NH₄⁺</code>) first into <strong>nitrite (<code>NO₂⁻</code>)</strong> and then into <strong>nitrate (<code>NO₃⁻</code>)</strong>.",
        "<strong>3. Assimilation into Proteins:</strong> Plants absorb <code>NO₃⁻</code> (and fixed nitrogen) through their roots to build <strong>proteins</strong>. Nitrogen moves through the food web as animals eat plants and other animals.",
        "<strong>4. Decomposition (Ammonification):</strong> Animal wastes and dead organisms are broken down by decomposers into <strong>ammonia (<code>NH₃</code>)</strong>, which soil bacteria convert back into usable compounds.",
        "<strong>5. Denitrification:</strong> Soil denitrifying bacteria convert fixed nitrogen (<code>NO₂⁻</code> and <code>NO₃⁻</code>) back into nitrogen gas (<code>N₂</code>), returning it to the atmosphere."
      ],
      flow: "Atmospheric N₂ → Nitrogen fixation → Ammonium (NH₄⁺) → Nitrification: Nitrite (NO₂⁻) → Nitrate (NO₃⁻) → Plants → Animals → Waste/Dead → Decomposition (NH₃) → Denitrification → N₂ to Atmosphere",
      trap: "Homework Q4 Compare/Contrast: Plants fix BOTH carbon and nitrogen (indirectly via bacteria), EXCEPT carbon fixation occurs in the LEAVES (photosynthesis) whereas nitrogen fixation happens at the ROOTS of some plants!"
    },
    {
      id: "cram-nitrogen-2",
      topic: "nitrogen",
      tag: "Human Impact on Nitrogen • p. 42",
      title: "Fertilizers, Algal Blooms & Acid Rain",
      points: [
        "<strong>Fertilizer Runoff:</strong> Human use of nitrogen fertilizers adds huge amounts of nitrogen to soil and waterways.",
        "<strong>Algal Blooms:</strong> High nitrogen in runoff causes excessive, rapid overgrowth of algae in water, disrupting ecosystems.",
        "<strong>Acid Rain:</strong> Nitrogen-oxygen compounds released by <strong>factories</strong> combine with water vapor in the atmosphere to form <strong>acid rain</strong>."
      ],
      trap: "Don't confuse the two human impacts: Runoff fertilizer → Algal blooms; Factory nitrogen-oxygen emissions + water → Acid rain!"
    },
    {
      id: "cram-phosphorus-1",
      topic: "phosphorus",
      tag: "Phosphorus Cycle • pp. 42–43",
      title: "Biotic (Short-Term) vs. Abiotic (Long-Term) Phosphorus",
      points: [
        "<strong>Why It Matters:</strong> Phosphorus (as phosphate <code>PO₄³⁻</code>) is essential for the <strong>growth and development</strong> of all organisms.",
        "<strong>No Gas Phase!</strong> Unlike water, carbon, and nitrogen, phosphorus does NOT normally cycle through the atmosphere as a gas.",
        "<strong>Short-Term (Biotic) Cycle:</strong> Phosphates in soil/water solution → absorbed by producers (plants) → eaten by consumers in food web → returned via wastes & dead organisms by decomposers → back to soil/water.",
        "<strong>Long-Term (Abiotic) Cycle:</strong> Some phosphorus moves via precipitation and <strong>sedimentation</strong> (organic materials/detritus buried at the bottom of oceans) to form <strong>rocks</strong>. Geological <strong>uplift</strong> brings aquatic sediments to land, and <strong>weathering & erosion</strong> slowly release phosphate back into soil.",
        "<strong>Human Activities:</strong> Phosphate mining, sewage treatment (wastewater), and fertilizer production increase phosphate in waterways → <strong>algal blooms</strong> in both freshwater and marine ecosystems → ecosystem imbalance."
      ],
      flow: "Biotic: Soil phosphates → Producers → Consumers → Waste/dead → Decomposers → Soil | Abiotic: Washed phosphorus → Sedimentation → Rocks → Uplift → Weathering/erosion → Soil",
      trap: "Quiz Favorite: What locks phosphorus in a LONG-TERM cycle? Organic materials buried at the bottom of oceans (sedimentation forming rocks)!"
    }
  ],

  diagrams: {
    water: {
      title: "Figure 18: The Water Cycle",
      subtitle: "Click any process hotspot to inspect details, or switch to Label Challenge Mode to test yourself.",
      viewBox: "0 0 820 460",
      hotspots: [
        { id: "w-solar", label: "Solar Energy", x: 690, y: 65, r: 44, badge: "Driver", info: "Energy from the Sun heats oceans, lakes, rivers, and plants, driving evaporation and transpiration." },
        { id: "w-evap", label: "Evaporation (~90%)", x: 560, y: 175, r: 36, badge: "Liquid → Gas", info: "About 90% of water vapor in the atmosphere evaporates from oceans, lakes, and rivers due to solar energy." },
        { id: "w-transp", label: "Transpiration (~10%)", x: 165, y: 115, r: 36, badge: "Plants → Gas", info: "About 10% of atmospheric water vapor evaporates directly from the surfaces of plants (leaves)." },
        { id: "w-cond", label: "Condensation", x: 370, y: 78, r: 36, badge: "Gas → Liquid", info: "Water vapor rises, cools, and condenses into tiny water droplets around dust particles in the atmosphere, forming clouds." },
        { id: "w-precip", label: "Precipitation", x: 390, y: 185, r: 34, badge: "Return to Earth", info: "Water falls from clouds back to Earth's surface in forms such as rain, snow, sleet, or hail." },
        { id: "w-runoff", label: "Runoff", x: 540, y: 300, r: 34, badge: "Surface Flow", info: "Water flows over Earth's surface and enters streams, rivers, lakes, and oceans." },
        { id: "w-perc", label: "Percolation in Soil", x: 395, y: 345, r: 36, badge: "Infiltration / Leak", info: "Surface water percolates (leaks/moves down) through soil layers to recharge underground aquifers." },
        { id: "w-ground", label: "Groundwater (Aquifer)", x: 420, y: 418, r: 34, badge: "Storage", info: "Underground water stored in soil and rock aquifers; slowly flows back into lakes and oceans." }
      ]
    },
    carbon: {
      title: "Figure 19: Carbon & Oxygen Cycles",
      subtitle: "Explore how short-term biological exchange connects with long-term fossil fuels and limestone rocks.",
      viewBox: "0 0 820 460",
      hotspots: [
        { id: "c-atm", label: "CO₂ in Atmosphere", x: 480, y: 65, r: 38, badge: "Reservoir", info: "Carbon dioxide (0.038% of air) enters via respiration, decay, combustion, and ocean diffusion; leaves via photosynthesis and dissolving." },
        { id: "c-photo", label: "Photosynthesis", x: 365, y: 148, r: 34, badge: "Short-Term", info: "Plants & algae convert 6CO₂ + 6H₂O (+ light) → C₆H₁₂O₆ (sugar) + 6O₂." },
        { id: "c-resp", label: "Cellular Respiration", x: 465, y: 170, r: 34, badge: "Short-Term", info: "Living organisms consume O₂ to break down sugar (C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP energy)." },
        { id: "c-comb", label: "Combustion", x: 280, y: 80, r: 34, badge: "Long → Air", info: "Burning fossil fuels (coal, oil, natural gas) or destruction of vegetation releases stored CO₂ back into the atmosphere." },
        { id: "c-decay", label: "Decay & Animal Waste", x: 350, y: 270, r: 36, badge: "Decomposers", info: "Decomposers break down dead organisms and waste, returning carbon to soil and releasing CO₂ to air." },
        { id: "c-fossil", label: "Fossil Fuels (Coal, Oil, Gas)", x: 185, y: 345, r: 38, badge: "Long-Term", info: "Buried organic matter converts over millions of years underground into coal, oil, and natural gas." },
        { id: "c-bicarb", label: "Bicarbonate (HCO₃⁻)", x: 645, y: 215, r: 38, badge: "Ocean Chemistry", info: "CO₂ dissolves in ocean water to form bicarbonate (HCO₃⁻), then combines with calcium to form CaCO₃." },
        { id: "c-sed", label: "Calcium Carbonate (CaCO₃) & Limestone", x: 675, y: 340, r: 38, badge: "Long-Term Rock", info: "Marine organism shells (CaCO₃) settle to the ocean floor forming limestone/chalk (e.g., White Cliffs of Dover) until weathering & erosion release it." }
      ]
    },
    nitrogen: {
      title: "Figure 21: The Nitrogen Cycle",
      subtitle: "Follow atmospheric N₂ through bacterial fixation, nitrification, plants, animals, and denitrification.",
      viewBox: "0 0 820 460",
      hotspots: [
        { id: "n-atm", label: "Atmospheric N₂ (78.08%)", x: 460, y: 62, r: 38, badge: "Largest Reservoir", info: "Most of Earth's nitrogen is N₂ gas in the atmosphere. Organisms cannot use N₂ directly without fixation." },
        { id: "n-fix", label: "Nitrogen Fixation", x: 195, y: 145, r: 36, badge: "N₂ → NH₄⁺", info: "Specialized bacteria (in soil & root nodules, plus cyanobacteria) and lightning convert N₂ into usable ammonium (NH₄⁺)." },
        { id: "n-plants", label: "Plants (Proteins)", x: 185, y: 245, r: 34, badge: "Assimilation", info: "Plants absorb nitrates (NO₃⁻) and ammonium from soil to synthesize proteins, passing nitrogen into the food web." },
        { id: "n-decomp", label: "Decomposers → NH₃", x: 140, y: 340, r: 34, badge: "Ammonification", info: "Decomposers break down dead organisms and animal waste into ammonia (NH₃) / ammonium (NH₄⁺)." },
        { id: "n-nitri", label: "Nitrification (NO₂⁻ → NO₃⁻)", x: 290, y: 385, r: 38, badge: "Nitrifying Bacteria", info: "Soil nitrifying bacteria convert NH₄⁺ into nitrite (NO₂⁻) and then nitrate (NO₃⁻), ready for plant uptake." },
        { id: "n-denitri", label: "Denitrification (→ N₂)", x: 545, y: 335, r: 38, badge: "Returns to Air", info: "Denitrifying bacteria in soil and water convert NO₂⁻ and NO₃⁻ back into N₂ gas, completing the cycle." },
        { id: "n-human", label: "Human Activities & Runoff", x: 420, y: 180, r: 36, badge: "Algal Blooms / Acid Rain", info: "Fertilizer runoff triggers algal blooms in water; factory nitrogen-oxygen emissions combine with atmospheric water to form acid rain." },
        { id: "n-aqua", label: "Aquatic Cyanobacteria & Phytoplankton", x: 680, y: 240, r: 36, badge: "Marine Cycle", info: "Cyanobacteria fix N₂ in water; phytoplankton absorb NO₃⁻ and NH₄⁺ and pass nitrogen through aquatic food webs." }
      ]
    },
    phosphorus: {
      title: "Figure 22: The Phosphorus Cycle",
      subtitle: "Notice there is NO atmospheric gas phase—only biotic cycling in soil/water and abiotic rock cycling.",
      viewBox: "0 0 820 460",
      hotspots: [
        { id: "p-rock", label: "Mineable Rock & Uplift", x: 165, y: 110, r: 38, badge: "Long-Term Abiotic", info: "Geological uplift pushes ocean sediments up into rock formations; mining and weathering release phosphorus back to land." },
        { id: "p-weather", label: "Weathering & Erosion", x: 265, y: 190, r: 34, badge: "Rock → Soil", info: "Rain and erosion slowly break down phosphate-bearing rocks, releasing phosphate (PO₄³⁻) into soil and water." },
        { id: "p-soil", label: "Phosphate in Soil (PO₄³⁻)", x: 350, y: 295, r: 36, badge: "Short-Term Biotic", info: "Plants (producers) absorb phosphates from soil for growth and development." },
        { id: "p-biotic", label: "Biotic Community & Decomposers", x: 195, y: 300, r: 38, badge: "Fast Cycle", info: "Consumers eat plants; wastes and dead organisms are broken down by decomposers, returning phosphates directly to soil." },
        { id: "p-human", label: "Fertilizer & Sewage Plants", x: 505, y: 160, r: 36, badge: "Human Impact", info: "Fertilizer runoff and sewage treatment wastewater add excess phosphate to aquatic ecosystems, causing algal blooms." },
        { id: "p-sol", label: "Phosphate in Solution", x: 645, y: 230, r: 36, badge: "Aquatic Cycle", info: "Dissolved phosphates cycle rapidly between aquatic organisms and detritus; excess causes freshwater & marine algal blooms." },
        { id: "p-sed", label: "Sedimentation (Ocean Floor)", x: 605, y: 375, r: 38, badge: "Locks Long-Term", info: "Organic detritus and precipitated phosphates settle and get buried at the bottom of oceans, forming new sedimentary rock over long periods." }
      ]
    }
  },

  flowChains: [
    {
      id: "flow-water",
      title: "Water Cycle — Complete Flow",
      topic: "water",
      steps: [
        "Solar energy heats Earth's surface",
        "Evaporation (~90%) + Transpiration (~10%) form water vapor",
        "Water vapor rises, cools & condenses around dust → clouds",
        "Precipitation falls as rain or snow",
        "Runoff enters rivers/oceans & Percolation enters groundwater",
        "Groundwater returns to bodies of water → cycle repeats"
      ]
    },
    {
      id: "flow-carbon-short",
      title: "Carbon Cycle — Short-Term (Biotic)",
      topic: "carbon",
      steps: [
        "CO₂ in atmosphere enters plants & algae",
        "Photosynthesis converts CO₂ + H₂O into C₆H₁₂O₆ + O₂",
        "Animals eat plants & obtain carbon",
        "Cellular respiration breaks down sugar & releases CO₂",
        "Dead organisms & animal waste decompose → soil carbon + CO₂"
      ]
    },
    {
      id: "flow-carbon-long",
      title: "Carbon Cycle — Long-Term (Limestone & Fossil Fuels)",
      topic: "carbon",
      steps: [
        "CO₂ dissolves in ocean water to form bicarbonate (HCO₃⁻)",
        "Bicarbonate combines with calcium → calcium carbonate (CaCO₃)",
        "Sea creatures build shells from CaCO₃ & sink when they die",
        "Shell deposits compress into limestone rock (e.g., White Cliffs of Dover)",
        "Weathering & erosion slowly release carbon back to environment"
      ]
    },
    {
      id: "flow-nitrogen",
      title: "Nitrogen Cycle — Fixation to Denitrification",
      topic: "nitrogen",
      steps: [
        "Atmospheric Nitrogen gas (N₂, 78% of air)",
        "Nitrogen fixation by bacteria/lightning → Ammonium (NH₄⁺)",
        "Nitrification converts NH₄⁺ → Nitrite (NO₂⁻) → Nitrate (NO₃⁻)",
        "Plants absorb nitrates to make proteins → Animals eat plants",
        "Waste & dead organisms decompose → Ammonia (NH₃)",
        "Denitrification converts NO₂⁻/NO₃⁻ back into N₂ → Atmosphere"
      ]
    },
    {
      id: "flow-phosphorus-biotic",
      title: "Phosphorus Cycle — Short-Term (Biotic)",
      topic: "phosphorus",
      steps: [
        "Phosphates (PO₄³⁻) in soil",
        "Producers (plants) absorb phosphates for growth",
        "Consumers eat producers in the food web",
        "Organisms produce waste or die",
        "Decomposers return phosphates back to the soil"
      ]
    },
    {
      id: "flow-phosphorus-abiotic",
      title: "Phosphorus Cycle — Long-Term (Abiotic)",
      topic: "phosphorus",
      steps: [
        "Phosphates wash into rivers & oceans",
        "Precipitation & sedimentation bury phosphorus on ocean floor",
        "Sediments compact to form phosphate rocks",
        "Geological uplift brings rocks to land surface",
        "Weathering & erosion slowly release phosphorus back into soil"
      ]
    }
  ],

  formulaMatches: [
    { formula: "N₂", meaning: "Atmospheric nitrogen gas (78.08% of air; unusable directly by plants)", topic: "nitrogen" },
    { formula: "NH₄⁺", meaning: "Ammonium ion — product of nitrogen fixation by bacteria", topic: "nitrogen" },
    { formula: "NH₃", meaning: "Ammonia — produced by decomposers breaking down dead organisms & waste", topic: "nitrogen" },
    { formula: "NO₂⁻", meaning: "Nitrite — intermediate nitrogen-oxygen compound in nitrification", topic: "nitrogen" },
    { formula: "NO₃⁻", meaning: "Nitrate — final product of nitrification absorbed by plants to make proteins", topic: "nitrogen" },
    { formula: "HCO₃⁻", meaning: "Bicarbonate — formed when atmospheric CO₂ dissolves in ocean water", topic: "carbon" },
    { formula: "CaCO₃", meaning: "Calcium carbonate — forms marine shells & limestone/chalk (long-term carbon)", topic: "carbon" },
    { formula: "C₆H₁₂O₆", meaning: "Glucose (simple sugar) — produced in photosynthesis, broken down in respiration", topic: "carbon" },
    { formula: "PO₄³⁻", meaning: "Phosphate ion — form of phosphorus cycling in soil, water, and organisms", topic: "phosphorus" }
  ],

  flashcards: [
    { id: "fc-1", topic: "foundations", term: "Matter", def: "Anything that takes up space and has mass; provides nutrients needed for organisms to function (e.g., H₂O, O₂, CO₂)." },
    { id: "fc-2", topic: "foundations", term: "Nutrient", def: "A chemical substance that an organism must obtain from its environment to sustain life and survive (e.g., C, N, P)." },
    { id: "fc-3", topic: "foundations", term: "Biogeochemical Cycle", def: "The exchange of matter through the biosphere involving living organisms (bio), geological processes (geo), and chemical processes (chemical)." },
    { id: "fc-4", topic: "foundations", term: "Law of Conservation of Mass", def: "Matter is neither created nor destroyed; all new life on Earth is built from existing atoms that cycle continuously." },
    { id: "fc-5", topic: "foundations", term: "Cycle (Review Vocab)", def: "A series of events that occur in a regular repeating pattern." },
    { id: "fc-6", topic: "water", term: "Evaporation (~90%)", def: "Solar energy causes liquid water from oceans, lakes, and rivers (~90% of water vapor) to enter the atmosphere as water vapor." },
    { id: "fc-7", topic: "water", term: "Transpiration (~10%)", def: "The process by which ~10% of water vapor evaporates from the surfaces (leaves) of plants into the atmosphere." },
    { id: "fc-8", topic: "water", term: "Condensation", def: "Water vapor rises, cools, and condenses into tiny liquid water droplets around dust particles in the atmosphere, forming clouds." },
    { id: "fc-9", topic: "water", term: "Precipitation", def: "Water falling from clouds back to Earth's surface in forms such as rain or snow." },
    { id: "fc-10", topic: "water", term: "Percolation", def: "Surface water moving (leaking) downward through soil layers to enter underground groundwater (aquifers)." },
    { id: "fc-11", topic: "water", term: "Runoff", def: "Water flowing over Earth's land surface into streams, rivers, lakes, and oceans." },
    { id: "fc-12", topic: "water", term: "Water Resource Engineer", def: "A civil engineer who creates systems ensuring people have a continuous supply of clean, uncontaminated water." },
    { id: "fc-13", topic: "carbon", term: "Photosynthesis Equation", def: "6CO₂ + 6H₂O —(light energy)→ C₆H₁₂O₆ + 6O₂. Plants & algae convert CO₂ and water into sugar and oxygen." },
    { id: "fc-14", topic: "carbon", term: "Cellular Respiration Equation", def: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (ATP). Living organisms use O₂ and release CO₂." },
    { id: "fc-15", topic: "carbon", term: "Calcium Carbonate (CaCO₃)", def: "Compound formed when dissolved CO₂ (bicarbonate, HCO₃⁻) combines with calcium; builds marine shells and limestone (long-term carbon/oxygen cycle)." },
    { id: "fc-16", topic: "carbon", term: "White Cliffs of Dover", def: "Chalk/limestone cliffs in England composed almost entirely of calcium carbonate (CaCO₃) — an example of carbon & oxygen in a long-term rock cycle." },
    { id: "fc-17", topic: "carbon", term: "Combustion", def: "The burning of fossil fuels (coal, oil, natural gas) or vegetation, releasing stored CO₂ back into the atmosphere." },
    { id: "fc-18", topic: "nitrogen", term: "Nitrogen Fixation", def: "The capture and conversion of atmospheric nitrogen gas (N₂) into a usable form (ammonium, NH₄⁺) by specialized bacteria or lightning/electrical storms." },
    { id: "fc-19", topic: "nitrogen", term: "Nitrification", def: "Chemical process where soil bacteria turn ammonium (NH₄⁺) into nitrite (NO₂⁻) and nitrate (NO₃⁻), which plants absorb to make proteins." },
    { id: "fc-20", topic: "nitrogen", term: "Denitrification", def: "Process in which soil bacteria convert fixed nitrogen compounds (NO₂⁻ and NO₃⁻) back into nitrogen gas (N₂), returning it to the atmosphere." },
    { id: "fc-21", topic: "nitrogen", term: "Ammonification (Decomposition)", def: "Decomposers break down dead organisms and animal wastes to produce ammonia (NH₃)." },
    { id: "fc-22", topic: "nitrogen", term: "Algal Blooms", def: "Excessive algae overgrowth in freshwater or marine ecosystems caused by high nitrogen or phosphate runoff from fertilizers and sewage." },
    { id: "fc-23", topic: "nitrogen", term: "Acid Rain (Nitrogen Impact)", def: "Caused when nitrogen-oxygen compounds released from factories combine with water in the atmosphere." },
    { id: "fc-24", topic: "phosphorus", term: "Phosphorus Short-Term (Biotic) Cycle", def: "Phosphates (PO₄³⁻) cycle quickly from soil → producers (plants) → consumers → waste/dead organisms → decomposers → soil." },
    { id: "fc-25", topic: "phosphorus", term: "Phosphorus Long-Term (Abiotic) Cycle", def: "Phosphates undergo precipitation & sedimentation at ocean bottoms to form rock, then geological uplift and weathering/erosion return them to soil." }
  ],

  homeworkPg44: [
    {
      id: "hw-1",
      num: "Question 1",
      prompt: "Name four important biogeochemical processes that cycle matter.",
      keywords: ["decomposition", "nitrogen fixation", "photosynthesis", "cellular respiration"],
      modelAnswer: "Decomposition, nitrogen fixation, photosynthesis, and cellular respiration."
    },
    {
      id: "hw-2",
      num: "Question 2",
      prompt: "Analyze the role of photosynthesis and cellular respiration in the carbon cycle.",
      keywords: ["carbon dioxide", "co2", "c6h12o6", "glucose", "sugar", "sunlight", "light", "release", "oxygen"],
      modelAnswer: "Photosynthesis: Carbon dioxide and sunlight (with water) are converted into carbon-containing molecules that store energy (C₆H₁₂O₆) and oxygen (6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂). Cellular respiration: Breaks down those molecules using oxygen, releasing carbon dioxide back into the atmosphere (C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP)."
    },
    {
      id: "hw-3",
      num: "Question 3",
      prompt: "Identify the living and nonliving parts of the nitrogen cycle.",
      keywords: ["nitrates", "sediment", "atmospheric", "plants", "animals", "bacteria"],
      modelAnswer: "Nonliving (abiotic) parts: soil nitrates, sediment, and atmospheric nitrogen (N₂). Living (biotic) parts: plants, animals, and bacteria (plus decomposers)."
    },
    {
      id: "hw-4",
      num: "Question 4",
      prompt: "Compare and contrast the role of plants in the carbon and nitrogen cycles.",
      keywords: ["fix", "leaves", "roots", "carbon", "nitrogen"],
      modelAnswer: "Similarity: Plants help fix both carbon and nitrogen into usable organic molecules. Difference: Carbon fixation takes place in the leaves of the plant (via photosynthesis), while nitrogen fixation takes place in the roots of some plants (via nitrogen-fixing bacteria in root nodules)."
    },
    {
      id: "hw-5",
      num: "Question 5",
      prompt: "Describe how phosphorus moves through the biotic and abiotic parts of an ecosystem.",
      keywords: ["soil", "producers", "consumers", "decomposers", "rocks", "erodes", "weathering", "sediments"],
      modelAnswer: "Biotic cycle: Phosphorus is cycled from soil phosphates to producers (plants) and then to consumers. When organisms die or produce waste, decomposers return phosphorus to the soil. Abiotic cycle: Phosphorus erodes/weathers from rocks into soil and groundwater, washes into waterways, forms sediments at ocean bottoms, and eventually forms new rock (brought back to land by uplift)."
    },
    {
      id: "hw-6",
      num: "Question 6 (Explain Your Thinking)",
      prompt: "Describe the flow of energy and matter through a food web that begins with algae at the lowest level.",
      keywords: ["algae", "photosynthesis", "carbon dioxide", "carbohydrates", "oxygen", "cellular respiration"],
      modelAnswer: "During photosynthesis, algae and plants capture solar energy and convert carbon dioxide and water into energy-storing carbohydrates and release oxygen into the atmosphere. Consumers eat algae/plants and pass matter and energy up the food web; during cellular respiration, organisms consume oxygen, break down carbohydrates for life functions (some matter is stored, much is discarded), and release CO₂ back to the atmosphere."
    }
  ],

  sorterItems: [
    { id: "s1", text: "Photosynthesis converting CO₂ into glucose", category: "short", topic: "carbon", explain: "Cycles carbon rapidly through living organisms." },
    { id: "s2", text: "Organic matter buried underground forming coal, oil & gas", category: "long", topic: "carbon", explain: "Takes millions of years underground." },
    { id: "s3", text: "Marine shells forming CaCO₃ limestone deposits (White Cliffs of Dover)", category: "long", topic: "carbon", explain: "Remains locked in limestone rock until weathering/erosion." },
    { id: "s4", text: "Cellular respiration releasing CO₂ into the air", category: "short", topic: "carbon", explain: "Occurs continuously in living organisms." },
    { id: "s5", text: "Decomposers returning phosphate from dead plants to soil", category: "short", topic: "phosphorus", explain: "Part of the biotic short-term phosphorus cycle." },
    { id: "s6", text: "Phosphate precipitation & sedimentation burying detritus on the ocean floor", category: "long", topic: "phosphorus", explain: "Locks phosphorus into sedimentary rock (abiotic long-term cycle)." },
    { id: "s7", text: "Geological uplift lifting ocean-floor rock to land", category: "long", topic: "phosphorus", explain: "Slow geological process in the abiotic phosphorus cycle." },
    { id: "s8", text: "Producers absorbing PO₄³⁻ from soil for growth", category: "short", topic: "phosphorus", explain: "Rapid uptake in the biotic cycle." },
    { id: "s9", text: "Animal waste adding carbon & nitrogen to soil", category: "short", topic: "nitrogen", explain: "Broken down rapidly by decomposers." },
    { id: "s10", text: "Weathering and erosion releasing carbon or phosphorus from rocks", category: "long", topic: "phosphorus", explain: "Slowly unlocks elements stored in rock deposits." }
  ],

  // Questions marked slideExact: true come verbatim from Pages 19-23 of the PDF!
  quizQuestions: [
    // ---- EXACT SLIDE QUIZ QUESTIONS (Pages 19-23) ----
    {
      id: "q-slide-1",
      slideExact: true,
      slideNum: 1,
      topic: "phosphorus",
      q: "Which process locks phosphorus in a long-term cycle?",
      options: [
        "organic materials buried at the bottom of oceans",
        "phosphates released into the soil",
        "animals and plants eliminating wastes",
        "rain eroding mountains"
      ],
      answer: 0,
      explain: "From Slide Quiz Q1: When organic materials/detritus sink and get buried at the bottom of oceans (sedimentation), they form sedimentary rocks that lock phosphorus in the long-term abiotic cycle. (Eroding mountains and releasing phosphates into soil make it available again; wastes are short-term.)"
    },
    {
      id: "q-slide-2",
      slideExact: true,
      slideNum: 2,
      topic: "nitrogen",
      q: "What is the name of the process in which bacteria and lightning convert nitrogen into compounds that are useful to plants?",
      options: [
        "ammonification",
        "denitrification",
        "nitrate cycling",
        "nitrogen fixation"
      ],
      answer: 3,
      explain: "From Slide Quiz Q2: Nitrogen fixation is the capture and conversion of atmospheric N₂ into usable forms (such as NH₄⁺ / nitrogen-oxygen compounds) by specialized bacteria or lightning/electrical storms."
    },
    {
      id: "q-slide-3",
      slideExact: true,
      slideNum: 3,
      topic: "nitrogen",
      q: "Where is the largest concentration of nitrogen found?",
      options: [
        "animals",
        "atmosphere",
        "bacteria",
        "plants"
      ],
      answer: 1,
      explain: "From Slide Quiz Q3: Most of Earth's nitrogen is found in the atmosphere (~78.08% nitrogen gas, N₂)."
    },
    {
      id: "q-slide-4",
      slideExact: true,
      slideNum: 4,
      topic: "carbon",
      q: "Which process locks carbon and oxygen in long-term cycles?",
      options: [
        "when they combine to form calcium carbonate",
        "during photosynthesis",
        "when animals and plants eliminate wastes",
        "during cellular respiration"
      ],
      answer: 0,
      explain: "From Slide Quiz Q4: Carbon and oxygen enter a long-term cycle when they combine with calcium to form calcium carbonate (CaCO₃), forming shells and limestone deposits until weathering/erosion releases them."
    },
    {
      id: "q-slide-5",
      slideExact: true,
      slideNum: 5,
      topic: "water",
      q: "Which of the following is NOT one of the three main atmospheric water-cycle processes highlighted in the textbook 'Get It?' check (p. 40)? [Slide Quiz #5]",
      options: [
        "precipitation",
        "evaporation",
        "condensation",
        "runoff"
      ],
      answer: 3,
      explain: "From Slide Quiz Q5 (p. 23 of your packet): The teacher slide marked 'runoff' as CORRECT because p. 40 'Get It?' lists the three core processes as Evaporation, Condensation, and Precipitation. Note: In the full textbook paragraph, runoff IS still a surface movement step of the water cycle!"
    },

    // ---- COMPREHENSIVE QUESTIONS (BALANCED OPTIONS, EQUAL LENGTH & DETAIL) ----
    {
      id: "q-f1",
      topic: "foundations",
      q: "What does the Law of Conservation of Mass state about matter in ecosystems?",
      options: [
        "Matter is created by producers from solar energy",
        "Matter is neither created nor destroyed; it cycles",
        "Matter disappears when consumers breathe out CO₂",
        "Matter is destroyed by decomposers in soil"
      ],
      answer: 1,
      explain: "Page 39: The law of conservation of mass states that matter is not created or destroyed. All new life on Earth is built from existing atoms cycled through natural processes."
    },
    {
      id: "q-f2",
      topic: "foundations",
      q: "In 'biogeochemical cycle', what do the three roots 'bio', 'geo', and 'chemical' refer to?",
      options: [
        "Living organisms, Earth processes, and chemical reactions",
        "Biomass pyramids, ocean tides, and solar radiation",
        "Plant leaves, animal waste, and atmospheric pressure",
        "Bacteria colonies, groundwater wells, and mineral salts"
      ],
      answer: 0,
      explain: "Page 39 & H.W. notes: Bio = living organisms, Geo = Earth/geological processes, Chemical = chemical reactions/processes."
    },
    {
      id: "q-f3",
      topic: "foundations",
      q: "Which statement best defines a 'nutrient'?",
      options: [
        "A sugar molecule produced only during digestion",
        "A chemical substance obtained from the environment",
        "A type of heat energy lost from a food chain",
        "A waste gas released by soil bacteria into air"
      ],
      answer: 1,
      explain: "Page 39 & Slide 3: A nutrient is a chemical substance that an organism must obtain from its environment to sustain life (examples: C, N, P)."
    },
    {
      id: "q-f4",
      topic: "foundations",
      q: "Why are fewer organisms found at higher levels of a food web (Chemistry Connection, p. 39)?",
      options: [
        "Only a fraction of consumed matter and energy transfers upward",
        "Top predators do not perform cellular respiration at all",
        "Producers block nutrients from reaching primary consumers",
        "Decomposers consume all biomass before it reaches animals"
      ],
      answer: 0,
      explain: "Page 39: At each upward link in a food web, only a fraction of matter and energy consumed is transferred to produce growth and cellular respiration; much is discarded."
    },
    {
      id: "q-f5",
      topic: "foundations",
      q: "As matter and energy move through an ecosystem (p. 39), what happens to the matter an organism consumes?",
      options: [
        "All of it is permanently locked inside animal bones",
        "Some reacts for energy, some is stored, some is discarded",
        "Half evaporates into clouds and half becomes rock",
        "Most of it is destroyed during cellular respiration"
      ],
      answer: 1,
      explain: "Page 39: Some matter reacts to release energy for life functions, some is stored, and much is discarded—while total matter is conserved."
    },
    {
      id: "q-f6",
      topic: "foundations",
      q: "Which list names four important biogeochemical processes that cycle matter (Pg. 44 H.W. Q1)?",
      options: [
        "Erosion, melting, freezing, and condensation",
        "Decomposition, nitrogen fixation, photosynthesis, respiration",
        "Mining, combustion, uplift, and precipitation",
        "Runoff, percolation, transpiration, and sedimentation"
      ],
      answer: 1,
      explain: "Pg. 44 H.W. Q1: Decomposition, nitrogen fixation, photosynthesis, and cellular respiration."
    },

    // WATER CYCLE
    {
      id: "q-w1",
      topic: "water",
      q: "What percentage of atmospheric water vapor comes from oceans/lakes/rivers (evaporation) versus plants (transpiration)?",
      options: [
        "50% evaporation and 50% transpiration",
        "78% evaporation and 22% transpiration",
        "90% evaporation and 10% transpiration",
        "10% evaporation and 90% transpiration"
      ],
      answer: 2,
      explain: "Page 40 & Study Notes: Approximately 90% of water vapor evaporates from oceans, lakes, and rivers, and about 10% evaporates from the surfaces of plants through transpiration."
    },
    {
      id: "q-w2",
      topic: "water",
      q: "How do clouds form during condensation in the water cycle?",
      options: [
        "Water vapor freezes directly onto ocean surfaces",
        "Water vapor cools and condenses around dust particles",
        "Groundwater boils and rises through dry soil layers",
        "Solar energy splits liquid water into hydrogen gas"
      ],
      answer: 1,
      explain: "Page 40: Clouds form when water vapor rises, cools, and condenses into tiny water droplets around dust particles in the atmosphere."
    },
    {
      id: "q-w3",
      topic: "water",
      q: "What happens during 'percolation' in the water cycle?",
      options: [
        "Water evaporates from plant leaves into the air",
        "Water flows rapidly over land into nearby rivers",
        "Surface water moves downward through soil into groundwater",
        "Water droplets freeze into hail inside storm clouds"
      ],
      answer: 2,
      explain: "Page 40 & Figure 18: Some surface water percolates (moves/leaks through the soil) and enters groundwater (aquifers)."
    },
    {
      id: "q-w4",
      topic: "water",
      q: "What provides the energy that drives evaporation and transpiration?",
      options: [
        "Earth's magnetic poles",
        "Solar energy from the Sun",
        "Soil nitrifying bacteria",
        "Deep ocean currents"
      ],
      answer: 1,
      explain: "Page 40: Energy from the Sun causes water to constantly evaporate from Earth's surface."
    },
    {
      id: "q-w5",
      topic: "water",
      q: "Which career designs systems ensuring people have a continuous supply of clean, uncontaminated water?",
      options: [
        "Atmospheric Chemist",
        "Water Resource Engineer",
        "Marine Sedimentologist",
        "Agricultural Biologist"
      ],
      answer: 1,
      explain: "Page 40 STEM Career Connection: Water Resource Engineers are civil engineers who create systems ensuring clean, uncontaminated water."
    },

    // CARBON & OXYGEN
    {
      id: "q-c1",
      topic: "carbon",
      q: "Which chemical equation represents photosynthesis?",
      options: [
        "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (ATP)",
        "6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂",
        "6O₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6CO₂",
        "6CO₂ + 6O₂ → C₆H₁₂O₆ + 6H₂O + Energy (ATP)"
      ],
      answer: 1,
      explain: "Slide 10 & H.W. Q2: Photosynthesis converts carbon dioxide and water using light energy into glucose (C₆H₁₂O₆) and oxygen gas (6O₂)."
    },
    {
      id: "q-c2",
      topic: "carbon",
      q: "What happens during cellular respiration?",
      options: [
        "Organisms absorb CO₂ and water to build glucose",
        "Organisms use O₂ to break down sugar and release CO₂",
        "Bacteria convert atmospheric N₂ into soil ammonium",
        "Marine animals combine calcium with ocean bicarbonate"
      ],
      answer: 1,
      explain: "Page 41 & Slide 10: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (ATP)."
    },
    {
      id: "q-c3",
      topic: "carbon",
      q: "How does carbon dioxide in ocean water form limestone cliffs like the White Cliffs of Dover?",
      options: [
        "CO₂ forms bicarbonate and CaCO₃ for shells that become rock",
        "CO₂ freezes into solid deposits along cold ocean shores",
        "Algae convert CO₂ into coal deposits beneath coral reefs",
        "Fish absorb CO₂ and release solid chalk onto sea floors"
      ],
      answer: 0,
      explain: "Pages 41 & Slide 10: CO₂ dissolves in water to make bicarbonate (HCO₃⁻), combines with calcium to form CaCO₃; sea creature shells fall to the ocean floor forming limestone/chalk deposits."
    },
    {
      id: "q-c4",
      topic: "carbon",
      q: "How are carbon and oxygen released back into the environment from limestone rock deposits?",
      options: [
        "Cellular respiration",
        "Nitrogen fixation",
        "Weathering and erosion",
        "Plant transpiration"
      ],
      answer: 2,
      explain: "Page 41 & Slide 10: Carbon and oxygen remain in limestone deposits until weathering and erosion release them from the rocks."
    },
    {
      id: "q-c5",
      topic: "carbon",
      q: "How does carbon buried underground as coal, oil, and natural gas return to the atmosphere?",
      options: [
        "Combustion of fossil fuels",
        "Percolation into aquifers",
        "Bacterial denitrification",
        "Absorption by root nodules"
      ],
      answer: 0,
      explain: "Page 41 & Slide 8: Buried organic matter becomes fossil fuels; CO₂ returns to the atmosphere when those fossil fuels combust (burn)."
    },

    // NITROGEN
    {
      id: "q-n1",
      topic: "nitrogen",
      q: "During nitrification, soil organisms convert ammonium (NH₄⁺) into which compounds?",
      options: [
        "Methane (CH₄) and carbon dioxide (CO₂)",
        "Nitrite (NO₂⁻) and nitrate (NO₃⁻)",
        "Phosphate (PO₄³⁻) and bicarbonate (HCO₃⁻)",
        "Nitrogen gas (N₂) and ammonia (NH₃)"
      ],
      answer: 1,
      explain: "Pages 42 & Slide 14: Nitrification turns ammonium (NH₄⁺) into nitrite (NO₂⁻) and nitrate (NO₃⁻), which plants absorb to make proteins."
    },
    {
      id: "q-n2",
      topic: "nitrogen",
      q: "Why do plants absorb nitrates (NO₃⁻) from the soil?",
      options: [
        "To manufacture proteins",
        "To carry out transpiration",
        "To form calcium carbonate",
        "To release oxygen gas"
      ],
      answer: 0,
      explain: "Page 42 & Slide 14: Plants absorb these nitrogen compounds and use them to make proteins."
    },
    {
      id: "q-n3",
      topic: "nitrogen",
      q: "What happens during denitrification in the nitrogen cycle?",
      options: [
        "Bacteria convert atmospheric N₂ into soil ammonium",
        "Decomposers break down dead matter into ammonia",
        "Soil bacteria convert NO₂⁻ and NO₃⁻ back into N₂ gas",
        "Lightning combines oxygen and nitrogen into nitrates"
      ],
      answer: 2,
      explain: "Slides 11 & 14: Denitrification is the process in which some soil bacteria convert NO₂⁻ and NO₃⁻ back into nitrogen gas (N₂), completing the cycle."
    },
    {
      id: "q-n4",
      topic: "nitrogen",
      q: "Which pair correctly lists nonliving and living parts of the nitrogen cycle (H.W. Q3)?",
      options: [
        "Nonliving: plants & animals; Living: nitrates & N₂ gas",
        "Nonliving: nitrates, sediment, N₂; Living: plants, animals, bacteria",
        "Nonliving: decomposers & fungi; Living: lightning & factories",
        "Nonliving: proteins & roots; Living: ammonium & acid rain"
      ],
      answer: 1,
      explain: "Pg. 44 H.W. Q3: Nonliving parts include soil nitrates, sediment, and atmospheric nitrogen; living parts include plants, animals, and bacteria."
    },
    {
      id: "q-n5",
      topic: "nitrogen",
      q: "How do plants differ in their roles in the carbon cycle versus the nitrogen cycle (H.W. Q4)?",
      options: [
        "Carbon fixation occurs in leaves; nitrogen fixation occurs at roots",
        "Nitrogen fixation occurs in leaves; carbon fixation occurs at roots",
        "Plants fix carbon only at night; they fix nitrogen only in winter",
        "Plants release CO₂ in leaves; they release N₂ gas in their stems"
      ],
      answer: 0,
      explain: "Pg. 44 H.W. Q4: Plants help fix both carbon and nitrogen, but carbon fixation takes place in the leaves, whereas nitrogen fixation takes place in the roots of some plants."
    },
    {
      id: "q-n6",
      topic: "nitrogen",
      q: "Which two problems result from human fertilizer runoff and factory nitrogen emissions?",
      options: [
        "Limestone cliffs and deep aquifers",
        "Algal blooms and acid rain",
        "Increased transpiration and uplift",
        "Fossil fuel burial and erosion"
      ],
      answer: 1,
      explain: "Page 42 & Slide 14: High nitrogen in fertilizer runoff causes algal blooms; nitrogen-oxygen compounds from factories combine with water in the atmosphere to contribute to acid rain."
    },
    {
      id: "q-n7",
      topic: "nitrogen",
      q: "Besides bacteria, what natural event creates usable nitrogen-oxygen compounds from N₂ gas?",
      options: [
        "Ocean wave erosion",
        "Lightning in storms",
        "Limestone weathering",
        "Cloud condensation"
      ],
      answer: 1,
      explain: "Pages 42 & Slide 11: Nitrogen is fixed by specialized bacteria OR by energy from lightning / electrical storms."
    },

    // PHOSPHORUS
    {
      id: "q-p1",
      topic: "phosphorus",
      q: "How does the phosphorus cycle differ from the water, carbon, and nitrogen cycles?",
      options: [
        "Phosphorus makes up nearly 78% of Earth's atmosphere",
        "Phosphorus has no major gas phase in the atmosphere",
        "Phosphorus enters clouds mainly through transpiration",
        "Phosphorus is cycled only by marine animals in shells"
      ],
      answer: 1,
      explain: "Slides 15–17: Phosphorus cycles short-term through soil phosphates, producers, consumers, and decomposers, and long-term through sediments, rocks, uplift, and weathering/erosion—not through the atmosphere as a gas."
    },
    {
      id: "q-p2",
      topic: "phosphorus",
      q: "What is the role of decomposers in the short-term (biotic) phosphorus cycle?",
      options: [
        "They convert soil phosphate into atmospheric gas",
        "They return phosphate from wastes and dead matter to soil",
        "They push ocean floor sediments up into mountain rocks",
        "They release phosphate by burning buried fossil fuels"
      ],
      answer: 1,
      explain: "Page 42 & Slide 17: When organisms die or produce waste, decomposers return phosphorus to the soil, where it can be used again."
    },
    {
      id: "q-p3",
      topic: "phosphorus",
      q: "How does phosphorus trapped in ocean sediments become available to land organisms again?",
      options: [
        "Geological uplift followed by weathering and erosion",
        "Cellular respiration followed by transpiration",
        "Evaporation from ocean surfaces into rain clouds",
        "Denitrification by bacteria in plant root nodules"
      ],
      answer: 0,
      explain: "Slide 17: Phosphorus in aquatic sediments is transferred to land via geological changes and uplift, and weathering and erosion slowly release it back into the soil."
    },
    {
      id: "q-p4",
      topic: "phosphorus",
      q: "Which human activities add excess phosphate to water and can trigger algal blooms?",
      options: [
        "Phosphate mining, sewage treatment, and fertilizer production",
        "Tree planting, rainwater harvesting, and soil conservation",
        "Solar energy generation, wind turbines, and hydroelectric dams",
        "Limestone quarrying, cloud seeding, and ocean desalination"
      ],
      answer: 0,
      explain: "Slide 17 (Point 8–10): Phosphate mining, sewage treatment, and fertilizer production increase phosphate cycling; excess phosphate causes algal blooms in both freshwater and marine ecosystems."
    }
  ],

  trueFalseQuestions: [
    {
      id: "tf-1",
      topic: "foundations",
      q: "True or False: The Law of Conservation of Mass states that new matter is constantly created from sunlight by plants.",
      answer: false,
      explain: "False! Matter is neither created nor destroyed; all new life is built from existing atoms cycling through the biosphere."
    },
    {
      id: "tf-2",
      topic: "foundations",
      q: "True or False: A biogeochemical cycle involves living organisms, geological processes, and chemical processes.",
      answer: true,
      explain: "True! Bio = living organisms, Geo = geological/Earth processes, Chemical = chemical processes."
    },
    {
      id: "tf-3",
      topic: "foundations",
      q: "True or False: Only a fraction of the matter and energy consumed at one food-web level transfers to the next higher level.",
      answer: true,
      explain: "True! Some matter reacts for energy, some is stored, and much is discarded, which is why fewer organisms are found at higher levels."
    },
    {
      id: "tf-4",
      topic: "water",
      q: "True or False: About 90% of water vapor in the atmosphere comes from plants via transpiration.",
      answer: false,
      explain: "False! About 90% comes from evaporation (oceans, lakes, rivers), and only about 10% comes from plant transpiration."
    },
    {
      id: "tf-5",
      topic: "water",
      q: "True or False: Clouds form when water vapor rises, cools, and condenses around dust particles in the atmosphere.",
      answer: true,
      explain: "True! Tiny water droplets condense around dust particles to form clouds."
    },
    {
      id: "tf-6",
      topic: "water",
      q: "True or False: Percolation happens when surface water flows over streets and land straight into oceans.",
      answer: false,
      explain: "False! Flowing over Earth's surface is RUNOFF. Percolation is water moving/leaking downward through soil to enter groundwater."
    },
    {
      id: "tf-7",
      topic: "carbon",
      q: "True or False: Photosynthesis releases oxygen (O₂) and produces carbohydrates (C₆H₁₂O₆) from CO₂ and water.",
      answer: true,
      explain: "True! 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂."
    },
    {
      id: "tf-8",
      topic: "carbon",
      q: "True or False: Cellular respiration consumes carbon dioxide and releases oxygen into the atmosphere.",
      answer: false,
      explain: "False! Cellular respiration consumes OXYGEN and sugar, releasing CARBON DIOXIDE, water, and ATP energy."
    },
    {
      id: "tf-9",
      topic: "carbon",
      q: "True or False: Carbon and oxygen enter a long-term cycle when they combine with calcium to form calcium carbonate (CaCO₃).",
      answer: true,
      explain: "True! Marine shells made of CaCO₃ settle on ocean floors and form limestone rock (such as the White Cliffs of Dover)."
    },
    {
      id: "tf-10",
      topic: "carbon",
      q: "True or False: Burning fossil fuels (combustion) locks carbon underground for millions of years.",
      answer: false,
      explain: "False! Fossil fuel FORMATION locks carbon underground; COMBUSTION releases that stored CO₂ back into the atmosphere."
    },
    {
      id: "tf-11",
      topic: "nitrogen",
      q: "True or False: Plants can directly absorb atmospheric nitrogen gas (N₂) through their leaves to make proteins.",
      answer: false,
      explain: "False! Even though air is 78.08% N₂, plants cannot use N₂ directly—it must first be fixed into ammonium (NH₄⁺) and nitrates (NO₃⁻)."
    },
    {
      id: "tf-12",
      topic: "nitrogen",
      q: "True or False: Lightning and specialized bacteria can both convert atmospheric nitrogen into forms useful to plants.",
      answer: true,
      explain: "True! Both nitrogen-fixing bacteria and electrical storms (lightning) convert N₂ into usable compounds."
    },
    {
      id: "tf-13",
      topic: "nitrogen",
      q: "True or False: Denitrification converts nitrite (NO₂⁻) and nitrate (NO₃⁻) back into nitrogen gas (N₂).",
      answer: true,
      explain: "True! Soil denitrifying bacteria convert fixed nitrogen back into N₂ gas, returning it to the atmosphere."
    },
    {
      id: "tf-14",
      topic: "nitrogen",
      q: "True or False: In plants, carbon fixation happens in the roots while nitrogen fixation happens in the leaves.",
      answer: false,
      explain: "False! It is the opposite (Pg. 44 H.W. Q4): carbon fixation takes place in the LEAVES, while nitrogen fixation occurs at the ROOTS of some plants."
    },
    {
      id: "tf-15",
      topic: "nitrogen",
      q: "True or False: Nitrogen-oxygen compounds released by factories can combine with atmospheric water to form acid rain.",
      answer: true,
      explain: "True! Fertilizer runoff causes algal blooms, while factory nitrogen-oxygen emissions contribute to acid rain."
    },
    {
      id: "tf-16",
      topic: "phosphorus",
      q: "True or False: Phosphorus cycles rapidly through the atmosphere as a gas just like carbon and nitrogen.",
      answer: false,
      explain: "False! Phosphorus has NO major atmospheric gas phase—it cycles through soil, water, organisms, and rocks."
    },
    {
      id: "tf-17",
      topic: "phosphorus",
      q: "True or False: Phosphorus is essential for the growth and development of living organisms.",
      answer: true,
      explain: "True! Slide 16–17: Phosphorus is essential for the growth and development of organisms."
    },
    {
      id: "tf-18",
      topic: "phosphorus",
      q: "True or False: Excess phosphate from fertilizers or sewage can trigger algal blooms in both freshwater and marine ecosystems.",
      answer: true,
      explain: "True! Slide 17 Point 9–10: Too much phosphate causes algal blooms in both freshwater and marine ecosystems, upsetting ecosystem balance."
    }
  ]
};
