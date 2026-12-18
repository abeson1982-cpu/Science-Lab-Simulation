import { ExperimentId, ExperimentMeta, LabFacility } from '../types/science';

export const HERO_IMAGE = '/src/assets/images/hero_virtual_lab_1797015002005.jpg';

export const LAB_FACILITIES: LabFacility[] = [
  {
    id: 'Chemistry',
    name: 'Chemistry Lab',
    subtitle: 'Analytical & Reaction Bench',
    description:
      'Pour acids and bases, watch glowing color changes with pH indicator, and discover how everyday liquids neutralize each other.',
    image: '/src/assets/images/lab_chemistry_1797015002237.jpg',
    experimentIds: ['chemistry'],
    accentColor: '#1677E8',
  },
  {
    id: 'Physics',
    name: 'Physics Lab',
    subtitle: 'Mechanics, Gravity & Circuits',
    description:
      'Build working light circuits, slide blocks down different ramps, and drop objects across six worlds to see gravity in action.',
    image: '/src/assets/images/lab_physics_1797015002838.jpg',
    experimentIds: ['circuit', 'forces-motion', 'gravity'],
    accentColor: '#36B8FF',
  },
  {
    id: 'Earth & Space',
    name: 'Earth & Space Lab',
    subtitle: 'Geodynamics & Aerospace Telemetry',
    description:
      'Explore what makes a 3D volcano erupt gently or explosively, and launch your own rocket up past the edge of space.',
    image: '/src/assets/images/lab_earth_space_1797015002412.jpg',
    experimentIds: ['volcano', 'rocket', 'gravity'],
    accentColor: '#102A56',
  },
  {
    id: 'Biology',
    name: 'Biology Lab',
    subtitle: 'Physiology & Molecular Genetics',
    description:
      'See how your heart and lungs team up during a sprint, then twist a 3D DNA molecule and predict inherited traits.',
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
      'Adjust underground magma, trapped gas pressure, lava thickness, and crater width inside a 3D volcano cutaway.',
    objective:
      'Find out why some volcanoes spill slow, glowing rivers of lava while others blast giant ash clouds into the sky.',
    equipment: [
      '3D Cutaway Volcano Model',
      'Underground Gas Pressure Gauge',
      'Lava Thickness (Viscosity) Dial',
      'Crater Width Adjuster',
      'Ash Cloud Height Tracker',
    ],
    safetyNotes: [
      'This virtual volcano lets you explore extreme heat and pressure safely from your screen.',
      'Real scientists watch tiny ground shakes and gas leaks to warn people before an eruption happens.',
    ],
    steps: [
      {
        id: 'v-1',
        title: 'Fill the Magma Pocket',
        instruction: 'Slide Magma Volume above 60% and watch the glowing underground pocket rise inside the 3D volcano.',
        lookFor: 'The bright orange pool beneath the mountain growing larger and pushing up the central pipe.',
        whyItMatters: 'Without enough melted rock waiting underground, an eruption cannot get started.',
        hint: 'Drag the Magma Volume slider to at least 60% so plenty of melted rock feeds the volcano.',
      },
      {
        id: 'v-2',
        title: 'Build Up Trapped Gas',
        instruction: 'Push Gas Pressure above 120 MPa. Try erupting once with thick lava and once with runny lava.',
        lookFor: 'Runny lava races down the sides smoothly, while thick lava traps gas and blasts a taller ash cloud.',
        whyItMatters: 'Think of shaking a fizzy soda bottle: trapped gas needs somewhere to go, and when it breaks free, it explodes.',
        hint: 'Higher viscosity means thicker, stickier lava that traps gas bubbles inside.',
      },
      {
        id: 'v-3',
        title: 'Compare Narrow vs. Wide Openings',
        instruction: 'Erupt once with a narrow vent (15 m) and once with a wide vent (45 m). Compare how fast and high the cloud shoots.',
        lookFor: 'A narrow opening shoots ash and lava much faster and higher than a wide one.',
        whyItMatters: 'It works just like pinching the end of a garden hose — a smaller gap makes everything shoot out faster.',
        hint: 'Lower the Vent Diameter slider to 15 m, press Erupt, and then compare with 45 m.',
      },
    ],
    educational: {
      beforeYouBegin:
        'Imagine opening a fizzy soda after shaking it — bubbles rush out fast! Volcanoes work in a surprisingly similar way using super-hot melted rock and trapped underground gas.',
      controlsGuide: [
        { name: 'Magma Volume (%)', whatItDoes: 'Controls how much melted rock is sitting inside the volcano’s underground pocket.' },
        { name: 'Gas Pressure (MPa)', whatItDoes: 'Sets how tightly gas bubbles are squeezed underground before erupting.' },
        { name: 'Viscosity (%)', whatItDoes: 'Changes how runny (like water) or thick and sticky (like honey) the melted rock is.' },
        { name: 'Vent Diameter (m)', whatItDoes: 'Widens or narrows the chimney at the top where lava and ash escape.' },
        { name: 'Trigger Eruption', whatItDoes: 'Launches the eruption so you can watch the ash cloud and lava flow live.' },
      ],
      investigating:
        'Why some volcanoes quietly ooze glowing lava while others burst violently with huge clouds of ash.',
      principle:
        'As melted rock (called magma) rises toward the surface, pressure drops and trapped gases expand like bubbles in soda. How easily those bubbles escape depends on magma viscosity (thickness) — runny magma lets gas slip out calmly, while thick, sticky magma traps gas until it blows apart explosively.',
      variables:
        'Magma Volume (%), Gas Pressure (MPa), Magma Thickness/Viscosity (%), and Crater Vent Width (m).',
      observe:
        'Watch the glowing chamber swell, lava spill over the rim, how fast it slides down the sides, and how tall the dark ash cloud climbs.',
      whyItHappens:
        'Thick, sticky magma holds onto expanding gas bubbles until the rock finally cracks, blasting ash skyward. Runny magma lets bubbles escape easily, so it simply spills out as bright flowing rivers of lava.',
      didYouKnow:
        'Underground melted rock is called magma, but the exact same rock becomes lava the moment it reaches the open air — and lava is hot enough to melt solid brass.',
      tryThis: [
        'Make the calmest eruption possible: low gas pressure and runny lava.',
        'Now make the biggest blast possible: high gas pressure, thick lava, and a narrow vent.',
        'Click the volcano in the background scenery to inspect what is inside.',
      ],
      equations: [
        {
          formula: 'v ≈ √(2 · ΔP / ρ)',
          title: 'How Fast the Eruption Shoots Out',
          plainPurpose: 'Estimates the speed of lava and gas bursting out the top of the volcano.',
          everydayMeaning: 'Higher gas pressure pushes everything out faster, while heavier, denser magma slows it down.',
          workedExample: 'If gas pressure jumps 4× higher while density stays the same, the exit speed doubles (because √4 = 2).',
          variables: [
            { symbol: 'v', meaning: 'Exit speed at the crater', unit: 'm/s' },
            { symbol: 'ΔP', meaning: 'Extra push from trapped gas', unit: 'Pa (pressure)' },
            { symbol: 'ρ', meaning: 'How heavy/dense the magma mix is', unit: 'kg/m³' },
          ],
        },
        {
          formula: 'Q = A × v',
          title: 'How Much Lava Pours Out Every Second',
          plainPurpose: 'Tells you the total flow rate leaving the volcano each second.',
          everydayMeaning: 'A wide crater or faster exit speed means way more lava pours out — just like turning a faucet wider.',
          workedExample: 'If a vent has an area of 10 m² and lava exits at 5 m/s, then 10 × 5 = 50 m³ shoots out every second.',
          variables: [
            { symbol: 'Q', meaning: 'Amount of material pouring out per second', unit: 'm³/s' },
            { symbol: 'A', meaning: 'Opening size of the crater', unit: 'm²' },
            { symbol: 'v', meaning: 'Speed leaving the crater', unit: 'm/s' },
          ],
        },
      ],
      realWorld: [
        'Hawaiian volcanoes have runny lava that creates glowing streams people can sometimes watch from a safe distance.',
        'Volcanoes like Mount St. Helens have thick, gas-rich magma that causes massive explosive ash clouds.',
      ],
      modelLimitations:
        'This 3D simulator treats the volcano as one clean straight pipe with even magma temperature. Real volcanoes have jagged underground cracks, cooling crystals, and complex gas mixes.',
    },
    glossary: [
      { term: 'Magma', definition: 'Super-hot melted rock still hiding underground beneath Earth’s surface.' },
      { term: 'Lava', definition: 'The exact same melted rock once it erupts out into the open air.' },
      { term: 'Viscosity', definition: 'How thick and sticky a liquid is. Honey has high viscosity; water has low viscosity.' },
      { term: 'Ash Plume', definition: 'A giant rising cloud of hot gas, steam, and tiny shattered rock bits.' },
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
      'Drop objects inside a 3D airless tower and compare how heavy they feel and how fast they fall on six different worlds.',
    objective:
      'See the difference between mass (how much stuff something is made of) and weight (how hard gravity pulls on it).',
    equipment: [
      '3D Airless Drop Tower',
      'Planet Gravity Switcher',
      'Mass & Weight Readout Scale',
      'Laser Fall-Time Timer',
    ],
    safetyNotes: [
      'The drop tower removes all air so wind resistance does not slow light objects down during your test.',
    ],
    steps: [
      {
        id: 'g-1',
        title: 'Compare Earth and the Moon',
        instruction: 'Drop a 10 kg ball on Earth, then switch to the Moon and drop it again.',
        lookFor: 'The mass stays 10 kg on both worlds, but its weight drops sharply and the Moon fall takes much longer.',
        whyItMatters: 'You would not shrink on the Moon — you still have the same body — the Moon just pulls on you less gently.',
        hint: 'Choose Moon from the planet selector and click Drop Object.',
      },
      {
        id: 'g-2',
        title: 'Test Light vs. Heavy Objects',
        instruction: 'Stay on the same planet (like Mars). Drop a light 2 kg ball, then a heavy 30 kg ball from the same height.',
        lookFor: 'Both balls hit the floor in the exact same time!',
        whyItMatters: 'Even though gravity pulls harder on heavier objects, heavier objects are also harder to get moving — so those two effects cancel right out.',
        hint: 'Watch the fall time readout: it stays identical regardless of mass.',
      },
      {
        id: 'g-3',
        title: 'Race Two Planets Side by Side',
        instruction: 'Turn on Side-by-Side Comparison (try Jupiter vs. Mercury) and drop them together.',
        lookFor: 'Jupiter’s giant gravity slams its ball down way before Mercury’s finishes falling.',
        whyItMatters: 'Seeing two drops together makes invisible gravity differences instantly obvious.',
        hint: 'Toggle Dual Comparison Mode in the control panel and press Drop Object.',
      },
    ],
    educational: {
      beforeYouBegin:
        'Have you ever seen astronauts bouncing in slow motion on the Moon? They are not magically lighter — the Moon simply has a much weaker gravitational pull than Earth.',
      controlsGuide: [
        { name: 'Planet Selector', whatItDoes: 'Picks which world’s gravity pulls inside the drop tower (Earth, Moon, Mars, Jupiter, Saturn, or Mercury).' },
        { name: 'Object Mass (kg)', whatItDoes: 'Changes how much material the falling ball is made of.' },
        { name: 'Drop Height (m)', whatItDoes: 'Moves the release platform higher or lower.' },
        { name: 'Dual Comparison', whatItDoes: 'Shows two planets racing side by side at the exact same moment.' },
        { name: 'Drop Object', whatItDoes: 'Releases the ball so you can time the fall and watch it speed up.' },
      ],
      investigating:
        'Why your weight changes on other planets — and why a bowling ball and a feather fall together when there is no air.',
      principle:
        'Mass (measured in kilograms, kg) tells you how much matter is inside an object, and it stays the same everywhere in space. Weight (measured in Newtons, N) is how strongly gravity pulls downward on that mass.',
      variables:
        'Chosen Planet (gravity strength), Object Mass (kg), and Drop Height (m).',
      observe:
        'Watch the ball pick up speed as it falls, check its landing speed, and compare total drop times between worlds.',
      whyItHappens:
        'A heavier ball gets a bigger downward pull from gravity, but it also has more inertia (stubbornness against starting to move). Because those two effects cancel out perfectly, every object falls at the exact same speed inside a vacuum.',
      didYouKnow:
        'In 1971 on the Moon, astronaut David Scott dropped a hammer and a falcon feather at the same time — and because there is no air on the Moon, they hit the ground together!',
      tryThis: [
        'Find out how much a 10 kg backpack weighs on Jupiter compared to the Moon.',
        'Race Saturn against Earth — you might be surprised how close their gravities are!',
        'Click the floating planet in the background sky to discover a quick fact about it.',
      ],
      equations: [
        {
          formula: 'W = m × g',
          title: 'How Heavy Something Feels (Weight)',
          plainPurpose: 'Calculates the downward force gravity puts on an object.',
          everydayMeaning: 'Multiply your mass by the planet’s gravity strength to see how strongly the ground pulls you down.',
          workedExample: 'A 10 kg ball on Earth (9.81 m/s²) weighs 10 × 9.81 = 98.1 N. On the Moon (1.62 m/s²), it weighs only 16.2 N.',
          variables: [
            { symbol: 'W', meaning: 'Weight (downward gravity pull)', unit: 'N (Newtons)' },
            { symbol: 'm', meaning: 'Mass (amount of stuff inside)', unit: 'kg' },
            { symbol: 'g', meaning: 'Planet’s gravity pull strength', unit: 'm/s²' },
          ],
        },
        {
          formula: 'h = ½ · g · t²',
          title: 'How Far an Object Falls',
          plainPurpose: 'Connects drop height to how many seconds the fall takes.',
          everydayMeaning: 'Falling objects do not move at a steady speed — they accelerate, covering much more distance each passing second.',
          workedExample: 'On Earth (g ≈ 10 m/s²), after 2 seconds an object falls ½ × 10 × 2² = 20 meters.',
          variables: [
            { symbol: 'h', meaning: 'Height of the drop', unit: 'm' },
            { symbol: 'g', meaning: 'Gravity acceleration', unit: 'm/s²' },
            { symbol: 't', meaning: 'Time spent falling', unit: 's' },
          ],
        },
      ],
      realWorld: [
        'Space agencies must plan parachutes and landing rockets carefully because Mars pulls much less than Earth.',
        'Moon astronauts could carry heavy life-support backpacks easily thanks to gentle lunar gravity.',
      ],
      modelLimitations:
        'This tower removes air so there is no wind drag. On real Earth, air slows fluffy objects like feathers much more than heavy balls.',
    },
    glossary: [
      { term: 'Mass', definition: 'How much matter (stuff) is inside an object. Measured in kg and never changes across planets.' },
      { term: 'Weight', definition: 'The downward pull of gravity on your mass. Measured in Newtons (N) and changes from planet to planet.' },
      { term: 'Vacuum', definition: 'An empty space with no air inside, so nothing slows falling objects down.' },
      { term: 'Gravity (g)', definition: 'How strongly a planet or moon pulls objects downward toward its surface.' },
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
      'Pour acids and bases, add color-changing indicator drops, and balance a liquid right at neutral green (pH 7.0).',
    objective:
      'Mix an acid and a base safely until they cancel each other out at neutral pH 7.0, creating salt water.',
    equipment: [
      'Glass Reaction Beaker (250 mL)',
      'Measuring Pour Controls',
      'Universal Indicator Dropper',
      'Live pH & Temperature Meter',
      'Virtual Safety Goggles',
    ],
    safetyNotes: [
      'Always put on your virtual safety goggles before pouring acids or bases — great lab habits start here.',
      'When an acid and base cancel each other out, they release a tiny bit of gentle warmth.',
    ],
    steps: [
      {
        id: 'c-1',
        title: 'Gear Up & Pour Acid',
        instruction: 'Click the safety goggles ON, choose 0.1 M HCl (a strong acid), and pour 30 mL into the beaker.',
        lookFor: 'The liquid level rises and the pH readout drops down near 1.0 (very acidic).',
        whyItMatters: 'Knowing your starting pH shows you how far you need to go to reach neutral balance.',
        hint: 'Toggle goggles ON first, select 0.1 M HCl, set volume to 30 mL, and press Pour into Beaker.',
      },
      {
        id: 'c-2',
        title: 'Reveal the Hidden Color',
        instruction: 'Click Add Indicator to drop color-sensing dye into your beaker.',
        lookFor: 'The clear acid instantly flashes bright red!',
        whyItMatters: 'Acids and bases often look just like plain water, so chemists use indicator dyes to see what is really inside.',
        hint: 'Press the "Add Indicator" button once acid is in the beaker.',
      },
      {
        id: 'c-3',
        title: 'Balance It to Neutral Green',
        instruction: 'Carefully pour in 0.1 M NaOH (a base) a little at a time until the pH lands between 6.8 and 7.2.',
        lookFor: 'The color shifts from red → orange → yellow → emerald green right around pH 7.0!',
        whyItMatters: 'Matching amounts of acid and base cancel each other out — called neutralization.',
        hint: 'Because both solutions have equal strength, 30 mL of HCl balances with 30 mL of NaOH.',
      },
    ],
    educational: {
      beforeYouBegin:
        'Lemon juice tastes sour because it is an acid; soapy water feels slippery because it is a base. When you mix just the right amount of both, they cancel out to become neutral — like plain water!',
      controlsGuide: [
        { name: 'Safety Goggles', whatItDoes: 'Puts on virtual eye protection before working with chemicals.' },
        { name: 'Solution Picker', whatItDoes: 'Chooses whether you are pouring an acid (like HCl), neutral water, or a base (like NaOH).' },
        { name: 'Volume Slider', whatItDoes: 'Sets how many milliliters (mL) you pour into the beaker.' },
        { name: 'Add Indicator', whatItDoes: 'Adds a magic color-changing dye that turns red for acids, green for neutral, and blue/purple for bases.' },
        { name: 'Stir', whatItDoes: 'Swirls the beaker so the chemicals mix evenly.' },
      ],
      investigating:
        'How acids and bases change a liquid’s pH score and cancel each other out to form salt and water.',
      principle:
        'The pH scale runs from 0 to 14 and measures how acidic or basic a liquid is. Below 7 is an acid (gives off tiny H⁺ particles), 7 is perfectly neutral, and above 7 is a base (gives off OH⁻ particles).',
      variables:
        'Liquid Type (acid, water, or base), Amount Poured (mL), and whether Indicator Dye is added.',
      observe:
        'Watch the color shift across the rainbow as pH changes, notice the liquid gently warming, and watch the live pH graph jump sharply right near 7.0.',
      whyItHappens:
        'Inside the beaker, acidic H⁺ particles meet basic OH⁻ particles and snap together to make plain water (H₂O)! The leftover pieces form harmless dissolved table salt, releasing a tiny puff of heat.',
      didYouKnow:
        'You can actually make a real pH indicator at home by boiling chopped red cabbage — the purple juice turns bright pink in lemon juice and blue-green in baking soda!',
      tryThis: [
        'Keep adding base past pH 7 to watch the beaker turn bright blue and purple.',
        'Try neutralizing weak acid (vinegar) and compare how fast the pH changes.',
        'Click the bubbling beaker on the right edge of the lab to check its color live.',
      ],
      equations: [
        {
          formula: 'Acid + Base → Salt + Water',
          title: 'Neutralization Reaction',
          plainPurpose: 'Shows what an acid and a base turn into when they cancel out.',
          everydayMeaning: 'Mixing equal amounts of a strong acid and base leaves behind plain water and a harmless salt.',
          workedExample: '30 mL of acid (HCl) + 30 mL of matching base (NaOH) → neutral salt water at pH 7.0.',
          variables: [
            { symbol: 'HCl + NaOH', meaning: 'Hydrochloric acid mixed with sodium hydroxide base', unit: 'solutions' },
            { symbol: 'NaCl + H₂O', meaning: 'Dissolved table salt and pure water', unit: 'products' },
          ],
        },
        {
          formula: 'pH = −log₁₀[H⁺]',
          title: 'The pH Scale Rule',
          plainPurpose: 'Turns tiny invisible particle counts into an easy 0–14 score.',
          everydayMeaning: 'Every jump of 1 on the pH scale means the liquid is 10 times stronger or weaker — so pH 2 is 10× more acidic than pH 3!',
          workedExample: 'Pure water has a balanced score of pH 7. Adding acid drops the score lower (pH 3, 2, or 1).',
          variables: [
            { symbol: 'pH', meaning: 'Acidity score from 0 (strong acid) to 14 (strong base)', unit: 'score' },
            { symbol: '[H⁺]', meaning: 'Amount of acid particles floating in water', unit: 'mol/L' },
          ],
        },
      ],
      realWorld: [
        'Heartburn tablets are gentle bases that calm down extra stomach acid.',
        'Gardeners test soil pH and add lime (a base) when soil gets too sour for healthy plants.',
      ],
      modelLimitations:
        'This lab uses clean textbook versions of acids and bases. In real life, weak acids and bases behave slightly differently and may settle near a pH other than 7.0.',
    },
    glossary: [
      { term: 'pH Scale', definition: 'A 0–14 score showing if a liquid is acidic (below 7), neutral (7), or basic (above 7).' },
      { term: 'Acid', definition: 'A liquid with pH below 7 (like lemon juice or vinegar) that releases H⁺ particles.' },
      { term: 'Base (Alkali)', definition: 'A liquid with pH above 7 (like soap or baking soda) that cancels out acids.' },
      { term: 'Neutralization', definition: 'When an acid and a base mix in equal strength to form neutral water and salt.' },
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
      'Snap together batteries, switches, resistors, and light bulbs to see how electric current flows in series and parallel loops.',
    objective:
      'Build a working circuit, see how voltage and resistance control bulb brightness, and compare single-loop vs. split-path wiring.',
    equipment: [
      'Batteries (1.5 V, 3 V, 9 V)',
      'Copper Connecting Wires',
      'On / Off Toggle Switch',
      'Glowing Light Bulbs',
      'Adjustable Resistor & Current/Voltage Meters',
    ],
    safetyNotes: [
      'Never connect a wire straight across a battery with nothing to slow it down — that creates a hot short circuit!',
    ],
    steps: [
      {
        id: 'e-1',
        title: 'Close a Complete Loop',
        instruction: 'Use the Series Bulb preset (or build one) and click the Switch closed so electricity can flow.',
        lookFor: 'Animated dots start racing around the wire and the light bulb glows!',
        whyItMatters: 'Electricity only flows when it has an unbroken loop back to the battery.',
        hint: 'Click the Switch button to turn it ON (closed) and watch the current meter jump above 0 A.',
      },
      {
        id: 'e-2',
        title: 'Push Harder or Slow It Down',
        instruction: 'Raise the battery Voltage or turn up Resistance, and watch the brightness and Ammeter reading.',
        lookFor: 'Higher voltage makes dots move faster and shines brighter; higher resistance slows them down and dims the glow.',
        whyItMatters: 'This simple push-vs-squeeze relationship is Ohm’s Law, the #1 rule behind all electronics.',
        hint: 'If you double resistance while keeping voltage the same, the current gets cut right in half.',
      },
      {
        id: 'e-3',
        title: 'Compare Series vs. Parallel',
        instruction: 'Switch to Parallel 2-Bulb and compare how bright the bulbs look next to Series 2-Bulb.',
        lookFor: 'Both bulbs shine at FULL brightness in parallel, while sharing one path makes them dimmer in series.',
        whyItMatters: 'This is why every lamp in your home works independently at full brightness!',
        hint: 'Click the Parallel preset button and notice how each bulb gets the battery’s full voltage.',
      },
    ],
    educational: {
      beforeYouBegin:
        'Think of electricity like water flowing through a hose: Voltage is the water pressure pushing it forward, Current is how fast the water flows, and Resistance is pinching the hose to slow it down.',
      controlsGuide: [
        { name: 'Voltage (V)', whatItDoes: 'Sets how hard the battery pushes electricity around the loop.' },
        { name: 'Resistance (Ω)', whatItDoes: 'Controls how hard it is for electricity to squeeze through.' },
        { name: 'Switch', whatItDoes: 'Opens (breaks) or closes (connects) the path so electricity stops or flows.' },
        { name: 'Circuit Presets', whatItDoes: 'Quickly switches between a single loop (Series) and split paths (Parallel).' },
      ],
      investigating:
        'How battery push (voltage), roadblocks (resistance), and wiring style control electricity and light brightness.',
      principle:
        'Voltage (V) pushes electric charge through wires, while Resistance (Ω) pushes back to slow it down. Current (A) is the actual flow that results.',
      variables:
        'Battery Voltage (V), Resistor Value (Ω), Switch Open/Closed, and Series vs. Parallel wiring.',
      observe:
        'Watch the moving charge dots speed up or slow down, check the live meter numbers, and see the bulb filaments glow brighter or dimmer.',
      whyItHappens:
        'In a single-file Series loop, bulbs share the battery’s push so each one gets less energy. In a Parallel circuit, each bulb gets its own private lane connected straight to the battery, so both shine brightly!',
      didYouKnow:
        'Old holiday string lights used series wiring — if just one tiny bulb broke, the whole string went dark! Modern lights use parallel paths to avoid that problem.',
      tryThis: [
        'Compare bulb brightness at 3 V versus 9 V.',
        'See what happens if you open the switch while the bulbs are glowing.',
        'Click the spinning force field in the background for a quick reminder about invisible forces.',
      ],
      equations: [
        {
          formula: 'V = I × R',
          title: 'Ohm’s Law',
          plainPurpose: 'Links battery push, electric flow, and resistance together.',
          everydayMeaning: 'Higher push (voltage) gives more flow; more squeeze (resistance) gives less flow.',
          workedExample: 'A 9 V battery pushing through a 30 Ω bulb makes I = 9 ÷ 30 = 0.30 A of current.',
          variables: [
            { symbol: 'V', meaning: 'Battery push (voltage)', unit: 'V (Volts)' },
            { symbol: 'I', meaning: 'How much electricity flows (current)', unit: 'A (Amps)' },
            { symbol: 'R', meaning: 'How strongly the path slows flow (resistance)', unit: 'Ω (Ohms)' },
          ],
        },
        {
          formula: 'P = V × I',
          title: 'Electric Power (Brightness)',
          plainPurpose: 'Calculates how much energy the bulb turns into light and heat every second.',
          everydayMeaning: 'More watts means a brighter bulb — and faster battery drain.',
          workedExample: 'At 9 V and 0.30 A, the bulb uses P = 9 × 0.30 = 2.7 Watts.',
          variables: [
            { symbol: 'P', meaning: 'Energy used per second (power)', unit: 'W (Watts)' },
            { symbol: 'V', meaning: 'Voltage across the bulb', unit: 'V' },
            { symbol: 'I', meaning: 'Current flowing through it', unit: 'A' },
          ],
        },
      ],
      realWorld: [
        'Your house uses parallel wiring so turning off one bedroom light does not shut down the fridge.',
        'Phone chargers and microchips use tiny resistors to keep delicate parts from getting too much current.',
      ],
      modelLimitations:
        'This simulator assumes ideal batteries that never drain and wires with zero resistance. Real wires warm up slightly and real bulbs change resistance as they get hot.',
    },
    glossary: [
      { term: 'Voltage (V)', definition: 'The electrical push from a battery that gets charges moving.' },
      { term: 'Current (A)', definition: 'The flow rate of electric charge moving through a wire.' },
      { term: 'Resistance (Ω)', definition: 'Anything that slows electricity down — like a narrow spot in a water pipe.' },
      { term: 'Series vs. Parallel', definition: 'Series puts everything in one single line; parallel gives each bulb its own separate branch.' },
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
      'Explore five major body systems, click organs to learn what they do, and see your heart speed up from sleep to a full sprint.',
    objective:
      'Discover how your heart and lungs work as a team to deliver fresh oxygen whenever your muscles need more energy.',
    equipment: [
      'Interactive Body System Viewer',
      'Live Beating Heart Model',
      'Lung Air-Swap Close-Up',
      'Pulse & Oxygen Monitor',
    ],
    safetyNotes: [
      'Numbers shown here are friendly educational averages for learning — not a medical diagnosis.',
    ],
    steps: [
      {
        id: 'h-1',
        title: 'Explore Different Body Systems',
        instruction: 'Switch between at least 3 tabs (Circulatory, Respiratory, Digestive, Nervous, Muscular) and click an organ.',
        lookFor: 'Each organ highlights with a plain-English card explaining its job inside your body.',
        whyItMatters: 'No organ works alone — your body runs like a coordinated team of specialized systems.',
        hint: 'Click tabs above the diagram, then tap glowing dots on organs like the Heart, Brain, or Lungs.',
      },
      {
        id: 'h-2',
        title: 'Go from Resting to Sprinting',
        instruction: 'Change the activity from Resting (~70 BPM) up to Sprint (~165 BPM).',
        lookFor: 'The heart beats faster, blood zooms more quickly, and breathing speeds up automatically.',
        whyItMatters: 'Running muscles burn extra fuel, so your heart has to deliver fresh oxygen much faster.',
        hint: 'Click the "Sprint" preset or drag the Heart Rate slider past 150 BPM.',
      },
      {
        id: 'h-3',
        title: 'Zoom Into the Lungs',
        instruction: 'Open the Respiratory view (or click the Lungs) to see oxygen entering the blood.',
        lookFor: 'Fresh oxygen (O₂) hops onto red blood cells while waste carbon dioxide (CO₂) leaves.',
        whyItMatters: 'Every single breath swaps out old exhaust gas for the fresh oxygen your brain and muscles need.',
        hint: 'Select the Respiratory system tab to watch the air exchange close up.',
      },
    ],
    educational: {
      beforeYouBegin:
        'Put two fingers lightly on your wrist or neck — feel that steady beat? Every time you run up stairs, your heart pumps faster to keep your working muscles supplied with oxygen.',
      controlsGuide: [
        { name: 'System Tabs', whatItDoes: 'Highlights different body teams: blood flow, breathing, digestion, nerves, or muscles.' },
        { name: 'Activity Presets', whatItDoes: 'Jumps between Sleep, Rest, Walk, and Sprint to show how your body responds.' },
        { name: 'Heart Rate Slider', whatItDoes: 'Sets beats per minute (BPM) directly so you can watch the rhythm change live.' },
        { name: 'Organ Hotspots', whatItDoes: 'Click directly on any organ to read its everyday job.' },
      ],
      investigating:
        'How your heart, lungs, brain, and muscles team up to keep you energized at rest and during exercise.',
      principle:
        'Blood acts like a non-stop delivery highway. It picks up fresh oxygen in your lungs, races back through your heart, and delivers it to every cell while carrying waste carbon dioxide back out to be exhaled.',
      variables:
        'Activity Level (Sleep to Sprint), Heart Rate (beats per minute), and Selected Body System.',
      observe:
        'Watch the heart pump in real time at the chosen BPM, blood speed up around the loops, and total blood pumped per minute climb.',
      whyItHappens:
        'When you sprint, muscle cells burn energy quickly and produce extra CO₂. Your brain notices right away and tells your heart to beat faster and lungs to breathe deeper so you do not run out of oxygen.',
      didYouKnow:
        'Your heart beats roughly 100,000 times every single day — and pumps enough blood in your lifetime to fill several Olympic swimming pools!',
      tryThis: [
        'Compare your heart’s total liters pumped per minute while sleeping vs. sprinting.',
        'Click the pulsing green cell in the background — notice it beats at the exact same speed as the heart!',
      ],
      equations: [
        {
          formula: 'CO = HR × SV',
          title: 'Total Blood Pumped Each Minute',
          plainPurpose: 'Shows how much blood your heart moves through your body in one minute.',
          everydayMeaning: 'Either beating faster OR pumping more blood per beat increases how fast oxygen reaches your muscles.',
          workedExample: 'At rest (70 beats/min × 70 mL each beat), your heart pumps about 4.9 L every single minute!',
          variables: [
            { symbol: 'CO', meaning: 'Cardiac Output (liters pumped per minute)', unit: 'L/min' },
            { symbol: 'HR', meaning: 'Heart Rate (beats per minute)', unit: 'BPM' },
            { symbol: 'SV', meaning: 'Blood squeezed out in a single beat', unit: 'mL/beat' },
          ],
        },
      ],
      realWorld: [
        'Trained runners have stronger hearts that squeeze more blood per beat, so their resting pulse is often lower.',
        'Smartwatches and hospital clips shine gentle light through your skin to track heart rate and oxygen levels.',
      ],
      modelLimitations:
        'Shows typical healthy averages for young adults. Every person’s body is unique, so this tool is strictly for learning.',
    },
    glossary: [
      { term: 'Alveoli', definition: 'Millions of tiny air bubbles inside your lungs where oxygen enters your blood.' },
      { term: 'Red Blood Cell', definition: 'Tiny disk-shaped delivery cells that carry oxygen from your lungs to your whole body.' },
      { term: 'BPM', definition: 'Beats Per Minute — how many times your heart squeezes in 60 seconds.' },
      { term: 'Cardiac Output', definition: 'The total amount of blood your heart pumps in one full minute.' },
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
      'Pick your rocket’s weight, fuel load, and engine power, then launch it in 3D toward the edge of space.',
    objective:
      'Balance engine push against gravity and air drag to successfully climb past 100 km — the start of outer space.',
    equipment: [
      '3D Rocket Launch Pad',
      'Fuel & Weight Tuner',
      'Main Engine Thrust Control',
      'Live Height & Speed Graphs',
    ],
    safetyNotes: [
      'Check that Thrust-to-Weight Ratio (TWR) is above 1.0 before launch — otherwise your rocket is too heavy to leave the ground!',
    ],
    steps: [
      {
        id: 'r-1',
        title: 'Make It Strong Enough to Lift Off',
        instruction: 'Adjust Engine Thrust, Fuel Mass, and Dry Mass until TWR (Thrust-to-Weight Ratio) reads above 1.2.',
        lookFor: 'The TWR gauge turns green when the engine pushes harder than gravity pulls down.',
        whyItMatters: 'A rocket with less push than its own weight simply sits roaring on the pad without moving.',
        hint: 'Raise Engine Thrust higher or trim down Fuel / Dry Mass until TWR is above 1.2.',
      },
      {
        id: 'r-2',
        title: 'Reach the Edge of Space (100 km)',
        instruction: 'Select "Kármán Line (100 km)" as your goal and press Launch Rocket!',
        lookFor: 'Notice how acceleration speeds up as fuel burns away — even though the engine power stays steady!',
        whyItMatters: 'As fuel burns off, the rocket gets lighter and lighter, so the same engine push rockets it faster every second.',
        hint: 'Watch the sky shift darker as your rocket climbs past the thick lower air.',
      },
      {
        id: 'r-3',
        title: 'Push All the Way to 200 km',
        instruction: 'Tune your rocket to reach Low Earth Orbit altitude at 200 km.',
        lookFor: 'Higher altitude takes a smart balance — too little fuel runs out early, too much fuel makes it too heavy at liftoff.',
        whyItMatters: 'Real aerospace engineers spend years balancing this exact fuel-vs-weight puzzle!',
        hint: 'Try around 2,000 kg dry mass, 11,000 kg fuel, and 260 kN thrust.',
      },
    ],
    educational: {
      beforeYouBegin:
        'Let go of an inflated balloon and watch it zip forward! As air shoots out the back, the balloon gets pushed the opposite way. Rockets work the exact same way — just with roaring hot gas.',
      controlsGuide: [
        { name: 'Dry Mass (kg)', whatItDoes: 'Weight of the empty rocket body itself (without fuel).' },
        { name: 'Fuel Mass (kg)', whatItDoes: 'How much propellant you pack inside. More fuel burns longer, but weighs more at liftoff.' },
        { name: 'Engine Thrust (kN)', whatItDoes: 'How hard the rocket engine pushes upward.' },
        { name: 'Target Altitude', whatItDoes: 'Sets the finish line height you are trying to reach.' },
        { name: 'Launch Rocket', whatItDoes: 'Fires the engine and plots your climb live!' },
      ],
      investigating:
        'How engine push, shrinking rocket weight, gravity, and wind drag decide whether a rocket reaches space.',
      principle:
        'By blasting exhaust gas straight down, the rocket gets pushed straight up (Newton’s Third Law). Every second of flight burns off fuel, making the rocket lighter so it accelerates even faster.',
      variables:
        'Empty Rocket Mass (kg), Fuel Load (kg), Engine Thrust (kN), and Target Altitude (km).',
      observe:
        'Watch the rocket clear the tower, blast a glowing plume, punch through peak wind drag, and climb up live speed and height charts.',
      whyItHappens:
        'The rocket climbs whenever upward Thrust beats downward Weight + Air Drag. Once fuel burns down, the rocket is dramatically lighter — so the exact same push gives huge acceleration!',
      didYouKnow:
        'Around 90% of a real orbital rocket’s weight sitting on the launchpad is pure fuel — the actual metal spacecraft is surprisingly small!',
      tryThis: [
        'Test a launch with TWR under 1.0 to see why heavy rockets fail to lift off.',
        'Compare how high your rocket goes with half fuel versus full fuel.',
      ],
      equations: [
        {
          formula: 'F_net = m × a',
          title: 'Newton’s Second Law',
          plainPurpose: 'Shows how fast the rocket speeds up from the leftover upward push.',
          everydayMeaning: 'More leftover push makes it accelerate faster — and getting lighter as fuel burns boosts speed even more!',
          workedExample: 'If leftover upward force is 100,000 N and the rocket weighs 10,000 kg, it accelerates at 10 m/s² (1 full g).',
          variables: [
            { symbol: 'F_net', meaning: 'Leftover upward push (Thrust − Weight − Drag)', unit: 'N' },
            { symbol: 'm', meaning: 'Current rocket weight (empty + remaining fuel)', unit: 'kg' },
            { symbol: 'a', meaning: 'Upward speedup (acceleration)', unit: 'm/s²' },
          ],
        },
        {
          formula: 'TWR = Thrust / Weight',
          title: 'Liftoff Power Ratio',
          plainPurpose: 'Quick yes-or-no check: can your rocket actually lift off?',
          everydayMeaning: 'Above 1.0 means it rises! Below 1.0 means gravity wins and keeps it stuck on the pad.',
          workedExample: 'If Thrust is 200 kN and Weight is 100 kN, TWR = 2.0 — it leaps off the pad fast.',
          variables: [
            { symbol: 'TWR', meaning: 'Liftoff ratio (must be above 1.0)', unit: 'ratio' },
            { symbol: 'Thrust', meaning: 'Engine upward push', unit: 'N or kN' },
            { symbol: 'Weight', meaning: 'Total gravity pull on the rocket', unit: 'N or kN' },
          ],
        },
      ],
      realWorld: [
        'Real space rockets drop empty fuel tanks mid-flight (called staging) so engines do not waste energy lifting dead weight.',
        'The hardest wind resistance happens around 12–15 km high — engineers call that moment Max-Q.',
      ],
      modelLimitations:
        'This launch flies straight upward to measure height. Real satellites also curve sideways super fast (~28,000 km/h) so they stay in orbit around Earth.',
    },
    glossary: [
      { term: 'Thrust', definition: 'The upward pushing force made by hot gas blasting out the rocket engine.' },
      { term: 'TWR', definition: 'Thrust-to-Weight Ratio. Must be bigger than 1.0 or the rocket cannot leave the pad.' },
      { term: 'Kármán Line', definition: 'The famous 100 km (62 mile) altitude where outer space officially begins.' },
      { term: 'Max-Q', definition: 'The point during climb when rushing air pushes hardest against the rocket.' },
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
      'Push blocks across ice, steel, wood, or concrete and tilt the ramp to see gravity, friction, and motion arrows fight it out.',
    objective:
      'See how pushes, surface grip (friction), and ramp slope decide whether a block stays stuck or starts sliding faster and faster.',
    equipment: [
      'Tiltable Ramp Track (0°–45°)',
      'Swappable Surfaces (Ice, Steel, Wood, Concrete)',
      'Adjustable Weight Blocks',
      'Live Force Arrows & Speed/Distance Graphs',
    ],
    safetyNotes: [
      'A padded bumper stops the block safely at the end of the 20-meter track.',
    ],
    steps: [
      {
        id: 'f-1',
        title: 'Beat Friction on Flat Ground',
        instruction: 'Keep Ramp Angle at 0°, pick Wood, and slowly raise Applied Push until the block breaks loose and slides.',
        lookFor: 'The block stays completely frozen until your push arrow becomes longer than the grip (friction) arrow.',
        whyItMatters: 'Every day, static friction keeps chairs, phones, and parked cars from slipping around on their own.',
        hint: 'Raise the Applied Force slider step by step until Net Force climbs above zero.',
      },
      {
        id: 'f-2',
        title: 'Slide Down an Icy Hill',
        instruction: 'Set Applied Push to 0 N, pick Ice, tilt the ramp to 25°, and press Release.',
        lookFor: 'The speed-vs-time graph climbs in a crisp straight diagonal line because the block gains steady speed every second!',
        whyItMatters: 'A slippery hill leaves almost nothing slowing gravity down.',
        hint: 'Select Ice from the surface picker and tilt the angle slider to 25°.',
      },
      {
        id: 'f-3',
        title: 'Compare Sticky vs. Slippery',
        instruction: 'Test the exact same 20° slope on rough Concrete versus smooth Steel.',
        lookFor: 'On concrete, friction completely holds the block still. On steel, it zooms right down!',
        whyItMatters: 'The exact same hill behaves totally differently depending on surface grip.',
        hint: 'Switch between Concrete and Steel at 20° and compare their force arrows.',
      },
    ],
    educational: {
      beforeYouBegin:
        'Imagine sliding a heavy box across a living-room carpet versus across a frozen ice rink. The box did not change — only the grip between the bottom of the box and the floor changed!',
      controlsGuide: [
        { name: 'Surface Picker', whatItDoes: 'Swaps the track between super-slippery Ice, Steel, Wood, or grippy Concrete.' },
        { name: 'Ramp Angle (°)', whatItDoes: 'Tilts the track steeper so gravity pulls harder downhill.' },
        { name: 'Block Mass (kg)', whatItDoes: 'Makes the sliding block lighter or heavier.' },
        { name: 'Applied Force (N)', whatItDoes: 'Gives the block an extra push forward or backward.' },
      ],
      investigating:
        'How gravity, surface grip (friction), and your own push combine to keep something still or make it speed up.',
      principle:
        'Objects keep doing what they are doing unless unbalanced forces push them to change (Newton’s First Law). On a tilted ramp, steeper angles pull harder downhill while pressing less tightly against the floor.',
      variables:
        'Block Mass (kg), Ramp Angle (°), Floor Grip / Friction (μ), and Extra Push Force (N).',
      observe:
        'Compare the colored force arrows directly on the block and watch Distance, Speed, and Acceleration graphs update together.',
      whyItHappens:
        'Friction always fights against sliding. Tilting the ramp gives gravity a bigger downhill pull and slightly reduces how hard the block squeezes into the surface — once gravity beats friction, off it goes!',
      didYouKnow:
        'Curling stones glide smoothly for huge distances because a tiny melting film of water makes ice friction close to zero!',
      tryThis: [
        'Find the exact ramp angle where a wooden block finally starts to slip without any extra push.',
        'Double the block’s weight on ice — notice if it changes how fast it slides!',
      ],
      equations: [
        {
          formula: 'F_net = F_push + F_slope − F_friction',
          title: 'Total Leftover Force',
          plainPurpose: 'Adds up all downhill pushes and subtracts the backward grip of friction.',
          everydayMeaning: 'It is a tug-of-war! If the forward pull wins, the block slides; if friction holds steady, nothing moves.',
          workedExample: 'If downhill pull is 50 N and friction pushes back with 20 N, the leftover Net Force is 30 N forward.',
          variables: [
            { symbol: 'F_net', meaning: 'Winning leftover force along the track', unit: 'N' },
            { symbol: 'F_slope', meaning: 'Downhill part of gravity', unit: 'N' },
            { symbol: 'F_friction', meaning: 'Backward surface grip slowing it down', unit: 'N' },
          ],
        },
        {
          formula: 'a = F_net / m',
          title: 'How Fast Speed Changes',
          plainPurpose: 'Calculates acceleration from the winning leftover force.',
          everydayMeaning: 'A bigger push speeds up a block faster; a heavier block resists speeding up.',
          workedExample: 'With 30 N leftover force on a 10 kg block, acceleration is 30 ÷ 10 = 3.0 m/s².',
          variables: [
            { symbol: 'a', meaning: 'How quickly speed increases', unit: 'm/s²' },
            { symbol: 'F_net', meaning: 'Winning leftover force', unit: 'N' },
            { symbol: 'm', meaning: 'Mass of the block', unit: 'kg' },
          ],
        },
      ],
      realWorld: [
        'Grippy rubber car tires keep wheels from skidding when braking down steep rainy hills.',
        'Skateboard ramps use smooth angles so gravity builds fun downhill speed cleanly.',
      ],
      modelLimitations:
        'Treats friction as one steady number and keeps the block flat so it never flips or tumbles.',
    },
    glossary: [
      { term: 'Friction', definition: 'The rubbing grip between two touching surfaces that slows down sliding.' },
      { term: 'Net Force', definition: 'The winning leftover force after all opposing pushes and pulls cancel out.' },
      { term: 'Normal Force', definition: 'The upward push a floor gives back to hold up anything sitting on it.' },
      { term: 'Acceleration', definition: 'How quickly an object speeds up, slows down, or changes direction.' },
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
      'Spin a 3D DNA twisted ladder, snap matching base letters together (A–T, C–G), and predict glowing offspring traits with a Punnett square.',
    objective:
      'Learn the 4-letter DNA matching rule and see how parents pass trait combinations down to their children.',
    equipment: [
      '3D Rotating DNA Helix',
      '4-Letter Base Sequencer (A, T, C, G)',
      'Trait Probability Punnett Square',
      'Glowing Sea-Critter Preview',
    ],
    safetyNotes: [
      'All breeding tests use friendly fictional glowing ocean critters to show how inheritance works.',
    ],
    steps: [
      {
        id: 'd-1',
        title: 'Explore the 3D DNA Ladder',
        instruction: 'Drag directly on the 3D model to spin the twisted ladder and peek closely at the colorful rungs.',
        lookFor: 'Two twisting side rails linked together by matching pairs of colored bars across the middle.',
        whyItMatters: 'This twisted shape packs tons of life instructions safely inside tiny cells.',
        hint: 'Click and drag right on the 3D DNA canvas to rotate it from any angle.',
      },
      {
        id: 'd-2',
        title: 'Match the Secret DNA Code',
        instruction: 'In the Sequencer, lock at least 6 matching base letters onto the opposite strand.',
        lookFor: 'Every correct match lights up! Remember: A always pairs with T, and C always pairs with G.',
        whyItMatters: 'Your cells use this exact matching trick to copy DNA cleanly every single time you grow.',
        hint: 'Think "Apples in the Tree" (A–T) and "Cars in the Garage" (C–G).',
      },
      {
        id: 'd-3',
        title: 'Predict Baby Traits (Bb × Bb)',
        instruction: 'Set BOTH Parent 1 and Parent 2 to "Bb" in the Punnett square and inspect the four boxes.',
        lookFor: 'Out of 4 squares, 3 glow (BB, Bb, Bb) and 1 does not glow (bb) — a classic 3-to-1 ratio!',
        whyItMatters: 'Even two glowing parents can have a non-glowing baby if both carry a hidden recessive letter.',
        hint: 'Pick "Bb" for Parent 1 and Parent 2 to reveal 25% BB, 50% Bb, and 25% bb.',
      },
    ],
    educational: {
      beforeYouBegin:
        'Imagine DNA as a giant instruction cookbook written using an alphabet of just 4 letters: A, T, C, and G. Those four letters tell your body how to build everything from eye color to muscles!',
      controlsGuide: [
        { name: '3D Orbit & Spin', whatItDoes: 'Drag on the DNA model to rotate around it, or tweak the spin speed.' },
        { name: 'Base Pair Buttons (A/T/C/G)', whatItDoes: 'Lets you snap the right partner letter onto the open DNA strand.' },
        { name: 'Parent 1 & Parent 2', whatItDoes: 'Chooses which letter pair (BB, Bb, or bb) each parent carries.' },
        { name: 'Punnett Square', whatItDoes: 'Shows every possible letter combo the baby can inherit.' },
      ],
      investigating:
        'How DNA locks together like puzzle pieces and how parents pass traits down to the next generation.',
      principle:
        'DNA pairs always follow one strict lock-and-key rule: A pairs only with T, and C pairs only with G. When living things have babies, each parent passes down one copy of every gene.',
      variables:
        'DNA Sequence Letters (A, T, C, G), Parent 1 Letters, Parent 2 Letters, and Spin Speed.',
      observe:
        'Watch your matched rungs light up across the helix and check the live percentage breakdown in the Punnett square.',
      whyItHappens:
        'Dominant letters (capital B) act like a loud voice — if a baby gets even one capital B, the glowing trait shows up. Recessive letters (lowercase b) only show up when a baby gets two lowercase letters (bb).',
      didYouKnow:
        'If you stretched out the DNA coiled inside every single cell of your body and lined it end-to-end, it would reach all the way to Pluto and back — multiple times!',
      tryThis: [
        'Test a BB × bb cross — what chance does the baby have of glowing?',
        'Complete all 8 rungs in the Sequencer without making a mistake.',
      ],
      equations: [
        {
          formula: 'Bb × Bb → 25% BB · 50% Bb · 25% bb',
          title: 'Two-Carrier Trait Odds',
          plainPurpose: 'Shows the exact odds when both parents carry one dominant and one hidden trait.',
          everydayMeaning: 'Three out of four chances show the dominant trait, while one out of four reveals the hidden recessive trait!',
          workedExample: 'Out of 4 squares in the Punnett box, BB, Bb, and Bb glow (75%) — only bb does not glow (25%).',
          variables: [
            { symbol: 'BB', meaning: 'Two dominant letters (glows)', unit: '25%' },
            { symbol: 'Bb', meaning: 'One dominant + one hidden letter (glows)', unit: '50%' },
            { symbol: 'bb', meaning: 'Two recessive letters (does not glow)', unit: '25%' },
          ],
        },
      ],
      realWorld: [
        'DNA matching helps scientists trace family trees and solve mysteries with tiny samples.',
        'Doctors use trait squares to help families understand inherited health conditions.',
      ],
      modelLimitations:
        'This lab uses a clean one-gene trait rule. Many real human traits (like height and skin tone) come from dozens of genes working together.',
    },
    glossary: [
      { term: 'Double Helix', definition: 'The famous twisted-ladder shape of DNA holding your body’s instructions.' },
      { term: 'Base Pair', definition: 'Two matching DNA letters locked across the middle: A always pairs with T, C always pairs with G.' },
      { term: 'Genotype', definition: 'The hidden two-letter code an organism carries (like BB, Bb, or bb).' },
      { term: 'Phenotype', definition: 'The trait you can actually see on the outside (like glowing vs. not glowing).' },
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
