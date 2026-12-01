/**
 * =============================================================================
 * File:         profile.ts
 * Written by:   Harry Rogers
 * Date:         November 2026
 * Description:  Verified professional engineering profile and site metadata
 * =============================================================================
 */

export const profile = {
  name: 'Harry Rogers',
  title: 'Test Engineer',
  tagline:
    'Test engineer at Chess Dynamics. Hardware-in-the-loop verification, protocol debugging, and FPGA digital design.',
  location: 'Horsham, West Sussex, UK',
  email: 'harry@harry-rogers.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/harryrogers073/',
    github: 'https://github.com/HarryRogers073',
  },
  cvPdf: '/files/Harry_Rogers_Master_CV.pdf',
  compactCvPdf: '/files/Harry_Rogers_Compact_CV.pdf',
  ietCertificate: 'https://drive.google.com/file/d/19GDAzXFtHfdsel3uywczHKlfzlRzslaX/view',
  formEndpoint: 'https://formsubmit.co/ajax/harry@harry-rogers.com',
};

export const about = [
  'I am a Test Engineer at Chess Dynamics in Horsham, West Sussex, serving as the Test team Point of Contact for the Land Integrated Portfolio Team (IPT). My day-to-day work covers hands-on testing, integration, and protocol-level fault-finding across electro-optical directors (EODs) and electronically controlled radar turntables.',
  'Alongside hardware testing, I build practical software tools to automate engineering workflows. For my final-year project at university, I architected VAIDAR, an automated Python Hardware-in-the-Loop (HIL) verification framework for AMD Xilinx Artix-7 FPGAs that achieves 968.9 tests/sec over deterministic binary UART and integrates the Google Gemini API for edge-case test generation and failure diagnosis.',
  'I graduated from the University of Brighton in July 2026 with First-Class Honours (80%) in BEng Electronic & Computer Engineering and was awarded The IET Prize 2026 as the department\'s most outstanding student. My final-year FPGA verification project is the subject of an upcoming peer-reviewed journal article in FPGA Horizons (January 2027 issue), co-authored with Dr. Bahawodin Baha.',
  'Prior to joining Chess Dynamics, I completed a 12-month Systems Engineering industrial placement at BAE Systems (Electronic Systems) in Rochester, verifying C++ system software against Interface Control Documents (ICDs), writing automated Python test scripts, and building custom MATLAB tooling for lab Frequency Response Analysis.',
];

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  badge: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: 'Test Engineer',
    company: 'Chess Dynamics',
    location: 'Horsham, West Sussex, UK',
    period: 'June 2026 - Present',
    type: 'Full-Time Industry',
    badge: 'Current Role',
    summary: 'Hands-on testing, system integration, and protocol-level fault isolation on electro-optical directors (EODs) and electronically controlled radar turntables, serving as Test team Point of Contact for the Land IPT.',
    responsibilities: [
      'Serve as Test team Point of Contact (POC) for the Land Integrated Portfolio Team (IPT), representing test status and risk in weekly project development meetings.',
      'Author Factory Acceptance Test (FAT) procedures and test documentation, performing requirements analysis to map customer and system specifications to verifiable test steps.',
      'Perform hands-on testing, integration, and protocol-level fault-finding on electro-optical directors (EODs) and electronically controlled radar turntables across UART, RS232, CAN bus, UDP over Ethernet, and SDI (BNC) using Wireshark and FTDI USB-to-RS232 converters.',
      'Log defects in Jira and help reproduce software issues alongside software engineers.',
      'Built internal Python GUI tools, including a utility documented on Confluence and a battery-logging GUI built on a customer-supplied API, alongside Batch and PowerShell helper scripts for routine file handling and test tasks.',
      'Delivered hands-on technical training and knowledge transfer to visiting international partner engineers (September 2026), and selected for RPC-L1 drone testing training.'
    ],
    skills: [
      'Integration & Test Engineering',
      'FAT Procedures & Requirements Analysis',
      'Electro-Optical Directors & Radar Turntables',
      'UART / RS232 / CAN Bus',
      'UDP over Ethernet & SDI',
      'Wireshark',
      'Python GUI Tools',
      'Jira & Confluence'
    ]
  },
  {
    role: 'Systems Engineering Industrial Placement',
    company: 'BAE Systems - Electronic Systems',
    location: 'Rochester, Kent, UK',
    period: 'June 2024 - June 2025',
    type: '12-Month Industrial Placement',
    badge: 'Industrial Placement',
    summary: '12-month industrial placement gaining industrial experience with strict standards and safety-critical regulations, focusing on C++ ICD verification, automated Python rig scripts, and MATLAB lab tooling.',
    responsibilities: [
      'Verified predominantly C++ system software against Interface Control Documents (ICDs), reading and reviewing C++ source code alongside software engineers to resolve requirement ambiguities and implementation discrepancies.',
      'Developed and ran automated Python and Excel-driven test scripts injecting signals into hardware/software test rigs, evaluating logged outputs against amber/red warning thresholds using existing middleware at a system-control level, LabVIEW, signal generators, and oscilloscopes.',
      'Caught a breaking regression from a Thursday software push during Friday verification, preventing a ~72-hour automated weekend test run from failing.',
      'Built a custom MATLAB desktop GUI during multi-week lab Frequency Response Analysis (FRA) testing to compare notch-filter parameters against historical responses and estimate closed-loop behaviour, saving ~30 minutes per analysis iteration.',
      'Managed requirements traceability using IBM DOORS and Enterprise Architect, and delivered engineering outreach as a STEM Ambassador.'
    ],
    skills: [
      'Python Test Automation',
      'C++ Code Review & ICDs',
      'MATLAB & Simulink',
      'LabVIEW',
      'Frequency Response Analysis',
      'IBM DOORS (DXL)',
      'Enterprise Architect',
      'TortoiseSVN & Visual Studio'
    ]
  },
  {
    role: 'Financial Secretary & Web Developer',
    company: 'Brighton Real Ale Society',
    location: 'University of Brighton, UK',
    period: 'October 2025 - June 2026',
    type: 'Past University Leadership',
    badge: 'Past Society Role',
    summary: 'Managed committee finances and built the society\'s web platform alongside final-year engineering studies.',
    responsibilities: [
      'Managed society finances, event budgeting, and committee administration alongside Students\' Union safety and event requirements.',
      'Built and integrated the society web platform using Next.js, Prisma ORM, Supabase PostgreSQL, and Vercel (AI-assisted development with manual review and integration).'
    ],
    skills: [
      'Committee Finance',
      'Next.js',
      'TypeScript',
      'Prisma ORM',
      'PostgreSQL',
      'Vercel'
    ]
  },
  {
    role: 'Customer Service Assistant',
    company: 'bp',
    location: 'Brighton, UK',
    period: 'December 2023 - June 2026',
    type: 'Part-Time Employment',
    badge: 'Part-Time Role',
    summary: 'Delivered frontline customer service and operational support in a high-volume retail environment alongside full-time engineering studies.',
    responsibilities: [
      'Provided reliable customer service, stock management, and cash handling in a fast-paced forecourt and retail environment.',
      'Maintained forecourt health, safety, and fresh food compliance procedures.'
    ],
    skills: [
      'Customer Communication',
      'Teamwork',
      'Health & Safety Compliance',
      'Reliability'
    ]
  },
  {
    role: 'Shift Manager',
    company: 'McDonald\'s',
    location: 'Eastleigh, Hampshire, UK',
    period: '2020 - 2024',
    type: 'Operations & Team Leadership',
    badge: 'Operational Leadership',
    summary: 'Managed live shift operations, throughput, and team coordination under pressure alongside college and early university studies.',
    responsibilities: [
      'Directed front-of-house, kitchen, and drive-thru teams during peak trading hours, balancing throughput, quality, and safety under pressure.',
      'Managed shift scheduling, station rotations, food hygiene audits, cash reconciliation, and crew onboarding.'
    ],
    skills: [
      'Team Leadership',
      'Live Operations',
      'Scheduling',
      'Conflict Resolution'
    ]
  },
  {
    role: 'Bicycle Courier',
    company: 'Deliveroo',
    location: 'Brighton, UK',
    period: 'September 2023 - June 2024',
    type: 'Independent Work',
    badge: 'Independent Logistics',
    summary: 'Managed self-scheduled urban delivery routes across Brighton alongside university coursework.',
    responsibilities: [
      'Completed time-sensitive urban deliveries across Brighton while maintaining equipment reliability and consistent customer service.'
    ],
    skills: [
      'Time Management',
      'Self-Motivation'
    ]
  },
  {
    role: 'Volunteer Computer Refurbisher',
    company: 'Jamie\'s Computers',
    location: 'Southampton, UK',
    period: 'May 2021 - October 2021',
    type: 'Voluntary Support',
    badge: 'Community Support',
    summary: 'Volunteered in PC hardware testing, refurbishment, and component reuse for local charities and low-income households.',
    responsibilities: [
      'Disassembled, tested, and refurbished desktop and laptop systems, checking RAM, storage drives, and power supplies for reuse.',
      'Carried out secure disk wiping and fresh operating system installations.'
    ],
    skills: [
      'PC Hardware Testing',
      'Refurbishment',
      'OS Installation'
    ]
  }
];

