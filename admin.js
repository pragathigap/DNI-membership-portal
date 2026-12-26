// Admin Portal — View Member ID Cards & All Submitted Data
const {
  fetchMembers,
  fetchMemberById,
  updateMember,
  deleteMember,
  getDistrictCode,
  populateDistrictSelect,
  escapeHtml
} = window.DNI_PORTAL;

let cachedMembers = [];
const memberPhotoCache = new Map();
let currentDetailMemberId = null;
let editPendingPhoto = undefined;

const _admPathInit = window.location.pathname.toLowerCase();
const _admState = _admPathInit.includes('admin-mumbai')
  ? 'mumbai'
  : _admPathInit.includes('admin-kerala')
  ? 'kerala'
  : _admPathInit.includes('admin-andhra')
  ? 'andhra'
  : 'tamilnadu';
const AUTH_KEY = `dni_admin_logged_in_${_admState}`;
const API_BASE_ADMIN =
  window.location.port === '8080'
    ? ''
    : (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:8080'
    : '';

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
const cardBackState = document.getElementById('cardBackState');
const cardLblState = document.getElementById('cardLblState');
const cardBackAddress = document.getElementById('cardBackAddress');

const DISTRICT_AUTH_KEY = `dni_admin_district_scope_${_admState}`;
const OTHER_ADMIN_DISTRICT_LOGINS = {
  "mumbai": {
    "dni_mh_01": {
      "pass": "Tu39RrQ45qc%",
      "district": "Ahmednagar (Ahilyanagar)"
    },
    "dni_mh_02": {
      "pass": "P#j$2Nk5eDFh",
      "district": "Akola"
    },
    "dni_mh_03": {
      "pass": "BV9&7XoQ6ob$",
      "district": "Amravati"
    },
    "dni_mh_04": {
      "pass": "Cu42X%Mo#eTL",
      "district": "Aurangabad (Chhatrapati Sambhajinagar)"
    },
    "dni_mh_05": {
      "pass": "PMpBr%7Q%7WY",
      "district": "Beed"
    },
    "dni_mh_06": {
      "pass": "&P@o9z2roSHv",
      "district": "Bhandara"
    },
    "dni_mh_07": {
      "pass": "6e$Ao9$7gBu4",
      "district": "Buldhana"
    },
    "dni_mh_08": {
      "pass": "DJKv@f5M32Jd",
      "district": "Chandrapur"
    },
    "dni_mh_09": {
      "pass": "v%R9@ef%KQm6",
      "district": "Dhule"
    },
    "dni_mh_10": {
      "pass": "fzsLL9ff5UJ*",
      "district": "Gadchiroli"
    },
    "dni_mh_11": {
      "pass": "F56@waVKPk$g",
      "district": "Gondia"
    },
    "dni_mh_12": {
      "pass": "8kMv9aoN#5EF",
      "district": "Hingoli"
    },
    "dni_mh_13": {
      "pass": "3SFU5ea6#zxX",
      "district": "Jalgaon"
    },
    "dni_mh_14": {
      "pass": "o9kBEw9BssM$",
      "district": "Jalna"
    },
    "dni_mh_15": {
      "pass": "38u@ZsVYd7bU",
      "district": "Kolhapur"
    },
    "dni_mh_16": {
      "pass": "dU9BU9%gE@5#",
      "district": "Latur"
    },
    "dni_mh_17": {
      "pass": "FJ9Brw&RZ5Sa",
      "district": "Mumbai City"
    },
    "dni_mh_18": {
      "pass": "X5L@%G$Zq2Qh",
      "district": "Mumbai Suburban"
    },
    "dni_mh_19": {
      "pass": "Bw8G9C@82mrV",
      "district": "Nagpur"
    },
    "dni_mh_20": {
      "pass": "e6F8&Apu#J6N",
      "district": "Nanded"
    },
    "dni_mh_21": {
      "pass": "5V655pohdGT@",
      "district": "Nandurbar"
    },
    "dni_mh_22": {
      "pass": "6EAANan&zv49",
      "district": "Nashik"
    },
    "dni_mh_23": {
      "pass": "7L3KxT3$xDZW",
      "district": "Osmanabad (Dharashiv)"
    },
    "dni_mh_24": {
      "pass": "T7rmbbfpRY$9",
      "district": "Palghar"
    },
    "dni_mh_25": {
      "pass": "sxRf4*E2whMy",
      "district": "Parbhani"
    },
    "dni_mh_26": {
      "pass": "@ey4bJ9BVBce",
      "district": "Pune"
    },
    "dni_mh_27": {
      "pass": "XTwE*dwU7RV3",
      "district": "Raigad"
    },
    "dni_mh_28": {
      "pass": "xh4gGxCoa3#A",
      "district": "Ratnagiri"
    },
    "dni_mh_29": {
      "pass": "n65M&K2oGxH4",
      "district": "Sangli"
    },
    "dni_mh_30": {
      "pass": "7E*#6t4yfsQS",
      "district": "Satara"
    },
    "dni_mh_31": {
      "pass": "#pkRyT4HTw4c",
      "district": "Sindhudurg"
    },
    "dni_mh_32": {
      "pass": "t8jp&KR2mQCN",
      "district": "Solapur"
    },
    "dni_mh_33": {
      "pass": "gyrpK%9cMo5Q",
      "district": "Thane"
    },
    "dni_mh_34": {
      "pass": "v8aZC8fM%Dky",
      "district": "Wardha"
    },
    "dni_mh_35": {
      "pass": "3&ii3yG9g$yV",
      "district": "Washim"
    },
    "dni_mh_36": {
      "pass": "vZ45Rycwze&y",
      "district": "Yavatmal"
    }
  },
  "kerala": {
    "dni_kl_01": {
      "pass": "7jXTpE%w7M5e",
      "district": "Alappuzha"
    },
    "dni_kl_02": {
      "pass": "WZ9Swv2jkV#p",
      "district": "Ernakulam"
    },
    "dni_kl_03": {
      "pass": "V#dQn2zQ7aw9",
      "district": "Idukki"
    },
    "dni_kl_04": {
      "pass": "@L7g77EbVMjj",
      "district": "Kannur"
    },
    "dni_kl_05": {
      "pass": "fv6&Qu5@&Xi$",
      "district": "Kasaragod"
    },
    "dni_kl_06": {
      "pass": "jEHmZq@x%j77",
      "district": "Kollam"
    },
    "dni_kl_07": {
      "pass": "y$7%cqJPqD9&",
      "district": "Kottayam"
    },
    "dni_kl_08": {
      "pass": "ZU69aTbxq#HG",
      "district": "Kozhikode"
    },
    "dni_kl_09": {
      "pass": "9k2Bir44&wCn",
      "district": "Malappuram"
    },
    "dni_kl_10": {
      "pass": "X%2uHSvoZAp7",
      "district": "Palakkad"
    },
    "dni_kl_11": {
      "pass": "ux42Up7GF7*X",
      "district": "Pathanamthitta"
    },
    "dni_kl_12": {
      "pass": "@PNH36@5ewyy",
      "district": "Thiruvananthapuram"
    },
    "dni_kl_13": {
      "pass": "M$cE&5&Gd6$i",
      "district": "Thrissur"
    },
    "dni_kl_14": {
      "pass": "56rpaKnEEp%J",
      "district": "Wayanad"
    }
  },
  "andhra": {
    "dni_ap_01": {
      "pass": "*7BHWiSHmfq9",
      "district": "Alluri Sitharama Raju"
    },
    "dni_ap_02": {
      "pass": "A27%9rRrkL#p",
      "district": "Anakapalli"
    },
    "dni_ap_03": {
      "pass": "TFbD7&8o6gAj",
      "district": "Ananthapuramu"
    },
    "dni_ap_04": {
      "pass": "TjPP69v*ssH2",
      "district": "Annamayya"
    },
    "dni_ap_05": {
      "pass": "@*Q6BhoEkN4#",
      "district": "Bapatla"
    },
    "dni_ap_06": {
      "pass": "E*%oy323T8cg",
      "district": "Chittoor"
    },
    "dni_ap_07": {
      "pass": "&7L8Cx8SHpae",
      "district": "Dr. B.R. Ambedkar Konaseema"
    },
    "dni_ap_08": {
      "pass": "7*mKonm48zNA",
      "district": "East Godavari"
    },
    "dni_ap_09": {
      "pass": "Y7TQ3TCwrt@w",
      "district": "Eluru"
    },
    "dni_ap_10": {
      "pass": "Muka4en9rRC$",
      "district": "Guntur"
    },
    "dni_ap_11": {
      "pass": "m44G%doAHSuD",
      "district": "Kakinada"
    },
    "dni_ap_12": {
      "pass": "p9vc72vX$Q6S",
      "district": "Krishna"
    },
    "dni_ap_13": {
      "pass": "&q94kZ4Ujwg*",
      "district": "Kurnool"
    },
    "dni_ap_14": {
      "pass": "e7oHD*2KaEK5",
      "district": "Nandyal"
    },
    "dni_ap_15": {
      "pass": "9QhwHrTSTf%2",
      "district": "NTR"
    },
    "dni_ap_16": {
      "pass": "s5KH6Qyqu#X#",
      "district": "Palnadu"
    },
    "dni_ap_17": {
      "pass": "AhT6#Ek7f2JA",
      "district": "Parvathipuram Manyam"
    },
    "dni_ap_18": {
      "pass": "iGLmw9G8%V3o",
      "district": "Prakasam"
    },
    "dni_ap_19": {
      "pass": "Z%8nq9&W3&Lh",
      "district": "Sri Potti Sriramulu Nellore"
    },
    "dni_ap_20": {
      "pass": "9Gx&vo79@6Uz",
      "district": "Sri Sathya Sai"
    },
    "dni_ap_21": {
      "pass": "%Lonc7Qj%43Z",
      "district": "Srikakulam"
    },
    "dni_ap_22": {
      "pass": "iTAYGymcg9$5",
      "district": "Tirupati"
    },
    "dni_ap_23": {
      "pass": "dMbwK2WiaU#2",
      "district": "Visakhapatnam"
    },
    "dni_ap_24": {
      "pass": "o&5C%qAbK3@2",
      "district": "Vizianagaram"
    },
    "dni_ap_25": {
      "pass": "VhRJsm@&j23n",
      "district": "West Godavari"
    },
    "dni_ap_26": {
      "pass": "dYbP2uNM7F$b",
      "district": "YSR Kadapa"
    }
  }
};

const DISTRICT_LOGINS = {
    "dni_sch": { pass: "5VPyu$iQjX8N", district: "South Chennai", code: "SCH" },
    "dni_sce": { pass: "w8@rGFxL3TdA", district: "South Chennai East", code: "SCE" },
    "dni_cch": { pass: "mbQ63f$J6zni", district: "Central Chennai", code: "CCH" },
    "dni_vch": { pass: "8o7hVhRmYJ4$", district: "Vadachennai", code: "VCH" },
    "dni_vcw": { pass: "@x23Y3gpqxKb", district: "Vadachennai west", code: "VCW" },
    "dni_tls": { pass: "q6aEykDE*8aD", district: "Thiruvallur South", code: "TLS" },
    "dni_tlw": { pass: "y@gQ3K6QsBY*", district: "Thiruvallur West", code: "TLW" },
    "dni_cgl": { pass: "5gW6q*yDpZHS", district: "Chengalpat", code: "CGL" },
    "dni_cpn": { pass: "Kn99aH$E78Mu", district: "Chennai Puranagar", code: "CPN" },
    "dni_kpm": { pass: "Xb8@B9nBLY&3", district: "Kanjipuram", code: "KPM" },
    "dni_cud": { pass: "@NswttkJ8299", district: "Cuddalore", code: "CUD" },
    "dni_cbe": { pass: "o*JT27yscSVP", district: "Coimbatore", code: "CBE" },
    "dni_cbs": { pass: "Vx*n9DH8aBGk", district: "Coimbatore South", code: "CBS" },
    "dni_vlr": { pass: "VLw*@s3D6AvV", district: "Vellore", code: "VLR" },
    "dni_tpt": { pass: "U*38Reqc8bAi", district: "Tirupaththur", code: "TPT" },
    "dni_rpt": { pass: "w28&6j3tVL6@", district: "Ranipettai", code: "RPT" },
    "dni_thn": { pass: "T$MNxbn*5h9r", district: "Theni", code: "THN" },
    "dni_vpm": { pass: "4fMJyZf8%XNB", district: "Viluppuram", code: "VPM" },
    "dni_pdy": { pass: "UK25%jyGCyw5", district: "Pudhucherry", code: "PDY" },
    "dni_pbl": { pass: "a6a2N%@dM#L3", district: "Perambalur", code: "PBL" },
    "dni_try": { pass: "g26$B3Ws7bGi", district: "Trichy", code: "TRY" },
    "dni_tnj": { pass: "7n*F2G#@iSxa", district: "Thanjavur", code: "TNJ" },
    "dni_krr": { pass: "%75KEkhC@zB8", district: "Karur", code: "KRR" },
    "dni_nme": { pass: "by5d@Viq2i4W", district: "Namakkal east", code: "NME" },
    "dni_nmw": { pass: "wL74JeURv3&9", district: "Namakkal west/kumarapalayam", code: "NMW" },
    "dni_dmp": { pass: "FxQj7iT6pf*R", district: "Dharmapuri", code: "DMP" },
    "dni_kri": { pass: "r9hhMv2x#5H%", district: "Krishnagiri", code: "KRI" },
    "dni_hsr": { pass: "iy7HEvz9r8&Y", district: "Hosur", code: "HSR" },
    "dni_sle": { pass: "Nw4&4rFdU6m$", district: "Salem East", code: "SLE" },
    "dni_slw": { pass: "P&K73iRqTMvg", district: "Salem West", code: "SLW" },
    "dni_erd": { pass: "a*dQ4Sa6&4ny", district: "Erode", code: "ERD" },
    "dni_dgl": { pass: "sk6hG7cYF4&#", district: "Dindigul", code: "DGL" },
    "dni_mdu": { pass: "Evxyu7eY8f4&", district: "Madurai", code: "MDU" },
    "dni_kkm": { pass: "6g643Hwk#H4R", district: "Kanyakumari/Nagarkovil", code: "KKM" },
    "dni_ngp": { pass: "ZF*9Hw4Fdi3%", district: "Nagapatinam", code: "NGP" },
    "dni_myd": { pass: "*4MDK5riuAp5", district: "Mayiladudurai", code: "MYD" },
    "dni_pdk": { pass: "iSV@63fJTwa8", district: "Pudhukottai", code: "PDK" },
    "dni_vns": { pass: "nDT*27No4ug5", district: "Viruthunagar South/Sivakasi", code: "VNS" },
    "dni_vnn": { pass: "P8@NXmwok646", district: "Viruthunagar North", code: "VNN" },
    "dni_svg": { pass: "n#N534jCwysv", district: "Sivagangai/Karaikudi", code: "SVG" },
    "dni_tvl": { pass: "*99Qt&JFGfLv", district: "Thirunalveli", code: "TVL" },
    "dni_ttk": { pass: "47hB8eTqjUU*", district: "Thoothukudi", code: "TTK" },
    "dni_rmd": { pass: "V$TMM4xNf&n2", district: "Ramanadhapuram", code: "RMD" },
    "dni_tpr": { pass: "f59TNsiU%3qJ", district: "Thiruppur", code: "TPR" },
    "dni_tps": { pass: "FAo%AEiog54c", district: "Thiruppur South", code: "TPS" },
    "dni_tvm": { pass: "PpTy5A*6V*3W", district: "Thiruvannamalai", code: "TVM" },
    "dni_tvr": { pass: "9C*@2fknoVRb", district: "Thiruvarur", code: "TVR" },
    "dni_klk": { pass: "DC2q4@qeAgND", district: "Kallakurichi", code: "KLK" },
    "dni_ary": { pass: "#dKrf7Ru5kRF", district: "Ariyalur", code: "ARY" },
    "dni_tnk": { pass: "Tnk#2026!Dni50", district: "Tenkasi", code: "TNK" },
    "dni_mdw": { pass: "Mdw#2026!Dni51", district: "Madurai West", code: "MDW" }
};

function getScopedDistrict() {
  // per-state scoped district
  return sessionStorage.getItem(DISTRICT_AUTH_KEY) || '';
}

function applyDistrictScopeUi() {
  const scoped = getScopedDistrict();
  if (!adminDistrictFilter) return;
  if (scoped) {
    adminDistrictFilter.value = scoped;
    adminDistrictFilter.disabled = true;
  } else {
    adminDistrictFilter.disabled = false;
  }
}

function syncAdminFixedHeaderHeight() {
  const hdr = document.querySelector('.site-header');
  if (hdr) {
    document.documentElement.style.setProperty('--fixed-header-h', `${hdr.offsetHeight}px`);
  }
}

window.addEventListener('resize', () => {
  if (document.body.classList.contains('is-logged-in')) syncAdminFixedHeaderHeight();
});

function setAuthState(isLoggedIn) {
  if (!isLoggedIn) {
    sessionStorage.removeItem('dni_admin_api_token');
  }
  adminLoginSection.hidden = isLoggedIn;
  adminDashboardSection.hidden = !isLoggedIn;
  logoutBtn.hidden = !isLoggedIn;
  document.body.classList.toggle('is-logged-in', isLoggedIn);
  if (isLoggedIn) {
    requestAnimationFrame(syncAdminFixedHeaderHeight);
    applyDistrictScopeUi();
    renderDashboard();
  }
}

adminLoginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginError.textContent = '';
  const user = adminUserInput.value.trim().toLowerCase();
  const pass = adminPassInput.value;

  const distCred = _admState === 'tamilnadu' ? DISTRICT_LOGINS[user] : (OTHER_ADMIN_DISTRICT_LOGINS[_admState]?.[user] || null);
  if (distCred && pass === distCred.pass) {
    sessionStorage.setItem(AUTH_KEY, '1');
    sessionStorage.setItem(DISTRICT_AUTH_KEY, distCred.district);
    setAuthState(true);
    return;
  }

  try {
    const res = await fetch(`${API_BASE_ADMIN}/api/members?action=login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user, password: pass })
    });
    const out = await res.json().catch(() => ({}));
    if (res.ok && out.token) {
      sessionStorage.setItem('dni_admin_api_token', out.token);
      sessionStorage.setItem(AUTH_KEY, '1');
      sessionStorage.removeItem(DISTRICT_AUTH_KEY);
      setAuthState(true);
      return;
    }
    if (res.status === 401) {
      loginError.textContent = out.error || 'Invalid username or password.';
      return;
    }
    loginError.textContent = out.error || `Login server error (HTTP ${res.status}).`;
    return;
  } catch {
    loginError.textContent = 'Cannot reach login server. Please try again.';
    return;
  }
});

logoutBtn.addEventListener('click', () => {
  sessionStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem(DISTRICT_AUTH_KEY);
  if (adminDistrictFilter) adminDistrictFilter.disabled = false;
  adminLoginForm.reset();
  setAuthState(false);
});

function updateKpis(members) {
  kpiTotalMembers.textContent = String(members.length);
  const stateTotals = { tamilnadu: 51, mumbai: 36, kerala: 14, andhra: 26 };
  const totalDist = stateTotals[_admState] || 49;
  const uniqueDistricts =
    _admState === 'tamilnadu'
      ? new Set(members.map((m) => m.districtCode || getDistrictCode(m.district)).filter((c) => c && c !== 'XXX'))
      : new Set(members.map((m) => (m.district || '').trim()).filter(Boolean));
  kpiDistrictsCount.textContent = `${uniqueDistricts.size} / ${totalDist}`;
  const donors = members.filter((m) => m.bloodDonor).length;
  kpiBloodDonors.textContent = String(donors);
  kpiLatestId.textContent = members.length ? members[0].id : '—';
}

const ROLE_ALIASES = {
  Thalaivar: ['Thalaivar', 'தலைவர்'],
  'Thunai Thalaivar': ['Thunai Thalaivar', 'துணைத் தலைவர்'],
  Seyalalar: ['Seyalalar', 'செயலாளர்'],
  'Thunai Seyalalar': ['Thunai Seyalalar', 'துணைச் செயலாளர்'],
  Member: ['Member', 'உறுப்பினர்']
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
      (_admState === 'tamilnadu' && distFilterCode !== 'XXX' && m.districtCode === distFilterCode);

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

function formatJoinedDateTime(isoStr) {
  if (!isoStr) return '—';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return escapeHtml(isoStr);
  const datePart = d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata'
  });
  const timePart = d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata'
  });
  return `<div class="joined-dt"><span>${escapeHtml(datePart)}</span><small>${escapeHtml(timePart)}</small></div>`;
}

function renderTableAndKpis() {
  const scoped = getScopedDistrict();
  let scopedMembers = cachedMembers;
  if (scoped) {
    if (adminDistrictFilter) {
      adminDistrictFilter.value = scoped;
      adminDistrictFilter.disabled = true;
    }
    const scopedCode = getDistrictCode(scoped);
    scopedMembers = cachedMembers.filter(
      (m) => m.district === scoped || (scopedCode !== 'XXX' && m.districtCode === scopedCode)
    );
  }
  updateKpis(scopedMembers);

  const filtered = getFilteredMembers(scopedMembers);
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
      <td>${escapeHtml(m.padhavi || '—')}${m.padhaviArea ? ` (${escapeHtml(m.padhaviArea.replace(/\s*மண்டலம்/g, '').trim())})` : ''}</td>
      <td>${escapeHtml(m.wing)}</td>
      <td><span class="blood-tag">${escapeHtml(m.bloodGroup)}</span></td>
      <td>+91 ${escapeHtml(m.mobile)}</td>
      <td>${formatJoinedDateTime(m.createdAt)}</td>
      <td class="table-actions">
        <button type="button" class="action-icon-btn action-view view-sir-btn" data-id="${escapeHtml(m.id)}" title="View SIR Form" aria-label="View SIR Form">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        </button>
        <button type="button" class="action-icon-btn action-edit edit-member-btn" data-id="${escapeHtml(m.id)}" title="Edit Member" aria-label="Edit Member">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
          </svg>
        </button>
        <button type="button" class="action-icon-btn action-delete delete-btn" data-id="${escapeHtml(m.id)}" title="Delete Member" aria-label="Delete Member">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        </button>
      </td>
    `;
    adminTableBody.appendChild(tr);
  });
}

