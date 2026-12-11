// Wild Animal Care — State Store, Seed Data, Helpers & Utilities

const STORAGE_KEY = 'wild_animal_care_v1';

const NAV_CONFIG = [
  {
    section: 'Core Dashboard Options',
    tag: '15 Modules',
    items: [
      { id: 'dashboard-overview', label: 'Dashboard Overview', icon: '📊', group: 'Operations' },
      { id: 'user-management', label: 'User Management', icon: '👥', group: 'Operations' },
      { id: 'animal-management', label: 'Animal Management', icon: '🐾', group: 'Care & Rehab' },
      { id: 'rescue-requests', label: 'Rescue Requests', icon: '🚑', group: 'Field Rescue', badgeKey: 'openRescues' },
      { id: 'emergency-report', label: 'Emergency Report', icon: '🚨', group: 'Field Rescue', badgeKey: 'criticalEmergencies', badgeType: 'danger' },
      { id: 'hunting-reports', label: 'Hunting Reports', icon: '🎯', group: 'Anti-Poaching', badgeKey: 'activeHunting' },
      { id: 'volunteer-management', label: 'Volunteer Management', icon: '🤝', group: 'People & Teams' },
      { id: 'rescue-team-management', label: 'Rescue Team Management', icon: '🚐', group: 'People & Teams' },
      { id: 'donation-management', label: 'Donation Management', icon: '💚', group: 'Finance' },
      { id: 'medical-records', label: 'Medical Records', icon: '🩺', group: 'Care & Rehab' },
      { id: 'location-management', label: 'Location Management', icon: '📍', group: 'Zones' },
      { id: 'notification', label: 'Notifications', icon: '🔔', group: 'System', badgeKey: 'unreadNotifs' },
      { id: 'reports-analytics', label: 'Reports & Analytics', icon: '📈', group: 'Insights' },
      { id: 'feedback', label: 'Feedback', icon: '💬', group: 'Community' },
      { id: 'settings', label: 'Settings', icon: '⚙️', group: 'System' }
    ]
  },
  {
    section: 'Advanced AI Features',
    tag: 'AI + LIVE',
    ai: true,
    items: [
      { id: 'ai-animal-id', label: 'AI Animal Identification', icon: '🤖', group: 'Advanced AI', aiPill: 'VISION' },
      { id: 'live-rescue-map', label: 'Live Rescue Map', icon: '🗺️', group: 'Advanced AI', aiPill: 'LIVE' },
      { id: 'rescue-locations-map', label: 'Rescue Locations Map', icon: '🧭', group: 'Advanced AI', aiPill: 'GEO' },
      { id: 'emergency-notification', label: 'Emergency Notification', icon: '📡', group: 'Advanced AI', aiPill: 'SOS' },
      { id: 'ai-analytics', label: 'AI Analytics', icon: '🧠', group: 'Advanced AI', aiPill: 'PREDICT' }
    ]
  }
];

