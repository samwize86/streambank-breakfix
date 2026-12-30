/* ============================================================================
   STREAMBANK BREAKFIX — DATA CATALOGS, RACK 2/3 FACTORIES, 18 SOP TICKETS
   & LIVE YOUTUBE STREAM HEALTH ENGINE
   ============================================================================ */

const TOOLS_CATALOG = [
  { id: 'esd', name: 'ESD Wrist Strap', icon: '⚡', desc: 'Ground yourself to the rack frame BEFORE pulling or reseating openGear encoder/level-proc cards.', isToggle: true },
  { id: 'inspect', name: 'Inspect / Interact', icon: '🔍', desc: 'Tap any workstation, Blackmagic loop button, Q-SYS unit, card frame, patch port, or wire to inspect & operate.' },
  { id: 'scope', name: 'SDI & Net Signal Scope', icon: '📟', desc: 'Test 12G-SDI BNC patch cords, Cat6A uplinks, and AI Media CC feeds for packet loss, CRC errors, or open circuits.' },
  { id: 'velcro', name: 'Velcro Cable Dresser', icon: '🎀', desc: 'Route messy hanging SDI/Ethernet wires cleanly into the right-side Panduit vertical duct with Velcro straps.' },
  { id: 'labeler', name: 'TIA-606 Cable Labeler', icon: '🏷️', desc: 'Apply crisp ANSI/TIA-606-C source-to-destination wrap tags directly onto rack wires.' },
  { id: 'unplug', name: 'Disconnect / Remove', icon: '🔌', desc: 'Unplug stray physical BNC patch overrides, faulted Ethernet cables, or attached Mimo diagnostic panels.' },
  { id: 'power', name: 'Sequential Power Key', icon: '⏻', desc: 'Toggle Rack PDUs and unit power switches in strict SOP order: Power-Down Top→Bottom (PDU last), Power-Up PDU First → Bottom→Top.' }
];

const PARTS_CATALOG = [
  { id: 'sdi_12g', name: '12G-SDI BNC Patch (Teal)', group: 'Broadcast Cables', media: 'sdi', color: '#06b6d4', spec: '75Ω Belden 4794R • 12G-SDI Video/CC' },
  { id: 'cat6a_blue', name: 'Cat6A Ethernet (Blue)', group: 'Network & Control', media: 'eth', color: '#3b82f6', spec: '10G Shielded • RTMP Uplink & Ross UI' },
  { id: 'cat6a_yellow', name: 'Cat6A iCap / CC (Yellow)', group: 'Network & Control', media: 'eth_cc', color: '#eab308', spec: 'Dedicated AI Media iCap / Caption Control' },
  { id: 'audio_aes', name: 'AES/XLR Audio Patch (Green)', group: 'Broadcast Cables', media: 'audio', color: '#10b981', spec: 'Balanced Digital Audio • Q-SYS Bus' },
  { id: 'mimo_panel', name: 'Mimo Diagnostic Panel', group: 'Diagnostic Gear', media: 'mimo', color: '#a855f7', spec: 'Temp attach to AudioCal/Echo CFM ONLY — disconnect after!' }
];

const FIELD_MANUAL = [
  {
    id: 'blackmagic',
    category: 'Always-On & Captions',
    name: 'Blackmagic Always-On Playback Box (Rack 3 Top)',
    summary: 'Holds SD card QA feed (NASA video / Tears of Steel) on Input 1 to verify stream artifacts & uptime 24/7.',
    rules: [
      'Required LCD Icon: Small "1" inside/beside the Play icon (Loop Mode active).',
      'Failure Mode: Standard single Play icon freezes the Always-On stream after one playthrough.',
      'Outage Timeout: Extended power drop triggers YouTube stream timeout requiring manual RTMP/CID re-init.'
    ],
    tip: 'Always confirm the Loop "1" indicator on the front LCD frame before walking out of the rack room.'
  },
  {
    id: 'qsys_audiocal',
    category: 'AudioCal & Q-SYS',
    name: 'AudioCal & Echo Test CFMs + Dual Q-SYS Cores (Rack 3)',
    summary: 'Two CFMs paired with two Q-SYS Cores running automated call-recovery and aliasing scripts.',
    rules: [
      'Q-SYS automation scripts automatically maintain dropped calls and handle audio aliasing.',
      'Mimo Panels MUST remain disconnected during normal operation.',
      'Attaching a Mimo panel is strictly for localized troubleshooting — disconnect immediately after or Q-SYS scripts break!'
    ],
    tip: 'If AudioCal or Echo Test drops audio unexpectedly, check Rack 3 first for a Mimo panel someone forgot to unplug.'
  },
  {
    id: 'avs_workstations',
    category: 'AVS, Patch & Ultrix',
    name: 'AVS1, AVS2, AVS3 Windows Workstations (Rack 2 Top)',
    summary: 'Upgraded dedicated Windows dashboard machines at the top of Rack 2 accessed via Chrome Remote Desktop.',
    rules: [
      'Nominal State: Solid green/blue front power LED and active Chrome Remote Desktop session.',
      'Outage Recovery: If a workstation appears offline/grayed out remotely, perform a physical front-panel reboot at Rack 2.'
    ],
    tip: 'Remote desktop grayed out after a power flicker? Reboot the physical box at Rack 2 U42–U40.'
  },
  {
    id: 'patch_ultrix',
    category: 'AVS, Patch & Ultrix',
    name: 'Physical SDI Patch Panel & Ross Ultrix Core (Rack 2)',
    summary: 'Ross Ultrix handles software signal routing via Ross DashBoard; the physical BNC patch bay sits directly in line.',
    rules: [
      'Physical Override Rule: Any physical BNC patch cord plugged into the patch panel directly overrides Ultrix software routes!',
      'Removing a physical patch cord immediately reverts the path back to default Ultrix software routing.',
      'Hardwired Ethernet Rule: Direct IP access to Ross DashBoard / Ultrix requires hardwired Ethernet — it will NOT load over Wi-Fi.'
    ],
    tip: 'Wrong video appearing on YouTube even though Ross DashBoard looks right? Check Rack 2 for a leftover physical BNC patch cord!'
  },
  {
    id: 'opengear_frame',
    category: 'Encoders & Card Frame',
    name: 'Encoder / Level Proc Card Frame & Hard Reseating (Rack 2)',
    summary: 'Modular openGear broadcast enclosure housing Cobalt 9992-ENC encoders, Level Processors, and Frame Sync Scalers.',
    rules: [
      'Odd-Slot Airflow Rule: Active cards occupy Slots 1, 3, 5, 7 ONLY — Slots 2, 4, 6, 8 remain open for cooling airflow.',
      'Nominal Telemetry: Front displays must read "IAP ready", "CC upstream", with TWO solid yellow LEDs lit.',
      'Hard Card Reseat SOP: Open frame door → pull release lever → extract card → WAIT 20–30 SECONDS → align rails & re-seat firmly → CLOSE DOOR IMMEDIATELY.',
      'Rear Rack Wall Alarm: Leaving the protective frame door open triggers a loud thermal/perimeter alarm on the rear rack wall!'
    ],
    tip: 'Always check Ross DashBoard to identify the exact slot (1, 3, 5, or 7) before pulling a card, and never leave the front door open.'
  },
  {
    id: 'aimedia_cc',
    category: 'Always-On & Captions',
    name: 'AI Media Closed Captions Encoder (Rack 3)',
    summary: 'Injects upstream CEA-708 closed captions via iCap cloud relay into the broadcast SDI stream for YouTube Live.',
    rules: [
      'Healthy State: Displays "CC upstream" synchronized both on AI Media and on the Encoder frame.',
      'Requires clean SDI CC-loop and healthy Yellow iCap Ethernet link to deliver live captions on YouTube.'
    ],
    tip: 'If YouTube viewers report missing captions, verify "CC upstream" on both the Encoder card and Rack 3 AI Media unit.'
  },
  {
    id: 'seq_power',
    category: 'Power & Cabling',
    name: 'Sequential Power-Down & Power-Up SOP (PDUs & Units)',
    summary: 'Strict order of operations to protect sensitive broadcast encoders and DSPs from inductive line surges.',
    rules: [
      'Power-Down Order: Turn OFF individual hardware units TOP TO BOTTOM → switch OFF Rack PDUs LAST.',
      'Power-Up Order: Switch ON primary Rack PDUs FIRST → power ON hardware units BOTTOM TO TOP.',
      'Post-Boot Verification: Confirm "IAP ready", "CC upstream", and twin yellow LEDs on active frames.'
    ],
    tip: 'Remember the rhythm: Down = Top→Bottom (PDU Last). Up = PDU First → Bottom→Top.'
  },
  {
    id: 'yt_monitor',
    category: 'Always-On & Captions',
    name: 'YouTube Live Control Room & Encoder Fault Mapping',
    summary: 'Live stream health view correlating YouTube symptoms directly to Rack 2 & Rack 3 hardware faults.',
    rules: [
      'No Video / No Audio (0 kbps): Encoder card hung (Slot 1/3), Rack 2 power off, or RTMP uplink unplugged.',
      'Audio Delay (+400–800ms): Level Proc card (Slot 5) sync buffer lockup or Q-SYS aliasing fault.',
      'Missing Audio (Video OK): Mimo panel left attached on Rack 3 disrupting Q-SYS script, or Level Proc audio fault.',
      'Packet Loss / Glitching: Damaged/messy Encoder Ethernet uplink or Scaler card (Slot 7) thermal/airflow fault.',
      'RTMP Timeout / CID Mismatch: Extended drop requires Loop check + RTMP Re-Init / CID validation in YouTube Control Room.'
    ],
    tip: 'Always open YT Live first to diagnose the exact symptom before touching rack hardware!'
  }
];

function getCareerRank(xp) {
  if (xp >= 2200) return 'Lead Broadcast Eng';
  if (xp >= 1500) return 'Senior AVS Tech';
  if (xp >= 900)  return 'AVS Broadcast Tech II';
  if (xp >= 400)  return 'AVS Rack Tech I';
  return 'AVS Trainee';
}

/* ============================================================================
   RACK 2 & RACK 3 BASE HARDWARE FACTORIES (FROM 6-PAGE SOP)
   ============================================================================ */