async function renderDashboard() {
  cachedMembers = await fetchMembers();
  cachedMembers.forEach((m) => {
    if (m.photo) {
      memberPhotoCache.set(m.id, m.photo);
    } else if (memberPhotoCache.has(m.id)) {
      m.photo = memberPhotoCache.get(m.id);
    }
  });
  renderTableAndKpis();
}

async function ensureMemberPhoto(member) {
  if (!member) return '';
  if (member.photo) {
    memberPhotoCache.set(member.id, member.photo);
    return member.photo;
  }
  if (memberPhotoCache.has(member.id)) {
    member.photo = memberPhotoCache.get(member.id);
    return member.photo;
  }
  if (member.hasPhoto === false) return '';
  const full = await fetchMemberById(member.id);
  const photo = (full && full.photo) ? full.photo : '';
  member.photo = photo;
  member.hasPhoto = Boolean(photo);
  memberPhotoCache.set(member.id, photo);
  return photo;
}

function formatFrontTitle(member) {
  const padhavi = (member.padhavi || '').trim();
  const area = (member.padhaviArea || '').replace(/\s*மண்டலம்/g, '').trim();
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

let editMemberView = null;
let editSirFormBtn = null;

function ensureAdminEditUi() {
  if (editMemberView) return;

  // Add "Edit" button inside SIR Form modal actions (Admin Portal only)
  const sirActions = sirFormView ? sirFormView.querySelector('.modal-actions') : null;
  if (sirActions && !document.getElementById('editSirFormBtn')) {
    editSirFormBtn = document.createElement('button');
    editSirFormBtn.type = 'button';
    editSirFormBtn.id = 'editSirFormBtn';
    editSirFormBtn.className = 'btn btn-outline-red';
    editSirFormBtn.textContent = 'Edit';
    editSirFormBtn.addEventListener('click', () => {
      if (currentDetailMemberId) openEditForm(currentDetailMemberId);
    });
    sirActions.insertBefore(editSirFormBtn, switchToCardBtn || null);
  }

  // Build Edit Member View inside the modal
  const modalCard = memberDetailModal ? memberDetailModal.querySelector('.modal-card') : null;
  if (!modalCard) return;

  editMemberView = document.createElement('div');
  editMemberView.id = 'editMemberView';
  editMemberView.hidden = true;
  editMemberView.innerHTML = `
    <form id="adminEditMemberForm" class="admin-edit-form" novalidate>
      <div class="admin-edit-photo-row">
        <div class="sir-photo-box admin-edit-photo-preview">
          <img id="editPhotoPreview" alt="Member Photo" hidden />
          <span id="editPhotoPlaceholder">NO PHOTO</span>
        </div>
        <div class="admin-edit-photo-controls">
          <label for="editPhotoInput" class="admin-edit-label">Member Photo</label>
          <input type="file" id="editPhotoInput" accept="image/*" />
          <button type="button" id="editRemovePhotoBtn" class="btn btn-ghost btn-xs">Remove Photo</button>
        </div>
        <div class="admin-edit-id-tag">
          <span>Member ID</span>
          <strong id="editMemberIdDisplay">—</strong>
        </div>
      </div>

      <div class="admin-edit-grid">
        <div class="admin-edit-field">
          <label for="editFullName">Full Name *</label>
          <input type="text" id="editFullName" required />
        </div>
        <div class="admin-edit-field">
          <label for="editGuardianName">Father's / Spouse's Name *</label>
          <input type="text" id="editGuardianName" required />
        </div>
        <div class="admin-edit-field">
          <label for="editDistrict">District *</label>
          <select id="editDistrict" required></select>
        </div>
        <div class="admin-edit-field">
          <label for="editLanguage">Card / Form Language</label>
          <select id="editLanguage">
            <option value="ta">Tamil (தமிழ்)</option>
            <option value="en">English</option>
          </select>
        </div>
        <div class="admin-edit-field">
          <label for="editPadhavi">Padhavi</label>
          <input type="text" id="editPadhavi" />
        </div>
        <div class="admin-edit-field">
          <label for="editPadhaviArea">Area / Unit Name</label>
          <input type="text" id="editPadhaviArea" />
        </div>
        <div class="admin-edit-field">
          <label for="editWing">Role / Wing *</label>
          <input type="text" id="editWing" required />
        </div>
        <div class="admin-edit-field">
          <label for="editDob">Date of Birth</label>
          <input type="text" id="editDob" placeholder="DD/MM/YYYY or YYYY-MM-DD" />
        </div>
        <div class="admin-edit-field">
          <label for="editGender">Gender</label>
          <input type="text" id="editGender" />
        </div>
        <div class="admin-edit-field">
          <label for="editBloodGroup">Blood Group</label>
          <select id="editBloodGroup">
            <option value="">Select</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div>
        <div class="admin-edit-field">
          <label for="editMobile">Mobile Number *</label>
          <input type="tel" id="editMobile" required />
        </div>
        <div class="admin-edit-field">
          <label for="editWhatsapp">WhatsApp Number</label>
          <input type="tel" id="editWhatsapp" />
        </div>
        <div class="admin-edit-field">
          <label for="editEmail">Email Address</label>
          <input type="email" id="editEmail" />
        </div>
        <div class="admin-edit-field">
          <label for="editAadhaar">Aadhaar Number (optional)</label>
          <input type="text" id="editAadhaar" placeholder="Leave blank to keep existing" />
        </div>
        <div class="admin-edit-field">
          <label for="editHouseNo">House No. / Door No.</label>
          <input type="text" id="editHouseNo" />
        </div>
        <div class="admin-edit-field">
          <label for="editPincode">Pincode</label>
          <input type="text" id="editPincode" />
        </div>
        <div class="admin-edit-field full">
          <label for="editAddress">Residential Address *</label>
          <textarea id="editAddress" rows="2" required></textarea>
        </div>
        <div class="admin-edit-field full admin-edit-checkbox-row">
          <label class="admin-edit-checkbox">
            <input type="checkbox" id="editBloodDonor" />
            <span>Emergency Blood Donor</span>
          </label>
        </div>
      </div>

      <div id="editFormStatus" class="admin-edit-status" hidden></div>

      <div class="modal-actions mt-sm">
        <button type="button" id="cancelEditMemberBtn" class="btn btn-outline-red">Cancel</button>
        <button type="submit" id="saveEditMemberBtn" class="btn btn-red">Save Changes</button>
      </div>
    </form>
  `;
  modalCard.appendChild(editMemberView);

  // Wire photo input with lightweight canvas compression
  const editPhotoInput = document.getElementById('editPhotoInput');
  const editPhotoPreview = document.getElementById('editPhotoPreview');
  const editPhotoPlaceholder = document.getElementById('editPhotoPlaceholder');
  const editRemovePhotoBtn = document.getElementById('editRemovePhotoBtn');

  editPhotoInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 600;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, w, h);
        editPendingPhoto = canvas.toDataURL('image/jpeg', 0.88);
        editPhotoPreview.src = editPendingPhoto;
        editPhotoPreview.hidden = false;
        editPhotoPlaceholder.hidden = true;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  editRemovePhotoBtn.addEventListener('click', () => {
    editPendingPhoto = '';
    editPhotoInput.value = '';
    editPhotoPreview.hidden = true;
    editPhotoPreview.removeAttribute('src');
    editPhotoPlaceholder.hidden = false;
  });

  document.getElementById('cancelEditMemberBtn').addEventListener('click', () => {
    if (currentDetailMemberId) {
      openMemberDetail(currentDetailMemberId, 'sir');
    } else {
      memberDetailModal.hidden = true;
    }
  });

  document.getElementById('adminEditMemberForm').addEventListener('submit', handleEditMemberSubmit);
}