function createDefaultState() {
  return {
    theme: 'light',
    activeRoute: 'dashboard-overview',
    settings: {
      orgName: 'Wild Animal Care Sanctuary',
      hotline: '+1 (800) 555-WILD',
      hqCoords: '26.5775° N, 93.1711° E',
      primaryLanguage: 'English',
      supportedLanguages: ['English', 'Hindi', 'Telugu', 'Tamil', 'Odia', 'Kannada'],
      aiConfidenceThreshold: 82,
      autoDispatchNearest: true,
      smsBroadcastEnabled: true,
      poachingAcousticAlerts: true,
      liveMapSimulation: true
    },
    users: [
      { id: 'USR-101', name: 'Dr. Maya Lin', email: 'maya.lin@wildcare.org', role: 'Admin', zone: 'Central HQ', status: 'Active', lastActive: 'Just now' },
      { id: 'USR-102', name: 'Dr. Arjun Verma', email: 'arjun.v@wildcare.org', role: 'Veterinarian', zone: 'North Vet Clinic', status: 'Active', lastActive: '8 mins ago' },
      { id: 'USR-103', name: 'Elena Vance', email: 'elena.vance@wildcare.org', role: 'Ranger Lead', zone: 'River Delta Sector', status: 'Active', lastActive: '14 mins ago' },
      { id: 'USR-104', name: 'Marcus Cole', email: 'm.cole@wildcare.org', role: 'Dispatcher', zone: 'Command Desk', status: 'Active', lastActive: '2 mins ago' },
      { id: 'USR-105', name: 'Priya Nair', email: 'priya.nair@wildcare.org', role: 'Volunteer', zone: 'East Canopy', status: 'Pending', lastActive: '1 hr ago' },
      { id: 'USR-106', name: 'Liam O’Connor', email: 'liam.oc@donor.org', role: 'Donor', zone: 'Global', status: 'Active', lastActive: 'Yesterday' },
      { id: 'USR-107', name: 'Samir Patel', email: 'samir.p@wildcare.org', role: 'Ranger', zone: 'Highland Ridge', status: 'Suspended', lastActive: '4 days ago' }
    ],
    animals: [
      { id: 'ANM-201', name: 'Raja', species: 'Bengal Tiger', scientific: 'Panthera tigris tigris', category: 'Mammals', emoji: '🐯', age: '4 yrs', sex: 'Male', conservation: 'Endangered', health: 'Recovering', location: 'Kaziranga Rehab Enclosure A', weight: '188 kg', notes: 'Treating left paw snare laceration; appetite strong.' },
      { id: 'ANM-202', name: 'Kora', species: 'Indian Pangolin', scientific: 'Manis crassicaudata', category: 'Mammals', emoji: '🦔', age: '2 yrs', sex: 'Female', conservation: 'Endangered', health: 'Critical', location: 'North Vet ICU #2', weight: '11.4 kg', notes: 'Rescued from illegal transit crate; severe dehydration.' },
      { id: 'ANM-203', name: 'Sora', species: 'Barn Owl', scientific: 'Tyto alba', category: 'Birds', emoji: '🦉', age: '1.5 yrs', sex: 'Female', conservation: 'Least Concern', health: 'Healthy', location: 'Aviary Wing B', weight: '0.42 kg', notes: 'Wing fracture healed; cleared for release trial.' },
      { id: 'ANM-204', name: 'Tenzin', species: 'Snow Leopard', scientific: 'Panthera uncia', category: 'Mammals', emoji: '🐆', age: '5 yrs', sex: 'Male', conservation: 'Vulnerable', health: 'Recovering', location: 'Highland Cold Sanctuary', weight: '44 kg', notes: 'Collared for altitude monitoring post-recovery.' },
      { id: 'ANM-205', name: 'Nori', species: 'Green Sea Turtle', scientific: 'Chelonia mydas', category: 'Reptiles', emoji: '🐢', age: '12 yrs', sex: 'Female', conservation: 'Endangered', health: 'Recovering', location: 'Coastal Marine Tank 1', weight: '96 kg', notes: 'Fishing net entanglement cleared; shell repair.' },
      { id: 'ANM-206', name: 'Kavi', species: 'Asian Elephant (Calf)', scientific: 'Elephas maximus', category: 'Mammals', emoji: '🐘', age: '11 mos', sex: 'Male', conservation: 'Endangered', health: 'Healthy', location: 'Southern Corridor Nursery', weight: '235 kg', notes: 'Separated during flash flood; bottle-fed & thriving.' },
      { id: 'ANM-207', name: 'Mina', species: 'Red Panda', scientific: 'Ailurus fulgens', category: 'Mammals', emoji: '🦊', age: '3 yrs', sex: 'Female', conservation: 'Endangered', health: 'Released', location: 'Bamboo Ridge Reserve', weight: '4.8 kg', notes: 'Successfully released with GPS tag #RP-88.' }
    ],
    rescueRequests: [
      { id: 'REQ-401', species: 'Asian Elephant', emoji: '🐘', photo: 'rescue-animals/elephant.jpg', count: 1, urgency: 'Critical', status: 'En Route', reporter: 'Forest Outpost 7', phone: '+1 555-0148', locationName: 'Highway 14 Culvert', coords: '26.541°N, 93.112°E', x: 310, y: 245, teamId: 'TEAM-01', createdAt: '18 mins ago', notes: 'Juvenile stuck in mud trench near culvert.' },
      { id: 'REQ-402', species: 'Indian Pangolin', emoji: '🦔', photo: 'rescue-animals/pangolin.jpg', count: 1, urgency: 'High', status: 'Assigned', reporter: 'Villager Call (R. Das)', phone: '+1 555-0192', locationName: 'East Tea Estate Edge', coords: '26.602°N, 93.240°E', x: 740, y: 195, teamId: 'TEAM-03', createdAt: '42 mins ago', notes: 'Curled near fence; minor abrasions reported.' },
      { id: 'REQ-403', species: 'Spotted Deer', emoji: '🦌', photo: 'rescue-animals/deer.jpg', count: 2, urgency: 'Medium', status: 'Pending', reporter: 'Drone Unit #4', phone: 'AI-Sensor', locationName: 'Riverbend Marshland', coords: '26.512°N, 93.195°E', x: 560, y: 380, teamId: '', createdAt: '1 hr ago', notes: 'Stranded on silt island as river levels rise.' },
      { id: 'REQ-404', species: 'Barn Owl', emoji: '🦉', photo: 'rescue-animals/owl.jpg', count: 1, urgency: 'Low', status: 'Rescued', reporter: 'Maya S. (Citizen)', phone: '+1 555-0114', locationName: 'Greenwood Ranger Gate', coords: '26.588°N, 93.149°E', x: 430, y: 165, teamId: 'TEAM-02', createdAt: '3 hrs ago', notes: 'Disoriented by storm; safely crated to Aviary.' },
      { id: 'REQ-405', species: 'King Cobra', emoji: '🐍', photo: 'rescue-animals/cobra.jpg', count: 1, urgency: 'High', status: 'Pending', reporter: 'Eco-Lodge Staff', phone: '+1 555-0177', locationName: 'Bamboo Valley Cabin 3', coords: '26.495°N, 93.268°E', x: 820, y: 420, teamId: '', createdAt: '26 mins ago', notes: 'Entered storage shed; safe relocation needed.' }
    ],
    emergencyReports: [
      { id: 'EMG-901', title: 'Brushfire Approaching Tiger Corridor', severity: 'CRITICAL', zone: 'North Pine Ridge', coords: '26.625°N, 93.155°E', x: 465, y: 110, affectedSpecies: 'Bengal Tiger, Barking Deer', status: 'Active', reportedBy: 'Thermal Sat-AI', timeAgo: '9 mins ago', channels: ['SMS Rangers', 'Siren/Radio', 'Drone Recon'], slaMins: 14 },
      { id: 'EMG-902', title: 'Flash Flood Cut Off Elephant Herd', severity: 'HIGH', zone: 'Brahma River Basin', coords: '26.508°N, 93.188°E', x: 525, y: 410, affectedSpecies: 'Asian Elephant (Herd of 6)', status: 'Responding', reportedBy: 'Ranger Elena Vance', timeAgo: '31 mins ago', channels: ['SMS Rangers', 'Push App'], slaMins: 28 },
      { id: 'EMG-903', title: 'Suspected Pesticide Contamination at Waterhole', severity: 'MODERATE', zone: 'South Meadow Pond', coords: '26.472°N, 93.120°E', x: 260, y: 470, affectedSpecies: 'Waterfowl & Gaur', status: 'Resolved', reportedBy: 'Water Sensor #12', timeAgo: '4 hrs ago', channels: ['Push App'], slaMins: 0 }
    ],
    huntingReports: [
      { id: 'HNT-301', type: 'Wire Snare Trap Cluster', threat: 'Critical', location: 'West Boundary Trail Km 4', coords: '26.564°N, 93.078°E', x: 170, y: 295, evidence: '14 steel snares + boot tracks', patrol: 'Delta Anti-Poach Unit', status: 'Patrol Dispatched', reportedAt: 'Today, 02:40 AM' },
      { id: 'HNT-302', type: 'Acoustic Gunshot Detection', threat: 'High', location: 'Deep Canopy Sector 9', coords: '26.615°N, 93.225°E', x: 700, y: 135, evidence: 'AI Audio Sensor #19 (94% match)', patrol: 'Alpha Canopy Unit', status: 'Investigating', reportedAt: 'Today, 01:15 AM' },
      { id: 'HNT-303', type: 'Unauthorized Night Vehicle', threat: 'Medium', location: 'Old Logging Road Gate', coords: '26.489°N, 93.245°E', x: 785, y: 460, evidence: 'Thermal camera plate capture', patrol: 'Ranger Sector East', status: 'Case Filed', reportedAt: 'Yesterday, 11:20 PM' },
      { id: 'HNT-304', type: 'Abandoned Poacher Camp', threat: 'High', location: 'Dry Creek Gorge', coords: '26.535°N, 93.095°E', x: 215, y: 365, evidence: 'Tarp, spotlight batteries, machete', patrol: 'Delta Anti-Poach Unit', status: 'Cleared', reportedAt: '2 days ago' }
    ],
    volunteers: [
      { id: 'VOL-501', name: 'Ananya Sharma', skill: 'Wildlife First Aid', zone: 'North Vet Clinic', hours: 142, availability: 'On Shift', status: 'Approved', phone: '+1 555-0201' },
      { id: 'VOL-502', name: 'David Kim', skill: 'Drone Operator', zone: 'Highland Ridge', hours: 98, availability: 'Available', status: 'Approved', phone: '+1 555-0214' },
      { id: 'VOL-503', name: 'Sofia Rodriguez', skill: 'Animal Transport', zone: 'Central HQ', hours: 215, availability: 'Available', status: 'Approved', phone: '+1 555-0233' },
      { id: 'VOL-504', name: 'Noah Brooks', skill: 'Habitat Rehab', zone: 'River Delta Sector', hours: 64, availability: 'Off Duty', status: 'Approved', phone: '+1 555-0245' },
      { id: 'VOL-505', name: 'Priya Nair', skill: 'Community Outreach', zone: 'East Canopy', hours: 12, availability: 'Available', status: 'Pending', phone: '+1 555-0289' }
    ],
    rescueTeams: [
      { id: 'TEAM-01', name: 'Alpha Canopy Unit', lead: 'Elena Vance', members: 5, vehicle: '4x4 Rescue Rig #01', specialization: 'Large Mammals & Tranq', status: 'Deployed', assignedTo: 'REQ-401', x: 270, y: 215, tx: 310, ty: 245, eta: '7 mins' },
      { id: 'TEAM-02', name: 'Night Vet Mobile', lead: 'Dr. Arjun Verma', members: 4, vehicle: 'Mobile ICU Van #03', specialization: 'Trauma & Avian Care', status: 'Available', assignedTo: '', x: 465, y: 265, tx: 465, ty: 265, eta: 'Standby' },
      { id: 'TEAM-03', name: 'Delta Anti-Poach Unit', lead: 'Capt. R. Singh', members: 6, vehicle: 'ATV + K9 Patrol', specialization: 'Snare Sweep & Interception', status: 'Deployed', assignedTo: 'REQ-402', x: 640, y: 210, tx: 740, ty: 195, eta: '11 mins' },
      { id: 'TEAM-04', name: 'Aqua River Squad', lead: 'Lucas Meyer', members: 4, vehicle: 'Airboat + Amphibious Rig', specialization: 'Flood & Marine Rescue', status: 'Returning', assignedTo: '', x: 520, y: 345, tx: 470, ty: 275, eta: '15 mins' }
    ],
    donations: [
      { id: 'DON-701', donor: 'GreenEarth Foundation', campaign: 'Emergency Vet Fund', amount: 12500, method: 'Bank Transfer', frequency: 'One-Time', date: '2026-11-26' },
      { id: 'DON-702', donor: 'Liam O’Connor', campaign: 'Anti-Poaching Drones', amount: 1800, method: 'Card', frequency: 'Monthly', date: '2026-11-25' },
      { id: 'DON-703', donor: 'Dr. Hannah Weiss', campaign: 'Habitat Restoration', amount: 650, method: 'UPI / Wallet', frequency: 'One-Time', date: '2026-11-24' },
      { id: 'DON-704', donor: 'Apex Bio Conservation', campaign: 'Anti-Poaching Drones', amount: 8400, method: 'Bank Transfer', frequency: 'One-Time', date: '2026-11-21' },
      { id: 'DON-705', donor: 'Meera Krishnan', campaign: 'Emergency Vet Fund', amount: 320, method: 'Card', frequency: 'Monthly', date: '2026-11-19' },
      { id: 'DON-706', donor: 'WildFuture Trust', campaign: 'Habitat Restoration', amount: 5200, method: 'Grant', frequency: 'One-Time', date: '2026-11-15' }
    ],
    medicalRecords: [
      { id: 'MED-601', animalId: 'ANM-201', animalName: 'Raja (Bengal Tiger)', vet: 'Dr. Arjun Verma', type: 'Wound Care', diagnosis: 'Deep wire snare abrasion on left metacarpal', treatment: 'Debridement, Amoxicillin 500mg, sterile wrap', vitals: 'HR 74 bpm • Temp 38.4°C', date: '2026-11-26', nextCheckup: '2026-11-29' },
      { id: 'MED-602', animalId: 'ANM-202', animalName: 'Kora (Indian Pangolin)', vet: 'Dr. Maya Lin', type: 'Quarantine', diagnosis: 'Hypovolemic shock & scale trauma', treatment: 'IV Lactated Ringer’s, thermal incubator, ant feeding tube', vitals: 'HR 112 bpm • Temp 34.9°C', date: '2026-11-27', nextCheckup: '2026-11-27' },
      { id: 'MED-603', animalId: 'ANM-203', animalName: 'Sora (Barn Owl)', vet: 'Dr. Arjun Verma', type: 'Rehab Checkup', diagnosis: 'Post-pinning ulna flight readiness', treatment: 'Flight cage endurance test passed (92% lift)', vitals: 'Weight 420g • Resp 28/min', date: '2026-11-24', nextCheckup: '2026-12-01' },
      { id: 'MED-604', animalId: 'ANM-205', animalName: 'Nori (Green Sea Turtle)', vet: 'Dr. Maya Lin', type: 'Surgery', diagnosis: 'Carapace fissure & flipper laceration', treatment: 'Epoxy shell stabilization + topical iodine', vitals: 'Buoyancy stable • Temp 26.1°C', date: '2026-11-22', nextCheckup: '2026-11-30' }
    ],
    locations: [
      { id: 'LOC-01', name: 'Central Sanctuary & Vet HQ', type: 'Vet Hospital', biome: 'Mixed Forest', coords: '26.577°N, 93.171°E', x: 465, y: 265, capacity: 45, occupied: 29, ranger: 'Dr. Maya Lin', risk: 'Low' },
      { id: 'LOC-02', name: 'Kaziranga Rehab Sanctuary', type: 'Rescue Shelter', biome: 'Tall Grassland', coords: '26.592°N, 93.132°E', x: 340, y: 175, capacity: 30, occupied: 21, ranger: 'Elena Vance', risk: 'Low' },
      { id: 'LOC-03', name: 'Bamboo Ridge Release Zone', type: 'Release Zone', biome: 'Subtropical Canopy', coords: '26.555°N, 93.260°E', x: 785, y: 265, capacity: 60, occupied: 18, ranger: 'Capt. R. Singh', risk: 'Medium' },
      { id: 'LOC-04', name: 'West Boundary Snare Corridor', type: 'Poaching Hotspot', biome: 'Dense Scrub', coords: '26.564°N, 93.078°E', x: 170, y: 295, capacity: 0, occupied: 0, ranger: 'Delta Patrol', risk: 'High' },
      { id: 'LOC-05', name: 'Brahma River Waterhole', type: 'Waterhole & Sensor', biome: 'Riverine Wetland', coords: '26.510°N, 93.190°E', x: 540, y: 390, capacity: 0, occupied: 0, ranger: 'Lucas Meyer', risk: 'Medium' }
    ],
    notifications: [
      { id: 'NTF-01', category: 'Emergency', title: 'CRITICAL: Brushfire near North Pine Ridge', message: 'Thermal Sat-AI detected rapid heat front 1.4 km from Tiger Corridor.', time: '9 mins ago', read: false, route: 'emergency-notification' },
      { id: 'NTF-02', category: 'Rescue', title: 'Team Alpha dispatched to REQ-401', message: 'ETA 7 minutes to Highway 14 Culvert for stranded elephant calf.', time: '16 mins ago', read: false, route: 'live-rescue-map' },
      { id: 'NTF-03', category: 'Medical', title: 'ICU Alert: Kora (Indian Pangolin)', message: 'Evening hydration & thermal check due in 20 minutes.', time: '35 mins ago', read: false, route: 'medical-records' },
      { id: 'NTF-04', category: 'Anti-Poaching', title: 'Acoustic Gunshot Sensor #19 Triggered', message: '94% acoustic confidence in Deep Canopy Sector 9.', time: '1 hr ago', read: true, route: 'hunting-reports' },
      { id: 'NTF-05', category: 'Donations', title: 'New Grant Received: $12,500', message: 'GreenEarth Foundation contributed to Emergency Vet Fund.', time: 'Yesterday', read: true, route: 'donation-management' }
    ],
    feedbacks: [
      { id: 'FB-01', author: 'Maya S. (Citizen Reporter)', role: 'Public', category: 'Rescue Speed', rating: 5, message: 'Reported an injured barn owl on the app and Team 02 arrived in under 20 minutes!', date: '2026-11-26', status: 'Resolved', reply: 'Thank you Maya! Sora is recovering well in Aviary Wing B.' },
      { id: 'FB-02', author: 'David Kim', role: 'Volunteer', category: 'Volunteer Coordination', rating: 4, message: 'Live drone telemetry helps a lot, though night-shift battery swap reminders would be great.', date: '2026-11-25', status: 'Open', reply: '' },
      { id: 'FB-03', author: 'Liam O’Connor', role: 'Donor', category: 'Donor Transparency', rating: 5, message: 'Love seeing exact medical recovery updates tied to the Emergency Vet Fund.', date: '2026-11-23', status: 'Resolved', reply: 'Grateful for your monthly support!' }
    ],
    aiIdentifications: [
      { id: 'AI-881', species: 'Bengal Tiger', scientific: 'Panthera tigris tigris', confidence: 97.4, status: 'Endangered', injury: 'Left hind limp detected (possible snare)', source: 'Camera Trap #04', time: 'Today, 02:55 AM' },
      { id: 'AI-880', species: 'Indian Pangolin', scientific: 'Manis crassicaudata', confidence: 94.8, status: 'Endangered', injury: 'Curled defensive posture — stress high', source: 'Field Upload (R. Das)', time: 'Today, 01:40 AM' },
      { id: 'AI-879', species: 'Snow Leopard', scientific: 'Panthera uncia', confidence: 91.2, status: 'Vulnerable', injury: 'Healthy gait • Nocturnal patrol', source: 'Ridge Cam #11', time: 'Yesterday, 10:12 PM' }
    ]
  };
}