function createDefaultCards() {
  return [
    { slot: 1, populated: true,  id: 'enc1',  name: 'COBALT-9992-ENC-1', role: 'Primary RTMP Encoder', status: 'ok', iapReady: true, ccUpstream: true, twinYellow: true, extracted: false, dischargeReady: false, fault: null },
    { slot: 2, populated: false, id: 'open2', name: 'OPEN AIRFLOW SLOT', role: 'Cooling Gap (Keep Open)', status: 'ok', blocked: false },
    { slot: 3, populated: true,  id: 'enc2',  name: 'COBALT-9992-ENC-2', role: 'Backup RTMP Encoder',  status: 'ok', iapReady: true, ccUpstream: true, twinYellow: true, extracted: false, dischargeReady: false, fault: null },
    { slot: 4, populated: false, id: 'open4', name: 'OPEN AIRFLOW SLOT', role: 'Cooling Gap (Keep Open)', status: 'ok', blocked: false },
    { slot: 5, populated: true,  id: 'lvl1',  name: 'LEVEL-PROC-01',     role: 'Audio/Sync Level Proc', status: 'ok', iapReady: true, ccUpstream: true, twinYellow: true, extracted: false, dischargeReady: false, fault: null },
    { slot: 6, populated: false, id: 'open6', name: 'OPEN AIRFLOW SLOT', role: 'Cooling Gap (Keep Open)', status: 'ok', blocked: false },
    { slot: 7, populated: true,  id: 'scl1',  name: 'SCALER-SYNC-01',    role: '12G Frame Sync Scaler', status: 'ok', iapReady: true, ccUpstream: true, twinYellow: true, extracted: false, dischargeReady: false, fault: null },
    { slot: 8, populated: false, id: 'open8', name: 'OPEN AIRFLOW SLOT', role: 'Cooling Gap (Keep Open)', status: 'ok', blocked: false }
  ];
}

function createRackRoomBase() {
  const rack2 = {
    id: 'rack2',
    name: 'RACK 2 • AVS Control & Encoders',
    subtitle: 'AVS1–3, SDI Patch, Ross Ultrix & openGear Frame',
    devices: [
      {
        id: 'avs_cluster', uLabel: 'U42–40', uOrder: 5, type: 'avs_workstations',
        hostname: 'AVS1 / AVS2 / AVS3', model: 'Windows Dashboard Workstations (Chrome Remote Desktop)',
        poweredOn: true, status: 'ok', manualId: 'avs_workstations',
        nodes: [
          { id: 'avs1', name: 'AVS1', status: 'ok', crd: 'Online' },
          { id: 'avs2', name: 'AVS2', status: 'ok', crd: 'Online' },
          { id: 'avs3', name: 'AVS3', status: 'ok', crd: 'Online' }
        ],
        ports: []
      },
      {
        id: 'patch_sdi', uLabel: 'U38', uOrder: 4, type: 'patch_sdi',
        hostname: 'PATCH-SDI-01', model: 'Physical 12G-SDI BNC Patch Bay (Overrides Ultrix SW)',
        poweredOn: true, status: 'ok', manualId: 'patch_ultrix',
        ports: [
          { id: 'pgm_out',   label: 'PGM OUT',   kind: 'sdi', status: 'ok' },
          { id: 'enc1_in',   label: 'ENC-1 IN',  kind: 'sdi', status: 'ok' },
          { id: 'test_bars', label: 'TEST BARS', kind: 'sdi', status: 'empty' },
          { id: 'line_test', label: 'LINE TEST', kind: 'sdi', status: 'empty' }
        ]
      },
      {
        id: 'ultrix', uLabel: 'U36–35', uOrder: 3, type: 'ultrix',
        hostname: 'ROSS-ULTRIX-01', model: 'Ross Ultrix FR5 Core Router (DashBoard 10.88.4.10)',
        poweredOn: true, status: 'ok', manualId: 'patch_ultrix',
        lcdText: 'ULTRIX FR5 | SW ROUTE: PGM → ENC-1',
        crosspointError: false,
        ports: [
          { id: 'mgmt_eth', label: 'MGMT ETH', kind: 'eth', status: 'ok' },
          { id: 'sdi_pgm',  label: 'SDI PGM',  kind: 'sdi', status: 'ok' }
        ]
      },
      {
        id: 'enc_frame', uLabel: 'U32–29', uOrder: 2, type: 'enc_frame',
        hostname: 'OPENGEAR-ENC-01', model: 'openGear 8-Slot Frame (Cobalt Encoders / Level Proc / Scaler)',
        poweredOn: true, status: 'ok', manualId: 'opengear_frame',
        doorOpen: false,
        cards: createDefaultCards(),
        ports: [
          { id: 'sdi_in',   label: 'SDI IN 1', kind: 'sdi', status: 'ok' },
          { id: 'eth_rtmp', label: 'RTMP ETH', kind: 'eth', status: 'ok' }
        ]
      },
      {
        id: 'sw_mgmt', uLabel: 'U26', uOrder: 1, type: 'switch_mgmt',
        hostname: 'SW-MGMT-01', model: 'AVS Control & RTMP Uplink Switch (Hardwired LAN)',
        poweredOn: true, status: 'ok', manualId: 'patch_ultrix',
        ports: [
          { id: 'p1_ultrix', label: 'P1 ULTRIX', kind: 'eth', status: 'ok' },
          { id: 'p2_rtmp',   label: 'P2 RTMP',   kind: 'eth', status: 'ok' }
        ]
      },
      {
        id: 'pdu_r2', uLabel: 'U20', uOrder: 0, type: 'pdu',
        hostname: 'PDU-R2-MAIN', model: 'Rack 2 Primary Power Distribution Unit (20A Rail)',
        poweredOn: true, status: 'ok', manualId: 'seq_power',
        amps: 11.4, ports: []
      }
    ],
    cables: [
      { id: 'c_r2_mgmt', side: 'rack2', from: 'ultrix:mgmt_eth', to: 'sw_mgmt:p1_ultrix', media: 'eth', color: '#3b82f6', dressed: true, labeled: true, labelText: 'ULT↔SW', fault: null },
      { id: 'c_r2_rtmp', side: 'rack2', from: 'enc_frame:eth_rtmp', to: 'sw_mgmt:p2_rtmp', media: 'eth', color: '#3b82f6', dressed: true, labeled: true, labelText: 'ENC↔SW', fault: null },
      { id: 'c_r2_sdi',  side: 'rack2', from: 'ultrix:sdi_pgm', to: 'enc_frame:sdi_in', media: 'sdi', color: '#06b6d4', dressed: true, labeled: true, labelText: 'PGM↔EN', fault: null }
    ]
  };

  const rack3 = {
    id: 'rack3',
    name: 'RACK 3 • Always-On, Q-SYS & Captions',
    subtitle: 'Blackmagic Loop, AudioCal/Echo CFMs, Q-SYS & AI Media',
    devices: [
      {
        id: 'bm_box', uLabel: 'U42–41', uOrder: 5, type: 'blackmagic',
        hostname: 'BM-ALWAYS-ON', model: 'Blackmagic HyperDeck (Input 1 • NASA QA SD Card)',
        poweredOn: true, status: 'ok', manualId: 'blackmagic',
        inputLabel: 'INPUT 1 • SD CARD',
        contentName: 'NASA_QA_FEED.mov',
        loopMode: true, // true => Loop "1" icon; false => Single Play (FREEZES!)
        ports: [
          { id: 'sdi_out1', label: 'SDI OUT 1', kind: 'sdi', status: 'ok' }
        ]
      },
      {
        id: 'cfm_audiocal', uLabel: 'U38', uOrder: 4, type: 'cfm_unit',
        hostname: 'CFM-AUDIOCAL', model: 'AudioCal CFM (Paired w/ Q-SYS Core A)',
        poweredOn: true, status: 'ok', manualId: 'qsys_audiocal',
        iapReady: true, ccUpstream: true, twinYellow: true,
        mimoAttached: false,
        ports: [
          { id: 'mimo_port', label: 'MIMO PORT', kind: 'mimo', status: 'empty' },
          { id: 'qsys_link', label: 'Q-SYS A',   kind: 'audio', status: 'ok' }
        ]
      },
      {
        id: 'cfm_echotest', uLabel: 'U36', uOrder: 3, type: 'cfm_unit',
        hostname: 'CFM-ECHOTEST', model: 'Echo Test CFM (Paired w/ Q-SYS Core B)',
        poweredOn: true, status: 'ok', manualId: 'qsys_audiocal',
        iapReady: true, ccUpstream: true, twinYellow: true,
        mimoAttached: false,
        ports: [
          { id: 'mimo_port', label: 'MIMO PORT', kind: 'mimo', status: 'empty' },
          { id: 'qsys_link', label: 'Q-SYS B',   kind: 'audio', status: 'ok' }
        ]
      },
      {
        id: 'qsys_cores', uLabel: 'U34–31', uOrder: 2, type: 'qsys_cores',
        hostname: 'QSYS-CORE-A / B', model: 'Dual Q-SYS Cores (Automated Call Recovery & Aliasing)',
        poweredOn: true, status: 'ok', manualId: 'qsys_audiocal',
        coreAScriptOk: true,
        coreBScriptOk: true,
        aliasingFault: false,
        ports: [
          { id: 'core_a_in', label: 'CORE A IN', kind: 'audio', status: 'ok' },
          { id: 'core_b_in', label: 'CORE B IN', kind: 'audio', status: 'ok' }
        ]
      },
      {
        id: 'aimedia_cc', uLabel: 'U28–27', uOrder: 1, type: 'aimedia_cc',
        hostname: 'AIMEDIA-CC-01', model: 'AI Media Closed Captions Encoder (CEA-708 / iCap)',
        poweredOn: true, status: 'ok', manualId: 'aimedia_cc',
        ccUpstream: true,
        ports: [
          { id: 'icap_eth',  label: 'iCAP ETH', kind: 'eth_cc', status: 'ok' },
          { id: 'cc_bus',    label: 'CC UPLINK', kind: 'eth_cc', status: 'ok' }
        ]
      },
      {
        id: 'pdu_r3', uLabel: 'U20', uOrder: 0, type: 'pdu',
        hostname: 'PDU-R3-MAIN', model: 'Rack 3 Primary Power Distribution Unit (20A Rail)',
        poweredOn: true, status: 'ok', manualId: 'seq_power',
        amps: 8.2, ports: []
      }
    ],
    cables: [
      { id: 'c_r3_qa', side: 'rack3', from: 'cfm_audiocal:qsys_link', to: 'qsys_cores:core_a_in', media: 'audio', color: '#10b981', dressed: true, labeled: true, labelText: 'CAL↔QA', fault: null },
      { id: 'c_r3_qb', side: 'rack3', from: 'cfm_echotest:qsys_link', to: 'qsys_cores:core_b_in', media: 'audio', color: '#10b981', dressed: true, labeled: true, labelText: 'ECH↔QB', fault: null },
      { id: 'c_r3_cc', side: 'rack3', from: 'aimedia_cc:icap_eth', to: 'aimedia_cc:cc_bus', media: 'eth_cc', color: '#eab308', dressed: true, labeled: true, labelText: 'CC↔CAP', fault: null }
    ]
  };

  return { rack2, rack3 };
}

