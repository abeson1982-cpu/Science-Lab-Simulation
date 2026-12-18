import { ExperimentId, ExperimentMeta, LabFacility } from '../types/science';

export const HERO_IMAGE = '/src/assets/images/hero_virtual_lab_1797015002005.jpg';

export const LAB_FACILITIES: LabFacility[] = [
  {
    id: 'Chemistry',
    name: 'Chemistry Lab',
    subtitle: 'Analytical & Reaction Bench',
    description:
      'Measure reagent volumes, titrate acids and bases, track live pH curves, and observe indicator color shifts in real time.',
    image: '/src/assets/images/lab_chemistry_1797015002237.jpg',
    experimentIds: ['chemistry'],
    accentColor: '#1677E8',
  },
  {
    id: 'Physics',
    name: 'Physics Lab',
    subtitle: 'Mechanics, Gravity & Circuits',
    description:
      'Construct live series and parallel circuits, analyze inclined-plane friction vectors, and drop masses across planetary gravity wells.',
    image: '/src/assets/images/lab_physics_1797015002838.jpg',
    experimentIds: ['circuit', 'forces-motion', 'gravity'],
    accentColor: '#36B8FF',
  },
  {
    id: 'Earth & Space',
    name: 'Earth & Space Lab',
    subtitle: 'Geodynamics & Aerospace Telemetry',
    description:
      'Simulate subterranean magma pressure inside a 3D volcano cross-section and launch multi-stage rockets through Earth’s atmosphere.',
    image: '/src/assets/images/lab_earth_space_1797015002412.jpg',
    experimentIds: ['volcano', 'rocket', 'gravity'],
    accentColor: '#102A56',
  },
  {
    id: 'Biology',
    name: 'Biology Lab',
    subtitle: 'Physiology & Molecular Genetics',
    description:
      'Explore live cardiopulmonary circulation at varying heart rates and manipulate a 3D DNA double helix alongside Punnett squares.',
    image: '/src/assets/images/lab_biology_1797015002628.jpg',
    experimentIds: ['human-body', 'dna-genetics'],
    accentColor: '#8067E8',
  },
];