let appState = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const def = createDefaultState();
    return { ...def, ...parsed, settings: { ...def.settings, ...(parsed.settings || {}) } };
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    console.warn('Could not save state:', e);
  }
}

function resetDemoData() {
  appState = createDefaultState();
  saveState();
  applyTheme();
  renderApp();
  showToast('Demo dataset restored to defaults.', 'info');
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function uid(prefix) {
  return `${prefix}-${Math.floor(100 + Math.random() * 900)}`;
}

function addNotification(category, title, message, route = 'notification') {
  appState.notifications.unshift({
    id: uid('NTF'),
    category,
    title,
    message,
    time: 'Just now',
    read: false,
    route
  });
  saveState();
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span>${esc(message)}</span><button style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:14px" onclick="this.parentElement.remove()">✕</button>`;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3800);
}

function openModal(title, bodyHtml) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHtml;
  document.getElementById('modalOverlay').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.add('hidden');
}

function downloadCSV(filename, headers, rows) {
  const escapeCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(escapeCell).join(','), ...rows.map(r => r.map(escapeCell).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`Downloaded ${filename}`, 'info');
}

function statusPillClass(val) {
  const s = String(val || '').toLowerCase();
  if (['active', 'healthy', 'approved', 'available', 'rescued', 'resolved', 'cleared', 'released', 'low'].includes(s)) return 'pill-green';
  if (['critical', 'high', 'suspended', 'poaching hotspot'].includes(s)) return 'pill-red';
  if (['pending', 'recovering', 'assigned', 'medium', 'moderate', 'investigating', 'returning', 'open', 'off duty'].includes(s)) return 'pill-amber';
  if (['en route', 'deployed', 'responding', 'on shift', 'patrol dispatched', 'case filed'].includes(s)) return 'pill-blue';
  return 'pill-gray';
}