function createFreshStreamState() {
  return {
    selectedChannel: 'main', // 'always_on' | 'main' | 'audiocal'
    activeEncoderSlot: 1,    // 1 (Primary) or 3 (Backup)
    cid: 'CID-AVS-9041-A',
    expectedCid: 'CID-AVS-9041-A',
    alwaysOnCid: 'CID-AVS-QA-LOOP1',
    audioCalCid: 'CID-AVS-QSYSCAL',
    rtmpTimedOut: false,
    cidMismatch: false,
    ccPreviewOn: true,
    audioDependsOnQsys: false,
    ytInspected: false
  };
}

/* Helpers used across tickets, UI & YouTube engine */
function findDevAny(racks, devId) {
  if (!racks) return null;
  return racks.rack2.devices.find(d => d.id === devId) || racks.rack3.devices.find(d => d.id === devId) || null;
}

function hasCable(rack, a, b, opts = {}) {
  if (!rack) return false;
  return rack.cables.some(c => {
    const match = (c.from === a && c.to === b) || (c.from === b && c.to === a);
    if (!match) return false;
    if (opts.media && c.media !== opts.media) return false;
    if (opts.healthy && c.fault) return false;
    if (opts.dressed && !c.dressed) return false;
    if (opts.labeled && !c.labeled) return false;
    return true;
  });
}

function hasPhysicalOverride(racks) {
  if (!racks) return false;
  return racks.rack2.cables.some(c => c.from.startsWith('patch_sdi:') || c.to.startsWith('patch_sdi:'));
}

function isHardwiredToRoss(racks) {
  if (!racks) return false;
  const sw = findDevAny(racks, 'sw_mgmt');
  const ult = findDevAny(racks, 'ultrix');
  if (!sw || !ult || !sw.poweredOn || !ult.poweredOn) return false;
  return hasCable(racks.rack2, 'ultrix:mgmt_eth', 'sw_mgmt:p1_ultrix', { media: 'eth', healthy: true });
}

/* ============================================================================
   LIVE YOUTUBE STREAM HEALTH COMPUTATION (DERIVED FROM REAL RACK HARDWARE!)
   ============================================================================ */
function computeYoutubeState(s) {
  const racks = s.racks;
  const st = s.stream;
  if (!racks || !st) {
    return { status: 'HEALTHY', videoOk: true, audioOk: true, frozen: false, wrongFeed: false, glitches: false, audioDelayMs: 0, packetLossPct: 0, bitrateKbps: 6200, captionsOk: true, rtmpStatus: 'CONNECTED', cidStatus: 'VALID', cid: 'CID-AVS-9041-A', issues: [], chat: [] };
  }

  const r2 = racks.rack2;
  const r3 = racks.rack3;
  const pdu2 = findDevAny(racks, 'pdu_r2');
  const pdu3 = findDevAny(racks, 'pdu_r3');
  const ultrix = findDevAny(racks, 'ultrix');
  const encFrame = findDevAny(racks, 'enc_frame');
  const swMgmt = findDevAny(racks, 'sw_mgmt');
  const bmBox = findDevAny(racks, 'bm_box');
  const cfmCal = findDevAny(racks, 'cfm_audiocal');
  const cfmEcho = findDevAny(racks, 'cfm_echotest');
  const qsys = findDevAny(racks, 'qsys_cores');
  const aiCC = findDevAny(racks, 'aimedia_cc');
  const avsCluster = findDevAny(racks, 'avs_cluster');

  const ch = st.selectedChannel || 'main';
  const activeEnc = encFrame.cards.find(c => c.slot === st.activeEncoderSlot) || encFrame.cards[0];
  const lvlCard = encFrame.cards.find(c => c.slot === 5);
  const sclCard = encFrame.cards.find(c => c.slot === 7);
  const slot6 = encFrame.cards.find(c => c.slot === 6);

  const rtmpCab = r2.cables.find(c => (c.from === 'enc_frame:eth_rtmp' && c.to === 'sw_mgmt:p2_rtmp') || (c.to === 'enc_frame:eth_rtmp' && c.from === 'sw_mgmt:p2_rtmp'));
  const sdiCab = r2.cables.find(c => (c.from === 'ultrix:sdi_pgm' && c.to === 'enc_frame:sdi_in') || (c.to === 'ultrix:sdi_pgm' && c.from === 'enc_frame:sdi_in'));
  const ccCab = r3.cables.find(c => (c.from === 'aimedia_cc:icap_eth' && c.to === 'aimedia_cc:cc_bus') || (c.to === 'aimedia_cc:icap_eth' && c.from === 'aimedia_cc:cc_bus'));

  let videoOk = true;
  let audioOk = true;
  let frozen = false;
  let wrongFeed = false;
  let glitches = false;
  let audioDelayMs = 0;
  let packetLossPct = 0.0;
  let bitrateKbps = 6200;
  let captionsOk = true;
  let rtmpStatus = 'CONNECTED';
  let cidStatus = 'VALID';
  let cid = ch === 'always_on' ? st.alwaysOnCid : (ch === 'audiocal' ? st.audioCalCid : st.cid);
  const issues = [];
  const chat = [];

  // 1) ALWAYS-ON CHANNEL (NASA QA FEED — Rack 3 Blackmagic)
  if (ch === 'always_on') {
    if (!pdu3.poweredOn || !bmBox.poweredOn) {
      videoOk = false; audioOk = false; bitrateKbps = 0; rtmpStatus = 'DISCONNECTED';
      issues.push('No Video/Audio: Rack 3 Blackmagic Always-On Box is powered OFF.');
      chat.push({ user: '@QA_Monitor', msg: 'Always-On NASA QA feed is completely dark! Check Rack 3 power.', tone: 'err' });
    } else if (!bmBox.loopMode) {
      frozen = true; bitrateKbps = 420;
      issues.push('Stream Frozen: Blackmagic Box in single-play mode (missing Loop "1" icon).');
      chat.push({ user: '@QA_Monitor', msg: 'NASA Always-On video froze at 00:08:14! Check the Blackmagic Loop "1" icon in Rack 3.', tone: 'warn' });
    }
    if (st.rtmpTimedOut) {
      videoOk = false; audioOk = false; bitrateKbps = 0; rtmpStatus = 'TIMEOUT'; cidStatus = 'EXPIRED';
      issues.push('Always-On Stream Timeout: Outage dropped feed too long — Re-Init RTMP & CID required.');
      chat.push({ user: '@StreamOps', msg: 'Always-On CID timed out after the power blip. Verify Loop "1" then Re-Init RTMP here!', tone: 'err' });
    }
  }

  // 2) AUDIOCAL / ECHO CHANNEL (Rack 3 CFMs + Q-SYS Cores)
  if (ch === 'audiocal') {
    if (!pdu3.poweredOn || !qsys.poweredOn) {
      videoOk = false; audioOk = false; bitrateKbps = 0; rtmpStatus = 'DISCONNECTED';
      issues.push('No Signal: Rack 3 Q-SYS Cores powered OFF.');
    } else {
      if (cfmCal.mimoAttached || cfmEcho.mimoAttached) {
        audioOk = false;
        issues.push('Missing Audio: Mimo Panel attached on Rack 3 is disrupting Q-SYS automation scripts!');
        chat.push({ user: '@AudioCal_Bot', msg: 'ERROR: Q-SYS call recovery script interrupted! Unplug any attached Mimo panel in Rack 3.', tone: 'err' });
      }
      if (qsys.aliasingFault) {
        audioDelayMs = 460;
        issues.push('Audio Aliasing / Delay (+460ms): Q-SYS Core B script stuck — needs localized Mimo diagnostic reset.');
        chat.push({ user: '@AVS_Engineer', msg: 'Echo Test has +460ms aliasing delay. Attach Mimo to CFM-ECHOTEST, reset Q-SYS B, then disconnect Mimo!', tone: 'warn' });
      }
    }
  }

  // 3) PRIMARY PROGRAM CHANNEL (Rack 2 Encoders, Ultrix, Patch Panel + Rack 3 Captions/Q-SYS)
  if (ch === 'main') {
    if (!pdu2.poweredOn || !encFrame.poweredOn) {
      videoOk = false; audioOk = false; bitrateKbps = 0; rtmpStatus = 'DISCONNECTED';
      issues.push('No Video or Audio from Encoders: Rack 2 PDU or Encoder Frame is powered OFF.');
      chat.push({ user: '@EP_Producer', msg: 'STREAM DOWN! Zero video or audio from the encoders — check Rack 2 power!', tone: 'err' });
    } else {
      // Check active Encoder card (Slot 1 or Slot 3)
      if (!activeEnc || activeEnc.extracted || activeEnc.status !== 'ok' || !activeEnc.iapReady || !activeEnc.twinYellow) {
        videoOk = false; audioOk = false; bitrateKbps = 0; rtmpStatus = 'DISCONNECTED';
        issues.push(`No Video/Audio from Encoder Slot ${st.activeEncoderSlot} (${activeEnc ? activeEnc.name : 'N/A'}): IAP / Twin Yellow LED fault.`);
        chat.push({ user: '@EP_Producer', msg: `No video or audio hitting YouTube from Encoder Slot ${st.activeEncoderSlot}! Check Ross DashBoard or failover/reseat!`, tone: 'err' });
      }

      // Check RTMP Ethernet Uplink
      if (!swMgmt.poweredOn || !rtmpCab) {
        videoOk = false; audioOk = false; bitrateKbps = 0; rtmpStatus = 'DISCONNECTED';
        issues.push('RTMP Disconnected: Missing Ethernet uplink between OPENGEAR-ENC-01 and SW-MGMT-01.');
        chat.push({ user: '@StreamOps', msg: 'RTMP ingest link is dead — check Ethernet uplink on Rack 2!', tone: 'err' });
      } else if (rtmpCab.fault === 'packet_loss') {
        packetLossPct = 14.8; bitrateKbps = 1820; glitches = true;
        issues.push('High Packet Loss (14.8%): Faulted Ethernet cable on Encoder RTMP uplink.');
        chat.push({ user: '@Viewer_QA', msg: 'Video is buffering and super pixelated — seeing heavy packet loss on CID-AVS-9041-A!', tone: 'warn' });
      }

      // Check SDI Ingest & Ultrix Crosspoint
      if (!ultrix.poweredOn || !sdiCab || (sdiCab && sdiCab.fault)) {
        videoOk = false; bitrateKbps = 0;
        issues.push('No Video Input: Ross Ultrix → Encoder 12G-SDI link lost or faulted.');
      } else if (ultrix.crosspointError) {
        videoOk = false; bitrateKbps = 0;
        issues.push('No Video: Ross Ultrix routing crosspoint misrouted (Open Ross DashBoard via hardwired Ethernet).');
        chat.push({ user: '@EP_Producer', msg: 'Encoder is online but receiving black video — check Ross Ultrix crosspoints!', tone: 'warn' });
      }

      // Check Physical Patch Panel Override
      if (hasPhysicalOverride(racks)) {
        wrongFeed = true;
        issues.push('Wrong Feed on Stream: Physical BNC patch cord on Rack 2 is overriding Ross Ultrix software routing!');
        chat.push({ user: '@EP_Producer', msg: 'Why are SMPTE test bars airing on YouTube?! Check Rack 2 Patch Panel for a physical override!', tone: 'warn' });
      }

      // Check Level Proc Card (Slot 5) — Audio Delay / Missing Audio
      if (lvlCard && (lvlCard.extracted || lvlCard.fault === 'audio_delay')) {
        audioDelayMs = 640;
        issues.push('Severe Audio Delay (+640ms): LEVEL-PROC-01 (Slot 5) sync buffer lockup — hard card reseat required.');
        chat.push({ user: '@EP_Producer', msg: 'Audio is over half a second behind video (+640ms delay)! Check Level Proc Slot 5!', tone: 'warn' });
      } else if (lvlCard && lvlCard.fault === 'no_audio') {
        audioOk = false;
        issues.push('Missing Audio: LEVEL-PROC-01 (Slot 5) audio embedder fault.');
        chat.push({ user: '@Viewer_QA', msg: 'Video is crisp but there is ZERO audio on the YouTube stream!', tone: 'err' });
      }

      // Check Scaler Card (Slot 7) & Open Airflow Slot 6
      if (sclCard && (sclCard.extracted || sclCard.fault === 'jitter')) {
        packetLossPct = Math.max(packetLossPct, 7.6);
        glitches = true;
        bitrateKbps = Math.min(bitrateKbps, 2900);
        issues.push('Video Glitches & Frame Drops: SCALER-SYNC-01 (Slot 7) fault or thermal throttling.');
        chat.push({ user: '@Viewer_QA', msg: 'Getting weird frame stutters and green flashes on the stream!', tone: 'warn' });
      }
      if (slot6 && slot6.blocked) {
        glitches = true;
        issues.push('Thermal Airflow Violation: Open cooling Slot 6 in Encoder Frame is blocked (Slots 2/4/6/8 must stay open).');
      }

      // Check Rack 3 Mimo Panel affecting Program Audio when ticket links them
      if (st.audioDependsOnQsys && (cfmCal.mimoAttached || cfmEcho.mimoAttached)) {
        audioOk = false;
        issues.push('Missing Audio: Mimo Panel attached on Rack 3 is disrupting Q-SYS audio bus!');
        chat.push({ user: '@Audio_Op', msg: 'Program audio dropped out! Someone left a Mimo panel connected in Rack 3!', tone: 'err' });
      }

      // Check AI Media Closed Captions & CC Upstream
      if (!pdu3.poweredOn || !aiCC.poweredOn || !aiCC.ccUpstream || !ccCab || (ccCab && ccCab.fault) || (activeEnc && !activeEnc.ccUpstream)) {
        captionsOk = false;
        issues.push('Closed Captions Down: "CC upstream" lost — check Rack 3 AI Media Captions link.');
        chat.push({ user: '@Accessibility_QA', msg: 'Closed Captions [CC] stopped appearing on YouTube! Check AI Media in Rack 3.', tone: 'warn' });
      }

      // Check RTMP Timeout & CID Mismatch
      if (st.cidMismatch) {
        cidStatus = 'MISMATCH';
        rtmpStatus = 'AUTH_ERR';
        videoOk = false; audioOk = false; bitrateKbps = 0;
        issues.push(`CID Mismatch: Stream pushing to wrong CID (${st.cid}) instead of ${st.expectedCid}.`);
        chat.push({ user: '@StreamOps', msg: `CID mismatch! Expected ${st.expectedCid} — fix CID & Re-Init RTMP in YouTube Control Room!`, tone: 'err' });
      } else if (st.rtmpTimedOut) {
        rtmpStatus = 'TIMEOUT';
        videoOk = false; audioOk = false; bitrateKbps = 0;
        issues.push('RTMP Handshake Timeout: Re-initialize RTMP ingest in YouTube Control Room.');
      }
    }

    // Check AVS Workstations warning note
    const downAvs = avsCluster.nodes.filter(n => n.status !== 'ok');
    if (downAvs.length) {
      chat.push({ user: '@AVS_Desk', msg: `${downAvs.map(n => n.name).join(', ')} grayed out in Chrome Remote Desktop — physical reboot needed at Rack 2!`, tone: 'warn' });
    }
  }

  // Rear Rack Door Alarm check
  if (encFrame.doorOpen) {
    chat.unshift({ user: '@RackRoom_Sensor', msg: 'ALARM: Rear rack wall door/thermal sensor sounding! Close OPENGEAR-ENC-01 door!', tone: 'err' });
  }

  let status = 'EXCELLENT';
  if (!videoOk || rtmpStatus === 'DISCONNECTED' || rtmpStatus === 'TIMEOUT' || rtmpStatus === 'AUTH_ERR') status = 'OFFLINE';
  else if (!audioOk || frozen || wrongFeed || glitches || audioDelayMs > 50 || packetLossPct > 1.0 || !captionsOk) status = 'DEGRADED';

  if (status === 'EXCELLENT' && !chat.length) {
    chat.push({ user: '@EP_Producer', msg: 'Video 1080p60, stereo audio sync (0ms), RTMP & CEA-708 captions look rock solid!', tone: 'ok' });
    chat.push({ user: '@QA_Monitor', msg: `Stream health EXCELLENT on ${cid} — 0.0% packet loss.`, tone: 'ok' });
  }

  return {
    channel: ch,
    status,
    videoOk,
    audioOk,
    frozen,
    wrongFeed,
    glitches,
    audioDelayMs,
    packetLossPct,
    bitrateKbps,
    captionsOk,
    rtmpStatus,
    cidStatus,
    cid,
    issues,
    chat
  };
}

