// =========================================================================
        // 1. TRUE CIRCULAR CANVAS SCENE GENERATOR FOR ALL 14 PDF PHOTOS
        //    Applies a 1:1 circular clip mask (`ctx.arc(240, 240, 240, 0, Math.PI*2)`)
        //    so every single photo is rendered as a pure circular cutout that fills
        //    its circular lens container edge-to-edge.
        // =========================================================================
        function generateRealisticBrochureCanvas(photoId) {
            const size = 480;
            const canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');

            // Apply strict circular aperture clip mask
            ctx.save();
            ctx.beginPath();
            ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();

            // Base background inside circle
            const bgGrad = ctx.createLinearGradient(0, 0, size, size);
            bgGrad.addColorStop(0, '#1e2631');
            bgGrad.addColorStop(1, '#0f141a');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, size, size);

            if (photoId === 0) {
                // PAGE 2 TOP CIRCLE: MD Mr. Prakash Patil at his desk
                ctx.fillStyle = '#d2bea0';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#2d333b';
                ctx.fillRect(140, 10, 310, 175);
                ctx.fillStyle = '#ece7dc';
                ctx.fillRect(156, 24, 130, 145);
                ctx.fillRect(302, 24, 130, 145);
                // Executive leather chair
                ctx.fillStyle = '#1b1e23';
                ctx.beginPath(); ctx.roundRect(110, 110, 260, 260, 36); ctx.fill();
                // Suit blazer & white shirt
                ctx.fillStyle = '#262b33';
                ctx.beginPath(); ctx.moveTo(65, 460); ctx.lineTo(120, 230); ctx.lineTo(360, 230); ctx.lineTo(415, 460); ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#f8f7f3';
                ctx.beginPath(); ctx.moveTo(195, 230); ctx.lineTo(285, 230); ctx.lineTo(305, 430); ctx.lineTo(175, 430); ctx.closePath(); ctx.fill();
                // Head & warm smile
                ctx.fillStyle = '#c68860';
                ctx.beginPath(); ctx.arc(240, 155, 56, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#1c1817';
                ctx.beginPath(); ctx.arc(240, 134, 54, Math.PI, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = '#1c1817'; ctx.lineWidth = 7; ctx.lineCap = 'round';
                ctx.beginPath(); ctx.moveTo(214, 170); ctx.quadraticCurveTo(240, 162, 266, 170); ctx.stroke();
                ctx.fillStyle = '#384049';
                ctx.fillRect(115, 405, 250, 75);
            } else if (photoId === 1) {
                // PAGE 2 BOTTOM CIRCLE: Control Panel with glowing green LED bar graph
                ctx.fillStyle = '#171f1a';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#8d9086';
                ctx.fillRect(165, 0, 315, size);
                ctx.fillStyle = '#111713';
                ctx.fillRect(245, 135, 160, 105);
                ctx.fillStyle = '#4ade80';
                for (let i = 0; i < 9; i++) {
                    ctx.fillRect(260 + i * 15, 152, 9, 62);
                }
                [[195,95,'#ef4444'],[195,135,'#ef4444'],[280,70,'#ef4444'],[355,345,'#22c55e']].forEach(([x,y,c]) => {
                    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI*2); ctx.fill();
                });
                ctx.fillStyle = '#d97706';
                ctx.fillRect(75, 295, 110, 68);
            } else if (photoId === 2) {
                // PAGE 3 CIRCLE: ThinkPad laptop by window with relay logic diagram
                ctx.fillStyle = '#3b2e2a';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#e7c9a9';
                ctx.fillRect(30, 60, 260, 130);
                ctx.fillStyle = '#4d6b3c';
                ctx.fillRect(30, 155, 260, 80);
                ctx.fillStyle = '#52151d';
                ctx.fillRect(260, 50, 195, 190);
                ctx.fillStyle = '#1e242b';
                ctx.fillRect(155, 225, 260, 145);
                ctx.fillStyle = '#d8e6f3';
                ctx.fillRect(168, 238, 234, 120);
                ctx.fillStyle = '#84cc16';
                ctx.fillRect(225, 275, 36, 18); ctx.fillRect(290, 290, 36, 18); ctx.fillRect(250, 315, 36, 18);
            } else if (photoId === 3) {
                // PAGE 4 TOP CIRCLE: Outdoor 220kV Switchyard & 4 engineers
                ctx.fillStyle = '#d3dce6';
                ctx.fillRect(0, 0, size, 285);
                ctx.fillStyle = '#5c646d';
                ctx.fillRect(0, 285, size, 195);
                ctx.strokeStyle = '#475569'; ctx.lineWidth = 11;
                ctx.beginPath(); ctx.moveTo(135, 40); ctx.lineTo(135, 285); ctx.moveTo(295, 40); ctx.lineTo(295, 285); ctx.stroke();
                ctx.fillStyle = '#4b3621';
                ctx.fillRect(120, 48, 30, 90); ctx.fillRect(280, 48, 30, 90);
                [[105,220,'#94a3b8','#eab308'],[155,220,'#cbd5e1','#f8fafc'],[210,215,'#3b82f6','#f8fafc'],[265,218,'#64748b','#f8fafc']].forEach(([x,y,shirt,helm]) => {
                    ctx.fillStyle = shirt; ctx.fillRect(x, y, 34, 52);
                    ctx.fillStyle = '#1e293b'; ctx.fillRect(x+4, y+52, 26, 44);
                    ctx.fillStyle = helm; ctx.beginPath(); ctx.arc(x+17, y-10, 12, 0, Math.PI*2); ctx.fill();
                });
                ctx.fillStyle = '#eab308';
                ctx.fillRect(345, 260, 52, 34);
            } else if (photoId === 4) {
                // PAGE 4 MIDDLE CIRCLE: Indoor HT Switchgear Panel Corridor
                ctx.fillStyle = '#334155';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#3b82f6';
                ctx.beginPath(); ctx.moveTo(150, 480); ctx.lineTo(350, 290); ctx.lineTo(480, 290); ctx.lineTo(480, 480); ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#7c857b';
                ctx.beginPath(); ctx.moveTo(20, 35); ctx.lineTo(360, 170); ctx.lineTo(360, 315); ctx.lineTo(20, 455); ctx.closePath(); ctx.fill();
                ctx.strokeStyle = '#333b33'; ctx.lineWidth = 3;
                for (let x = 70; x < 340; x += 45) {
                    ctx.beginPath(); ctx.moveTo(x, 55 + (x*0.32)); ctx.lineTo(x, 440 - (x*0.35)); ctx.stroke();
                    ctx.fillStyle = '#eab308'; ctx.fillRect(x - 28, 225, 20, 10);
                }
            } else if (photoId === 5 || photoId === 11) {
                // PAGE 4 BOTTOM & PAGE 7 TOP CIRCLE: Omicron Secondary Injection Kit + Laptop
                ctx.fillStyle = '#252f3d';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#11161d';
                ctx.fillRect(115, 55, 250, 165);
                ctx.fillStyle = '#e2effa';
                ctx.fillRect(130, 70, 220, 135);
                ctx.fillStyle = '#1d4ed8';
                ctx.fillRect(75, 265, 330, 150);
                const sockColors = ['#ef4444', '#eab308', '#3b82f6', '#11161d'];
                for (let r = 0; r < 3; r++) {
                    for (let c = 0; c < 8; c++) {
                        ctx.fillStyle = sockColors[r % sockColors.length];
                        ctx.beginPath(); ctx.arc(115 + c * 35, 308 + r * 32, 8, 0, Math.PI*2); ctx.fill();
                    }
                }
            } else if (photoId === 6) {
                // PAGE 5 TOP CIRCLE: Two Engineers in Purple & White Hardhats
                ctx.fillStyle = '#d6d3cb';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#e5e4df';
                ctx.fillRect(265, 20, 200, 420);
                ctx.fillStyle = '#1d4ed8';
                ctx.fillRect(190, 245, 175, 60);
                ctx.fillStyle = '#475569'; ctx.fillRect(75, 125, 75, 125);
                ctx.fillStyle = '#7e22ce'; ctx.beginPath(); ctx.arc(135, 95, 28, Math.PI, Math.PI*2); ctx.fill();
                ctx.fillStyle = '#3f4d3b'; ctx.fillRect(55, 220, 105, 115);
                ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(120, 182, 30, Math.PI, Math.PI*2); ctx.fill();
            } else if (photoId === 7) {
                // PAGE 5 MIDDLE CIRCLE: ABB Ekip Diagnostic Modules & Cables in Foam Case
                ctx.fillStyle = '#262626';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#737373';
                ctx.fillRect(275, 165, 105, 95);
                ctx.fillRect(265, 285, 105, 95);
                ctx.fillStyle = '#ef4444';
                ctx.fillRect(275, 254, 105, 6);
                ctx.fillRect(265, 374, 105, 6);
                ctx.strokeStyle = '#0a0a0a'; ctx.lineWidth = 13;
                ctx.beginPath(); ctx.arc(140, 225, 48, 0, Math.PI*2); ctx.stroke();
                ctx.beginPath(); ctx.arc(215, 255, 44, 0, Math.PI*2); ctx.stroke();
            } else if (photoId === 8) {
                // PAGE 6 TOP CIRCLE: ABB SSC600 + Single Line Diagram Touchscreen
                ctx.fillStyle = '#b6bbc2';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#e2e8f0';
                ctx.fillRect(45, 105, 390, 62);
                ctx.fillStyle = '#ef4444';
                ctx.font = 'bold 16px sans-serif';
                ctx.fillText('ABB', 385, 140);
                ctx.fillStyle = '#11161d';
                ctx.fillText('SSC600', 70, 140);
                ctx.fillStyle = '#0f141a';
                ctx.fillRect(35, 195, 410, 210);
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(52, 214, 376, 172);
                ctx.fillStyle = '#11161d';
                ctx.font = 'bold 13px sans-serif';
                ctx.fillText('Single Line Diagram (Display Page 1)', 68, 242);
                ctx.strokeStyle = '#0071E3'; ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(100, 305); ctx.lineTo(380, 305);
                ctx.moveTo(220, 255); ctx.lineTo(220, 365);
                ctx.moveTo(145, 305); ctx.lineTo(145, 365);
                ctx.moveTo(295, 305); ctx.lineTo(295, 365);
                ctx.stroke();
            } else if (photoId === 9) {
                // PAGE 6 MIDDLE CIRCLE: Ferruled Relay Terminal Wiring
                ctx.fillStyle = '#333942';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#d1d5db';
                ctx.fillRect(55, 75, 310, 200);
                ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 8;
                for (let i = 0; i < 8; i++) {
                    ctx.beginPath();
                    ctx.moveTo(175 + i * 15, 235);
                    ctx.quadraticCurveTo(240 + i * 11, 315, 355, 345 + i * 7);
                    ctx.stroke();
                }
            } else if (photoId === 10) {
                // PAGE 6 BOTTOM CIRCLE: FAT Engineer in Reflective Safety Vest
                ctx.fillStyle = '#d8dfd5';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#94a3b8';
                ctx.fillRect(195, 135, 68, 50); ctx.fillRect(195, 210, 68, 50);
                ctx.fillStyle = '#1e3a8a';
                ctx.fillRect(285, 200, 88, 135);
                ctx.fillStyle = '#cbd5e1';
                ctx.fillRect(296, 205, 20, 120); ctx.fillRect(342, 205, 20, 120);
                ctx.fillStyle = '#c4865e';
                ctx.beginPath(); ctx.arc(329, 165, 26, 0, Math.PI*2); ctx.fill();
            } else if (photoId === 12) {
                // PAGE 7 MIDDLE CIRCLE: 35kV High-Voltage Orange Test Cylinder
                ctx.fillStyle = '#57534e';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#1c1917';
                ctx.fillRect(75, 240, 320, 170);
                ctx.fillStyle = '#e2e8f0';
                ctx.fillRect(145, 305, 225, 92);
                ctx.fillStyle = '#ea580c';
                ctx.fillRect(175, 45, 82, 220);
            } else {
                // PAGE 9 CIRCLE: Open Switchgear R-Y-B Busbar Chamber & Laptop
                ctx.fillStyle = '#3f444c';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#cbd5e1';
                ctx.fillRect(35, 20, 410, 350);
                ctx.fillStyle = '#1e242b';
                ctx.fillRect(275, 35, 110, 310);
                ctx.fillStyle = '#dc2626'; ctx.fillRect(300, 40, 16, 300);
                ctx.fillStyle = '#eab308'; ctx.fillRect(325, 40, 16, 300);
                ctx.fillStyle = '#2563eb'; ctx.fillRect(350, 40, 16, 300);
                ctx.fillStyle = '#11161d';
                ctx.fillRect(130, 245, 210, 130);
                ctx.fillStyle = '#f1f5f9';
                ctx.fillRect(142, 256, 186, 106);
            }

            ctx.restore();
            return canvas.toDataURL('image/png');
        }

        // =========================================================================
        // 2. ALL 14 CIRCULAR PHOTOGRAPHS METADATA & EXACT PDF BOUNDING BOXES
        // =========================================================================
        const brochurePhotos = [
            {
                id: 0,
                key: "p2_md",
                page: 2,
                crop: { x: 0.018, y: 0.025, w: 0.475, h: 0.358 },
                code: "PAGE 02 · TOP CIRCLE",
                title: "Prakash Patil — Managing Director",
                category: "Leadership",
                caption: "Managing Director Mr. Prakash Patil at Madhur Electricals Head Office, Nashik.",
                src: ""
            },
            {
                id: 1,
                key: "p2_panel",
                page: 2,
                crop: { x: 0.018, y: 0.478, w: 0.475, h: 0.358 },
                code: "PAGE 02 · BOTTOM CIRCLE",
                title: "Control & Relay Panel Testing",
                category: "Substation Commissioning",
                caption: "Indoor control & relay panel testing with live green bar-graph display and field workstation.",
                src: ""
            },
            {
                id: 2,
                key: "p3_scheme",
                page: 3,
                crop: { x: 0.032, y: 0.025, w: 0.445, h: 0.330 },
                code: "PAGE 03 · CIRCLE",
                title: "Protection Logic & Schematic Engineering",
                category: "Protection Schemes",
                caption: "Mobile engineering workstation running protection relay logic schematics.",
                src: ""
            },
            {
                id: 3,
                key: "p4_outdoor",
                page: 4,
                crop: { x: 0.026, y: 0.040, w: 0.445, h: 0.252 },
                code: "PAGE 04 · TOP CIRCLE",
                title: "Outdoor EHV Substation Yard Testing",
                category: "Outdoor Substation",
                caption: "Testing crew in safety helmets conducting outdoor EHV substation diagnostics.",
                src: ""
            },
            {
                id: 4,
                key: "p4_indoor",
                page: 4,
                crop: { x: 0.052, y: 0.540, w: 0.370, h: 0.222 },
                code: "PAGE 04 · MIDDLE CIRCLE",
                title: "Indoor HT/LT Switchgear Lineup",
                category: "Indoor Substation",
                caption: "Multi-bay indoor HT/LT switchgear corridor undergoing preventive maintenance.",
                src: ""
            },
            {
                id: 5,
                key: "p4_relay",
                page: 4,
                crop: { x: 0.142, y: 0.790, w: 0.260, h: 0.162 },
                code: "PAGE 04 · BOTTOM CIRCLE",
                title: "Secondary Injection Relay Testing Setup",
                category: "Relay Calibration",
                caption: "Omicron secondary current injection test kit connected to laptop for numerical relay testing.",
                src: ""
            },
            {
                id: 6,
                key: "p5_team",
                page: 5,
                crop: { x: 0.028, y: 0.018, w: 0.448, h: 0.320 },
                code: "PAGE 05 · TOP CIRCLE",
                title: "2-Engineer Panel Diagnostics Team",
                category: "Team Collaboration",
                caption: "Two engineers performing on-site numerical relay secondary injection and trip verification.",
                src: ""
            },
            {
                id: 7,
                key: "p5_spares",
                page: 5,
                crop: { x: 0.060, y: 0.520, w: 0.360, h: 0.220 },
                code: "PAGE 05 · MIDDLE CIRCLE",
                title: "OEM Diagnostic Interfaces & Spares Kit",
                category: "Adaptability & Spares",
                caption: "Specialized OEM switchgear trip-unit diagnostic modules and test leads in protective foam case.",
                src: ""
            },
            {
                id: 8,
                key: "p6_scada",
                page: 6,
                crop: { x: 0.018, y: 0.020, w: 0.460, h: 0.320 },
                code: "PAGE 06 · TOP CIRCLE",
                title: "ABB SSC600 Smart Substation SLD HMI",
                category: "IEC 61850 Automation",
                caption: "ABB SSC600 unit and touchscreen HMI displaying Single Line Diagram (Display Page 1).",
                src: ""
            },
            {
                id: 9,
                key: "p6_wiring",
                page: 6,
                crop: { x: 0.060, y: 0.540, w: 0.360, h: 0.220 },
                code: "PAGE 06 · MIDDLE CIRCLE",
                title: "Precision Control Panel IED Wiring",
                category: "Panel Assembly & Wiring",
                caption: "High-precision ferruled terminal wiring and communication cabling behind numerical relay.",
                src: ""
            },
            {
                id: 10,
                key: "p6_fat",
                page: 6,
                crop: { x: 0.140, y: 0.790, w: 0.265, h: 0.162 },
                code: "PAGE 06 · BOTTOM CIRCLE",
                title: "Factory Acceptance Testing (FAT) Engineer",
                category: "Manpower Outsourcing",
                caption: "Service engineer in reflective safety vest executing Factory Acceptance Testing at relay panel.",
                src: ""
            },
            {
                id: 11,
                key: "p7_omicron",
                page: 7,
                crop: { x: 0.018, y: 0.020, w: 0.460, h: 0.320 },
                code: "PAGE 07 · TOP CIRCLE",
                title: "Secondary Current Injection Calibration Desk",
                category: "Testing Equipment",
                caption: "Stacked injection test kits, UPS power source, dual diagnostic laptops, and digital multimeter.",
                src: ""
            },
            {
                id: 12,
                key: "p7_hv",
                page: 7,
                crop: { x: 0.060, y: 0.540, w: 0.360, h: 0.220 },
                code: "PAGE 07 · MIDDLE CIRCLE",
                title: "35kV High-Voltage Dielectric Test Kit",
                category: "HV Testing",
                caption: "Portable 35kV High-Voltage dielectric test cylinder and control unit.",
                src: ""
            },
            {
                id: 13,
                key: "p9_busbar",
                page: 9,
                crop: { x: 0.020, y: 0.020, w: 0.450, h: 0.320 },
                code: "PAGE 09 · CIRCLE",
                title: "Switchgear R-Y-B Busbar & Diagnostics",
                category: "Operational Excellence",
                caption: "Open HT/LT switchgear cabinet showing R-Y-B main busbar chamber and diagnostic workstation.",
                src: ""
            }
        ];

        // =========================================================================
        // 3. ALL 25 CALIBRATED TESTING EQUIPMENTS (Page 7)
        // =========================================================================
        const equipmentList = [
            { id: 1, name: "VIDAR TEST KIT", qty: "01 No.", category: "Switchgear & Breaker", desc: "Vacuum interrupter integrity tester for VCB bottles" },
            { id: 2, name: "TIME ANALYSER (TIMER)", qty: "05 Nos.", category: "Switchgear & Breaker", desc: "Circuit breaker open/close operational timing analyzer" },
            { id: 3, name: "PRIMARY CURRENT INJ. KIT", qty: "04 Nos.", category: "Relay & Injection", desc: "High-current primary injection set for CT & protection loops" },
            { id: 4, name: "SECONDARY CURRENT INJ. KIT", qty: "01 No.", category: "Relay & Injection", desc: "Precision secondary injection test set for numerical relays" },
            { id: 5, name: "TRANSFORMER TEST KIT", qty: "02 Nos.", category: "Transformer & Oil", desc: "Multi-function power & distribution transformer test kit" },
            { id: 6, name: "WINDING RESISTANCE KIT", qty: "01 No.", category: "Transformer & Oil", desc: "DC winding resistance meter for power transformers" },
            { id: 7, name: "OIL BDV TEST KIT (100 kV)", qty: "01 No.", category: "Transformer & Oil", desc: "100 kV automatic transformer oil dielectric breakdown tester" },
            { id: 8, name: "TRAFO OIL TEST SETUP", qty: "01 No.", category: "Transformer & Oil", desc: "Complete transformer insulating oil diagnostic test setup" },
            { id: 9, name: "MEGGER 5KV", qty: "04 Nos.", category: "Insulation & HV", desc: "5kV High-voltage insulation resistance (IR / PI) tester" },
            { id: 10, name: "MEGGER 1KV", qty: "03 Nos.", category: "Insulation & HV", desc: "1kV Insulation resistance tester for LT switchgear & cables" },
            { id: 11, name: "EARTH TESTER", qty: "02 Nos.", category: "Insulation & HV", desc: "Substation earth grid & ground electrode resistance tester" },
            { id: 12, name: "GAS LEAKAGE DETECTOR", qty: "02 Nos.", category: "Switchgear & Breaker", desc: "SF6 gas circuit breaker leakage detection instrument" },
            { id: 13, name: "CONTACT RESISTANCE KIT", qty: "04 Nos.", category: "Switchgear & Breaker", desc: "Micro-ohmmeter (CRM) for breaker contact & busbar joints" },
            { id: 14, name: "HV TEST SET UPTO 35KV", qty: "01 No.", category: "Insulation & HV", desc: "High-voltage dielectric withstand (Hi-Pot) test set up to 35kV" },
            { id: 15, name: "AC/DC SOURCE", qty: "01 No.", category: "Relay & Injection", desc: "Variable auxiliary AC/DC power source for control panels" },
            { id: 16, name: "GRAVITY METER", qty: "01 No.", category: "Meters & OEM Kits", desc: "Battery bank electrolyte specific gravity measurement meter" },
            { id: 17, name: "LEAKAGE CURRENT METER", qty: "01 No.", category: "Meters & OEM Kits", desc: "Precision milliampere leakage current clamp meter" },
            { id: 18, name: "MULTIMETER", qty: "04 Nos.", category: "Meters & OEM Kits", desc: "Industrial True-RMS digital multimeters" },
            { id: 19, name: "CLAMP ON METER", qty: "03 Nos.", category: "Meters & OEM Kits", desc: "AC/DC digital clamp-on ammeters" },
            { id: 20, name: "CT POLARITY TESTER", qty: "02 Nos.", category: "Relay & Injection", desc: "Current transformer polarity verification unit" },
            { id: 21, name: "MEDIUM VTG. DETECTOR", qty: "01 No.", category: "Insulation & HV", desc: "Medium Voltage live-line safety potential detector" },
            { id: 22, name: "LOW VTG. DETECTOR", qty: "01 No.", category: "Insulation & HV", desc: "Low Voltage potential presence safety detector" },
            { id: 23, name: "IMPACT WRENCH (BOSCH)", qty: "01 No.", category: "Switchgear & Breaker", desc: "Heavy-duty Bosch motorized impact wrench for busbars" },
            { id: 24, name: "SIEMENS SENTRON WL", qty: "01 No.", category: "Meters & OEM Kits", desc: "Dedicated OEM test & diagnostic kit for Siemens Sentron WL ACBs" },
            { id: 25, name: "ABB E-KIP T&P TEST KIT", qty: "01 No.", category: "Meters & OEM Kits", desc: "Dedicated OEM programming & trip test kit for ABB Ekip units" }
        ];

        // =========================================================================
        // 4. ALL 28 CLIENT REFERENCES (Page 8)
        // =========================================================================
        const clientList = [
            { name: "MAHATRANSCO (MSETCL)", sub: "Maharashtra State Electricity Transmission Co.", sector: "Power & Utilities" },
            { name: "MAHADISCOM (MSEDCL)", sub: "Maharashtra State Electricity Distribution Co.", sector: "Power & Utilities" },
            { name: "AM/NS INDIA", sub: "ArcelorMittal Nippon Steel · 33/220kV EHV AMC", sector: "Steel, Oil & Heavy Ind." },
            { name: "RELIANCE INDUSTRIES", sub: "Reliance Industries Limited · Power & Refining", sector: "Steel, Oil & Heavy Ind." },
            { name: "SUZLON ENERGY LTD.", sub: "33/220kV EHV Wind Substation O&M (AMC)", sector: "Wind & Renewables" },
            { name: "ENERCON (WINDWORLD)", sub: "33/220kV EHV Wind Substation O&M (AMC)", sector: "Wind & Renewables" },
            { name: "NAYARA ENERGY", sub: "Oil Refinery 33/220kV EHV Substation AMC", sector: "Steel, Oil & Heavy Ind." },
            { name: "JSW WIND ENERGY", sub: "JSW Energy & Wind Substation O&M", sector: "Wind & Renewables" },
            { name: "INOX WIND ENERGY", sub: "Greening India · 33/220kV EHV Substation AMC", sector: "Wind & Renewables" },
            { name: "JINDAL STEEL & POWER", sub: "Steel & Captive Power Switchgear Services", sector: "Steel, Oil & Heavy Ind." },
            { name: "ESSAR STEEL", sub: "Heavy Steel Plant HT/LT Switchgear Services", sector: "Steel, Oil & Heavy Ind." },
            { name: "ESSAR POWER", sub: "Thermal & Captive Power Generation Substations", sector: "Power & Utilities" },
            { name: "ESSAR OIL", sub: "Refinery Substation Testing & Commissioning", sector: "Steel, Oil & Heavy Ind." },
            { name: "MAHINDRA RISE", sub: "Automotive & Industrial Manufacturing Plants", sector: "Steel, Oil & Heavy Ind." },
            { name: "SEMBCORP", sub: "Sembcorp Green Infra Wind & Solar Assets", sector: "Wind & Renewables" },
            { name: "CONTINUUM ENERGY", sub: "Continuum Green Energy Wind/Solar Substations", sector: "Wind & Renewables" },
            { name: "KIRLOSKAR FERROUS", sub: "Kirloskar Ferrous Industries Ltd.", sector: "Steel, Oil & Heavy Ind." },
            { name: "WONDER CEMENT", sub: "Integrated Cement Plant Substation Testing", sector: "Steel, Oil & Heavy Ind." },
            { name: "TAPARIA TOOLS LTD.", sub: "ISO-9001 Hand Tools Manufacturing · Nashik", sector: "Steel, Oil & Heavy Ind." },
            { name: "ISMT LIMITED", sub: "Seamless Tube & Alloy Steel Manufacturing", sector: "Steel, Oil & Heavy Ind." },
            { name: "JINDAL POLY FILMS", sub: "BOPP & Polyester Film Plant Switchgear", sector: "Steel, Oil & Heavy Ind." },
            { name: "KSB PUMPS", sub: "Industrial Pumps & Valves Manufacturing", sector: "Steel, Oil & Heavy Ind." },
            { name: "HARDY SPICER", sub: "Hindustan Hardy Spicer Ltd. · Nashik", sector: "Steel, Oil & Heavy Ind." },
            { name: "REMI METALS (INDIA)", sub: "Alloy & Stainless Steel Plant", sector: "Steel, Oil & Heavy Ind." },
            { name: "SUPREME INDUSTRIES", sub: "People Who Know Plastics Best", sector: "Steel, Oil & Heavy Ind." },
            { name: "BGPPL", sub: "BILT Graphic Paper Products Limited", sector: "Steel, Oil & Heavy Ind." },
            { name: "SEAGRAM'S", sub: "Industrial Beverage & Distillery Plant", sector: "Steel, Oil & Heavy Ind." },
            { name: "BOMBAY DYEING", sub: "Textiles & Industrial Manufacturing", sector: "Steel, Oil & Heavy Ind." }
        ];

        // =========================================================================
        // 5. TRUE CIRCULAR PDF EXTRACTION & CIRCULAR GALLERY RENDERER
        // =========================================================================
        let cachedPdfPages = {};
        let activeLightboxPhotoId = 0;

        function initializePhotoSources() {
            brochurePhotos.forEach(p => {
                if (!p.src) {
                    p.src = generateRealisticBrochureCanvas(p.id);
                }
            });
            syncAllDomPhotoElements();
            renderFullPhotoArchiveGrid();
        }

        function syncAllDomPhotoElements() {
            document.querySelectorAll('.pdf-photo-el').forEach(img => {
                const id = parseInt(img.getAttribute('data-pdf-photo'), 10);
                const photoObj = brochurePhotos.find(p => p.id === id);
                if (photoObj) {
                    img.src = photoObj.src;
                }
            });
        }

        // Renders all 14 photos in strict 1:1 circular lenses
        function renderFullPhotoArchiveGrid() {
            const grid = document.getElementById('fullPhotoArchiveGrid');
            if (!grid) return;

            grid.innerHTML = brochurePhotos.map(p => `
                <div onclick="openLightbox(${p.id})" class="bento-card p-6 cursor-pointer group flex flex-col items-center text-center justify-between">
                    <div class="circular-lens w-44 h-44 sm:w-48 sm:h-48 my-2">
                        <div class="circular-lens-inner">
                            <img src="${p.src}" alt="${p.title}">
                        </div>
                    </div>
                    <div class="mt-4">
                        <span class="inline-block px-3 py-0.5 rounded-full bg-apple-canvas text-apple-blue font-mono text-[10px] font-semibold">
                            ${p.code}
                        </span>
                        <h4 class="font-display font-bold text-base text-apple-ink mt-2 group-hover:text-apple-blue transition leading-snug">
                            ${p.title}
                        </h4>
                        <p class="text-xs text-apple-muted mt-1 line-clamp-2">
                            ${p.caption}
                        </p>
                    </div>
                </div>
            `).join('');
        }

        // Crops photo from PDF canvas AND applies a true circular clip mask (96% radius)
        // so any dark slate PDF page corners outside the brochure circle are removed!
        function cropCircularFromCachedPage(photoItem) {
            const pageCanvas = cachedPdfPages[photoItem.page];
            if (!pageCanvas) return;

            const sx = Math.max(0, photoItem.crop.x * pageCanvas.width);
            const sy = Math.max(0, photoItem.crop.y * pageCanvas.height);
            const sw = Math.min(pageCanvas.width - sx, photoItem.crop.w * pageCanvas.width);
            const sh = Math.min(pageCanvas.height - sy, photoItem.crop.h * pageCanvas.height);

            const diameter = 520;
            const outCanvas = document.createElement('canvas');
            outCanvas.width = diameter;
            outCanvas.height = diameter;
            const ctx = outCanvas.getContext('2d');

            // Radial circular mask slightly inset (0.485 * diameter) to trim outer PDF background
            ctx.save();
            ctx.beginPath();
            ctx.arc(diameter / 2, diameter / 2, diameter * 0.49, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();

            // Center-crop square from bounding box into circular aperture
            const side = Math.min(sw, sh);
            const cx = sx + (sw - side) / 2;
            const cy = sy + (sh - side) / 2;

            ctx.drawImage(pageCanvas, cx, cy, side, side, 0, 0, diameter, diameter);
            ctx.restore();

            photoItem.src = outCanvas.toDataURL('image/png');
        }

        function openLightbox(photoId) {
            activeLightboxPhotoId = photoId;
            const p = brochurePhotos.find(item => item.id === photoId) || brochurePhotos[0];
            document.getElementById('lightboxMeta').textContent = `${p.code} · ${p.category.toUpperCase()}`;
            document.getElementById('lightboxTitle').textContent = p.title;
            document.getElementById('lightboxCaption').textContent = p.caption;
            document.getElementById('lightboxImg').src = p.src;
            document.getElementById('photoLightboxModal').classList.remove('hidden');
        }

        function closeLightbox() {
            document.getElementById('photoLightboxModal').classList.add('hidden');
        }

        function nudgeCurrentPhoto(dx, dy, dw, dh) {
            const p = brochurePhotos.find(item => item.id === activeLightboxPhotoId);
            if (!p) return;
            if (!cachedPdfPages[p.page]) {
                showToast('Select "Madhur Electricals Profile 1 (1).pdf" first to fine-tune raw PDF circular cutouts.');
                return;
            }
            p.crop.x = Math.max(0, Math.min(0.85, p.crop.x + dx));
            p.crop.y = Math.max(0, Math.min(0.85, p.crop.y + dy));
            p.crop.w = Math.max(0.08, Math.min(0.95, p.crop.w + dw));
            p.crop.h = Math.max(0.08, Math.min(0.95, p.crop.h + dh));

            cropCircularFromCachedPage(p);
            document.getElementById('lightboxImg').src = p.src;
            syncAllDomPhotoElements();
            renderFullPhotoArchiveGrid();
        }

        async function extractPhotosFromPDF(eventOrFile) {
            const file = eventOrFile?.target ? eventOrFile.target.files?.[0] : eventOrFile;
            if (!file) return;

            const statusBox = document.getElementById('pdfExtractStatus');
            const statusText = document.getElementById('pdfExtractText');
            const statusPct = document.getElementById('pdfExtractPct');
            const headerBannerText = document.getElementById('pdfStatusHeaderText');
            if (statusBox) statusBox.classList.remove('hidden');

            try {
                if (window.pdfjsLib) {
                    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                }
                const arrayBuffer = await file.arrayBuffer();
                const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

                const uniquePages = [...new Set(brochurePhotos.map(p => p.page))];
                for (let idx = 0; idx < uniquePages.length; idx++) {
                    const pageNum = uniquePages[idx];
                    if (pageNum <= pdf.numPages) {
                        const page = await pdf.getPage(pageNum);
                        const viewport = page.getViewport({ scale: 3.0 });
                        const pageCanvas = document.createElement('canvas');
                        pageCanvas.width = viewport.width;
                        pageCanvas.height = viewport.height;
                        await page.render({ canvasContext: pageCanvas.getContext('2d'), viewport }).promise;
                        cachedPdfPages[pageNum] = pageCanvas;
                    }
                    const pct = Math.round(((idx + 1) / uniquePages.length) * 100);
                    if (statusPct) statusPct.textContent = `${pct}%`;
                    if (statusText) statusText.textContent = `Rendered Page ${pageNum} at 3× Retina scale...`;
                }

                brochurePhotos.forEach(item => cropCircularFromCachedPage(item));

                syncAllDomPhotoElements();
                renderFullPhotoArchiveGrid();

                if (statusText) statusText.textContent = `All 14 circular photos extracted and fitted into circular frames!`;
                if (headerBannerText) {
                    headerBannerText.innerHTML = `<strong class="text-emerald-400">✓ 14 Original Circular Photos Synced</strong> from <strong class="text-white">${file.name}</strong> and embedded for 3-file download.`;
                }
                showToast('Synced all 14 circular photos from your PDF!');
            } catch (err) {
                console.error(err);
                showToast('Could not read PDF file. Please select "Madhur Electricals Profile 1 (1).pdf".');
            }
        }

        // Global Drag-and-Drop PDF Anywhere
        window.addEventListener('dragover', (e) => {
            e.preventDefault();
            document.body.classList.add('dropzone-active');
        });
        window.addEventListener('dragleave', (e) => {
            if (e.target === document.body || e.clientY <= 0) {
                document.body.classList.remove('dropzone-active');
            }
        });
        window.addEventListener('drop', (e) => {
            e.preventDefault();
            document.body.classList.remove('dropzone-active');
            const file = e.dataTransfer?.files?.[0];
            if (file && file.type === 'application/pdf') {
                extractPhotosFromPDF(file);
            }
        });

        // =========================================================================
        // 6. EXPERTISE FILTER, 25 TEST KITS RENDERER & 28 CLIENTS FILTER
        // =========================================================================
        function filterExpertise(cat) {
            document.querySelectorAll('.exp-tab').forEach(btn => {
                const active = btn.getAttribute('data-exp-btn') === cat;
                btn.className = active
                    ? "exp-tab px-4 py-1.5 rounded-full text-xs font-semibold bg-white text-apple-ink shadow-sm transition"
                    : "exp-tab px-4 py-1.5 rounded-full text-xs font-semibold text-apple-muted hover:text-apple-ink transition";
            });
            document.querySelectorAll('[data-exp-card]').forEach(card => {
                const cardCat = card.getAttribute('data-exp-card');
                card.style.display = (cat === 'all' || cardCat === cat) ? 'flex' : 'none';
            });
        }

        let activeEquipmentCat = 'all';

        function setEquipmentFilter(cat) {
            activeEquipmentCat = cat;
            document.querySelectorAll('.eq-filter-btn').forEach(btn => {
                const isSelected = btn.getAttribute('data-eq-cat') === cat;
                btn.className = isSelected
                    ? "eq-filter-btn px-4 py-2 rounded-full text-xs font-semibold bg-apple-blue text-white transition"
                    : "eq-filter-btn px-4 py-2 rounded-full text-xs font-semibold bg-white/5 text-white/75 hover:bg-white/10 transition";
            });
            renderEquipment();
        }

        function renderEquipment() {
            const query = (document.getElementById('equipmentSearch')?.value || '').toLowerCase();
            const container = document.getElementById('equipmentContainer');
            if (!container) return;

            const filtered = equipmentList.filter(item => {
                const matchesQuery = item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
                const matchesCat = activeEquipmentCat === 'all' || item.category === activeEquipmentCat;
                return matchesQuery && matchesCat;
            });

            container.innerHTML = filtered.map(item => `
                <div class="bento-card-dark p-5 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between text-xs mb-3">
                            <span class="font-mono text-white/45">#${String(item.id).padStart(2, '0')}</span>
                            <span class="px-2.5 py-0.5 rounded-full bg-white/10 text-sky-400 font-mono text-[11px] font-semibold">${item.qty}</span>
                        </div>
                        <h4 class="font-display font-semibold text-sm text-white leading-snug">${item.name}</h4>
                        <p class="text-xs text-white/55 mt-1.5 leading-relaxed">${item.desc}</p>
                    </div>
                    <div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px]">
                        <span class="text-white/45 truncate">${item.category}</span>
                        <span class="text-apple-emerald font-semibold shrink-0">● Calibrated</span>
                    </div>
                </div>
            `).join('');
        }

        function filterClients(sector) {
            const container = document.getElementById('clientGrid');
            if (!container) return;

            document.querySelectorAll('.client-tab').forEach(btn => {
                const match = (sector === 'all' && btn.textContent.includes('All')) ||
                              (sector !== 'all' && btn.textContent.includes(sector.split(' ')[0]));
                btn.className = match
                    ? "client-tab px-4 py-1.5 rounded-full text-xs font-semibold bg-white text-apple-ink shadow-sm transition"
                    : "client-tab px-4 py-1.5 rounded-full text-xs font-semibold text-apple-muted hover:text-apple-ink transition";
            });

            const filtered = sector === 'all' ? clientList : clientList.filter(c => c.sector === sector);

            container.innerHTML = filtered.map((c, idx) => `
                <div class="bento-card p-4 bg-apple-canvas/40 flex flex-col justify-between min-h-[112px]">
                    <div class="flex items-center justify-between text-[10px] text-apple-subtle font-mono">
                        <span>${String(idx + 1).padStart(2, '0')}</span>
                        <span class="w-1.5 h-1.5 rounded-full bg-apple-blue"></span>
                    </div>
                    <div class="my-1.5">
                        <div class="font-display font-bold text-xs sm:text-sm text-apple-ink leading-snug">${c.name}</div>
                        <div class="text-[11px] text-apple-muted mt-0.5 line-clamp-2">${c.sub}</div>
                    </div>
                </div>
            `).join('');
        }

        // =========================================================================
        // 7. MODALS, CLIPBOARD & 3-FILE EXPORTER (index.html, style.css, script.js)
        // =========================================================================
        function toggleMobileDrawer() {
            const drawer = document.getElementById('mobileDrawer');
            const icon = document.getElementById('mobileDrawerIcon');
            if (!drawer) return;
            const isHidden = drawer.classList.toggle('hidden');
            if (icon) icon.className = isHidden ? 'fa-solid fa-bars text-xs' : 'fa-solid fa-xmark text-xs';
        }

        function showToast(msg) {
            const toast = document.getElementById('toast');
            const msgEl = document.getElementById('toastMsg');
            if (!toast || !msgEl) return;
            msgEl.textContent = msg;
            toast.classList.remove('hidden');
            setTimeout(() => toast.classList.add('hidden'), 3400);
        }

        function copyText(text, label) {
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            showToast(`Copied ${label}: ${text}`);
        }

        function copyAllRegistrations() {
            const sheet = `MADHUR ELECTRICALS (CONSULTANTS & ENGINEERS) — STATUTORY REGISTRATIONS
Govt. Licensed Electrical Contractor: MC-13897
Licensed Electrical Supervisor: MS-32857
GST Reg. No.: AHJPP2285JST001
PAN No.: AHJPP2285J
Udyam Reg. No.: UDYAM-MH-23-0101319
P.F. Reg. No.: MH/54199
ESIC Code: 36000045640000905
Shop Act Reg. No.: 3013/4`;
            copyText(sheet, 'All 8 Statutory Credentials');
        }

        function openPhotoSyncModal() {
            document.getElementById('photoSyncModal').classList.remove('hidden');
        }
        function closePhotoSyncModal() {
            document.getElementById('photoSyncModal').classList.add('hidden');
        }
        function openDownloadModal() {
            document.getElementById('downloadModal').classList.remove('hidden');
        }
        function closeDownloadModal() {
            document.getElementById('downloadModal').classList.add('hidden');
        }

        function handleInquirySubmit(e) {
            e.preventDefault();
            const name = document.getElementById('formName').value;
            const company = document.getElementById('formCompany').value;
            showToast(`Inquiry received from ${name} (${company}). Our team will contact you shortly.`);
            e.target.reset();
        }

        function generateThreeSeparateFiles() {
            const styleEl = document.querySelector('style');
            const cssContent = `/* ==========================================================================
   MADHUR ELECTRICALS (CONSULTANTS & ENGINEERS) - style.css
   Apple Minimalist Design System & Circular Photo Lens Architecture
   ========================================================================== */\n` + (styleEl ? styleEl.innerHTML.trim() : '');

            const scriptEl = document.getElementById('appScript');
            let rawJs = scriptEl ? scriptEl.innerHTML.trim() : '';
            const serializedPhotos = JSON.stringify(brochurePhotos, null, 4);
            rawJs = rawJs.replace(/const brochurePhotos = \[[\s\S]*?\];/, `const brochurePhotos = ${serializedPhotos};`);

            const jsContent = `/* ==========================================================================
   MADHUR ELECTRICALS (CONSULTANTS & ENGINEERS) - script.js
   14 Circular Brochure Photos, 25 Calibrated Test Kits, 28 Clients & PDF Engine
   ========================================================================== */\n` + rawJs;

            const cloneDoc = document.documentElement.cloneNode(true);
            const cloneStyle = cloneDoc.querySelector('style');
            if (cloneStyle) {
                const linkTag = document.createElement('link');
                linkTag.rel = 'stylesheet';
                linkTag.href = 'style.css';
                cloneStyle.parentNode.replaceChild(linkTag, cloneStyle);
            }
            const cloneScript = cloneDoc.querySelector('#appScript');
            if (cloneScript) {
                const extScript = document.createElement('script');
                extScript.src = 'script.js';
                cloneScript.parentNode.replaceChild(extScript, cloneScript);
            }
            ['#downloadModal', '#photoSyncModal', '#photoLightboxModal'].forEach(sel => {
                const m = cloneDoc.querySelector(sel);
                if (m) m.classList.add('hidden');
            });

            const htmlContent = '<!DOCTYPE html>\n<html lang="en" class="scroll-smooth">\n' + cloneDoc.innerHTML + '\n</html>';

            return {
                'index.html': htmlContent,
                'style.css': cssContent,
                'script.js': jsContent
            };
        }

        function triggerDownload(filename, content, mime) {
            const blob = new Blob([content], { type: mime });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        function downloadSingleFile(filename) {
            const files = generateThreeSeparateFiles();
            const mimes = {
                'index.html': 'text/html;charset=utf-8',
                'style.css': 'text/css;charset=utf-8',
                'script.js': 'application/javascript;charset=utf-8'
            };
            triggerDownload(filename, files[filename], mimes[filename]);
            showToast(`Downloaded ${filename}`);
        }

        function downloadAllThreeFiles() {
            const files = generateThreeSeparateFiles();
            triggerDownload('index.html', files['index.html'], 'text/html;charset=utf-8');
            setTimeout(() => {
                triggerDownload('style.css', files['style.css'], 'text/css;charset=utf-8');
            }, 350);
            setTimeout(() => {
                triggerDownload('script.js', files['script.js'], 'application/javascript;charset=utf-8');
                showToast('Downloaded index.html, style.css, and script.js!');
            }, 700);
        }

        window.addEventListener('DOMContentLoaded', () => {
            initializePhotoSources();
            renderEquipment();
            filterClients('all');
        });