export type Role = {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
};

export const experience: Role[] = [
  {
    role: 'Test Engineer',
    company: 'Chess Dynamics',
    location: 'Horsham, West Sussex, UK',
    period: 'June 2026 - Present',
    highlights: [
      'Serve as Test team Point of Contact (POC) for the Land IPT, representing test status and risk in weekly project development meetings (hired above junior grade; passed 3-month probation in September 2026).',
      'Author Factory Acceptance Test (FAT) procedures and test documentation, mapping customer and system specifications to verifiable test steps.',
      'Perform hands-on testing, integration, and protocol-level fault-finding on electro-optical directors (EODs) and electronically controlled radar turntables across UART, RS232, CAN bus, UDP over Ethernet, and SDI (BNC); log defects in Jira and reproduce software issues with engineers.',
      'Built internal Python GUI tools, including a Confluence-documented utility and a battery-logging GUI built on a customer-supplied API, alongside Batch and PowerShell helper scripts.',
      'Delivered hands-on technical training to visiting international partner engineers (September 2026) and selected for RPC-L1 drone testing training.',
    ],
  },
  {
    role: 'Systems Engineering Industrial Placement',
    company: 'BAE Systems - Electronic Systems',
    location: 'Rochester, Kent, UK',
    period: 'June 2024 - June 2025',
    highlights: [
      'Gained 12 months of industrial experience with strict standards and safety-critical regulations, verifying predominantly C++ software against Interface Control Documents (ICDs) and reviewing C++ source code with software engineers.',
      'Developed automated Python and Excel-driven test scripts injecting signals into hardware/software rigs and verifying outputs using existing middleware at a system-control level, LabVIEW, signal generators, and oscilloscopes.',
      'Caught a breaking regression from a Thursday software push during Friday verification, preventing a ~72-hour automated weekend rig run from failing.',
      'Built a custom MATLAB desktop GUI during multi-week lab Frequency Response Analysis (FRA) testing to compare notch-filter parameters against historical responses, saving ~30 minutes per analysis iteration.',
      'Used IBM DOORS, Enterprise Architect, TortoiseSVN, Visual Studio, and Confluence; supported STEM Ambassador outreach.',
    ],
  },
];

