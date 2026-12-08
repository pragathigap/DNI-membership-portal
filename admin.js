// Admin Portal — View Member ID Cards & All Submitted Data
const {
  fetchMembers,
  deleteMember,
  getDistrictCode,
  populateDistrictSelect,
  escapeHtml
} = window.DNI_PORTAL;

let cachedMembers = [];

const AUTH_KEY = 'dni_admin_logged_in';
const DEMO_USER = 'admin';
const DEMO_PASS = 'dni2026';

// Views
const adminLoginSection = document.getElementById('adminLoginSection');
const adminDashboardSection = document.getElementById('adminDashboardSection');
const logoutBtn = document.getElementById('logoutBtn');

// Login Form
const adminLoginForm = document.getElementById('adminLoginForm');
const adminUserInput = document.getElementById('adminUser');
const adminPassInput = document.getElementById('adminPass');
const loginError = document.getElementById('loginError');

// KPIs
const kpiTotalMembers = document.getElementById('kpiTotalMembers');
const kpiDistrictsCount = document.getElementById('kpiDistrictsCount');
const kpiBloodDonors = document.getElementById('kpiBloodDonors');
const kpiLatestId = document.getElementById('kpiLatestId');

// Filters & Table
const adminSearch = document.getElementById('adminSearch');
const adminDistrictFilter = document.getElementById('adminDistrictFilter');
const adminWingFilter = document.getElementById('adminWingFilter');
const adminTableBody = document.getElementById('adminTableBody');
const adminEmptyState = document.getElementById('adminEmptyState');
const exportCsvBtn = document.getElementById('exportCsvBtn');

// Detail Modal, SIR Form & Card
const memberDetailModal = document.getElementById('memberDetailModal');
const detailModalEyebrow = document.getElementById('detailModalEyebrow');
const detailModalTitle = document.getElementById('detailModalTitle');
const closeDetailModalBtn = document.getElementById('closeDetailModalBtn');

const sirFormView = document.getElementById('sirFormView');
const idCardView = document.getElementById('idCardView');
const sirMemberIdBadge = document.getElementById('sirMemberIdBadge');
const sirSubmittedDate = document.getElementById('sirSubmittedDate');
const sirPhotoImg = document.getElementById('sirPhotoImg');
const sirPhotoPlaceholder = document.getElementById('sirPhotoPlaceholder');
const sirSummaryGrid = document.getElementById('sirSummaryGrid');
const sirSectionsWrap = document.getElementById('sirSectionsWrap');
const printSirFormBtn = document.getElementById('printSirFormBtn');
const switchToCardBtn = document.getElementById('switchToCardBtn');
const backToSirBtn = document.getElementById('backToSirBtn');
const printMemberCardBtn = document.getElementById('printMemberCardBtn');

const cardDistrictBadge = document.getElementById('cardDistrictBadge');
const cardName = document.getElementById('cardName');
const cardWing = document.getElementById('cardWing');
const cardDistrict = document.getElementById('cardDistrict');
const cardBlood = document.getElementById('cardBlood');
const cardMobile = document.getElementById('cardMobile');
const cardId = document.getElementById('cardId');
const cardPhotoImg = document.getElementById('cardPhotoImg');
const cardPhotoPlaceholder = document.getElementById('cardPhotoPlaceholder');

const cardBackIdBadge = document.getElementById('cardBackIdBadge');
const cardBackGuardian = document.getElementById('cardBackGuardian');
const cardBackDob = document.getElementById('cardBackDob');
const cardBackDonor = document.getElementById('cardBackDonor');
const cardBackAddress = document.getElementById('cardBackAddress');

function setAuthState(isLoggedIn) {
  adminLoginSection.hidden = isLoggedIn;
  adminDashboardSection.hidden = !isLoggedIn;
  logoutBtn.hidden = !isLoggedIn;
  if (isLoggedIn) {
    renderDashboard();
  }
}

adminLoginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  loginError.textContent = '';
  const user = adminUserInput.value.trim();
  const pass = adminPassInput.value;

  if (user === DEMO_USER && pass === DEMO_PASS) {
    sessionStorage.setItem(AUTH_KEY, '1');
    setAuthState(true);
  } else {
    loginError.textContent = 'Invalid credentials. Use admin / dni2026.';
  }
});

