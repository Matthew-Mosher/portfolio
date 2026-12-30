// Single source of truth for all portfolio copy, links, projects, and photo plates.
// Search for "TODO:" in this file to locate every placeholder or detail that needs confirmation.

export interface PhotoPlate {
  figure: string;
  src: string;
  alt: string;
  caption: string;
  isPlaceholder: boolean;
  /** Optional aspect ratio class hint (e.g. "aspect-[4/5]", "aspect-[16/10]"). */
  aspect?: string;
  /** Use "contain" for schematics, charts, and diagrams so nothing gets cropped. */
  fit?: "cover" | "contain";
  /** Optional frame background utility class (e.g. "bg-white", "bg-[#09090b]"). */
  bgClass?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectReportPdf {
  label: string;
  href: string;
  downloadName: string;
  sizeLabel: string;
}

export type ProjectTag =
  | "All"
  | "Hardware"
  | "ASIC/FPGA"
  | "PCB"
  | "Embedded"
  | "Systems";

export interface ProjectItem {
  id: string; // e.g., "PRJ-01"
  title: string;
  subtitle: string;
  year: string;
  tags: Exclude<ProjectTag, "All">[];
  stack: string[];
  summary: string;
  problem: string;
  architecture: string;
  implementation: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  links: ProjectLink[];
  reportPdf?: ProjectReportPdf;
  primaryPlate: PhotoPlate;
  gallery: PhotoPlate[];
  /** Optional inline note shown inside modal when fields contain TODO placeholders. */
  todoNote?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  subOrg?: string;
  subOrgParts?: { label: string; href?: string }[];
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  skills: string[];
  todoNote?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  coreCoursework: string[];
  note?: string;
}

export interface CourseworkGroup {
  group: string;
  courses: { code: string; title: string; focus: string }[];
}

export interface InterestItem {
  id: string;
  title: string;
  subtitle: string;
  note: string;
  plate: PhotoPlate;
  todoNote?: string;
}

export interface SkillDomain {
  domain: string;
  items: string[];
}

export const SITE_PROFILE = {
  name: "Matthew Mosher",
  focusLine: "ASIC Architecture, RTL Design & Embedded Systems",
  bio: "UC Santa Cruz Computer Engineering graduate (M.S. CSE, B.S. CE) who designed cryptographic hardware accelerators and parameterized Chisel/Scala RTL generators in the VAMA Lab. My work spans silicon design, high-speed multilayer PCBs, and embedded systems built for real world environments.",
  // TODO: Confirm current city/state and whether you want to list relocation availability.
  location: "Santa Cruz, CA",
  coordinates: "36.9914° N, 122.0583° W",
  // TODO: Update current status / target role wording if needed.
  status: "M.S. CSE Graduate · Seeking Hardware / ASIC / RTL Roles",
  focusAreas: ["ASIC / RTL Design", "Cryptographic Accelerators", "High-Speed PCBs", "Embedded Systems"],
  email: "contact@matthewmosher.dev",
  alternateEmail: "matthewtmosher22@gmail.com",
  phoneDisplay: "+1 949-537-6719",
  phoneHref: "tel:+19495376719",
  linkedinUrl: "https://www.linkedin.com/in/matthew-t-mosher/",
  linkedinHandle: "matthew-t-mosher",
  // TODO: Confirm personal GitHub profile URL (inferred from CHISEL-CORDIC repo link).
  githubUrl: "https://github.com/Mohound22",
  githubHandle: "Mohound22",
  labRepoUrl: "https://github.com/ucsc-vama/chisel-poseidon2",
  portrait: {
    figure: "FIG. 00.1",
    src: "/images/headshots/01-yosemite.jpg",
    alt: "Matthew Mosher smiling in Yosemite Valley with Yosemite Falls behind him",
    caption: "Yosemite Half Dome trip",
    isPlaceholder: false,
    aspect: "aspect-[3/4]",
  } satisfies PhotoPlate,
  portraitGallery: [
    {
      figure: "FIG. 00.1",
      src: "/images/headshots/01-yosemite.jpg",
      alt: "Matthew Mosher smiling in Yosemite Valley on the Half Dome trip",
      caption: "Yosemite Half Dome trip",
      isPlaceholder: false,
      aspect: "aspect-[3/4]",
    },
    {
      figure: "FIG. 00.2",
      src: "/images/headshots/02-vietnam.jpg",
      alt: "Matthew Mosher standing on limestone peaks on Cat Ba Island, Vietnam",
      caption: "Cat Ba Island, Vietnam",
      isPlaceholder: false,
      aspect: "aspect-[3/4]",
    },
    {
      figure: "FIG. 00.3",
      src: "/images/headshots/03-slacklining.jpg",
      alt: "Matthew Mosher slacklining in graduation gown after completing his M.S. at UC Santa Cruz",
      caption: "Slacklining after Master's graduation",
      isPlaceholder: false,
      aspect: "aspect-[3/4]",
    },
    {
      figure: "FIG. 00.4",
      src: "/images/headshots/04-domeland.jpg",
      alt: "Matthew Mosher backpacking in the Domeland Wilderness",
      caption: "Domeland Wilderness backpacking",
      isPlaceholder: false,
      aspect: "aspect-[3/4]",
    },
    {
      figure: "FIG. 00.5",
      src: "/images/headshots/05-freel-peak.jpg",
      alt: "Matthew Mosher smiling on the Freel Peak hike in Tahoe",
      caption: "Freel Peak hike in Tahoe",
      isPlaceholder: false,
      aspect: "aspect-[3/4]",
    },
    {
      figure: "FIG. 00.6",
      src: "/images/headshots/06-shasta.jpg",
      alt: "Matthew Mosher climbing Mount Shasta at sunrise",
      caption: "Climbing Shasta",
      isPlaceholder: false,
      aspect: "aspect-[3/4]",
    },
    {
      figure: "FIG. 00.7",
      src: "/images/headshots/07-sugar-pine.jpg",
      alt: "Matthew Mosher smelling the bark of a sugar pine tree on a hike",
      caption: "Smelling a sugar pine",
      isPlaceholder: false,
      aspect: "aspect-[3/4]",
    },
    {
      figure: "FIG. 00.8",
      src: "/images/headshots/08-placerville.jpg",
      alt: "Matthew Mosher celebrating Christmas in Placerville",
      caption: "Christmas in Placerville",
      isPlaceholder: false,
      aspect: "aspect-[3/4]",
    },
  ] satisfies PhotoPlate[],
};

export const NAV_ITEMS = [
  { id: "home", num: "01", label: "HOME" },
  { id: "resume", num: "02", label: "RESUME" },
  { id: "projects", num: "03", label: "PROJECTS" },
  { id: "experience", num: "04", label: "EXPERIENCE" },
  { id: "skills", num: "05", label: "SKILLS" },
  // TODO: Uncomment Interests nav item (and restore Contact to "07") when ready to publish.
  // { id: "interests", num: "06", label: "INTERESTS" },
  { id: "contact", num: "06", label: "CONTACT" },
] as const;

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    domain: "HDLs & Verification",
    items: [
      "Chisel",
      "Scala",
      "Verilog",
      // TODO: Confirm readiness for SystemVerilog and Formal Verification (noted in resume.tex comment).
      "SystemVerilog",
      "RTL Design",
      "Finite State Machines",
      "Pipelining",
      "Formal Verification",
      "Golden-Model Verification",
      "Automated Fuzzing",
      "VLSI",
    ],
  },
  {
    domain: "EDA & Bench Tools",
    items: [
      "Yosys",
      "OpenLane2",
      // TODO: Confirm readiness for OpenSTA and Ngspice (noted in resume.tex comment).
      "OpenSTA",
      "Ngspice",
      "RTL-to-GDSII",
      "gem5",
      "Altium Designer",
      "Oscilloscope",
      "Multimeter",
      "Spectrum Analyzer",
      "SolidWorks",
    ],
  },
  {
    domain: "Software & Platforms",
    items: [
      "C",
      "C++",
      "Python",
      "Rust (Reference Models)",
      "SageMath",
      "MATLAB",
      "Embedded Linux",
      "Windows",
      "TCP/UDP",
      "I2C",
      "Git",
    ],
  },
  {
    domain: "Fabrication & Lab",
    items: [
      "Multilayer PCB Layout",
      "SMT Reflow Soldering",
      "CNC Mill & Router",
      "Manual Lathe",
      "3D Printing",
      "Board Bring-Up",
    ],
  },
  {
    domain: "Leadership",
    items: [
      "Tau Beta Pi Engineering Honor Society (Treasurer, 2024–2026)",
      "UCSC Backpacking Club (Officer, 2024–2026)",
    ],
  },
];

