# StreamBank BreakFix — AVS Rack Room Mobile Simulator

A standalone, mobile-first **AVS Rack Room & Livestream Troubleshooting Simulator** built directly from your **Rack Room Standard Operating Procedure (SOP)**.

Train on real broadcast & streambank break-fix scenarios across **Rack 2** and **Rack 3** with zero horizontal scroll, interactive visual wiring, an Encoder Card Frame workbench, Ross DashBoard topology, and a live **YouTube Live Control Room** monitor (replacing the CLI).

## Play Live
Open directly on mobile or desktop via GitHub Pages:
https://samwize86.github.io/streambank-breakfix/

## Key Features
- **YouTube Live Control Room (`YT Live`):** Replaces the terminal CLI with an interactive livestream watch & health dashboard showing live animated video preview, bouncing stereo VU audio meters, **Packet Loss**, **Audio Delay / Lip-Sync offset**, **No Video / No Audio from Encoders**, **Closed Captions (`CC` / CEA-708)**, **RTMP Ingest Status**, **CID validation**, and live producer/viewer chat alerts—all reacting in real time to your physical rack state.
- **Switchable Rack 2 & Rack 3 Portrait Cabinets:**
  - **Rack 2 (`STREAMS-RACK-02`):** `AVS1–3` Windows dashboard workstations (Chrome Remote Desktop + front-panel physical reboot), Physical 12G-SDI BNC Patch Panel (enforcing physical override over Ultrix software routing), **Ross Ultrix** router + **Ross DashBoard** (enforcing hardwired Ethernet access), **openGear Encoder / Level Proc Card Frame** (`Slot 1/3/5/7` odd-slot cooling, `"IAP ready"`, `"CC upstream"`, twin yellow LEDs, 20–30s hard card reseat sequence, and rear-wall door open alarm!), Management Switch, and Sequential PDU.
  - **Rack 3 (`STREAMS-RACK-03`):** **Blackmagic Always-On** box (Input 1 NASA QA loop with single-play freeze vs Loop `"1"` indicator), **AudioCal & Echo Test CFMs** paired with **Dual Q-SYS Cores** (enforcing the **Mimo Panel disconnect rule**), **AI Media Closed Captions** encoder, and Sequential PDU.
- **Live Visual Wiring & Panduit Vertical Raceway:** Real DOM-anchored SDI, Cat6A, Audio, and Mimo cables drape visibly across the rack when messy and snap neatly into the slotted right-side Panduit duct with Velcro cinch straps and crisp white TIA-606 wrap labels when dressed and labeled.
- **18 Playable AVS SOP Tickets (L1–L3) + Free Sandbox + SOP Field Manual:** Covers Always-On loop freezes, Mimo panel script disruption, AVS workstation cold reboots, rear rack door alarms, physical patch overrides, packet loss cabling, 20–30s hard card reseating (Encoders, Level Proc audio delay, Scaler airflow), hardwired Ross DashBoard access, AI Media captions, RTMP/CID timeout recovery, and strict **Top-to-Bottom Power-Down / Bottom-to-Top Power-Up** PDU sequences.
