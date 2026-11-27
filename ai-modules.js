// Wild Animal Care — 5 Advanced AI & Interactive Map Modules

const AI_PRESET_CATALOG = {
  tiger: { species: 'Bengal Tiger', scientific: 'Panthera tigris tigris', emoji: '🐯', category: 'Mammals', confidence: 97.6, status: 'Endangered', injury: 'Possible left hind paw limp / wire mark', risk: 'Apex Predator — Sedation Team Recommended', zone: 'North Pine Ridge' },
  pangolin: { species: 'Indian Pangolin', scientific: 'Manis crassicaudata', emoji: '🦔', category: 'Mammals', confidence: 95.1, status: 'Endangered', injury: 'Defensive curl • Mild dehydration signs', risk: 'High Trafficking Target — Urgent Shelter Intake', zone: 'East Tea Estate Edge' },
  leopard: { species: 'Snow Leopard', scientific: 'Panthera uncia', emoji: '🐆', category: 'Mammals', confidence: 92.8, status: 'Vulnerable', injury: 'No visible trauma • Healthy gait', risk: 'High-Altitude Monitoring Only', zone: 'Highland Ridge' },
  owl: { species: 'Barn Owl', scientific: 'Tyto alba', emoji: '🦉', category: 'Birds', confidence: 96.2, status: 'Least Concern', injury: 'Asymmetric left wing droop detected', risk: 'Low Risk — Aviary Splint Check', zone: 'Greenwood Gate' },
  turtle: { species: 'Green Sea Turtle', scientific: 'Chelonia mydas', emoji: '🐢', category: 'Reptiles', confidence: 94.4, status: 'Endangered', injury: 'Monofilament entanglement near right flipper', risk: 'Marine Rescue Squad Required', zone: 'Coastal Cove' },
  elephant: { species: 'Asian Elephant', scientific: 'Elephas maximus', emoji: '🐘', category: 'Mammals', confidence: 98.3, status: 'Endangered', injury: 'Juvenile stuck in mud depression', risk: 'Herd Nearby — Heavy Extraction Rig', zone: 'Highway 14 Culvert' }
};

