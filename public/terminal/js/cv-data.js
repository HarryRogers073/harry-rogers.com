/**
 * =============================================================================
 * File:         cv-data.js
 * Written by:   Harry Rogers
 * Date:         November 2026
 * Description:  Verified engineering CV profile, education, publications, and project dataset
 * =============================================================================
 */

(function() {
    'use strict';

    const cvData = {
        header: {
            name: "Harry Rogers",
            title: "Test Engineer",
            location: "Horsham, West Sussex, United Kingdom",
            education: "BEng (Hons) Electronic & Computer Engineering (First-Class 80%)",
            award: "IET Prize Winner 2026",
            summary: "Test Engineer at Chess Dynamics (Land IPT Test POC) with a First-Class 80% BEng (Hons) in Electronic and Computer Engineering from the University of Brighton and recipient of The IET Prize 2026. Hands-on experience testing and integrating electro-optical directors and radar turntables, debugging serial and UDP Ethernet protocols, automating test workflows in Python and MATLAB, and verifying FPGA silicon via Hardware-in-the-Loop (HIL) frameworks."
        },

        about: {
            name: "Harry Rogers",
            role: "Test Engineer (Land IPT Test POC)",
            currentEmployer: "Chess Dynamics",
            university: "University of Brighton",
            degree: "First-Class BEng (Hons) Electronic & Computer Engineering (80%)",
            award: "IET Prize Winner 2026",
            bio: [
                "Test Engineer at Chess Dynamics in Horsham, West Sussex, serving as Test team Point of Contact for the Land Integrated Portfolio Team (IPT) and testing electro-optical directors (EODs) and electronically controlled radar turntables.",
                "Graduated with First-Class Honours (80%) from the University of Brighton and awarded The IET Prize 2026 as the department's most outstanding student.",
                "Completed a 12-month Systems Engineering industrial placement at BAE Systems (Electronic Systems) in Rochester, verifying C++ software against ICDs, writing automated Python test scripts, and building a custom MATLAB FRA GUI.",
                "Creator of VAIDAR, an automated Python Hardware-in-the-Loop FPGA verification framework achieving 968.9 tests/sec over deterministic binary UART with Google Gemini API integration."
            ],
            specialisms: [
                "FPGA Hardware-in-the-Loop (HIL) Verification",
                "Protocol Debugging (UART, RS232, RS422, CAN, UDP Ethernet, SDI)",
                "Python Desktop & Test Automation",
                "Verilog & VHDL Digital Logic",
                "Systems Integration & ICD Verification"
            ]
        },

        vaidar: {
            name: "VAIDAR Framework",
            fullName: "Verification & Artificial Intelligence for Digital Architecture Runtime",
            type: "Final Year Individual Project (First Class 91% / A+)",
            institution: "University of Brighton",
            targetFPGA: "Digilent Nexys A7 (AMD Xilinx Artix-7 XC7A100T)",
            overview: "VAIDAR bridges high-level Python test automation with physical AMD Xilinx Artix-7 FPGA silicon over a deterministic 5-byte TX / 3-byte RX binary UART protocol, pairing a multi-threaded CustomTkinter GUI and Python golden model with Google Gemini API edge-case CSV generation and fault diagnosis.",
            features: [
                {
                    name: "Deterministic Binary UART HIL Bridge",
                    description: "Fixed 5-byte command and 3-byte response frames over a CP2102 USB-to-UART adapter (230,400 baud benchmark, 100 MHz Verilog mid-bit oversampling FSM) requiring only RX and TX pins."
                },
                {
                    name: "Custom 16-Bit Verilog ALU & Python Golden Model",
                    description: "18-instruction 16-bit ALU with 4 internal registers validated on physical Artix-7 silicon against a Python mathematical golden model (0xFFFF wraparound and NZCV flags)."
                },
                {
                    name: "Multi-Threaded CustomTkinter GUI & Watchdog Queue",
                    description: "Decoupled UI and background worker threads using thread-safe message queues and watchdog directory monitoring for hands-free CSV batch verification."
                },
                {
                    name: "Google Gemini API Generation & Fault Diagnosis",
                    description: "Constrained 18-opcode CSV edge-case generation and single-sentence root-cause diagnosis on failing logs and serial timeouts (validated against injected Verilog faults)."
                }
            ],
            results: {
                throughput: "968.9 tests/sec (100,000 / 100,000 PASS in 103.21 s at 230,400 baud)",
                speedup: "~44,040x faster than 0.022 tests/sec manual switch-and-LED baseline (34% wire saturation)",
                grade: "First Class 91% (A+) | FPGA Horizons (Jan 2027) & Circuit Cellar (Accepted Nov 2026)"
            },
            codeSnippet: `def pack_command(self, row: dict) -> bytes:\n    opcode = self.OPCODES.get(row['Operation'].lower().strip(), 0xFF)\n    op_a = int(row.get('Operand A', 0))\n    op_b = int(row.get('Operand B', 0))\n    return bytes([opcode, (op_a >> 8) & 0xFF, op_a & 0xFF,\n                  (op_b >> 8) & 0xFF, op_b & 0xFF])\n\ndef unpack_response(self, raw_bytes: bytes):\n    flags, res_hi, res_lo = raw_bytes[0], raw_bytes[1], raw_bytes[2]\n    return {'result': (res_hi << 8) | res_lo,\n            'N': (flags >> 3) & 1, 'Z': (flags >> 2) & 1,\n            'C': (flags >> 1) & 1, 'V': flags & 1}`,
            link: "https://www.harry-rogers.com/projects/vaidar-hil-framework"
        },

        experience: [
            {
                company: "Chess Dynamics",
                location: "Horsham, West Sussex, UK",
                role: "Test Engineer",
                period: "June 2026 - Present",
                type: "Full-Time",
                description: "Test team Point of Contact (POC) for the Land Integrated Portfolio Team (IPT), testing electro-optical directors and radar turntables.",
                highlights: [
                    "Land IPT Test POC: Represent the Test team at weekly Configuration Control Boards (CCBs) and cross-functional engineering meetings.",
                    "Protocol-Level Fault Isolation: Hands-on integration and debugging on electro-optical directors (EODs) and electronically controlled radar turntables across UART, RS232, RS422, CAN bus, UDP over Ethernet, and SDI (BNC).",
                    "Defect Reproduction & Tracking: Capture traffic in Wireshark and via FTDI converters, reproduce software defects alongside software engineers, and raise formal software change requests in Jira.",
                    "Internal Automation Utilities: Built an internal Python GUI automation utility (documented in Confluence) plus Batch and PowerShell helper scripts to streamline repetitive test tasks.",
                    "Training & Development: Delivered hands-on technical training to visiting international partner engineers and selected for RPC-L1 drone testing training."
                ]
            },
            {
                company: "BAE Systems - Electronic Systems",
                location: "Rochester, Kent, UK",
                role: "Systems Engineering Industrial Placement",
                period: "June 2024 - June 2025",
                type: "12-Month Industrial Placement",
                description: "12-month placement gaining industrial experience with strict standards and safety-critical regulations.",
                highlights: [
                    "C++ ICD Integration & Review: Verified predominantly C++ system software against Interface Control Documents (ICDs), reviewing source code alongside software engineers to resolve discrepancies.",
                    "Automated Rig Verification: Developed Python and Excel-driven test scripts injecting signals into test rigs and verifying outputs against amber/red thresholds using existing middleware at a system-control level, LabVIEW, signal generators, and oscilloscopes.",
                    "Regression Prevention: Caught a breaking regression from a Thursday software push during Friday verification, preventing a ~72-hour automated weekend rig run from failing.",
                    "Custom MATLAB FRA Tooling: Built a MATLAB desktop GUI during multi-week Frequency Response Analysis (FRA) testing to compare notch-filter parameters against historical lab responses, saving ~30 minutes per analysis iteration.",
                    "Traceability & Outreach: Used IBM DOORS and Enterprise Architect for requirements management and delivered STEM Ambassador outreach."
                ]
            }
        ],

        skills: {
            fpga: [
                "Verilog HDL", "IEEE VHDL", "Xilinx Vivado (v2025.1.1)", "AMD Xilinx Artix-7",
                "Intel DE0-Nano FPGA", "Quartus II", "ModelSim", "Finite State Machines (FSM)"
            ],
            hilAutomation: [
                "Python HIL Verification", "PySerial", "CustomTkinter / Tkinter",
                "watchdog", "Google GenAI Client", "LabVIEW", "Signal Injection Rigs", "pytest (introductory)"
            ],
            electroOptics: [
                "Electro-Optical Directors (EODs)", "Radar Turntables", "System Integration",
                "ICD Verification", "IBM DOORS (DXL)", "Enterprise Architect", "Configuration Control Boards (CCBs)"
            ],
            protocols: [
                "UART", "RS232", "RS422", "CAN Bus", "UDP over Ethernet", "SDI (BNC)",
                "GPIO", "ADC / DAC", "PWM", "Wireshark", "Oscilloscopes", "Logic Analysers"
            ],
            software: [
                "Python", "Embedded C (Microchip XC8)", "C++ (ICD review & Arduino)",
                "MATLAB / Simulink", "PIC Assembly (MPASM)", "Batch / PowerShell",
                "TortoiseSVN", "Git", "Jira", "Confluence", "Visual Studio", "Windows 11 / Fedora Linux"
            ]
        },

        education: {
            degree: "BEng (Hons) Electronic and Computer Engineering",
            grade: "First-Class Honours (80%)",
            institution: "University of Brighton",
            graduationYear: "2026",
            modules: [
                "Individual Project (VAIDAR HIL Framework) - 91%",
                "Communications - 90%",
                "Analogue & Digital Electronics 1 - 87%",
                "Digital Systems Design (VHDL FPGA) - 84%",
                "Embedded Systems 3 (MATLAB Oscilloscope) - 84%",
                "Engineering Design (Combat Robotics) - 82%",
                "Embedded Systems 1 & 2 (PIC Assembly & XC8 C) - 79%"
            ],
            finalProject: "VAIDAR: AI-Enabled Python HIL FPGA Verification Framework (91% First-Class)",
            certificatePdf: "https://drive.google.com/file/d/1AdEBtt5kGBFWuy3C_u3CsFVBmXnDHa-Z/view?usp=sharing"
        },

        awards: [
            {
                title: "The IET Prize 2026",
                organisation: "The Institution of Engineering and Technology (IET)",
                status: "Winner",
                description: "Awarded as the department's most outstanding student (First-Class 80% BEng Electronic & Computer Engineering, University of Brighton).",
                signatories: ["Ed Almond (Chief Executive)", "Dawn Ohlson (IET President 2025-26)", "Warren East (Board of Trustees)"],
                badgeUrl: "https://drive.google.com/file/d/19GDAzXFtHfdsel3uywczHKlfzlRzslaX/view"
            },
            {
                title: "IET Sussex Prize 2023",
                organisation: "The Institution of Engineering and Technology (IET)",
                status: "Winner",
                description: "Awarded as Most Meritorious First-Year Student at the University of Brighton."
            }
        ],

        projects: [
            {
                id: "vaidar",
                name: "VAIDAR Framework",
                tagline: "Verification & AI for Digital Architecture Runtime",
                category: "FPGA HIL Verification",
                summary: "Multi-threaded Python HIL verification framework for AMD Xilinx Artix-7 FPGAs achieving 968.9 tests/sec (100,000 tests in 103.21 s at 230,400 baud) with Python golden model and Google Gemini API edge-case generation and fault diagnosis.",
                link: "https://www.harry-rogers.com/projects/vaidar-hil-framework"
            },
            {
                id: "vhdl-elevator",
                name: "VHDL Multi-Floor Elevator Controller",
                tagline: "Intel DE0-Nano FPGA FSM & Safety Interlocks",
                category: "Digital Logic & VHDL",
                summary: "Designed, synthesised, and verified synchronous finite state machines, floor queues, timers, and fail-safe interlocks in IEEE VHDL using Quartus and ModelSim (84% First-Class).",
                link: "https://www.harry-rogers.com/projects/vhdl-digital-systems"
            },
            {
                id: "matlab-suite",
                name: "Virtual Dual-Channel Oscilloscope & DSP Suite",
                tagline: "MATLAB App Designer, Simulink & Filter Design",
                category: "Instrumentation & DSP",
                summary: "MATLAB App Designer desktop oscilloscope communicating over serial telemetry with a microcontroller ADC, alongside 11th-order Butterworth IIR and 324th-order Hamming FIR audio crossover design.",
                link: "https://www.harry-rogers.com/projects/matlab-projects"
            },
            {
                id: "pic-embedded",
                name: "PIC Microcontroller Firmware (XC8 C & MPASM Assembly)",
                tagline: "Autonomous Sensor Buggy, Combat Robot & RC Pulse Decoder",
                category: "Embedded Firmware",
                summary: "Bare-metal Microchip PIC16F873/PIC16F84A projects covering dual-PIC sonar/ADC navigation, H-bridge motor drives (2nd Place Robot Wars), and interrupt-driven RC pulse-to-PWM decoding.",
                link: "https://www.harry-rogers.com/projects/pic-microcontroller-code"
            }
        ],

        contact: {
            email: "harry@harry-rogers.com",
            location: "Horsham, West Sussex, United Kingdom",
            website: "https://www.harry-rogers.com",
            dissertationLink: "https://www.harry-rogers.com/projects/vaidar-hil-framework",
            linkedin: "https://www.linkedin.com/in/harryrogers073/",
            github: "https://github.com/HarryRogers073",
            masterCvPdf: "/files/Harry_Rogers_Master_CV.pdf",
            compactCvPdf: "/files/Harry_Rogers_Compact_CV.pdf",
            degreeCertificatePdf: "https://drive.google.com/file/d/1AdEBtt5kGBFWuy3C_u3CsFVBmXnDHa-Z/view?usp=sharing",
            ietBadgePdf: "https://drive.google.com/file/d/19GDAzXFtHfdsel3uywczHKlfzlRzslaX/view"
        },

        commands: {
            help: "List all available terminal commands and usage examples",
            about: "Show Harry Rogers background, current role at Chess Dynamics, and academic honours",
            cv: "Alias for about command - display CV summary",
            skills: "Display organised matrix of FPGA, HIL, Systems, Protocol, and Software skills",
            experience: "List professional work history (Chess Dynamics, BAE Systems)",
            projects: "Show featured engineering projects (VAIDAR, VHDL, MATLAB, PIC)",
            education: "Display degree credentials, University of Brighton details, and key modules",
            awards: "Display honours and awards (The IET Prize 2026, IET Sussex Prize 2023)",
            contact: "Display contact email, location, website, LinkedIn, GitHub, and PDF links",
            vaidar: "Deep dive into the VAIDAR HIL FPGA verification framework architecture & code",
            banner: "Print retro header ASCII banner",
            clear: "Clear output buffer",
            history: "View command input history log",
            theme: "Switch theme scheme (default, matrix, cyberpunk, amber, dracula, zombie)",
            echo: "Print custom text string to terminal output"
        }
    };

    // Attach to global window object
    if (typeof window !== 'undefined') {
        window.cvData = cvData;
        window.CV_DATA = cvData;
    }

    // Export for Node environment if required
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = cvData;
    }
})();
