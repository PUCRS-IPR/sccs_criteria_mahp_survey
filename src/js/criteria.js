/**
 * Definitions of Criteria, Sub-criteria, and Saaty Scale for the Fuzzy-AHP method
 * Site selection for CO2 storage in salt caverns
 * Based on the hierarchical structure of the project (Criteria A to E and their sub-criteria)
 */

const SURVEY_VERSION = "ultra-deepwater-salt-domes-v3";

const CONFIDENCE_LEVELS = [
  { value: "skip", label: "I do not want to answer" },
  { value: "very_low", label: "Very low confidence" },
  { value: "low", label: "Low confidence" },
  { value: "moderate", label: "Moderate confidence" },
  { value: "high", label: "High confidence" },
  { value: "very_high", label: "Very high confidence" }
];

const CRITERION_HELP_PLACEHOLDER = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const CRITERIA = [
  {
    id: "A",
    code: "A",
    name: "Geological Formation",
    fullName: "A. Geological Formation",
    badgeColor: "#6f42c1",
    description: "Formation depth, geometry (net thickness and lateral extension), insoluble salt content, highly soluble salts, and lithological heterogeneity ratio.",
    summary: "Host evaporite formation properties governing thermodynamic conditions, structural capacity, and mineralogical suitability for secure CO₂ cavern leaching.",
    parameters: [],
    references: "",
    helpText: "Evaluates the geological characteristics of the host evaporite formation, including its depth, geometry, mineralogical composition, and lithological heterogeneity, considering their influence on cavern construction, storage capacity, and containment performance.",
    subcriteria: [
      {
        id: "A1",
        code: "A1",
        parentCode: "A",
        name: "Formation Depth",
        fullName: "A1. Formation Depth",
        description: "Depth of the salt formation for containment and suitable thermodynamic conditions.",
        summary: "CO₂ must be maintained in a supercritical state, establishing a strict minimum formation depth threshold of 800 m below sea level.",
        parameters: [
          "Min. Depth: ≥ 800 m bsl",
          "Pressure: > 7.39 MPa",
          "Temperature: > 31.1 °C",
          "Storage Density: 600–900 kg/m³",
          "Pre-salt: > 2,000 m evaporite (~45 MPa)"
        ],
        references: "A. M. Da Costa et al., 2019; Duffy et al., 2023; Mwakipunda et al., 2024",
        helpText: "Evaluates the depth of the host salt formation and its influence on subsurface pressure and temperature conditions, volumetric efficiency, and cavern stability. Sufficient depth is needed for CO₂ to be injected and maintained as a dense supercritical fluid, while in ultra-deepwater settings—where thick evaporite sequences occur beneath substantial water columns—cavern design must also accommodate ambient lithostatic pressures through specialized geomechanical criteria to maintain long-term stability and tightness."
      },
      {
        id: "A2",
        code: "A2",
        parentCode: "A",
        name: "Geometry: Net Thickness and Lateral Extension",
        fullName: "A2. Geometry: Net Thickness and Lateral Extension",
        description: "Cumulative net salt height and lateral extent across a proven block area.",
        summary: "Adequate cumulative net salt thickness and lateral extension ensure containment, structural predictability, and room for cavern arrays.",
        parameters: [
          "Proven Block Area: > 2 to 5 km²",
          "High lateral continuity",
          "Min. horizontal height variation",
          "Safe lateral buffer distances"
        ],
        references: "Li & Li, 2026; Liu et al., 2020; Mwakipunda et al., 2024",
        helpText: "Evaluates the cumulative net salt thickness, lateral extent, and horizontal uniformity of the host evaporite formation to support geological containment, structural predictability, and spatial room for cavern array development. High lateral coherence helps avoid structural disruptions—such as flexure joints, faulting, or depositional pinch-outs—and provides adequate salt mass to maintain lateral buffer distances from salt margins, boundary shear zones, and adjacent caverns, supporting long-term tightness of supercritical CO₂ storage."
      },
      {
        id: "A3",
        code: "A3",
        parentCode: "A",
        name: "Insoluble salt Content",
        fullName: "A3. Insoluble salt Content",
        description: "Content of insoluble minerals (mostly anhydrite) affecting usable cavern volume and sediment accumulation.",
        summary: "Low proportion of insoluble constituents (mostly anhydrite) is required to maximize usable storage capacity and prevent floor sediment buildup.",
        parameters: [
          "Insoluble threshold: < 30% (ideally)",
          "Soluble mineral content: > 70%",
          "Dominant mineral: Anhydrite",
          "Sediment bulking expansion on cavern floor"
        ],
        references: "Liu et al., 2020",
        helpText: "Evaluates the proportion of insoluble mineral constituents, primarily anhydrite, within the host evaporite formation and its effect on usable storage capacity and floor sediment accumulation. During solution mining, insoluble components fail to dissolve and collapse to the cavern floor, undergoing mechanical bulking governed by an expansion coefficient. This expanded sediment bed reduces the residual effective cavern volume relative to the total mined volume, influencing the required halite purity or leaching profile to achieve target operational volumes."
      },
      {
        id: "A4",
        code: "A4",
        parentCode: "A",
        name: "Highly soluble salts",
        fullName: "A4. Highly soluble salts",
        description: "Avoidance of highly soluble bittern salts (carnallite, tachyhydrite) affecting leaching and creep rates.",
        summary: "Storage evaporites must avoid intercalations of fast-dissolving bittern salts that distort cavern geometry and exhibit severe viscoplastic creep.",
        parameters: [
          "Critical bittern salts: Carnallite, Tachyhydrite",
          "Dissolution rate: Faster than halite",
          "Creep strain rate: ~100× higher than halite",
          "Risk: Lateral flaring & asymmetric notches"
        ],
        references: "A. Da Costa et al., 2011; A. M. Da Costa et al., 2019; Neal et al., 1993; Pichat et al., 2024",
        helpText: "Evaluates the presence of intercalated salts that dissolve faster than halite—specifically potassium and magnesium bittern salts such as carnallite and tachyhydrite—and their influence on leaching symmetry, geomechanical stability, and fluid tightness. During solution mining, freshwater preferentially dissolves these bittern salts, which can induce lateral flaring, wall notching, and asymmetrical cavern geometries. In addition, these salts exhibit higher viscoplastic creep strain rates than halite under equivalent in-situ stress and temperature regimes."
      },
      {
        id: "A5",
        code: "A5",
        parentCode: "A",
        name: "Lithological Heterogeneity Ratio",
        fullName: "A5. Lithological Heterogeneity Ratio",
        description: "Presence and proportion of non-salt interlayers and their dual control on creep and storage volume.",
        summary: "Non-salt interlayers exert a dual effect: reinforcing against creep, but reducing usable cavern volume and causing irregular leaching profiles.",
        parameters: [
          "Lithologies: Mudstone, carbonates, basalts",
          "Geomechanical benefit: Restrains viscoplastic creep",
          "Operational penalty: Storage volume reduction",
          "Geometry risk: Irregular leaching profiles"
        ],
        references: "Minougou et al., 2023; Zhang et al., 2021",
        helpText: "Evaluates the proportion of non-salt interlayers—such as mudstone, carbonates, and basalts—within the salt formation and their dual influence on cavern performance. While non-salt interlayers may enhance geomechanical resistance to viscoplastic creep—reducing overall volume shrinkage and wall displacement—they also reduce initial usable storage volume and can produce irregularly shaped caverns that affect geomechanical behavior during operation."
      }
    ]
  },
  {
    id: "B",
    code: "B",
    name: "Formation Geomechanics",
    fullName: "B. Formation Geomechanics",
    badgeColor: "#b02a37",
    description: "In-situ stress regime, distance from faults and salt structure boundaries, geothermal gradient, and secondary seal.",
    summary: "Geomechanical stress conditions, boundary clearances, thermal influences, and secondary sealing integrity ensuring cavern stability and gas tightness.",
    parameters: [],
    references: "",
    helpText: "Evaluates the geomechanical factors governing the mechanical stability and sealing integrity of salt caverns throughout their operational lifetime, addressing the in-situ stress regime, distance from geological discontinuities and salt boundaries, thermal conditions, and the presence of an additional geological sealing barrier.",
    subcriteria: [
      {
        id: "B1",
        code: "B1",
        parentCode: "B",
        name: "In-situ stress regime",
        fullName: "B1. In-situ stress regime",
        description: "Three-dimensional stress state and safe operating pressure window during construction and storage.",
        summary: "Formações estáveis com distribuição homogênea de tensões permitem estabelecer uma janela operacional de pressão segura, equilibrando perda de volume por fluência e risco de fraturamento.",
        parameters: [
          "Redistribuição: Halita favorece estado isotrópico",
          "Risco anisotrópico: Concentração de tensões e instabilidade",
          "Janela operacional: Tensão in situ vs. pressão interna",
          "Sobpressão: Risco de fraturamento e vazamento"
        ],
        references: "Minougou et al., 2023; Mortazavi & Nasab, 2017; Jiang et al., 2026; T. Wang et al., 2019; P. V. M. Da Costa et al., 2020; Firme et al., 2019",
        helpText: "Evaluates the natural stress distribution in the host salt formation and its influence on cavern stability and operational pressure limits. Although the viscoplastic behavior of halite favors stress redistribution toward approximately isotropic conditions, regions subjected to anisotropic stresses or located near tectonic structures may experience stress concentrations and increased susceptibility to instability. Moreover, the differential between in-situ stresses and internal cavern pressure governs creep deformation and cavern volume reduction, whereas excessive internal pressures can promote fracture initiation and affect sealing integrity, defining the safe operational pressure window during construction and CO₂ storage."
      },
      {
        id: "B2",
        code: "B2",
        parentCode: "B",
        name: "Distance from faults and salt structure boundaries",
        fullName: "B2. Distance from faults and salt structure boundaries",
        description: "Safety distances from faults, fracture zones, cavern crown, and external salt boundaries.",
        summary: "Buffer distances from faults and salt boundaries safeguard structural containment and prevent stress-induced fluid migration along discontinuities.",
        parameters: [
          "Halite buffer: 3× to 5× cavern diameter",
          "Crown clearance: Cavern to top of salt structure",
          "Boundary buffer: Lateral dome limits & adjacent caverns",
          "Fault separation: > 2.5× (standards) to 5× (conservative) diameter"
        ],
        references: "Chen et al., 2022; A. M. Da Costa et al., 2019; Wang et al., 2025",
        helpText: "Evaluates the vertical and horizontal separation between the cavern and geological discontinuities or external salt boundaries to support structural containment and prevent stress-induced fluid migration. This separation considers the protective halite thickness between the cavern crown and the top of the salt structure, between the walls of adjacent caverns, between cavern walls and the lateral boundaries of the salt dome, and between the cavern and geological faults, fracture zones, sutures, or areas of intense folding."
      },
      {
        id: "B3",
        code: "B3",
        parentCode: "B",
        name: "Geothermal gradient and temperature effects",
        fullName: "B3. Geothermal gradient and temperature effects",
        description: "In situ geothermal temperature and thermal fluctuations influencing creep and structural integrity.",
        summary: "In situ geothermal temperature accelerates halite viscoplastic creep and volume convergence, compounded by operational cyclic thermal fluctuations.",
        parameters: [
          "Elevated temperature: Accelerates halite creep rate",
          "Convergence: Progressive reduction of usable volume",
          "Thermal conductivity: Nonlinear temperature dependence",
          "Cyclic operations: Thermal shocks during injection/withdrawal"
        ],
        references: "Habbani et al., 2026",
        helpText: "Evaluates the in-situ geothermal temperature of the surrounding salt formation at cavern depth as well as operationally induced thermal variations, considering their influence on thermomechanical behavior and long-term stability. Elevated temperatures accelerate rock salt creep, increasing cavern wall convergence and the progressive reduction of usable storage volume. Furthermore, the thermal conductivity of rock salt depends nonlinearly on temperature, influencing heat transfer, stress redistribution, and damage accumulation during rapid operational thermal fluctuations."
      },
      {
        id: "B4",
        code: "B4",
        parentCode: "B",
        name: "Secondary seal",
        fullName: "B4. Secondary seal",
        description: "Integrity, thickness, continuity, and sealing capacity of the overlying caprock.",
        summary: "A continuous, intact, low-permeability caprock overlying the salt structure serves as a critical redundant containment barrier against upward gas migration.",
        parameters: [
          "Redundant barrier: Overlying caprock above salt dome",
          "Low permeability & lateral continuity",
          "Historical precedent: Fractured caprocks linked to gas leakage"
        ],
        references: "Barron, 1994; Aminu et al., 2026; Qian et al., 2025; Bérest et al., 2019",
        helpText: "Evaluates the presence, continuity, permeability, and structural integrity of an overlying sealing formation (caprock) above the salt structure. Although the low permeability and self-sealing properties of halite allow salt caverns to retain stored gases without an additional caprock, an intact, continuous, low-permeability overlying formation can provide an additional barrier against upward gas migration. Conversely, fractured or permeable caprocks—especially in structurally complex salt domes—may facilitate gas migration if connected to leakage pathways."
      }
    ]
  },
  {
    id: "C",
    code: "C",
    name: "Lithological Heterogeneity Characteristics",
    fullName: "C. Lithological Heterogeneity Characteristics",
    badgeColor: "#997404",
    description: "Lateral continuity, thickness, fracturing and permeability, and rock strength of non-salt interlayers.",
    summary: "Structural and geomechanical traits of embedded non-salt layers (interlayers) controlling dissolution geometry, fracture risk, and interface integrity.",
    parameters: [],
    references: "",
    helpText: "Evaluates the characteristics of non-salt lithological interlayers within evaporite formations—specifically their lateral continuity, thickness, fracturing and permeability, and rock strength—considering their effects on cavern geometry, mechanical behavior, potential reinforcing effects, and containment integrity.",
    subcriteria: [
      {
        id: "C1",
        code: "C1",
        parentCode: "C",
        name: "Lateral continuity",
        fullName: "C1. Lateral continuity",
        description: "Continuity of interlayers promoting uniform dissolution or causing overhangs and stress concentration.",
        summary: "Continuous horizontal interlayers promote uniform viscoplastic deformation distribution, whereas discontinuous beds create insoluble overhangs and cyclic stress risers.",
        parameters: [
          "Continuous interlayers: Distribute creep, mitigate shrinkage",
          "Discontinuous interlayers: Form insoluble ledges and overhangs",
          "Cyclic risk: Tensile fracturing and block detachment into cavity"
        ],
        references: "Duffy et al., 2023; Li & Li, 2026; Liu et al., 2020; Habbani et al., 2026; Zhang et al., 2021",
        helpText: "Evaluates the lateral continuity of non-salt interlayers and its influence on dissolution uniformity and stress distribution around the cavern. Continuous horizontal interlayers act as reinforcing layers that promote a more uniform distribution of viscoplastic deformation in the surrounding halite and help mitigate cavern volume shrinkage. Conversely, discontinuous interlayers and lateral lithological variations can produce undissolved overhangs and asymmetric wall ledges during solution mining, where rapid depressurization and thermal contraction during cyclic operations may induce stress concentrations, localized tensile fracturing, progressive damage accumulation, and block detachment into the cavity."
      },
      {
        id: "C2",
        code: "C2",
        parentCode: "C",
        name: "Thickness",
        fullName: "C2. Thickness",
        description: "Vertical thickness of non-salt interlayers controlling dissolution kinetics and collapse behavior.",
        summary: "Interlayer thickness dictates dissolution kinetics and overhang stability: thin layers (< 2 m) break down safely, whereas thick layers (> 7 m) form hazardous cantilevers.",
        parameters: [
          "Preferred thickness: < 2 m (readily fractures to floor bed)",
          "Maximum threshold: ≤ 7 m",
          "Critical hazard (> 7 m): Resists collapse, forms overhangs",
          "Thermal shock failure: Exceeds low tensile strength of salt"
        ],
        references: "Duffy et al., 2023; Liu et al., 2020; Li & Li, 2026; Habbani et al., 2026; Zhang et al., 2021",
        helpText: "Evaluates the vertical thickness of individual non-salt interlayers and its influence on dissolution kinetics, overhang stability, and net usable storage volume. Thinner interlayers tend to fracture readily during solution mining and settle at the cavern base, forming a sediment bed that mechanically supports the lower walls. Conversely, thicker interlayers resist collapse and can form cantilevered overhangs and roof projections; during rapid gas depressurization, thermal shock can exceed the low tensile strength of rock salt, promoting crack propagation and block detachment into the cavity."
      },
      {
        id: "C3",
        code: "C3",
        parentCode: "C",
        name: "Fracturing and permeability",
        fullName: "C3. Fracturing and permeability",
        description: "Permeability contrasts, fracture propensity, and interface microcracking under operational cycles.",
        summary: "Differences in mechanical properties and permeability between interlayers and halite can generate interface microcracking and preferential leakage pathways under cyclic stresses.",
        parameters: [
          "Halite self-sealing vs. interlayer persistent fracturing",
          "Creep & stiffness contrast: Interface shear stresses",
          "Cyclic fatigue: Pressure and thermal fluctuations aggravate pathways"
        ],
        references: "Chen et al., 2022; Minougou et al., 2023; Wang et al., 2025; Warren, 2017; Yan et al., 2022; Habbani et al., 2026; Da Costa et al., 2020",
        helpText: "Evaluates the permeability, fracturing behavior, and structural integrity of non-salt interlayers and their interfaces with surrounding halite, considering their influence on cavern stability and sealing performance. Although intact interlayers may have sufficiently low permeability to restrict gas flow, their generally lower capacity for fracture closure and self-sealing compared with halite can allow fractures and associated permeability to persist, potentially creating preferential pathways for gas migration depending on the integrity of the interlayers and their salt interfaces."
      },
      {
        id: "C4",
        code: "C4",
        parentCode: "C",
        name: "Rock strength",
        fullName: "C4. Rock strength",
        description: "Mechanical strength, stiffness, and deformation compatibility of interlayers with surrounding halite.",
        summary: "Mechanical strength, stiffness contrast, and creep compatibility govern whether interlayers restrain cavern shrinkage or generate localized interface damage.",
        parameters: [
          "Key traits: Tensile/shear strength, cohesion, Young's modulus, creep",
          "Reinforcement effect: Up to 30% interlayers can restrain halite convergence",
          "Interface hazard: Shear stresses and localized failure from ductility contrast"
        ],
        references: "Zhang et al., 2021; Honório & Hajibeygi, 2024; Yang et al., 2013; Yan et al., 2022; Minougou et al., 2023",
        helpText: "Evaluates the mechanical strength, stiffness, and deformation compatibility of non-salt interlayers and their interfaces with halite—including tensile and shear strength, cohesion, elastic modulus, and creep-rate contrasts. Depending on lithology and mechanical properties, stiffer or more slowly creeping interlayers can restrain salt deformation, reducing cavern volume shrinkage and the extent of plastic zones. Conversely, contrasts in deformability and creep behavior between interlayers and ductile halite can generate shear stresses and localized stress concentrations along their interfaces, potentially causing mechanical damage, microcracking, and localized failure under site-specific stresses and cyclic operating pressures."
      }
    ]
  },
  {
    id: "D",
    code: "D",
    name: "External Risk Factors",
    fullName: "D. External Risk Factors",
    badgeColor: "#087990",
    description: "Associated tectonics, regional seismicity, proximity to wells, and proximity to hydrocarbon accumulations.",
    summary: "External regional tectonic, seismic, and operational proximity risks affecting long-term basin stability and storage integrity.",
    parameters: [],
    references: "",
    helpText: "Evaluates external natural and anthropogenic conditions that may affect the structural stability and containment integrity of salt caverns, encompassing regional tectonics, seismicity, and proximity to pre-existing wells as potential sources of instability and CO₂ leakage.",
    subcriteria: [
      {
        id: "D1",
        code: "D1",
        parentCode: "D",
        name: "Associated tectonics",
        fullName: "D1. Associated tectonics",
        description: "Regional tectonic setting, active faults, and basin structural stability.",
        summary: "Regional tectonic setting, active fault systems, and basin structural stability influencing geomechanical security.",
        parameters: [],
        references: "",
        helpText: "Evaluates the regional tectonic setting and the stability of the salt body under extensional, compressional, or shear forces. Because halite flows under stress over geologic time, tectonic activity imposes differential loading that deforms the salt and can create an anisotropic stress regime. Positioning caverns near shear zones, deformed margins, or active faults can expose the cavity to asymmetric deformations, plastic zone expansion, structural instability under cyclic loading, and fault-related leakage pathways, whereas positioning within the massive inner core of the dome or diapir—away from structural boundaries and faults—supports isotropic, plastic stress accommodation."
      },
      {
        id: "D2",
        code: "D2",
        parentCode: "D",
        name: "Regional seismicity",
        fullName: "D2. Regional seismicity",
        description: "History, magnitude, and frequency of natural or induced seismicity in the area.",
        summary: "History, magnitude, and frequency of natural or induced seismic events in the evaporite basin area.",
        parameters: [],
        references: "",
        helpText: "Evaluates regional seismic activity and the dynamic response of the rock mass, considering how Peak Ground Acceleration (PGA) acts differently depending on the depth of the salt body. Seismic wave energy undergoes kinematic attenuation along the overlying sedimentary package, and in deeper salt formations the thickness and stiffness of the halite—combined with the absence of free-surface amplification—help mitigate earthquake-induced stresses and displacements, provided the cavern is isolated from faults susceptible to dynamic reactivation. Nevertheless, strong earthquakes can still induce shear stress concentrations and plastic deformations, particularly at the bottom and internal walls of the cavern, at geometric transitions, and along lithologic interlayers."
      },
      {
        id: "D3",
        code: "D3",
        parentCode: "D",
        name: "Proximity to wells",
        fullName: "D3. Proximity to wells",
        description: "Distance and density of previous drilled wells with potential for decompression or CO₂ escape.",
        summary: "Clearance distance and density of existing drilled wells with potential for fluid migration or pressure leakage.",
        parameters: [],
        references: "",
        helpText: "Evaluates the distance from and density of pre-existing, legacy, or abandoned wells penetrating the salt formation and their potential to act as anthropogenic leakage pathways. Traditional Portland cement in aging wells can undergo thermo-chemical degradation when exposed to supercritical CO₂, evolving into permeable vertical conduits, while contemporary CO₂-resistant materials still face uncertainties under long-term coupled thermo-mechanical fatigue. Additionally, dense well networks can increase local stress concentrations, raising the susceptibility of adjacent casings to shear failure driven by viscoplastic salt creep."
      },
      {
        id: "D4",
        code: "D4",
        parentCode: "D",
        name: "Proximidade de áreas com acumulações de hidrocarbonetos",
        fullName: "D4. Proximidade de áreas com acumulações de hidrocarbonetos",
        description: "Proximidade de áreas com acumulações de hidrocarbonetos e potenciais interferências operacionais.",
        summary: "Proximidade de reservatórios e áreas com acumulações ativas de óleo e gás, avaliando potenciais interferências operacionais.",
        parameters: [],
        references: "",
        helpText: CRITERION_HELP_PLACEHOLDER
      }
    ]
  },
  {
    id: "E",
    code: "E",
    name: "Economic, Environmental, Social, and Governance (E-ESG) Criteria",
    fullName: "E. Economic, Environmental, Social, and Governance (E-ESG) Criteria",
    badgeColor: "#2c8050",
    description: "Economic viability, environmental sustainability, social acceptance, and governance compliance.",
    summary: "Integrated evaluation of economic feasibility, environmental stewardship, social stakeholder perception, and regulatory governance.",
    parameters: [],
    references: "",
    helpText: "Evaluates broader non-technical conditions affecting the implementation of salt cavern CO₂ storage projects across their full lifecycle, addressing financial feasibility, environmental impacts, social acceptability, and regulatory and institutional readiness.",
    subcriteria: [
      {
        id: "E1",
        code: "E1",
        parentCode: "E",
        name: "Economics",
        fullName: "E1. Economics",
        description: "Economic viability, capital expenditure, operational costs, and investment return.",
        summary: "Economic viability, capital expenditure (CAPEX), operational costs (OPEX), and investment return metrics.",
        parameters: [],
        references: "",
        helpText: "Evaluates the financial feasibility of salt cavern CO₂ storage by considering capital expenditure (CAPEX), operational costs (OPEX), transportation infrastructure, and economic interactions with offshore oil and gas production. Offshore cavern development involves specialized drilling, seawater injection systems, sonar monitoring, corrosion-resistant well completions, and subsea installation and maintenance, while proximity to existing production facilities such as FPSOs can reduce subsea pipeline lengths and infrastructure costs. In addition, diverting CO₂-rich gas streams to nearby salt caverns instead of repeatedly reinjecting them into producing reservoirs for enhanced oil recovery (EOR) can help alleviate gas-separation constraints, manage processing costs, and sustain hydrocarbon production."
      },
      {
        id: "E2",
        code: "E2",
        parentCode: "E",
        name: "Environmental",
        fullName: "E2. Environmental",
        description: "Environmental impact, marine ecosystem conservation, and carbon footprint reduction.",
        summary: "Environmental impact mitigation, marine ecosystem preservation, and project net carbon footprint reduction.",
        parameters: [],
        references: "",
        helpText: "Evaluates environmental impacts across all stages of the project, from seismic data acquisition, construction, and solution mining to operation, decommissioning, and post-closure monitoring. Offshore seismic surveys can generate underwater noise causing behavioral disturbances, acoustic masking, and physiological stress in marine mammals, fish, and invertebrates, while vessel operations and equipment deployment contribute to atmospheric emissions and localized seabed disturbance. During cavern leaching, seawater intake can affect marine organisms through entrainment and impingement, and brine disposal may alter local salinity, chemical composition, and seawater quality, particularly affecting benthic communities. The criterion also considers contamination risks linked to well integrity failures, CO₂ leakage, loss of cavern tightness, and operational accidents."
      },
      {
        id: "E3",
        code: "E3",
        parentCode: "E",
        name: "Social",
        fullName: "E3. Social",
        description: "Social acceptance, stakeholder engagement, community perception, and societal benefits.",
        summary: "Public and stakeholder social acceptance, transparent community engagement, and broader societal benefit.",
        parameters: [],
        references: "",
        helpText: "Evaluates the social feasibility and acceptability of salt cavern CO₂ storage projects, considering public perception, stakeholder engagement, socioeconomic impacts, and potential conflicts with existing economic activities. Public acceptance is influenced by perceived environmental and safety risks, trust in project developers and regulatory institutions, transparency in decision-making, and prior experiences with industrial activities. Although offshore sites are located farther from populated areas, project development can still affect coastal communities and maritime activities—such as fisheries and navigation—making it relevant to consider interactions with marine resource users, local socioeconomic benefits, safety concerns, and stakeholder participation."
      },
      {
        id: "E4",
        code: "E4",
        parentCode: "E",
        name: "Governance",
        fullName: "E4. Governance",
        description: "Regulatory compliance, legal frameworks, licensing processes, and safety standards.",
        summary: "Compliance with regulatory frameworks, offshore licensing processes, and international carbon storage safety standards.",
        parameters: [],
        references: "",
        helpText: "Evaluates the regulatory, legal, and institutional readiness required to permit, monitor, and govern offshore salt cavern CO₂ storage projects throughout their full lifecycle. This encompasses the feasibility of obtaining environmental licenses and regulatory authorizations for cavern construction, solution mining (leaching), and CO₂ injection and storage; the presence of pre-existing exploration rights, hydrocarbon concessions, or competing subsurface uses; the clarity of applicable regulatory rules, jurisdictional competence, and overall legal certainty; the feasibility of meeting ongoing obligations for subsurface monitoring, mechanical integrity inspection, regulatory reporting, and incident response; and the definition of long-term legal responsibilities and financial guarantees during active operation, cavern closure, and post-closure stewardship."
      }
    ]
  }
];