function populateEditDistrictSelect(currentDistrict) {
  const sel = document.getElementById('editDistrict');
  if (!sel) return;
  sel.innerHTML = '';
  const sourceOpts = adminDistrictFilter ? Array.from(adminDistrictFilter.options) : [];
  const seen = new Set();
  sourceOpts.forEach((o) => {
    if (!o.value || seen.has(o.value)) return;
    seen.add(o.value);
    const opt = document.createElement('option');
    opt.value = o.value;
    opt.textContent = o.textContent;
    sel.appendChild(opt);
  });
  if (currentDistrict && !seen.has(currentDistrict)) {
    const opt = document.createElement('option');
    opt.value = currentDistrict;
    opt.textContent = currentDistrict;
    sel.appendChild(opt);
  }
  sel.value = currentDistrict || '';
  sel.disabled = Boolean(getScopedDistrict());
}

function openEditForm(memberId) {
  ensureAdminEditUi();
  const member = cachedMembers.find((m) => m.id === memberId);
  if (!member) return;

  currentDetailMemberId = member.id;
  editPendingPhoto = undefined;

  document.getElementById('editMemberIdDisplay').textContent = member.id;
  document.getElementById('editFullName').value = member.fullName || '';
  document.getElementById('editGuardianName').value = member.guardianName || '';
  populateEditDistrictSelect(member.district || '');
  document.getElementById('editLanguage').value = member.language === 'en' ? 'en' : 'ta';
  document.getElementById('editPadhavi').value = member.padhavi || '';
  document.getElementById('editPadhaviArea').value = (member.padhaviArea || '').replace(/\s*மண்டலம்/g, '').trim();
  document.getElementById('editWing').value = member.wing || '';
  document.getElementById('editDob').value = member.dob || '';
  document.getElementById('editGender').value = member.gender || '';

  const bgSel = document.getElementById('editBloodGroup');
  if (member.bloodGroup && !Array.from(bgSel.options).some((o) => o.value === member.bloodGroup)) {
    const opt = document.createElement('option');
    opt.value = member.bloodGroup;
    opt.textContent = member.bloodGroup;
    bgSel.appendChild(opt);
  }
  bgSel.value = member.bloodGroup || '';

  document.getElementById('editMobile').value = member.mobile || '';
  document.getElementById('editWhatsapp').value = member.whatsapp || member.mobile || '';
  document.getElementById('editEmail').value = member.email || '';
  const aadhaarInput = document.getElementById('editAadhaar');
  aadhaarInput.value = '';
  aadhaarInput.placeholder = member.aadhaar ? `Leave blank to keep ${member.aadhaar}` : 'Leave blank to keep existing';

  document.getElementById('editHouseNo').value = member.houseNo || '';
  document.getElementById('editPincode').value = member.pincode || '';
  document.getElementById('editAddress').value = member.address || '';
  document.getElementById('editBloodDonor').checked = Boolean(member.bloodDonor);

  const editPhotoInput = document.getElementById('editPhotoInput');
  const editPhotoPreview = document.getElementById('editPhotoPreview');
  const editPhotoPlaceholder = document.getElementById('editPhotoPlaceholder');
  editPhotoInput.value = '';
  if (member.photo) {
    editPhotoPreview.src = member.photo;
    editPhotoPreview.hidden = false;
    editPhotoPlaceholder.hidden = true;
  } else if (member.hasPhoto !== false) {
    editPhotoPreview.hidden = true;
    editPhotoPreview.removeAttribute('src');
    editPhotoPlaceholder.textContent = 'LOADING...';
    editPhotoPlaceholder.hidden = false;
    const requestedId = member.id;
    ensureMemberPhoto(member).then((photo) => {
      if (currentDetailMemberId !== requestedId || editPendingPhoto !== undefined) return;
      if (photo) {
        editPhotoPreview.src = photo;
        editPhotoPreview.hidden = false;
        editPhotoPlaceholder.hidden = true;
      } else {
        editPhotoPlaceholder.textContent = 'NO PHOTO';
        editPhotoPlaceholder.hidden = false;
      }
    });
  } else {
    editPhotoPreview.hidden = true;
    editPhotoPreview.removeAttribute('src');
    editPhotoPlaceholder.textContent = 'NO PHOTO';
    editPhotoPlaceholder.hidden = false;
  }

  const statusEl = document.getElementById('editFormStatus');
  statusEl.hidden = true;
  statusEl.textContent = '';
  statusEl.className = 'admin-edit-status';

  switchModalView('edit');
  memberDetailModal.hidden = false;
}