export const otherWork = [
  { role: 'Customer Service Assistant', company: 'bp (Brighton)', period: 'Dec 2023 - June 2026' },
  { role: 'Bicycle Courier', company: 'Deliveroo', period: 'Sept 2023 - June 2024' },
  { role: 'Shift Manager', company: 'McDonald\'s (Eastleigh)', period: '2020 - 2024' },
  { role: 'Volunteer Computer Refurbisher', company: 'Jamie\'s Computers', period: 'May 2021 - Oct 2021' },
];

export const education = {
  institution: 'University of Brighton',
  degree: 'BEng (Hons) Electronic and Computer Engineering',
  period: '2022 - 2026',
  result: 'First-Class Honours (80%)',
  modules: [
    { level: 'Level 6 (2025/26)', items: [
      ['Individual Project (VAIDAR, IET Prize Winner)', 91],
      ['Communications', 90],
      ['Embedded Systems 3 (MATLAB Oscilloscope)', 84],
      ['Digital Signal Processing (Audio Crossover)', 68],
      ['Product Design (Energy Storage NPD)', 62],
    ] },
    { level: 'Level 5 (2023/24)', items: [
      ['Digital Systems Design (FPGA VHDL Lift Controller)', 84],
      ['Engineering Design (Robot Wars Combat Buggy, 2nd Place)', 82],
      ['Embedded Systems 2 (Autonomous Sensor Buggy)', 79],
      ['Electrical Engineering 2 (3-Phase Power & Machines)', 76],
      ['Analogue Electronics and Communications (AM Radio)', 70],
      ['Control & Applications (92% in MATLAB Exam)', 70],
    ] },
    { level: 'Level 4 (2022/23)', items: [
      ['Analogue & Digital Electronics 1 (IET Sussex Prize)', 87],
      ['Introduction to Electrical Engineering', 87],
      ['Engineering Mathematics (Differential Equations)', 84],
      ['Embedded Systems 1 (Assembly & Architecture)', 79],
      ['Engineering Practice (Electronic CAD, PCB & LTspice)', 69],
      ['Analogue & Digital Electronics 2 (Multistage Amplifiers)', 62],
    ] },
  ] as { level: string; items: [string, number][] }[],
};

