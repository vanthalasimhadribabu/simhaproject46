// Wild Animal Care — 15 Core Dashboard Modules

function getRescueAnimalPhoto(r) {
  if (r && r.photo) return r.photo;
  const sp = String((r && r.species) || '').toLowerCase();
  if (sp.includes('elephant')) return 'rescue-animals/elephant.jpg';
  if (sp.includes('pangolin')) return 'rescue-animals/pangolin.jpg';
  if (sp.includes('deer')) return 'rescue-animals/deer.jpg';
  if (sp.includes('owl')) return 'rescue-animals/owl.jpg';
  if (sp.includes('cobra') || sp.includes('snake')) return 'rescue-animals/cobra.jpg';
  return '';
}

function renderDashboardOverview() {
  const openRescues = appState.rescueRequests.filter(r => !['Rescued', 'Closed'].includes(r.status)).length;
  const activeEmergencies = appState.emergencyReports.filter(e => e.status !== 'Resolved').length;
  const criticalAnimals = appState.animals.filter(a => a.health === 'Critical').length;
  const availableTeams = appState.rescueTeams.filter(t => t.status === 'Available').length;
  const totalDonations = appState.donations.reduce((sum, d) => sum + Number(d.amount || 0), 0);

  const trend7 = [12, 16, 14, 21, 18, 25, 22];
  const trend30 = [48, 55, 51, 63, 72, 68, 79];
  const series = uiFilters.reportRange === '7d' ? trend7 : trend30;
  const maxVal = Math.max(...series, 1);

  const catCounts = ['Mammals', 'Birds', 'Reptiles'].map(c => ({
    name: c,
    count: appState.animals.filter(a => a.category === c).length
  }));
  const totalAnimals = Math.max(appState.animals.length, 1);

  return `
    <div class="hero-wildlife-banner">
      <div class="hero-bg-slider" aria-hidden="true">
        <div class="hero-bg-slide" style="background-image:url('dashboard-bg.jpg');animation-delay:-1s;"></div>
        <div class="hero-bg-slide" style="background-image:url('rescue-animals/elephant.jpg');animation-delay:-21s;"></div>
        <div class="hero-bg-slide" style="background-image:url('rescue-animals/deer.jpg');animation-delay:-16s;"></div>
        <div class="hero-bg-slide" style="background-image:url('rescue-animals/owl.jpg');animation-delay:-11s;"></div>
        <div class="hero-bg-slide" style="background-image:url('rescue-animals/pangolin.jpg');animation-delay:-6s;"></div>
      </div>
      <div class="hero-bg-overlay" aria-hidden="true"></div>
      <div class="title-board-main">
        <div class="title-board-brand">
          <img src="logo-emblem.jpg" alt="Wild Animal Care Emblem" class="title-board-logo" />
          <div>
            <div class="title-board-kicker">
              <span class="pulse-dot green"></span>
              <span>Wildlife Rescue • Sanctuary • AI Command Center</span>
            </div>
            <h2 class="title-board-heading">WILD ANIMAL CARE</h2>
            <div class="title-board-accent"></div>
            <p>${esc(appState.settings.orgName)} — Protecting endangered wildlife with rapid rescue dispatch, veterinary ICU care, anti-poaching patrols, and predictive AI intelligence.</p>
          </div>
        </div>
        <div class="toolbar-group">
          <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.3)" onclick="navigateTo('live-rescue-map')">🗺️ Live Rescue Map</button>
          <button class="btn btn-ai btn-sm" onclick="navigateTo('ai-animal-id')">🤖 AI Animal Scan</button>
        </div>
      </div>

      <div class="title-board-footer">
        <div class="title-board-chips">
          <span class="board-chip">📞 24/7 Hotline: <strong class="mono">${esc(appState.settings.hotline)}</strong></span>
          <span class="board-chip">📍 HQ: <strong class="mono">${esc(appState.settings.hqCoords)}</strong></span>
          <span class="board-chip">🚐 Units Ready: <strong>${availableTeams} / ${appState.rescueTeams.length}</strong></span>
        </div>
        <span class="mono small" style="color:#fde68a">ELEPHANT &amp; TIGER RESERVE SECTOR • LIVE TELEMETRY</span>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card kpi-rescue">
        <div class="kpi-top"><span>Active Rescue Requests</span><div class="kpi-icon" style="background:var(--info-soft)">🚑</div></div>
        <div class="kpi-val" style="color:var(--info)">${openRescues}</div>
        <div class="kpi-sub">${appState.rescueRequests.length} total logged • ${availableTeams} teams ready</div>
      </div>
      <div class="kpi-card kpi-animals">
        <div class="kpi-top"><span>Animals Under Care</span><div class="kpi-icon" style="background:var(--brand-soft)">🐾</div></div>
        <div class="kpi-val" style="color:var(--brand)">${appState.animals.length}</div>
        <div class="kpi-sub">${criticalAnimals} critical ICU • ${appState.animals.filter(a => a.health === 'Released').length} released</div>
      </div>
      <div class="kpi-card kpi-emergency">
        <div class="kpi-top"><span>Active Emergencies</span><div class="kpi-icon" style="background:var(--danger-soft)">🚨</div></div>
        <div class="kpi-val" style="color:var(--danger)">${activeEmergencies}</div>
        <div class="kpi-sub">${appState.huntingReports.filter(h => h.status !== 'Cleared').length} active poaching alerts</div>
      </div>
      <div class="kpi-card kpi-funding">
        <div class="kpi-top"><span>Conservation Funding</span><div class="kpi-icon" style="background:var(--gold-soft)">💚</div></div>
        <div class="kpi-val" style="color:var(--gold)">$${totalDonations.toLocaleString()}</div>
        <div class="kpi-sub">${appState.volunteers.filter(v => v.status === 'Approved').length} active volunteers</div>
      </div>
    </div>

    <div class="ai-hero-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
          <span class="pill" style="background:rgba(56,189,248,0.22);color:#7dd3fc">AI COMMAND BRIEF</span>
          <span class="mono small" style="color:#a7f3d0">CONFIDENCE ≥ ${appState.settings.aiConfidenceThreshold}%</span>
        </div>
        <h3>Predictive Alert: Elevated Nocturnal Snare Risk in West Boundary Corridor</h3>
        <p>AI Analytics forecasts a 34% rise in wildlife movement near waterholes tonight. Recommend keeping Delta Anti-Poach Unit on high alert.</p>
      </div>
      <div class="toolbar-group">
        <button class="btn btn-ai btn-sm" onclick="navigateTo('ai-analytics')">Open AI Analytics</button>
        <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.25)" onclick="navigateTo('emergency-notification')">SOS Broadcast</button>
      </div>
    </div>

    <div class="grid-asym">
      <div class="card">
        <div class="card-header">
          <h3>📊 Rescue &amp; Rehabilitation Volume</h3>
          <div class="tab-pills">
            <button class="tab-pill ${uiFilters.reportRange === '7d' ? 'active' : ''}" onclick="setFilter('reportRange','7d')">7 Days</button>
            <button class="tab-pill ${uiFilters.reportRange === '30d' ? 'active' : ''}" onclick="setFilter('reportRange','30d')">30 Days</button>
          </div>
        </div>
        <div class="card-body">
          <svg viewBox="0 0 560 196" style="width:100%;height:196px;display:block">
            <defs>
              <linearGradient id="barEmerald" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#10b981"/>
                <stop offset="100%" stop-color="#047857"/>
              </linearGradient>
              <linearGradient id="barTeal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#0284c7"/>
              </linearGradient>
              <linearGradient id="barGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fbbf24"/>
                <stop offset="100%" stop-color="#d97706"/>
              </linearGradient>
            </defs>
            ${[35, 72, 110, 150].map(gy => `<line x1="20" y1="${gy}" x2="540" y2="${gy}" stroke="var(--border)" stroke-dasharray="4 4" />`).join('')}
            ${series.map((v, i) => {
              const barH = Math.round((v / maxVal) * 124);
              const x = 32 + i * 74;
              const y = 150 - barH;
              const labels = uiFilters.reportRange === '7d'
                ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
                : ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'Now'];
              const fillUrl = i === series.length - 1 ? 'url(#barGold)' : (i % 2 === 0 ? 'url(#barEmerald)' : 'url(#barTeal)');
              return `
                <rect x="${x}" y="${y}" width="38" height="${barH}" rx="8" fill="${fillUrl}"></rect>
                <text x="${x + 19}" y="${y - 7}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">${v}</text>
                <text x="${x + 19}" y="174" text-anchor="middle" font-size="11.5" font-weight="${i === series.length - 1 ? '700' : '500'}" fill="${i === series.length - 1 ? 'var(--gold)' : 'var(--text-muted)'}">${labels[i]}</text>
              `;
            }).join('')}
          </svg>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>🦁 Species Under Care</h3>
          <button class="btn btn-ghost btn-xs" onclick="navigateTo('animal-management')">View All →</button>
        </div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:15px">
          ${catCounts.map(c => {
            const pct = Math.round((c.count / totalAnimals) * 100);
            const meta = c.name === 'Mammals'
              ? { icon: '🐘', grad: 'linear-gradient(90deg, #059669, #34d399)', color: '#059669' }
              : c.name === 'Birds'
              ? { icon: '🦉', grad: 'linear-gradient(90deg, #0284c7, #38bdf8)', color: '#0284c7' }
              : { icon: '🐢', grad: 'linear-gradient(90deg, #d97706, #fbbf24)', color: '#d97706' };
            return `
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;margin-bottom:6px">
                  <strong style="display:flex;align-items:center;gap:6px"><span>${meta.icon}</span>${c.name}</strong>
                  <span class="small" style="font-weight:600;color:${meta.color}">${c.count} ${c.count === 1 ? 'animal' : 'animals'} (${pct}%)</span>
                </div>
                <div class="progress-track" style="height:10px"><div class="progress-fill" style="width:${pct}%;background:${meta.grad}"></div></div>
              </div>
            `;
          }).join('')}
          <div style="margin-top:4px;padding:10px 12px;border-radius:10px;background:linear-gradient(90deg, rgba(245,158,11,0.14), rgba(220,38,38,0.09));border:1px solid rgba(217,119,6,0.28);display:flex;justify-content:space-between;align-items:center;font-size:12.5px">
            <span style="font-weight:600;color:var(--text-secondary)">⚠️ Endangered / Vulnerable</span>
            <strong style="color:var(--danger);font-size:14px">${appState.animals.filter(a => a.conservation !== 'Least Concern').length} / ${appState.animals.length}</strong>
          </div>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <h3>Live Rescue Queue</h3>
          <button class="btn btn-ghost btn-xs" onclick="navigateTo('rescue-requests')">Manage All →</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Case</th><th>Species &amp; Location</th><th>Urgency</th><th>Status</th></tr></thead>
            <tbody>
              ${appState.rescueRequests.slice(0, 4).map(r => {
                const photo = getRescueAnimalPhoto(r);
                return `
                <tr>
                  <td class="mono small">${esc(r.id)}</td>
                  <td>
                    <div class="rescue-animal-cell">
                      ${photo ? `<img src="${esc(photo)}" alt="${esc(r.species)}" class="rescue-animal-thumb" />` : ''}
                      <div>
                        <strong>${esc(r.emoji)} ${esc(r.species)}</strong>
                        <div class="small muted">${esc(r.locationName)}</div>
                      </div>
                    </div>
                  </td>
                  <td><span class="pill ${statusPillClass(r.urgency)}">${esc(r.urgency)}</span></td>
                  <td><span class="pill ${statusPillClass(r.status)}">${esc(r.status)}</span></td>
                </tr>
              `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>Recent AI &amp; Field Alerts</h3>
          <button class="btn btn-ghost btn-xs" onclick="navigateTo('notification')">Inbox →</button>
        </div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:10px">
          ${appState.notifications.slice(0, 4).map(n => {
            const strip = n.category === 'Emergency' ? '#dc2626' : n.category === 'Rescue' ? '#0284c7' : n.category === 'Anti-Poaching' ? '#d97706' : '#15803d';
            return `
            <div style="display:flex;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-surface-2);border:1px solid var(--border);border-left:4px solid ${strip};cursor:pointer" onclick="navigateTo('${esc(n.route)}')">
              <div>
                <div style="font-size:13px;font-weight:600">${!n.read ? '🔵 ' : ''}${esc(n.title)}</div>
                <div class="small muted">${esc(n.message)}</div>
              </div>
              <span class="small muted" style="white-space:nowrap">${esc(n.time)}</span>
            </div>
          `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function roleStyleMeta(role) {
  const r = String(role || '').toLowerCase();
  if (r.includes('admin')) return { pill: 'pill-purple', avatarBg: 'linear-gradient(135deg,#7c3aed,#5b21b6)' };
  if (r.includes('vet')) return { pill: 'pill-blue', avatarBg: 'linear-gradient(135deg,#0284c7,#0369a1)' };
  if (r.includes('ranger')) return { pill: 'pill-green', avatarBg: 'linear-gradient(135deg,#15803d,#065f46)' };
  if (r.includes('dispatch')) return { pill: 'pill-teal', avatarBg: 'linear-gradient(135deg,#0d9488,#0f766e)' };
  if (r.includes('volunteer')) return { pill: 'pill-amber', avatarBg: 'linear-gradient(135deg,#d97706,#b45309)' };
  return { pill: 'pill-green', avatarBg: 'linear-gradient(135deg,#059669,#047857)' };
}

function getInitials(name) {
  const parts = String(name || '').replace(/Dr\.\s*/i, '').trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || 'U';
}

function renderUserManagement() {
  const list = appState.users.filter(u => {
    const matchRole = uiFilters.userRole === 'All' || u.role === uiFilters.userRole;
    const matchStatus = uiFilters.userStatus === 'All' || u.status === uiFilters.userStatus;
    const q = uiFilters.userQuery.toLowerCase();
    const matchQ = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.zone.toLowerCase().includes(q);
    return matchRole && matchStatus && matchQ;
  });

  return `
    <div class="section-banner">
      <div><h2>User Management</h2><p>Manage veterinarians, rangers, dispatchers, volunteers, and donor accounts.</p></div>
      <button class="btn btn-primary" onclick="openUserModal()">+ Add User</button>
    </div>
    <div class="card">
      <div class="card-header">
        <div class="toolbar-group">
          <input class="input" placeholder="Search name, email, zone..." value="${esc(uiFilters.userQuery)}" oninput="setFilter('userQuery', this.value)" />
          <select onchange="setFilter('userRole', this.value)">
            ${['All', 'Admin', 'Veterinarian', 'Ranger Lead', 'Ranger', 'Dispatcher', 'Volunteer', 'Donor'].map(r => `<option ${uiFilters.userRole === r ? 'selected' : ''}>${r}</option>`).join('')}
          </select>
          <select onchange="setFilter('userStatus', this.value)">
            ${['All', 'Active', 'Pending', 'Suspended'].map(s => `<option ${uiFilters.userStatus === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <span class="pill pill-green">${list.length} users shown</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>User</th><th>Role</th><th>Assigned Zone</th><th>Status</th><th>Last Active</th><th>Actions</th></tr></thead>
          <tbody>
            ${list.map(u => {
              const rm = roleStyleMeta(u.role);
              return `
              <tr>
                <td class="mono small" style="font-weight:600;color:var(--brand)">${esc(u.id)}</td>
                <td>
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="user-row-avatar" style="background:${rm.avatarBg}">${esc(getInitials(u.name))}</span>
                    <div><strong>${esc(u.name)}</strong><div class="small muted">${esc(u.email)}</div></div>
                  </div>
                </td>
                <td><span class="pill ${rm.pill}">${esc(u.role)}</span></td>
                <td>${esc(u.zone)}</td>
                <td><span class="pill ${statusPillClass(u.status)}">${esc(u.status)}</span></td>
                <td class="small muted">${esc(u.lastActive)}</td>
                <td>
                  <div class="toolbar-group">
                    <button class="btn btn-info-soft btn-xs" onclick="openUserModal('${esc(u.id)}')">Edit</button>
                    <button class="btn ${u.status === 'Active' ? 'btn-warning-soft' : 'btn-success-soft'} btn-xs" onclick="toggleUserStatus('${esc(u.id)}')">${u.status === 'Active' ? 'Suspend' : 'Activate'}</button>
                    <button class="btn btn-danger-soft btn-xs" onclick="deleteItem('users','${esc(u.id)}','User')">Delete</button>
                  </div>
                </td>
              </tr>
            `;
            }).join('') || `<tr><td colspan="7" class="muted" style="text-align:center;padding:24px">No users match your filters.</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function getAnimalThemeClass(a) {
  const s = `${a.species} ${a.emoji}`.toLowerCase();
  if (s.includes('tiger') || a.emoji === '🐯') return 'animal-theme-tiger';
  if (s.includes('pangolin') || a.emoji === '🦔') return 'animal-theme-rose';
  if (s.includes('leopard') || a.emoji === '🐆') return 'animal-theme-indigo';
  if (s.includes('elephant') || a.emoji === '🐘') return 'animal-theme-emerald';
  if (a.category === 'Birds' || a.emoji === '🦉') return 'animal-theme-sky';
  if (a.category === 'Reptiles' || a.emoji === '🐢' || a.emoji === '🐍') return 'animal-theme-teal';
  return 'animal-theme-gold';
}

function renderAnimalManagement() {
  const list = appState.animals.filter(a => {
    const matchCat = uiFilters.animalCat === 'All' || a.category === uiFilters.animalCat;
    const matchHealth = uiFilters.animalHealth === 'All' || a.health === uiFilters.animalHealth;
    const q = uiFilters.animalQuery.toLowerCase();
    const matchQ = !q || a.name.toLowerCase().includes(q) || a.species.toLowerCase().includes(q) || a.location.toLowerCase().includes(q);
    return matchCat && matchHealth && matchQ;
  });

  return `
    <div class="section-banner">
      <div><h2>Animal Management</h2><p>Track rescued wildlife profiles, health status, enclosures, and conservation priority.</p></div>
      <div class="toolbar-group">
        <button class="btn btn-outline btn-sm" onclick="exportAnimalsCSV()">Export CSV</button>
        <button class="btn btn-primary" onclick="openAnimalModal()">+ Register Animal</button>
      </div>
    </div>

    <div class="toolbar">
      <div class="toolbar-group">
        <input class="input" placeholder="Search name, species, enclosure..." value="${esc(uiFilters.animalQuery)}" oninput="setFilter('animalQuery', this.value)" />
        <select onchange="setFilter('animalCat', this.value)">
          ${['All', 'Mammals', 'Birds', 'Reptiles', 'Amphibians'].map(c => `<option ${uiFilters.animalCat === c ? 'selected' : ''}>${c}</option>`).join('')}
        </select>
        <select onchange="setFilter('animalHealth', this.value)">
          ${['All', 'Critical', 'Recovering', 'Healthy', 'Released'].map(h => `<option ${uiFilters.animalHealth === h ? 'selected' : ''}>${h}</option>`).join('')}
        </select>
      </div>
      <div class="tab-pills">
        <button class="tab-pill ${uiFilters.animalView === 'cards' ? 'active' : ''}" onclick="setFilter('animalView','cards')">Cards</button>
        <button class="tab-pill ${uiFilters.animalView === 'table' ? 'active' : ''}" onclick="setFilter('animalView','table')">Table</button>
      </div>
    </div>

    ${uiFilters.animalView === 'cards' ? `
      <div class="entity-grid">
        ${list.map(a => `
          <div class="entity-card ${getAnimalThemeClass(a)}">
            <div class="entity-head">
              <div style="display:flex;gap:12px;align-items:center">
                <div class="species-avatar">${esc(a.emoji)}</div>
                <div>
                  <strong style="font-size:15.5px">${esc(a.name)}</strong>
                  <div class="small" style="font-weight:600;color:var(--text-secondary)">${esc(a.species)}</div>
                  <div class="mono" style="font-size:10.5px;color:var(--text-muted)">${esc(a.id)} • ${esc(a.scientific)}</div>
                </div>
              </div>
              <span class="pill ${statusPillClass(a.health)}">${esc(a.health)}</span>
            </div>
            <div class="entity-meta-list">
              <div><span>Conservation</span><strong style="color:${a.conservation === 'Endangered' ? 'var(--danger)' : a.conservation === 'Vulnerable' ? 'var(--warning)' : 'var(--success)'}">${esc(a.conservation)}</strong></div>
              <div><span>Age / Sex</span><strong>${esc(a.age)} • ${esc(a.sex)}</strong></div>
              <div><span>Weight</span><strong>${esc(a.weight)}</strong></div>
              <div><span>Location</span><strong>${esc(a.location)}</strong></div>
            </div>
            <div class="small muted">${esc(a.notes)}</div>
            <div class="entity-actions">
              <button class="btn btn-outline btn-xs" onclick="openAnimalModal('${esc(a.id)}')">Edit</button>
              <button class="btn btn-outline btn-xs" onclick="jumpToMedical('${esc(a.id)}')">Medical Log</button>
              <button class="btn btn-danger-soft btn-xs" onclick="deleteItem('animals','${esc(a.id)}','Animal')">Remove</button>
            </div>
          </div>
        `).join('')}
      </div>
    ` : `
      <div class="card"><div class="table-wrap"><table>
        <thead><tr><th>ID</th><th>Animal</th><th>Category</th><th>Conservation</th><th>Health</th><th>Enclosure</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map(a => `
            <tr>
              <td class="mono small">${esc(a.id)}</td>
              <td><strong>${esc(a.emoji)} ${esc(a.name)}</strong><div class="small muted">${esc(a.species)}</div></td>
              <td>${esc(a.category)}</td>
              <td>${esc(a.conservation)}</td>
              <td><span class="pill ${statusPillClass(a.health)}">${esc(a.health)}</span></td>
              <td>${esc(a.location)}</td>
              <td>
                <button class="btn btn-outline btn-xs" onclick="openAnimalModal('${esc(a.id)}')">Edit</button>
                <button class="btn btn-outline btn-xs" onclick="jumpToMedical('${esc(a.id)}')">Medical</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table></div></div>
    `}
  `;
}

function renderRescueRequests() {
  const statuses = ['All', 'Pending', 'Assigned', 'En Route', 'Rescued', 'Closed'];
  const list = appState.rescueRequests.filter(r => uiFilters.rescueStatus === 'All' || r.status === uiFilters.rescueStatus);

  return `
    <div class="section-banner">
      <div><h2>Rescue Requests</h2><p>Intake, prioritize, assign rescue teams, and track field rescues end-to-end.</p></div>
      <div class="toolbar-group">
        <button class="btn btn-outline btn-sm" onclick="navigateTo('live-rescue-map')">🗺️ View on Live Map</button>
        <button class="btn btn-primary" onclick="openRescueModal()">+ New Rescue Request</button>
      </div>
    </div>

    <div class="toolbar">
      <div class="tab-pills">
        ${statuses.map(s => `<button class="tab-pill ${uiFilters.rescueStatus === s ? 'active' : ''}" onclick="setFilter('rescueStatus','${s}')">${s}</button>`).join('')}
      </div>
      <span class="small muted">${list.length} requests</span>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Animal &amp; Notes</th><th>Location</th><th>Reporter</th><th>Urgency</th><th>Assigned Team</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${list.map(r => {
              const team = appState.rescueTeams.find(t => t.id === r.teamId);
              const photo = getRescueAnimalPhoto(r);
              return `
                <tr>
                  <td class="mono small">${esc(r.id)}<div class="muted">${esc(r.createdAt)}</div></td>
                  <td>
                    <div class="rescue-animal-cell">
                      ${photo ? `<img src="${esc(photo)}" alt="${esc(r.species)}" class="rescue-animal-thumb-lg" />` : ''}
                      <div>
                        <strong>${esc(r.emoji)} ${esc(r.species)} (${r.count})</strong>
                        <div class="small muted">${esc(r.notes)}</div>
                      </div>
                    </div>
                  </td>
                  <td><strong>${esc(r.locationName)}</strong><div class="mono small muted">${esc(r.coords)}</div></td>
                  <td>${esc(r.reporter)}<div class="small muted">${esc(r.phone)}</div></td>
                  <td><span class="pill ${statusPillClass(r.urgency)}">${esc(r.urgency)}</span></td>
                  <td>
                    <select class="input" style="padding:4px 8px;font-size:12px" onchange="assignTeamToRequest('${esc(r.id)}', this.value)">
                      <option value="">Unassigned</option>
                      ${appState.rescueTeams.map(t => `<option value="${esc(t.id)}" ${r.teamId === t.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}
                    </select>
                    ${team ? `<div class="small muted" style="margin-top:2px">Lead: ${esc(team.lead)}</div>` : ''}
                  </td>
                  <td><span class="pill ${statusPillClass(r.status)}">${esc(r.status)}</span></td>
                  <td>
                    <div class="toolbar-group">
                      <button class="btn btn-outline btn-xs" onclick="advanceRescueStatus('${esc(r.id)}')">Advance</button>
                      <button class="btn btn-danger-soft btn-xs" onclick="deleteItem('rescueRequests','${esc(r.id)}','Rescue Request')">Delete</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderEmergencyReport() {
  return `
    <div class="section-banner">
      <div><h2>Emergency Report</h2><p>High-severity wildlife incidents: wildfires, floods, highway collisions, and acute threats.</p></div>
      <div class="toolbar-group">
        <button class="btn btn-outline btn-sm" onclick="navigateTo('emergency-notification')">📡 SOS Broadcast Console</button>
        <button class="btn btn-emergency" onclick="openEmergencyModal()">🚨 Log Emergency Report</button>
      </div>
    </div>

    <div class="entity-grid">
      ${appState.emergencyReports.map(e => `
        <div class="entity-card" style="border-left:4px solid ${e.severity === 'CRITICAL' ? 'var(--danger)' : e.severity === 'HIGH' ? 'var(--warning)' : 'var(--info)'}">
          <div class="entity-head">
            <div>
              <span class="mono small muted">${esc(e.id)} • ${esc(e.timeAgo)}</span>
              <h3 style="font-size:15px;margin-top:3px">${esc(e.title)}</h3>
            </div>
            <span class="pill ${statusPillClass(e.severity)}">${esc(e.severity)}</span>
          </div>
          <div class="entity-meta-list">
            <div><span>Zone</span><strong>${esc(e.zone)}</strong></div>
            <div><span>Status</span><span class="pill ${statusPillClass(e.status)}">${esc(e.status)}</span></div>
            <div><span>Affected Wildlife</span><strong>${esc(e.affectedSpecies)}</strong></div>
            <div><span>Reporter</span><strong>${esc(e.reportedBy)}</strong></div>
          </div>
          <div class="small muted">Channels: ${e.channels.map(c => `<span class="pill pill-gray" style="margin-right:4px">${esc(c)}</span>`).join('')}</div>
          <div class="entity-actions">
            ${e.status !== 'Resolved' ? `<button class="btn btn-primary btn-xs" onclick="updateEmergencyStatus('${esc(e.id)}','Responding')">Dispatch Response</button>` : ''}
            ${e.status !== 'Resolved' ? `<button class="btn btn-outline btn-xs" onclick="updateEmergencyStatus('${esc(e.id)}','Resolved')">Mark Resolved</button>` : ''}
            <button class="btn btn-outline btn-xs" onclick="navigateTo('live-rescue-map')">Locate on Map</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderHuntingReports() {
  const list = appState.huntingReports.filter(h => uiFilters.huntingStatus === 'All' || h.status === uiFilters.huntingStatus);
  return `
    <div class="section-banner">
      <div><h2>Hunting &amp; Anti-Poaching Reports</h2><p>Track illegal snare traps, acoustic gunshot detections, and ranger patrol interceptions.</p></div>
      <button class="btn btn-primary" onclick="openHuntingModal()">+ Report Poaching Activity</button>
    </div>

    <div class="toolbar">
      <div class="tab-pills">
        ${['All', 'Investigating', 'Patrol Dispatched', 'Case Filed', 'Cleared'].map(s => `<button class="tab-pill ${uiFilters.huntingStatus === s ? 'active' : ''}" onclick="setFilter('huntingStatus','${s}')">${s}</button>`).join('')}
      </div>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Case ID</th><th>Incident Type</th><th>Threat</th><th>Location &amp; Coords</th><th>Evidence</th><th>Assigned Patrol</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${list.map(h => `
              <tr>
                <td class="mono small">${esc(h.id)}<div class="muted">${esc(h.reportedAt)}</div></td>
                <td><strong>${esc(h.type)}</strong></td>
                <td><span class="pill ${statusPillClass(h.threat)}">${esc(h.threat)}</span></td>
                <td>${esc(h.location)}<div class="mono small muted">${esc(h.coords)}</div></td>
                <td class="small">${esc(h.evidence)}</td>
                <td>${esc(h.patrol)}</td>
                <td><span class="pill ${statusPillClass(h.status)}">${esc(h.status)}</span></td>
                <td>
                  <div class="toolbar-group">
                    <button class="btn btn-outline btn-xs" onclick="cycleHuntingStatus('${esc(h.id)}')">Update Status</button>
                    <button class="btn btn-danger-soft btn-xs" onclick="deleteItem('huntingReports','${esc(h.id)}','Hunting Report')">Delete</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderVolunteerManagement() {
  const list = appState.volunteers.filter(v => uiFilters.volunteerStatus === 'All' || v.status === uiFilters.volunteerStatus);
  return `
    <div class="section-banner">
      <div><h2>Volunteer Management</h2><p>Coordinate certified wildlife helpers, shift availability, and field hours.</p></div>
      <button class="btn btn-primary" onclick="openVolunteerModal()">+ Add Volunteer</button>
    </div>

    <div class="toolbar">
      <div class="tab-pills">
        ${['All', 'Approved', 'Pending'].map(s => `<button class="tab-pill ${uiFilters.volunteerStatus === s ? 'active' : ''}" onclick="setFilter('volunteerStatus','${s}')">${s}</button>`).join('')}
      </div>
      <span class="small muted">Total Logged Hours: <strong>${appState.volunteers.reduce((a, b) => a + Number(b.hours || 0), 0)} hrs</strong></span>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Volunteer</th><th>Specialty</th><th>Zone</th><th>Hours</th><th>Availability</th><th>Approval</th><th>Actions</th></tr></thead>
          <tbody>
            ${list.map(v => `
              <tr>
                <td class="mono small">${esc(v.id)}</td>
                <td><strong>${esc(v.name)}</strong><div class="small muted">${esc(v.phone)}</div></td>
                <td>${esc(v.skill)}</td>
                <td>${esc(v.zone)}</td>
                <td><strong>${v.hours} hrs</strong></td>
                <td><span class="pill ${statusPillClass(v.availability)}">${esc(v.availability)}</span></td>
                <td><span class="pill ${statusPillClass(v.status)}">${esc(v.status)}</span></td>
                <td>
                  <div class="toolbar-group">
                    ${v.status === 'Pending' ? `<button class="btn btn-primary btn-xs" onclick="approveVolunteer('${esc(v.id)}')">Approve</button>` : ''}
                    <button class="btn btn-outline btn-xs" onclick="logVolunteerHours('${esc(v.id)}')">+4h Shift</button>
                    <button class="btn btn-danger-soft btn-xs" onclick="deleteItem('volunteers','${esc(v.id)}','Volunteer')">Remove</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderRescueTeamManagement() {
  return `
    <div class="section-banner">
      <div><h2>Rescue Team Management</h2><p>Monitor rapid-response units, vehicles, specializations, and live deployments.</p></div>
      <button class="btn btn-primary" onclick="openTeamModal()">+ Create Rescue Team</button>
    </div>

    <div class="entity-grid">
      ${appState.rescueTeams.map(t => `
        <div class="entity-card">
          <div class="entity-head">
            <div>
              <span class="mono small muted">${esc(t.id)}</span>
              <h3 style="font-size:15px">${esc(t.name)}</h3>
              <div class="small muted">Lead: ${esc(t.lead)}</div>
            </div>
            <span class="pill ${statusPillClass(t.status)}">${esc(t.status)}</span>
          </div>
          <div class="entity-meta-list">
            <div><span>Team Size</span><strong>${t.members} rangers</strong></div>
            <div><span>ETA / Mode</span><strong>${esc(t.eta)}</strong></div>
            <div><span>Vehicle</span><strong>${esc(t.vehicle)}</strong></div>
            <div><span>Active Case</span><strong>${esc(t.assignedTo || 'None')}</strong></div>
          </div>
          <div class="small muted">Specialization: <strong>${esc(t.specialization)}</strong></div>
          <div class="entity-actions">
            <button class="btn btn-outline btn-xs" onclick="cycleTeamStatus('${esc(t.id)}')">Toggle Status</button>
            <button class="btn btn-outline btn-xs" onclick="navigateTo('live-rescue-map')">Track GPS</button>
            <button class="btn btn-danger-soft btn-xs" onclick="deleteItem('rescueTeams','${esc(t.id)}','Rescue Team')">Remove</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderDonationManagement() {
  const total = appState.donations.reduce((s, d) => s + Number(d.amount || 0), 0);
  const monthly = appState.donations.filter(d => d.frequency === 'Monthly').reduce((s, d) => s + Number(d.amount || 0), 0);
  const target = 35000;
  const pct = Math.min(100, Math.round((total / target) * 100));
  const campaigns = ['Emergency Vet Fund', 'Anti-Poaching Drones', 'Habitat Restoration'];
  const list = appState.donations.filter(d => uiFilters.donationCampaign === 'All' || d.campaign === uiFilters.donationCampaign);

  return `
    <div class="section-banner">
      <div><h2>Donation Management</h2><p>Track conservation grants, recurring supporters, and campaign funding targets.</p></div>
      <div class="toolbar-group">
        <button class="btn btn-outline btn-sm" onclick="exportDonationsCSV()">Export CSV</button>
        <button class="btn btn-primary" onclick="openDonationModal()">+ Record Donation</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-top"><span>Total Raised</span><div class="kpi-icon" style="background:var(--success-soft)">💚</div></div>
        <div class="kpi-val">$${total.toLocaleString()}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="kpi-sub">${pct}% of $${target.toLocaleString()} quarterly goal</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Monthly Recurring</span><div class="kpi-icon" style="background:var(--info-soft)">🔁</div></div>
        <div class="kpi-val">$${monthly.toLocaleString()}/mo</div>
        <div class="kpi-sub">${appState.donations.filter(d => d.frequency === 'Monthly').length} recurring sponsors</div>
      </div>
      ${campaigns.map(c => {
        const sum = appState.donations.filter(d => d.campaign === c).reduce((s, d) => s + Number(d.amount || 0), 0);
        return `
          <div class="kpi-card">
            <div class="kpi-top"><span>${esc(c)}</span></div>
            <div class="kpi-val">$${sum.toLocaleString()}</div>
            <div class="kpi-sub">${appState.donations.filter(d => d.campaign === c).length} contributions</div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="card">
      <div class="card-header">
        <h3>Contribution Ledger</h3>
        <select onchange="setFilter('donationCampaign', this.value)">
          <option value="All">All Campaigns</option>
          ${campaigns.map(c => `<option ${uiFilters.donationCampaign === c ? 'selected' : ''}>${c}</option>`).join('')}
        </select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Donor</th><th>Campaign</th><th>Amount</th><th>Method</th><th>Frequency</th><th>Date</th></tr></thead>
          <tbody>
            ${list.map(d => `
              <tr>
                <td class="mono small">${esc(d.id)}</td>
                <td><strong>${esc(d.donor)}</strong></td>
                <td><span class="pill pill-green">${esc(d.campaign)}</span></td>
                <td><strong>$${Number(d.amount).toLocaleString()}</strong></td>
                <td>${esc(d.method)}</td>
                <td>${esc(d.frequency)}</td>
                <td class="muted small">${esc(d.date)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderMedicalRecords() {
  const list = appState.medicalRecords.filter(m => uiFilters.medicalAnimal === 'All' || m.animalId === uiFilters.medicalAnimal);
  return `
    <div class="section-banner">
      <div><h2>Medical Records</h2><p>Veterinary diagnoses, surgical logs, vitals, medication schedules, and quarantine tracking.</p></div>
      <button class="btn btn-primary" onclick="openMedicalModal()">+ Add Medical Entry</button>
    </div>

    <div class="toolbar">
      <select onchange="setFilter('medicalAnimal', this.value)">
        <option value="All">All Animals</option>
        ${appState.animals.map(a => `<option value="${esc(a.id)}" ${uiFilters.medicalAnimal === a.id ? 'selected' : ''}>${esc(a.name)} (${esc(a.species)})</option>`).join('')}
      </select>
      <span class="small muted">${list.length} veterinary records</span>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Record ID</th><th>Patient</th><th>Type</th><th>Diagnosis &amp; Treatment</th><th>Vitals</th><th>Veterinarian</th><th>Next Checkup</th></tr></thead>
          <tbody>
            ${list.map(m => `
              <tr>
                <td class="mono small">${esc(m.id)}<div class="muted">${esc(m.date)}</div></td>
                <td><strong>${esc(m.animalName)}</strong></td>
                <td><span class="pill pill-blue">${esc(m.type)}</span></td>
                <td><strong>${esc(m.diagnosis)}</strong><div class="small muted">${esc(m.treatment)}</div></td>
                <td class="mono small">${esc(m.vitals)}</td>
                <td>${esc(m.vet)}</td>
                <td class="small"><strong>${esc(m.nextCheckup)}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderLocationManagement() {
  const list = appState.locations.filter(l => uiFilters.locationType === 'All' || l.type === uiFilters.locationType);
  return `
    <div class="section-banner">
      <div><h2>Location Management</h2><p>Manage sanctuaries, veterinary hospitals, release corridors, and monitored hotspots.</p></div>
      <div class="toolbar-group">
        <button class="btn btn-outline btn-sm" onclick="navigateTo('rescue-locations-map')">🧭 View Locations Map</button>
        <button class="btn btn-primary" onclick="openLocationModal()">+ Add Location</button>
      </div>
    </div>

    <div class="toolbar">
      <div class="tab-pills">
        ${['All', 'Vet Hospital', 'Rescue Shelter', 'Release Zone', 'Poaching Hotspot', 'Waterhole & Sensor'].map(t => `<button class="tab-pill ${uiFilters.locationType === t ? 'active' : ''}" onclick="setFilter('locationType','${t}')">${t}</button>`).join('')}
      </div>
    </div>

    <div class="entity-grid">
      ${list.map(l => {
        const capPct = l.capacity > 0 ? Math.min(100, Math.round((l.occupied / l.capacity) * 100)) : 0;
        return `
          <div class="entity-card">
            <div class="entity-head">
              <div>
                <span class="mono small muted">${esc(l.id)} • ${esc(l.type)}</span>
                <h3 style="font-size:15px">${esc(l.name)}</h3>
              </div>
              <span class="pill ${statusPillClass(l.risk)}">${esc(l.risk)} Risk</span>
            </div>
            <div class="entity-meta-list">
              <div><span>Biome</span><strong>${esc(l.biome)}</strong></div>
              <div><span>Coordinates</span><strong class="mono">${esc(l.coords)}</strong></div>
              <div><span>Lead Ranger</span><strong>${esc(l.ranger)}</strong></div>
              <div><span>Capacity</span><strong>${l.capacity > 0 ? `${l.occupied} / ${l.capacity}` : 'Open Field Zone'}</strong></div>
            </div>
            ${l.capacity > 0 ? `<div class="progress-track"><div class="progress-fill" style="width:${capPct}%"></div></div>` : ''}
            <div class="entity-actions">
              <button class="btn btn-outline btn-xs" onclick="navigateTo('rescue-locations-map')">Inspect on Map</button>
              <button class="btn btn-danger-soft btn-xs" onclick="deleteItem('locations','${esc(l.id)}','Location')">Delete</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderNotificationCenter() {
  const list = appState.notifications.filter(n => {
    if (uiFilters.notifFilter === 'Unread') return !n.read;
    if (uiFilters.notifFilter === 'All') return true;
    return n.category === uiFilters.notifFilter;
  });

  return `
    <div class="section-banner">
      <div><h2>Notifications</h2><p>Unified operational alerts across field rescues, medical ICU, poaching sensors, and donations.</p></div>
      <div class="toolbar-group">
        <button class="btn btn-outline btn-sm" onclick="markAllNotificationsRead()">Mark All Read</button>
        <button class="btn btn-outline btn-sm" onclick="clearReadNotifications()">Clear Read</button>
      </div>
    </div>

    <div class="toolbar">
      <div class="tab-pills">
        ${['All', 'Unread', 'Emergency', 'Rescue', 'Medical', 'Anti-Poaching', 'Donations'].map(f => `<button class="tab-pill ${uiFilters.notifFilter === f ? 'active' : ''}" onclick="setFilter('notifFilter','${f}')">${f}</button>`).join('')}
      </div>
    </div>

    <div class="card">
      <div class="card-body" style="display:flex;flex-direction:column;gap:10px">
        ${list.map(n => `
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:10px;border:1px solid var(--border);background:${n.read ? 'var(--bg-surface)' : 'var(--brand-soft)'}">
            <div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px">
                <span class="pill ${statusPillClass(n.category === 'Emergency' ? 'Critical' : 'Active')}">${esc(n.category)}</span>
                <strong>${esc(n.title)}</strong>
                ${!n.read ? '<span class="pill pill-blue">New</span>' : ''}
              </div>
              <div class="small muted">${esc(n.message)}</div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
              <span class="small muted">${esc(n.time)}</span>
              <div class="toolbar-group">
                <button class="btn btn-outline btn-xs" onclick="navigateTo('${esc(n.route)}')">Open</button>
                ${!n.read ? `<button class="btn btn-ghost btn-xs" onclick="markNotifRead('${esc(n.id)}')">Mark Read</button>` : ''}
              </div>
            </div>
          </div>
        `).join('') || `<div class="muted" style="text-align:center;padding:24px">No notifications in this view.</div>`}
      </div>
    </div>
  `;
}

function renderReportsAnalytics() {
  const rescuedCount = appState.animals.length;
  const releasedCount = appState.animals.filter(a => a.health === 'Released').length;
  const recoveryRate = Math.round(((appState.animals.filter(a => ['Healthy', 'Released', 'Recovering'].includes(a.health)).length) / Math.max(rescuedCount, 1)) * 100);

  const months = [
    { m: 'Jun', rescued: 28, released: 22 },
    { m: 'Jul', rescued: 34, released: 27 },
    { m: 'Aug', rescued: 31, released: 26 },
    { m: 'Sep', rescued: 42, released: 35 },
    { m: 'Oct', rescued: 39, released: 34 },
    { m: 'Nov', rescued: 47, released: 39 }
  ];

  return `
    <div class="section-banner">
      <div><h2>Reports &amp; Analytics</h2><p>Operational KPIs, rescue-to-release ratios, response speeds, and downloadable CSV reports.</p></div>
      <div class="toolbar-group">
        <button class="btn btn-outline btn-sm" onclick="exportFullOperationsCSV()">📥 Export Operations CSV</button>
        <button class="btn btn-primary btn-sm" onclick="window.print()">🖨️ Print Summary</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-top"><span>Recovery &amp; Survival Rate</span></div><div class="kpi-val">${recoveryRate}%</div><div class="kpi-sub">Across ${rescuedCount} tracked cases</div></div>
      <div class="kpi-card"><div class="kpi-top"><span>Avg Rescue Dispatch</span></div><div class="kpi-val">14.2 min</div><div class="kpi-sub">-18% faster vs last quarter</div></div>
      <div class="kpi-card"><div class="kpi-top"><span>Successful Releases</span></div><div class="kpi-val">${releasedCount + 183}</div><div class="kpi-sub">Annual cumulative wild releases</div></div>
      <div class="kpi-card"><div class="kpi-top"><span>Snares Neutralized</span></div><div class="kpi-val">142</div><div class="kpi-sub">By Delta &amp; Alpha Ranger Patrols</div></div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>Monthly Rescued vs. Released</h3></div>
        <div class="card-body">
          <svg viewBox="0 0 500 200" style="width:100%;height:200px">
            ${months.map((d, i) => {
              const x = 35 + i * 76;
              const h1 = d.rescued * 2.8;
              const h2 = d.released * 2.8;
              return `
                <rect x="${x}" y="${165 - h1}" width="20" height="${h1}" rx="4" fill="var(--info)"></rect>
                <rect x="${x + 24}" y="${165 - h2}" width="20" height="${h2}" rx="4" fill="var(--brand)"></rect>
                <text x="${x + 22}" y="185" text-anchor="middle" font-size="11" fill="var(--text-muted)">${d.m}</text>
              `;
            }).join('')}
          </svg>
          <div style="display:flex;gap:16px;justify-content:center;font-size:12px">
            <span class="legend-item"><span class="legend-dot" style="background:var(--info)"></span>Rescued</span>
            <span class="legend-item"><span class="legend-dot" style="background:var(--brand)"></span>Released</span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Zone Incident Breakdown</h3></div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:12px">
          ${[
            { zone: 'West Boundary Snare Corridor', val: 86, color: 'var(--danger)' },
            { zone: 'Highway 14 Wildlife Crossing', val: 72, color: 'var(--warning)' },
            { zone: 'Brahma River Basin', val: 58, color: 'var(--info)' },
            { zone: 'Bamboo Ridge Reserve', val: 31, color: 'var(--brand)' }
          ].map(z => `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px">
                <strong>${z.zone}</strong><span>${z.val} pts</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${z.val}%;background:${z.color}"></div></div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderFeedback() {
  const list = appState.feedbacks.filter(f => uiFilters.feedbackFilter === 'All' || f.status === uiFilters.feedbackFilter);
  const avgRating = (appState.feedbacks.reduce((s, f) => s + f.rating, 0) / Math.max(appState.feedbacks.length, 1)).toFixed(1);

  return `
    <div class="section-banner">
      <div><h2>Feedback</h2><p>Review citizen reporter, volunteer, and donor feedback (Avg Rating: ★ ${avgRating} / 5.0).</p></div>
      <button class="btn btn-primary" onclick="openFeedbackModal()">+ Submit Feedback</button>
    </div>

    <div class="toolbar">
      <div class="tab-pills">
        ${['All', 'Open', 'Resolved'].map(s => `<button class="tab-pill ${uiFilters.feedbackFilter === s ? 'active' : ''}" onclick="setFilter('feedbackFilter','${s}')">${s}</button>`).join('')}
      </div>
    </div>

    <div class="entity-grid">
      ${list.map(f => `
        <div class="entity-card">
          <div class="entity-head">
            <div>
              <strong>${esc(f.author)}</strong>
              <div class="small muted">${esc(f.category)} • ${esc(f.date)}</div>
            </div>
            <span class="pill ${statusPillClass(f.status)}">${esc(f.status)}</span>
          </div>
          <div style="color:#f59e0b;font-size:14px">${'★'.repeat(f.rating)}${'☆'.repeat(5 - f.rating)}</div>
          <p style="margin:0;font-size:13px;line-height:1.5">${esc(f.message)}</p>
          ${f.reply ? `<div style="background:var(--bg-surface-2);padding:8px 10px;border-radius:8px;font-size:12px"><strong>Admin Reply:</strong> ${esc(f.reply)}</div>` : ''}
          <div class="entity-actions">
            <button class="btn btn-outline btn-xs" onclick="replyFeedbackModal('${esc(f.id)}')">${f.reply ? 'Edit Reply' : 'Reply & Resolve'}</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderSettings() {
  const s = appState.settings;
  return `
    <div class="section-banner">
      <div><h2>Settings</h2><p>Configure sanctuary identity, AI sensitivity thresholds, alert routing, and data backups.</p></div>
      <button class="btn btn-danger-soft btn-sm" onclick="resetDemoData()">Reset Demo Data</button>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>Sanctuary &amp; Command Profile</h3></div>
        <div class="card-body">
          <form onsubmit="saveSettingsForm(event)" class="form-grid">
            <div class="form-field full"><label>Organization Name</label><input class="input" name="orgName" value="${esc(s.orgName)}" required /></div>
            <div class="form-field"><label>24/7 Rescue Hotline</label><input class="input" name="hotline" value="${esc(s.hotline)}" required /></div>
            <div class="form-field"><label>HQ Coordinates</label><input class="input mono" name="hqCoords" value="${esc(s.hqCoords)}" required /></div>
            <div class="form-field full"><label>Primary Language</label>
              <select name="primaryLanguage">
                ${['English', 'Hindi', 'Telugu', 'Tamil', 'Odia', 'Kannada'].map(language => `
                  <option value="${language}" ${(s.primaryLanguage || 'English') === language ? 'selected' : ''}>${language}</option>
                `).join('')}
              </select>
            </div>
            <div class="form-field full">
              <label>Communication Languages</label>
              <div style="display:flex;flex-wrap:wrap;gap:10px;font-size:12.5px">
                ${['English', 'Hindi', 'Telugu', 'Tamil', 'Odia', 'Kannada'].map(language => `
                  <label style="display:flex;align-items:center;gap:5px">
                    <input type="checkbox" name="supportedLanguages" value="${language}" ${(s.supportedLanguages || []).includes(language) ? 'checked' : ''} />
                    ${language}
                  </label>
                `).join('')}
              </div>
            </div>
            <div class="form-field full">
              <label>AI Animal ID Confidence Threshold: <strong id="confValLbl">${s.aiConfidenceThreshold}%</strong></label>
              <input type="range" min="60" max="98" value="${s.aiConfidenceThreshold}" name="aiConfidenceThreshold" oninput="document.getElementById('confValLbl').textContent=this.value+'%'" />
            </div>
            <div class="form-field full" style="flex-direction:row;align-items:center;justify-content:space-between;padding-top:6px">
              <label style="margin:0">Auto-suggest Nearest Rescue Team</label>
              <input type="checkbox" name="autoDispatchNearest" ${s.autoDispatchNearest ? 'checked' : ''} />
            </div>
            <div class="form-field full" style="flex-direction:row;align-items:center;justify-content:space-between">
              <label style="margin:0">Enable SMS Emergency Broadcasts</label>
              <input type="checkbox" name="smsBroadcastEnabled" ${s.smsBroadcastEnabled ? 'checked' : ''} />
            </div>
            <div class="form-field full" style="flex-direction:row;align-items:center;justify-content:space-between">
              <label style="margin:0">Acoustic Gunshot AI Sensor Triggers</label>
              <input type="checkbox" name="poachingAcousticAlerts" ${s.poachingAcousticAlerts ? 'checked' : ''} />
            </div>
            <div class="form-actions full">
              <button type="submit" class="btn btn-primary">Save Settings</button>
            </div>
          </form>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Appearance &amp; Data Backup</h3></div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:14px">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;border:1px solid var(--border);border-radius:10px">
            <div>
              <strong>Interface Theme</strong>
              <div class="small muted">Switch between Sanctuary Light and Night Ranger Dark</div>
            </div>
            <button class="btn btn-outline btn-sm" onclick="toggleTheme()">Current: ${appState.theme === 'dark' ? 'Night Dark' : 'Sanctuary Light'}</button>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;border:1px solid var(--border);border-radius:10px">
            <div>
              <strong>Live Map Telemetry Simulation</strong>
              <div class="small muted">Animate active rescue patrol units on the tactical map</div>
            </div>
            <button class="btn btn-outline btn-sm" onclick="toggleMapSim()">${s.liveMapSimulation ? 'Enabled' : 'Paused'}</button>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;border:1px solid var(--border);border-radius:10px">
            <div>
              <strong>Export Full State Backup (JSON)</strong>
              <div class="small muted">Download all records, maps, and medical logs locally</div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="exportFullJSON()">Download JSON</button>
          </div>
        </div>
      </div>
    </div>
  `;
}