async function handleEditMemberSubmit(e) {
  e.preventDefault();
  if (!currentDetailMemberId) return;

  const statusEl = document.getElementById('editFormStatus');
  const saveBtn = document.getElementById('saveEditMemberBtn');

  const fullName = document.getElementById('editFullName').value.trim();
  const guardianName = document.getElementById('editGuardianName').value.trim();
  const district = document.getElementById('editDistrict').value.trim();
  const wing = document.getElementById('editWing').value.trim();
  const mobile = document.getElementById('editMobile').value.trim();
  const address = document.getElementById('editAddress').value.trim();

  if (!fullName || !district || !mobile || !address) {
    statusEl.textContent = 'Please fill in Full Name, District, Mobile Number, and Address.';
    statusEl.className = 'admin-edit-status is-error';
    statusEl.hidden = false;
    return;
  }

  const existing = cachedMembers.find((m) => m.id === currentDetailMemberId);
  const districtCode = getDistrictCode(district) !== 'XXX'
    ? getDistrictCode(district)
    : (existing?.districtCode || 'XXX');

  const payload = {
    language: document.getElementById('editLanguage').value || 'ta',
    district,
    districtCode,
    houseNo: document.getElementById('editHouseNo').value.trim(),
    address,
    pincode: document.getElementById('editPincode').value.trim(),
    padhavi: document.getElementById('editPadhavi').value.trim(),
    padhaviArea: document.getElementById('editPadhaviArea').value.trim(),
    fullName,
    guardianName,
    dob: document.getElementById('editDob').value.trim(),
    gender: document.getElementById('editGender').value.trim(),
    bloodGroup: document.getElementById('editBloodGroup').value.trim(),
    mobile,
    whatsapp: document.getElementById('editWhatsapp').value.trim() || mobile,
    email: document.getElementById('editEmail').value.trim(),
    wing,
    bloodDonor: document.getElementById('editBloodDonor').checked
  };

  const newAadhaar = document.getElementById('editAadhaar').value.trim();
  if (newAadhaar) {
    payload.aadhaar = newAadhaar;
  }
  if (editPendingPhoto !== undefined) {
    payload.photo = editPendingPhoto;
  }

  saveBtn.disabled = true;
  saveBtn.textContent = 'Saving...';
  statusEl.hidden = true;

  const res = await updateMember(currentDetailMemberId, payload);

  saveBtn.disabled = false;
  saveBtn.textContent = 'Save Changes';

  if (!res.ok) {
    statusEl.textContent = res.error || 'Failed to save changes.';
    statusEl.className = 'admin-edit-status is-error';
    statusEl.hidden = false;
    return;
  }

  const idx = cachedMembers.findIndex((m) => m.id === currentDetailMemberId);
  if (idx !== -1 && res.member) {
    cachedMembers[idx] = res.member;
    if (res.member.photo) {
      memberPhotoCache.set(res.member.id, res.member.photo);
    } else if (editPendingPhoto === '') {
      memberPhotoCache.delete(res.member.id);
    }
  }
  renderTableAndKpis();
  openMemberDetail(currentDetailMemberId, 'sir');
}

