// EquiChain Application
const app = {
  state: {
    currentRole: null,
    currentView: 'welcome',
    selectedHorse: null,
    selectedEvent: null,
    workflowStep: 1,
    uploadedPhotos: {},
    signatureSigned: false,
    horses: [
      {
        id: 1,
        name: "Princess Fortune",
        certNumber: "AQHA-2025-000001",
        microchipId: "985112345678901",
        birthDate: "2024-03-15",
        color: "Sorrel",
        markings: "Star on forehead",
        sire: "AQHA-2020-123456",
        dam: "AQHA-2019-654321",
        breeder: "John Smith",
        currentOwner: "John Smith",
        healthStatus: "current",
        baselineCreated: true,
        cogginsDate: "2025-09-15",
        cogginsStatus: "Negative",
        vaccinationsDate: "2025-08-01"
      },
      {
        id: 2,
        name: "Midnight Runner",
        certNumber: "AQHA-2025-000002",
        microchipId: "985112345678902",
        birthDate: "2024-01-20",
        color: "Black",
        markings: "White sock on right front",
        sire: "AQHA-2019-789012",
        dam: "AQHA-2018-345678",
        breeder: "Sarah Johnson",
        currentOwner: "Sarah Johnson",
        healthStatus: "expiring_soon",
        baselineCreated: true,
        cogginsDate: "2024-11-15",
        cogginsStatus: "Negative",
        vaccinationsDate: "2025-01-10"
      },
      {
        id: 3,
        name: "Golden Star",
        certNumber: "AQHA-2025-000003",
        microchipId: "985112345678903",
        birthDate: "2023-05-10",
        color: "Palomino",
        markings: "Blaze, two white socks",
        sire: "AQHA-2018-456789",
        dam: "AQHA-2017-890123",
        breeder: "Mike Davis",
        currentOwner: "Mike Davis",
        healthStatus: "expired",
        baselineCreated: false,
        cogginsDate: "2024-05-10",
        cogginsStatus: "Negative",
        vaccinationsDate: "2024-06-01"
      },
      {
        id: 4,
        name: "Thunder Bay",
        certNumber: "AQHA-2025-000004",
        microchipId: "985112345678904",
        birthDate: "2024-06-22",
        color: "Bay",
        markings: "No markings",
        sire: "AQHA-2021-234567",
        dam: "AQHA-2020-678901",
        breeder: "Lisa Brown",
        currentOwner: "Lisa Brown",
        healthStatus: "current",
        baselineCreated: true,
        cogginsDate: "2025-10-01",
        cogginsStatus: "Negative",
        vaccinationsDate: "2025-09-15"
      },
      {
        id: 5,
        name: "Silver Bullet",
        certNumber: "AQHA-2025-000005",
        microchipId: "985112345678905",
        birthDate: "2023-12-05",
        color: "Gray",
        markings: "Star and snip",
        sire: "AQHA-2019-345678",
        dam: "AQHA-2018-901234",
        breeder: "Tom Wilson",
        currentOwner: "Tom Wilson",
        healthStatus: "current",
        baselineCreated: true,
        cogginsDate: "2025-08-20",
        cogginsStatus: "Negative",
        vaccinationsDate: "2025-07-30"
      }
    ],
    events: [
      {
        id: 1,
        name: "AQHA World Championship Show",
        date: "2025-11-15",
        location: "Oklahoma City, OK",
        totalRegistered: 432,
        checkedIn: 187
      },
      {
        id: 2,
        name: "Regional Quarter Horse Show",
        date: "2025-11-10",
        location: "Fort Worth, TX",
        totalRegistered: 156,
        checkedIn: 156
      },
      {
        id: 3,
        name: "Youth World Championship",
        date: "2025-12-01",
        location: "Las Vegas, NV",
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
      { key: 'breeder', label: 'Breeder' },
      { key: 'vet', label: 'Veterinarian' },
      { key: 'facility', label: 'Facility' },
      { key: 'public', label: 'Public' }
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

  renderHorsesGrid() {
    const grid = document.getElementById('horsesGrid');
    const userHorses = this.state.horses.filter(h => h.currentOwner === 'John Smith' || h.breeder === 'John Smith');

    grid.innerHTML = userHorses.map(horse => `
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
              <span class="detail-label">Birth Date:</span>
              <span class="detail-value">${this.formatDate(horse.birthDate)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Coggins:</span>
              <span class="detail-value">${this.formatDate(horse.cogginsDate)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Baseline:</span>
              <span class="detail-value">${horse.baselineCreated ? '✓ Created' : '✗ Not Created'}</span>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  },

  viewHorseDetail(horseId) {
    const horse = this.state.horses.find(h => h.id === horseId);
    if (!horse) return;

    this.state.selectedHorse = horse;
    document.getElementById('breederDashboard').style.display = 'none';
    document.getElementById('horseDetail').style.display = 'block';

    const content = document.getElementById('horseDetailContent');
    content.innerHTML = `
      <div style="background: var(--color-surface); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 24px;">
          <div>
            <h2 style="margin-bottom: 8px;">${horse.name}</h2>
            <p style="color: var(--color-text-secondary); font-family: monospace;">${horse.certNumber}</p>
          </div>
          <div class="health-status ${this.getHealthStatusClass(horse.healthStatus)}">
            <span class="health-dot"></span>
            ${this.getHealthStatusLabel(horse.healthStatus)}
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 32px;">
          <div>
            <div class="detail-label">Microchip ID</div>
            <div class="detail-value" style="font-family: monospace;">${horse.microchipId}</div>
          </div>
          <div>
            <div class="detail-label">Birth Date</div>
            <div class="detail-value">${this.formatDate(horse.birthDate)}</div>
          </div>
          <div>
            <div class="detail-label">Color</div>
            <div class="detail-value">${horse.color}</div>
          </div>
          <div>
            <div class="detail-label">Markings</div>
            <div class="detail-value">${horse.markings}</div>
          </div>
          <div>
            <div class="detail-label">Sire</div>
            <div class="detail-value">${horse.sire}</div>
          </div>
          <div>
            <div class="detail-label">Dam</div>
            <div class="detail-value">${horse.dam}</div>
          </div>
        </div>

        <h3 style="margin-bottom: 16px;">Health Records Timeline</h3>
        <div class="timeline">
          <div class="timeline-item">
            <div class="timeline-marker">🩺</div>
            <div class="timeline-content">
              <div class="timeline-title">Coggins Test - ${horse.cogginsStatus}</div>
              <div class="timeline-date">${this.formatDate(horse.cogginsDate)}</div>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker">💉</div>
            <div class="timeline-content">
              <div class="timeline-title">Vaccinations Updated</div>
              <div class="timeline-date">${this.formatDate(horse.vaccinationsDate)}</div>
            </div>
          </div>
          ${horse.baselineCreated ? `
            <div class="timeline-item">
              <div class="timeline-marker">🔬</div>
              <div class="timeline-content">
                <div class="timeline-title">Biometric Baseline Created</div>
                <div class="timeline-date">Verified by Dr. Jane Smith</div>
              </div>
            </div>
          ` : ''}
        </div>

        <div style="margin-top: 32px;">
          <h3 style="margin-bottom: 16px;">Digital Certificate</h3>
          <div class="qr-code">📱</div>
          <div style="text-align: center; margin-top: 16px;">
            <button class="btn btn-primary" onclick="app.downloadCertificate()">📄 Download PDF Certificate</button>
          </div>
        </div>

        <div style="display: flex; gap: 12px; margin-top: 32px; justify-content: center;">
          <button class="btn btn-primary" onclick="app.showTransferModal(${horse.id})">↗️ Transfer Ownership</button>
          <button class="btn btn-secondary" onclick="app.viewBlockchainHistory(${horse.id})">🔗 Blockchain History</button>
        </div>
      </div>
    `;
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
      birthDate: formData.get('birthDate'),
      color: formData.get('color'),
      markings: formData.get('markings'),
      currentOwner: 'John Smith',
      breeder: 'John Smith',
      healthStatus: 'expired',
      baselineCreated: false,
      cogginsDate: '',
      cogginsStatus: 'Pending',
      vaccinationsDate: ''
    };

    this.state.horses.push(newHorse);
    this.closeModal('registerModal');
    this.renderHorsesGrid();
    alert(`✅ ${newHorse.name} successfully registered!\n\nCertificate: ${newHorse.certNumber}\nMicrochip: ${newHorse.microchipId}`);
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
    alert('📄 Downloading PDF certificate...\n\nIncludes:\n• Horse details\n• QR code for verification\n• Blockchain verification badge\n• Health status');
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
            <div style="font-size: 12px; color: var(--color-text-secondary);">AQHA-2025-000001 • Created Sep 15, 2025</div>
          </div>
          <div class="health-status current"><span class="health-dot"></span> Complete</div>
        </div>
        <div class="checkin-item">
          <div>
            <div style="font-weight: 600;">Thunder Bay</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">AQHA-2025-000004 • Created Oct 1, 2025</div>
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
      { num: 1, label: 'Microchip' },
      { num: 2, label: 'Photos' },
      { num: 3, label: 'Coggins' },
      { num: 4, label: 'Sign' },
      { num: 5, label: 'Submit' }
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
        <div style="max-width: 500px; margin: 0 auto;">
          <h3 style="margin-bottom: 16px;">Step 1: Enter Microchip ID</h3>
          <div class="form-group">
            <label class="form-label">Scan or Enter Microchip ID</label>
            <input type="text" id="microchipInput" class="form-control" placeholder="985112345678901" />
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
        <div style="max-width: 500px; margin: 0 auto;">
          <h3 style="margin-bottom: 16px;">Step 3: Enter Coggins Test Results</h3>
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
            <label class="form-label">Laboratory</label>
            <input type="text" class="form-control" value="State Veterinary Lab" />
          </div>
          <button class="btn btn-primary" onclick="app.nextStep()" style="width: 100%;">Continue →</button>
        </div>
      `;
    } else if (this.state.workflowStep === 4) {
      content.innerHTML = `
        <div style="max-width: 600px; margin: 0 auto;">
          <h3 style="margin-bottom: 16px;">Step 4: Digital Signature</h3>
          <p style="color: var(--color-text-secondary); margin-bottom: 16px;">Sign below to certify the accuracy of this biometric baseline.</p>
          <div class="signature-pad" onclick="app.signDocument()" id="signaturePad">
            ${this.state.signatureSigned ? '<div style="font-size: 48px;">✓</div><div>Signed by Dr. Jane Smith</div>' : '<div style="color: var(--color-text-secondary);">Click to sign</div>'}
          </div>
          <button class="btn btn-primary" onclick="app.nextStep()" style="width: 100%; margin-top: 24px;" ${!this.state.signatureSigned ? 'disabled' : ''}>Continue →</button>
        </div>
      `;
    } else if (this.state.workflowStep === 5) {
      content.innerHTML = `
        <div style="max-width: 600px; margin: 0 auto; text-align: center;">
          <h3 style="margin-bottom: 16px;">Step 5: Submit to Blockchain</h3>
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
              <span>Photos:</span>
              <span>4 angles validated ✓</span>
            </div>
            <div class="result-row">
              <span>Coggins Test:</span>
              <span>Negative (2025-11-01)</span>
            </div>
            <div class="result-row">
              <span>Signed By:</span>
              <span>Dr. Jane Smith</span>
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

    // Simulate upload with validation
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
        <p style="color: var(--color-text-secondary);">Creating immutable record</p>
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
              <span>2025-11-03 05:00:00 UTC</span>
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
              <div style="font-size: 12px; color: var(--color-text-secondary);">${horse.certNumber} • ${horse.result}</div>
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
      <div style="max-width: 600px; margin: 0 auto;">
        <div class="photo-upload" onclick="app.simulateNosePhotoUpload()" style="height: 300px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
          <div class="upload-icon" style="font-size: 64px;">📸</div>
          <div class="upload-label" style="font-size: 18px; margin-top: 16px;">Upload Horse Nose Photo</div>
          <div style="font-size: 14px; color: var(--color-text-secondary); margin-top: 8px;">or drag and drop</div>
        </div>
        <button class="btn btn-primary" onclick="app.simulateNosePhotoUpload()" style="width: 100%; margin-top: 24px;">📷 Simulate Photo Capture</button>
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

    // Randomly select outcome
    const outcomes = ['success', 'partial', 'failed'];
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];

    setTimeout(() => {
      this.showVerificationResult(outcome);
    }, 2000);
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
              <span class="health-status current" style="display: inline-flex;"><span class="health-dot"></span> Current</span>
            </div>
            <div class="result-row">
              <span>Coggins Test:</span>
              <span style="color: var(--color-success);">✓ Negative (${this.formatDate(horse.cogginsDate)})</span>
            </div>
            <div class="result-row">
              <span>Vaccinations:</span>
              <span style="color: var(--color-success);">✓ Current</span>
            </div>
          </div>
          <button class="btn btn-success" onclick="app.approveEntry('${horse.name}', '${horse.certNumber}', 'success')" style="width: 100%; margin-top: 24px; font-size: 18px; padding: 16px;">✓ Approve Entry</button>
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
                <li>Recommend additional verification</li>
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
            <button class="btn btn-warning" onclick="app.approveEntry('Midnight Runner', 'AQHA-2025-000002', 'override')" style="flex: 1;">✓ Override & Approve</button>
            <button class="btn btn-danger" onclick="app.denyEntry()" style="flex: 1;">✗ Deny Entry</button>
          </div>
          <button class="btn btn-secondary" onclick="app.startQuickVerification()" style="width: 100%; margin-top: 12px;">← Scan Another Horse</button>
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
          <button class="btn btn-secondary" onclick="app.startQuickVerification()" style="width: 100%; margin-top: 12px;">← Scan Another Horse</button>
        </div>
      `;
    }
  },

  approveEntry(horseName, certNumber, result) {
    this.state.checkedInHorses.push({ name: horseName, certNumber, result });
    if (this.state.selectedEvent) {
      this.state.selectedEvent.checkedIn++;
    }
    alert(`✅ Entry Approved!\n\n${horseName} (${certNumber}) has been checked in.`);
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