export const PROJECT_TAGS: ProjectTag[] = [
  "All",
  "Hardware",
  "ASIC/FPGA",
  "PCB",
  "Embedded",
  "Systems",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "PRJ-01",
    title: "Parameterized Poseidon2 Hash Accelerator",
    subtitle:
      "M.S. project report — Designing a Poseidon2 Hardware Accelerator for Zero-Knowledge Proofs (advised by Prof. Scott Beamer & Prof. Jose Renau)",
    year: "2025–2026",
    tags: ["Hardware", "ASIC/FPGA"],
    stack: [
      "Chisel",
      "Scala",
      "OpenLane2",
      "Yosys",
      "SkyWater 130nm",
      "ASAP 7nm",
      "Rust",
      "SageMath",
    ],
    summary:
      "First open-source parameterized ASIC generator for Poseidon2 algebraic hashing, cutting total silicon area 20–25% and projecting 4.3×–24.6× CPU speedups on a 1 mm² ASAP 7nm die.",
    problem:
      "Zero-Knowledge Proof (ZKP) systems like STARKs rely on Merkle-tree hash commitments over prime finite fields. Traditional bitwise hashes (SHA) require thousands of arithmetic circuit constraints per execution, inflating proving times. Algebraic hashes like Poseidon2 keep constraints minimal but depend on heavy modular multiplication that bottlenecks standard CPUs.",
    architecture:
      "Supports both sponge (rate r, capacity c) and compression constructions across configurable state sizes (t = 3–16), prime widths (32, 64, and 256 bits), and S-box exponents α ∈ {5, 7}. Built a standalone modular arithmetic library (modarith, adapting primitives from UCSC VAMA's Buntterfly NTT project) exposing standardized interfaces for pipelined Karatsuba multipliers (optimal 32-bit base split), Comba multipliers, carry-save modular adders/subtractors, pipelined Barrett reducers, and Montgomery (REDC) reducers.",
    implementation:
      "A 5-state FSM (sIdle, sLoad, sPump, sWaitMix, sDone) time-multiplexes a single constant adder, S-box, and partial mixer across full (R_f) and partial (R_p) rounds. Inside the S-box, one deeply pipelined modular multiplier loops back x² → x⁴ → x⁵ (or x⁷) without stalling common configurations, backed by a custom SRAM RAMPipe delay buffer. Implemented a multiplier-free block-circulant MDS full mixer (cutting complexity from O(t²) to O(t)) and a novel overlapped partial mixer that accumulates bypassed elements (v₁…vₜ₋₁) and computes weights while v₀ traverses the S-box. Modified HorizenLabs' SageMath scripts to emit structured Scala Poseidon2Params objects and automated regression sweeps via FullTest.py (ChiselTest unit tests, fuzzing, and golden-model parity).",
    outcome:
      "Reduced isolated S-box area to an average of 38% of the unoptimized baseline (62% cut; range 33.0%–41.3%) and full-hash area by 20% on average (11% at 32-bit, 24% at 64-bit, 25% at 256-bit; up to 28.14% at 256-bit, t = 4). Overlapped partial mixing cuts total cycles by ~5% on average (up to ~8.5% at t = 16) with zero area penalty. Synthesized and routed in OpenLane2/Yosys on SkyWater 130nm up to 77 MHz. Against HorizenLabs' Rust baseline on an AMD Ryzen 7 3700X (64-bit: 2.2962 μs / 435.5 kH/s; 256-bit: 21.9090 μs / 45.6 kH/s), scaling ~70× in area and ~9–10.4× in frequency to a 1 mm² multi-instance ASAP 7nm die projects 10,700 kH/s (24.565× speedup) at 64-bit and 199 kH/s (4.349× speedup) at 256-bit. Proposed commutative constant-folding future work (computing x·d alongside x·x) projects up to 25% additional latency reduction.",
    metrics: [
      { label: "Total Area Cut", value: "20% avg (up to 28%)" },
      { label: "Isolated S-Box", value: "−62% (0.38× ratio)" },
      { label: "Sky130 Peak Fmax", value: "77 MHz" },
      { label: "1 mm² ASAP7 Speedup", value: "4.3× – 24.6× vs CPU" },
    ],
    links: [
      { label: "GitHub Repo", href: "https://github.com/ucsc-vama/chisel-poseidon2" },
      {
        label: "Google Drive Mirror",
        href: "https://drive.google.com/file/d/1VEyJwqVh3bU4JWhOa0TZIdl-Iu017Cb8/view",
      },
    ],
    reportPdf: {
      label: "Poseidon2 M.S. Project Report",
      href: "/docs/poseidon2-report.pdf",
      downloadName: "Matthew_Mosher_Poseidon2_Report.pdf",
      sizeLabel: "2.5 MB",
    },
    primaryPlate: {
      figure: "FIG. 01.A",
      src: "/images/projects/poseidon2-poster.png",
      alt: "Deep pine monograph overview poster for the Poseidon2 Hash Accelerator",
      caption: "Poseidon2 ASIC overview — key PPA/speedup metrics and time-multiplexed pipeline summary.",
      isPlaceholder: false,
      fit: "cover",
    },
    gallery: [
      {
        figure: "FIG. 01.A",
        src: "/images/projects/poseidon2-poster.png",
        alt: "Deep pine monograph overview poster for the Poseidon2 Hash Accelerator",
        caption: "Overview poster highlighting time-multiplexed S-box, overlapped mixing, Sky130 Fmax, and ASAP7 speedup.",
        isPlaceholder: false,
        fit: "cover",
      },
      {
        figure: "FIG. 01.B",
        src: "/images/projects/poseidon2-architecture.png",
        alt: "Top-level time-multiplexed Poseidon2 hardware accelerator datapath",
        caption: "Top-level datapath: single shared constant adder, S-box, and partial/full mixing layers.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
      {
        figure: "FIG. 01.C",
        src: "/images/projects/poseidon2-datapath.png",
        alt: "Overlapped partial mixing layer datapath diagram",
        caption: "Novel overlapped partial mixing layer hiding modular multiply/add latency behind the S-box.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
      {
        figure: "FIG. 01.D",
        src: "/images/projects/poseidon2-fsm.png",
        alt: "Five-state finite state machine diagram for Poseidon2 control",
        caption: "Five-state control FSM (sIdle → sLoad → sPump → sWaitMix → sDone).",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
      {
        figure: "FIG. 01.E",
        src: "/images/projects/poseidon2-area.png",
        alt: "State size vs routed silicon area plot on SkyWater 130nm",
        caption: "SkyWater 130nm routed area vs. state size across 32-, 64-, and 256-bit primes.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
      {
        figure: "FIG. 01.F",
        src: "/images/projects/poseidon2-fmax.png",
        alt: "State size vs maximum clock frequency plot on SkyWater 130nm",
        caption: "SkyWater 130nm Fmax vs. state size, reaching up to 77 MHz at 32-bit, t = 2.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
      {
        figure: "FIG. 01.G",
        src: "/images/projects/poseidon2-cycles-saved.png",
        alt: "Percent clock cycles saved vs state size by overlapped partial mixing",
        caption: "Cycles saved by overlapped partial mixing (~5% avg, climbing to ~8.5% at t = 16).",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
    ],
  },
  {
    id: "PRJ-02",
    title: "Parameterized CORDIC Coprocessor",
    subtitle: "Multiplierless fixed-point hardware generator for FPGA & ASIC DSP (CSE 228A)",
    year: "2025",
    tags: ["Hardware", "ASIC/FPGA"],
    stack: ["Chisel", "Scala", "sbt", "RTL Design", "Fixed-Point Arithmetic"],
    summary:
      "Unified 3-layer Chisel/Scala CORDIC generator supporting 8 circular, hyperbolic, and linear modes with compile-time logic pruning and zero-cost gain pre-scaling.",
    problem:
      "FPGA and ASIC DSP pipelines often require trigonometric, hyperbolic, and transcendental math without spending scarce silicon area or DSP slices on full hardware multipliers.",
    architecture:
      "Built across three modular layers: pure Scala iterative behavioral golden models, standalone Chisel modules per geometry (trigCHISEL, hyperCHISEL, linearCHISEL), and a unified synthesizable CORDICcore with a central FSM and decoupled ready/valid I/O. Covers Circular (gain K = 1.64676, |z| < π/2, ~1 bit/cycle), Hyperbolic (K = 0.82815, |z| < 1.118, ~0.95 bits/cycle), and Linear (no gain, |z| < 2, ~1 bit/cycle) coordinate systems.",
    implementation:
      "Replaces explicit multiplication with iterative shift-and-add vector rotations over internal x, y, and z registers using an Arctan LUT indexed by cycle counter. Exposes compile-time parameters for width, integerBits, cycleCount, gainCorrection, includeLinear, and includeHyperbolic — pruning unused geometries during elaboration. Pre-scales initial values for Sin/Cos and Sinh/Cosh at zero extra hardware cost, instantiating a post-iteration multiplier only when vector magnitude normalization is requested.",
    outcome:
      "Implements 8 operating modes (TrigSinCos, TrigArctanMagnitude, LinearMultiply, LinearDivide, HyperSinhCosh, HyperAtanhMagnitude, Exponential, NaturalLog). Verified across a three-tier sbt test suite: ScalaModelIterableTest, ChiselVsScalaModelTests hardware-vs-software equivalence checking, and CORDICcoreTester covering all modes plus edge cases like zero inputs and special angles.",
    metrics: [
      { label: "Operating Modes", value: "8 (3 Geometries)" },
      { label: "Circular Gain K", value: "1.64676 (|z| < π/2)" },
      { label: "Hyperbolic Gain K", value: "0.82815 (|z| < 1.118)" },
      { label: "Precision Rate", value: "~0.95–1 bit / cycle" },
    ],
    links: [
      { label: "GitHub Repo", href: "https://github.com/Mohound22/CHISEL-CORDIC" },
    ],
    reportPdf: {
      label: "CORDIC Presentation Deck",
      href: "/docs/cordic-presentation.pdf",
      downloadName: "Matthew_Mosher_CORDIC_Presentation.pdf",
      sizeLabel: "3.3 MB",
    },
    primaryPlate: {
      figure: "FIG. 02.A",
      src: "/images/projects/cordic-3geometries.png",
      alt: "Circular, hyperbolic, and linear CORDIC geometry plots, equations, and convergence bounds",
      caption: "Circular, hyperbolic, and linear CORDIC vector plots with recurrence equations, gains, and precision rates.",
      isPlaceholder: false,
      fit: "contain",
      bgClass: "bg-[#052915]",
    },
    gallery: [
      {
        figure: "FIG. 02.A",
        src: "/images/projects/cordic-3geometries.png",
        alt: "Circular, hyperbolic, and linear CORDIC geometry plots, equations, and convergence bounds",
        caption: "The three CORDIC geometries: circular, hyperbolic, and linear rotations with constraints and gain factors.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-[#052915]",
      },
      {
        figure: "FIG. 02.B",
        src: "/images/placeholders/prj-02-cordic.svg",
        alt: "Unified CORDIC core simplified datapath diagram",
        caption: "Simplified datapath showing X/Y/Z registers, barrel shifter, adder/subtractor, cycle counter, and Arctan LUT.",
        isPlaceholder: false,
        fit: "cover",
      },
    ],
  },
  {
    id: "PRJ-03",
    title: "Slugmarine — Remote Operated Submersible Kit",
    subtitle: "3D-printable 20 m-rated ROV maker kit (w/ J. Tarango, A. Sohi, D. Huey, J. Chop)",
    year: "2025",
    tags: ["Embedded", "Systems", "Hardware"],
    stack: [
      "C",
      "C++",
      "Raspberry Pi 4",
      "Boost.Asio",
      "OpenCV",
      "Qt6",
      "SDL3",
      "I2C / PWM",
      "CAD / 3D Printing",
    ],
    summary:
      "Co-engineered a modular, low-cost underwater ROV rated to 20 m with live 90 fps VGA streaming, surface buoy Wi-Fi AP, and custom Qt6 shore control station.",
    problem:
      "Underwater exploration platforms for students, researchers, and hobbyists are typically cost-prohibitive and hard to service. Our team set out to design an affordable, repairable, 3D-printable ROV Maker Kit following NSPE sustainability and ocean-safety ethics.",
    architecture:
      "Dual Raspberry Pi 4 architecture linking a tethered underwater ROV to a floating surface buoy via Cat6 Ethernet. The buoy design operates as an independent Wi-Fi AP with a motorized worm-gear winch and rotary encoder to manage tether tension. The full kit specification integrates a PISQUEEN UG500 brushless thruster, 4 servo-actuated fins, 717-lm Cree XLamp XHP35 LED, 5MP OV5647 camera, BNO-055 9-axis IMU, ultrasonic distance sensor, barometer, and salinity sensor — housed inside a 5 × 5 × 12 in printable chassis with captive O-rings, removable board trays, quick-release latches, and ballast tanks. While core propulsion, sealing, and live streaming were built and tested, much of the broader kit architecture (such as automated return-to-shore, additional sensors, and modular kit tiers) was designed theoretically and documented in the design report.",
    implementation:
      "Multi-threaded C/C++ networking pipeline (Boost.Asio + OpenCV) sends compressed video frames over TCP to the buoy, which relays UDP video at 90 fps (VGA) to the shore client while forwarding controls and telemetry over TCP. Shore-side GUI built in Qt6 Widgets (live video, compass heading, temperature, depth, recall alerts) with SDL3 gamepad/keyboard input. Interfaced hardware via WiringPi (I2C) and pigpio (>3 kHz PWM to prevent LED flicker in camera frames), plus mineral-oil-filled waterproofed servos.",
    outcome:
      "Validated the core functional prototype via bench, pressure, submersion, and pool trials confirming watertight integrity, neutral buoyancy, real-time underwater video streaming, and full actuator responsiveness. Measured BNO-055 accuracy at 1° heading and 4° roll, and documented remaining theoretical kit features (autonomous return-to-shore, expanded environmental sensors, production kit tiers) alongside mechanical revisions including Ethernet strain relief, +0.03 in print hole clearance, and 100% infill on convex hull joints.",
    metrics: [
      { label: "Depth Rating", value: "20 meters" },
      { label: "Video Stream", value: "90 fps VGA (UDP)" },
      { label: "Chassis Size", value: "5 × 5 × 12 in" },
      { label: "IMU Accuracy", value: "1° heading · 4° roll" },
    ],
    links: [
      {
        label: "Project Poster PDF",
        href: "/docs/slugmarine-poster.pdf",
      },
    ],
    reportPdf: {
      label: "Slugmarine Design Document",
      href: "/docs/slugmarine-report.pdf",
      downloadName: "Matthew_Mosher_Slugmarine_Report.pdf",
      sizeLabel: "14.8 MB",
    },
    primaryPlate: {
      figure: "FIG. 03.A",
      src: "/images/projects/slugmarine-underwater.jpg",
      alt: "Slugmarine 3D-printed underwater ROV prototype during live pool submersion testing",
      caption: "Live pool submersion test confirming watertight sealing, neutral buoyancy, and fin/thruster control.",
      isPlaceholder: false,
      fit: "cover",
    },
    gallery: [
      {
        figure: "FIG. 03.A",
        src: "/images/projects/slugmarine-underwater.jpg",
        alt: "Slugmarine 3D-printed underwater ROV prototype during live pool submersion testing",
        caption: "Live pool submersion test validating watertight O-ring seals, tether strain relief, and trim ballast.",
        isPlaceholder: false,
        fit: "cover",
      },
      {
        figure: "FIG. 03.B",
        src: "/images/projects/slugmarine-system.png",
        alt: "CAD cutaway overview of Slugmarine ROV, electronics sleds, and surface buoy winch",
        caption: "System cutaway: dual-Pi architecture, removable electronics sleds, ballast tanks, and buoy winch.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
      {
        figure: "FIG. 03.C",
        src: "/images/projects/slugmarine-exploded.png",
        alt: "Exploded mechanical CAD assembly of Slugmarine ROV chassis",
        caption: "Exploded DFMA assembly: nosecone, O-rings, quick-release latches, board trays, and fin tailpiece.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-[#dce3ec]",
      },
      {
        figure: "FIG. 03.D",
        src: "/images/projects/slugmarine-wiring.png",
        alt: "Slugmarine Raspberry Pi 4 electrical wiring diagram",
        caption: "Final wiring diagram: 12 V supply, 5 V buck, IMU, barometer, ultrasonic, camera, LED, ESC, and 4 servos.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
      {
        figure: "FIG. 03.E",
        src: "/images/projects/slugmarine-gui.jpg",
        alt: "Shore control station GUI displaying live underwater video, temperature, and compass",
        caption: "Shore control GUI receiving live underwater video alongside temperature (37 °C) and heading (270.1°).",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-[#e8e8e8]",
      },
    ],
  },
  {
    id: "PRJ-04",
    title: "High-Speed Ground Bounce Test Board",
    subtitle: "Custom 2-layer PCB engineered to isolate parasitic inductance (ECE 173, w/ Devin Huey)",
    year: "June 2025",
    tags: ["Hardware", "PCB"],
    stack: [
      "2-Layer PCB",
      "Signal Integrity",
      "Analog/Digital",
      "SMT Soldering",
      "ECE 173",
    ],
    summary:
      "Designed, hand-soldered, and characterized a custom 2-layer test board using intentional serpentine ground routing to amplify and measure parasitic inductance.",
    problem:
      "When multiple digital IC outputs switch simultaneously into capacitive loads, rapid return-current surges through shared ground bondout and PCB trace inductance induce voltage spikes ('ground bounce') that corrupt logic thresholds and sensitive analog references.",
    architecture:
      "Accepts 7–20 Vrms AC/DC (>50 Hz; rated up to 50 V on the input stage, <10 mA nominal draw) via a full-bridge rectifier, three 470 μF smoothing capacitors, and a 5 V linear regulator (LM7805). Powers a 555 timer (100 kHz, 50% duty cycle clock), an RC-delayed inverter creating an active-low reset immediately after each rising clock edge, and a D flip-flop latching five outputs into capacitive loads simultaneously into a 50 Ω coaxial output.",
    implementation:
      "Tuned the RC delay network and flip-flop output capacitance on a through-hole breadboard baseline before laying out the 2-layer SMD PCB (`5559737A_Y51_250604`). Placed load capacitors directly beside flip-flop pins, widened input power traces, added a continuous bottom ground plane, and routed an intentionally serpentine ('windy') ground trace along the top edge to amplify return-path inductance. Integrated multimeter test points across the regulator and a 100 kHz clock jumper for bring-up.",
    outcome:
      "Quantified bondout + trace inductance from V_gb, transition time t, total capacitance C_t, and ΔV on a Keysight InfiniiVision DSOX3052G oscilloscope (50 Ω coax termination). The through-hole breadboard measured 50 mV over 20 ns across 765 pF (8.17 nH package bondout inductance, consistent with typical 2–10 nH specs), while the serpentine SMD PCB spiked to 3.02 V over 35 ns (710 nH total inductance) — dramatically demonstrating the impact of return-path trace geometry and informing mixed-signal plane isolation and multi-pin power distribution rules.",
    metrics: [
      { label: "Breadboard Spike", value: "50 mV / 20 ns" },
      { label: "Breadboard L", value: "8.17 nH" },
      { label: "SMD PCB Spike", value: "3.02 V / 35 ns" },
      { label: "Total PCB L", value: "710 nH" },
    ],
    links: [],
    reportPdf: {
      label: "Ground Bounce Spec & Lab Report",
      href: "/docs/ground-bounce-report.pdf",
      downloadName: "Matthew_Mosher_Ground_Bounce_Report.pdf",
      sizeLabel: "8.3 MB",
    },
    primaryPlate: {
      figure: "FIG. 04.A",
      src: "/images/projects/ground-bounce-pcb.jpg",
      alt: "Fabricated and hand-soldered 2-layer ground bounce test PCB",
      caption: "Fabricated & hand-soldered 2-layer PCB (rev 250604) with 50 Ω coax output, LM7805 regulator, and test jumpers.",
      isPlaceholder: false,
      fit: "cover",
    },
    gallery: [
      {
        figure: "FIG. 04.A",
        src: "/images/projects/ground-bounce-pcb.jpg",
        alt: "Fabricated and hand-soldered 2-layer ground bounce test PCB",
        caption: "Assembled 2-layer ground bounce board featuring full-bridge rectifier, LM7805 5 V regulator, and 50 Ω coax port.",
        isPlaceholder: false,
        fit: "cover",
      },
      {
        figure: "FIG. 04.B",
        src: "/images/projects/ground-bounce-scope.jpg",
        alt: "Keysight oscilloscope capture showing ground bounce voltage spike on yellow channel",
        caption: "Keysight DSOX3052G capture (June 11, 2025): periodic 100 kHz ground-bounce ringing (yellow) synced to clock (green).",
        isPlaceholder: false,
        fit: "cover",
      },
      {
        figure: "FIG. 04.C",
        src: "/images/projects/ground-bounce-layout.png",
        alt: "2-layer PCB layout showing intentionally serpentine ground return trace",
        caption: "PCB routing view highlighting the intentionally serpentine ('windy') top-edge ground trace that drives 710 nH inductance.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-black",
      },
      {
        figure: "FIG. 04.D",
        src: "/images/projects/ground-bounce-block.png",
        alt: "Simplified circuit block diagram for ground bounce board",
        caption: "System block diagram: AC/DC rectifier → 5 V regulator → 555 timer → RC-delayed inverter → D flip-flop → coax.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
    ],
  },
  {
    id: "PRJ-05",
    title: "MLOP Hardware Data Prefetcher in gem5",
    subtitle: "Multi-Lookahead Offset Prefetcher evaluation (CSE 220, w/ Marco Frank & Erik Chao)",
    year: "2025",
    tags: ["Systems", "Hardware"],
    stack: ["C++", "gem5", "Computer Architecture", "PARSEC", "NAS", "CSE 220"],
    summary:
      "Co-implemented a ~8.5 KB MLOP cache prefetcher in gem5, leading average IPC (+~2% over Stride, ~10% over no prefetch) with >40% miss coverage on all 14 benchmarks.",
    problem:
      "Single-offset hardware prefetchers such as Best Offset Prefetching (BOP) must trade miss coverage for timeliness, often missing useful prefetches across workloads with irregular or mixed spatial access strides.",
    architecture:
      "Parameterized C++ implementation budgeted to ~8.5 KB combining an Access Map Table (AMT, configurable amt_entries) storing base cache blocks + 64-bit bit-vectors with a 16-level per-offset lookahead scoring matrix. Evaluates offsets across multiple prediction distances to capture both urgent and deep spatial patterns.",
    implementation:
      "Every access invokes updateScoresWithAccess() to score candidate offsets across all 16 lookahead levels; every 500 accesses, selectBestOffsets() picks the top offset per lookahead, and calculatePrefetch() issues up to prefetch_degree (16) requests ordered from lookahead level 1 upward. Simulated on a 1 GHz single-core X86TimingSimpleCPU (64 KB L1D, 16 KB L1I, 256 KB L2, 512 MB DDR3-1600) across 7 PARSEC (Canneal, Streamcluster, Blackscholes, Bodytrack, Ferret, Fluidanimate, x264) and 7 NAS (BT, CG, DC, FT, IS, LU, MG) kernels.",
    outcome:
      "Achieved the highest average IPC (~10% gain over no prefetcher; ~2% above Stride) and highest average miss coverage (~60% avg, >40% minimum on every single workload), outperforming BOP and Bingo which produced zero useful prefetches on Blackscholes and x264. Ranked 2nd in prefetch accuracy (below BOP) while keeping unused-prefetch ratio under 50% across all workloads (where Bingo exceeded 50% on several). Sensitivity sweeps confirmed lookahead depth 16 is optimal and that eliminating the minimum score threshold improves IPC.",
    metrics: [
      { label: "Hardware Budget", value: "~8.5 KB" },
      { label: "Avg IPC Gain", value: "~10% (+2% vs Stride)" },
      { label: "Miss Coverage", value: "~60% avg (>40% min)" },
      { label: "Max Unused Ratio", value: "<50% across 14/14" },
    ],
    links: [],
    reportPdf: {
      label: "MLOP in gem5 Final Report",
      href: "/docs/mlop-report.pdf",
      downloadName: "Matthew_Mosher_MLOP_Report.pdf",
      sizeLabel: "0.7 MB",
    },
    primaryPlate: {
      figure: "FIG. 05.A",
      src: "/images/projects/mlop-ipc.png",
      alt: "IPC percent improvement over no prefetcher across 14 PARSEC and NAS workloads",
      caption: "IPC % improvement over baseline across 14 PARSEC & NAS workloads (MLOP leads average at ~10%).",
      isPlaceholder: false,
      fit: "contain",
      bgClass: "bg-white",
    },
    gallery: [
      {
        figure: "FIG. 05.A",
        src: "/images/projects/mlop-ipc.png",
        alt: "IPC percent improvement over no prefetcher across 14 PARSEC and NAS workloads",
        caption: "IPC % improvement vs. no prefetcher: MLOP tops average (~10%) and stays strong on Blackscholes & x264.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
      {
        figure: "FIG. 05.B",
        src: "/images/projects/mlop-coverage.png",
        alt: "Prefetch coverage comparison across all 14 PARSEC and NAS workloads",
        caption: "Prefetch coverage by workload: MLOP averages ~60% and never drops below 40%.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
      {
        figure: "FIG. 05.C",
        src: "/images/projects/mlop-sweeps.png",
        alt: "MLOP parameter sensitivity sweeps for lookahead depth, L2 size, threshold, and evaluation window",
        caption: "Sensitivity sweeps confirming lookahead depth = 16 and zero score threshold maximize IPC.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-white",
      },
    ],
    todoNote: "TODO: Add optional GitHub repository link if public.",
  },
  {
    id: "PRJ-06",
    title: "High-Speed FPGA–DDR3 Memory Interface PCB",
    subtitle: "Controlled-impedance 6-layer PCB routed in Altium Designer (ECE 173)",
    year: "2025",
    tags: ["Hardware", "PCB"],
    stack: [
      "Altium Designer",
      "6-Layer PCB",
      "DDR3",
      "Controlled Impedance",
      "Differential Pairs",
      "ECE 173",
    ],
    summary:
      "Routed a 6-layer FPGA-to-DDR3 SDRAM interface in Altium Designer with controlled-impedance stackup, dense BGA fan-out, differential pairs, and length-matched serpentine buses.",
    problem:
      "High-speed DDR3 memory interfaces enforce strict skew budgets, uninterrupted reference planes, and impedance-controlled differential routing to preserve signal integrity at fast edge rates.",
    architecture:
      "Six-layer stackup (Top / GND / SIG1 / SIG2 / PWR / Bottom) calculated in Altium Designer to satisfy controlled-impedance requirements between an FPGA BGA package and DDR3 SDRAM.",
    implementation:
      "Executed dense BGA escape/fan-out, symmetric differential pair routing, layer-grouped address/command and data buses, and tuned serpentine trace length matching across high-speed nets to meet DDR3 timing budgets.",
    outcome:
      "Passed full Design Rule Checks (DRC) with clean reference-plane coupling, balanced skew margins, and manufacturable SMT layout geometry.",
    metrics: [
      { label: "Layer Count", value: "6 Layers" },
      { label: "Tool", value: "Altium Designer" },
      { label: "Verification", value: "DRC Pass" },
      { label: "Interface", value: "FPGA ↔ DDR3" },
    ],
    links: [],
    primaryPlate: {
      figure: "FIG. 06.A",
      src: "/images/projects/fpga-ddr3-routing.png",
      alt: "Altium Designer 6-layer FPGA to DDR3 routing capture with BGA fan-out and serpentine length matching",
      caption: "Altium 6-layer FPGA–DDR3 layout showing dense BGA fan-out, differential pairs, and serpentine length matching.",
      isPlaceholder: false,
      fit: "contain",
      bgClass: "bg-black",
    },
    gallery: [
      {
        figure: "FIG. 06.A",
        src: "/images/projects/fpga-ddr3-routing.png",
        alt: "Altium Designer 6-layer FPGA to DDR3 routing capture with BGA fan-out and serpentine length matching",
        caption: "Controlled-impedance multilayer routing across Top/GND/SIG1/SIG2/PWR/Bottom meeting DDR3 skew budgets.",
        isPlaceholder: false,
        fit: "contain",
        bgClass: "bg-black",
      },
    ],
    todoNote: "TODO: Confirm exact FPGA/DDR3 part numbers and quarter if you want them listed.",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "EXP-01",
    role: "Graduate Student Researcher",
    organization: "UC Santa Cruz",
    subOrg: "VAMA Lab · Prof. Scott Beamer",
    subOrgParts: [
      { label: "VAMA Lab", href: "https://hsc.ucsc.edu/" },
      { label: " · " },
      { label: "Prof. Scott Beamer", href: "https://scottbeamer.net/" },
    ],
    period: "Sept 2025 – June 2026",
    location: "Santa Cruz, CA",
    summary:
      "Executed independent ASIC research under a Zero-Knowledge Proof hardware grant in the Vertical Architectures, Memories, and Algorithms (VAMA) Lab.",
    highlights: [
      "Audited a legacy Chisel Number Theoretic Transform (NTT) accelerator and surveyed SNARK/STARK proving bottlenecks, pivoting research focus to algebraic hashing (Poseidon2) to target high-impact CPU compute bottlenecks.",
      "Engineered a reusable, parameterized Chisel modular arithmetic library (modarith) and automated SageMath-to-Scala cryptographic constant generation scripts for rapid RTL design space exploration.",
      "Executed end-to-end ASIC methodology—from golden-model verification (Rust/Python/ChiselTest + randomized fuzzing) to physical RTL-to-GDSII PPA evaluation in OpenLane2/Yosys (SkyWater 130nm & ASAP 7nm scaling).",
      "Published and documented the parameterized generator translating academic cryptography into reproducible silicon-ready RTL.",
    ],
    skills: ["Chisel HDL", "Scala", "OpenLane2", "Yosys", "DSE / PPA", "Rust", "Python", "SageMath", "ZKP"],
  },
  {
    id: "EXP-02",
    role: "Engineering Aide & CNC Machinist",
    organization: "Lasergraphics Inc.",
    organizationUrl: "https://lasergraphics.com/",
    period: "Summers 2022, 2023, 2024",
    location: "Irvine, CA",
    summary:
      "Supported engineering and production teams across precision machining, part sourcing, and hardware kit assembly.",
    highlights: [
      "Fabricated custom mechanical components using CNC mills, CNC routers, manual lathes, and standard machine-shop tooling to support engineering prototypes and production.",
      "Sourced components from inventory and assembled complete, verified hardware kits staged for downstream production assembly.",
    ],
    skills: ["CNC Mill & Router", "Manual Lathe", "Mechanical Fabrication", "Kit Assembly"],
  },
  {
    id: "EXP-03",
    role: "Senior Maintenance Technician",
    organization: "UC Santa Cruz Housing",
    period: "School Term 2021 – 2025",
    location: "Santa Cruz, CA",
    summary:
      "Part-time campus facilities technician responsible for autonomous diagnostics, repairs, and onboarding new technicians.",
    highlights: [
      "Independently diagnosed and repaired electrical, mechanical, and plumbing issues across campus dorms and apartments under autonomous working conditions.",
      "Trained incoming student technicians on safety protocols, diagnostic tooling, and standard operating procedures.",
    ],
    skills: ["Electrical Diagnostics", "Mechanical Repair", "Training & Safety", "Autonomous Troubleshooting"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "EDU-01",
    degree: "M.S. in Computer Science and Engineering",
    institution: "University of California, Santa Cruz",
    period: "2025 – June 2026",
    gpa: "3.88",
    coreCoursework: [
      "Analysis of Algorithms",
      "Foundations of Modern Cryptography",
      "Computer Architecture",
      "Artificial Intelligence",
      "Embedded Operating System",
      "Modern Algorithmic Toolbox",
    ],
  },
  {
    id: "EDU-02",
    degree: "B.S. in Computer Engineering",
    institution: "University of California, Santa Cruz",
    period: "2021 – June 2025",
    gpa: "3.79",
    coreCoursework: [
      "ASIC Systems Design (Verilog)",
      "VLSI Digital System Design",
      "Agile Hardware Design (Chisel/Scala)",
      "High-Speed Digital Design",
      "Embedded System Design",
      "Analog Electronics",
      "Computer Architecture",
      "Logic Design",
    ],
  },
];

export const COURSEWORK_INDEX: CourseworkGroup[] = [
  {
    group: "Graduate Career (M.S. CSE)",
    courses: [
      { code: "CSE 201", title: "Analysis of Algorithms", focus: "Asymptotics, lower bounds, DP, graph flows, NP-completeness" },
      { code: "CSE 206C", title: "Foundations of Modern Cryptography", focus: "Symmetric/asymmetric crypto, hashes, MACs, PRG/PRF, proofs" },
      { code: "CSE 220", title: "Computer Architecture", focus: "Pipelining, superscalar CPUs, branch prediction, caches, memory" },
      { code: "CSE 240", title: "Artificial Intelligence", focus: "Search, planning, inference, reinforcement learning" },
      { code: "CSE 134", title: "Embedded Operating System", focus: "Kernel structure, drivers, I/O, filesystems, memory" },
      // TODO: Confirm clustering terms ('k-means, k-median, k-center') stripped from CVAgenticContext.txt.
      { code: "CSE 209A", title: "Modern Algorithmic Toolbox", focus: "Spectral graph theory, clustering, PAC learning, LP/SDP" },
    ],
  },
  {
    group: "Graduate Hardware Taken in B.S.",
    courses: [
      { code: "CSE 225", title: "Intro to ASIC Systems Design", focus: "Verilog RTL, large-scale ASIC/FPGA verification & frequency" },
      { code: "CSE 222A", title: "VLSI Digital System Design", focus: "FET physics, interconnect sim, variability, short-channel effects" },
      { code: "CSE 228A", title: "Agile Hardware Design", focus: "Iterative hardware design, Chisel, Scala, verification" },
    ],
  },
  {
    group: "Upper-Division Hardware, Circuits & Systems",
    courses: [
      { code: "ECE 173", title: "High-Speed Digital Design", focus: "SI/PI, transmission lines, Altium multilayer PCBs, ground bounce" },
      { code: "CSE 121", title: "Embedded System Design", focus: "MCUs, DMA, interrupts, bus interfacing, peripherals" },
      { code: "ECE 171", title: "Analog Electronics", focus: "Semiconductors, BJT/MOS, small-signal, op-amps, feedback" },
      { code: "ECE 103/L", title: "Signals and Systems", focus: "LTI systems, Fourier/Laplace transforms, spectrum analyzer" },
      { code: "ECE 101/L", title: "Electronic Circuits", focus: "Analog filters, amplifiers, network analysis, bench testing" },
      { code: "CSE 120", title: "Computer Architecture", focus: "Caches, virtual memory, MIMD/SIMD fundamentals" },
      { code: "CSE 100/L", title: "Logic Design & Lab", focus: "Boolean algebra, FSMs, TTL, oscilloscopes, programmable logic" },
      { code: "CSE 101", title: "Data Structures & Algorithms", focus: "C/C++ ADTs, trees, heaps, hash tables, graphs" },
      { code: "CSE 13S", title: "Computer Systems & C Programming", focus: "Memory, compile-link-execute toolchain, systems debugging" },
      { code: "CSE 12", title: "Computer Systems & Assembly", focus: "Assembly language, machine-level systems fundamentals" },
      { code: "CSE 185E", title: "Technical Writing for CSE", focus: "Scholarly research, disciplinary engineering communication" },
    ],
  },
  {
    group: "Mathematics & Physical Sciences",
    courses: [
      { code: "MATH 19B", title: "Calculus II", focus: "Integration, improper integrals, series, Taylor expansion" },
      { code: "AM 10", title: "Linear Algebra for Engineers", focus: "Matrices, eigenvalues, transformations, MATLAB" },
      { code: "AM 20", title: "Ordinary Differential Equations", focus: "ODE systems, Laplace transforms, phase-plane analysis" },
      { code: "AM 30", title: "Multivariate Calculus", focus: "Gradients, optimization, vector & surface integrals" },
      { code: "CSE 16", title: "Applied Discrete Mathematics", focus: "Sets, relations, functions, graph structures" },
      { code: "CSE 107", title: "Probability & Statistics", focus: "Stochastic processes, Poisson, Markov chains" },
      { code: "PHYS 5A/B/C", title: "Physics I–III + Labs (5L/M/N)", focus: "Mechanics, waves/optics/fluids, E&M & Maxwell's equations" },
    ],
  },
];

export const INTERESTS: InterestItem[] = [
  {
    id: "NOTE-01",
    title: "Backpacking & Wilderness Navigation",
    subtitle: "UCSC Backpacking Club Officer · 2024–2026",
    note: "Organizing multi-day backcountry trips, managing group gear and safety protocols, and teaching map-and-compass navigation so students stay self-reliant on the trail.",
    plate: {
      figure: "NOTE 01",
      // TODO: Replace with a real trail/backpacking photo at /public/images/backpacking.jpg
      src: "/images/placeholders/interest-backpacking.svg",
      alt: "Topographic contour trail placeholder for backpacking interest",
      caption: "Trail & topo field note — swap with backcountry photo (4:3).",
      isPlaceholder: true,
      aspect: "aspect-[4/3]",
    },
  },
  {
    id: "NOTE-02",
    title: "Machining, Making & Hands-On Fabrication",
    subtitle: "CNC · Lathe · 3D Printing · Soldering",
    note: "Bridging digital design with physical reality—from milling custom fixtures and turning parts on manual lathes to waterproofing 3D-printed housings and bringing up hand-soldered boards.",
    plate: {
      figure: "NOTE 02",
      // TODO: Replace with a CNC/shop or bench soldering photo at /public/images/machining.jpg
      src: "/images/placeholders/interest-machining.svg",
      alt: "Orthographic machined bracket placeholder for fabrication interest",
      caption: "Workshop plate — swap with CNC, lathe, or lab bench photo (4:3).",
      isPlaceholder: true,
      aspect: "aspect-[4/3]",
    },
  },
  {
    id: "NOTE-03",
    title: "Engineering Community & Mentorship",
    subtitle: "Tau Beta Pi Chapter Treasurer · 2024–2026",
    note: "Serving as Treasurer for UC Santa Cruz's engineering honor society chapter and supporting initiatives that help fellow students navigate academics and early engineering careers.",
    plate: {
      figure: "NOTE 03",
      // TODO: Replace with Tau Beta Pi / campus event photo at /public/images/tbp.jpg
      src: "/images/placeholders/interest-tbp.svg",
      alt: "Geometric truss emblem placeholder for Tau Beta Pi leadership",
      caption: "Chapter note — swap with Tau Beta Pi or campus photo (4:3).",
      isPlaceholder: true,
      aspect: "aspect-[4/3]",
    },
  },
  {
    id: "NOTE-04",
    title: "[TODO: Add Personal Interest]",
    subtitle: "Placeholder Slot · Edit in src/data/portfolio.ts",
    note: "Reserve this field note for another interest outside the lab—photography, reading, trail running, amateur radio, cooking, or woodworking—paired with a favorite photo.",
    plate: {
      figure: "NOTE 04",
      // TODO: Replace with a real photo for your fourth interest at /public/images/field-note.jpg
      src: "/images/placeholders/interest-field-note.svg",
      alt: "Open archival field note photo placeholder",
      caption: "Open photo slot — replace with your hobby or field photo (4:3).",
      isPlaceholder: true,
      aspect: "aspect-[4/3]",
    },
    todoNote: "TODO: Replace NOTE-04 title, note, and photo with a personal interest.",
  },
];