function switchModalView(view) {
  ensureAdminEditUi();
  const showCard = view === 'card';
  const showEdit = view === 'edit';
  sirFormView.hidden = showCard || showEdit;
  idCardView.hidden = !showCard;
  if (editMemberView) editMemberView.hidden = !showEdit;
  detailModalEyebrow.hidden = showCard;
  detailModalEyebrow.textContent = showEdit
    ? 'Admin Edit Mode'
    : showCard
    ? ''
    : 'Official Member Record';
  detailModalTitle.textContent = showEdit
    ? 'Edit Member Record'
    : showCard
    ? 'MEMBERSHIP ID CARD'
    : 'Membership SIR Form';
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
  currentDetailMemberId = member.id;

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
  cardName.textContent = (member.fullName || '').toUpperCase();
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
  if (cardLblState) {
    cardLblState.textContent = isTa ? 'மாநிலம்' : 'State';
  }
  if (cardBackState) {
    const stateNames = {
      tamilnadu: isTa ? 'தமிழ்நாடு' : 'Tamil Nadu',
      mumbai: 'Maharashtra',
      kerala: 'Kerala',
      andhra: 'Andhra Pradesh',
    };
    cardBackState.textContent = stateNames[_admState] || 'Tamil Nadu';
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
  } else if (member.hasPhoto !== false) {
    cardPhotoImg.hidden = true;
    cardPhotoImg.removeAttribute('src');
    cardPhotoPlaceholder.textContent = 'LOADING...';
    cardPhotoPlaceholder.hidden = false;
    sirPhotoImg.hidden = true;
    sirPhotoImg.removeAttribute('src');
    sirPhotoPlaceholder.textContent = 'LOADING...';
    sirPhotoPlaceholder.hidden = false;
    const requestedId = member.id;
    ensureMemberPhoto(member).then((photo) => {
      if (currentDetailMemberId !== requestedId) return;
      if (photo) {
        cardPhotoImg.src = photo;
        cardPhotoImg.hidden = false;
        cardPhotoPlaceholder.hidden = true;
        sirPhotoImg.src = photo;
        sirPhotoImg.hidden = false;
        sirPhotoPlaceholder.hidden = true;
      } else {
        cardPhotoPlaceholder.textContent = 'PHOTO';
        cardPhotoPlaceholder.hidden = false;
        sirPhotoPlaceholder.textContent = 'NO PHOTO';
        sirPhotoPlaceholder.hidden = false;
      }
    });
  } else {
    cardPhotoImg.hidden = true;
    cardPhotoImg.removeAttribute('src');
    cardPhotoPlaceholder.textContent = 'PHOTO';
    cardPhotoPlaceholder.hidden = false;
    sirPhotoImg.hidden = true;
    sirPhotoImg.removeAttribute('src');
    sirPhotoPlaceholder.textContent = 'NO PHOTO';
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
        [isTa ? 'பகுதி / நகரம் / ஒன்றியம் / கிளை' : 'Area / Unit Name', (member.padhaviArea || '').replace(/\s*மண்டலம்/g, '').trim() || '—'],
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

  const editBtn = e.target.closest('.edit-member-btn');
  if (editBtn) {
    openEditForm(editBtn.dataset.id);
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
    if (confirm(`Delete member record ${id}?`)) {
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
  a.download = 'dni-members.csv';
  a.click();
  URL.revokeObjectURL(url);
});

[adminSearch, adminDistrictFilter, adminWingFilter].forEach((el) => {
  el.addEventListener('input', renderTableAndKpis);
  el.addEventListener('change', renderTableAndKpis);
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
const _admPath = window.location.pathname.toLowerCase();
if (!_admPath.includes('admin-mumbai') && !_admPath.includes('admin-kerala') && !_admPath.includes('admin-andhra')) {
  populateDistrictSelect(adminDistrictFilter, false);
}
setAuthState(sessionStorage.getItem(AUTH_KEY) === '1');
initCard3DTilt();

// --- Interactive KPI Popups (Total Members, Districts Represented, Emergency Blood Donors) ---
(function initKpiPopups() {
  let kpiModal = null;

  function getScopedMembersList() {
    const scoped = getScopedDistrict();
    if (!scoped) return cachedMembers;
    const scopedCode = getDistrictCode(scoped);
    return cachedMembers.filter(
      (m) => m.district === scoped || (scopedCode !== 'XXX' && m.districtCode === scopedCode)
    );
  }

  function getAllStateDistrictOptions() {
    const opts = adminDistrictFilter ? Array.from(adminDistrictFilter.options) : [];
    const seen = new Set();
    const list = [];
    opts.forEach((o) => {
      if (!o.value || seen.has(o.value)) return;
      seen.add(o.value);
      list.push({ value: o.value, label: o.textContent.trim() });
    });
    return list;
  }

  function matchesMemberDistrict(member, distValue) {
    if (!distValue) return true;
    const distCode = getDistrictCode(distValue);
    return (
      member.district === distValue ||
      (_admState === 'tamilnadu' && distCode !== 'XXX' && member.districtCode === distCode)
    );
  }

  function ensureKpiModal() {
    if (kpiModal) return kpiModal;
    kpiModal = document.createElement('div');
    kpiModal.id = 'kpiDetailModal';
    kpiModal.className = 'modal-backdrop';
    kpiModal.hidden = true;
    kpiModal.setAttribute('role', 'dialog');
    kpiModal.setAttribute('aria-modal', 'true');
    kpiModal.innerHTML = `
      <div class="modal-card modal-wide kpi-modal-card">
        <div class="modal-header-row">
          <div>
            <span class="section-eyebrow" id="kpiModalEyebrow">Dashboard Breakdown</span>
            <h3 id="kpiModalTitle">Details</h3>
          </div>
          <button type="button" id="closeKpiModalBtn" class="btn btn-ghost btn-sm" aria-label="Close">✕</button>
        </div>
        <div id="kpiModalControls" class="kpi-modal-controls"></div>
        <div id="kpiModalSummary" class="kpi-modal-summary"></div>
        <div id="kpiModalBody" class="kpi-modal-body"></div>
      </div>
    `;
    document.body.appendChild(kpiModal);

    kpiModal.querySelector('#closeKpiModalBtn').addEventListener('click', () => {
      kpiModal.hidden = true;
    });
    kpiModal.addEventListener('click', (e) => {
      if (e.target === kpiModal) kpiModal.hidden = true;
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && kpiModal && !kpiModal.hidden) {
        kpiModal.hidden = true;
      }
    });
    return kpiModal;
  }

  function openTotalMembersPopup(initialDistrict = '') {
    const modal = ensureKpiModal();
    const members = getScopedMembersList();
    const scoped = getScopedDistrict();
    const distOptions = getAllStateDistrictOptions();

    modal.querySelector('#kpiModalEyebrow').textContent = 'Total Members';
    modal.querySelector('#kpiModalTitle').textContent = 'Members by District';

    const controls = modal.querySelector('#kpiModalControls');
    controls.innerHTML = `
      <label class="kpi-filter-label" for="kpiTotalDistSelect">Select District:</label>
      <select id="kpiTotalDistSelect" class="kpi-modal-select">
        <option value="">All Districts (${members.length})</option>
        ${distOptions
          .map((d) => {
            const cnt = members.filter((m) => matchesMemberDistrict(m, d.value)).length;
            return `<option value="${escapeHtml(d.value)}">${escapeHtml(d.label)} (${cnt})</option>`;
          })
          .join('')}
      </select>
    `;

    const distSelect = controls.querySelector('#kpiTotalDistSelect');
    if (scoped) {
      distSelect.value = scoped;
      distSelect.disabled = true;
    } else if (initialDistrict) {
      distSelect.value = initialDistrict;
    }

    const renderList = () => {
      const selected = distSelect.value;
      const filtered = members.filter((m) => matchesMemberDistrict(m, selected));
      const summary = modal.querySelector('#kpiModalSummary');
      summary.innerHTML = `
        <div class="kpi-summary-pill">
          <span>${selected ? escapeHtml(selected) : 'All Districts'}</span>
          <strong>${filtered.length} Member${filtered.length === 1 ? '' : 's'}</strong>
        </div>
      `;

      const body = modal.querySelector('#kpiModalBody');
      if (!filtered.length) {
        body.innerHTML = `<div class="kpi-empty">No members found for ${selected ? escapeHtml(selected) : 'this selection'}.</div>`;
        return;
      }

      body.innerHTML = `
        <table class="kpi-popup-table">
          <thead>
            <tr>
              <th>Member ID</th>
              <th>Full Name</th>
              <th>District</th>
              <th>Role / Wing</th>
              <th>Mobile</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (m) => `
              <tr class="kpi-member-row" data-id="${escapeHtml(m.id)}" title="Click to view SIR Form">
                <td><strong>${escapeHtml(m.id)}</strong></td>
                <td>${escapeHtml(m.fullName)}</td>
                <td>${escapeHtml(m.district)}</td>
                <td>${escapeHtml(m.wing || '—')}</td>
                <td>+91 ${escapeHtml(m.mobile)}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      `;

      body.querySelectorAll('.kpi-member-row').forEach((row) => {
        row.addEventListener('click', () => {
          modal.hidden = true;
          openMemberDetail(row.dataset.id, 'sir');
        });
      });
    };

    distSelect.addEventListener('change', renderList);
    renderList();
    modal.hidden = false;
  }

  function openDistrictsRepresentedPopup() {
    const modal = ensureKpiModal();
    const members = getScopedMembersList();
    const distOptions = getAllStateDistrictOptions();

    modal.querySelector('#kpiModalEyebrow').textContent = 'District Coverage';
    modal.querySelector('#kpiModalTitle').textContent = 'Districts Represented';

    // Count members per district
    const countsByKey = new Map();
    const labelByKey = new Map();

    distOptions.forEach((d) => {
      const key = _admState === 'tamilnadu' ? getDistrictCode(d.value) || d.value : d.value;
      if (!labelByKey.has(key)) labelByKey.set(key, d.value);
    });

    members.forEach((m) => {
      const key =
        _admState === 'tamilnadu'
          ? (m.districtCode || getDistrictCode(m.district) || m.district || '').trim()
          : (m.district || '').trim();
      if (!key || key === 'XXX') return;
      countsByKey.set(key, (countsByKey.get(key) || 0) + 1);
      if (!labelByKey.has(key)) labelByKey.set(key, m.district || key);
    });

    const represented = Array.from(countsByKey.entries())
      .map(([key, count]) => ({
        key,
        name: labelByKey.get(key) || key,
        count
      }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

    const notRepresented = distOptions
      .filter((d) => {
        const key = _admState === 'tamilnadu' ? getDistrictCode(d.value) || d.value : d.value;
        return !countsByKey.has(key);
      })
      .map((d) => ({
        key: _admState === 'tamilnadu' ? getDistrictCode(d.value) || '' : '',
        name: d.value,
        count: 0
      }))
      .sort((a, b) => a.name.localeCompare(b.name));

    const controls = modal.querySelector('#kpiModalControls');
    controls.innerHTML = '';

    const summary = modal.querySelector('#kpiModalSummary');
    summary.innerHTML = `
      <button type="button" class="kpi-summary-pill kpi-tab-pill is-active" data-tab="represented">
        <span>Represented</span>
        <strong>${represented.length} District${represented.length === 1 ? '' : 's'}</strong>
      </button>
      <button type="button" class="kpi-summary-pill kpi-tab-pill muted" data-tab="unrepresented">
        <span>Not Yet Represented</span>
        <strong>${notRepresented.length}</strong>
      </button>
    `;

    const body = modal.querySelector('#kpiModalBody');

    const renderDistrictTab = (tab) => {
      summary.querySelectorAll('.kpi-tab-pill').forEach((btn) => {
        const active = btn.dataset.tab === tab;
        btn.classList.toggle('is-active', active);
        btn.classList.toggle('muted', !active);
      });

      const list = tab === 'unrepresented' ? notRepresented : represented;
      if (!list.length) {
        body.innerHTML =
          tab === 'unrepresented'
            ? '<div class="kpi-empty">All districts are represented!</div>'
            : '<div class="kpi-empty">No districts represented yet.</div>';
        return;
      }

      body.innerHTML = `
        <table class="kpi-popup-table">
          <thead>
            <tr>
              <th>#</th>
              <th>District</th>
              <th>Members</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map(
                (d, idx) => `
              <tr class="${tab === 'represented' ? 'kpi-district-row' : ''}" data-district="${escapeHtml(d.name)}"${
                  tab === 'represented' ? ` title="Click to view members in ${escapeHtml(d.name)}"` : ''
                }>
                <td>${idx + 1}</td>
                <td><strong>${escapeHtml(d.name)}</strong>${
                  _admState === 'tamilnadu' && d.key
                    ? ` <span class="kpi-code-muted">(${escapeHtml(d.key)})</span>`
                    : ''
                }</td>
                <td><span class="kpi-count-badge${d.count === 0 ? ' is-zero' : ''}">${d.count}</span></td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      `;

      if (tab === 'represented') {
        body.querySelectorAll('.kpi-district-row').forEach((row) => {
          row.addEventListener('click', () => {
            openTotalMembersPopup(row.dataset.district);
          });
        });
      }
    };

    summary.querySelectorAll('.kpi-tab-pill').forEach((btn) => {
      btn.addEventListener('click', () => renderDistrictTab(btn.dataset.tab));
    });

    renderDistrictTab('represented');
    modal.hidden = false;
  }

  function openBloodDonorsPopup() {
    const modal = ensureKpiModal();
    const donors = getScopedMembersList().filter((m) => m.bloodDonor);
    const scoped = getScopedDistrict();
    const distOptions = getAllStateDistrictOptions();

    modal.querySelector('#kpiModalEyebrow').textContent = 'Emergency Blood Donors';
    modal.querySelector('#kpiModalTitle').textContent = 'Registered Blood Donors';

    const bloodGroups = Array.from(new Set(donors.map((d) => (d.bloodGroup || '').trim()).filter(Boolean))).sort();

    const controls = modal.querySelector('#kpiModalControls');
    controls.innerHTML = `
      <select id="kpiDonorBgSelect" class="kpi-modal-select">
        <option value="">All Blood Groups (${donors.length})</option>
        ${bloodGroups
          .map((bg) => {
            const cnt = donors.filter((d) => (d.bloodGroup || '').trim() === bg).length;
            return `<option value="${escapeHtml(bg)}">${escapeHtml(bg)} (${cnt})</option>`;
          })
          .join('')}
      </select>
      <select id="kpiDonorDistSelect" class="kpi-modal-select">
        <option value="">All Districts</option>
        ${distOptions
          .map((d) => `<option value="${escapeHtml(d.value)}">${escapeHtml(d.label)}</option>`)
          .join('')}
      </select>
    `;

    const bgSelect = controls.querySelector('#kpiDonorBgSelect');
    const distSelect = controls.querySelector('#kpiDonorDistSelect');
    if (scoped) {
      distSelect.value = scoped;
      distSelect.disabled = true;
    }

    const renderDonors = () => {
      const bg = bgSelect.value;
      const dist = distSelect.value;
      const filtered = donors.filter(
        (d) => (!bg || (d.bloodGroup || '').trim() === bg) && matchesMemberDistrict(d, dist)
      );

      const summary = modal.querySelector('#kpiModalSummary');
      summary.innerHTML = `
        <div class="kpi-summary-pill">
          <span>Matching Blood Donors</span>
          <strong>${filtered.length}</strong>
        </div>
      `;

      const body = modal.querySelector('#kpiModalBody');
      if (!filtered.length) {
        body.innerHTML = '<div class="kpi-empty">No emergency blood donors match this filter.</div>';
        return;
      }

      body.innerHTML = `
        <table class="kpi-popup-table">
          <thead>
            <tr>
              <th>Member ID</th>
              <th>Full Name</th>
              <th>Blood</th>
              <th>District</th>
              <th>Mobile</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (m) => `
              <tr class="kpi-member-row" data-id="${escapeHtml(m.id)}" title="Click to view SIR Form">
                <td><strong>${escapeHtml(m.id)}</strong></td>
                <td>${escapeHtml(m.fullName)}</td>
                <td><span class="blood-tag">${escapeHtml(m.bloodGroup || '—')}</span></td>
                <td>${escapeHtml(m.district)}</td>
                <td><a href="tel:+91${escapeHtml(m.mobile)}" class="kpi-tel-link" onclick="event.stopPropagation()">+91 ${escapeHtml(m.mobile)}</a></td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      `;

      body.querySelectorAll('.kpi-member-row').forEach((row) => {
        row.addEventListener('click', () => {
          modal.hidden = true;
          openMemberDetail(row.dataset.id, 'sir');
        });
      });
    };

    bgSelect.addEventListener('change', renderDonors);
    distSelect.addEventListener('change', renderDonors);
    renderDonors();
    modal.hidden = false;
  }

  function wireKpiCard(el, label, handler) {
    const card = el ? el.closest('.kpi-card') : null;
    if (!card) return;
    card.classList.add('kpi-clickable');
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `View ${label}`);
    card.setAttribute('title', `Click to view ${label}`);
    card.addEventListener('click', handler);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  }

  wireKpiCard(kpiTotalMembers, 'Total Members by District', () => openTotalMembersPopup());
  wireKpiCard(kpiDistrictsCount, 'Districts Represented', () => openDistrictsRepresentedPopup());
  wireKpiCard(kpiBloodDonors, 'Emergency Blood Donors', () => openBloodDonorsPopup());
})();

// --- State Selector (Tamil Nadu / Mumbai / Kerala) ---
(function initAdminStateSelector() {
  const stateSelector = document.getElementById("stateSelector");
  if (!stateSelector) return;

  const STATE_PAGES = {
    tamilnadu: "admin.html",
    mumbai: "admin-mumbai.html",
    kerala: "admin-kerala.html",
    andhra: "admin-andhra.html",
  };

  const path = window.location.pathname.toLowerCase();
  const currentState = path.includes("admin-mumbai")
    ? "mumbai"
    : path.includes("admin-kerala")
    ? "kerala"
    : path.includes("admin-andhra")
    ? "andhra"
    : "tamilnadu";

  stateSelector.value = currentState;
  localStorage.setItem("dni_selected_state", currentState);

  window.addEventListener("pageshow", () => {
    stateSelector.value = currentState;
  });

  stateSelector.addEventListener("change", (e) => {
    const nextState = STATE_PAGES[e.target.value] ? e.target.value : "tamilnadu";
    localStorage.setItem("dni_selected_state", nextState);
    window.location.href = STATE_PAGES[nextState];
  });
})();