export interface RankedModule {
  rank: number;
  name: string;
  level: string;
  grade?: number;
  gradeLabel: string;
  specialismBadge: string;
  award?: string;
  summary: string;
  tech: string[];
  projectSlug?: string;
}

export const rankedModules: RankedModule[] = [
  {
    rank: 1,
    name: 'Individual Project (VAIDAR: Automated FPGA Hardware-in-the-Loop Verification Framework)',
    level: 'Level 6 (Final Year)',
    grade: 91,
    gradeLabel: 'First Class 91% (A+)',
    specialismBadge: 'Flagship | FPGA HIL Verification',
    award: 'IET Prize Winner 2026',
    summary: 'Built a multi-threaded Python HIL verification framework bridging a CustomTkinter desktop GUI to a 16-bit Verilog ALU on an AMD Xilinx Artix-7 FPGA. Verified 100,000 tests in 103.21 s (968.9 tests/sec) at 230,400 baud against a Python golden model with Gemini API edge-case generation and fault diagnosis.',
    tech: ['AMD Xilinx Artix-7', 'Vivado', 'Verilog HDL', 'Python', 'CustomTkinter', 'PySerial', 'watchdog', 'Google Gemini API'],
    projectSlug: 'vaidar-hil-framework'
  },
  {
    rank: 2,
    name: 'Engineering Design (Combat Robotics & High-Current Motor Drives)',
    level: 'Level 5 (Second Year)',
    grade: 82,
    gradeLabel: 'First Class 82% (A+)',
    specialismBadge: 'Robotics & Motor Drives',
    award: '2nd Place University Championship',
    summary: 'Integrated dual H-bridge high-current DC motor drives with Microchip PIC microcontroller firmware and optical feedback for a combat robot that placed 2nd in the university championship.',
    tech: ['MOSFET Dual H-Bridge', 'SolidWorks CAD', 'Proteus VSM', 'Microchip PIC', 'Embedded C (XC8)', 'DC Motor Drives'],
    projectSlug: 'robot-wars-combat-platform'
  },
  {
    rank: 3,
    name: 'Digital Systems Design (FPGA Digital Systems & VHDL Architecture)',
    level: 'Level 5 (Second Year)',
    grade: 84,
    gradeLabel: 'First Class 84% (A+)',
    specialismBadge: 'Digital RTL & FSM Architecture',
    summary: 'Designed, synthesised, and verified a multi-floor elevator controller in IEEE VHDL on an Intel DE0-Nano FPGA, implementing finite state machines, debounced inputs, timers, and fail-safe interlocks.',
    tech: ['IEEE VHDL', 'Intel DE0-Nano FPGA', 'Quartus II', 'ModelSim', 'Finite State Machines (FSM)', 'RTL Design'],
    projectSlug: 'vhdl-digital-systems'
  },
  {
    rank: 4,
    name: 'Embedded Systems 2 (Autonomous Sensor Buggy & Embedded C)',
    level: 'Level 5 (Second Year)',
    grade: 79,
    gradeLabel: 'First Class 79% (A)',
    specialismBadge: 'Bare-Metal Microcontroller Systems',
    summary: 'Wrote bare-metal Embedded C (Microchip XC8) firmware across dual PIC16F873 microcontrollers for HC-SR04 ultrasonic sonar ranging, ADC thermistor sensing, and PWM motor steering.',
    tech: ['Embedded C (XC8)', 'Dual PIC16F873', 'HC-SR04 Ultrasonic Sonar', 'ADC Thermistor', 'PWM Motor Steering'],
    projectSlug: 'autonomous-sensor-buggy'
  },
  {
    rank: 5,
    name: 'Communications (Network Architecture & RF Systems)',
    level: 'Level 6 (Final Year)',
    grade: 90,
    gradeLabel: 'First Class 90% (A+)',
    specialismBadge: 'Communications & Networks',
    summary: 'Simulated multi-site WAN/LAN topologies with serial routing, wireless security, and IoT automation in Cisco Packet Tracer, alongside a critical evaluation of Wi-Fi RF Sensing and Channel State Information (CSI).',
    tech: ['Cisco Packet Tracer', 'ISO-OSI 7-Layer', 'RIP Routing', 'WPA2-PSK', 'Wireshark', 'RF Sensing / CSI'],
    projectSlug: 'communications-network-architecture'
  },
  {
    rank: 6,
    name: 'Embedded Systems 3 (Virtual Oscilloscope & Real-Time Telemetry)',
    level: 'Level 6 (Final Year)',
    grade: 84,
    gradeLabel: 'First Class 84% (A+)',
    specialismBadge: 'Virtual Instrumentation & Telemetry',
    summary: 'Built a MATLAB App Designer desktop GUI communicating over serial telemetry with a physical microcontroller ADC for real-time dual-channel waveform display and FFT spectrum analysis.',
    tech: ['MATLAB App Designer', 'Serial Telemetry', 'Real-Time Plotting', 'ADC Sampling', 'FFT Analysis'],
    projectSlug: 'matlab-projects'
  },
  {
    rank: 7,
    name: 'Digital Signal Processing (Audio Crossover & Filter Design)',
    level: 'Level 6 (Final Year)',
    grade: 68,
    gradeLabel: 'Upper Second Class 68%',
    specialismBadge: 'Digital Signal Processing',
    summary: 'Designed and compared 11th-order Butterworth IIR and 324th-order Hamming FIR audio crossover filters in MATLAB and Simulink, including fixed-point quantisation checks and HDL Coder export.',
    tech: ['MATLAB DSP Toolbox', 'Simulink', 'FIR & IIR Filters', 'Fixed-Point Q15', 'HDL Coder'],
    projectSlug: 'matlab-projects'
  },
  {
    rank: 8,
    name: 'Analogue Electronics and Communications (AM RF Systems & Op-Amp Circuits)',
    level: 'Level 5 (Second Year)',
    grade: 70,
    gradeLabel: 'First Class 70% (A-)',
    specialismBadge: 'Analogue RF Circuits',
    summary: 'Built discrete analogue circuits on veroboard, including a working AM radio receiver, an op-amp light meter, and a 555 timer LED dimmer.',
    tech: ['AM Radio Receiver', 'Tuned LC Circuits', 'LM358 Op-Amps', '555/556 Timers', 'PWM Dimming']
  },
  {
    rank: 9,
    name: 'Control & Applications (System Modelling & Closed-Loop PID Control)',
    level: 'Level 5 (Second Year)',
    grade: 70,
    gradeLabel: 'First Class 70% (A-) | 92% in MATLAB Exam',
    specialismBadge: 'Closed-Loop Control & Stability',
    summary: 'Modelled physical motor systems and tuned closed-loop PID controllers in MATLAB and Simulink, validating step and frequency responses on physical hardware.',
    tech: ['MATLAB pidTuner', 'Simulink', 'Laplace & z-Transforms', 'Bode & Nyquist Plots', 'Root Locus']
  },
  {
    rank: 10,
    name: 'Embedded Systems 1 (Microcontroller Architectures & Bare-Metal PIC Assembly)',
    level: 'Level 4 (First Year)',
    grade: 79,
    gradeLabel: 'First Class 79% (A)',
    specialismBadge: 'Low-Level Assembly & Microcontrollers',
    summary: 'Wrote bare-metal MPASM assembly for Microchip PIC microcontrollers, implementing interrupt-driven timing, hardware timers, CCP1 PWM modulation, and direct I/O port control.',
    tech: ['Microchip PIC Assembly (MPASM)', 'PIC16F873 / PIC16F84A', 'Hardware Timers', 'Interrupts', 'CCP1 PWM'],
    projectSlug: 'pic-microcontroller-code'
  },
  {
    rank: 11,
    name: 'Engineering Practice (Electronic CAD, PCB Design & LTspice Simulation)',
    level: 'Level 4 (First Year)',
    grade: 69,
    gradeLabel: 'Upper Second Class 69%',
    specialismBadge: 'Electronic CAD & Simulation',
    summary: 'Captured schematics, routed single-sided PCBs, and ran LTspice AC frequency sweeps and transient circuit simulations.',
    tech: ['KiCad', 'Proteus Ares PCB', 'LTspice', 'AC Sweeps', 'Transient Simulation']
  },
  {
    rank: 12,
    name: 'Analogue & Digital Electronics 1 (Semiconductor Physics & Logic Design)',
    level: 'Level 4 (First Year)',
    grade: 87,
    gradeLabel: 'First Class 87% (A+)',
    specialismBadge: 'Semiconductor Electronics',
    award: 'Contributed to IET Sussex Prize',
    summary: 'Studied BJT/MOSFET transistor switching, active op-amp circuits, and combinational logic. Awarded the IET Sussex Prize for first-year performance.',
    tech: ['BJT & MOSFET Transistors', 'Op-Amps', 'Combinational Logic', 'Karnaugh Maps', 'Lab Instrumentation']
  },
  {
    rank: 13,
    name: 'Introduction to Electrical Engineering (Electromagnetics & Network Analysis)',
    level: 'Level 4 (First Year)',
    grade: 87,
    gradeLabel: 'First Class 87% (A+)',
    specialismBadge: 'Electromagnetics & Network Analysis',
    award: 'Contributed to IET Sussex Prize',
    summary: 'Studied foundational electrical engineering including AC phasor analysis, Thevenin/Norton equivalents, reactive impedance, and magnetic circuits.',
    tech: ['Circuit Network Theorems', 'AC Phasor Analysis', 'Reactive Impedance', 'Magnetic Circuits']
  },
  {
    rank: 14,
    name: 'Electrical Engineering 2 (Three-Phase Power & Industrial Machines)',
    level: 'Level 5 (Second Year)',
    grade: 76,
    gradeLabel: 'First Class 76% (A)',
    specialismBadge: 'Three-Phase Power & Machines',
    summary: 'Analysed 3-phase AC power systems, transformer core saturation, induction motor torque curves, and power factor correction.',
    tech: ['3-Phase Star/Delta', 'Induction Motors', 'Power Transformers', 'Power Factor Correction']
  },
  {
    rank: 15,
    name: 'Analogue & Digital Electronics 2 (Multistage Amplifiers & Sequential Logic)',
    level: 'Level 4 (First Year)',
    grade: 62,
    gradeLabel: 'Upper Second Class 62%',
    specialismBadge: 'Amplifiers & Sequential Logic',
    summary: 'Designed multistage BJT amplifiers and analysed differential input stages alongside sequential digital logic including flip-flops and counters.',
    tech: ['Multistage BJT Amplifiers', 'Differential Pairs', 'Sequential Logic', 'Flip-Flops & Counters']
  },
  {
    rank: 16,
    name: 'Engineering Mathematics (Differential Equations & Numerical Methods)',
    level: 'Level 4 (First Year)',
    grade: 84,
    gradeLabel: 'First Class 84% (A+)',
    specialismBadge: 'Engineering Mathematics',
    summary: 'Solved 2nd-order differential equations for RLC circuits, Laplace transforms, Fourier series, and numerical solvers in MATLAB.',
    tech: ['Differential Equations', 'Laplace Transforms', 'Fourier Series', 'Linear Algebra', 'MATLAB']
  },
  {
    rank: 17,
    name: 'Product Design (Systems Engineering & Commercial Feasibility)',
    level: 'Level 6 (Final Year)',
    grade: 62,
    gradeLabel: 'Upper Second Class 62%',
    specialismBadge: 'Product Engineering',
    summary: 'Worked in an interdisciplinary team to develop a grid energy storage concept, applying stage-gate product development and techno-economic feasibility analysis.',
    tech: ['New Product Development', 'Stage-Gate Reviews', 'Feasibility Analysis', 'Gantt Planning']
  }
];

