# StreamBank BreakFix — AVS Rack Room Mobile Simulator

A standalone, mobile-first **AVS Rack Room & Livestream Troubleshooting Simulator** built directly from your **Rack Room Standard Operating Procedure (SOP)**.

Train on real broadcast & streambank break-fix scenarios across **Rack 1**, **Rack 2**, and **Rack 3** with zero horizontal scroll, interactive visual wiring, dual 2U Level Proc & Encoder Card Frame workbenches, Ross DashBoard topology, and a live **YouTube Live Control Room** monitor.

## Play Live
Open directly on mobile or desktop via GitHub Pages:
https://samwize86.github.io/streambank-breakfix/

## Key Features
- **YouTube Live Control Room (`YT Live`):** Interactive livestream watch & health dashboard showing live animated video preview, bouncing stereo VU audio meters, **Packet Loss**, **Audio Delay / Lip-Sync offset**, **No SD Card Media**, **No Video / No Audio from Encoders**, **RTMP Ingest Status**, **CID validation**, and live producer/viewer chat alerts—all reacting in real time to physical Rack 1, Rack 2, and Rack 3 state.
- **Switchable Rack 1, Rack 2 & Rack 3 Portrait Cabinets:**
  - **Rack 1 (`STREAMS-RACK-01`):** Core Routers (`U42`), Core Network Switch (`U41–40`), Inter-Rack Networking Patch Panel for Racks 2 & 3 (`U39–38`) routing all devices through the switch to the routers, a passive ~100-patch facility bay (`U36–26`) with visible alternating **purple and black** wiring (non-interactive for training), and Sequential PDU (`U20`).
  - **Rack 2 (`STREAMS-RACK-02`):** Top 1U **Ross Ultrix** router (`U42`), 2U **Downflow / Waterfall Patch Panel** (`U41` Video Out ↓ `U40` Video In; first 4 Always-On/Live Feed, next 8 StreamBank 1–8), **StreamBank 1–8 CFMs** (`U39–38`), **4×1U Captions (AI Media)** slots (`U37–34`, visible reference only — excluded from training), 2U **StreamBank 1–8 Level Processors** (`U33–32`), 2U **StreamBank 1–8 Encoder Cards** (`U31–30`), 2U **CFM Dashboard 1, 2, 3 • Always-On Stream Feed** (`U29–28`), and Sequential PDU (`U20`).
  - **Rack 3 (`STREAMS-RACK-03`):** Top 1U **Always-On SD Card Stream Caster** (`U42`, interactive SDXC media slot + Loop `"1"` indicator), 1U dual half-rack **Echo Test CFM** & **Audio Cal CFM** (`U41`), **Dual Q-SYS Cores** (`U34–31`, enforcing the **Mimo Panel disconnect rule**), and Sequential PDU (`U20`).
- **Live Visual Wiring & Panduit Vertical Raceway:** Real DOM-anchored Cat6A, 12G-SDI, Audio, and Mimo cables drape visibly across each rack when messy and snap neatly into the slotted right-side Panduit duct with Velcro cinch straps and crisp white TIA-606 wrap labels when dressed and labeled.
- **18 Playable AVS SOP Tickets (L1–L3) + Free Sandbox + SOP Field Manual:** Covers Rack 1 core switch/router patching & packet loss, Downflow patch overrides, StreamBank 1–8 CFMs & CFM Dashboards 1–3, ESD-safe 20–30s hard card reseating across separate 2U Level Proc & 2U Encoder frames (with rear-wall door alarms and odd-slot airflow rules), Always-On SD Card Caster & Loop `"1"` recovery, Mimo panel script disruption, RTMP/CID timeout recovery, and strict **Top-to-Bottom Power-Down / Bottom-to-Top Power-Up** PDU sequences.
