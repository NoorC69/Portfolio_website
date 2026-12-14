/* ==========================================================================
   SITE CONTENT  -  edit this file to change any text on the website.
   Photos & videos are NOT listed here: drop them in media/<category>/
   (see README.md). Project cards pick up media from the folder named in
   their `media` field.
   ========================================================================== */
window.SITE = {
  name: "Noordeep Cheema",
  role: "Aerospace Engineer",
  kicker: "Space systems · ISRU manufacturing · Ground segment",
  headline: "I build and test hardware for space, and the software that listens to it.",
  location: "Toronto, Ontario",
  email: "cheema.noordeep@gmail.com",
  linkedin: "https://www.linkedin.com/in/noordeep-cheema-3818751a3/",
  github: "",            // e.g. "https://github.com/your-username"  (hidden while empty)
  docs: {
    cv: "assets/docs/Noordeep_Cheema_CV.pdf",
    portfolio: "assets/docs/Noordeep_Cheema_Technical_Portfolio.pdf"
  },

  /* Labels for media folders (media/<folder>/). Unknown folders get a title-cased label. */
  categories: {
  cansat: "CanSat",
  capstone: "Capstone",
  metrocketry: "Rocketry",
  leadership: "Leadership",
  aeris: "AERIS",
  radiation: "Radiation Shielding",
  research_wind_tunnel: "Wind Tunnel Research",
  rheos: "Project Rheos"
},

  stats: [
    { value: "1st", label: "in Canada at the international CanSat competition (8th globally)" },
    { value: 30219, suffix: " ft", label: "Deimos two-stage apogee, Spaceport America 2024 (Mach 1.3)" },
    { value: 15, suffix: "%", label: "Earth-launched mass and power cut via DFM trade studies" },
    { value: 25, suffix: "%", label: "faster in-service stress analysis tool at Collins Aerospace" },
    { value: 95, prefix: ">", suffix: "%", label: "telemetry packet delivery on the CUSAR drone payload link" }
  ],

  about: {
    statement:
      "I want to help operators work reliably in the most extreme environments, from the lunar south pole to a launch rail. That means turning ambitious engineering concepts into flight-ready, field-tested hardware.",
    body: [
      "I'm a graduate aerospace engineer from Toronto Metropolitan University, working across structures, embedded systems and in-situ resource utilization (ISRU). My days run from FEA and CFD in ANSYS to firmware on STM32 boards to web-based ground stations that visualize flight data in real time.",
      "Outside the lab I lead the student aerospace community at TMU and help organize space events across Canada."
    ],
    facts: [
      ["Based in", "Toronto, Ontario"],
      ["Degree", "B.Eng Aerospace Engineering, TMU (2026)"],
      ["Now", "M.Eng, TMU (Fall 2026)"],
      ["Clearance", "Controlled Goods Program (CGP)"],
      ["Interested in", "Space systems engineering, hardware/software integration, stress & materials analysis"]
    ]
  },

  experience: [
    {
      dates: "07/2026 – Present",
      role: "Engineering / ISRU Intern (Returning)",
      org: "Space Copy Inc.",
      place: "Remote",
      points: [
        "Built the AERIS-R digital twin's interactive dashboard, unifying a physics validation layer (thermal RC-network, structural, kinematics/dynamics, extrusion rheology, power sequencing) with live process simulation.",
        "Engineered live PASS / FLAG / GAP verdicts against nozzle temperature, chamber ΔT margin and positioning accuracy across Earth, Antarctic and Lunar (Shackleton) conditions.",
        "Closed critical specification gaps for Big Rep 3D printer integration: mounting and torque tolerances, composite bed-adhesion parameters, thermal and positioning accuracy."
      ],
      tags: ["Digital twin", "ISRU", "Simulation", "Systems"]
    },
    {
      dates: "07/2025 – 06/2026",
      role: "Ground Station Lead",
      org: "TMU CanSat Team",
      place: "Toronto Metropolitan University",
      points: [
        "Architected a web-based ground control station in Python (Flask), Socket.IO and JavaScript for real-time telemetry visualization and command uplink.",
        "Developed the protocols that move sensor data between the STM32 CanSat payload and the ground station.",
        "Supported a 1st-place finish in Canada and 8th globally at the international competition in Virginia."
      ],
      tags: ["Flask", "Socket.IO", "XBee", "STM32"]
    },
    {
      dates: "05/2025 – 09/2025",
      role: "Engineering / ISRU Summer Intern",
      org: "Space Copy Inc.",
      place: "Remote",
      points: [
        "Co-led R&D of FDM and SLM additive manufacturing for space environments, tuning laser power, scan speed, layer height and extrusion temperature for density, accuracy and interlayer bonding.",
        "Developed ISRU fabrication workflows with simulated lunar regolith composites: material characterization, printability and mechanical validation.",
        "Ran design-for-manufacturing trade studies and environmental testing (thermal cycling, dimensional inspection, failure analysis), cutting Earth-launched mass and power by 15% and advancing subsystem maturity by 1–2 TRL levels."
      ],
      tags: ["FDM / SLM", "ISRU", "DFM", "Testing"]
    },
    {
      dates: "05/2024 – 09/2024",
      role: "Stress / ISE Summer Engineering Intern",
      org: "Collins Aerospace",
      place: "Oakville, ON",
      points: [
        "Validated NASTRAN beam models for CRJ700/900/1000 and DHC8-Q400 landing gear, with comparative analysis against SEAS200 for hard-landing incidents.",
        "Enhanced the in-house In-Service Engineering stress analysis tool (Visual Studio + VBA), cutting processing time by 25% using bi-weekly engineer feedback.",
        "Delivered an updated tool with validated models, refined methodology and full validation reports."
      ],
      tags: ["NASTRAN", "VBA", "Stress analysis"]
    },
    {
      dates: "09/2022 – 05/2025",
      role: "Aerostructures Lead",
      org: "MET Rocketry Club",
      place: "Toronto Metropolitan University",
      points: [
        "Contributed to the launch of Deimos, a two-stage rocket, at Spaceport America 2024: 30,219 ft and 446.89 m/s (Mach 1.3).",
        "Led FEA and CFD (ANSYS Mechanical / Fluent) on structural components, and worked on Aquilla, the two-stage rocket flown at Spaceport America 2025.",
        "Supported component design and stress calculations in SolidWorks and OpenRocket."
      ],
      tags: ["ANSYS", "FEA / CFD", "SolidWorks", "OpenRocket"]
    }
  ],

  education: [
    { dates: "Fall 2026 –", title: "M.Eng, Aerospace Engineering", org: "Toronto Metropolitan University", note: "Research direction: reaction-wheel microvibration and spacecraft pointing performance." },
    { dates: "Graduated 2026", title: "B.Eng, Aerospace Engineering", org: "Toronto Metropolitan University", note: "Space systems focus." }
  ],

  areas: {
    systems: "Space systems",
    software: "Software & avionics",
    structures: "Structures & analysis",
    isru: "ISRU & manufacturing",
    controls: "Controls"
  },

  projects: [
    {
      id: "cansat",
      title: "CanSat Ground Station",
      kicker: "TMU CanSat · 2025–2026",
      area: "software",
      featured: true,
      media: "cansat",
      summary: "End-to-end telemetry and command system, from the RF link to real-time visualization, behind a 1st-in-Canada / 8th-globally finish.",
      what: "Led ground station software for TMU's CanSat team, owning the full stack from radio link to live dashboard so the operations team could track the descent and run recovery without delay.",
      how: [
        "Flask + Socket.IO telemetry application handling live packet ingestion, parsing and display, with a 22-field CSV logging structure for full mission traceability.",
        "XBee DigiMesh at 900 MHz for the primary downlink; fixed nRF24L01 radio and PA+LNA power-supply issues on a secondary embedded link.",
        "Real-time 3D GPS visualization in Plotly, plus a simulation mode that validates the whole pipeline without hardware."
      ],
      results: [
        "Reliable, low-latency telemetry throughout the competition flight.",
        "An architecture that has been reused and extended across development cycles.",
        "1st place in Canada, 8th place globally."
      ],
      tags: ["Python", "Flask", "Socket.IO", "XBee", "Plotly", "STM32"]
    },
    {
      id: "aeris",
      title: "AERIS-R Digital Twin",
      kicker: "Space Copy · NASA LunaRecycle Challenge",
      area: "isru",
      featured: true,
      media: "aeris",
      summary: "An instrumented operator console for an ISRU additive-manufacturing platform, demonstrated to NASA.",
      what: "Part of the Space Copy team behind AERIS, an ISRU-based additive manufacturing platform. I built the digital twin's interactive dashboard that links physics validation to a live process simulation.",
      how: [
        "Physics layers for thermal RC-networks, structure, kinematics/dynamics, extrusion rheology and power sequencing feed one console.",
        "PASS / FLAG / GAP verdict logic against nozzle temperature, chamber ΔT margin and positioning accuracy for Earth, Antarctic and Lunar (Shackleton) conditions.",
        "Placeholder geometry and mock data replaced with real vendor CAD and JSON-driven machine / process-flow specs."
      ],
      results: [
        "A fully working, NASA-demonstrable simulation platform, presented at the NASA LunaRecycle Challenge Wave 1 final round.",
        "Also contributed robotic-arm code and hardware / mechanical integration at the demo site."
      ],
      tags: ["Digital twin", "ISRU", "JSON", "Systems engineering"]
    },
    {
      id: "capstone",
      title: "SOOS-1 GEO-DUDe",
      kicker: "Capstone · GEO satellite life extension",
      area: "systems",
      featured: true,
      media: "capstone",
      summary: "Hardware & flight software architecture for an autonomous servicer that restores station-keeping on a defunct GEO satellite.",
      what: "Developing the H&FS architecture for a servicer that rendezvouses with a defunct GEO satellite and installs an external attitude and orbit control module to restore its station-keeping.",
      how: [
        "System bus, avionics interfaces, payload integration and telemetry / data handling requirements.",
        "Mode-based ConOps covering rendezvous, proximity operations, capture and AOCS-module commissioning.",
        "FDIR logic, block diagrams and operational flowcharts for autonomous monitoring and safe actuator control."
      ],
      results: [
        "A unified flight-software framework for payload control, propulsion and module commissioning.",
        "Structured interfaces, telemetry monitoring and fault management for safe interaction with a non-cooperative target."
      ],
      tags: ["Flight software", "FDIR", "ConOps", "Avionics"]
    },
    {
      id: "rheos",
      title: "Project Rheos",
      kicker: "ACHIEVED Orbital 2026 · SGAC",
      area: "isru",
      media: "rheos",
      summary: "A microgravity experiment on magnetorheological fluid behaviour in ISRU-printed regolith-composite channels.",
      what: "Proposed and designed a microgravity experiment aligned with ACHIEVED Orbital payload-integration requirements, working with SGAC-affiliated researchers on science objectives and interfaces.",
      how: [
        "Led a six-person team and owned the Scope & Requirements document (26 traceable requirements).",
        "Modelled requirements, architecture, interfaces, behaviour and verification in SysML."
      ],
      results: ["Requirements baseline prepared for the first design review."],
      tags: ["SysML", "Microgravity", "MR fluids", "Requirements"]
    },
    {
      id: "shielding",
      title: "Regolith Radiation Shielding",
      kicker: "Undergraduate research · Dr. A. de Ruiter",
      area: "isru",
      media: "radiation",
      summary: "Modular 3D-printed shielding concepts from HDPE–regolith composites for lunar and Martian habitats.",
      what: "Designed shielding concepts from regolith-based composites, weighing hydrogen-rich polymers, mass efficiency and habitat-level manufacturability.",
      how: [
        "Tested 15 HDPE–regolith composites.",
        "Compared GEANT4 (1 GeV proton) and OLTARIS (full galactic cosmic-ray spectrum) simulations."
      ],
      results: [
        "A 50 cm panel reduced a 1 GeV proton's energy by roughly 4–7% (GEANT4); OLTARIS showed 7–10% dose reduction.",
        "Denser blends win on raw shielding, but 90% HDPE mixes win per kilogram, so 90% HDPE + 10% LMS-1 was selected."
      ],
      tags: ["GEANT4", "OLTARIS", "Composites", "ISRU"]
    },
    {
      id: "drone",
      title: "CUSAR Drone Payload",
      kicker: "Search & rescue · Fall 2025",
      area: "software",
      media: "drone",
      summary: "A modular drone payload with embedded multi-sensor telemetry and a dedicated 2.4 GHz link.",
      what: "Designed and integrated a payload for real-time UAV data exchange: synchronized sensor acquisition, command transmission and ground-side monitoring under flight constraints.",
      how: [
        "Embedded C++ firmware sampling sensors at 50–100 Hz with smoothing and dead-band filtering.",
        "nRF24L01+ over SPI at 250 kbps; RF parameters, power and task scheduling tuned through bench and flight tests."
      ],
      results: [
        ">95% telemetry packet delivery with smooth actuator response in sustained flight.",
        "RF traffic and payload power consumption cut by about 30%."
      ],
      tags: ["C++", "nRF24L01+", "SPI", "Embedded"]
    },
    {
      id: "rocketry",
      title: "MET Rocketry Structures",
      kicker: "Deimos · Phobos · Aquilla",
      area: "structures",
      media: "metrocketry",
      summary: "FEA and CFD for competition rockets launched at Spaceport America.",
      what: "Structural and aerodynamic analysis of airframe components to keep rockets intact from max thrust through supersonic flight.",
      how: [
        "ANSYS Mechanical FEA of the full Aquilla airframe and boat tail under Mach 3.0 and a 7,724 N peak thrust.",
        "ANSYS Fluent CFD on the subsonic one-stage Phobos (apogee 3,048 m), including a fin study with a grid-convergence check.",
        "A 3D-printed fin alignment jig for epoxying fin tabs, and a load-cell static thrust stand for O-class motor tests."
      ],
      results: [
        "Deimos reached 30,219 ft at Mach 1.3 at Spaceport America 2024.",
        "More mass-efficient material distribution and lower risk of in-flight failure."
      ],
      tags: ["ANSYS", "CFD", "FEA", "SolidWorks", "OpenRocket"]
    },
    {
      id: "collins",
      title: "Landing-Gear Stress Tooling",
      kicker: "Collins Aerospace · Summer 2024",
      area: "structures",
      media: "collins",
      summary: "NASTRAN beam-model validation and an upgraded in-service stress analysis tool.",
      what: "Validated NASTRAN beam models for regional-jet landing gear and folded them into the ISE tool engineers use to decide whether a part is fit to return to service after an incident.",
      how: [
        "Compared results against SEAS200 and refined methods with in-service stress engineers.",
        "Integrated the models into ISE Tool v2 with Visual Studio and VBA macros."
      ],
      results: [
        "Processing time cut by 25%, replacing much hand calculation in Excel.",
        "Faster, more reliable post-incident decisions, backed by validation reports."
      ],
      tags: ["NASTRAN", "VBA", "Validation"]
    },
    {
      id: "pid",
      title: "3-DOF Helicopter PID Control",
      kicker: "Controls · MATLAB / Simulink",
      area: "controls",
      media: "pid",
      summary: "PID tuning for elevation and travel dynamics against strict overshoot and settling requirements.",
      what: "Designed and tuned PID controllers for a 3-DOF helicopter to meet <5% overshoot and <12 s settling time, comparing three plant models.",
      how: [
        "Root locus and time-domain tuning in MATLAB SISOTOOL, then validation in Simulink and on the physical rig.",
        "Best-tuned vs. stock controllers compared on step response, controller voltage and flight data."
      ],
      results: [
        "Elevation 2 model: 1% overshoot, 7.35 s settling time, tracking a 24.25° command."
      ],
      tags: ["MATLAB", "Simulink", "PID", "Root locus"]
    },
    {
      id: "rotary",
      title: "Wind-Tunnel Rotary Table",
      kicker: "Undergraduate research assistant · 2023",
      area: "structures",
      media: "research_wind_tunnel",
      summary: "A modular, precision angle-of-attack table for airfoil testing.",
      what: "Redesigned the wind tunnel rotary system for precision, usability and durability, accommodating different airfoil configurations.",
      how: [
        "Modular top assembly: steel rod, MDF plate and a 3D-printed washer for smooth rotation.",
        "Adjustable base with aluminum struts, a CNC-machined plate and laser-etched angle markings; acrylic inserts keep the airflow clean."
      ],
      results: ["More accurate alignment, simpler setup and a more durable rig."],
      tags: ["CNC", "Laser etching", "SolidWorks", "Experimental aero"]
    },
    {
      id: "mars",
      title: "MARS Rocket Payload",
      kicker: "Team project · Summer 2025",
      area: "structures",
      media: "mars",
      summary: "A modular rocket payload plus a post-flight data analysis pipeline.",
      what: "Designed a payload that records acceleration, altitude and dynamic pressure, weighing mass, CG placement and vibration for flight stability.",
      how: [
        "Built post-flight processing and visualization workflows.",
        "Coordinated payload–vehicle interfaces with propulsion, avionics and recovery leads."
      ],
      results: ["A reusable payload and analysis workflow for flight data."],
      tags: ["Payload", "Flight data", "Systems integration"]
    }
  ],

  leadership: [
    {
      title: "President, ACU & CASI TMU",
      dates: "04/2025 – Present",
      text: "Run the Aerospace Course Union and the Canadian Aeronautics and Space Institute chapter: operations, event logistics, ANSYS / CATIA / MATLAB workshops, industry tours, the Beyond Earth conference and Women in Aerospace events.",
      media: "leadership"
    },
    {
      title: "Director of Large Events, SEDS Canada",
      text: "Led planning for the Canadian Space Conference and Space Apps Challenge, coordinating outreach, sponsorships and logistics with SGAC, CSA and industry partners."
    },
    {
      title: "Co-organizer, NCAC Space Generation Workshop",
      text: "Co-organized the 5th North & Central America Space Generation Workshop at the Canadian Space Agency for 150+ students and professionals, including sponsorship outreach and delegate resources."
    },
    {
      title: "NASA Working Group, Space Generation Congress",
      dates: "2026",
      text: "Delegate at the 24th Space Generation Congress ahead of the 77th IAC in Antalya, Türkiye."
    }
  ],

  awards: [
    { title: "Bombardier Design Award", date: "12/2025", text: "Top marks in Component Design & Material Selection and Aerospace Structural Design." },
    { title: "Aileen Clark Lambie Award", date: "12/2025", text: "For contributions to women in engineering at TMU's Faculty of Engineering and Architectural Science." }
  ],

  skills: [
    { group: "Programming", items: ["Python", "MATLAB", "C (STM32)", "C++", "C#", "FORTRAN", "Visual Basic", "JavaScript", "CSS", "Flask", "Git", "Linux"] },
    { group: "Embedded systems", items: ["STM32", "Ada/SPARK", "FMEA / FMECA", "SPI · I2C · UART", "PyQt5", "PyQtGraph"] },
    { group: "CAD & simulation", items: ["ANSYS (CFD, FEA)", "NASTRAN", "SolidWorks", "CATIA", "Fusion 360", "OpenRocket", "SysML"] },
    { group: "Space systems", items: ["ISRU additive manufacturing", "Digital twins", "Telemetry & ground segment", "FDIR", "Systems integration"] }
  ]
};