export const EXPERIMENTS: ExperimentMeta[] = [
  {
    id: 'volcano',
    number: 1,
    title: 'Volcano Eruption Simulator',
    shortTitle: 'Volcano Simulator',
    category: 'Earth Science',
    discipline: 'Earth & Space',
    difficulty: 'Beginner',
    durationMinutes: 6,
    xpReward: 100,
    is3D: true,
    summary:
      'Manipulate subterranean magma volume, dissolved gas pressure, magma viscosity, and vent width in an interactive 3D geological cross-section.',
    objective:
      'Determine how gas pressure, magma viscosity, and vent geometry control eruption explosivity and lava flow speed.',
    equipment: [
      '3D Cross-Sectional Stratovolcano Chamber',
      'Subterranean Pressure Transducer',
      'Magma Rheology & Viscosity Controller',
      'Vent Aperture Calibrator',
      'Ash Plume & Pyroclastic Telemetry Sensor',
    ],
    safetyNotes: [
      'Simulation represents hazardous geothermal conditions safely.',
      'In real volcanology, monitoring ground deformation and SO₂ gas flux predicts pressure build-up before eruption.',
    ],
    steps: [
      {
        id: 'v-1',
        title: 'Fill the Magma Chamber',
        instruction: 'Increase Magma Volume above 60% and inspect the rising chamber level inside the 3D cutaway.',
        hint: 'Drag the Magma Volume slider to at least 60% so enough molten rock feeds the central conduit.',
      },
      {
        id: 'v-2',
        title: 'Pressurize Dissolved Gases',
        instruction: 'Raise Gas Pressure above 120 MPa and test a low-viscosity vs. high-viscosity eruption.',
        hint: 'Higher viscosity traps gas bubbles, producing explosive ash plumes; lower viscosity produces fast-flowing lava streams.',
      },
      {
        id: 'v-3',
        title: 'Compare Vent Widths',
        instruction: 'Trigger eruptions with a narrow vent (15 m) and a wide vent (45 m) to compare exit velocity and plume height.',
        hint: 'Narrower vents accelerate gas-magma mixtures upward, increasing plume altitude via conservation of mass.',
      },
    ],
    educational: {
      investigating:
        'Why some volcanoes produce gentle, glowing rivers of lava while others erupt violently with towering ash columns.',
      principle:
        'Dissolved volatile gases (H₂O, CO₂, SO₂) expand rapidly as magma rises and pressure drops. Magma viscosity—controlled by silica content and temperature—determines whether gas escapes gently or builds explosive overpressure.',
      variables:
        'Magma Chamber Volume (%), Gas Pressure (MPa), Magma Viscosity (Pa·s), and Volcanic Vent Diameter (m).',
      observe:
        'Watch the magma chamber swell, incandescent lava crest the crater, lava velocity along the flanks, and the height and density of the 3D ash-and-ember plume.',
      whyItHappens:
        'High-silica, high-viscosity magma resists flow and traps expanding gas bubbles until the rock fractures explosively. Low-viscosity basaltic magma lets gas escape easily, forming fast-moving effusive lava flows.',
      equations: [
        {
          formula: 'v ≈ √(2 · ΔP / ρ)',
          title: 'Simplified Conduit Exit Velocity (Bernoulli Approximation)',
          variables: [
            { symbol: 'v', meaning: 'Ejection velocity at the vent', unit: 'm/s' },
            { symbol: 'ΔP', meaning: 'Magmatic gas overpressure', unit: 'Pa' },
            { symbol: 'ρ', meaning: 'Bulk magma-gas mixture density', unit: 'kg/m³' },
          ],
        },
        {
          formula: 'Q = A · v',
          title: 'Volumetric Eruption Flux',
          variables: [
            { symbol: 'Q', meaning: 'Volume flow rate', unit: 'm³/s' },
            { symbol: 'A', meaning: 'Vent cross-sectional area (πr²)', unit: 'm²' },
            { symbol: 'v', meaning: 'Ejection velocity', unit: 'm/s' },
          ],
        },
      ],
      realWorld: [
        'Volcano observatories (like USGS HVO and INGV) monitor seismic tremor and gas pressure to forecast eruptions.',
        'Shield volcanoes in Hawaii have low-viscosity basaltic lava, whereas stratovolcanoes like Mount St. Helens have viscous, gas-rich magma.',
      ],
      modelLimitations:
        'This simplified 3D fluid model assumes uniform magma temperature and a single cylindrical conduit; real volcanoes have complex fracture networks, crystal fractions, and multi-phase compressible gas dynamics.',
    },
    glossary: [
      { term: 'Magma vs. Lava', definition: 'Magma is molten rock beneath Earth’s surface; once it erupts onto the surface, it is called lava.' },
      { term: 'Viscosity', definition: 'A fluid’s internal resistance to flowing. High silica content makes magma thick and sticky.' },
      { term: 'Pyroclastic Plume', definition: 'A buoyant column of volcanic ash, fragmented pumice, and hot gases propelled into the atmosphere.' },
    ],
  },
  {
    id: 'gravity',
    number: 2,
    title: 'Gravity Across the Solar System',
    shortTitle: 'Solar System Gravity',
    category: 'Physics / Space',
    discipline: 'Physics',
    difficulty: 'Beginner',
    durationMinutes: 5,
    xpReward: 100,
    is3D: true,
    summary:
      'Drop custom-mass objects inside an interactive 3D drop tower and compare weight, acceleration, and fall times across six worlds.',
    objective:
      'Distinguish invariant mass from gravitational weight and verify that free-fall acceleration is independent of mass in a vacuum.',
    equipment: [
      '3D Calibrated Vacuum Drop Tower',
      'Interchangeable Planetary Gravity Field Generator',
      'Precision Mass Balance & Digital Dynamometer',
      'Laser Optical Fall-Time Gate',
    ],
    safetyNotes: [
      'The 3D drop rig simulates an evacuated vacuum chamber so aerodynamic drag does not obscure gravitational acceleration.',
    ],
    steps: [
      {
        id: 'g-1',
        title: 'Compare Earth & Moon',
        instruction: 'Drop a 10 kg sphere on Earth (9.81 m/s²) and then switch to the Moon (1.62 m/s²) to compare fall time and weight.',
        hint: 'Select Moon from the planetary selector and press Drop Object. Notice mass stays 10 kg while weight drops by ~83%.',
      },
      {
        id: 'g-2',
        title: 'Test Mass Independence',
        instruction: 'Keep the planet fixed (e.g. Mars) and drop a 2 kg mass, then a 30 kg mass from the same height.',
        hint: 'Both masses hit the floor in the exact same time because gravitational acceleration g cancels out mass in F = m·g = m·a.',
      },
      {
        id: 'g-3',
        title: 'Run Dual-Planet Comparison',
        instruction: 'Enable Side-by-Side Comparison (e.g. Jupiter vs. Mercury) and observe the simultaneous 3D drop.',
        hint: 'Toggle Dual Comparison Mode in the control panel and press Drop Object.',
      },
    ],
    educational: {
      investigating:
        'How gravitational field strength changes across planets and why heavy and light objects fall at the same rate in vacuum.',
      principle:
        'Mass (kg) measures the amount of matter in an object and never changes with location. Weight (N) is the gravitational force pulling on that mass, which scales directly with the planet’s local gravitational field strength g.',
      variables:
        'Celestial Body (g in m/s²), Object Mass (kg), and Drop Height (m).',
      observe:
        'Watch the 3D test sphere accelerate downward along the calibrated tower, observe its impact velocity, and compare fall durations.',
      whyItHappens:
        'Although a heavier object experiences a larger gravitational force (W = m·g), it also has proportionally greater inertia (resistance to acceleration). Because a = F/m = (m·g)/m = g, all masses accelerate equally in a vacuum.',
      equations: [
        {
          formula: 'W = m × g',
          title: 'Gravitational Weight',
          variables: [
            { symbol: 'W', meaning: 'Weight (gravitational force)', unit: 'N (Newtons)' },
            { symbol: 'm', meaning: 'Object mass', unit: 'kg' },
            { symbol: 'g', meaning: 'Gravitational field strength', unit: 'm/s²' },
          ],
        },
        {
          formula: 'h = ½ · g · t²',
          title: 'Free-Fall Distance from Rest',
          variables: [
            { symbol: 'h', meaning: 'Drop height', unit: 'm' },
            { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' },
            { symbol: 't', meaning: 'Elapsed fall time', unit: 's' },
          ],
        },
      ],
      realWorld: [
        'Apollo astronauts could leap easily on the Moon despite heavy life-support backpacks because Lunar gravity is 1/6th of Earth’s.',
        'Spacecraft engineers must calculate local g when designing landing thrusters and parachutes for Mars vs. Titan.',
      ],
      modelLimitations:
        'Assumes uniform gravitational field near the surface and zero atmospheric air resistance (vacuum chamber conditions). On planets with thick atmospheres like Jupiter or Earth, air drag alters terminal velocity.',
    },
    glossary: [
      { term: 'Mass (kg)', definition: 'A measure of how much matter an object contains and its inertia; constant everywhere in the universe.' },
      { term: 'Weight (N)', definition: 'The downward force exerted on an object by gravity, measured in Newtons.' },
      { term: 'Gravitational Field Strength (g)', definition: 'Force per unit mass at a planet’s surface (9.81 N/kg on Earth).' },
    ],
  },
  {
    id: 'chemistry',
    number: 3,
    title: 'The Chemistry Reaction Lab',
    shortTitle: 'Acid-Base Reaction Lab',
    category: 'Chemistry',
    discipline: 'Chemistry',
    difficulty: 'Intermediate',
    durationMinutes: 8,
    xpReward: 100,
    is3D: false,
    summary:
      'Measure acidic and alkaline solutions with virtual glassware, add universal indicator, and monitor pH and neutralization reactions live.',
    objective:
      'Perform a controlled acid-base titration and reach neutral equivalence (pH 7.0) while observing indicator transitions and enthalpy change.',
    equipment: [
      '250 mL Borosilicate Reaction Beaker',
      '50 mL Graduated Measuring Cylinder',
      'Precision Micro-Pipette & Burette',
      'Digital pH Probe & Temperature Sensor',
      'Universal Indicator Dropper & Safety Goggles',
    ],
    safetyNotes: [
      'Always wear virtual safety goggles and lab coat before handling acids or alkalis.',
      'Neutralization reactions are exothermic—adding concentrated acid to base releases heat.',
    ],
    steps: [
      {
        id: 'c-1',
        title: 'Equip Safety Gear & Add Acid',
        instruction: 'Toggle Virtual Safety Goggles ON, then pour 30 mL of 0.1 M HCl (Acid) into the reaction beaker.',
        hint: 'Click the safety goggles button, select 0.1 M HCl, set volume to 30 mL, and click Pour into Beaker.',
      },
      {
        id: 'c-2',
        title: 'Add Universal Indicator',
        instruction: 'Use the Pipette to add Universal Indicator drops so the solution reveals its pH color.',
        hint: 'Click "Add Indicator" to see the solution turn crimson red at pH 1.0.',
      },
      {
        id: 'c-3',
        title: 'Neutralize to pH 7.0',
        instruction: 'Carefully titrate 0.1 M NaOH (Base) in small increments until the solution reaches pH 6.8–7.2 (green).',
        hint: 'With 30 mL of 0.1 M HCl, adding 30 mL of 0.1 M NaOH creates exact stoichiometric equivalence at pH 7.0.',
      },
    ],
    educational: {
      investigating:
        'How hydrogen ions (H⁺) and hydroxide ions (OH⁻) react to change pH and produce salt and water.',
      principle:
        'The pH scale (0–14) is logarithmic: each step of 1 pH unit represents a tenfold change in hydrogen ion concentration. Acids donate H⁺ ions (pH < 7), while bases provide OH⁻ ions (pH > 7).',
      variables:
        'Reagent Type (Strong/Weak Acid, Pure Water, Strong/Weak Base), Pour Volume (mL), and Indicator Presence.',
      observe:
        'Observe the meniscus rise, indicator color shifting from red → orange → yellow → emerald green → cobalt blue → violet, and the sharp S-curve jump near the equivalence point.',
      whyItHappens:
        'When HCl and NaOH mix, H⁺ ions combine with OH⁻ ions to form neutral H₂O molecules, leaving dissolved Na⁺ and Cl⁻ ions (table salt). Because breaking and forming bonds releases net energy, the beaker temperature rises slightly.',
      equations: [
        {
          formula: 'Acid + Base → Salt + Water',
          title: 'General Neutralization Word Equation (Simplified)',
          variables: [
            { symbol: 'HCl + NaOH', meaning: 'Hydrochloric acid + Sodium hydroxide', unit: 'mol/L' },
            { symbol: 'NaCl + H₂O', meaning: 'Sodium chloride salt + Water', unit: 'mol/L' },
          ],
        },
        {
          formula: 'pH = −log₁₀[H⁺]',
          title: 'Definition of pH',
          variables: [
            { symbol: 'pH', meaning: 'Acidity / alkalinity index (0–14)', unit: 'unitless' },
            { symbol: '[H⁺]', meaning: 'Molar concentration of hydrogen ions', unit: 'mol/L' },
          ],
        },
      ],
      realWorld: [
        'Antacid tablets neutralize excess stomach hydrochloric acid to relieve indigestion.',
        'Farmers test soil pH and add agricultural lime (a base) to neutralize overly acidic soil.',
      ],
      modelLimitations:
        'The word equation Acid + Base → Salt + Water is a simplified representation; actual salt products and final equivalence pH depend on reactant strength (weak acids/bases form buffer regions and shift equivalence away from pH 7.0).',
    },
    glossary: [
      { term: 'pH Scale', definition: 'A 0 to 14 logarithmic scale measuring acidity (<7), neutrality (7), and alkalinity (>7).' },
      { term: 'Titration', definition: 'Slowly adding a solution of known concentration to neutralize and measure an unknown solution.' },
      { term: 'Universal Indicator', definition: 'A blend of pH-sensitive dyes that displays distinct colors across the entire pH spectrum.' },
    ],
  },
  {
    id: 'circuit',
    number: 4,
    title: 'Electricity and Circuit Builder',
    shortTitle: 'Circuit Builder',
    category: 'Physics',
    discipline: 'Physics',
    difficulty: 'Intermediate',
    durationMinutes: 8,
    xpReward: 100,
    is3D: false,
    summary:
      'Construct working series and parallel circuits with batteries, switches, resistors, bulbs, ammeters, and voltmeters governed by Ohm’s Law.',
    objective:
      'Build functional circuits, verify Ohm’s Law (V = I × R), and compare current and bulb brightness in series versus parallel topologies.',
    equipment: [
      'DC Voltage Cells (1.5 V, 3 V, 9 V)',
      'Conducting Copper Leads & Junctions',
      'SPST Toggle Switch',
      'Incandescent Filament Bulbs (20 Ω each)',
      'Variable Precision Resistors & Multimeters',
    ],
    safetyNotes: [
      'Avoid zero-resistance short circuits directly across battery terminals—virtual circuit protection flags excessive current.',
    ],
    steps: [
      {
        id: 'e-1',
        title: 'Complete a Basic Loop',
        instruction: 'Place or load a basic series circuit with a Battery, Switch, and Bulb, then close the Switch so current flows.',
        hint: 'Use the "Series Bulb" preset or drag components onto slots and click the Switch to close the circuit.',
      },
      {
        id: 'e-2',
        title: 'Observe Ohm’s Law',
        instruction: 'Increase Battery Voltage or adjust the Resistor value and monitor the live Ammeter (A) and Voltmeter (V).',
        hint: 'Doubling resistance halves current (I = V / R) and dims the bulb filament.',
      },
      {
        id: 'e-3',
        title: 'Compare Parallel vs. Series',
        instruction: 'Switch to a Parallel 2-Bulb configuration and observe why both bulbs stay at full brightness compared to Series.',
        hint: 'In parallel, each branch receives the full source voltage, lowering total equivalent resistance.',
      },
    ],
    educational: {
      investigating:
        'How voltage, resistance, and circuit topology govern electric current and electrical power.',
      principle:
        'Voltage (V) pushes electric charge through conductors, while Resistance (R) opposes that flow. In a series loop, current is identical everywhere and resistances add; in parallel branches, voltage is identical across branches and current divides.',
      variables:
        'Source Voltage (V), Load Resistance (Ω), Switch State (Open/Closed), and Circuit Topology (Series / Parallel / Custom).',
      observe:
        'Watch charge carriers drift faster as current rises, inspect live branch currents, and see bulb filament luminosity scale with dissipated power P = I²·R.',
      whyItHappens:
        'Electrons move only when there is a closed conducting path and a potential difference. Lowering resistance or adding batteries in series increases current, transferring more electrical energy per second to the bulb filament.',
      equations: [
        {
          formula: 'V = I × R',
          title: 'Ohm’s Law',
          variables: [
            { symbol: 'V', meaning: 'Potential difference (Voltage)', unit: 'V (Volts)' },
            { symbol: 'I', meaning: 'Electric current', unit: 'A (Amperes)' },
            { symbol: 'R', meaning: 'Electrical resistance', unit: 'Ω (Ohms)' },
          ],
        },
        {
          formula: 'P = V × I = I² × R',
          title: 'Electrical Power',
          variables: [
            { symbol: 'P', meaning: 'Power dissipated (brightness/heat)', unit: 'W (Watts)' },
            { symbol: 'I', meaning: 'Current through component', unit: 'A' },
          ],
        },
      ],
      realWorld: [
        'Household lighting uses parallel wiring so turning off one lamp does not cut power to every other room.',
        'Resistors protect delicate LEDs and microchips from excess current.',
      ],
      modelLimitations:
        'Uses an ideal DC voltage source (zero internal battery resistance) and constant-resistance bulb filaments (real tungsten filaments increase resistance as they heat up).',
    },
    glossary: [
      { term: 'Current (A)', definition: 'The rate of flow of electric charge passing a point per second.' },
      { term: 'Voltage (V)', definition: 'Electrical potential energy difference per unit charge between two points.' },
      { term: 'Series vs. Parallel', definition: 'Series connects components end-to-end along one path; parallel provides independent branches across the same voltage.' },
    ],
  },
  {
    id: 'human-body',
    number: 5,
    title: 'The Human Body Lab',
    shortTitle: 'Human Body Lab',
    category: 'Biology',
    discipline: 'Biology',
    difficulty: 'Beginner / Intermediate',
    durationMinutes: 7,
    xpReward: 100,
    is3D: false,
    summary:
      'Inspect five physiological body systems, click organs for concise insights, and simulate heart rate and oxygen transport from rest to sprint.',
    objective:
      'Explore how the circulatory and respiratory systems coordinate oxygen delivery as metabolic demand increases during exercise.',
    equipment: [
      'Interactive Multi-System Anatomical Viewer',
      '4-Chamber Cardiac Cycle Visualizer',
      'Alveolar Gas Exchange Simulator',
      'Simulated Pulse & SpO₂ Monitor',
    ],
    safetyNotes: [
      'Educational physiological reference values only—this simulation is not a medical diagnostic tool.',
    ],
    steps: [
      {
        id: 'h-1',
        title: 'Inspect Body Systems',
        instruction: 'Switch between at least 3 body systems (Circulatory, Respiratory, Digestive, Nervous, Muscular) and click an organ.',
        hint: 'Use the System Tabs above the diagram and click directly on glowing organ markers like the Heart, Lungs, or Brain.',
      },
      {
        id: 'h-2',
        title: 'Compare Rest vs. Exercise',
        instruction: 'Increase Heart Rate from Resting (~70 BPM) to Sprint (~165 BPM) and observe blood flow speed and breathing rate.',
        hint: 'Click the "Sprint" preset or drag the Heart Rate slider above 150 BPM.',
      },
      {
        id: 'h-3',
        title: 'Observe Gas Exchange',
        instruction: 'Zoom into the Lung Alveoli view and observe oxygen loading onto red blood cells while CO₂ is exhaled.',
        hint: 'Select the Respiratory system or click the Lungs to watch O₂/CO₂ exchange.',
      },
    ],
    educational: {
      investigating:
        'How organs collaborate across body systems and how cardiac output adapts to supply working muscles with oxygen.',
      principle:
        'Deoxygenated blood returns to the right side of the heart and is pumped to the lungs to pick up O₂ and release CO₂. Oxygen-rich blood returns to the left heart and is pumped through the aorta to every tissue.',
      variables:
        'Activity State (Sleep, Rest, Walk, Sprint), Simulated Heart Rate (BPM), and Active Organ System Overlay.',
      observe:
        'Watch the heart contract at the exact BPM rhythm, blood cells accelerate through systemic and pulmonary loops, and simulated cardiac output rise.',
      whyItHappens:
        'Working muscles consume ATP rapidly and produce CO₂. Chemoreceptors signal the brain stem to increase heart rate and breathing depth, boosting cardiac output (CO = HR × Stroke Volume) to maintain oxygen supply.',
      equations: [
        {
          formula: 'CO = HR × SV',
          title: 'Cardiac Output Equation',
          variables: [
            { symbol: 'CO', meaning: 'Cardiac Output (blood pumped per min)', unit: 'L/min' },
            { symbol: 'HR', meaning: 'Heart Rate', unit: 'beats/min' },
            { symbol: 'SV', meaning: 'Stroke Volume per beat', unit: 'mL/beat' },
          ],
        },
      ],
      realWorld: [
        'Endurance athletes develop larger stroke volumes, allowing lower resting heart rates while maintaining high oxygen delivery.',
        'Pulse oximeters measure blood oxygen saturation (SpO₂) non-invasively using red and infrared light.',
      ],
      modelLimitations:
        'Displays idealized educational reference curves for healthy young adults; individual physiology varies widely and this tool must not be used for medical decisions.',
    },
    glossary: [
      { term: 'Alveoli', definition: 'Tiny, thin-walled air sacs in the lungs where oxygen diffuses into blood and carbon dioxide diffuses out.' },
      { term: 'Hemoglobin', definition: 'Iron-containing protein inside red blood cells that binds and transports oxygen.' },
      { term: 'Cardiac Output', definition: 'Total volume of blood pumped by the heart per minute.' },
    ],
  },
  {
    id: 'rocket',
    number: 6,
    title: 'Build a Rocket and Explore Space',
    shortTitle: 'Rocket Launch Lab',
    category: 'Physics / Astronomy',
    discipline: 'Earth & Space',
    difficulty: 'Intermediate',
    durationMinutes: 8,
    xpReward: 100,
    is3D: true,
    summary:
      'Configure rocket dry mass, propellant load, and engine thrust, then launch a 3D vehicle with live atmospheric drag and telemetry graphs.',
    objective:
      'Apply Newton’s Second and Third Laws (F = m·a) to overcome gravity and atmospheric drag and reach your target altitude.',
    equipment: [
      '3D Multi-Stage Orbital Launch Pad',
      'Liquid Propellant & Mass Configurator',
      'Gimbaled Rocket Engine Thruster',
      'Live Ascent Telemetry & Flight Computer',
    ],
    safetyNotes: [
      'Verify Thrust-to-Weight Ratio (TWR > 1.0) before ignition—otherwise the rocket cannot lift off the pad.',
    ],
    steps: [
      {
        id: 'r-1',
        title: 'Check Thrust-to-Weight Ratio',
        instruction: 'Adjust Engine Thrust, Fuel Mass, and Dry Mass so initial Thrust exceeds total rocket weight (TWR > 1.2).',
        hint: 'Watch the live TWR indicator on the right panel; if it is below 1.0, increase Engine Thrust or reduce mass.',
      },
      {
        id: 'r-2',
        title: 'Launch to the Kármán Line',
        instruction: 'Select "Kármán Line (100 km)" as destination, press Launch Rocket, and watch acceleration climb as fuel burns.',
        hint: 'Notice how acceleration increases even at constant thrust because burning fuel reduces total mass m in a = F/m!',
      },
      {
        id: 'r-3',
        title: 'Reach Low Earth Orbit Altitude',
        instruction: 'Optimize propellant and thrust to reach 200 km Low Earth Orbit altitude.',
        hint: 'Try 2,000 kg dry mass, 11,000 kg fuel, and 260 kN thrust.',
      },
    ],
    educational: {
      investigating:
        'How thrust, changing propellant mass, gravity, and aerodynamic drag govern vertical rocket flight.',
      principle:
        'Rocket engines expel high-velocity exhaust downward (Newton’s 3rd Law), generating upward thrust. As propellant burns, the rocket gets lighter, causing acceleration to rise steeply until engine cutoff (MECO).',
      variables:
        'Dry Mass (kg), Propellant Fuel Mass (kg), Engine Thrust (kN), and Target Altitude Destination.',
      observe:
        'Watch the 3D rocket clear the launch tower, exhaust plume expand, Max-Q atmospheric drag peak and fade, and altitude/velocity curves evolve.',
      whyItHappens:
        'Net force equals Thrust minus Weight minus Drag (F_net = T − m·g − D). As fuel burns, m shrinks rapidly, so a = F_net / m climbs continuously even when thrust stays constant.',
      equations: [
        {
          formula: 'F_net = m × a',
          title: 'Newton’s Second Law',
          variables: [
            { symbol: 'F_net', meaning: 'Net upward force (Thrust − Weight − Drag)', unit: 'N' },
            { symbol: 'm', meaning: 'Instantaneous rocket mass (dry + remaining fuel)', unit: 'kg' },
            { symbol: 'a', meaning: 'Vertical acceleration', unit: 'm/s²' },
          ],
        },
        {
          formula: 'TWR = F_thrust / (m₀ · g₀)',
          title: 'Launch Thrust-to-Weight Ratio',
          variables: [
            { symbol: 'TWR', meaning: 'Must exceed 1.0 to lift off the pad', unit: 'ratio' },
            { symbol: 'F_thrust', meaning: 'Engine thrust', unit: 'N' },
          ],
        },
      ],
      realWorld: [
        'Real orbital rockets use multi-stage staging to shed empty fuel tank mass mid-flight.',
        'Atmospheric drag peaks around 12–15 km altitude ("Max-Q") before thinning rapidly toward space.',
      ],
      modelLimitations:
        'Simulates vertical 1-D ascent with constant specific impulse and exponential atmosphere; real orbital insertion requires a gravity-turn horizontal trajectory to reach ~7.8 km/s orbital velocity.',
    },
    glossary: [
      { term: 'Thrust-to-Weight Ratio (TWR)', definition: 'Ratio of engine thrust to gravitational weight at liftoff; must exceed 1.0 to rise.' },
      { term: 'Kármán Line', definition: 'The internationally recognized boundary of outer space at 100 km altitude.' },
      { term: 'Max-Q', definition: 'Point of maximum aerodynamic pressure during ascent through the lower atmosphere.' },
    ],
  },
  {
    id: 'forces-motion',
    number: 7,
    title: 'The Forces and Motion Lab',
    shortTitle: 'Forces & Motion Lab',
    category: 'Physics',
    discipline: 'Physics',
    difficulty: 'Beginner / Intermediate',
    durationMinutes: 7,
    xpReward: 100,
    is3D: false,
    summary:
      'Investigate friction, ramp inclination, mass, and applied forces with live free-body vectors and synchronized kinematic graphs.',
    objective:
      'Analyze how net force, surface friction coefficient (μ), and ramp angle determine acceleration, velocity, and distance over time.',
    equipment: [
      'Adjustable Inclined Plane Track (0°–45°)',
      'Interchangeable Surface Plates (Ice, Steel, Wood, Concrete)',
      'Precision Mass Blocks (1–25 kg)',
      'Digital Force Dynamometer & Motion Encoder',
    ],
    safetyNotes: [
      'Track end-stop bumper automatically absorbs block kinetic energy at 20 m.',
    ],
    steps: [
      {
        id: 'f-1',
        title: 'Test Friction on Flat Ground',
        instruction: 'Set Ramp Angle to 0°, choose Wood (μ = 0.35), and slowly increase Applied Force until the block overcomes static friction.',
        hint: 'Notice the block stays stationary until Applied Force exceeds μ · m · g.',
      },
      {
        id: 'f-2',
        title: 'Slide Down an Inclined Plane',
        instruction: 'Set Applied Force to 0 N, switch Surface to Ice (μ = 0.03), raise Ramp Angle to 25°, and press Release.',
        hint: 'Watch the velocity-time graph form a straight diagonal line (constant acceleration) and distance-time form a parabola.',
      },
      {
        id: 'f-3',
        title: 'Compare High vs. Low Friction',
        instruction: 'Run the same 20° ramp angle on Rubber/Concrete (μ = 0.75) vs. Polished Steel (μ = 0.15) and compare graphs.',
        hint: 'On concrete at 20°, tan(20°) ≈ 0.36 < 0.75, so static friction holds the block completely still without extra push!',
      },
    ],
    educational: {
      investigating:
        'How gravity, normal force, friction, and applied forces combine to produce motion or equilibrium.',
      principle:
        'An object stays at rest or moves at constant velocity unless acted on by a non-zero net force (Newton’s 1st Law). On a ramp of angle θ, gravity splits into a downslope component (mg·sinθ) and a perpendicular component (mg·cosθ) balanced by the Normal force.',
      variables:
        'Block Mass (kg), Ramp Angle (°), Surface Material (μ), and Applied Push Force (N).',
      observe:
        'Inspect the live vector arrows (Gravity, Normal, Friction, Applied, Net) and watch Distance, Velocity, and Acceleration graphs update simultaneously.',
      whyItHappens:
        'Friction opposes relative motion and scales with Normal force (f = μ·N). Tilting the ramp reduces Normal force (mg·cosθ) while increasing the downslope pull (mg·sinθ) until the block breaks free.',
      equations: [
        {
          formula: 'F_net = F_app + m·g·sin(θ) − f_friction',
          title: 'Net Force Parallel to Ramp',
          variables: [
            { symbol: 'F_net', meaning: 'Resultant force along track', unit: 'N' },
            { symbol: 'θ', meaning: 'Ramp inclination angle', unit: 'degrees' },
            { symbol: 'f_friction', meaning: 'Opposing friction (≤ μ · m·g·cosθ)', unit: 'N' },
          ],
        },
        {
          formula: 'a = F_net / m',
          title: 'Acceleration from Net Force',
          variables: [
            { symbol: 'a', meaning: 'Acceleration down/along ramp', unit: 'm/s²' },
            { symbol: 'm', meaning: 'Block mass', unit: 'kg' },
          ],
        },
      ],
      realWorld: [
        'Car tires use high-friction rubber treads so braking forces grip asphalt safely even on steep hills.',
        'Curling stones glide smoothly across ice because a microscopic water layer keeps μ very low.',
      ],
      modelLimitations:
        'Uses classical Coulomb friction (constant μ) and treats blocks as rigid non-tumbling bodies.',
    },
    glossary: [
      { term: 'Coefficient of Friction (μ)', definition: 'A dimensionless ratio describing how strongly two surfaces resist sliding against each other.' },
      { term: 'Normal Force (N)', definition: 'The support force exerted perpendicular to the surface supporting an object.' },
      { term: 'Free-Body Diagram', definition: 'A vector diagram showing all forces acting on a single isolated object.' },
    ],
  },
  {
    id: 'dna-genetics',
    number: 8,
    title: 'The DNA and Genetics Lab',
    shortTitle: 'DNA & Genetics Lab',
    category: 'Biology',
    discipline: 'Biology',
    difficulty: 'Intermediate',
    durationMinutes: 8,
    xpReward: 100,
    is3D: true,
    summary:
      'Rotate and inspect a 3D DNA double helix, build complementary base pairs (A–T, C–G), and simulate Mendelian traits using a Punnett square.',
    objective:
      'Understand complementary DNA base pairing and predict offspring genotype and phenotype probabilities using Punnett squares.',
    equipment: [
      '3D Interactive Double-Helix Molecular Viewer',
      'Nucleotide Sequencer (A, T, C, G)',
      'Mendelian Trait & Punnett Square Simulator',
      'Bioluminescent Reef-Critter Phenotype Preview',
    ],
    safetyNotes: [
      'All genetic crosses use fictional bioluminescent marine organisms to illustrate Mendelian inheritance concepts.',
    ],
    steps: [
      {
        id: 'd-1',
        title: 'Inspect the 3D Double Helix',
        instruction: 'Rotate the 3D DNA molecule and click any base pair or toggle rotation speed to inspect the sugar-phosphate backbone.',
        hint: 'Drag directly on the 3D viewport to orbit around the helix and observe how A pairs with T and C pairs with G.',
      },
      {
        id: 'd-2',
        title: 'Pair a DNA Sequence',
        instruction: 'Use the Base Pair Sequencer to match at least 6 complementary bases on the opposite strand.',
        hint: 'Remember Chargaff’s rule: Adenine (A) always pairs with Thymine (T), and Cytosine (C) always pairs with Guanine (G).',
      },
      {
        id: 'd-3',
        title: 'Run a Heterozygous Cross',
        instruction: 'Set both Parent 1 and Parent 2 to Heterozygous (Bb) for Bioluminescence and check the 3:1 phenotype ratio.',
        hint: 'Select "Bb" for both parents in the Inheritance Simulator to see BB (25%), Bb (50%), and bb (25%).',
      },
    ],
    educational: {
      investigating:
        'How genetic information is encoded in DNA’s double helix and inherited across generations.',
      principle:
        'DNA stores instructions in a four-letter chemical alphabet: A, T, C, and G. Specific sequences form genes located on chromosomes. During reproduction, offspring inherit one allele per gene from each parent.',
      variables:
        'Gene Sequence Bases (A/T/C/G), Mutation Toggle, Parent 1 Genotype, Parent 2 Genotype, and Selected Trait.',
      observe:
        'Examine the 3D twisted ladder geometry, watch the complementary strand light up as bases pair correctly, and inspect live Punnett square percentages.',
      whyItHappens:
        'Complementary hydrogen bonding (2 bonds between A–T, 3 bonds between C–G) allows DNA to copy accurately. Dominant alleles mask recessive alleles in heterozygous (Bb) offspring, producing classic 3:1 dominant-to-recessive ratios.',
      equations: [
        {
          formula: 'P(Aa × Aa) = ¼ AA + ½ Aa + ¼ aa',
          title: 'Monohybrid Heterozygous Inheritance Probability',
          variables: [
            { symbol: 'AA', meaning: 'Homozygous dominant (25%)', unit: 'probability' },
            { symbol: 'Aa', meaning: 'Heterozygous dominant carrier (50%)', unit: 'probability' },
            { symbol: 'aa', meaning: 'Homozygous recessive phenotype (25%)', unit: 'probability' },
          ],
        },
      ],
      realWorld: [
        'Forensic DNA profiling compares short tandem repeats across individuals with extraordinary precision.',
        'Medical geneticists use inheritance models to calculate carrier probabilities for inherited traits.',
      ],
      modelLimitations:
        'Uses simplified single-gene Mendelian dominance; many real traits (like height or eye color) are polygenic and influenced by environment and incomplete dominance.',
    },
    glossary: [
      { term: 'Double Helix', definition: 'The twisted-ladder 3D structure of DNA formed by two complementary sugar-phosphate strands.' },
      { term: 'Base Pairing', definition: 'Specific hydrogen bonding rules: Adenine pairs with Thymine (A–T), Cytosine pairs with Guanine (C–G).' },
      { term: 'Genotype vs. Phenotype', definition: 'Genotype is the organism’s allele pair (e.g. Bb); phenotype is the observable physical trait (e.g. glowing fins).' },
    ],
  },
];

export const EXPERIMENT_MAP: Record<ExperimentId, ExperimentMeta> = EXPERIMENTS.reduce(
  (acc, exp) => {
    acc[exp.id] = exp;
    return acc;
  },
  {} as Record<ExperimentId, ExperimentMeta>
);