/**
 * Saaty's Fundamental Scale in textual format
 */
const SAATY_SCALE_OPTIONS = [
  "Equal importance",
  "Moderately superior",
  "Superior",
  "Very superior",
  "Extremely superior"
];

/**
 * Generates all unique pairwise combinations for a list of items (criteria or sub-criteria)
 */
function generatePairwiseCombinations(itemsList) {
  const pairs = [];
  let index = 1;
  for (let i = 0; i < itemsList.length; i++) {
    for (let j = i + 1; j < itemsList.length; j++) {
      pairs.push({
        index: index++,
        crit1: itemsList[i],
        crit2: itemsList[j],
        pairKey: `${itemsList[i].code}_vs_${itemsList[j].code}`
      });
    }
  }
  return pairs;
}

/**
 * Centralized definition of all 8 steps with descriptive names for criteria and sub-criteria
 */
const SURVEY_STEPS = [
  {
    stepIndex: 1,
    id: "step_intro_evaluator",
    type: "intro_evaluator",
    codeBadge: "1",
    badgeClass: "badge-criteria-global",
    category: "Step 1",
    navTitle: "Context and Expert Identification",
    shortTitle: "Expert Details",
    title: "Context & Expert Identification",
    subtitle: "Survey objective, methodology, and information for technical validation",
    icon: "bi-person-badge-fill"
  },
  {
    stepIndex: 2,
    id: "step_criteria_global",
    type: "comparisons",
    groupKey: "GLOBAL",
    criterionCode: "GLOBAL",
    codeBadge: "A–E",
    badgeClass: "badge-criteria-global",
    category: "Main Criteria",
    navTitle: "Main Criteria",
    shortTitle: "Main Criteria",
    badgeColor: "#0f4c81",
    title: "Main Criteria",
    subtitle: "Evaluate the pairwise relative importance among the 5 fundamental main criteria",
    items: CRITERIA,
    pairs: generatePairwiseCombinations(CRITERIA),
    icon: "bi-diagram-3-fill"
  },
  {
    stepIndex: 3,
    id: "step_subcriteria_A",
    type: "comparisons",
    groupKey: "A",
    criterionCode: "A",
    codeBadge: "A",
    badgeClass: "badge-criteria-a",
    category: "Sub-criteria",
    navTitle: "Geological Formation",
    shortTitle: "Sub-criteria: Geological Formation",
    badgeColor: "#6f42c1",
    title: "Sub-criteria of Criterion A: Geological Formation",
    subtitle: "Evaluate the relative importance among the 5 Geological Formation sub-criteria",
    criterionObj: CRITERIA[0],
    items: CRITERIA[0].subcriteria,
    pairs: generatePairwiseCombinations(CRITERIA[0].subcriteria),
    icon: "bi-layers-fill"
  },
  {
    stepIndex: 4,
    id: "step_subcriteria_B",
    type: "comparisons",
    groupKey: "B",
    criterionCode: "B",
    codeBadge: "B",
    badgeClass: "badge-criteria-b",
    category: "Sub-criteria",
    navTitle: "Formation Geomechanics",
    shortTitle: "Sub-criteria: Formation Geomechanics",
    badgeColor: "#b02a37",
    title: "Sub-criteria of Criterion B: Formation Geomechanics",
    subtitle: "Evaluate the relative importance among the 4 Geomechanics sub-criteria",
    criterionObj: CRITERIA[1],
    items: CRITERIA[1].subcriteria,
    pairs: generatePairwiseCombinations(CRITERIA[1].subcriteria),
    icon: "bi-activity"
  },
  {
    stepIndex: 5,
    id: "step_subcriteria_C",
    type: "comparisons",
    groupKey: "C",
    criterionCode: "C",
    codeBadge: "C",
    badgeClass: "badge-criteria-c",
    category: "Sub-criteria",
    navTitle: "Lithological Heterogeneity",
    shortTitle: "Sub-criteria: Lithological Heterogeneity",
    badgeColor: "#997404",
    title: "Sub-criteria of Criterion C: Lithological Heterogeneity Characteristics",
    subtitle: "Evaluate the relative importance among the 4 Lithological Heterogeneity sub-criteria",
    criterionObj: CRITERIA[2],
    items: CRITERIA[2].subcriteria,
    pairs: generatePairwiseCombinations(CRITERIA[2].subcriteria),
    icon: "bi-segmented-nav"
  },
  {
    stepIndex: 6,
    id: "step_subcriteria_D",
    type: "comparisons",
    groupKey: "D",
    criterionCode: "D",
    codeBadge: "D",
    badgeClass: "badge-criteria-d",
    category: "Sub-criteria",
    navTitle: "External Risk Factors",
    shortTitle: "Sub-criteria: External Risk Factors",
    badgeColor: "#087990",
    title: "Sub-criteria of Criterion D: External Risk Factors",
    subtitle: "Evaluate the relative importance among the 4 External Risk Factors sub-criteria",
    criterionObj: CRITERIA[3],
    items: CRITERIA[3].subcriteria,
    pairs: generatePairwiseCombinations(CRITERIA[3].subcriteria),
    icon: "bi-shield-exclamation"
  },
  {
    stepIndex: 7,
    id: "step_subcriteria_E",
    type: "comparisons",
    groupKey: "E",
    criterionCode: "E",
    codeBadge: "E",
    badgeClass: "badge-criteria-e",
    category: "Sub-criteria",
    navTitle: "E-ESG Criteria",
    shortTitle: "Sub-criteria: E-ESG Criteria",
    badgeColor: "#2c8050",
    title: "Sub-criteria of Criterion E: Economic, Environmental, Social, and Governance (E-ESG) Criteria",
    subtitle: "Evaluate the relative importance among the 4 E-ESG sub-criteria",
    criterionObj: CRITERIA[4],
    items: CRITERIA[4].subcriteria,
    pairs: generatePairwiseCombinations(CRITERIA[4].subcriteria),
    icon: "bi-globe"
  },
  {
    stepIndex: 8,
    id: "step_review_submit",
    type: "review_submit",
    codeBadge: "✓",
    badgeClass: "badge-criteria-finish",
    category: "Final Step",
    navTitle: "Review and Submission",
    shortTitle: "Review and Submission",
    title: "General Review and Submission",
    subtitle: "Summary of responses, optional technical remarks, and submission",
    icon: "bi-send-check-fill"
  }
];

/**
 * Returns all comparison pairs from all steps combined (44 pairs in total)
 */
function getAllSurveyPairs() {
  const allPairs = [];
  SURVEY_STEPS.forEach((step) => {
    if (step.type === "comparisons" && Array.isArray(step.pairs)) {
      step.pairs.forEach((pair) => {
        allPairs.push({
          ...pair,
          stepIndex: step.stepIndex,
          stepGroup: step.groupKey,
          stepTitle: step.title
        });
      });
    }
  });
  return allPairs;
}

// Browser and Node.js compatible export
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SURVEY_VERSION,
    CONFIDENCE_LEVELS,
    CRITERIA,
    SAATY_SCALE_OPTIONS,
    SURVEY_STEPS,
    generatePairwiseCombinations,
    getAllSurveyPairs
  };
}
