// EquiChain Advanced Application with LipChip RFID Integration
const app = {
  state: {
    currentRole: null,
    currentView: 'welcome',
    selectedHorse: null,
    selectedEvent: null,
    workflowStep: 1,
    uploadedPhotos: {},
    signatureSigned: false,
    verificationMethod: 'lipchip', // 'lipchip', 'biometric', 'manual'
    horses: [
      {
        id: 1,
        name: "Princess Fortune",
        certNumber: "AQHA-2025-000001",
        microchipId: "985112345678901",
        lipchipId: "LC-2025-00001",
        lipchipTemp: 99.8,
        lipchipBaselineTemp: 99.5,
        birthDate: "2024-03-15",
        color: "Sorrel",
        markings: "Star on forehead",
        sire: "AQHA-2020-123456",
        dam: "AQHA-2019-654321",
        breeder: "John Smith",
        currentOwner: "John Smith",
        healthStatus: "current",
        baselineCreated: true,
        // Comprehensive Coggins Test Details
        coggins: {
          date: "2025-09-15",
          status: "Negative",
          labName: "Texas A&M Veterinary Diagnostic Laboratory",
          accessionNumber: "COG-2025-78432",
          veterinarian: "Dr. Sarah Mitchell, DVM",
          expiryDate: "2026-09-15"
        },
        // Comprehensive Vaccination Records
        vaccinations: [
          { type: "EWT (Eastern/Western Encephalomyelitis, Tetanus)", date: "2025-08-01", nextDue: "2026-08-01", status: "current" },
          { type: "West Nile Virus", date: "2025-08-01", nextDue: "2026-08-01", status: "current" },
          { type: "Influenza/Rhinopneumonitis", date: "2025-07-15", nextDue: "2025-12-15", status: "current" },
          { type: "Rabies", date: "2025-06-01", nextDue: "2026-06-01", status: "current" }
        ],
        // Health Certificates
        healthCertificates: [
          { type: "Interstate", issueDate: "2025-10-01", expiryDate: "2025-10-31", destination: "Oklahoma City, OK", vetName: "Dr. Sarah Mitchell, DVM", certNumber: "TX-INT-2025-45678" }
        ],
        // Last Check-In Location
        lastCheckIn: {
          location: "AQHA World Championship Show",
          venue: "Oklahoma State Fair Park, Oklahoma City, OK",
          date: "2025-11-15",
          time: "08:32:14",
          method: "LipChip RFID + Biometric",
          verifiedBy: "Lisa Martinez"
        }
      },
      {
        id: 2,
        name: "Midnight Runner",
        certNumber: "AQHA-2025-000002",
        microchipId: "985112345678902",
        lipchipId: "LC-2025-00002",
        lipchipTemp: 100.8,
        lipchipBaselineTemp: 99.6,
        birthDate: "2024-01-20",
        color: "Black",
        markings: "White sock on right front",
        sire: "AQHA-2019-789012",
        dam: "AQHA-2018-345678",
        breeder: "Sarah Johnson",
        currentOwner: "Sarah Johnson",
        healthStatus: "expiring_soon",
        baselineCreated: true,
        coggins: {
          date: "2024-11-15",
          status: "Negative",
          labName: "Oklahoma Animal Disease Diagnostic Lab",
          accessionNumber: "COG-2024-92145",
          veterinarian: "Dr. Michael Chen, DVM",
          expiryDate: "2025-11-15"
        },
        vaccinations: [
          { type: "EWT (Eastern/Western Encephalomyelitis, Tetanus)", date: "2025-01-10", nextDue: "2026-01-10", status: "current" },
          { type: "West Nile Virus", date: "2025-01-10", nextDue: "2026-01-10", status: "current" },
          { type: "Influenza/Rhinopneumonitis", date: "2025-01-10", nextDue: "2025-06-10", status: "expired" },
          { type: "Rabies", date: "2024-12-01", nextDue: "2025-12-01", status: "expiring_soon" }
        ],
        healthCertificates: [],
        lastCheckIn: {
          location: "Regional Quarter Horse Show",
          venue: "Will Rogers Memorial Center, Fort Worth, TX",
          date: "2025-11-10",
          time: "14:22:08",
          method: "Biometric Scan",
          verifiedBy: "James Wilson"
        }
      },
      {
        id: 3,
        name: "Golden Star",
        certNumber: "AQHA-2025-000003",
        microchipId: "985112345678903",
        lipchipId: null,
        lipchipTemp: null,
        lipchipBaselineTemp: null,
        birthDate: "2023-05-10",
        color: "Palomino",
        markings: "Blaze, two white socks",
        sire: "AQHA-2018-456789",
        dam: "AQHA-2017-890123",
        breeder: "Mike Davis",
        currentOwner: "Mike Davis",
        healthStatus: "expired",
        baselineCreated: false,
        coggins: {
          date: "2024-05-10",
          status: "Negative",
          labName: "UC Davis Veterinary Lab",
          accessionNumber: "COG-2024-34521",
          veterinarian: "Dr. Emily Parker, DVM",
          expiryDate: "2025-05-10"
        },
        vaccinations: [
          { type: "EWT (Eastern/Western Encephalomyelitis, Tetanus)", date: "2024-06-01", nextDue: "2025-06-01", status: "expired" },
          { type: "West Nile Virus", date: "2024-06-01", nextDue: "2025-06-01", status: "expired" },
          { type: "Influenza/Rhinopneumonitis", date: "2024-06-01", nextDue: "2024-12-01", status: "expired" },
          { type: "Rabies", date: "2024-06-01", nextDue: "2025-06-01", status: "expired" }
        ],
        healthCertificates: [],
        lastCheckIn: null
      },
      {
        id: 4,
        name: "Thunder Bay",
        certNumber: "AQHA-2025-000004",
        microchipId: "985112345678904",
        lipchipId: "LC-2025-00004",
        lipchipTemp: 99.4,
        lipchipBaselineTemp: 99.5,
        birthDate: "2024-06-22",
        color: "Bay",
        markings: "No markings",
        sire: "AQHA-2021-234567",
        dam: "AQHA-2020-678901",
        breeder: "Lisa Brown",
        currentOwner: "Lisa Brown",
        healthStatus: "current",
        baselineCreated: true,
        coggins: {
          date: "2025-10-01",
          status: "Negative",
          labName: "Colorado State University VDL",
          accessionNumber: "COG-2025-56789",
          veterinarian: "Dr. Robert Hayes, DVM",
          expiryDate: "2026-10-01"
        },
        vaccinations: [
          { type: "EWT (Eastern/Western Encephalomyelitis, Tetanus)", date: "2025-09-15", nextDue: "2026-09-15", status: "current" },
          { type: "West Nile Virus", date: "2025-09-15", nextDue: "2026-09-15", status: "current" },
          { type: "Influenza/Rhinopneumonitis", date: "2025-09-15", nextDue: "2026-03-15", status: "current" },
          { type: "Rabies", date: "2025-09-15", nextDue: "2026-09-15", status: "current" }
        ],
        healthCertificates: [
          { type: "Interstate", issueDate: "2025-11-01", expiryDate: "2025-11-30", destination: "Las Vegas, NV", vetName: "Dr. Robert Hayes, DVM", certNumber: "CO-INT-2025-12345" }
        ],
        lastCheckIn: {
          location: "AQHA World Championship Show",
          venue: "Oklahoma State Fair Park, Oklahoma City, OK",
          date: "2025-11-15",
          time: "09:15:42",
          method: "LipChip RFID + Biometric",
          verifiedBy: "Lisa Martinez"
        }
      },
      {
        id: 5,
        name: "Silver Bullet",
        certNumber: "AQHA-2025-000005",
        microchipId: "985112345678905",
        lipchipId: "LC-2025-00005",
        lipchipTemp: 99.6,
        lipchipBaselineTemp: 99.5,
        birthDate: "2023-12-05",
        color: "Gray",
        markings: "Star and snip",
        sire: "AQHA-2019-345678",
        dam: "AQHA-2018-901234",
        breeder: "Tom Wilson",
        currentOwner: "Tom Wilson",
        healthStatus: "current",
        baselineCreated: true,
        coggins: {
          date: "2025-08-20",
          status: "Negative",
          labName: "Texas A&M Veterinary Diagnostic Laboratory",
          accessionNumber: "COG-2025-67890",
          veterinarian: "Dr. Sarah Mitchell, DVM",
          expiryDate: "2026-08-20"
        },
        vaccinations: [
          { type: "EWT (Eastern/Western Encephalomyelitis, Tetanus)", date: "2025-07-30", nextDue: "2026-07-30", status: "current" },
          { type: "West Nile Virus", date: "2025-07-30", nextDue: "2026-07-30", status: "current" },
          { type: "Influenza/Rhinopneumonitis", date: "2025-07-30", nextDue: "2026-01-30", status: "current" },
          { type: "Rabies", date: "2025-07-30", nextDue: "2026-07-30", status: "current" }
        ],
        healthCertificates: [],
        lastCheckIn: {
          location: "Regional Quarter Horse Show",
          venue: "Will Rogers Memorial Center, Fort Worth, TX",
          date: "2025-11-10",
          time: "10:45:33",
          method: "LipChip RFID",
          verifiedBy: "James Wilson"
        }
      }
    ],
    events: [
      {
        id: 1,
        name: "AQHA World Championship Show",
        date: "2025-11-15",
        location: "Oklahoma City, OK",
        venue: "Oklahoma State Fair Park",
        totalRegistered: 432,
        checkedIn: 187
      },
      {
        id: 2,
        name: "Regional Quarter Horse Show",
        date: "2025-11-10",
        location: "Fort Worth, TX",
        venue: "Will Rogers Memorial Center",
        totalRegistered: 156,
        checkedIn: 156
      },
      {
        id: 3,
        name: "Youth World Championship",
        date: "2025-12-01",
        location: "Las Vegas, NV",
        venue: "South Point Arena",
        totalRegistered: 289,
        checkedIn: 0
      }
    ],
    checkedInHorses: []
  },

  init() {
    this.updateNav();
    this.showView('welcome');
  },

  selectRole(role) {
    this.state.currentRole = role;
    this.updateNav();
    this.showView(role);

    if (role === 'breeder') {
      this.renderHorsesGrid();
    } else if (role === 'vet') {
      this.renderVetDashboard();
    } else if (role === 'facility') {
      this.renderFacilityDashboard();
    }
  },

  updateNav() {
    const nav = document.getElementById('roleNav');
    if (!this.state.currentRole) {
      nav.innerHTML = '';
      return;
    }

    const roles = [
      { key: 'breeder', label: 'Breeder', icon: '🐎' },
      { key: 'vet', label: 'Veterinarian', icon: '🩺' },
      { key: 'facility', label: 'Facility', icon: '🏟️' },
      { key: 'public', label: 'Public', icon: '🔍' }
    ];

    nav.innerHTML = roles.map(r => `
      <button class="role-btn ${this.state.currentRole === r.key ? 'active' : ''}"
              onclick="app.selectRole('${r.key}')">
        ${r.label}
      </button>
    `).join('');
  },

  showView(viewName) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const view = document.getElementById(`${viewName}View`);
    if (view) view.classList.add('active');
    this.state.currentView = viewName;
  },

  // Temperature status helpers
  getTempStatus(horse) {
    if (!horse.lipchipTemp || !horse.lipchipBaselineTemp) return null;
    const diff = Math.abs(horse.lipchipTemp - horse.lipchipBaselineTemp);
    if (diff <= 0.5) return 'normal';
    if (diff <= 1.0) return 'elevated';
    return 'alert';
  },

  getTempStatusClass(status) {
    if (status === 'normal') return 'temp-normal';
    if (status === 'elevated') return 'temp-elevated';
    if (status === 'alert') return 'temp-alert';
    return '';
  },

  getTempStatusLabel(status) {
    if (status === 'normal') return 'Normal';
    if (status === 'elevated') return 'Slightly Elevated';
    if (status === 'alert') return 'ALERT - Abnormal';
    return 'N/A';
  },

  renderHorsesGrid() {
    const grid = document.getElementById('horsesGrid');
    const userHorses = this.state.horses.filter(h => h.currentOwner === 'John Smith' || h.breeder === 'John Smith');

    grid.innerHTML = userHorses.map(horse => {
      const tempStatus = this.getTempStatus(horse);
      return `
      <div class="horse-card" onclick="app.viewHorseDetail(${horse.id})">
        <div class="horse-image">🐴</div>
        <div class="horse-content">
          <div class="horse-header">
            <div>
              <div class="horse-name">${horse.name}</div>
              <div class="horse-cert">${horse.certNumber}</div>
            </div>
            <div class="health-status ${this.getHealthStatusClass(horse.healthStatus)}">
              <span class="health-dot"></span>
              ${this.getHealthStatusLabel(horse.healthStatus)}
            </div>
          </div>
          <div class="horse-details">
            <div class="detail-row">
              <span class="detail-label">Color:</span>
              <span class="detail-value">${horse.color}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Microchip:</span>
              <span class="detail-value" style="font-family: monospace; font-size: 11px;">${horse.microchipId}</span>
            </div>
            ${horse.lipchipId ? `
            <div class="detail-row">
              <span class="detail-label">LipChip:</span>
              <span class="detail-value lipchip-badge">${horse.lipchipId}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Temp:</span>
              <span class="detail-value ${this.getTempStatusClass(tempStatus)}">${horse.lipchipTemp}°F ${tempStatus === 'alert' ? '⚠️' : tempStatus === 'elevated' ? '⚡' : '✓'}</span>
            </div>
            ` : `
            <div class="detail-row">
              <span class="detail-label">LipChip:</span>
              <span class="detail-value" style="color: var(--color-warning);">Not Installed</span>
            </div>
            `}
            <div class="detail-row">
              <span class="detail-label">Coggins:</span>
              <span class="detail-value">${horse.coggins.status} - ${this.formatDate(horse.coggins.date)}</span>
            </div>
            ${horse.lastCheckIn ? `
            <div class="detail-row">
              <span class="detail-label">Last Check-In:</span>
              <span class="detail-value">${horse.lastCheckIn.location.substring(0, 20)}...</span>
            </div>
            ` : ''}
          </div>
        </div>
      </div>
    `}).join('');
  },

  viewHorseDetail(horseId) {
    const horse = this.state.horses.find(h => h.id === horseId);
    if (!horse) return;

    this.state.selectedHorse = horse;
    document.getElementById('breederDashboard').style.display = 'none';
    document.getElementById('horseDetail').style.display = 'block';

    const tempStatus = this.getTempStatus(horse);
    const content = document.getElementById('horseDetailContent');
    content.innerHTML = `
      <div class="horse-detail-card">
        <div class="detail-header">
          <div>
            <h2>${horse.name}</h2>
            <p class="cert-number">${horse.certNumber}</p>
          </div>
          <div class="health-status ${this.getHealthStatusClass(horse.healthStatus)}">
            <span class="health-dot"></span>
            ${this.getHealthStatusLabel(horse.healthStatus)}
          </div>
        </div>

        <!-- Identification Section -->
        <div class="detail-section">
          <h3 class="section-title">🔖 Identification</h3>
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Microchip ID</div>
              <div class="info-value mono">${horse.microchipId}</div>
            </div>
            <div class="info-item">
              <div class="info-label">LipChip RFID</div>
              <div class="info-value ${horse.lipchipId ? 'lipchip-badge' : ''}">${horse.lipchipId || 'Not Installed'}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Birth Date</div>
              <div class="info-value">${this.formatDate(horse.birthDate)}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Color</div>
              <div class="info-value">${horse.color}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Markings</div>
              <div class="info-value">${horse.markings}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Biometric Baseline</div>
              <div class="info-value">${horse.baselineCreated ? '✓ Created' : '✗ Not Created'}</div>
            </div>
          </div>
        </div>

        <!-- LipChip Thermal Monitoring -->
        ${horse.lipchipId ? `
        <div class="detail-section lipchip-section">
          <h3 class="section-title">🌡️ LipChip Thermal Monitoring</h3>
          <div class="thermal-monitor">
            <div class="thermal-reading ${this.getTempStatusClass(tempStatus)}">
              <div class="thermal-value">${horse.lipchipTemp}°F</div>
              <div class="thermal-label">Current Temperature</div>
            </div>
            <div class="thermal-info">
              <div class="thermal-row">
                <span>Baseline Temperature:</span>
                <span>${horse.lipchipBaselineTemp}°F</span>
              </div>
              <div class="thermal-row">
                <span>Variance:</span>
                <span class="${this.getTempStatusClass(tempStatus)}">${(horse.lipchipTemp - horse.lipchipBaselineTemp).toFixed(1)}°F</span>
              </div>
              <div class="thermal-row">
                <span>Status:</span>
                <span class="thermal-status ${this.getTempStatusClass(tempStatus)}">${this.getTempStatusLabel(tempStatus)}</span>
              </div>
            </div>
          </div>
          ${tempStatus === 'alert' ? `
          <div class="thermal-alert">
            ⚠️ Temperature significantly deviates from baseline. Recommend veterinary examination before event participation.
          </div>
          ` : ''}
        </div>
        ` : ''}

        <!-- Coggins Test Details -->
        <div class="detail-section">
          <h3 class="section-title">🧪 Coggins Test (EIA)</h3>
          <div class="coggins-card ${this.isExpired(horse.coggins.expiryDate) ? 'expired' : ''}">
            <div class="coggins-status ${horse.coggins.status === 'Negative' ? 'negative' : 'positive'}">
              ${horse.coggins.status === 'Negative' ? '✓' : '✗'} ${horse.coggins.status}
            </div>
            <div class="coggins-details">
              <div class="coggins-row">
                <span class="coggins-label">Test Date:</span>
                <span>${this.formatDate(horse.coggins.date)}</span>
              </div>
              <div class="coggins-row">
                <span class="coggins-label">Expiry Date:</span>
                <span class="${this.isExpired(horse.coggins.expiryDate) ? 'expired-text' : ''}">${this.formatDate(horse.coggins.expiryDate)} ${this.isExpired(horse.coggins.expiryDate) ? '(EXPIRED)' : ''}</span>
              </div>
              <div class="coggins-row">
                <span class="coggins-label">Laboratory:</span>
                <span>${horse.coggins.labName}</span>
              </div>
              <div class="coggins-row">
                <span class="coggins-label">Accession #:</span>
                <span class="mono">${horse.coggins.accessionNumber}</span>
              </div>
              <div class="coggins-row">
                <span class="coggins-label">Veterinarian:</span>
                <span>${horse.coggins.veterinarian}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Vaccination Records -->
        <div class="detail-section">
          <h3 class="section-title">💉 Vaccination Records</h3>
          <div class="vaccination-grid">
            ${horse.vaccinations.map(vax => `
              <div class="vaccination-card ${vax.status}">
                <div class="vax-header">
                  <span class="vax-type">${vax.type}</span>
                  <span class="vax-status ${vax.status}">${this.getVaxStatusLabel(vax.status)}</span>
                </div>
                <div class="vax-details">
                  <div class="vax-row">
                    <span>Given:</span>
                    <span>${this.formatDate(vax.date)}</span>
                  </div>
                  <div class="vax-row">
                    <span>Next Due:</span>
                    <span class="${vax.status === 'expired' ? 'expired-text' : ''}">${this.formatDate(vax.nextDue)}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Health Certificates -->
        ${horse.healthCertificates.length > 0 ? `
        <div class="detail-section">
          <h3 class="section-title">📋 Health Certificates</h3>
          <div class="certificates-list">
            ${horse.healthCertificates.map(cert => `
              <div class="certificate-item ${this.isExpired(cert.expiryDate) ? 'expired' : ''}">
                <div class="cert-header">
                  <span class="cert-type">${cert.type} Health Certificate</span>
                  <span class="cert-number-badge">${cert.certNumber}</span>
                </div>
                <div class="cert-details">
                  <div class="cert-row">
                    <span>Issue Date:</span>
                    <span>${this.formatDate(cert.issueDate)}</span>
                  </div>
                  <div class="cert-row">
                    <span>Expiry Date:</span>
                    <span class="${this.isExpired(cert.expiryDate) ? 'expired-text' : ''}">${this.formatDate(cert.expiryDate)}</span>
                  </div>
                  <div class="cert-row">
                    <span>Destination:</span>
                    <span>${cert.destination}</span>
                  </div>
                  <div class="cert-row">
                    <span>Issued By:</span>
                    <span>${cert.vetName}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        ` : ''}

        <!-- Last Check-In Location -->
        ${horse.lastCheckIn ? `
        <div class="detail-section">
          <h3 class="section-title">📍 Last Check-In Location</h3>
          <div class="checkin-location-card">
            <div class="location-header">
              <div class="location-icon">📍</div>
              <div class="location-info">
                <div class="location-name">${horse.lastCheckIn.location}</div>
                <div class="location-venue">${horse.lastCheckIn.venue}</div>
              </div>
            </div>
            <div class="location-details">
              <div class="location-row">
                <span>Date:</span>
                <span>${this.formatDate(horse.lastCheckIn.date)}</span>
              </div>
              <div class="location-row">
                <span>Time:</span>
                <span>${horse.lastCheckIn.time}</span>
              </div>
              <div class="location-row">
                <span>Verification Method:</span>
                <span class="method-badge">${horse.lastCheckIn.method}</span>
              </div>
              <div class="location-row">
                <span>Verified By:</span>
                <span>${horse.lastCheckIn.verifiedBy}</span>
              </div>
            </div>
          </div>
        </div>
        ` : `
        <div class="detail-section">
          <h3 class="section-title">📍 Last Check-In Location</h3>
          <div class="no-checkin">
            <p>No check-in records found for this horse.</p>
          </div>
        </div>
        `}

        <!-- Pedigree -->
        <div class="detail-section">
          <h3 class="section-title">🏆 Pedigree</h3>
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Sire</div>
              <div class="info-value mono">${horse.sire}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Dam</div>
              <div class="info-value mono">${horse.dam}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Breeder</div>
              <div class="info-value">${horse.breeder}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Current Owner</div>
              <div class="info-value">${horse.currentOwner}</div>
            </div>
          </div>
        </div>

        <!-- Digital Certificate -->
        <div class="detail-section">
          <h3 class="section-title">📜 Digital Certificate</h3>
          <div class="qr-code">📱 QR Code</div>
          <div style="text-align: center; margin-top: 16px;">
            <button class="btn btn-primary" onclick="app.downloadCertificate()">📄 Download PDF Certificate</button>
          </div>
        </div>

        <!-- Actions -->
        <div class="action-buttons">
          <button class="btn btn-primary" onclick="app.showTransferModal(${horse.id})">↗️ Transfer Ownership</button>
          <button class="btn btn-secondary" onclick="app.viewBlockchainHistory(${horse.id})">🔗 Blockchain History</button>
        </div>
      </div>
    `;
  },

  getVaxStatusLabel(status) {
    if (status === 'current') return '✓ Current';
    if (status === 'expiring_soon') return '⚡ Expiring Soon';
    if (status === 'expired') return '✗ Expired';
    return status;
  },

  isExpired(dateStr) {
    if (!dateStr) return false;
    return new Date(dateStr) < new Date();
  },

  backToDashboard() {
    document.getElementById('breederDashboard').style.display = 'block';
    document.getElementById('horseDetail').style.display = 'none';
    this.state.selectedHorse = null;
  },

  showRegisterForm() {
    this.openModal('registerModal');
    document.getElementById('registerForm').reset();
  },

  submitRegistration(event) {
    event.preventDefault();
    const formData = new FormData(event.target);

    const newHorse = {
      id: this.state.horses.length + 1,
      name: formData.get('name'),
      certNumber: `AQHA-2025-${String(this.state.horses.length + 1).padStart(6, '0')}`,
      microchipId: formData.get('microchip'),
      lipchipId: formData.get('lipchip') || null,
      lipchipTemp: null,
      lipchipBaselineTemp: null,
      birthDate: formData.get('birthDate'),
      color: formData.get('color'),
      markings: formData.get('markings'),
      currentOwner: 'John Smith',
      breeder: 'John Smith',
      sire: '',
      dam: '',
      healthStatus: 'expired',
      baselineCreated: false,
      coggins: {
        date: '',
        status: 'Pending',
        labName: '',
        accessionNumber: '',
        veterinarian: '',
        expiryDate: ''
      },
      vaccinations: [],
      healthCertificates: [],
      lastCheckIn: null
    };

    this.state.horses.push(newHorse);
    this.closeModal('registerModal');
    this.renderHorsesGrid();
    alert(`✅ ${newHorse.name} successfully registered!\n\nCertificate: ${newHorse.certNumber}\nMicrochip: ${newHorse.microchipId}${newHorse.lipchipId ? `\nLipChip: ${newHorse.lipchipId}` : ''}`);
  },

  showTransferModal(horseId) {
    const horse = this.state.horses.find(h => h.id === horseId);
    if (!horse) return;

    document.getElementById('transferHorseInfo').innerHTML = `
      <strong>Transferring:</strong> ${horse.name} (${horse.certNumber})
    `;
    this.openModal('transferModal');
    document.getElementById('transferForm').reset();
  },

  submitTransfer(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const horse = this.state.selectedHorse;

    if (horse) {
      const newOwner = formData.get('newOwner');
      horse.currentOwner = newOwner;
      alert(`✅ Ownership transferred successfully!\n\n${horse.name} is now owned by ${newOwner}\n\nBlockchain transaction recorded.`);
      this.closeModal('transferModal');
      this.backToDashboard();
      this.renderHorsesGrid();
    }
  },

  downloadCertificate() {
    alert('📄 Downloading PDF certificate...\n\nIncludes:\n• Horse details\n• QR code for verification\n• Blockchain verification badge\n• Health status\n• Coggins test results\n• Vaccination records\n• LipChip ID (if applicable)');
  },

  viewBlockchainHistory() {
    alert('🔗 Blockchain Verification\n\nTransaction Hash: 0x7a8f9d2e...\nBlock: 1,234,567\nTimestamp: 2025-11-03 05:00:00\n\nOwnership Chain:\n1. Registration - John Smith\n2. Current Owner - John Smith\n\n✓ Verified on Ethereum');
  },

  // Veterinarian Functions
  renderVetDashboard() {
    const history = document.getElementById('baselineHistory');
    history.innerHTML = `
      <h3 style="margin-top: 32px; margin-bottom: 16px;">Recent Baselines</h3>
      <div style="background: var(--color-surface); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: 16px;">
        <div class="checkin-item">
          <div>
            <div style="font-weight: 600;">Princess Fortune</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">AQHA-2025-000001 • LipChip: LC-2025-00001 • Created Sep 15, 2025</div>
          </div>
          <div class="health-status current"><span class="health-dot"></span> Complete</div>
        </div>
        <div class="checkin-item">
          <div>
            <div style="font-weight: 600;">Thunder Bay</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">AQHA-2025-000004 • LipChip: LC-2025-00004 • Created Oct 1, 2025</div>
          </div>
          <div class="health-status current"><span class="health-dot"></span> Complete</div>
        </div>
        <div class="checkin-item">
          <div>
            <div style="font-weight: 600;">Silver Bullet</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">AQHA-2025-000005 • LipChip: LC-2025-00005 • Created Aug 20, 2025</div>
          </div>
          <div class="health-status current"><span class="health-dot"></span> Complete</div>
        </div>
      </div>
    `;
  },

  startBaselineWorkflow() {
    document.getElementById('vetDashboard').style.display = 'none';
    document.getElementById('baselineWorkflow').style.display = 'block';
    this.state.workflowStep = 1;
    this.state.uploadedPhotos = {};
    this.state.signatureSigned = false;
    this.renderWorkflowSteps();
    this.renderWorkflowContent();
  },

  renderWorkflowSteps() {
    const steps = [
      { num: 1, label: 'Chip IDs' },
      { num: 2, label: 'Photos' },
      { num: 3, label: 'Coggins' },
      { num: 4, label: 'Vaccines' },
      { num: 5, label: 'Sign' },
      { num: 6, label: 'Submit' }
    ];

    const container = document.getElementById('workflowSteps');
    container.innerHTML = steps.map((step, idx) => `
      <div class="step ${this.state.workflowStep === step.num ? 'active' : ''} ${this.state.workflowStep > step.num ? 'completed' : ''}">
        <div class="step-number">${this.state.workflowStep > step.num ? '✓' : step.num}</div>
        <span>${step.label}</span>
      </div>
      ${idx < steps.length - 1 ? '<span class="step-arrow">→</span>' : ''}
    `).join('');
  },

  renderWorkflowContent() {
    const content = document.getElementById('workflowContent');

    if (this.state.workflowStep === 1) {
      content.innerHTML = `
        <div style="max-width: 600px; margin: 0 auto;">
          <h3 style="margin-bottom: 16px;">Step 1: Enter Device IDs</h3>
          <p style="color: var(--color-text-secondary); margin-bottom: 24px;">Enter both the standard microchip ID and LipChip Thermal RFID for comprehensive identification.</p>

          <div class="form-group">
            <label class="form-label">🔖 Standard Microchip ID (15-digit)</label>
            <input type="text" id="microchipInput" class="form-control" placeholder="985112345678901" />
          </div>

          <div class="form-group">
            <label class="form-label">🌡️ LipChip Thermal RFID ID</label>
            <input type="text" id="lipchipInput" class="form-control" placeholder="LC-2025-XXXXX" />
            <small style="color: var(--color-text-secondary);">LipChip is implanted in the horse's lip for <1% migration rate and real-time temperature monitoring.</small>
          </div>

          <div class="form-group">
            <label class="form-label">🌡️ LipChip Baseline Temperature (°F)</label>
            <input type="number" id="lipchipTempInput" class="form-control" placeholder="99.5" step="0.1" min="97" max="103" />
            <small style="color: var(--color-text-secondary);">Record the horse's normal resting temperature as baseline.</small>
          </div>

          <button class="btn btn-primary" onclick="app.nextStep()" style="width: 100%;">Continue →</button>
        </div>
      `;
    } else if (this.state.workflowStep === 2) {
      content.innerHTML = `
        <div>
          <h3 style="margin-bottom: 16px;">Step 2: Upload Nose Print Photos (4 angles)</h3>
          <p style="color: var(--color-text-secondary); margin-bottom: 24px;">Capture or upload high-quality photos from each angle. AI will validate quality in real-time.</p>
          <div class="photo-grid">
            ${this.renderPhotoUpload('right', 'Right Side')}
            ${this.renderPhotoUpload('left', 'Left Side')}
            ${this.renderPhotoUpload('front', 'Front View')}
            ${this.renderPhotoUpload('angle', 'Angled View')}
          </div>
          <button class="btn btn-primary" onclick="app.nextStep()" style="width: 100%; margin-top: 24px;" ${Object.keys(this.state.uploadedPhotos).length < 4 ? 'disabled' : ''}>Continue →</button>
        </div>
      `;
    } else if (this.state.workflowStep === 3) {
      content.innerHTML = `
        <div style="max-width: 600px; margin: 0 auto;">
          <h3 style="margin-bottom: 16px;">Step 3: Enter Coggins Test Results</h3>
          <p style="color: var(--color-text-secondary); margin-bottom: 24px;">Enter the complete Coggins (EIA) test details for official health records.</p>

          <div class="form-group">
            <label class="form-label">Test Date</label>
            <input type="date" id="cogginsDate" class="form-control" value="2025-11-01" />
          </div>
          <div class="form-group">
            <label class="form-label">Test Result</label>
            <select id="cogginsResult" class="form-control">
              <option value="Negative">Negative</option>
              <option value="Positive">Positive</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Laboratory Name</label>
            <input type="text" id="cogginsLab" class="form-control" value="Texas A&M Veterinary Diagnostic Laboratory" />
          </div>
          <div class="form-group">
            <label class="form-label">Accession Number</label>
            <input type="text" id="cogginsAccession" class="form-control" placeholder="COG-2025-XXXXX" />
          </div>
          <div class="form-group">
            <label class="form-label">Veterinarian Name</label>
            <input type="text" id="cogginsVet" class="form-control" placeholder="Dr. Name, DVM" />
          </div>
          <button class="btn btn-primary" onclick="app.nextStep()" style="width: 100%;">Continue →</button>
        </div>
      `;
    } else if (this.state.workflowStep === 4) {
      content.innerHTML = `
        <div style="max-width: 700px; margin: 0 auto;">
          <h3 style="margin-bottom: 16px;">Step 4: Enter Vaccination Records</h3>
          <p style="color: var(--color-text-secondary); margin-bottom: 24px;">Record all current vaccinations for the horse's health passport.</p>

          <div class="vaccination-form-grid">
            <div class="vax-form-item">
              <label class="form-label">EWT (Eastern/Western/Tetanus)</label>
              <input type="date" id="vaxEWT" class="form-control" />
            </div>
            <div class="vax-form-item">
              <label class="form-label">West Nile Virus</label>
              <input type="date" id="vaxWNV" class="form-control" />
            </div>
            <div class="vax-form-item">
              <label class="form-label">Influenza/Rhinopneumonitis</label>
              <input type="date" id="vaxFluRhino" class="form-control" />
            </div>
            <div class="vax-form-item">
              <label class="form-label">Rabies</label>
              <input type="date" id="vaxRabies" class="form-control" />
            </div>
          </div>

          <button class="btn btn-primary" onclick="app.nextStep()" style="width: 100%; margin-top: 24px;">Continue →</button>
        </div>
      `;
    } else if (this.state.workflowStep === 5) {
      content.innerHTML = `
        <div style="max-width: 600px; margin: 0 auto;">
          <h3 style="margin-bottom: 16px;">Step 5: Digital Signature</h3>
          <p style="color: var(--color-text-secondary); margin-bottom: 16px;">Sign below to certify the accuracy of this biometric baseline and health records.</p>
          <div class="signature-pad" onclick="app.signDocument()" id="signaturePad">
            ${this.state.signatureSigned ? '<div style="font-size: 48px;">✓</div><div>Signed by Dr. Jane Smith, DVM</div>' : '<div style="color: var(--color-text-secondary);">Click to sign</div>'}
          </div>
          <button class="btn btn-primary" onclick="app.nextStep()" style="width: 100%; margin-top: 24px;" ${!this.state.signatureSigned ? 'disabled' : ''}>Continue →</button>
        </div>
      `;
    } else if (this.state.workflowStep === 6) {
      content.innerHTML = `
        <div style="max-width: 700px; margin: 0 auto; text-align: center;">
          <h3 style="margin-bottom: 16px;">Step 6: Submit to Blockchain</h3>
          <div class="alert alert-success">
            <strong>Ready to submit!</strong><br/>
            All information has been validated and is ready for blockchain verification.
          </div>
          <div style="background: var(--color-bg-1); border-radius: var(--radius-lg); padding: 24px; margin: 24px 0; text-align: left;">
            <div style="font-weight: 600; margin-bottom: 12px;">Baseline Summary</div>
            <div class="result-row">
              <span>Microchip ID:</span>
              <span>985112345678901</span>
            </div>
            <div class="result-row">
              <span>LipChip RFID:</span>
              <span>LC-2025-00006</span>
            </div>
            <div class="result-row">
              <span>Baseline Temp:</span>
              <span>99.5°F</span>
            </div>
            <div class="result-row">
              <span>Photos:</span>
              <span>4 angles validated ✓</span>
            </div>
            <div class="result-row">
              <span>Coggins Test:</span>
              <span>Negative (2025-11-01)</span>
            </div>
            <div class="result-row">
              <span>Vaccinations:</span>
              <span>4 recorded ✓</span>
            </div>
            <div class="result-row">
              <span>Signed By:</span>
              <span>Dr. Jane Smith, DVM</span>
            </div>
          </div>
          <button class="btn btn-success" onclick="app.submitBaseline()" style="width: 100%; font-size: 16px; padding: 16px;">🔗 Submit to Blockchain</button>
        </div>
      `;
    }
  },

  renderPhotoUpload(angle, label) {
    const uploaded = this.state.uploadedPhotos[angle];
    return `
      <div class="photo-upload ${uploaded ? 'uploaded' : ''}" onclick="app.uploadPhoto('${angle}')">
        ${uploaded ? '<div class="quality-badge good">✓</div>' : ''}
        <div class="upload-icon">${uploaded ? '📷' : '📸'}</div>
        <div class="upload-label">${label}</div>
        ${uploaded ? '<div style="font-size: 12px; color: var(--color-success); margin-top: 8px;">✓ Quality: Excellent</div>' : '<div style="font-size: 12px; color: var(--color-text-secondary); margin-top: 8px;">Click to upload</div>'}
      </div>
    `;
  },

  uploadPhoto(angle) {
    if (this.state.uploadedPhotos[angle]) return;
    this.state.uploadedPhotos[angle] = true;
    this.renderWorkflowContent();
  },

  signDocument() {
    this.state.signatureSigned = true;
    this.renderWorkflowContent();
  },

  nextStep() {
    this.state.workflowStep++;
    this.renderWorkflowSteps();
    this.renderWorkflowContent();
  },

  submitBaseline() {
    const content = document.getElementById('workflowContent');
    content.innerHTML = `
      <div class="processing-animation">
        <div class="spinner"></div>
        <h3>Submitting to Blockchain...</h3>
        <p style="color: var(--color-text-secondary);">Creating immutable record with LipChip pairing</p>
      </div>
    `;

    setTimeout(() => {
      content.innerHTML = `
        <div class="verification-result">
          <div class="result-icon success">✓</div>
          <div class="result-title" style="color: var(--color-success);">Baseline Created Successfully!</div>
          <div class="result-confidence">Blockchain Transaction Confirmed</div>
          <div class="result-details">
            <div class="result-row">
              <span>Transaction Hash:</span>
              <span style="font-family: monospace; font-size: 12px;">0x7a8f9d2e4c1b...</span>
            </div>
            <div class="result-row">
              <span>Block Number:</span>
              <span>1,234,567</span>
            </div>
            <div class="result-row">
              <span>Timestamp:</span>
              <span>2025-11-23 10:30:00 UTC</span>
            </div>
            <div class="result-row">
              <span>LipChip Paired:</span>
              <span style="color: var(--color-success);">✓ LC-2025-00006</span>
            </div>
            <div class="result-row">
              <span>Gas Used:</span>
              <span>0.0023 ETH</span>
            </div>
          </div>
          <button class="btn btn-primary" onclick="app.cancelWorkflow()" style="margin-top: 24px;">← Back to Dashboard</button>
        </div>
      `;
    }, 2000);
  },

  cancelWorkflow() {
    document.getElementById('vetDashboard').style.display = 'block';
    document.getElementById('baselineWorkflow').style.display = 'none';
    this.state.workflowStep = 1;
  },

  // Facility Manager Functions
  renderFacilityDashboard() {
    const selector = document.getElementById('eventSelector');
    selector.innerHTML = this.state.events.map(event => `
      <div class="event-card ${this.state.selectedEvent?.id === event.id ? 'selected' : ''}" onclick="app.selectEvent(${event.id})">
        <div class="event-name">${event.name}</div>
        <div class="event-info">📅 ${event.date}</div>
        <div class="event-info">📍 ${event.location}</div>
        <div class="event-info">🏟️ ${event.venue}</div>
        <div class="event-info">🐴 ${event.totalRegistered} registered</div>
        <div class="event-info" style="color: var(--color-primary); font-weight: 600;">${event.checkedIn} checked in</div>
      </div>
    `).join('');
  },

  selectEvent(eventId) {
    this.state.selectedEvent = this.state.events.find(e => e.id === eventId);
    this.renderFacilityDashboard();

    const dashboard = document.getElementById('eventDashboard');
    dashboard.style.display = 'block';

    const event = this.state.selectedEvent;
    const stats = document.getElementById('eventStats');
    stats.innerHTML = `
      <div class="stat-card">
        <div class="stat-value">${event.totalRegistered}</div>
        <div class="stat-label">Total Registered</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${event.checkedIn}</div>
        <div class="stat-label">Checked In</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${event.totalRegistered - event.checkedIn}</div>
        <div class="stat-label">Pending Check-In</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${Math.round((event.checkedIn / event.totalRegistered) * 100)}%</div>
        <div class="stat-label">Completion Rate</div>
      </div>
    `;

    const checkinList = document.getElementById('checkinList');
    checkinList.innerHTML = `
      <h3 style="margin-bottom: 16px;">Recent Check-Ins</h3>
      <div class="checkin-list">
        ${this.state.checkedInHorses.slice(-5).reverse().map(horse => `
          <div class="checkin-item">
            <div>
              <div style="font-weight: 600;">${horse.name}</div>
              <div style="font-size: 12px; color: var(--color-text-secondary);">${horse.certNumber} • ${horse.method} • ${horse.result}</div>
            </div>
            <div class="health-status current"><span class="health-dot"></span> Approved</div>
          </div>
        `).join('') || '<div style="padding: 32px; text-align: center; color: var(--color-text-secondary);">No horses checked in yet</div>'}
      </div>
    `;
  },

  startQuickVerification() {
    document.getElementById('facilityDashboard').style.display = 'none';
    document.getElementById('verificationWorkflow').style.display = 'block';

    const content = document.getElementById('verificationContent');
    content.innerHTML = `
      <h2 style="margin-bottom: 24px;">Quick Verification</h2>

      <!-- Verification Method Selection -->
      <div class="verification-methods">
        <h3 style="margin-bottom: 16px;">Select Verification Method</h3>
        <div class="method-selector">
          <div class="method-card ${this.state.verificationMethod === 'lipchip' ? 'selected' : ''}" onclick="app.setVerificationMethod('lipchip')">
            <div class="method-icon">🌡️</div>
            <div class="method-name">LipChip RFID</div>
            <div class="method-desc">Instant temp + ID scan</div>
            <div class="method-badge primary">Recommended</div>
          </div>
          <div class="method-card ${this.state.verificationMethod === 'biometric' ? 'selected' : ''}" onclick="app.setVerificationMethod('biometric')">
            <div class="method-icon">📷</div>
            <div class="method-name">Biometric Scan</div>
            <div class="method-desc">Nose print photo match</div>
          </div>
          <div class="method-card ${this.state.verificationMethod === 'manual' ? 'selected' : ''}" onclick="app.setVerificationMethod('manual')">
            <div class="method-icon">📋</div>
            <div class="method-name">Manual Entry</div>
            <div class="method-desc">Certificate number lookup</div>
          </div>
        </div>
      </div>

      <!-- Scan Area -->
      <div style="max-width: 600px; margin: 32px auto 0;">
        ${this.renderVerificationInput()}
      </div>
    `;
  },

  setVerificationMethod(method) {
    this.state.verificationMethod = method;
    this.startQuickVerification();
  },

  renderVerificationInput() {
    if (this.state.verificationMethod === 'lipchip') {
      return `
        <div class="scan-area lipchip-scan">
          <div class="scan-icon">🌡️</div>
          <div class="scan-title">LipChip RFID Scanner Ready</div>
          <div class="scan-desc">Hold scanner near horse's lip to read LipChip</div>
          <div class="scan-benefits">
            <span>✓ Instant ID verification</span>
            <span>✓ Real-time temperature</span>
            <span>✓ Health alert detection</span>
          </div>
        </div>
        <button class="btn btn-primary" onclick="app.simulateLipChipScan()" style="width: 100%; margin-top: 24px; padding: 16px; font-size: 16px;">🌡️ Simulate LipChip Scan</button>
      `;
    } else if (this.state.verificationMethod === 'biometric') {
      return `
        <div class="photo-upload" onclick="app.simulateNosePhotoUpload()" style="height: 300px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
          <div class="upload-icon" style="font-size: 64px;">📸</div>
          <div class="upload-label" style="font-size: 18px; margin-top: 16px;">Upload Horse Nose Photo</div>
          <div style="font-size: 14px; color: var(--color-text-secondary); margin-top: 8px;">or drag and drop</div>
        </div>
        <button class="btn btn-primary" onclick="app.simulateNosePhotoUpload()" style="width: 100%; margin-top: 24px;">📷 Simulate Photo Capture</button>
      `;
    } else {
      return `
        <div class="form-group">
          <label class="form-label">Enter Certificate Number</label>
          <input type="text" id="manualCertInput" class="form-control" placeholder="AQHA-2025-000001" style="font-size: 18px; padding: 16px;" />
        </div>
        <button class="btn btn-primary" onclick="app.verifyManualEntry()" style="width: 100%; margin-top: 16px;">🔍 Verify Certificate</button>
      `;
    }
  },

  simulateLipChipScan() {
    const content = document.getElementById('verificationContent');
    content.innerHTML = `
      <div class="processing-animation">
        <div class="spinner"></div>
        <h3>Scanning LipChip RFID...</h3>
        <p style="color: var(--color-text-secondary);">Reading ID and temperature</p>
      </div>
    `;

    setTimeout(() => {
      // Randomly select a horse with LipChip
      const horsesWithLipChip = this.state.horses.filter(h => h.lipchipId);
      const horse = horsesWithLipChip[Math.floor(Math.random() * horsesWithLipChip.length)];
      this.showLipChipVerificationResult(horse);
    }, 1500);
  },

  showLipChipVerificationResult(horse) {
    const content = document.getElementById('verificationContent');
    const tempStatus = this.getTempStatus(horse);
    const tempAlert = tempStatus === 'alert' || tempStatus === 'elevated';

    content.innerHTML = `
      <div class="verification-result">
        <div class="result-icon ${tempAlert ? 'warning' : 'success'}">${tempAlert ? '⚠️' : '✓'}</div>
        <div class="result-title" style="color: var(--color-${tempAlert ? 'warning' : 'success'});">${tempAlert ? 'Identity Verified - Temperature Alert' : 'Identity Verified'}</div>
        <div class="result-confidence">LipChip Match: 100% | Biometric: 98.7%</div>

        <!-- Temperature Reading -->
        <div class="lipchip-result-card ${this.getTempStatusClass(tempStatus)}">
          <div class="lipchip-temp-display">
            <div class="temp-value">${horse.lipchipTemp}°F</div>
            <div class="temp-label">Current Temperature</div>
          </div>
          <div class="temp-comparison">
            <div class="temp-row">
              <span>Baseline:</span>
              <span>${horse.lipchipBaselineTemp}°F</span>
            </div>
            <div class="temp-row">
              <span>Variance:</span>
              <span class="${this.getTempStatusClass(tempStatus)}">${(horse.lipchipTemp - horse.lipchipBaselineTemp).toFixed(1)}°F</span>
            </div>
            <div class="temp-row">
              <span>Status:</span>
              <span class="thermal-status ${this.getTempStatusClass(tempStatus)}">${this.getTempStatusLabel(tempStatus)}</span>
            </div>
          </div>
        </div>

        ${tempAlert ? `
        <div class="thermal-alert" style="margin: 16px 0;">
          ⚠️ Temperature is ${tempStatus === 'alert' ? 'significantly' : 'slightly'} elevated from baseline. ${tempStatus === 'alert' ? 'Recommend veterinary examination before event participation.' : 'Monitor closely during event.'}
        </div>
        ` : ''}

        <div class="result-details">
          <div class="result-row">
            <span>Horse Name:</span>
            <span style="font-weight: 600;">${horse.name}</span>
          </div>
          <div class="result-row">
            <span>Certificate:</span>
            <span>${horse.certNumber}</span>
          </div>
          <div class="result-row">
            <span>LipChip ID:</span>
            <span class="lipchip-badge">${horse.lipchipId}</span>
          </div>
          <div class="result-row">
            <span>Microchip ID:</span>
            <span style="font-family: monospace;">${horse.microchipId}</span>
          </div>
          <div class="result-row">
            <span>Owner:</span>
            <span>${horse.currentOwner}</span>
          </div>
          <div class="result-row">
            <span>Health Status:</span>
            <span class="health-status ${this.getHealthStatusClass(horse.healthStatus)}" style="display: inline-flex;"><span class="health-dot"></span> ${this.getHealthStatusLabel(horse.healthStatus)}</span>
          </div>
          <div class="result-row">
            <span>Coggins Test:</span>
            <span style="color: ${horse.coggins.status === 'Negative' ? 'var(--color-success)' : 'var(--color-error)'};">
              ${horse.coggins.status === 'Negative' ? '✓' : '✗'} ${horse.coggins.status} (${this.formatDate(horse.coggins.date)})
            </span>
          </div>
          <div class="result-row">
            <span>Vaccinations:</span>
            <span style="color: var(--color-success);">✓ ${horse.vaccinations.filter(v => v.status === 'current').length}/${horse.vaccinations.length} Current</span>
          </div>
          ${horse.lastCheckIn ? `
          <div class="result-row">
            <span>Last Check-In:</span>
            <span>${horse.lastCheckIn.location} (${this.formatDate(horse.lastCheckIn.date)})</span>
          </div>
          ` : ''}
        </div>

        <button class="btn btn-success" onclick="app.approveEntry('${horse.name}', '${horse.certNumber}', 'LipChip RFID', 'success')" style="width: 100%; margin-top: 24px; font-size: 18px; padding: 16px;">${tempAlert ? '⚠️ Override & Approve' : '✓ Approve Entry'}</button>
        <button class="btn btn-secondary" onclick="app.startQuickVerification()" style="width: 100%; margin-top: 12px;">← Scan Another Horse</button>
      </div>
    `;
  },

  simulateNosePhotoUpload() {
    const content = document.getElementById('verificationContent');
    content.innerHTML = `
      <div class="processing-animation">
        <div class="spinner"></div>
        <h3>Analyzing Nose Print...</h3>
        <p style="color: var(--color-text-secondary);">Comparing with blockchain registry</p>
      </div>
    `;

    const outcomes = ['success', 'partial', 'failed'];
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];

    setTimeout(() => {
      this.showVerificationResult(outcome);
    }, 2000);
  },

  verifyManualEntry() {
    const certNumber = document.getElementById('manualCertInput').value.trim().toUpperCase();
    if (!certNumber) {
      alert('Please enter a certificate number');
      return;
    }

    const horse = this.state.horses.find(h => h.certNumber === certNumber);
    if (horse) {
      this.showManualVerificationResult(horse);
    } else {
      this.showVerificationResult('failed');
    }
  },

  showManualVerificationResult(horse) {
    const content = document.getElementById('verificationContent');
    content.innerHTML = `
      <div class="verification-result">
        <div class="result-icon success">✓</div>
        <div class="result-title" style="color: var(--color-success);">Certificate Verified</div>
        <div class="result-confidence">Manual Entry - Recommend Biometric Confirmation</div>
        <div class="result-details">
          <div class="result-row">
            <span>Horse Name:</span>
            <span style="font-weight: 600;">${horse.name}</span>
          </div>
          <div class="result-row">
            <span>Certificate:</span>
            <span>${horse.certNumber}</span>
          </div>
          <div class="result-row">
            <span>Owner:</span>
            <span>${horse.currentOwner}</span>
          </div>
          <div class="result-row">
            <span>Health Status:</span>
            <span class="health-status ${this.getHealthStatusClass(horse.healthStatus)}" style="display: inline-flex;"><span class="health-dot"></span> ${this.getHealthStatusLabel(horse.healthStatus)}</span>
          </div>
          <div class="result-row">
            <span>Coggins Test:</span>
            <span style="color: ${horse.coggins.status === 'Negative' ? 'var(--color-success)' : 'var(--color-error)'};">
              ${horse.coggins.status === 'Negative' ? '✓' : '✗'} ${horse.coggins.status} (${this.formatDate(horse.coggins.date)})
            </span>
          </div>
          ${horse.lastCheckIn ? `
          <div class="result-row">
            <span>Last Check-In:</span>
            <span>${horse.lastCheckIn.location} (${this.formatDate(horse.lastCheckIn.date)})</span>
          </div>
          ` : ''}
        </div>
        <button class="btn btn-success" onclick="app.approveEntry('${horse.name}', '${horse.certNumber}', 'Manual Entry', 'success')" style="width: 100%; margin-top: 24px; font-size: 18px; padding: 16px;">✓ Approve Entry</button>
        <button class="btn btn-secondary" onclick="app.startQuickVerification()" style="width: 100%; margin-top: 12px;">← Scan Another Horse</button>
      </div>
    `;
  },

  showVerificationResult(outcome) {
    const content = document.getElementById('verificationContent');

    if (outcome === 'success') {
      const horse = this.state.horses[Math.floor(Math.random() * this.state.horses.length)];
      content.innerHTML = `
        <div class="verification-result">
          <div class="result-icon success">✓</div>
          <div class="result-title" style="color: var(--color-success);">Identity Verified</div>
          <div class="result-confidence">Match Confidence: 98.7%</div>
          <div class="result-details">
            <div class="result-row">
              <span>Horse Name:</span>
              <span style="font-weight: 600;">${horse.name}</span>
            </div>
            <div class="result-row">
              <span>Certificate:</span>
              <span>${horse.certNumber}</span>
            </div>
            <div class="result-row">
              <span>Owner:</span>
              <span>${horse.currentOwner}</span>
            </div>
            <div class="result-row">
              <span>Health Status:</span>
              <span class="health-status ${this.getHealthStatusClass(horse.healthStatus)}" style="display: inline-flex;"><span class="health-dot"></span> ${this.getHealthStatusLabel(horse.healthStatus)}</span>
            </div>
            <div class="result-row">
              <span>Coggins Test:</span>
              <span style="color: var(--color-success);">✓ ${horse.coggins.status} (${this.formatDate(horse.coggins.date)})</span>
            </div>
            <div class="result-row">
              <span>Vaccinations:</span>
              <span style="color: var(--color-success);">✓ Current</span>
            </div>
            ${horse.lastCheckIn ? `
            <div class="result-row">
              <span>Last Check-In:</span>
              <span>${horse.lastCheckIn.location}</span>
            </div>
            ` : ''}
          </div>
          <button class="btn btn-success" onclick="app.approveEntry('${horse.name}', '${horse.certNumber}', 'Biometric Scan', 'success')" style="width: 100%; margin-top: 24px; font-size: 18px; padding: 16px;">✓ Approve Entry</button>
          <button class="btn btn-secondary" onclick="app.startQuickVerification()" style="width: 100%; margin-top: 12px;">← Scan Another Horse</button>
        </div>
      `;
    } else if (outcome === 'partial') {
      content.innerHTML = `
        <div class="verification-result">
          <div class="result-icon warning">⚠️</div>
          <div class="result-title" style="color: var(--color-warning);">Manual Review Required</div>
          <div class="result-confidence">Match Confidence: 92.3%</div>
          <div class="result-details">
            <div style="padding: 16px; background: rgba(var(--color-warning-rgb), 0.1); border-radius: var(--radius-base); margin-bottom: 16px;">
              <div style="font-weight: 600; margin-bottom: 8px;">Reasons for Manual Review:</div>
              <ul style="margin: 0; padding-left: 20px;">
                <li>Photo quality below optimal threshold</li>
                <li>Partial nose print match (92.3%)</li>
                <li>Recommend LipChip scan for confirmation</li>
              </ul>
            </div>
            <div class="result-row">
              <span>Possible Match:</span>
              <span>Midnight Runner</span>
            </div>
            <div class="result-row">
              <span>Certificate:</span>
              <span>AQHA-2025-000002</span>
            </div>
          </div>
          <div style="display: flex; gap: 12px; margin-top: 24px;">
            <button class="btn btn-warning" onclick="app.approveEntry('Midnight Runner', 'AQHA-2025-000002', 'Biometric Override', 'override')" style="flex: 1;">✓ Override & Approve</button>
            <button class="btn btn-danger" onclick="app.denyEntry()" style="flex: 1;">✗ Deny Entry</button>
          </div>
          <button class="btn btn-secondary" onclick="app.startQuickVerification()" style="width: 100%; margin-top: 12px;">← Try Different Method</button>
        </div>
      `;
    } else {
      content.innerHTML = `
        <div class="verification-result">
          <div class="result-icon error">✗</div>
          <div class="result-title" style="color: var(--color-error);">Verification Failed</div>
          <div class="result-confidence">Match Confidence: 67.2%</div>
          <div class="result-details">
            <div style="padding: 16px; background: rgba(var(--color-error-rgb), 0.1); border-radius: var(--radius-base); margin-bottom: 16px;">
              <div style="font-weight: 600; margin-bottom: 8px;">Failure Reasons:</div>
              <ul style="margin: 0; padding-left: 20px;">
                <li>No matching nose print in database</li>
                <li>Biometric baseline may not exist</li>
                <li>Horse not registered in system</li>
              </ul>
            </div>
          </div>
          <div style="display: flex; gap: 12px; margin-top: 24px;">
            <button class="btn btn-secondary" onclick="alert('Contact information sent to owner')" style="flex: 1;">📧 Contact Owner</button>
            <button class="btn btn-danger" onclick="app.denyEntry()" style="flex: 1;">✗ Deny Entry</button>
          </div>
          <button class="btn btn-secondary" onclick="app.startQuickVerification()" style="width: 100%; margin-top: 12px;">← Try Different Method</button>
        </div>
      `;
    }
  },

  approveEntry(horseName, certNumber, method, result) {
    this.state.checkedInHorses.push({ name: horseName, certNumber, method, result });
    if (this.state.selectedEvent) {
      this.state.selectedEvent.checkedIn++;

      // Update horse's last check-in location
      const horse = this.state.horses.find(h => h.certNumber === certNumber);
      if (horse) {
        horse.lastCheckIn = {
          location: this.state.selectedEvent.name,
          venue: `${this.state.selectedEvent.venue}, ${this.state.selectedEvent.location}`,
          date: new Date().toISOString().split('T')[0],
          time: new Date().toTimeString().split(' ')[0],
          method: method,
          verifiedBy: 'Current User'
        };
      }
    }
    alert(`✅ Entry Approved!\n\n${horseName} (${certNumber}) has been checked in.\nMethod: ${method}\nLocation: ${this.state.selectedEvent?.name || 'Event'}`);
    this.backToEventDashboard();
  },

  denyEntry() {
    alert('❌ Entry Denied\n\nHorse has been denied entry to the event.');
    this.backToEventDashboard();
  },

  backToEventDashboard() {
    document.getElementById('facilityDashboard').style.display = 'block';
    document.getElementById('verificationWorkflow').style.display = 'none';
    if (this.state.selectedEvent) {
      this.selectEvent(this.state.selectedEvent.id);
    }
  },

  // Public Verification
  verifyPublicCert() {
    const input = document.getElementById('publicCertInput');
    const certNumber = input.value.trim().toUpperCase();

    if (!certNumber) {
      alert('Please enter a certificate number');
      return;
    }

    const horse = this.state.horses.find(h => h.certNumber === certNumber);
    const result = document.getElementById('publicVerificationResult');

    if (!horse) {
      result.innerHTML = `
        <div style="background: var(--color-surface); border: 2px solid var(--color-error); border-radius: var(--radius-lg); padding: 32px; text-align: center;">
          <div style="font-size: 64px; margin-bottom: 16px;">❌</div>
          <h3 style="color: var(--color-error);">Certificate Not Found</h3>
          <p style="color: var(--color-text-secondary); margin-top: 8px;">The certificate number you entered does not exist in the registry.</p>
        </div>
      `;
      return;
    }

    const tempStatus = this.getTempStatus(horse);

    result.innerHTML = `
      <div style="background: var(--color-surface); border: 2px solid var(--color-success); border-radius: var(--radius-lg); padding: 32px;">
        <div style="text-align: center; margin-bottom: 32px;">
          <div style="font-size: 64px; margin-bottom: 16px;">✓</div>
          <h3 style="color: var(--color-success); margin-bottom: 8px;">Certificate Verified</h3>
          <div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(var(--color-success-rgb), 0.15); padding: 8px 16px; border-radius: var(--radius-full); color: var(--color-success); font-weight: 600;">
            🔗 Blockchain Verified
          </div>
        </div>

        <div style="background: var(--color-bg-1); border-radius: var(--radius-lg); padding: 24px; margin-bottom: 24px;">
          <h3 style="margin-bottom: 16px;">${horse.name}</h3>
          <div class="result-row">
            <span>Certificate Number:</span>
            <span style="font-family: monospace;">${horse.certNumber}</span>
          </div>
          <div class="result-row">
            <span>Microchip ID:</span>
            <span style="font-family: monospace;">${horse.microchipId}</span>
          </div>
          ${horse.lipchipId ? `
          <div class="result-row">
            <span>LipChip RFID:</span>
            <span class="lipchip-badge">${horse.lipchipId}</span>
          </div>
          ${horse.lipchipTemp ? `
          <div class="result-row">
            <span>Current Temperature:</span>
            <span class="${this.getTempStatusClass(tempStatus)}">${horse.lipchipTemp}°F (${this.getTempStatusLabel(tempStatus)})</span>
          </div>
          ` : ''}
          ` : ''}
          <div class="result-row">
            <span>Current Owner:</span>
            <span style="font-weight: 600;">${horse.currentOwner}</span>
          </div>
          <div class="result-row">
            <span>Breeder:</span>
            <span>${horse.breeder}</span>
          </div>
          <div class="result-row">
            <span>Birth Date:</span>
            <span>${this.formatDate(horse.birthDate)}</span>
          </div>
          <div class="result-row">
            <span>Color:</span>
            <span>${horse.color}</span>
          </div>
          <div class="result-row">
            <span>Health Status:</span>
            <span class="health-status ${this.getHealthStatusClass(horse.healthStatus)}" style="display: inline-flex;"><span class="health-dot"></span> ${this.getHealthStatusLabel(horse.healthStatus)}</span>
          </div>
        </div>

        <!-- Coggins & Health Summary -->
        <div style="background: var(--color-bg-1); border-radius: var(--radius-lg); padding: 24px; margin-bottom: 24px;">
          <h4 style="margin-bottom: 16px;">🧪 Coggins Test (EIA)</h4>
          <div class="result-row">
            <span>Status:</span>
            <span style="color: ${horse.coggins.status === 'Negative' ? 'var(--color-success)' : 'var(--color-error)'}; font-weight: 600;">
              ${horse.coggins.status === 'Negative' ? '✓' : '✗'} ${horse.coggins.status}
            </span>
          </div>
          <div class="result-row">
            <span>Test Date:</span>
            <span>${this.formatDate(horse.coggins.date)}</span>
          </div>
          <div class="result-row">
            <span>Laboratory:</span>
            <span>${horse.coggins.labName}</span>
          </div>
          <div class="result-row">
            <span>Accession #:</span>
            <span style="font-family: monospace;">${horse.coggins.accessionNumber}</span>
          </div>
        </div>

        <!-- Last Check-In -->
        ${horse.lastCheckIn ? `
        <div style="background: var(--color-bg-1); border-radius: var(--radius-lg); padding: 24px; margin-bottom: 24px;">
          <h4 style="margin-bottom: 16px;">📍 Last Check-In Location</h4>
          <div class="result-row">
            <span>Event:</span>
            <span style="font-weight: 600;">${horse.lastCheckIn.location}</span>
          </div>
          <div class="result-row">
            <span>Venue:</span>
            <span>${horse.lastCheckIn.venue}</span>
          </div>
          <div class="result-row">
            <span>Date & Time:</span>
            <span>${this.formatDate(horse.lastCheckIn.date)} at ${horse.lastCheckIn.time}</span>
          </div>
          <div class="result-row">
            <span>Verification Method:</span>
            <span class="method-badge">${horse.lastCheckIn.method}</span>
          </div>
        </div>
        ` : ''}

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px;">
          <div style="text-align: center; padding: 16px; background: var(--color-bg-3); border-radius: var(--radius-base);">
            <div style="font-size: 32px; margin-bottom: 8px;">✓</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">Blockchain Verified</div>
          </div>
          <div style="text-align: center; padding: 16px; background: var(--color-bg-3); border-radius: var(--radius-base);">
            <div style="font-size: 32px; margin-bottom: 8px;">🔬</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">Biometric ${horse.baselineCreated ? 'Created' : 'Pending'}</div>
          </div>
          <div style="text-align: center; padding: 16px; background: var(--color-bg-3); border-radius: var(--radius-base);">
            <div style="font-size: 32px; margin-bottom: 8px;">🛡️</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">No Duplicates</div>
          </div>
        </div>

        <h4 style="margin-bottom: 12px;">Ownership History</h4>
        <div class="timeline">
          <div class="timeline-item">
            <div class="timeline-marker">1</div>
            <div class="timeline-content">
              <div class="timeline-title">Original Registration</div>
              <div class="timeline-date">Owner: ${horse.breeder}</div>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker">📍</div>
            <div class="timeline-content">
              <div class="timeline-title">Current Owner</div>
              <div class="timeline-date">${horse.currentOwner}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  simulateQRScan() {
    document.getElementById('publicCertInput').value = 'AQHA-2025-000001';
    this.verifyPublicCert();
  },

  // Utility Functions
  formatDate(dateStr) {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  },

  getHealthStatusClass(status) {
    if (status === 'current') return 'current';
    if (status === 'expiring_soon') return 'expiring';
    if (status === 'expired') return 'expired';
    return 'expired';
  },

  getHealthStatusLabel(status) {
    if (status === 'current') return 'Current';
    if (status === 'expiring_soon') return 'Expiring Soon';
    if (status === 'expired') return 'Expired';
    return 'Unknown';
  },

  openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
  },

  closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
  }
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => app.init());