export const awards = [
  { title: 'The IET Prize', org: 'The Institution of Engineering and Technology', year: '2026' },
  { title: 'IET Sussex Prize', org: 'The Institution of Engineering and Technology', year: '2023' },
];

export const publications = [
  {
    title: 'Accelerating FPGA Verification with an AI-Enabled Python Framework',
    venue: 'FPGA Horizons Journal (January 2027 issue)',
    details: 'Upcoming peer-reviewed journal article on Python HIL FPGA verification, co-authored with Dr. Bahawodin Baha.',
  },
];

export const skills: Record<string, string[]> = {
  'Languages & Data': ['Python', 'Embedded C (Microchip XC8)', 'C++ (ICD code review & integration)', 'MATLAB', 'VHDL', 'Verilog', 'TCL', 'Microchip PIC Assembly', 'Batch / PowerShell', 'DXL', 'HTML / CSS / JavaScript', 'SQL / JSON / XML'],
  'Python & Desktop Tooling': ['CustomTkinter', 'Tkinter', 'PySerial', 'NumPy', 'Matplotlib', 'Pandas', 'PyInstaller', 'watchdog', 'pytest (basic)', 'PyQt (basic)', 'Google GenAI client'],
  'Protocols & Hardware Interfaces': ['UART', 'RS232', 'CAN bus', 'UDP / TCP over Ethernet', 'SDI (BNC)', 'SPI / I2C / JTAG', 'MIL-STD-1553 / ARINC 429', 'GPIO / ADC / DAC / PWM', 'USB (VCP / FTDI)'],
  'FPGA, Embedded & Lab Tools': ['Xilinx Vivado (v2025.1.1)', 'Quartus II', 'ModelSim', 'MPLAB X & PICkit 3', 'RP2040', 'KiCad & LTspice', 'Wireshark', 'PulseView Logic Analyser', 'LabVIEW & Simulink', 'Oscilloscopes & Signal Generators'],
  'Systems & Workflow': ['Jira', 'Confluence', 'Git (GitHub & Bitbucket)', 'TortoiseSVN', 'IBM DOORS', 'Enterprise Architect', 'Visual Studio & VS Code', 'Windows & Linux (basic)'],
};

export const leadership = [
  { role: 'Financial Secretary (Past)', org: 'Brighton Real Ale Society', period: 'Oct 2025 - June 2026' },
  { role: 'Vice President of Finance (Past)', org: 'University of Brighton Engineering Society', period: '2023 - 2024' },
  { role: 'STEM Ambassador', org: 'BAE Systems Outreach', period: 'June 2024 - June 2025' },
];

export const interests = ['Custom PC building', 'FPV drone flying', '3D printing', 'Bouldering'];