// Offline-ready stylized wildlife field camera SVG generator for AI Identification presets
function buildWildlifePresetSvg(key) {
  const presets = {
    tiger: { bg1: '#143020', bg2: '#234f33', accent: '#f97316', label: 'CAM-TRAP 04 • SECTOR NORTH', emoji: '🐯', title: 'Bengal Tiger', sub: 'Panthera tigris tigris' },
    pangolin: { bg1: '#1f2937', bg2: '#374151', accent: '#d97706', label: 'FIELD UPLOAD • EAST EDGE', emoji: '🦔', title: 'Indian Pangolin', sub: 'Manis crassicaudata' },
    leopard: { bg1: '#0f172a', bg2: '#1e293b', accent: '#38bdf8', label: 'RIDGE CAM 11 • 3,800m', emoji: '🐆', title: 'Snow Leopard', sub: 'Panthera uncia' },
    owl: { bg1: '#1c1917', bg2: '#44403c', accent: '#eab308', label: 'NIGHT VISION • AVIARY GATE', emoji: '🦉', title: 'Barn Owl', sub: 'Tyto alba' },
    turtle: { bg1: '#083344', bg2: '#0e7490', accent: '#2dd4bf', label: 'MARINE DRONE 02 • COAST', emoji: '🐢', title: 'Green Sea Turtle', sub: 'Chelonia mydas' },
    elephant: { bg1: '#14532d', bg2: '#3f6212', accent: '#a3e635', label: 'HIGHWAY 14 • DRONE FEED', emoji: '🐘', title: 'Asian Elephant', sub: 'Elephas maximus' }
  };
  const p = presets[key] || presets.tiger;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="320" viewBox="0 0 560 320">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${p.bg1}"/>
        <stop offset="100%" stop-color="${p.bg2}"/>
      </linearGradient>
    </defs>
    <rect width="560" height="320" fill="url(#g)"/>
    <g opacity="0.18" stroke="#ffffff" stroke-width="1">
      <line x1="0" y1="80" x2="560" y2="80"/><line x1="0" y1="160" x2="560" y2="160"/><line x1="0" y1="240" x2="560" y2="240"/>
      <line x1="140" y1="0" x2="140" y2="320"/><line x1="280" y1="0" x2="280" y2="320"/><line x1="420" y1="0" x2="420" y2="320"/>
    </g>
    <circle cx="280" cy="155" r="88" fill="${p.accent}" opacity="0.16"/>
    <circle cx="280" cy="155" r="64" fill="none" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 5"/>
    <text x="280" y="176" text-anchor="middle" font-size="78">${p.emoji}</text>
    <rect x="16" y="14" width="235" height="24" rx="5" fill="rgba(0,0,0,0.55)"/>
    <text x="26" y="30" fill="#a7f3d0" font-family="monospace" font-size="11">${p.label}</text>
    <text x="280" y="286" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="15" font-weight="bold">Field Capture Frame — Ready for AI Scan</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