/* ============================================================================
   18 AVS BREAKFIX TICKETS (L1–L3, BUILT DIRECTLY FROM THE 6-PAGE SOP)
   ============================================================================ */
const TICKETS = [
  // -------------------- LEVEL 1: DAILY QA & MONITORING --------------------
  {
    id: 'AVS-101', level: 1, levelLabel: 'L1 QA', priority: 'P1', slaMinutes: 6, xpReward: 120,
    defaultRack: 'rack3', defaultChannel: 'always_on',
    title: 'Always-On Stream Frozen — Blackmagic Single-Play Mode',
    summary: 'The Always-On QA NASA feed on YouTube froze after one playback cycle. Inspect YT Live, then fix the Blackmagic box at the top of Rack 3 so it loops continuously.',
    symptoms: ['YouTube Always-On QA feed frozen at end of clip', 'Rack 3 Blackmagic LCD shows standard single Play icon without the "1" loop indicator'],
    setup: (racks, stream) => {
      const bm = findDevAny(racks, 'bm_box');
      bm.loopMode = false; bm.status = 'warn';
      stream.selectedChannel = 'always_on';
    },
    objectives: [
      { id: 'yt_check', text: 'Open YT Live Monitor to confirm the frozen Always-On NASA feed', check: s => !!s.flags.ytOpened, hint: 'Tap the red "YT Live" button at the top right of the rack card.' },
      { id: 'bm_loop',  text: 'Cycle Play mode on Rack 3 Blackmagic Box until Loop "1" icon appears', check: s => findDevAny(s.racks, 'bm_box').loopMode === true, hint: 'Switch to Rack 3 and tap the "Play / Loop" button on BM-ALWAYS-ON (U42–41).' },
      { id: 'yt_ok',    text: 'Verify Always-On stream status returns to EXCELLENT', check: s => computeYoutubeState(s).status === 'EXCELLENT', hint: 'Once Loop "1" is active, stream health returns to EXCELLENT.' }
    ],
    rcaTitle: 'SOP Page 1: Blackmagic Loop "1" Requirement',
    rcaTakeaway: 'When the Rack 3 Blackmagic box is left in single-play mode, playback stops after one run and freezes the 24/7 QA stream. Always verify the small "1" loop icon is active on the front LCD frame.'
  },
  {
    id: 'AVS-102', level: 1, levelLabel: 'L1 QA', priority: 'P1', slaMinutes: 6, xpReward: 130,
    defaultRack: 'rack3', defaultChannel: 'audiocal',
    title: 'Missing Audio on AudioCal — Mimo Panel Disrupting Q-SYS',
    summary: 'AudioCal / Echo Test lost audio and Q-SYS call recovery scripts stopped responding. Check YT Live and inspect Rack 3 for a diagnostic Mimo panel left attached.',
    symptoms: ['YT Live AudioCal channel shows flatline VU meters (NO AUDIO)', 'Q-SYS Core A reports automation script interrupted'],
    setup: (racks, stream) => {
      const cal = findDevAny(racks, 'cfm_audiocal');
      const qsys = findDevAny(racks, 'qsys_cores');
      cal.mimoAttached = true; cal.status = 'warn';
      cal.ports.find(p => p.id === 'mimo_port').status = 'warn';
      qsys.coreAScriptOk = false; qsys.status = 'warn';
      racks.rack3.cables.push({ id: 'c_mimo_cal', side: 'rack3', from: 'cfm_audiocal:mimo_port', to: 'qsys_cores:core_a_in', media: 'mimo', color: '#a855f7', dressed: false, labeled: false, labelText: 'MIMO!', fault: 'script_block' });
      stream.selectedChannel = 'audiocal';
    },
    objectives: [
      { id: 'yt_chk', text: 'Inspect YT Live AudioCal channel to confirm Missing Audio alert', check: s => !!s.flags.ytOpened, hint: 'Tap "YT Live" to view the flatlined VU meters and Q-SYS alert.' },
      { id: 'unplug_mimo', text: 'Disconnect the Mimo Panel from CFM-AUDIOCAL on Rack 3', check: s => !findDevAny(s.racks, 'cfm_audiocal').mimoAttached, hint: 'Equip Disconnect / Remove in Tools and tap the purple Mimo wire (or tap the Mimo button on CFM-AUDIOCAL).' },
      { id: 'audio_ok', text: 'Confirm Q-SYS automation script & AudioCal audio recover to EXCELLENT', check: s => computeYoutubeState(s).audioOk && computeYoutubeState(s).status === 'EXCELLENT', hint: 'Removing the Mimo panel restores Q-SYS automated call maintenance immediately.' }
    ],
    rcaTitle: 'SOP Page 2: Mimo Panels Must Remain Disconnected',
    rcaTakeaway: 'Mimo panels are strictly for localized troubleshooting. Leaving one connected to AudioCal or Echo Test CFMs disrupts the Q-SYS Core automation scripts that maintain call recovery and aliasing.'
  },
  {
    id: 'AVS-103', level: 1, levelLabel: 'L1 QA', priority: 'P2', slaMinutes: 6, xpReward: 120,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'AVS2 Workstation Offline After Power Flicker — Physical Reboot',
    summary: 'Following a brief rack room power blip, AVS2 appears grayed out and unreachable in Chrome Remote Desktop. Perform a manual physical reboot at the top of Rack 2.',
    symptoms: ['AVS2 unreachable via Chrome Remote Desktop', 'AVS2 front power LED offline on Rack 2 U42–40'],
    setup: (racks, stream) => {
      const avs = findDevAny(racks, 'avs_cluster');
      avs.nodes[1].status = 'error'; avs.nodes[1].crd = 'Offline (Grayed)';
      avs.status = 'warn';
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'reboot_avs2', text: 'Perform physical front-panel Reboot on AVS2 at top of Rack 2', check: s => findDevAny(s.racks, 'avs_cluster').nodes[1].status === 'ok', hint: 'On Rack 2 top unit (AVS1 / AVS2 / AVS3), tap the red "Reboot" button on AVS2.' },
      { id: 'verify_crd',  text: 'Confirm all 3 AVS workstations show Online with solid green/blue LEDs', check: s => findDevAny(s.racks, 'avs_cluster').nodes.every(n => n.status === 'ok'), hint: 'Check that AVS1, AVS2, and AVS3 all report Online.' }
    ],
    rcaTitle: 'SOP Page 3: AVS1–3 Workstation Recovery',
    rcaTakeaway: 'AVS1, AVS2, and AVS3 are upgraded Windows machines at the top of Rack 2. When Chrome Remote Desktop shows a workstation grayed out after an outage, physically reboot it from the front panel.'
  },
  {
    id: 'AVS-104', level: 1, levelLabel: 'L1 QA', priority: 'P1', slaMinutes: 5, xpReward: 110,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'Rear Rack Wall Audio Alarm — Encoder Frame Door Left Open',
    summary: 'A loud perimeter/thermal alarm is sounding from the rear rack wall! Inspect Rack 2 OPENGEAR-ENC-01, verify card LEDs ("IAP ready", "CC upstream", twin yellow), and secure the door.',
    symptoms: ['Rear rack wall audio alarm actively sounding', 'Encoder chassis protective front door left unlatched'],
    setup: (racks, stream) => {
      const ef = findDevAny(racks, 'enc_frame');
      ef.doorOpen = true; ef.status = 'warn';
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'open_cf',    text: 'Open OPENGEAR-ENC-01 Card Frame & verify IAP ready / CC upstream / twin yellow LEDs', check: s => !!s.flags.cardFrameInspected, hint: 'Tap "Card Frame" on OPENGEAR-ENC-01 (Rack 2, U32–29).' },
      { id: 'close_door', text: 'Close the front protective frame door to silence the rear wall alarm', check: s => !findDevAny(s.racks, 'enc_frame').doorOpen, hint: 'Tap "Close Frame Door" inside the Card Frame Workbench.' }
    ],
    rcaTitle: 'SOP Page 4: Front Chassis Door & Rear Perimeter Sensor',
    rcaTakeaway: 'Front doors on Encoder / Level Proc card frames must stay securely closed during operation. Leaving a door open breaks thermal containment and trips the rear rack wall audio alarm sensor.'
  },
  {
    id: 'AVS-105', level: 1, levelLabel: 'L1 QA', priority: 'P1', slaMinutes: 7, xpReward: 140,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'Wrong Feed on YouTube — Physical Patch Overriding Ross Ultrix',
    summary: 'YouTube Live is broadcasting SMPTE color bars instead of Primary Program even though Ross DashBoard shows normal software routing! Check YT Live and clear the physical patch override on Rack 2.',
    symptoms: ['YouTube Live showing SMPTE Test Bars on CID-AVS-9041-A', 'Physical BNC patch cord left plugged into PATCH-SDI-01 on Rack 2'],
    setup: (racks, stream) => {
      const patch = findDevAny(racks, 'patch_sdi');
      patch.status = 'warn';
      patch.ports.find(p => p.id === 'test_bars').status = 'warn';
      patch.ports.find(p => p.id === 'enc1_in').status = 'warn';
      racks.rack2.cables.push({ id: 'c_sdi_override', side: 'rack2', from: 'patch_sdi:test_bars', to: 'patch_sdi:enc1_in', media: 'sdi', color: '#06b6d4', dressed: false, labeled: false, labelText: 'OVRD!', fault: 'override' });
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'yt_bars',     text: 'Check YT Live Monitor to confirm SMPTE test bars / physical override', check: s => !!s.flags.ytOpened, hint: 'Tap "YT Live" to inspect the live player feed.' },
      { id: 'pull_patch',  text: 'Disconnect the physical BNC override cord on Rack 2 PATCH-SDI-01', check: s => !hasPhysicalOverride(s.racks), hint: 'Equip Disconnect / Remove in Tools and tap the messy teal BNC cord between TEST BARS and ENC-1 IN.' },
      { id: 'verify_prog', text: 'Verify YouTube Live automatically reverts to Ultrix Program feed (EXCELLENT)', check: s => computeYoutubeState(s).status === 'EXCELLENT' && !computeYoutubeState(s).wrongFeed, hint: 'Removing the physical patch cord immediately restores Ross Ultrix software routing.' }
    ],
    rcaTitle: 'SOP Page 3: Physical Patch Panel Override Rule',
    rcaTakeaway: 'Physical BNC cords in the patch bay directly override Ross Ultrix software routes. Removing unauthorized or leftover physical test cords immediately reverts the signal path to default Ultrix software routing.'
  },
  {
    id: 'AVS-106', level: 1, levelLabel: 'L1 QA', priority: 'P1', slaMinutes: 8, xpReward: 150,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'Packet Loss (14.8%) & Messy RTMP Uplink — Re-Patch, Velcro & Label',
    summary: 'Viewers report pixelated glitches and 14.8% packet loss on CID-AVS-9041-A. Test the sloppy encoder RTMP uplink cable with the Signal Scope, replace it with fresh Cat6A, Velcro-dress it into the Panduit duct, and apply a TIA-606 label!',
    symptoms: ['YouTube Live shows 14.8% Packet Loss & macroblocking', 'Messy, unlabeled Ethernet cable between OPENGEAR-ENC-01 RTMP ETH and SW-MGMT-01 P2 RTMP'],
    setup: (racks, stream) => {
      const cab = racks.rack2.cables.find(c => c.id === 'c_r2_rtmp');
      cab.fault = 'packet_loss'; cab.dressed = false; cab.labeled = false; cab.color = '#94a3b8';
      findDevAny(racks, 'enc_frame').ports.find(p => p.id === 'eth_rtmp').status = 'warn';
      findDevAny(racks, 'sw_mgmt').ports.find(p => p.id === 'p2_rtmp').status = 'warn';
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'scope_bad', text: 'Test the messy RTMP uplink wire with SDI & Net Signal Scope', check: s => !!s.flags.scopedFault, hint: 'Equip SDI & Net Signal Scope in Tools, then tap the messy dashed wire on Rack 2.' },
      { id: 'replace_c', text: 'Disconnect the faulted wire & patch a fresh Blue Cat6A between RTMP ETH and P2 RTMP', check: s => hasCable(s.racks.rack2, 'enc_frame:eth_rtmp', 'sw_mgmt:p2_rtmp', { media: 'eth', healthy: true }), hint: 'Use Disconnect / Remove on the broken wire, then pick Cat6A Ethernet (Blue) in Parts and tap RTMP ETH → P2 RTMP.' },
      { id: 'dress_lbl', text: 'Velcro-dress the new cable into the Panduit duct AND apply a TIA-606 wrap label', check: s => hasCable(s.racks.rack2, 'enc_frame:eth_rtmp', 'sw_mgmt:p2_rtmp', { media: 'eth', healthy: true, dressed: true, labeled: true }), hint: 'Equip Velcro Cable Dresser and tap the messy blue wire, then equip TIA-606 Cable Labeler and tap it to add the tag.' },
      { id: 'loss_zero', text: 'Confirm 0.0% Packet Loss & EXCELLENT health in YT Live Monitor', check: s => computeYoutubeState(s).status === 'EXCELLENT' && computeYoutubeState(s).packetLossPct === 0, hint: 'Open YT Live to verify 0.0% packet loss and 6,200 kbps.' }
    ],
    rcaTitle: 'Packet Loss Diagnostics & Structured Panduit Cabling',
    rcaTakeaway: 'Damaged Ethernet uplinks cause severe RTMP packet loss and frame drops on YouTube Live. Always scope the line, replace with verified Cat6A, dress cleanly with Velcro in the Panduit channel, and stamp a TIA-606 wrap tag.'
  },

  // -------------------- LEVEL 2: SIGNAL PATH, SYNC & CARD SERVICING --------------------
  {
    id: 'AVS-201', level: 2, levelLabel: 'L2 Signal', priority: 'P1', slaMinutes: 9, xpReward: 180,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'No Video or Audio from Encoder 1 — Hard Card Reseat (Slot 1)',
    summary: 'YouTube Live shows NO DATA (0 kbps — no video or audio from encoder). Open Ross DashBoard to pinpoint the hung card, clip ESD, perform the full 20–30s hard card reseat on Slot 1, and close the frame door!',
    symptoms: ['YouTube Live OFFLINE: 0 kbps, No Video or Audio', 'Slot 1 (COBALT-9992-ENC-1) lost "IAP ready" and twin yellow LEDs'],
    setup: (racks, stream) => {
      const card = findDevAny(racks, 'enc_frame').cards.find(c => c.slot === 1);
      card.status = 'error'; card.iapReady = false; card.twinYellow = false; card.fault = 'hung_iap';
      findDevAny(racks, 'enc_frame').status = 'error';
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'ross_chk',  text: 'Inspect YT Live & open Ross DashBoard to locate the faulted card slot', check: s => !!s.flags.rossOpened, hint: 'Tap "Ross UI" on ROSS-ULTRIX-01 (Rack 2, U36–35) to see Slot 1 in fault.' },
      { id: 'reseat_s1', text: 'With ESD clipped, open frame door & hard-reseat Slot 1 (pull, wait 20–30s discharge, re-seat)', check: s => { const c = findDevAny(s.racks, 'enc_frame').cards.find(x => x.slot === 1); return c.status === 'ok' && c.iapReady && c.twinYellow && !c.extracted && !!s.flags.esdReseat; }, hint: 'Clip ESD on the bottom bar → open Card Frame → Open Door → Pull Slot 1 → wait for 20–30s timer → Re-Seat Slot 1.' },
      { id: 'door_shut', text: 'Close the Encoder Frame door immediately to clear/prevent rear wall alarm', check: s => !findDevAny(s.racks, 'enc_frame').doorOpen, hint: 'Tap "Close Frame Door" right after Slot 1 latches back in.' },
      { id: 'yt_up',     text: 'Confirm "IAP ready", twin yellow LEDs & YouTube Live back EXCELLENT', check: s => computeYoutubeState(s).status === 'EXCELLENT', hint: 'Check YT Live to confirm 1080p60 video and audio restored.' }
    ],
    rcaTitle: 'SOP Page 4: Hard Card Reseating Sequence',
    rcaTakeaway: 'When an openGear encoder loses "IAP ready" or twin yellow LEDs, verify the slot in Ross DashBoard, pull the card lever, wait a full 20–30 seconds for backplane capacitor discharge, re-seat firmly, and immediately close the protective frame door.'
  },
  {
    id: 'AVS-202', level: 2, levelLabel: 'L2 Signal', priority: 'P1', slaMinutes: 9, xpReward: 190,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'Severe Audio Delay (+640ms) — Level Proc Card Lockup (Slot 5)',
    summary: 'Producers on YouTube Live chat report audio lagging +640ms behind video! Confirm lip-sync drift in YT Live, check Ross DashBoard, and perform a hard card reseat on LEVEL-PROC-01 (Slot 5).',
    symptoms: ['YouTube Live A/V Sync meter shows +640ms Audio Delay', 'Slot 5 (LEVEL-PROC-01) sync buffer locked up'],
    setup: (racks, stream) => {
      const card = findDevAny(racks, 'enc_frame').cards.find(c => c.slot === 5);
      card.status = 'warn'; card.twinYellow = false; card.fault = 'audio_delay';
      findDevAny(racks, 'enc_frame').status = 'warn';
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'yt_sync',   text: 'Open YT Live Monitor to observe the +640ms Audio Delay & Producer chat alert', check: s => !!s.flags.ytOpened, hint: 'Tap "YT Live" to inspect the Audio Sync gauge.' },
      { id: 'reseat_s5', text: 'Clip ESD and hard-reseat LEVEL-PROC-01 (Slot 5) with full 20–30s discharge', check: s => { const c = findDevAny(s.racks, 'enc_frame').cards.find(x => x.slot === 5); return c.status === 'ok' && !c.fault && !c.extracted && !!s.flags.esdReseat; }, hint: 'Clip ESD → open Card Frame on Rack 2 → Open Door → Pull Slot 5 → wait for discharge → Re-Seat.' },
      { id: 'door_ok',   text: 'Close the Encoder Frame door to reset perimeter loop', check: s => !findDevAny(s.racks, 'enc_frame').doorOpen, hint: 'Tap "Close Frame Door" inside the Card Frame Workbench.' },
      { id: 'sync_0ms',  text: 'Verify 0 ms Audio Sync & EXCELLENT stream status in YT Live', check: s => computeYoutubeState(s).audioDelayMs === 0 && computeYoutubeState(s).status === 'EXCELLENT', hint: 'Open YT Live to confirm Audio Sync is back at 0 ms (Locked).' }
    ],
    rcaTitle: 'Audio Delay Troubleshooting — Level Proc Slot 5',
    rcaTakeaway: 'When video is crisp on YouTube but audio lags hundreds of milliseconds behind, the audio/video Level Processor card (Slot 5) has typically locked its delay buffer. A 20–30s hard reseat restores frame-accurate 0 ms sync.'
  },
  {
    id: 'AVS-203', level: 2, levelLabel: 'L2 Signal', priority: 'P2', slaMinutes: 8, xpReward: 170,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'Ross DashBoard Unreachable — Hardwired Ethernet SOP & Crosspoint Fix',
    summary: 'YouTube Live shows black video because a Ross Ultrix crosspoint dropped, but Ross DashBoard will NOT connect over Wi-Fi! Patch hardwired Cat6A to ROSS-ULTRIX-01, dress & label it, then restore the Ultrix crosspoint.',
    symptoms: ['YouTube Live receiving black video (0 kbps)', 'Ross DashBoard blocked — hardwired Ethernet link to ULTRIX MGMT ETH is missing'],
    setup: (racks, stream) => {
      racks.rack2.cables = racks.rack2.cables.filter(c => c.id !== 'c_r2_mgmt');
      const ult = findDevAny(racks, 'ultrix');
      ult.crosspointError = true; ult.status = 'warn';
      ult.lcdText = 'ULTRIX FR5 | CROSSPOINT UNROUTED';
      ult.ports.find(p => p.id === 'mgmt_eth').status = 'empty';
      findDevAny(racks, 'sw_mgmt').ports.find(p => p.id === 'p1_ultrix').status = 'empty';
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'wire_eth',  text: 'Patch hardwired Blue Cat6A between ROSS-ULTRIX-01 MGMT ETH and SW-MGMT-01 P1 ULTRIX', check: s => hasCable(s.racks.rack2, 'ultrix:mgmt_eth', 'sw_mgmt:p1_ultrix', { media: 'eth', healthy: true }), hint: 'Pick Cat6A Ethernet (Blue) in Parts, then tap MGMT ETH → P1 ULTRIX on Rack 2.' },
      { id: 'hygiene',   text: 'Velcro-dress & TIA-606 label the hardwired Ultrix Ethernet cable', check: s => hasCable(s.racks.rack2, 'ultrix:mgmt_eth', 'sw_mgmt:p1_ultrix', { media: 'eth', healthy: true, dressed: true, labeled: true }), hint: 'Use Velcro Cable Dresser and TIA-606 Labeler directly on the new blue wire.' },
      { id: 'fix_xpt',   text: 'Open Ross DashBoard (now reachable!) & restore PGM → ENC-1 software crosspoint', check: s => !findDevAny(s.racks, 'ultrix').crosspointError && computeYoutubeState(s).status === 'EXCELLENT', hint: 'Tap "Ross UI" on ROSS-ULTRIX-01, then tap "Restore Default PGM → ENC-1 Route".' }
    ],
    rcaTitle: 'SOP Page 3: Hardwired Ethernet Required for Ross DashBoard',
    rcaTakeaway: 'Direct IP access to Ross DashBoard and the Ultrix core router strictly requires a hardwired Ethernet connection — Wi-Fi management access is blocked by network segmentation.'
  },
  {
    id: 'AVS-204', level: 2, levelLabel: 'L2 Signal', priority: 'P1', slaMinutes: 8, xpReward: 180,
    defaultRack: 'rack3', defaultChannel: 'main',
    title: 'Closed Captions Missing on YouTube — AI Media "CC Upstream" Fault',
    summary: 'Accessibility QA reports live Closed Captions [CC] vanished on YouTube Live, and the Encoder reports "CC upstream" LOST. Scope & replace the broken Yellow iCap cable on Rack 3 AI Media Captions, dress & label it, and confirm live CEA-708 captions!',
    symptoms: ['YouTube Live [CC] shows NO CAPTION STREAM', 'Rack 3 AIMEDIA-CC-01 iCap link broken; Encoder lost "CC upstream"'],
    setup: (racks, stream) => {
      const cc = findDevAny(racks, 'aimedia_cc');
      cc.ccUpstream = false; cc.status = 'error';
      cc.ports.forEach(p => p.status = 'error');
      const cab = racks.rack3.cables.find(c => c.id === 'c_r3_cc');
      cab.fault = 'open_cc'; cab.dressed = false; cab.labeled = false;
      findDevAny(racks, 'enc_frame').cards[0].ccUpstream = false;
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'yt_cc',     text: 'Check YT Live Monitor to confirm Missing Closed Captions alert', check: s => !!s.flags.ytOpened, hint: 'Tap "YT Live" and observe the red Missing Captions alert.' },
      { id: 'replace_y', text: 'Disconnect broken CC link & patch fresh Yellow Cat6A iCap between iCAP ETH and CC UPLINK on Rack 3', check: s => hasCable(s.racks.rack3, 'aimedia_cc:icap_eth', 'aimedia_cc:cc_bus', { media: 'eth_cc', healthy: true }), hint: 'Switch to Rack 3 → Disconnect the broken dashed yellow wire → pick Cat6A iCap / CC (Yellow) in Parts → connect iCAP ETH ↔ CC UPLINK.' },
      { id: 'tidy_cc',   text: 'Velcro-dress & TIA-606 label the Yellow iCap cable', check: s => hasCable(s.racks.rack3, 'aimedia_cc:icap_eth', 'aimedia_cc:cc_bus', { media: 'eth_cc', healthy: true, dressed: true, labeled: true }), hint: 'Dress with Velcro Cable Dresser and stamp with TIA-606 Labeler.' },
      { id: 'cc_live',   text: 'Confirm "CC upstream" restored & live captions rolling on YouTube Live', check: s => computeYoutubeState(s).captionsOk && computeYoutubeState(s).status === 'EXCELLENT', hint: 'Check YT Live to confirm CEA-708 captions are active.' }
    ],
    rcaTitle: 'SOP Pages 4 & 6: AI Media Closed Captions & "CC Upstream"',
    rcaTakeaway: 'Both AI Media (Rack 3) and the Encoder chassis must display "CC upstream" synchronized for CEA-708 closed captions to reach YouTube Live viewers.'
  },
  {
    id: 'AVS-205', level: 2, levelLabel: 'L2 Signal', priority: 'P2', slaMinutes: 9, xpReward: 190,
    defaultRack: 'rack3', defaultChannel: 'audiocal',
    title: 'Echo Test Aliasing Delay — Localized Mimo Attach, Reset & Disconnect!',
    summary: 'Echo Test audio has +460ms aliasing delay on Q-SYS Core B. Per SOP, temporarily attach a Mimo Panel to CFM-ECHOTEST to trigger localized Q-SYS Core B script recovery, then IMMEDIATELY disconnect the Mimo Panel!',
    symptoms: ['YT Live AudioCal channel shows +460ms aliasing delay', 'Q-SYS Core B needs localized diagnostic reset via temporary Mimo Panel'],
    setup: (racks, stream) => {
      const qsys = findDevAny(racks, 'qsys_cores');
      qsys.aliasingFault = true; qsys.coreBScriptOk = false; qsys.status = 'warn';
      stream.selectedChannel = 'audiocal';
    },
    objectives: [
      { id: 'attach_m', text: 'Temporarily attach Mimo Diagnostic Panel to CFM-ECHOTEST MIMO PORT on Rack 3', check: s => !!s.flags.mimoAttachedEcho, hint: 'Pick Mimo Diagnostic Panel in Parts, then tap MIMO PORT on CFM-ECHOTEST (Rack 3, U36).' },
      { id: 'reset_qb', text: 'Trigger localized Q-SYS Core B Aliasing Script Reset while Mimo is attached', check: s => !findDevAny(s.racks, 'qsys_cores').aliasingFault, hint: 'Tap "Reset Core B" on QSYS-CORE-A / B (Rack 3, U34–31).' },
      { id: 'detach_m', text: 'IMMEDIATELY disconnect the Mimo Panel after reset so Q-SYS automation resumes!', check: s => !!s.flags.mimoAttachedEcho && !findDevAny(s.racks, 'cfm_echotest').mimoAttached, hint: 'Use Disconnect / Remove (or tap the Detach Mimo button on CFM-ECHOTEST) right away!' },
      { id: 'cal_ok',   text: 'Verify 0 ms delay & EXCELLENT AudioCal health in YT Live', check: s => computeYoutubeState(s).status === 'EXCELLENT' && computeYoutubeState(s).audioDelayMs === 0, hint: 'Open YT Live to confirm AudioCal/Echo Test is clean.' }
    ],
    rcaTitle: 'SOP Page 2: Attach Exclusively for Troubleshooting, Disconnect Immediately',
    rcaTakeaway: 'Mimo panels give technicians localized diagnostic control over AudioCal and Echo Test CFMs, but leaving one plugged in breaks Q-SYS automation. Always unplug the Mimo immediately when finished.'
  },
  {
    id: 'AVS-206', level: 2, levelLabel: 'L2 Signal', priority: 'P2', slaMinutes: 9, xpReward: 200,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'Frame Drops & Thermal Airflow Fault — Clear Slot 6 & Reseat Scaler (Slot 7)',
    summary: 'YouTube Live shows stuttering frame drops and jitter! Someone inserted a filler plate into open airflow Slot 6 inside OPENGEAR-ENC-01, overheating SCALER-SYNC-01 (Slot 7). Clear Slot 6, hard-reseat Slot 7 with ESD, and close the door!',
    symptoms: ['YouTube Live shows 7.6% jitter/frame drops', 'Slot 6 cooling gap improperly blocked; Slot 7 Scaler overheated'],
    setup: (racks, stream) => {
      const ef = findDevAny(racks, 'enc_frame');
      ef.cards.find(c => c.slot === 6).blocked = true;
      const scl = ef.cards.find(c => c.slot === 7);
      scl.status = 'error'; scl.twinYellow = false; scl.fault = 'jitter';
      ef.status = 'error';
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'clear_s6',  text: 'Open Card Frame & clear the blockage from open airflow Slot 6 (only Slots 1/3/5/7 populated)', check: s => !findDevAny(s.racks, 'enc_frame').cards.find(c => c.slot === 6).blocked, hint: 'Open Card Frame on Rack 2 → Open Door → tap "Remove Blockage" on Slot 6.' },
      { id: 'reseat_s7', text: 'Clip ESD & hard-reseat SCALER-SYNC-01 (Slot 7) with 20–30s discharge', check: s => { const c = findDevAny(s.racks, 'enc_frame').cards.find(x => x.slot === 7); return c.status === 'ok' && !c.fault && !c.extracted && !!s.flags.esdReseat; }, hint: 'Clip ESD → Pull Slot 7 → wait for 20–30s discharge → Re-Seat Slot 7.' },
      { id: 'close_d',   text: 'Close the Encoder Frame door immediately', check: s => !findDevAny(s.racks, 'enc_frame').doorOpen, hint: 'Tap "Close Frame Door" to clear the rear wall alarm.' },
      { id: 'yt_smooth', text: 'Verify 1080p60 0.0% drop & EXCELLENT health in YT Live', check: s => computeYoutubeState(s).status === 'EXCELLENT' && !computeYoutubeState(s).glitches, hint: 'Check YT Live to confirm glitches and frame drops are gone.' }
    ],
    rcaTitle: 'SOP Page 4: Odd-Slot Airflow Spacing (Slots 1, 3, 5, 7)',
    rcaTakeaway: 'Open slots are deliberately kept empty between active encoder/scaler cards (Slots 2, 4, 6, 8) to guarantee thermal airflow. Blocking those spaces causes heat-induced frame drops and card lockups.'
  },

  // -------------------- LEVEL 3: OUTAGE RECOVERY, RTMP/CID & SEQUENTIAL POWER --------------------
  {
    id: 'AVS-301', level: 3, levelLabel: 'L3 Outage', priority: 'P1', slaMinutes: 8, xpReward: 210,
    defaultRack: 'rack3', defaultChannel: 'always_on',
    title: 'Always-On Stream Timeout After Power Outage — Loop & RTMP/CID Recovery',
    summary: 'An unannounced building power blip dropped Rack 3 long enough to trigger an Always-On YouTube stream timeout AND reset the Blackmagic box to single-play mode. Restore Loop "1" on Rack 3, then manually re-initialize RTMP & CID in YT Live!',
    symptoms: ['YT Live shows RTMP TIMEOUT & CID EXPIRED on CID-AVS-QA-LOOP1', 'Rack 3 Blackmagic reset to single-play icon'],
    setup: (racks, stream) => {
      const bm = findDevAny(racks, 'bm_box');
      bm.loopMode = false; bm.status = 'warn';
      stream.selectedChannel = 'always_on';
      stream.rtmpTimedOut = true;
    },
    objectives: [
      { id: 'bm_fix',   text: 'Set Rack 3 Blackmagic Box back to Loop Mode (small "1" icon)', check: s => findDevAny(s.racks, 'bm_box').loopMode === true, hint: 'On Rack 3 BM-ALWAYS-ON, tap "Play / Loop" until Loop "1" shows.' },
      { id: 'reinit',   text: 'Open YT Live Monitor & click "Re-Init RTMP / Sync CID" to re-establish the Always-On stream', check: s => !s.stream.rtmpTimedOut && !!s.flags.rtmpReinitialized, hint: 'Open YT Live and tap the blue "Re-Init RTMP / Sync CID" control button.' },
      { id: 'qa_green', text: 'Confirm Always-On NASA feed is live & EXCELLENT', check: s => computeYoutubeState(s).status === 'EXCELLENT', hint: 'Confirm RTMP CONNECTED, CID VALID, and NASA video streaming.' }
    ],
    rcaTitle: 'SOP Page 1: Always-On Stream Timeout Recovery',
    rcaTakeaway: 'When an unannounced power outage drops the Always-On feed past YouTube\'s ingest timeout window, verifying Loop "1" alone is not enough — you must also re-initialize the RTMP stream connection and CID.'
  },
  {
    id: 'AVS-302', level: 3, levelLabel: 'L3 Outage', priority: 'P2', slaMinutes: 9, xpReward: 220,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'Scheduled Rack 2 Power-Down — Strict Top-to-Bottom SOP (PDU Last!)',
    summary: 'Facilities scheduled electrical maintenance on Rack 2. Equip the Sequential Power Key and power down Rack 2 hardware strictly from TOP TO BOTTOM, shutting off PDU-R2-MAIN LAST to prevent inductive surges!',
    symptoms: ['Maintenance window open: Rack 2 must be powered down safely', 'Turning off PDU-R2-MAIN before hardware above it triggers a surge violation!'],
    setup: (racks, stream) => {
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'units_off', text: 'Power OFF Rack 2 units in strict Top → Bottom order (AVS1–3 → Ultrix → Encoders → Switch)', check: s => ['avs_cluster', 'ultrix', 'enc_frame', 'sw_mgmt'].every(id => !findDevAny(s.racks, id).poweredOn), hint: 'Equip Sequential Power Key in Tools, then tap Power on AVS1–3, then ROSS-ULTRIX-01, then OPENGEAR-ENC-01, then SW-MGMT-01.' },
      { id: 'pdu_last',  text: 'Shut OFF PDU-R2-MAIN LAST once all equipment above it is powered down', check: s => !findDevAny(s.racks, 'pdu_r2').poweredOn && !!s.flags.pduDownOrderOk, hint: 'Only after all 4 units above are OFF, tap Power on PDU-R2-MAIN (U20).' }
    ],
    rcaTitle: 'SOP Page 5: Sequential Power-Down (Top → Bottom, PDU Last)',
    rcaTakeaway: 'Never kill the rack PDU while broadcast frames and workstations are still under load. Shutting down individual units top-to-bottom and switching off the PDU last prevents inductive line surges.'
  },
  {
    id: 'AVS-303', level: 3, levelLabel: 'L3 Outage', priority: 'P1', slaMinutes: 10, xpReward: 240,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'Post-Outage Rack 2 Cold Start — PDU First, Bottom-to-Top Power-Up!',
    summary: 'Rack 2 is completely dark after electrical maintenance! Equip the Sequential Power Key and bring Rack 2 online in strict SOP order: switch ON PDU-R2-MAIN FIRST, then power up hardware BOTTOM TO TOP, and verify YouTube Live returns!',
    symptoms: ['Rack 2 completely powered OFF; YouTube Live OFFLINE (0 kbps)', 'Strict SOP: PDU FIRST → Switch → Encoders → Ultrix → AVS1–3'],
    setup: (racks, stream) => {
      ['pdu_r2', 'sw_mgmt', 'enc_frame', 'ultrix', 'avs_cluster'].forEach(id => {
        const d = findDevAny(racks, id);
        d.poweredOn = false; d.status = 'off';
      });
      findDevAny(racks, 'avs_cluster').nodes.forEach(n => { n.status = 'off'; n.crd = 'Powered Off'; });
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'pdu_first', text: 'Switch ON PDU-R2-MAIN FIRST to stabilize the 20A power rail', check: s => findDevAny(s.racks, 'pdu_r2').poweredOn && !!s.flags.pduUpFirstOk, hint: 'Equip Sequential Power Key in Tools and tap PDU-R2-MAIN at the bottom of Rack 2 (U20) FIRST!' },
      { id: 'units_up',  text: 'Power ON Rack 2 hardware strictly Bottom → Top (Switch → Encoders → Ultrix → AVS1–3)', check: s => ['sw_mgmt', 'enc_frame', 'ultrix', 'avs_cluster'].every(id => findDevAny(s.racks, id).poweredOn), hint: 'Work upward: SW-MGMT-01 (U26) → OPENGEAR-ENC-01 (U32–29) → ROSS-ULTRIX-01 (U36–35) → AVS1–3 (U42–40).' },
      { id: 'post_boot', text: 'Verify "IAP ready", "CC upstream", twin yellow LEDs & YouTube Live back EXCELLENT', check: s => computeYoutubeState(s).status === 'EXCELLENT' && !!s.flags.ytOpened, hint: 'Open YT Live Monitor to confirm stream recovery.' }
    ],
    rcaTitle: 'SOP Page 5: Sequential Power-Up (PDU First, Bottom → Top)',
    rcaTakeaway: 'Always energize primary PDUs first to verify clean rail power, then bring equipment up sequentially from bottom to top, finishing with post-boot LED verification ("IAP ready", "CC upstream", twin yellow LEDs).'
  },
  {
    id: 'AVS-304', level: 3, levelLabel: 'L3 Outage', priority: 'P1', slaMinutes: 10, xpReward: 250,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'Primary Encoder Dead Mid-Event — Backup Failover (Slot 3) & CID Fix',
    summary: 'During a live executive broadcast, Primary Encoder Slot 1 died and the backup CID mismatched! Fail over RTMP ingest to Backup Encoder (Slot 3) + validate CID in YouTube Live Control Room, then hard-reseat Slot 1 and close the door!',
    symptoms: ['YouTube Live OFFLINE: Encoder Slot 1 dead + CID Mismatch', 'Backup Encoder Slot 3 (COBALT-9992-ENC-2) is healthy & standing by'],
    setup: (racks, stream) => {
      const s1 = findDevAny(racks, 'enc_frame').cards.find(c => c.slot === 1);
      s1.status = 'error'; s1.iapReady = false; s1.twinYellow = false; s1.fault = 'hung_iap';
      findDevAny(racks, 'enc_frame').status = 'error';
      stream.selectedChannel = 'main';
      stream.cid = 'CID-AVS-OLD-99';
      stream.cidMismatch = true;
    },
    objectives: [
      { id: 'failover',  text: 'In YT Live Monitor, switch active ingest to Backup Encoder (Slot 3) & fix CID to CID-AVS-9041-A', check: s => s.stream.activeEncoderSlot === 3 && !s.stream.cidMismatch, hint: 'Open YT Live → tap "Failover to Slot 3" and "Re-Init RTMP / Sync CID".' },
      { id: 'reseat_p1', text: 'Clip ESD, open Card Frame, hard-reseat Primary Encoder Slot 1 (20–30s) & close door', check: s => { const c = findDevAny(s.racks, 'enc_frame').cards.find(x => x.slot === 1); return c.status === 'ok' && c.iapReady && !findDevAny(s.racks, 'enc_frame').doorOpen && !!s.flags.esdReseat; }, hint: 'Clip ESD → Card Frame → Open Door → Pull Slot 1 → wait discharge → Re-Seat → Close Door.' },
      { id: 'live_ok',   text: 'Verify YouTube Live is EXCELLENT with RTMP Connected & Valid CID', check: s => computeYoutubeState(s).status === 'EXCELLENT' && computeYoutubeState(s).cidStatus === 'VALID', hint: 'Confirm green EXCELLENT badge in YT Live.' }
    ],
    rcaTitle: 'Live Failover + CID Verification + Primary Restoration',
    rcaTakeaway: 'When Primary Encoder Slot 1 fails mid-event, immediately fail over RTMP to Backup Encoder Slot 3 and validate the target YouTube CID to minimize downtime before hard-reseating the primary card.'
  },
  {
    id: 'AVS-305', level: 3, levelLabel: 'L3 Outage', priority: 'P1', slaMinutes: 12, xpReward: 270,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'Multi-Rack Broadcast Crisis — Patch Override + Missing Audio + Captions',
    summary: 'Three simultaneous failures hit the live stream across Rack 2 & Rack 3: SMPTE test bars are airing, Program Audio vanished, and Closed Captions disappeared! Audit both racks and restore Video, Audio & Captions.',
    symptoms: ['Wrong video (SMPTE bars) from physical BNC override on Rack 2', 'Missing Audio from Mimo panel left attached in Rack 3', 'Missing Captions from broken AI Media CC link in Rack 3'],
    setup: (racks, stream) => {
      // Fault 1: Rack 2 physical BNC override
      const patch = findDevAny(racks, 'patch_sdi');
      patch.status = 'warn';
      racks.rack2.cables.push({ id: 'c_sdi_override', side: 'rack2', from: 'patch_sdi:test_bars', to: 'patch_sdi:enc1_in', media: 'sdi', color: '#06b6d4', dressed: false, labeled: false, labelText: 'OVRD!', fault: 'override' });
      // Fault 2: Rack 3 Mimo panel left on AudioCal
      const cal = findDevAny(racks, 'cfm_audiocal');
      cal.mimoAttached = true; cal.status = 'warn';
      findDevAny(racks, 'qsys_cores').coreAScriptOk = false;
      racks.rack3.cables.push({ id: 'c_mimo_cal', side: 'rack3', from: 'cfm_audiocal:mimo_port', to: 'qsys_cores:core_a_in', media: 'mimo', color: '#a855f7', dressed: false, labeled: false, labelText: 'MIMO!', fault: 'script_block' });
      // Fault 3: Rack 3 AI Media CC link broken
      const cc = findDevAny(racks, 'aimedia_cc');
      cc.ccUpstream = false; cc.status = 'error';
      const ccCab = racks.rack3.cables.find(c => c.id === 'c_r3_cc');
      ccCab.fault = 'open_cc'; ccCab.dressed = false; ccCab.labeled = false;
      stream.selectedChannel = 'main';
      stream.audioDependsOnQsys = true;
    },
    objectives: [
      { id: 'fix_r2', text: 'Rack 2: Disconnect the physical BNC override on PATCH-SDI-01', check: s => !hasPhysicalOverride(s.racks), hint: 'On Rack 2, use Disconnect / Remove on the messy teal BNC cord on PATCH-SDI-01.' },
      { id: 'fix_mimo', text: 'Rack 3: Disconnect the Mimo Panel on CFM-AUDIOCAL to restore Q-SYS audio', check: s => !findDevAny(s.racks, 'cfm_audiocal').mimoAttached, hint: 'Switch to Rack 3 and disconnect the purple Mimo wire/panel on CFM-AUDIOCAL.' },
      { id: 'fix_cc', text: 'Rack 3: Replace, Velcro-dress & TIA-606 label the Yellow AI Media iCap cable', check: s => hasCable(s.racks.rack3, 'aimedia_cc:icap_eth', 'aimedia_cc:cc_bus', { media: 'eth_cc', healthy: true, dressed: true, labeled: true }), hint: 'Disconnect broken yellow CC cable → patch Yellow Cat6A iCap → Velcro dress → TIA-606 label.' },
      { id: 'all_ok', text: 'Confirm Video, Audio & Captions all EXCELLENT in YT Live Monitor', check: s => { const y = computeYoutubeState(s); return y.status === 'EXCELLENT' && y.videoOk && y.audioOk && y.captionsOk && !y.wrongFeed; }, hint: 'Open YT Live to verify all three streams are green!' }
    ],
    rcaTitle: 'Cross-Rack Signal Path Triage (Rack 2 + Rack 3)',
    rcaTakeaway: 'Real broadcast emergencies often span both racks. Using YouTube Live telemetry to separate video routing (Rack 2 Patch/Ultrix), audio DSP (Rack 3 Q-SYS/Mimo), and captions (Rack 3 AI Media) keeps triage fast and calm.'
  },
  {
    id: 'AVS-306', level: 3, levelLabel: 'L3 Outage', priority: 'P1', slaMinutes: 14, xpReward: 320,
    defaultRack: 'rack2', defaultChannel: 'main',
    title: 'Full StreamBank Certification — Reseat, Cabling, Loop & Live QA',
    summary: 'Final AVS Rack Room Capstone! Recover the entire streambank: hard-reseat Level Proc Slot 5 (+640ms audio delay) & close door, fix & dress/label messy Encoder RTMP cable (packet loss), reboot offline AVS3, verify Rack 3 Blackmagic Loop "1", and confirm 100% EXCELLENT in YouTube Live!',
    symptoms: ['YouTube Live: +640ms Audio Delay + 14.8% Packet Loss', 'Rack 2: AVS3 offline, messy RTMP uplink, Slot 5 hung', 'Rack 3: Blackmagic Box dropped out of Loop "1" mode'],
    setup: (racks, stream) => {
      // Slot 5 audio delay
      const lvl = findDevAny(racks, 'enc_frame').cards.find(c => c.slot === 5);
      lvl.status = 'warn'; lvl.twinYellow = false; lvl.fault = 'audio_delay';
      findDevAny(racks, 'enc_frame').status = 'warn';
      // Messy faulted RTMP cable
      const rtmp = racks.rack2.cables.find(c => c.id === 'c_r2_rtmp');
      rtmp.fault = 'packet_loss'; rtmp.dressed = false; rtmp.labeled = false; rtmp.color = '#94a3b8';
      // AVS3 offline
      const avs = findDevAny(racks, 'avs_cluster');
      avs.nodes[2].status = 'error'; avs.nodes[2].crd = 'Offline (Grayed)'; avs.status = 'warn';
      // Rack 3 Blackmagic single-play
      const bm = findDevAny(racks, 'bm_box');
      bm.loopMode = false; bm.status = 'warn';
      stream.selectedChannel = 'main';
    },
    objectives: [
      { id: 'c_avs3',   text: 'Rack 2: Physically reboot offline workstation AVS3', check: s => findDevAny(s.racks, 'avs_cluster').nodes[2].status === 'ok', hint: 'Tap "Reboot" on AVS3 at the top of Rack 2.' },
      { id: 'c_slot5',  text: 'Rack 2: Clip ESD, hard-reseat LEVEL-PROC-01 (Slot 5) & close frame door', check: s => { const c = findDevAny(s.racks, 'enc_frame').cards.find(x => x.slot === 5); return c.status === 'ok' && !c.fault && !findDevAny(s.racks, 'enc_frame').doorOpen && !!s.flags.esdReseat; }, hint: 'Clip ESD → Card Frame → Open Door → Pull Slot 5 → wait 20–30s → Re-Seat → Close Door.' },
      { id: 'c_rtmp',   text: 'Rack 2: Replace, Velcro-dress & TIA-606 label the Encoder RTMP Ethernet cable', check: s => hasCable(s.racks.rack2, 'enc_frame:eth_rtmp', 'sw_mgmt:p2_rtmp', { media: 'eth', healthy: true, dressed: true, labeled: true }), hint: 'Disconnect broken gray cable → patch Blue Cat6A → Velcro dress → TIA-606 label.' },
      { id: 'c_bm',     text: 'Rack 3: Verify Blackmagic Always-On Box is set to Loop Mode ("1" icon)', check: s => findDevAny(s.racks, 'bm_box').loopMode === true, hint: 'Switch to Rack 3 and cycle Play / Loop on BM-ALWAYS-ON until Loop "1" shows.' },
      { id: 'c_yt',     text: 'Confirm 0.0% Packet Loss, 0 ms Sync, RTMP Connected & EXCELLENT in YT Live', check: s => { const y = computeYoutubeState(s); return y.status === 'EXCELLENT' && y.packetLossPct === 0 && y.audioDelayMs === 0; }, hint: 'Open YT Live Monitor to confirm everything is green!' }
    ],
    rcaTitle: 'StreamBank BreakFix Full Certification',
    rcaTakeaway: 'You executed every core procedure from the Rack Room SOP: workstation cold recovery, ESD-safe openGear card reseating with door alarm discipline, structured Panduit cabling, Blackmagic loop QA, and end-to-end YouTube Live verification!'
  }
];