logoutBtn.addEventListener('click', () => {
  sessionStorage.removeItem(AUTH_KEY);
  adminLoginForm.reset();
  setAuthState(false);
});

function updateKpis(members) {
  kpiTotalMembers.textContent = String(members.length);
  const uniqueDistricts = new Set(
    members.map((m) => m.districtCode || getDistrictCode(m.district)).filter((c) => c && c !== 'XXX')
  );
  kpiDistrictsCount.textContent = `${uniqueDistricts.size} / 49`;
  const donors = members.filter((m) => m.bloodDonor).length;
  kpiBloodDonors.textContent = String(donors);
  kpiLatestId.textContent = members.length ? members[0].id : '—';
}

const ROLE_ALIASES = {
  Thalaivar: ['Thalaivar', 'தலைவர்'],
  'Thunai Thalaivar': ['Thunai Thalaivar', 'துணைத் தலைவர்'],
  Seyalalar: ['Seyalalar', 'செயலாளர்'],
  'Thunai Seyalalar': ['Thunai Seyalalar', 'துணைச் செயலாளர்'],
  Urupinar: ['Urupinar', 'உறுப்பினர்']
};

function getFilteredMembers(membersList = cachedMembers) {
  const query = adminSearch.value.trim().toLowerCase();
  const distFilter = adminDistrictFilter.value;
  const wingFilter = adminWingFilter.value;
  const distFilterCode = distFilter ? getDistrictCode(distFilter) : '';

  return membersList.filter((m) => {
    const matchesDistrict =
      !distFilter ||
      m.district === distFilter ||
      (distFilterCode !== 'XXX' && m.districtCode === distFilterCode);

    const roleAliases = ROLE_ALIASES[wingFilter];
    const matchesWing =
      !wingFilter ||
      m.wing === wingFilter ||
      (roleAliases && roleAliases.includes(m.wing));

    const matchesQuery =
      !query ||
      (m.fullName || '').toLowerCase().includes(query) ||
      (m.id || '').toLowerCase().includes(query) ||
      (m.mobile || '').includes(query) ||
      (m.padhavi || '').toLowerCase().includes(query) ||
      (m.padhaviArea || '').toLowerCase().includes(query);
    return matchesDistrict && matchesWing && matchesQuery;
  });
}