function renderAIAnimalIdentification() {
  const imgSrc = uiFilters.aiUploadedUrl || buildWildlifePresetSvg(uiFilters.aiPreset);
  const res = uiFilters.aiResult;

  return `
    <div class="ai-hero-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
          <span class="pill" style="background:rgba(56,189,248,0.22);color:#7dd3fc">AI VISION ENGINE v4.2</span>
          <span class="mono small" style="color:#a7f3d0">SPECIES + TRAUMA + IUCN CLASSIFIER</span>
        </div>
        <h2>AI Animal Identification</h2>
        <p>Upload a field photo or select a live camera-trap frame to identify species, conservation status, and visible injuries.</p>
      </div>
      <button class="btn btn-ai" onclick="runAISpeciesScan()">⚡ Run AI Identification</button>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>1. Field Image Input</h3><span class="small muted">${esc(uiFilters.aiUploadedName || 'Camera-Trap Preset')}</span></div>
        <div class="card-body">
          <label class="dropzone" for="aiFileInput" id="aiDropzone" style="display:block">
            <div style="font-size:26px;margin-bottom:6px">📷</div>
            <strong>Drop wildlife image here or click to upload</strong>
            <div class="small muted" style="margin-top:4px">Supports JPG, PNG, WebP — processed locally in your browser</div>
            <input type="file" id="aiFileInput" accept="image/*" class="hidden" onchange="handleAIFileUpload(event)" />
          </label>

          <div style="margin-top:14px;font-size:12px;font-weight:700;color:var(--text-secondary)">OR SELECT LIVE CAMERA-TRAP PRESET:</div>
          <div class="preset-grid">
            ${Object.entries(AI_PRESET_CATALOG).map(([k, p]) => `
              <button class="preset-btn ${!uiFilters.aiUploadedUrl && uiFilters.aiPreset === k ? 'selected' : ''}" onclick="selectAIPreset('${k}')">
                <span style="font-size:22px">${p.emoji}</span>
                <span>${p.species}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>2. Vision Analysis &amp; Detection</h3>
          ${res ? `<span class="pill pill-green">${res.confidence}% Match</span>` : '<span class="pill pill-gray">Ready</span>'}
        </div>
        <div class="card-body">
          <div class="scan-stage">
            <img src="${imgSrc}" alt="Wildlife specimen preview" />
            ${uiFilters.aiScanning ? '<div class="scan-laser"></div>' : ''}
            ${res && !uiFilters.aiScanning ? `
              <div class="scan-bbox" style="left:24%;top:16%;width:52%;height:68%">
                <div class="scan-bbox-label">${esc(res.species)} • ${res.confidence}%</div>
              </div>
            ` : ''}
          </div>

          ${res ? `
            <div style="margin-top:14px;padding:14px;border-radius:12px;background:var(--bg-surface-2);border:1px solid var(--border);display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <div>
                  <strong style="font-size:16px">${esc(res.emoji)} ${esc(res.species)}</strong>
                  <div class="mono small muted">${esc(res.scientific)}</div>
                </div>
                <span class="pill ${statusPillClass(res.status === 'Endangered' ? 'Critical' : 'Healthy')}">${esc(res.status)}</span>
              </div>
              <div class="small"><strong>Injury / Posture Scan:</strong> ${esc(res.injury)}</div>
              <div class="small"><strong>AI Operational Guidance:</strong> ${esc(res.risk)}</div>
              <div class="toolbar-group" style="margin-top:6px">
                <button class="btn btn-primary btn-sm" onclick="createAnimalFromAI()">+ Save to Animal Registry</button>
                <button class="btn btn-emergency btn-sm" onclick="createRescueFromAI()">🚑 Dispatch Rescue Request</button>
              </div>
            </div>
          ` : `
            <div class="small muted" style="margin-top:12px;text-align:center">Click <strong>Run AI Identification</strong> to run species classification and injury detection.</div>
          `}
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><h3>Recent AI Identification Log</h3></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Scan ID</th><th>Species</th><th>Confidence</th><th>IUCN Status</th><th>AI Trauma / Behavior Finding</th><th>Source</th><th>Time</th></tr></thead>
          <tbody>
            ${appState.aiIdentifications.map(i => `
              <tr>
                <td class="mono small">${esc(i.id)}</td>
                <td><strong>${esc(i.species)}</strong><div class="mono small muted">${esc(i.scientific)}</div></td>
                <td><span class="pill pill-blue">${i.confidence}%</span></td>
                <td><span class="pill ${statusPillClass(i.status === 'Endangered' ? 'Critical' : 'Recovering')}">${esc(i.status)}</span></td>
                <td class="small">${esc(i.injury)}</td>
                <td class="small">${esc(i.source)}</td>
                <td class="small muted">${esc(i.time)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderLiveRescueMap() {
  const m = uiFilters.liveMap;
  const activeEmergencies = appState.emergencyReports.filter(e => e.status !== 'Resolved');
  const activeRescues = appState.rescueRequests.filter(r => !['Closed'].includes(r.status));
  const activeHunting = appState.huntingReports.filter(h => h.status !== 'Cleared');

  const selected = m.selectedPin;

  return `
    <div class="section-banner">
      <div><h2>Live Rescue Map</h2><p>Real-time telemetry of rescue teams, active SOS beacons, wildlife rescues, and poaching sensors.</p></div>
      <div class="toolbar-group">
        <button class="btn btn-outline btn-sm" onclick="toggleMapSim()">${appState.settings.liveMapSimulation ? '⏸ Pause Live Telemetry' : '▶ Resume Telemetry'}</button>
        <button class="btn btn-primary btn-sm" onclick="openRescueModal()">+ Drop Rescue Pin</button>
      </div>
    </div>

    <div class="map-shell">
      <div class="tactical-map-box">
        <div class="map-hud-top">
          <div class="map-pill-bar">
            <button class="map-toggle-chip ${m.layers.rescues ? 'active' : ''}" onclick="toggleLiveLayer('rescues')">🚑 Rescues (${activeRescues.length})</button>
            <button class="map-toggle-chip ${m.layers.teams ? 'active' : ''}" onclick="toggleLiveLayer('teams')">🚐 Teams (${appState.rescueTeams.length})</button>
            <button class="map-toggle-chip ${m.layers.emergencies ? 'active' : ''}" onclick="toggleLiveLayer('emergencies')">🚨 Emergencies (${activeEmergencies.length})</button>
            <button class="map-toggle-chip ${m.layers.hunting ? 'active' : ''}" onclick="toggleLiveLayer('hunting')">🎯 Anti-Poach (${activeHunting.length})</button>
          </div>
          <div class="map-pill-bar">
            <button class="map-toggle-chip" onclick="zoomLiveMap(0.2)">＋</button>
            <button class="map-toggle-chip" onclick="zoomLiveMap(-0.2)">－</button>
            <button class="map-toggle-chip" onclick="resetLiveMap()">Reset</button>
          </div>
        </div>

        <svg class="tactical-map-svg" viewBox="0 0 1000 560" id="liveMapSvg">
          <defs>
            <pattern id="gridPat" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(167,243,208,0.08)" stroke-width="1"/>
            </pattern>
            <radialGradient id="fireGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(239,68,68,0.55)"/><stop offset="100%" stop-color="rgba(239,68,68,0)"/>
            </radialGradient>
          </defs>
          <g transform="translate(${m.panX},${m.panY}) scale(${m.zoom})">
            <rect width="1000" height="560" fill="#0d2118"/>
            <rect width="1000" height="560" fill="url(#gridPat)"/>
            <!-- Topographical Forest & River Features -->
            <path d="M 0 360 Q 220 320 420 390 T 820 370 T 1000 320 L 1000 410 Q 810 440 430 430 T 0 400 Z" fill="rgba(14,116,144,0.38)"/>
            <path d="M 110 80 Q 280 30 470 110 T 860 95 Q 920 220 790 290 T 320 240 Z" fill="rgba(21,128,61,0.2)" stroke="rgba(74,222,128,0.2)" stroke-dasharray="6 4"/>
            <path d="M 150 260 L 310 245 L 465 265 L 740 195" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2" stroke-dasharray="5 5"/>

            <!-- Team Route Lines -->
            ${m.layers.teams ? appState.rescueTeams.filter(t => t.status === 'Deployed').map(t => `
              <line x1="${t.x}" y1="${t.y}" x2="${t.tx}" y2="${t.ty}" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6 4"/>
            `).join('') : ''}

            <!-- Emergency Beacons -->
            ${m.layers.emergencies ? activeEmergencies.map(e => `
              <g class="map-pin" onclick="selectLivePin('emergency','${esc(e.id)}')">
                <circle cx="${e.x}" cy="${e.y}" r="36" fill="url(#fireGlow)"></circle>
                <circle cx="${e.x}" cy="${e.y}" r="14" fill="#dc2626" stroke="#fff" stroke-width="2"></circle>
                <text x="${e.x}" y="${e.y + 5}" text-anchor="middle" font-size="14">🚨</text>
                <text x="${e.x}" y="${e.y + 28}" text-anchor="middle" fill="#fecaca" font-size="11" font-weight="700">${esc(e.id)}</text>
              </g>
            `).join('') : ''}

            <!-- Hunting / Poaching Reports -->
            ${m.layers.hunting ? activeHunting.map(h => `
              <g class="map-pin" onclick="selectLivePin('hunting','${esc(h.id)}')">
                <polygon points="${h.x},${h.y - 14} ${h.x + 14},${h.y + 11} ${h.x - 14},${h.y + 11}" fill="#f59e0b" stroke="#fff" stroke-width="1.5"></polygon>
                <text x="${h.x}" y="${h.y + 25}" text-anchor="middle" fill="#fde68a" font-size="10.5" font-weight="700">${esc(h.id)}</text>
              </g>
            `).join('') : ''}

            <!-- Rescue Requests -->
            ${m.layers.rescues ? activeRescues.map(r => `
              <g class="map-pin" onclick="selectLivePin('rescue','${esc(r.id)}')">
                <circle cx="${r.x}" cy="${r.y}" r="14" fill="#16a34a" stroke="#fff" stroke-width="2"></circle>
                <text x="${r.x}" y="${r.y + 5}" text-anchor="middle" font-size="14">${esc(r.emoji)}</text>
                <text x="${r.x}" y="${r.y + 27}" text-anchor="middle" fill="#bbf7d0" font-size="10.5" font-weight="700">${esc(r.species)}</text>
              </g>
            `).join('') : ''}

            <!-- Live Rescue Teams -->
            ${m.layers.teams ? appState.rescueTeams.map(t => `
              <g class="map-pin" onclick="selectLivePin('team','${esc(t.id)}')">
                <rect x="${t.x - 14}" y="${t.y - 14}" width="28" height="28" rx="8" fill="#0284c7" stroke="#fff" stroke-width="2"></rect>
                <text x="${t.x}" y="${t.y + 5}" text-anchor="middle" font-size="14">🚐</text>
                <text x="${t.x}" y="${t.y - 19}" text-anchor="middle" fill="#bae6fd" font-size="10.5" font-weight="700">${esc(t.name)}</text>
              </g>
            `).join('') : ''}
          </g>
        </svg>

        <div class="map-legend">
          <span class="legend-item"><span class="legend-dot" style="background:#16a34a"></span>Rescue Case</span>
          <span class="legend-item"><span class="legend-dot" style="background:#0284c7"></span>Live Rescue Team</span>
          <span class="legend-item"><span class="legend-dot" style="background:#dc2626"></span>Emergency SOS</span>
          <span class="legend-item"><span class="legend-dot" style="background:#f59e0b"></span>Poaching Alert</span>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Telemetry Inspector</h3><span class="pill pill-blue">GPS Sync</span></div>
        <div class="card-body">
          ${renderSelectedLivePin(selected)}
        </div>
      </div>
    </div>
  `;
}

function renderSelectedLivePin(sel) {
  if (!sel) {
    return `
      <div style="display:flex;flex-direction:column;gap:12px">
        <p class="small muted">Click any unit, rescue request, emergency beacon, or poaching sensor on the map to inspect live coordinates and dispatch actions.</p>
        <div style="font-size:12px;font-weight:700">Active Deployed Units</div>
        ${appState.rescueTeams.map(t => `
          <div style="padding:10px;border:1px solid var(--border);border-radius:10px;cursor:pointer;background:var(--bg-surface-2)" onclick="selectLivePin('team','${esc(t.id)}')">
            <div style="display:flex;justify-content:space-between"><strong>🚐 ${esc(t.name)}</strong><span class="pill ${statusPillClass(t.status)}">${esc(t.status)}</span></div>
            <div class="small muted">Lead: ${esc(t.lead)} • ETA: ${esc(t.eta)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }
  if (sel.kind === 'team') {
    const t = appState.rescueTeams.find(x => x.id === sel.id);
    if (!t) return '<p class="muted">Unit not found.</p>';
    return `
      <div style="display:flex;flex-direction:column;gap:10px">
        <span class="mono small muted">${esc(t.id)}</span>
        <h3>🚐 ${esc(t.name)}</h3>
        <span class="pill ${statusPillClass(t.status)}" style="width:fit-content">${esc(t.status)}</span>
        <div class="small"><strong>Lead:</strong> ${esc(t.lead)} (${t.members} rangers)</div>
        <div class="small"><strong>Vehicle:</strong> ${esc(t.vehicle)}</div>
        <div class="small mono"><strong>Grid Pos:</strong> (${Math.round(t.x)}, ${Math.round(t.y)})</div>
        <div class="small"><strong>ETA:</strong> ${esc(t.eta)}</div>
        <div class="toolbar-group" style="margin-top:8px">
          <button class="btn btn-primary btn-xs" onclick="cycleTeamStatus('${esc(t.id)}')">Cycle Status</button>
          <button class="btn btn-outline btn-xs" onclick="selectLivePin(null,null)">Back to List</button>
        </div>
      </div>
    `;
  }
  if (sel.kind === 'rescue') {
    const r = appState.rescueRequests.find(x => x.id === sel.id);
    if (!r) return '<p class="muted">Case not found.</p>';
    return `
      <div style="display:flex;flex-direction:column;gap:10px">
        <span class="mono small muted">${esc(r.id)} • ${esc(r.coords)}</span>
        <h3>${esc(r.emoji)} ${esc(r.species)}</h3>
        <span class="pill ${statusPillClass(r.urgency)}" style="width:fit-content">${esc(r.urgency)} Urgency</span>
        <div class="small"><strong>Location:</strong> ${esc(r.locationName)}</div>
        <div class="small"><strong>Notes:</strong> ${esc(r.notes)}</div>
        <div class="small"><strong>Status:</strong> ${esc(r.status)}</div>
        <div class="toolbar-group" style="margin-top:8px">
          <button class="btn btn-primary btn-xs" onclick="advanceRescueStatus('${esc(r.id)}')">Advance Status</button>
          <button class="btn btn-outline btn-xs" onclick="selectLivePin(null,null)">Back</button>
        </div>
      </div>
    `;
  }
  if (sel.kind === 'emergency') {
    const e = appState.emergencyReports.find(x => x.id === sel.id);
    if (!e) return '<p class="muted">Emergency not found.</p>';
    return `
      <div style="display:flex;flex-direction:column;gap:10px">
        <span class="mono small muted">${esc(e.id)} • ${esc(e.coords)}</span>
        <h3>🚨 ${esc(e.title)}</h3>
        <span class="pill pill-red" style="width:fit-content">${esc(e.severity)}</span>
        <div class="small"><strong>Zone:</strong> ${esc(e.zone)}</div>
        <div class="small"><strong>Affected:</strong> ${esc(e.affectedSpecies)}</div>
        <div class="toolbar-group" style="margin-top:8px">
          <button class="btn btn-emergency btn-xs" onclick="updateEmergencyStatus('${esc(e.id)}','Resolved')">Resolve Incident</button>
          <button class="btn btn-outline btn-xs" onclick="selectLivePin(null,null)">Back</button>
        </div>
      </div>
    `;
  }
  const h = appState.huntingReports.find(x => x.id === sel.id);
  if (!h) return '<p class="muted">Report not found.</p>';
  return `
    <div style="display:flex;flex-direction:column;gap:10px">
      <span class="mono small muted">${esc(h.id)} • ${esc(h.coords)}</span>
      <h3>🎯 ${esc(h.type)}</h3>
      <span class="pill ${statusPillClass(h.threat)}" style="width:fit-content">${esc(h.threat)} Threat</span>
      <div class="small"><strong>Evidence:</strong> ${esc(h.evidence)}</div>
      <div class="small"><strong>Patrol:</strong> ${esc(h.patrol)}</div>
      <div class="toolbar-group" style="margin-top:8px">
        <button class="btn btn-primary btn-xs" onclick="cycleHuntingStatus('${esc(h.id)}')">Update Status</button>
        <button class="btn btn-outline btn-xs" onclick="selectLivePin(null,null)">Back</button>
      </div>
    </div>
  `;
}

function renderRescueLocationsMap() {
  const lm = uiFilters.locMap;
  const visibleLocs = appState.locations.filter(l => lm.filterType === 'All' || l.type === lm.filterType);
  const selected = appState.locations.find(l => l.id === lm.selectedLocId) || visibleLocs[0];

  const colorForType = (t) => {
    if (t === 'Vet Hospital') return '#38bdf8';
    if (t === 'Rescue Shelter') return '#22c55e';
    if (t === 'Release Zone') return '#a78bfa';
    if (t === 'Poaching Hotspot') return '#ef4444';
    return '#f59e0b';
  };

  return `
    <div class="section-banner">
      <div><h2>Rescue Locations Map</h2><p>Strategic sanctuary zones, veterinary hubs, safe release corridors, and AI risk heat zones.</p></div>
      <div class="toolbar-group">
        <button class="btn ${lm.addingPinMode ? 'btn-emergency' : 'btn-outline'} btn-sm" onclick="toggleAddLocationPinMode()">
          ${lm.addingPinMode ? 'Click Map to Place Pin (Cancel)' : '📍 Click Map to Add Zone'}
        </button>
        <button class="btn btn-primary btn-sm" onclick="openLocationModal()">+ Form Entry</button>
      </div>
    </div>

    <div class="toolbar">
      <div class="tab-pills">
        ${['All', 'Vet Hospital', 'Rescue Shelter', 'Release Zone', 'Poaching Hotspot', 'Waterhole & Sensor'].map(t => `
          <button class="tab-pill ${lm.filterType === t ? 'active' : ''}" onclick="setLocMapFilter('${t}')">${t}</button>
        `).join('')}
      </div>
    </div>

    <div class="map-shell">
      <div class="tactical-map-box">
        <svg class="tactical-map-svg" viewBox="0 0 1000 560" onclick="handleLocMapClick(event)" style="cursor:${lm.addingPinMode ? 'crosshair' : 'default'}">
          <rect width="1000" height="560" fill="#0f251b"/>
          <path d="M 80 120 Q 300 60 560 130 T 910 210 Q 860 440 500 470 T 120 340 Z" fill="rgba(34,197,94,0.12)" stroke="rgba(134,239,172,0.28)" stroke-width="2"/>
          <path d="M 0 380 Q 320 330 620 400 T 1000 350" fill="none" stroke="rgba(56,189,248,0.45)" stroke-width="14" stroke-linecap="round"/>

          ${visibleLocs.map(l => {
            const c = colorForType(l.type);
            const isSel = selected && selected.id === l.id;
            return `
              <g class="map-pin" onclick="event.stopPropagation(); selectLocationOnMap('${esc(l.id)}')">
                ${l.risk === 'High' ? `<circle cx="${l.x}" cy="${l.y}" r="48" fill="rgba(239,68,68,0.2)" stroke="rgba(239,68,68,0.5)" stroke-dasharray="4 4"></circle>` : ''}
                <circle cx="${l.x}" cy="${l.y}" r="${isSel ? 19 : 14}" fill="${c}" stroke="#fff" stroke-width="${isSel ? 3 : 2}"></circle>
                <text x="${l.x}" y="${l.y + 30}" text-anchor="middle" fill="#ecfdf5" font-size="11.5" font-weight="700">${esc(l.name)}</text>
              </g>
            `;
          }).join('')}
        </svg>
        <div class="map-legend">
          <span class="legend-item"><span class="legend-dot" style="background:#38bdf8"></span>Vet Hospital</span>
          <span class="legend-item"><span class="legend-dot" style="background:#22c55e"></span>Rescue Shelter</span>
          <span class="legend-item"><span class="legend-dot" style="background:#a78bfa"></span>Release Zone</span>
          <span class="legend-item"><span class="legend-dot" style="background:#ef4444"></span>Poaching Hotspot</span>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Zone Details</h3></div>
        <div class="card-body">
          ${selected ? `
            <div style="display:flex;flex-direction:column;gap:10px">
              <span class="mono small muted">${esc(selected.id)} • ${esc(selected.type)}</span>
              <h3>${esc(selected.name)}</h3>
              <span class="pill ${statusPillClass(selected.risk)}" style="width:fit-content">${esc(selected.risk)} Risk</span>
              <div class="small"><strong>Biome:</strong> ${esc(selected.biome)}</div>
              <div class="small mono"><strong>Coordinates:</strong> ${esc(selected.coords)}</div>
              <div class="small"><strong>Lead Ranger:</strong> ${esc(selected.ranger)}</div>
              <div class="small"><strong>Shelter Capacity:</strong> ${selected.capacity > 0 ? `${selected.occupied} / ${selected.capacity} animals` : 'Open Wildlife Sector'}</div>
              ${selected.capacity > 0 ? `<div class="progress-track"><div class="progress-fill" style="width:${Math.round((selected.occupied/selected.capacity)*100)}%"></div></div>` : ''}
            </div>
          ` : '<p class="muted">Select a location pin on the map.</p>'}
        </div>
      </div>
    </div>
  `;
}

function renderEmergencyNotification() {
  const active = appState.emergencyReports.filter(e => e.status !== 'Resolved');
  return `
    <div class="ai-hero-card" style="background:linear-gradient(135deg,#450a0a 0%,#991b1b 100%)">
      <div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
          <span class="pulse-dot white"></span>
          <span class="mono small" style="color:#fecaca">MULTI-CHANNEL SOS DISPATCH SYSTEM</span>
        </div>
        <h2>Emergency Notification Command</h2>
        <p>Broadcast instant geo-fenced alerts to ranger radios, SMS, mobile app responders, and nearby volunteers.</p>
      </div>
      <span class="pill" style="background:rgba(255,255,255,0.18);color:#fff">${active.length} Active SOS Broadcasts</span>
    </div>

    <div class="grid-asym">
      <div class="card">
        <div class="card-header"><h3>Active SOS Queue &amp; SLA Timers</h3></div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:12px">
          ${active.map(e => `
            <div style="padding:14px;border-radius:12px;border:1px solid var(--danger-soft);background:var(--bg-surface-2);display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
                <strong>🚨 ${esc(e.title)}</strong>
                <span class="pill pill-red">SLA ${e.slaMins}m</span>
              </div>
              <div class="small muted">${esc(e.zone)} (${esc(e.coords)}) • Affected: ${esc(e.affectedSpecies)}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
                <div>${e.channels.map(c => `<span class="pill pill-blue" style="margin-right:4px">${esc(c)}</span>`).join('')}</div>
                <div class="toolbar-group">
                  <button class="btn btn-emergency btn-xs" onclick="rebroadcastSOS('${esc(e.id)}')">Re-Broadcast</button>
                  <button class="btn btn-primary btn-xs" onclick="updateEmergencyStatus('${esc(e.id)}','Resolved')">Resolve</button>
                </div>
              </div>
            </div>
          `).join('') || '<div class="muted" style="padding:20px;text-align:center">All critical SOS alerts are currently resolved.</div>'}
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Send Emergency Broadcast</h3></div>
        <div class="card-body">
          <form onsubmit="sendEmergencyBroadcast(event)" class="form-grid">
            <div class="form-field full"><label>Alert Headline</label><input class="input" name="title" placeholder="e.g., Poacher Sighting near River Gate" required /></div>
            <div class="form-field"><label>Severity</label>
              <select name="severity"><option>CRITICAL</option><option>HIGH</option><option>MODERATE</option></select>
            </div>
            <div class="form-field"><label>Target Zone</label><input class="input" name="zone" value="North Pine Ridge" required /></div>
            <div class="form-field full"><label>Affected Wildlife / Risk</label><input class="input" name="affectedSpecies" placeholder="Bengal Tiger, Elephant Herd..." required /></div>
            <div class="form-field full">
              <label>Dispatch Channels</label>
              <div style="display:flex;flex-wrap:wrap;gap:10px;font-size:12.5px">
                <label><input type="checkbox" name="ch" value="SMS Rangers" checked /> SMS Rangers</label>
                <label><input type="checkbox" name="ch" value="Siren/Radio" checked /> Siren/Radio</label>
                <label><input type="checkbox" name="ch" value="Push App" checked /> Push App</label>
                <label><input type="checkbox" name="ch" value="Nearby Volunteers" /> Nearby Volunteers</label>
              </div>
            </div>
            <div class="form-actions full">
              <button type="submit" class="btn btn-emergency">📡 Broadcast SOS Alert</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

function renderAIAnalytics() {
  const forecastZones = [
    { zone: 'West Boundary Snare Corridor', risk: 91, driver: 'Full-moon visibility + dry trail access', action: 'Deploy Night K9 + Thermal Drone' },
    { zone: 'Highway 14 Culvert Crossing', risk: 78, driver: 'Elephant calf migration + heavy truck traffic', action: 'Activate highway warning beacons' },
    { zone: 'Brahma River Basin', risk: 69, driver: 'Rising upstream floodwaters', action: 'Stage Aqua River Squad boat' },
    { zone: 'Deep Canopy Sector 9', risk: 64, driver: 'Recent acoustic gunshot match', action: 'Maintain Alpha Canopy sweep' }
  ];

  return `
    <div class="ai-hero-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
          <span class="pill" style="background:rgba(56,189,248,0.22);color:#7dd3fc">WILDLIFE PREDICTIVE AI</span>
          <span class="mono small" style="color:#a7f3d0">7-DAY RISK &amp; DEMAND MODEL</span>
        </div>
        <h2>AI Analytics &amp; Forecasting</h2>
        <p>Machine-learning predictions for poaching risk, rescue demand surges, habitat anomalies, and operational Q&amp;A.</p>
      </div>
      <button class="btn btn-ai btn-sm" onclick="askQuickAI('Give me today’s priority dispatch plan')">✨ Generate Daily AI Brief</button>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>7-Day Rescue Demand Forecast (Actual vs AI Predicted)</h3></div>
        <div class="card-body">
          <svg viewBox="0 0 500 190" style="width:100%;height:190px">
            <polyline fill="none" stroke="var(--brand)" stroke-width="3" points="35,130 105,115 175,122 245,95 315,82"></polyline>
            <polyline fill="none" stroke="var(--accent-ai)" stroke-width="3" stroke-dasharray="6 5" points="315,82 385,64 455,48"></polyline>
            ${[
              { x: 35, y: 130, l: 'D-4', c: 'var(--brand)' },
              { x: 105, y: 115, l: 'D-3', c: 'var(--brand)' },
              { x: 175, y: 122, l: 'D-2', c: 'var(--brand)' },
              { x: 245, y: 95, l: 'D-1', c: 'var(--brand)' },
              { x: 315, y: 82, l: 'Today', c: 'var(--brand)' },
              { x: 385, y: 64, l: '+2d AI', c: 'var(--accent-ai)' },
              { x: 455, y: 48, l: '+5d AI', c: 'var(--accent-ai)' }
            ].map(p => `
              <circle cx="${p.x}" cy="${p.y}" r="5" fill="${p.c}"></circle>
              <text x="${p.x}" y="172" text-anchor="middle" font-size="11" fill="var(--text-muted)">${p.l}</text>
            `).join('')}
          </svg>
          <div class="small muted">AI forecasts a <strong>+24% rescue surge</strong> over the next 5 days due to river flooding and nocturnal corridor crossings.</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Poaching Risk Forecast by Sector</h3></div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:12px">
          ${forecastZones.map(z => `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px">
                <strong>${esc(z.zone)}</strong>
                <span class="pill ${z.risk > 80 ? 'pill-red' : 'pill-amber'}">${z.risk}% Risk</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${z.risk}%;background:${z.risk > 80 ? 'var(--danger)' : 'var(--warning)'}"></div></div>
              <div class="small muted" style="margin-top:3px">${esc(z.driver)} • <strong>Rec:</strong> ${esc(z.action)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3>Ask Wildlife AI Operations Assistant</h3>
        <div class="toolbar-group">
          <button class="btn btn-outline btn-xs" onclick="askQuickAI('Which animals are in critical health?')">Critical Animals</button>
          <button class="btn btn-outline btn-xs" onclick="askQuickAI('Which rescue teams are available?')">Team Readiness</button>
          <button class="btn btn-outline btn-xs" onclick="askQuickAI('Summarize poaching threats')">Poaching Threats</button>
        </div>
      </div>
      <div class="card-body">
        <div class="ai-chat-box" id="aiChatBox">
          ${uiFilters.aiChatHistory.map(m => `<div class="ai-msg ${m.role}">${esc(m.text)}</div>`).join('')}
        </div>
        <form onsubmit="submitAIChat(event)" style="display:flex;gap:8px;margin-top:10px">
          <input class="input" id="aiChatInput" style="flex:1" placeholder="Ask about active rescues, critical ICU cases, poaching hotspots, or funding..." required />
          <button type="submit" class="btn btn-ai">Ask AI</button>
        </form>
      </div>
    </div>
  `;
}
