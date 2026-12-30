/* ============================================================================
   STREAMBANK BREAKFIX — ZERO-SCROLL PORTRAIT RACK 2/3 RENDERER
   + PANDUIT VERTICAL DUCT + DOM-ANCHORED INTERACTIVE VISUAL WIRING
   ============================================================================ */

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function getActiveRackObj() {
  if (!state.racks) return null;
  return state.activeRack === 'rack3' ? state.racks.rack3 : state.racks.rack2;
}

function findCableForPort(rack, key) {
  if (!rack) return null;
  return rack.cables.find(c => c.from === key || c.to === key) || null;
}

function formatEndpointLabel(rack, key) {
  const [devId, portId] = key.split(':');
  const dev = rack.devices.find(d => d.id === devId);
  if (!dev) return key.toUpperCase();
  const p = (dev.ports || []).find(x => x.id === portId);
  const shortHost = dev.hostname.replace('OPENGEAR-', '').replace('ROSS-', '').replace('-01', '');
  return `${shortHost} ${p ? p.label : portId.toUpperCase()}`;
}

function getPortLedColor(status) {
  if (status === 'ok') return '#22c55e';
  if (status === 'warn') return '#f59e0b';
  if (status === 'error') return '#ef4444';
  return '#334155';
}

function renderMobileWiresTray(rack) {
  const cables = rack.cables || [];
  if (!cables.length) {
    return `
      <div id="mobile-cables-tray" class="bg-[var(--card)] border border-[var(--border)] rounded-xl px-3 py-2 flex items-center justify-between text-xs text-[var(--muted-foreground)]">
        <span>Wires (0) on ${rack.id === 'rack2' ? 'Rack 2' : 'Rack 3'}</span>
        <span class="text-[10.5px]">Pick a cable in Parts to patch</span>
      </div>
    `;
  }

  const faultCount = cables.filter(c => c.fault).length;
  const messyCount = cables.filter(c => !c.dressed).length;
  const unlabeledCount = cables.filter(c => !c.labeled).length;
  const sorted = [...cables].sort((a, b) => {
    const score = c => (c.fault ? 0 : (!c.dressed ? 1 : (!c.labeled ? 2 : 3)));
    return score(a) - score(b);
  });

  const badges = [];
  if (faultCount > 0) badges.push(`<span class="px-1.5 py-0.5 rounded bg-[var(--error)] text-white text-[10px] font-bold">${faultCount} Fault</span>`);
  if (messyCount > 0) badges.push(`<span class="px-1.5 py-0.5 rounded bg-[var(--warning)]/20 text-[var(--warning)] border border-[var(--warning)]/40 text-[10px] font-bold">${messyCount} Messy</span>`);
  if (unlabeledCount > 0 && faultCount === 0 && messyCount === 0) badges.push(`<span class="px-1.5 py-0.5 rounded bg-[var(--primary)]/15 text-[var(--primary)] border border-[var(--primary)]/35 text-[10px] font-bold">${unlabeledCount} No Tag</span>`);
  if (!badges.length) badges.push(`<span class="px-1.5 py-0.5 rounded bg-[var(--success)]/15 text-[var(--success)] border border-[var(--success)]/30 text-[10px] font-bold">Dressed &amp; Labeled</span>`);

  const toolHint = state.activeTool === 'velcro'
    ? 'Tap any messy wire below to dress into Panduit duct'
    : (state.activeTool === 'labeler'
      ? 'Tap any wire below to stamp TIA-606 wrap tag'
      : (state.activeTool === 'scope'
        ? 'Tap any wire below to run SDI / Ethernet Scope'
        : (state.activeTool === 'unplug'
          ? 'Tap any wire below to disconnect / pull override'
          : (state.activeTool === 'power'
            ? 'Power Key active: tap unit ⏻ buttons in SOP order'
            : 'Tap wires directly on rack, or open List'))));

  const collapsed = !!state.cablesTrayCollapsed;
  return `
    <div id="mobile-cables-tray" class="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
      <button onclick="toggleCablesTray()" class="w-full px-3 py-2 flex items-center justify-between gap-2 bg-[var(--background)]/75 text-left">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-xs font-bold text-[var(--foreground)]">Wires (${cables.length})</span>
            ${badges.join('')}
          </div>
          <div class="text-[10.5px] text-[var(--muted-foreground)] mt-0.5 truncate">${toolHint}</div>
        </div>
        <span class="px-2 py-1 rounded-md bg-[var(--secondary)] border border-[var(--border)] text-[10.5px] font-semibold text-[var(--foreground)] shrink-0">${collapsed ? 'List ▾' : 'Hide ▴'}</span>
      </button>
      ${!collapsed ? `
        <div class="p-2 space-y-1.5 border-t border-[var(--border)]">
          ${sorted.map(cab => {
            const isSel = state.selectedCableId === cab.id;
            const fromLbl = formatEndpointLabel(rack, cab.from);
            const toLbl = formatEndpointLabel(rack, cab.to);
            const chips = [];
            if (cab.fault) chips.push(`<span class="px-1.5 py-0.5 rounded bg-[var(--error)] text-white text-[10px] font-bold led-fault">${cab.fault === 'override' ? 'OVERRIDE' : (cab.fault === 'script_block' ? 'MIMO!' : 'FAULT')}</span>`);
            if (!cab.dressed) chips.push(`<span class="px-1.5 py-0.5 rounded bg-[var(--warning)]/20 text-[var(--warning)] border border-[var(--warning)]/40 text-[10px] font-semibold">Messy</span>`);
            if (!cab.labeled) chips.push(`<span class="px-1.5 py-0.5 rounded bg-[var(--secondary)] text-[var(--muted-foreground)] border border-[var(--border)] text-[10px] font-semibold">No Tag</span>`);
            if (!chips.length) chips.push(`<span class="px-1.5 py-0.5 rounded bg-[var(--success)]/15 text-[var(--success)] text-[10px] font-semibold">${escapeHtml(cab.labelText || 'OK')}</span>`);
            return `
              <button onclick="handleCableClick('${cab.id}', event)" class="w-full text-left rounded-lg border p-2 flex items-center gap-2.5 transition-colors ${isSel ? 'border-[var(--primary)] bg-[var(--secondary)]' : (cab.fault ? 'border-[var(--error)]/70 bg-[var(--background)]' : 'border-[var(--border)] bg-[var(--background)]')}">
                <span class="w-1.5 self-stretch rounded-full shrink-0" style="background:${cab.color}"></span>
                <div class="flex-1 min-w-0">
                  <div class="text-[11px] font-mono font-bold text-[var(--foreground)] truncate">${escapeHtml(fromLbl)} ↔ ${escapeHtml(toLbl)}</div>
                  <div class="flex flex-wrap items-center gap-1 mt-1">${chips.join('')}</div>
                </div>
                <span class="text-[10px] font-semibold text-[var(--muted-foreground)] shrink-0">Tap</span>
              </button>
            `;
          }).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function renderPortBtn(rack, dev, p) {
  const key = `${dev.id}:${p.id}`;
  const isPending = state.pendingCableStart === key;
  const cab = findCableForPort(rack, key);
  const partnerKey = cab ? (cab.from === key ? cab.to : cab.from) : null;
  const partnerShort = partnerKey ? formatEndpointLabel(rack, partnerKey) : '';

  let bgCls = 'bg-[#0b0f16]';
  let borderCls = 'border-[#334155]';
  if (isPending) {
    bgCls = 'bg-[#0c2742]';
    borderCls = 'border-[#38bdf8] ring-2 ring-[#38bdf8]/40';
  } else if (!dev.poweredOn) {
    bgCls = 'bg-[#07090e]';
    borderCls = 'border-[#1e293b]';
  } else if (p.kind === 'sdi') {
    borderCls = 'border-[#06b6d4]/70';
  } else if (p.kind === 'eth_cc') {
    borderCls = 'border-[#eab308]/75';
  } else if (p.kind === 'mimo') {
    borderCls = dev.mimoAttached ? 'border-[#a855f7] bg-[#2e1065]/60' : 'border-[#475569] border-dashed';
  } else if (p.kind === 'audio') {
    borderCls = 'border-[#10b981]/65';
  }

  const ledCol = !dev.poweredOn ? '#1e293b' : getPortLedColor(p.status);
  const ledCls = !dev.poweredOn ? '' : (p.status === 'warn' || p.status === 'error' ? 'led-fault' : (p.status === 'ok' ? 'led-act' : ''));

  return `
    <button data-port-key="${key}" onclick="handlePortClick('${dev.id}','${p.id}', event)" class="m-port-btn w-full rounded-lg border px-1.5 py-1.5 text-left flex flex-col justify-center ${bgCls} ${borderCls}">
      <div class="flex items-center justify-between gap-1 w-full min-w-0">
        <div class="flex items-center gap-1.5 min-w-0">
          <span class="w-2 h-2 rounded-full shrink-0 ${ledCls}" style="background:${ledCol}"></span>
          <span class="text-[10.5px] font-mono font-bold truncate ${!dev.poweredOn ? 'text-[#475569]' : 'text-[#f1f5f9]'}">${escapeHtml(p.label)}</span>
        </div>
        <span data-port-jack class="w-2.5 h-2.5 rounded-sm border shrink-0 ${cab ? 'border-white/75' : 'border-[#334155]'}" style="background:${cab ? cab.color : '#06080c'}"></span>
      </div>
      ${cab ? `
        <div class="flex items-center gap-1 mt-0.5 min-w-0">
          <span class="text-[9.5px] font-mono text-[#94a3b8] truncate">→ ${escapeHtml(partnerShort)}</span>
          ${cab.fault ? `<span class="ml-auto px-1 rounded bg-[#ef4444] text-white text-[8.5px] font-extrabold led-fault shrink-0">!</span>` : ''}
        </div>
      ` : (p.kind === 'mimo' ? `<div class="text-[9px] font-mono text-[#94a3b8] mt-0.5">${dev.mimoAttached ? 'MIMO PLUGGED IN!' : 'Keep Disconnected'}</div>` : '')}
    </button>
  `;
}

function renderPowerButtonIfTool(dev) {
  const showBtn = state.activeTool === 'power' || !dev.poweredOn || dev.type === 'pdu';
  if (!showBtn) return '';
  const on = dev.poweredOn;
  return `
    <button onclick="event.stopPropagation(); handleUnitPowerToggle('${dev.id}')" class="px-2 py-0.5 rounded-md font-mono text-[10px] font-extrabold border shrink-0 ${on ? 'bg-[#14532d]/80 text-[#86efac] border-[#22c55e]/60' : 'bg-[#7f1d1d] text-[#fecaca] border-[#ef4444] led-fault'}">
      ⏻ ${on ? 'ON' : 'OFF'}
    </button>
  `;
}

function renderDeviceCard(rack, dev) {
  const isSel = state.selectedDeviceId === dev.id;
  const selRing = isSel ? 'ring-2 ring-inset ring-[#38bdf8]' : '';
  const offOpacity = dev.poweredOn ? '' : 'opacity-65';

  const railHtml = `
    <div class="m-rack-rail">
      <span class="m-rail-hole"></span>
      <span class="leading-tight text-center">${escapeHtml(dev.uLabel.replace('U', ''))}</span>
      <span class="m-rail-hole"></span>
    </div>
  `;

  // 1) AVS1 / AVS2 / AVS3 WINDOWS WORKSTATIONS (TOP OF RACK 2)
  if (dev.type === 'avs_workstations') {
    const anyDown = !dev.poweredOn || dev.nodes.some(n => n.status !== 'ok');
    return `
      <div class="flex items-stretch border-b border-[#1e293b] last:border-b-0 ${selRing}">
        ${railHtml}
        <div class="flex-1 min-w-0 m-chassis-dark p-2 space-y-1.5 ${offOpacity}">
          <div onclick="handleDeviceClick('${dev.id}', event)" class="flex items-center justify-between gap-1.5 cursor-pointer">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-2 h-2 rounded-full shrink-0 ${anyDown && dev.poweredOn ? 'led-fault' : ''}" style="background:${!dev.poweredOn ? '#334155' : (anyDown ? '#f59e0b' : '#22c55e')}"></span>
              <span class="text-[11.5px] font-mono font-bold text-[#f8fafc] truncate">${escapeHtml(dev.hostname)}</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${renderPowerButtonIfTool(dev)}
              <span class="text-[9.5px] font-mono text-[#94a3b8] px-1.5 py-0.5 rounded bg-black/30 border border-white/10">CRD</span>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-1.5">
            ${dev.nodes.map(n => {
              const ok = dev.poweredOn && n.status === 'ok';
              return `
                <div class="rounded-lg border p-1.5 text-center ${ok ? 'bg-[#0c1420] border-[#1e3a5f]' : 'bg-[#1c1015] border-[#ef4444]/80'}">
                  <div class="flex items-center justify-center gap-1">
                    <span class="w-2 h-2 rounded-full ${ok ? 'bg-[#22c55e]' : (dev.poweredOn ? 'bg-[#ef4444] led-fault' : 'bg-[#334155]')}"></span>
                    <span class="font-mono text-[10.5px] font-bold text-[#f8fafc]">${n.name}</span>
                  </div>
                  <div class="text-[9px] font-mono mt-0.5 truncate ${ok ? 'text-[#38bdf8]' : 'text-[#fca5a5]'}">${dev.poweredOn ? n.crd : 'OFF'}</div>
                  ${!ok && dev.poweredOn ? `<button onclick="event.stopPropagation(); rebootAvsNode('${n.id}')" class="mt-1 w-full py-0.5 rounded bg-[#dc2626] text-white text-[9.5px] font-extrabold">Reboot</button>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 2) PHYSICAL 12G-SDI PATCH PANEL (RACK 2)
  if (dev.type === 'patch_sdi') {
    const hasOverride = hasPhysicalOverride(state.racks);
    return `
      <div class="flex items-stretch border-b border-[#1e293b] last:border-b-0 ${selRing}">
        ${railHtml}
        <div class="flex-1 min-w-0 m-chassis-silver p-2 space-y-1.5" style="border-left: 3px solid ${hasOverride ? '#f59e0b' : '#06b6d4'};">
          <div onclick="handleDeviceClick('${dev.id}', event)" class="flex items-center justify-between gap-1.5 cursor-pointer">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-2 h-2 rounded-full shrink-0 ${hasOverride ? 'led-fault' : ''}" style="background:${hasOverride ? '#f59e0b' : '#06b6d4'}"></span>
              <span class="text-[11.5px] font-mono font-bold text-[#f8fafc] truncate">${escapeHtml(dev.hostname)}</span>
            </div>
            <span class="text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${hasOverride ? 'bg-[#78350f] text-[#fde68a] border border-[#f59e0b]' : 'bg-black/35 text-[#cbd5e1]'}">
              ${hasOverride ? 'PHYS OVERRIDE!' : 'SW PASS-THRU'}
            </span>
          </div>
          <div class="grid grid-cols-2 gap-1.5">
            ${dev.ports.map(p => renderPortBtn(rack, dev, p)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 3) ROSS ULTRIX CORE ROUTER (RACK 2)
  if (dev.type === 'ultrix') {
    const hardwired = isHardwiredToRoss(state.racks);
    const hasOv = hasPhysicalOverride(state.racks);
    const lcdCls = !dev.poweredOn ? 'm-lcd-off' : (dev.crosspointError || hasOv ? 'm-lcd-warn' : 'm-lcd-ok');
    const lcdTxt = !dev.poweredOn
      ? 'POWERED OFF'
      : (hasOv ? 'OVERRIDE: PHYSICAL PATCH BAY!' : (dev.crosspointError ? 'XPT ERR: PGM UNROUTED' : (hardwired ? 'SW ROUTE OK | ETH LINK UP' : 'SW ROUTE OK | NO ETH FOR UI')));
    return `
      <div class="flex items-stretch border-b border-[#1e293b] last:border-b-0 ${selRing}">
        ${railHtml}
        <div class="flex-1 min-w-0 m-chassis-ross p-2 space-y-1.5 ${offOpacity}" style="border-left: 3px solid #38bdf8;">
          <div onclick="handleDeviceClick('${dev.id}', event)" class="flex items-center justify-between gap-1.5 cursor-pointer">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-2 h-2 rounded-full shrink-0 ${dev.poweredOn && (dev.crosspointError || hasOv) ? 'led-fault' : ''}" style="background:${!dev.poweredOn ? '#334155' : (dev.crosspointError || hasOv ? '#f59e0b' : '#22c55e')}"></span>
              <span class="text-[11.5px] font-mono font-bold text-[#f8fafc] truncate">${escapeHtml(dev.hostname)}</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${renderPowerButtonIfTool(dev)}
              <button onclick="event.stopPropagation(); openRossDashboard()" class="px-1.5 py-0.5 rounded bg-[#2563eb] text-white text-[10px] font-bold">Ross UI</button>
            </div>
          </div>
          <div onclick="handleDeviceClick('${dev.id}', event)" class="rounded-md px-2 py-1 font-mono text-[10px] font-bold truncate cursor-pointer ${lcdCls}">${lcdTxt}</div>
          <div class="grid grid-cols-2 gap-1.5">
            ${dev.ports.map(p => renderPortBtn(rack, dev, p)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 4) OPENGEAR ENCODER / LEVEL PROC CARD FRAME (RACK 2)
  if (dev.type === 'enc_frame') {
    const activeCards = dev.cards.filter(c => c.populated);
    const anyCardFault = activeCards.some(c => c.status !== 'ok' || c.extracted || !c.iapReady || !c.twinYellow);
    const allIap = dev.poweredOn && activeCards.every(c => c.iapReady && !c.extracted);
    const allCc = dev.poweredOn && activeCards.every(c => c.ccUpstream && !c.extracted) && findDevAny(state.racks, 'aimedia_cc').ccUpstream;
    const allYellow = dev.poweredOn && activeCards.every(c => c.twinYellow && !c.extracted);
    const blockedGap = dev.cards.some(c => !c.populated && c.blocked);

    return `
      <div class="flex items-stretch border-b border-[#1e293b] last:border-b-0 ${selRing}">
        ${railHtml}
        <div class="flex-1 min-w-0 m-chassis-dark p-2 space-y-1.5 ${offOpacity}" style="border-left: 3px solid ${dev.doorOpen || anyCardFault || blockedGap ? '#ef4444' : '#facc15'};">
          <div onclick="handleDeviceClick('${dev.id}', event)" class="flex items-center justify-between gap-1.5 cursor-pointer">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-2 h-2 rounded-full shrink-0 ${dev.poweredOn && (anyCardFault || dev.doorOpen) ? 'led-fault' : ''}" style="background:${!dev.poweredOn ? '#334155' : (anyCardFault || dev.doorOpen ? '#ef4444' : '#22c55e')}"></span>
              <span class="text-[11.5px] font-mono font-bold text-[#f8fafc] truncate">${escapeHtml(dev.hostname)}</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${renderPowerButtonIfTool(dev)}
              <button onclick="event.stopPropagation(); openCardFrameModal()" class="px-1.5 py-0.5 rounded bg-[var(--primary)]/25 border border-[var(--primary)]/70 text-[#93c5fd] text-[10px] font-bold">Card Frame</button>
            </div>
          </div>

          <!-- Nominal Telemetry Strip (IAP ready | CC upstream | Twin Yellow LEDs | Door) -->
          <div onclick="openCardFrameModal()" class="rounded-lg bg-[#080c13] border ${dev.doorOpen ? 'border-[#ef4444]' : 'border-[#253249]'} px-2 py-1.5 flex flex-wrap items-center justify-between gap-1 cursor-pointer text-[9.5px] font-mono">
            <span class="${allIap ? 'text-[#4ade80]' : 'text-[#f87171]'} font-bold">${dev.poweredOn ? (allIap ? 'IAP ready' : 'IAP FAULT') : 'IAP OFF'}</span>
            <span class="${allCc ? 'text-[#38bdf8]' : 'text-[#fbbf24]'} font-bold">${dev.poweredOn ? (allCc ? 'CC upstream' : 'CC LOST') : 'CC OFF'}</span>
            <span class="inline-flex items-center gap-1 text-[#cbd5e1]">
              <span class="w-2 h-2 rounded-full ${allYellow ? 'bg-[#facc15]' : (dev.poweredOn ? 'bg-[#ef4444] led-fault' : 'bg-[#334155]')}"></span>
              <span class="w-2 h-2 rounded-full ${allYellow ? 'bg-[#facc15]' : (dev.poweredOn ? 'bg-[#334155]' : 'bg-[#334155]')}"></span>
            </span>
            <span class="px-1.5 py-0.5 rounded font-bold ${dev.doorOpen ? 'bg-[#dc2626] text-white led-fault' : 'bg-[#14532d]/50 text-[#86efac]'}">${dev.doorOpen ? 'DOOR OPEN!' : 'DOOR SHUT'}</span>
          </div>

          <div class="grid grid-cols-2 gap-1.5">
            ${dev.ports.map(p => renderPortBtn(rack, dev, p)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 5) BLACKMAGIC ALWAYS-ON PLAYBACK BOX (TOP OF RACK 3)
  if (dev.type === 'blackmagic') {
    const loopOk = dev.poweredOn && dev.loopMode;
    const lcdCls = !dev.poweredOn ? 'm-lcd-off' : (loopOk ? 'm-lcd-ok' : 'm-lcd-warn');
    return `
      <div class="flex items-stretch border-b border-[#1e293b] last:border-b-0 ${selRing}">
        ${railHtml}
        <div class="flex-1 min-w-0 m-chassis-bm p-2 space-y-1.5 ${offOpacity}" style="border-left: 3px solid ${loopOk ? '#06b6d4' : '#f59e0b'};">
          <div onclick="handleDeviceClick('${dev.id}', event)" class="flex items-center justify-between gap-1.5 cursor-pointer">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-2 h-2 rounded-full shrink-0 ${dev.poweredOn && !loopOk ? 'led-fault' : ''}" style="background:${!dev.poweredOn ? '#334155' : (loopOk ? '#22c55e' : '#f59e0b')}"></span>
              <span class="text-[11.5px] font-mono font-bold text-[#f8fafc] truncate">${escapeHtml(dev.hostname)}</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${renderPowerButtonIfTool(dev)}
              <button onclick="event.stopPropagation(); toggleBlackmagicLoop()" class="px-2 py-0.5 rounded font-mono text-[10px] font-extrabold ${loopOk ? 'bg-[#083344] text-[#67e8f9] border border-[#06b6d4]' : 'bg-[#f59e0b] text-[#0f172a]'}">
                ${loopOk ? '↻1 LOOP' : '▶ SINGLE → Fix'}
              </button>
            </div>
          </div>

          <!-- Front LCD Frame showing SD Card + Loop "1" Icon -->
          <div onclick="toggleBlackmagicLoop()" class="rounded-lg px-2 py-1.5 font-mono text-[10.5px] cursor-pointer flex items-center justify-between gap-2 ${lcdCls}">
            <div class="min-w-0">
              <div class="text-[9px] opacity-80">${escapeHtml(dev.inputLabel)}</div>
              <div class="font-bold truncate">${dev.poweredOn ? escapeHtml(dev.contentName) : 'NO POWER'}</div>
            </div>
            <div class="px-2 py-1 rounded bg-black/45 border border-white/20 text-xs font-black shrink-0 ${loopOk ? 'text-[#4ade80]' : 'text-[#fde047] led-fault'}">
              ${!dev.poweredOn ? '—' : (loopOk ? '▶ 1' : '▶')}
            </div>
          </div>

          <div class="grid grid-cols-1">
            ${dev.ports.map(p => renderPortBtn(rack, dev, p)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 6) AUDIOCAL & ECHO TEST CFM UNITS (RACK 3)
  if (dev.type === 'cfm_unit') {
    const mimoBad = dev.mimoAttached;
    return `
      <div class="flex items-stretch border-b border-[#1e293b] last:border-b-0 ${selRing}">
        ${railHtml}
        <div class="flex-1 min-w-0 m-chassis-dark p-2 space-y-1.5 ${offOpacity}" style="border-left: 3px solid ${mimoBad ? '#a855f7' : '#10b981'};">
          <div onclick="handleDeviceClick('${dev.id}', event)" class="flex items-center justify-between gap-1.5 cursor-pointer">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-2 h-2 rounded-full shrink-0 ${mimoBad ? 'led-fault' : ''}" style="background:${!dev.poweredOn ? '#334155' : (mimoBad ? '#a855f7' : '#22c55e')}"></span>
              <span class="text-[11.5px] font-mono font-bold text-[#f8fafc] truncate">${escapeHtml(dev.hostname)}</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${mimoBad ? `<button onclick="event.stopPropagation(); detachMimoFromUnit('${dev.id}')" class="px-1.5 py-0.5 rounded bg-[#a855f7] text-white text-[9.5px] font-extrabold">Detach Mimo</button>` : ''}
              ${renderPowerButtonIfTool(dev)}
              <span class="inline-flex items-center gap-0.5 px-1 py-0.5 rounded bg-black/35">
                <span class="w-1.5 h-1.5 rounded-full ${dev.poweredOn ? 'bg-[#facc15]' : 'bg-[#334155]'}"></span>
                <span class="w-1.5 h-1.5 rounded-full ${dev.poweredOn ? 'bg-[#facc15]' : 'bg-[#334155]'}"></span>
              </span>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-1.5">
            ${dev.ports.map(p => renderPortBtn(rack, dev, p)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 7) DUAL Q-SYS CORES (RACK 3)
  if (dev.type === 'qsys_cores') {
    const cfmCal = findDevAny(state.racks, 'cfm_audiocal');
    const cfmEcho = findDevAny(state.racks, 'cfm_echotest');
    const mimoActive = cfmCal.mimoAttached || cfmEcho.mimoAttached;
    const lcdCls = !dev.poweredOn ? 'm-lcd-off' : (mimoActive || dev.aliasingFault ? 'm-lcd-warn' : 'm-lcd-qsys');
    const statusText = !dev.poweredOn
      ? 'POWERED OFF'
      : (mimoActive
        ? 'SCRIPT INTERRUPTED — MIMO ATTACHED!'
        : (dev.aliasingFault ? 'CORE B: ALIASING +460ms (NEED MIMO)' : 'CORE A/B: AUTO SCRIPTS RUNNING OK'));

    return `
      <div class="flex items-stretch border-b border-[#1e293b] last:border-b-0 ${selRing}">
        ${railHtml}
        <div class="flex-1 min-w-0 m-chassis-qsys p-2 space-y-1.5 ${offOpacity}" style="border-left: 3px solid #10b981;">
          <div onclick="handleDeviceClick('${dev.id}', event)" class="flex items-center justify-between gap-1.5 cursor-pointer">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-2 h-2 rounded-full shrink-0 ${dev.poweredOn && (mimoActive || dev.aliasingFault) ? 'led-fault' : ''}" style="background:${!dev.poweredOn ? '#334155' : (mimoActive || dev.aliasingFault ? '#f59e0b' : '#10b981')}"></span>
              <span class="text-[11.5px] font-mono font-bold text-[#f8fafc] truncate">${escapeHtml(dev.hostname)}</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${dev.aliasingFault && dev.poweredOn ? `<button onclick="event.stopPropagation(); triggerQsysCoreBReset()" class="px-1.5 py-0.5 rounded bg-[#10b981] text-[#052e16] text-[9.5px] font-extrabold">Reset Core B</button>` : ''}
              ${renderPowerButtonIfTool(dev)}
            </div>
          </div>
          <div onclick="handleDeviceClick('${dev.id}', event)" class="rounded-md px-2 py-1 font-mono text-[10px] font-bold truncate cursor-pointer ${lcdCls}">${statusText}</div>
          <div class="grid grid-cols-2 gap-1.5">
            ${dev.ports.map(p => renderPortBtn(rack, dev, p)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 8) AI MEDIA CLOSED CAPTIONS ENCODER (RACK 3)
  if (dev.type === 'aimedia_cc') {
    const ccCab = rack.cables.find(c => (c.from === 'aimedia_cc:icap_eth' && c.to === 'aimedia_cc:cc_bus') || (c.to === 'aimedia_cc:icap_eth' && c.from === 'aimedia_cc:cc_bus'));
    const ccHealthy = dev.poweredOn && dev.ccUpstream && ccCab && !ccCab.fault;
    const lcdCls = !dev.poweredOn ? 'm-lcd-off' : (ccHealthy ? 'm-lcd-ok' : 'm-lcd-err');
    return `
      <div class="flex items-stretch border-b border-[#1e293b] last:border-b-0 ${selRing}">
        ${railHtml}
        <div class="flex-1 min-w-0 m-chassis-dark p-2 space-y-1.5 ${offOpacity}" style="border-left: 3px solid #eab308;">
          <div onclick="handleDeviceClick('${dev.id}', event)" class="flex items-center justify-between gap-1.5 cursor-pointer">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-2 h-2 rounded-full shrink-0 ${dev.poweredOn && !ccHealthy ? 'led-fault' : ''}" style="background:${!dev.poweredOn ? '#334155' : (ccHealthy ? '#22c55e' : '#ef4444')}"></span>
              <span class="text-[11.5px] font-mono font-bold text-[#f8fafc] truncate">${escapeHtml(dev.hostname)}</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${renderPowerButtonIfTool(dev)}
              <span class="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-black/35 text-[#fde047] font-bold">CEA-708</span>
            </div>
          </div>
          <div onclick="handleDeviceClick('${dev.id}', event)" class="rounded-md px-2 py-1 font-mono text-[10px] font-bold truncate cursor-pointer ${lcdCls}">
            ${!dev.poweredOn ? 'POWERED OFF' : (ccHealthy ? 'CC upstream • iCap Live Captions OK' : 'CC UPSTREAM LOST — CHECK YELLOW iCAP LINK!')}
          </div>
          <div class="grid grid-cols-2 gap-1.5">
            ${dev.ports.map(p => renderPortBtn(rack, dev, p)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 9) SEQUENTIAL RACK PDU (RACK 2 & RACK 3 BASE)
  if (dev.type === 'pdu') {
    return `
      <div class="flex items-stretch border-b border-[#1e293b] last:border-b-0 ${selRing}">
        ${railHtml}
        <div class="flex-1 min-w-0 p-2 flex items-center justify-between gap-2" style="background: ${dev.poweredOn ? 'linear-gradient(180deg, #172554 0%, #0f172a 100%)' : '#090c12'}; border-left: 3px solid ${dev.poweredOn ? '#3b82f6' : '#ef4444'};">
          <div onclick="handleDeviceClick('${dev.id}', event)" class="min-w-0 cursor-pointer">
            <div class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full ${dev.poweredOn ? 'bg-[#22c55e]' : 'bg-[#ef4444] led-fault'}"></span>
              <span class="text-[11.5px] font-mono font-bold text-[#f8fafc] truncate">${escapeHtml(dev.hostname)}</span>
            </div>
            <div class="text-[9.5px] font-mono text-[#94a3b8] mt-0.5">${dev.poweredOn ? `20A RAIL LIVE (${dev.amps}A) • Down Last / Up First` : 'PDU OFF • Switch ON First on Cold Start'}</div>
          </div>
          ${renderPowerButtonIfTool(dev)}
        </div>
      </div>
    `;
  }

  // 10) DEFAULT: MANAGEMENT SWITCH (SW-MGMT-01)
  return `
    <div class="flex items-stretch border-b border-[#1e293b] last:border-b-0 ${selRing}">
      ${railHtml}
      <div class="flex-1 min-w-0 m-chassis-silver p-2 space-y-1.5 ${offOpacity}" style="border-left: 3px solid #3b82f6;">
        <div onclick="handleDeviceClick('${dev.id}', event)" class="flex items-center justify-between gap-1.5 cursor-pointer">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${dev.poweredOn ? '#22c55e' : '#334155'}"></span>
            <span class="text-[11.5px] font-mono font-bold text-[#f8fafc] truncate">${escapeHtml(dev.hostname)}</span>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            ${renderPowerButtonIfTool(dev)}
            <span class="text-[9.5px] font-mono text-[#cbd5e1] px-1.5 py-0.5 rounded bg-black/30">LAN</span>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-1.5">
          ${dev.ports.map(p => renderPortBtn(rack, dev, p)).join('')}
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
   DOM-ANCHORED INTERACTIVE SVG VISUAL WIRING OVERLAY (PANDUIT DUCT + VELCRO + TAGS)
   ============================================================================ */
function buildRoundedChannelPath(p1, p2, chX, radius = 10) {
  const dy = p2.y - p1.y;
  if (Math.abs(dy) < 4) {
    const midY = p1.y + 18;
    return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} C ${chX.toFixed(1)} ${midY.toFixed(1)}, ${chX.toFixed(1)} ${midY.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  const dirY = dy >= 0 ? 1 : -1;
  const dx1 = chX - p1.x;
  const dirX1 = dx1 >= 0 ? 1 : -1;
  const dx2 = p2.x - chX;
  const dirX2 = dx2 >= 0 ? 1 : -1;
  const r1 = Math.min(radius, Math.abs(dx1) * 0.45, Math.abs(dy) * 0.4);
  const r2 = Math.min(radius, Math.abs(dx2) * 0.45, Math.abs(dy) * 0.4);

  const hx1 = chX - dirX1 * r1;
  const vy1 = p1.y + dirY * r1;
  const vy2 = p2.y - dirY * r2;
  const hx2 = chX + dirX2 * r2;

  return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} L ${hx1.toFixed(1)} ${p1.y.toFixed(1)} Q ${chX.toFixed(1)} ${p1.y.toFixed(1)} ${chX.toFixed(1)} ${vy1.toFixed(1)} L ${chX.toFixed(1)} ${vy2.toFixed(1)} Q ${chX.toFixed(1)} ${p2.y.toFixed(1)} ${hx2.toFixed(1)} ${p2.y.toFixed(1)} L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
}

let mobileWireResizeObserver = null;

function drawMobileCableOverlay() {
  const stage = document.getElementById('m-rack-wiring-stage');
  const svg = document.getElementById('mobile-cable-svg');
  const duct = document.getElementById('m-panduit-duct');
  const rack = getActiveRackObj();
  if (!stage || !svg || !rack) return;

  const stageRect = stage.getBoundingClientRect();
  if (stageRect.width < 20 || stageRect.height < 20) return;

  const W = stageRect.width;
  const H = stageRect.height;
  svg.setAttribute('width', Math.round(W));
  svg.setAttribute('height', Math.round(H));
  svg.setAttribute('viewBox', `0 0 ${W.toFixed(1)} ${H.toFixed(1)}`);

  const ductRect = duct ? duct.getBoundingClientRect() : null;
  const ductLeft = ductRect ? (ductRect.left - stageRect.left) : (W - 48);
  const ductW = ductRect ? ductRect.width : 48;
  const ductCenter = ductLeft + ductW / 2;

  const portAnchors = {};
  stage.querySelectorAll('[data-port-key]').forEach(el => {
    const key = el.getAttribute('data-port-key');
    const jack = el.querySelector('[data-port-jack]');
    const r = (jack || el).getBoundingClientRect();
    portAnchors[key] = {
      x: Math.max(6, Math.min(W - 6, r.left - stageRect.left + r.width / 2)),
      y: Math.max(6, Math.min(H - 6, r.top - stageRect.top + r.height / 2))
    };
  });

  const isPartMode = !!state.activePart;
  const isCableTool = ['scope', 'velcro', 'labeler', 'unplug'].includes(state.activeTool) && !isPartMode;
  svg.style.zIndex = isCableTool ? '30' : '20';
  svg.style.opacity = isPartMode ? '0.6' : '1';

  const orderedCables = [...rack.cables].sort((a, b) => (a.dressed === b.dressed ? 0 : (a.dressed ? -1 : 1)));

  const defsOut = `
    <defs>
      <filter id="mWireShadow" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="2" stdDeviation="1.8" flood-color="#000000" flood-opacity="0.65"/>
      </filter>
    </defs>
  `;
  let pathsOut = '';
  let overlaysOut = '';
  const usedDuctTagYs = [];

  const deoverlapY = (targetY, list, minGap = 19) => {
    let y = Math.max(20, Math.min(H - 20, targetY));
    for (let tries = 0; tries < 10; tries++) {
      const clash = list.find(oy => Math.abs(oy - y) < minGap);
      if (clash === undefined) break;
      y = (y <= clash) ? (clash - minGap) : (clash + minGap);
      y = Math.max(20, Math.min(H - 20, y));
    }
    list.push(y);
    return y;
  };

  let dressedDuctLane = 0;

  orderedCables.forEach((cab, idx) => {
    const p1 = portAnchors[cab.from];
    const p2 = portAnchors[cab.to];
    if (!p1 || !p2) return;

    const isSelected = state.selectedCableId === cab.id;
    let pathD = '';
    let tagX = ductCenter;
    let tagY = (p1.y + p2.y) / 2;
    let strapXs = [];
    let strapYs = [];

    if (!cab.dressed) {
      // MESSY / UNDRESSED: Droops across rack faceplates!
      const sameRow = Math.abs(p1.y - p2.y) < 16;
      if (sameRow) {
        const midX = (p1.x + p2.x) / 2;
        const dropY = Math.min(H - 18, Math.max(p1.y, p2.y) + 34);
        pathD = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${midX.toFixed(1)} ${dropY.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
        tagX = midX;
        tagY = (p1.y + dropY) / 2 + 4;
      } else {
        const sagLeft = Math.max(38, Math.min(ductLeft - 46, Math.min(p1.x, p2.x) - 34 - (idx % 3) * 18));
        const c1x = sagLeft;
        const c1y = p1.y + 24 + (idx % 2) * 10;
        const c2x = Math.max(36, sagLeft - 10 + (idx % 2) * 16);
        const c2y = p2.y + 24 - (idx % 2) * 8;
        pathD = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
        tagX = 0.125 * p1.x + 0.375 * c1x + 0.375 * c2x + 0.125 * p2.x;
        tagY = 0.125 * p1.y + 0.375 * c1y + 0.375 * c2y + 0.125 * p2.y;
      }
      tagX = Math.max(46, Math.min(ductLeft - 28, tagX));
      tagY = Math.max(22, Math.min(H - 22, tagY));
    } else {
      // DRESSED STRUCTURED CABLE IN PANDUIT DUCT + VELCRO STRAPS
      const laneOffset = 9 + (dressedDuctLane % 4) * 9.5;
      dressedDuctLane++;
      const chX = Math.min(W - 6, ductLeft + laneOffset);
      pathD = buildRoundedChannelPath(p1, p2, chX, 10);
      tagX = Math.min(W - 23, Math.max(ductLeft + 23, ductCenter));
      tagY = deoverlapY((p1.y + p2.y) / 2, usedDuctTagYs, 19);

      const yTop = Math.min(p1.y, p2.y) + 16;
      const yBot = Math.max(p1.y, p2.y) - 16;
      const span = yBot - yTop;
      if (span >= 24) {
        const candidates = span > 140
          ? [yTop + span * 0.2, yTop + span * 0.5, yTop + span * 0.8]
          : [yTop + span * 0.25, yTop + span * 0.75];
        candidates.forEach(cy => {
          if (!cab.labeled || Math.abs(cy - tagY) > 13) {
            strapXs.push(chX);
            strapYs.push(cy);
          }
        });
      }
    }

    const strokeW = cab.media === 'sdi' ? 4.2 : (cab.media === 'mimo' ? 4.0 : 3.8);
    const dash = cab.fault ? '7 4' : '';
    const shortTag = (cab.labelText || 'AVS').replace(/_/g, '').slice(0, 6);

    let targetHaloColor = '';
    if (isSelected) targetHaloColor = '#38bdf8';
    else if (state.activeTool === 'velcro' && !cab.dressed) targetHaloColor = '#f59e0b';
    else if (state.activeTool === 'labeler' && !cab.labeled) targetHaloColor = '#38bdf8';
    else if (state.activeTool === 'scope') targetHaloColor = cab.fault ? '#ef4444' : '#38bdf8';
    else if (state.activeTool === 'unplug') targetHaloColor = '#ef4444';

    const hitW = isCableTool ? 24 : 13;
    const hitCls = isPartMode ? '' : 'm-wire-hit';
    const badgeCls = isPartMode ? '' : 'm-wire-badge';

    let actionPill = '';
    if (!isPartMode) {
      if (state.activeTool === 'velcro' && !cab.dressed) {
        const px = Math.max(30, Math.min(W - 30, tagX));
        const py = Math.max(16, Math.min(H - 16, cab.fault ? tagY + 18 : tagY));
        actionPill = `
          <g class="${badgeCls}" onclick="handleCableClick('${cab.id}', event)">
            <rect x="${(px - 24).toFixed(1)}" y="${(py - 9).toFixed(1)}" width="48" height="18" rx="9" fill="#f59e0b" stroke="#0f172a" stroke-width="1.3"/>
            <text x="${px.toFixed(1)}" y="${(py + 3.2).toFixed(1)}" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="800" font-family="ui-monospace, monospace">VELCRO</text>
          </g>
        `;
      } else if (state.activeTool === 'labeler' && !cab.labeled) {
        const px = Math.max(26, Math.min(W - 26, tagX));
        const py = Math.max(16, Math.min(H - 16, cab.fault ? tagY + 18 : tagY));
        actionPill = `
          <g class="${badgeCls}" onclick="handleCableClick('${cab.id}', event)">
            <rect x="${(px - 22).toFixed(1)}" y="${(py - 9).toFixed(1)}" width="44" height="18" rx="9" fill="#38bdf8" stroke="#0f172a" stroke-width="1.3"/>
            <text x="${px.toFixed(1)}" y="${(py + 3.2).toFixed(1)}" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="800" font-family="ui-monospace, monospace">+TAG</text>
          </g>
        `;
      } else if (state.activeTool === 'unplug') {
        const px = Math.max(16, Math.min(W - 16, tagX));
        const py = Math.max(16, Math.min(H - 16, cab.labeled ? tagY - 16 : tagY));
        actionPill = `
          <g class="${badgeCls}" onclick="handleCableClick('${cab.id}', event)">
            <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="9" fill="#dc2626" stroke="#fef2f2" stroke-width="1.4"/>
            <text x="${px.toFixed(1)}" y="${(py + 3.4).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="800">✕</text>
          </g>
        `;
      }
    }

    let labelSvg = '';
    if (cab.labeled) {
      const lx = Math.max(23, Math.min(W - 23, tagX));
      const ly = Math.max(12, Math.min(H - 12, tagY));
      labelSvg = `
        <g class="${badgeCls}" onclick="handleCableClick('${cab.id}', event)">
          <rect x="${(lx - 21).toFixed(1)}" y="${(ly - 7.5).toFixed(1)}" width="42" height="15" rx="3" fill="#f8fafc" stroke="#1e293b" stroke-width="1.1"/>
          <rect x="${(lx - 20).toFixed(1)}" y="${(ly - 6.5).toFixed(1)}" width="3.5" height="13" rx="1.2" fill="${cab.color}"/>
          <text x="${(lx + 1.5).toFixed(1)}" y="${(ly + 2.8).toFixed(1)}" text-anchor="middle" fill="#0f172a" font-size="8.2" font-weight="800" font-family="ui-monospace, monospace">${escapeHtml(shortTag)}</text>
        </g>
      `;
    }

    let faultSvg = '';
    if (cab.fault) {
      const fx = Math.max(16, Math.min(W - 16, cab.labeled ? tagX - 24 : tagX));
      const fy = Math.max(14, Math.min(H - 14, tagY));
      faultSvg = `
        <g class="${badgeCls}" onclick="handleCableClick('${cab.id}', event)">
          <circle cx="${fx.toFixed(1)}" cy="${fy.toFixed(1)}" r="9" fill="#ef4444" stroke="#fef2f2" stroke-width="1.5" class="led-fault"/>
          <text x="${fx.toFixed(1)}" y="${(fy + 3.5).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="900">!</text>
        </g>
      `;
    }

    const velcroStrapsSvg = strapXs.map((sx, si) => {
      const sy = strapYs[si];
      return `
        <g pointer-events="none">
          <rect x="${(sx - 5.5).toFixed(1)}" y="${(sy - 2.6).toFixed(1)}" width="11" height="5.2" rx="1.8" fill="#0f172a" stroke="#38bdf8" stroke-width="0.9"/>
          <line x1="${(sx - 3).toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(sx + 3).toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#64748b" stroke-width="0.9"/>
        </g>
      `;
    }).join('');

    pathsOut += `
      <g class="m-wire-group">
        ${!isPartMode ? `<path class="${hitCls}" onclick="handleCableClick('${cab.id}', event)" d="${pathD}" fill="none" stroke="transparent" stroke-width="${hitW}" stroke-linecap="round"/>` : ''}
        ${targetHaloColor ? `<path class="m-wire-halo" d="${pathD}" fill="none" stroke="${targetHaloColor}" stroke-width="${strokeW + 6}" stroke-linecap="round"/>` : ''}
        <path pointer-events="none" d="${pathD}" fill="none" stroke="#000000" stroke-opacity="0.58" stroke-width="${strokeW + 2.4}" stroke-linecap="round"/>
        <path class="m-wire-core" pointer-events="none" d="${pathD}" fill="none" stroke="${cab.color}" stroke-width="${strokeW}" stroke-linecap="round" stroke-dasharray="${dash}" filter="url(#mWireShadow)"/>
        <circle pointer-events="none" cx="${p1.x.toFixed(1)}" cy="${p1.y.toFixed(1)}" r="4.2" fill="${cab.color}" stroke="#0f172a" stroke-width="1.3"/>
        <circle pointer-events="none" cx="${p2.x.toFixed(1)}" cy="${p2.y.toFixed(1)}" r="4.2" fill="${cab.color}" stroke="#0f172a" stroke-width="1.3"/>
        ${velcroStrapsSvg}
      </g>
    `;

    overlaysOut += `${labelSvg}${faultSvg}${actionPill}`;
  });

  svg.innerHTML = `${defsOut}<g id="m-wire-paths">${pathsOut}</g><g id="m-wire-overlays">${overlaysOut}</g>`;
}

function renderRackView() {
  const host = document.getElementById('rack-svg-host');
  const rack = getActiveRackObj();
  if (!host || !rack) return;

  const isR2 = rack.id === 'rack2';
  host.innerHTML = `
    ${renderMobileWiresTray(rack)}
    <div id="m-rack-wiring-stage" class="relative">
      <div class="m-rack-frame">
        <div class="flex items-stretch bg-[#0f141d] border-b border-[#263248] text-[10px] font-mono font-bold text-[#cbd5e1]">
          <div class="w-[24px] shrink-0 border-r border-[#263248] flex items-center justify-center text-[#64748b]">U</div>
          <div class="flex-1 min-w-0 px-2 py-1.5 flex items-center justify-between gap-2">
            <span class="truncate">${isR2 ? 'RACK 2 • AVS, ULTRIX &amp; ENCODERS' : 'RACK 3 • ALWAYS-ON, Q-SYS &amp; CC'}</span>
            <span class="text-[#94a3b8] shrink-0">${isR2 ? 'R2' : 'R3'}</span>
          </div>
          <div class="w-[48px] shrink-0 border-l border-[#263248] bg-[#070a10] flex items-center justify-center text-[9px] tracking-wider text-[#64748b]" title="Panduit Vertical Cable Duct">
            DUCT
          </div>
        </div>
        <div class="flex items-stretch">
          <div class="flex-1 min-w-0">
            ${rack.devices.map(dev => renderDeviceCard(rack, dev)).join('')}
          </div>
          <div id="m-panduit-duct" class="m-panduit-duct"></div>
        </div>
        <div class="px-3 py-1.5 bg-[#0f141d] border-t border-[#1e293b] text-center text-[10px] font-mono text-[#64748b]">
          ${isR2 ? 'STREAMS-RACK-02 • Power Down: Top→Bottom (PDU Last)' : 'STREAMS-RACK-03 • Keep Mimo Panels Disconnected After Test'}
        </div>
      </div>
      <svg id="mobile-cable-svg" class="absolute inset-0 w-full h-full pointer-events-none z-20" style="margin: 0; overflow: hidden;"></svg>
    </div>
  `;

  requestAnimationFrame(() => {
    drawMobileCableOverlay();
    const stageEl = document.getElementById('m-rack-wiring-stage');
    if (stageEl && typeof ResizeObserver !== 'undefined') {
      if (mobileWireResizeObserver) mobileWireResizeObserver.disconnect();
      mobileWireResizeObserver = new ResizeObserver(() => drawMobileCableOverlay());
      mobileWireResizeObserver.observe(stageEl);
    }
  });
}