async function renderDashboard() {
  cachedMembers = await fetchMembers();
  updateKpis(cachedMembers);

  const filtered = getFilteredMembers(cachedMembers);
  adminTableBody.innerHTML = '';

  if (filtered.length === 0) {
    adminEmptyState.hidden = false;
    return;
  }

  adminEmptyState.hidden = true;
  filtered.forEach((m) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${escapeHtml(m.id)}</strong></td>
      <td>${escapeHtml(m.fullName)}</td>
      <td>${escapeHtml(m.district)}</td>
      <td>${escapeHtml(m.padhavi || '—')}${m.padhaviArea ? ` (${escapeHtml(m.padhaviArea)})` : ''}</td>
      <td>${escapeHtml(m.wing)}</td>
      <td><span class="blood-tag">${escapeHtml(m.bloodGroup)}</span></td>
      <td>+91 ${escapeHtml(m.mobile)}</td>
      <td class="table-actions">
        <button type="button" class="btn btn-outline-red btn-xs view-sir-btn" data-id="${escapeHtml(m.id)}">
          View SIR Form
        </button>
        <button type="button" class="btn btn-ghost btn-xs delete-btn" data-id="${escapeHtml(m.id)}">
          Delete
        </button>
      </td>
    `;
    adminTableBody.appendChild(tr);
  });
}

function formatFrontTitle(member) {
  const padhavi = (member.padhavi || '').trim();
  const area = (member.padhaviArea || '').trim();
  const wing = (member.wing || '').trim();

  if (!padhavi || padhavi === 'மாவட்ட நிர்வாகி' || padhavi.startsWith('Mavatta Nirvagi')) {
    return wing || padhavi;
  }

  // Strip "நிர்வாகி" from Padhavi (e.g. "நகர நிர்வாகி" -> "நகர", "இளைஞர் அணி நிர்வாகி" -> "இளைஞர் அணி")
  const padhaviBase = padhavi
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s*நிர்வாகி$/u, '')
    .replace(/\s*Nirvagi$/i, '')
    .trim();

  // Strip leading "மாவட்டத் / மாவட்டச் / மாவட்ட" from Poruppu when a non-district Padhavi is chosen
  const shortWing = wing
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/^மாவட்ட[த்|ச்]?\s+/u, '')
    .replace(/^Mavatta\s+/i, '')
    .trim();

  // If area is like "தொகுதி - மயிலாப்பூர்", format as "மயிலாப்பூர் தொகுதி"
  let formattedArea = area;
  if (area.includes(' - ')) {
    const [unitPart, namePart] = area.split(' - ').map((s) => s.trim());
    formattedArea = `${namePart} ${unitPart}`.trim();
  }

  return [formattedArea, padhaviBase, shortWing].filter(Boolean).join(' ');
}

function switchModalView(view) {
  const showCard = view === 'card';
  sirFormView.hidden = showCard;
  idCardView.hidden = !showCard;
  detailModalEyebrow.hidden = showCard;
  detailModalEyebrow.textContent = showCard ? '' : 'Official Member Record';
  detailModalTitle.textContent = showCard ? 'MEMBERSHIP ID CARD' : 'Urupinar SIR Form';
  detailModalTitle.classList.toggle('modal-title-highlight', showCard);
}

function buildSirPart(title, fields) {
  const fieldsHtml = fields
    .map(
      ([label, val, isFull]) => `
      <div class="sir-field${isFull ? ' full' : ''}">
        <label>${escapeHtml(label)}</label>
        <span>${escapeHtml(val || '—')}</span>
      </div>
    `
    )
    .join('');
  return `
    <div class="sir-part">
      <div class="sir-part-title">${escapeHtml(title)}</div>
      <div class="sir-part-grid">${fieldsHtml}</div>
    </div>
  `;
}

function openMemberDetail(memberId, initialView = 'sir') {
  const member = cachedMembers.find((m) => m.id === memberId);
  if (!member) return;

  const code = member.districtCode || getDistrictCode(member.district);
  const submittedDate = member.createdAt
    ? new Date(member.createdAt).toLocaleString()
    : '—';

  // Populate ID Card (Front & Back) in member's chosen language
  const isTa = member.language === 'ta';
  const setTxt = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };

  setTxt('cardFrontOrg', isTa ? 'தனுஷ் நற்பணி இயக்கம்' : 'DHANUSH NARPANI IYAKKAM');
  setTxt('cardFrontSub', isTa ? 'உறுப்பினர் அட்டை' : 'MEMBERSHIP CARD');
  setTxt('cardLblDistrict', isTa ? 'மாவட்டம்' : 'District');
  setTxt('cardLblBlood', isTa ? 'இரத்த வகை' : 'Blood Group');
  setTxt('cardLblMobile', isTa ? 'கைபேசி எண்' : 'Mobile');
  setTxt('cardLblId', isTa ? 'உறுப்பினர் எண்' : 'Member ID');

  setTxt('cardBackOrg', isTa ? 'தனுஷ் நற்பணி இயக்கம்' : 'DHANUSH NARPANI IYAKKAM');
  setTxt('cardBackSub', isTa ? 'உறுப்பினர் அட்டை' : 'MEMBERSHIP CARD');
  setTxt('cardLblGuardian', isTa ? 'தந்தை / துணைவர் பெயர்' : "Father's / Spouse's Name");
  setTxt('cardLblDob', isTa ? 'பிறந்த தேதி' : 'Date of Birth');
  setTxt('cardLblDonor', isTa ? 'இரத்த தானம்' : 'Blood Donor');
  setTxt('cardLblAddress', isTa ? 'வீட்டு முகவரி' : 'Residential Address');
  const noteEl = document.getElementById('cardBackNote');
  if (noteEl) {
    noteEl.innerHTML = isTa
      ? 'எண்ணம் போல் வாழ்க்கை !<br>எண்ணம் போல் தான் வாழ்க்கை ...'
      : 'Ennam pol valkai !<br>Ennam pol dhan valkai ...';
  }
  setTxt('cardSignLabel', isTa ? 'அங்கீகரிக்கப்பட்ட கையொப்பம்' : 'Authorized Signatory');

  cardDistrictBadge.textContent = `TN • ${code}`;
  cardName.textContent = member.fullName;
  const frontPadhaviEl = document.getElementById('cardFrontPadhavi');
  if (frontPadhaviEl) {
    frontPadhaviEl.textContent = '';
    frontPadhaviEl.hidden = true;
  }
  cardWing.textContent = formatFrontTitle(member);
  cardDistrict.textContent = member.district;
  cardBlood.textContent = member.bloodGroup;
  cardMobile.textContent = `+91 ${member.mobile}`;
  cardId.textContent = member.id;

  if (cardBackIdBadge) cardBackIdBadge.textContent = member.id;
  if (cardBackGuardian) cardBackGuardian.textContent = member.guardianName || '—';
  if (cardBackDob) cardBackDob.textContent = member.dob || '—';
  if (cardBackDonor) {
    cardBackDonor.textContent = member.bloodDonor ? (isTa ? 'ஆம்' : 'Yes') : (isTa ? 'இல்லை' : 'No');
  }
  if (cardBackAddress) {
    const housePart = member.houseNo ? `${member.houseNo}, ` : '';
    cardBackAddress.textContent = `${housePart}${member.address || ''}${member.pincode ? ` - ${member.pincode}` : ''}`;
  }

  if (member.photo) {
    cardPhotoImg.src = member.photo;
    cardPhotoImg.hidden = false;
    cardPhotoPlaceholder.hidden = true;
    sirPhotoImg.src = member.photo;
    sirPhotoImg.hidden = false;
    sirPhotoPlaceholder.hidden = true;
  } else {
    cardPhotoImg.hidden = true;
    cardPhotoImg.removeAttribute('src');
    cardPhotoPlaceholder.hidden = false;
    sirPhotoImg.hidden = true;
    sirPhotoImg.removeAttribute('src');
    sirPhotoPlaceholder.hidden = false;
  }

  // Populate SIR Form in the member's chosen language
  sirMemberIdBadge.textContent = member.id;
  sirSubmittedDate.textContent = isTa
    ? `சமர்ப்பிக்கப்பட்டது: ${submittedDate} (தமிழ்)`
    : `Submitted: ${submittedDate} (English)`;

  sirSummaryGrid.innerHTML = [
    [isTa ? 'விண்ணப்பதாரர் பெயர்' : 'Applicant Name', member.fullName],
    [isTa ? 'பொறுப்பு / பிரிவு' : 'Role / Wing', member.wing],
    [isTa ? 'மாவட்டம்' : 'District', `${member.district} (${code})`],
    [isTa ? 'கைபேசி எண்' : 'Mobile Number', `+91 ${member.mobile}`]
  ]
    .map(
      ([label, val]) => `
      <div class="sir-field">
        <label>${escapeHtml(label)}</label>
        <span>${escapeHtml(val || '—')}</span>
      </div>
    `
    )
    .join('');

  sirSectionsWrap.innerHTML =
    buildSirPart(
      isTa ? 'பகுதி A — மாவட்டம் & பதவி விவரங்கள்' : 'Part A — District & Padhavi Details',
      [
        [isTa ? 'மாவட்டம்' : 'District', `${member.district} (${code})`],
        [isTa ? 'பதவி' : 'Padhavi', member.padhavi || '—'],
        [isTa ? 'பகுதி / நகரம் / ஒன்றியம் / கிளை' : 'Area / Unit Name', member.padhaviArea || '—'],
        [isTa ? 'வீட்டு எண்' : 'House No. / Door No.', member.houseNo || '—'],
        [
          isTa ? 'வீட்டு முகவரி & அஞ்சல் குறியீடு' : 'Residential Address',
          `${member.address}, ${isTa ? 'அஞ்சல் குறியீடு' : 'Pincode'}: ${member.pincode}`,
          true
        ]
      ]
    ) +
    buildSirPart(
      isTa ? 'பகுதி B — தனிப்பட்ட & அடையாள விவரங்கள்' : 'Part B — Personal & Identity Details',
      [
        [isTa ? 'முழுப் பெயர்' : 'Full Name', member.fullName],
        [isTa ? 'தந்தை / துணைவர் பெயர்' : "Father's / Spouse's Name", member.guardianName],
        [isTa ? 'பிறந்த தேதி' : 'Date of Birth', member.dob],
        [isTa ? 'பாலினம்' : 'Gender', member.gender],
        [isTa ? 'இரத்த வகை' : 'Blood Group', member.bloodGroup],
        [isTa ? 'ஆதார் எண்' : 'Aadhaar Number', member.aadhaar || '—'],
        [
          isTa ? 'அவசர இரத்த தானம்' : 'Emergency Blood Donor',
          member.bloodDonor ? (isTa ? 'ஆம்' : 'Yes') : (isTa ? 'இல்லை' : 'No')
        ]
      ]
    ) +
    buildSirPart(
      isTa ? 'பகுதி C — தொடர்பு & பொறுப்பு விவரங்கள்' : 'Part C — Contact & Role Details',
      [
        [isTa ? 'கைபேசி எண்' : 'Mobile Number', `+91 ${member.mobile}`],
        [isTa ? 'வாட்ஸ்அப் எண்' : 'WhatsApp Number', `+91 ${member.whatsapp || member.mobile}`],
        [isTa ? 'மின்னஞ்சல்' : 'Email Address', member.email || '—'],
        [isTa ? 'பொறுப்பு / பிரிவு' : 'Assigned Role / Wing', member.wing]
      ]
    );

  switchModalView(initialView);
  memberDetailModal.hidden = false;
}

adminTableBody.addEventListener('click', async (e) => {
  const sirBtn = e.target.closest('.view-sir-btn');
  if (sirBtn) {
    openMemberDetail(sirBtn.dataset.id, 'sir');
    return;
  }

  const cardBtn = e.target.closest('.view-card-btn');
  if (cardBtn) {
    openMemberDetail(cardBtn.dataset.id, 'card');
    return;
  }

  const delBtn = e.target.closest('.delete-btn');
  if (delBtn) {
    const id = delBtn.dataset.id;
    if (confirm(`Delete Urupinar record ${id}?`)) {
      await deleteMember(id);
      renderDashboard();
    }
  }
});

exportCsvBtn.addEventListener('click', () => {
  const members = getFilteredMembers();
  if (!members.length) {
    alert('No records to export.');
    return;
  }

  const headers = [
    'Member ID',
    'Language',
    'Full Name',
    'Guardian Name',
    'DOB',
    'Gender',
    'Blood Group',
    'Aadhaar Number',
    'Blood Donor',
    'District',
    'Padhavi',
    'Area Name',
    'House No',
    'Address',
    'Pincode',
    'Mobile',
    'WhatsApp',
    'Email',
    'Wing',
    'Submitted At'
  ];

  const csvRows = [
    headers.join(','),
    ...members.map((m) =>
      [
        m.id,
        m.language || 'ta',
        m.fullName,
        m.guardianName,
        m.dob,
        m.gender,
        m.bloodGroup,
        m.aadhaar || '',
        m.bloodDonor ? 'Yes' : 'No',
        m.district,
        m.padhavi || '',
        m.padhaviArea || '',
        m.houseNo || '',
        m.address,
        m.pincode,
        m.mobile,
        m.whatsapp || m.mobile,
        m.email || '',
        m.wing,
        m.createdAt || ''
      ]
        .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
        .join(',')
    )
  ];

  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'dni-urupinar-members.csv';
  a.click();
  URL.revokeObjectURL(url);
});

[adminSearch, adminDistrictFilter, adminWingFilter].forEach((el) => {
  el.addEventListener('input', renderDashboard);
  el.addEventListener('change', renderDashboard);
});

closeDetailModalBtn.addEventListener('click', () => {
  memberDetailModal.hidden = true;
});

switchToCardBtn.addEventListener('click', () => switchModalView('card'));
backToSirBtn.addEventListener('click', () => switchModalView('sir'));

printSirFormBtn.addEventListener('click', () => {
  document.body.classList.add('printing-sir');
  window.print();
  document.body.classList.remove('printing-sir');
});

printMemberCardBtn.addEventListener('click', () => {
  document.body.classList.remove('printing-sir');
  window.print();
});

memberDetailModal.addEventListener('click', (e) => {
  if (e.target === memberDetailModal) {
    memberDetailModal.hidden = true;
  }
});

// 3D Tilt & Specular Sheen on ID Cards
function initCard3DTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.id-card-pair .id-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;
      const rotateY = ((x / rect.width) - 0.5) * 14;
      const rotateX = (0.5 - (y / rect.height)) * 14;

      card.style.setProperty('--mx', `${px}%`);
      card.style.setProperty('--my', `${py}%`);
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    });
  });
}

// Initialize
populateDistrictSelect(adminDistrictFilter, false);
setAuthState(sessionStorage.getItem(AUTH_KEY) === '1');
initCard3DTilt();
