// Membership Portal (Member — Returns Member ID Only)
const {
 TAMIL_NADU_DISTRICTS,
 getAreaLabel,
 getPadhaviAreaOptions,
 getMembers,
 createMember,
 getDistrictCode,
 populateDistrictSelect
} = window.DNI_PORTAL;

const form = document.getElementById('urupinarForm');
const districtSelect = document.getElementById('district');
const districtCodeHint = document.getElementById('districtCodeHint');

const fullNameInput = document.getElementById('fullName');
const mobileInput = document.getElementById('mobile');
const whatsappInput = document.getElementById('whatsapp');
const sameAsMobileCheck = document.getElementById('sameAsMobile');
const bloodGroupSelect = document.getElementById('bloodGroup');
const padhaviSelect = document.getElementById('padhavi');
const specialUnitGroup = document.getElementById('specialUnitGroup');
const specialUnitCheckboxes = document.querySelectorAll('input[name="specialUnit"]');
const padhaviAreaGroup = document.getElementById('padhaviAreaGroup');
const padhaviAreaInput = document.getElementById('padhaviArea');
const padhaviAreaLabel = document.getElementById('padhaviAreaLabel');
const padhaviAreaCombobox = document.getElementById('padhaviAreaCombobox');
const padhaviAreaMenu = document.getElementById('padhaviAreaMenu');
const wingSelectWrap = document.getElementById('wingSelectWrap');
const wingSelect = document.getElementById('wing');
const customWingInput = document.getElementById('customWingInput');
let currentAreaOptions = [];

const SPECIAL_UNIT_PADHAVIS = new Set([
 'மாணவரணி நிர்வாகி',
 'மகளிர் அணி நிர்வாகி',
 'இணையதள நிர்வாகி'
]);

const UNIT_TICK_AREA_MAP = {
 'மாவட்டம்': {
 en: 'Mavattam Name',
 ta: 'மாவட்டம் பெயர்',
 phEn: 'Choose or type Mavattam name',
 phTa: 'மாவட்டத்தைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்',
 sourcePadhavi: 'மாவட்ட நிர்வாகி'
 },
 'தொகுதி': {
 en: 'Thoguthi Name',
 ta: 'தொகுதி பெயர்',
 phEn: 'Choose or type Thoguthi name',
 phTa: 'தொகுதியைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்',
 sourcePadhavi: 'தொகுதி நிர்வாகி'
 },
 'பகுதி': {
 en: 'Pagudhi Name',
 ta: 'பகுதி பெயர்',
 phEn: 'Choose or type Pagudhi name',
 phTa: 'பகுதியைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்',
 sourcePadhavi: 'பகுதி நிர்வாகி'
 },
 'கிளை': {
 en: 'Kilai Name',
 ta: 'கிளை பெயர்',
 phEn: 'Choose or type Kilai name',
 phTa: 'கிளையைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்',
 sourcePadhavi: 'கிளை நிர்வாகி'
 },
 'நகரம்': {
 en: 'Nagaram Name',
 ta: 'நகரம் பெயர்',
 phEn: 'Choose or type Nagaram name',
 phTa: 'நகரத்தைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்',
 sourcePadhavi: 'நகர நிர்வாகி'
 },
 'ஒன்றியம்': {
 en: 'Ondriyam Name',
 ta: 'ஒன்றியம் பெயர்',
 phEn: 'Choose or type Ondriyam name',
 phTa: 'ஒன்றியத்தைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்',
 sourcePadhavi: 'ஒன்றிய நிர்வாகி'
 }
};

function getSelectedSpecialUnit() {
 const checked = Array.from(specialUnitCheckboxes).find((cb) => cb.checked);
 return checked ? checked.value : '';
}

function isCustomWingMode() {
 return Boolean(padhaviSelect && SPECIAL_UNIT_PADHAVIS.has(padhaviSelect.value));
}

function getEffectiveWingValue() {
 if (isCustomWingMode()) {
 return customWingInput ? customWingInput.value.trim() : '';
 }
 return wingSelect ? wingSelect.value : '';
}

function getEffectiveWingDisplay() {
 if (isCustomWingMode()) {
 return customWingInput ? customWingInput.value.trim() : '';
 }
 return wingSelect.options[wingSelect.selectedIndex]?.textContent || wingSelect.value;
}

const PADHAVI_AREA_MAP = {
 'பகுதி நிர்வாகி': {
 en: 'Pagudhi Name',
 ta: 'பகுதி பெயர்',
 phEn: 'Choose or type Pagudhi name',
 phTa: 'பகுதியைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்'
 },
 'நகர நிர்வாகி': {
 en: 'Nagaram Name',
 ta: 'நகரம் பெயர்',
 phEn: 'Choose or type Nagaram name',
 phTa: 'நகரத்தைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்'
 },
 'ஒன்றிய நிர்வாகி': {
 en: 'Ondriyam Name',
 ta: 'ஒன்றியம் பெயர்',
 phEn: 'Choose or type Ondriyam name',
 phTa: 'ஒன்றியத்தைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்'
 },
 'கிளை நிர்வாகி': {
 en: 'Kilai Name',
 ta: 'கிளை பெயர்',
 phEn: 'Choose or type Kilai name',
 phTa: 'கிளையைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்'
 }
};

function renderPadhaviAreaMenu(filterText = '') {
 if (!padhaviAreaMenu || !padhaviAreaGroup || padhaviAreaGroup.hidden) return;
 if (!districtSelect.value) {
 padhaviAreaMenu.innerHTML = `<li class="combobox-empty">${
 currentLang === 'ta'
 ? 'முதலில் மேலே மாவட்டத்தைத் தேர்ந்தெடுக்கவும்'
 : 'Please select a District first'
 }</li>`;
 return;
 }

 const q = filterText.trim().toLowerCase();
 const matches = q
 ? currentAreaOptions.filter((name) => {
 const taLabel = getAreaLabel(name, 'ta').toLowerCase();
 return name.toLowerCase().includes(q) || taLabel.includes(q);
 })
 : currentAreaOptions;

 padhaviAreaMenu.innerHTML = '';
 if (matches.length === 0) {
 const emptyLi = document.createElement('li');
 emptyLi.className = 'combobox-empty';
 emptyLi.textContent = currentLang === 'ta'
 ? 'பட்டியலில் இல்லை — நீங்கள் தட்டச்சு செய்ததைப் பயன்படுத்தலாம்'
 : 'No exact match — you can keep typing your custom value';
 padhaviAreaMenu.appendChild(emptyLi);
 return;
 }

 matches.forEach((enName) => {
 const label = getAreaLabel(enName, currentLang);
 const li = document.createElement('li');
 li.className = 'combobox-item';
 li.textContent = label;
 li.setAttribute('role', 'option');
 li.addEventListener('mousedown', (e) => {
 e.preventDefault();
 padhaviAreaInput.value = label;
 padhaviAreaMenu.hidden = true;
 setFieldError('padhaviArea', '');
 updateFormProgress();
 });
 padhaviAreaMenu.appendChild(li);
 });
}

function updatePadhaviAreaField(preserveValue = false) {
 if (!padhaviAreaGroup || !padhaviAreaInput || !padhaviAreaLabel) return;
 const padhaviVal = padhaviSelect ? padhaviSelect.value : '';
 const isSpecial = SPECIAL_UNIT_PADHAVIS.has(padhaviVal);
 if (padhaviAreaMenu) padhaviAreaMenu.hidden = true;

 if (specialUnitGroup) {
 specialUnitGroup.hidden = !isSpecial;
 if (!isSpecial) {
 specialUnitCheckboxes.forEach((cb) => {
 cb.checked = false;
 });
 setFieldError('specialUnit', '');
 }
 }

 let cfg = PADHAVI_AREA_MAP[padhaviVal];
 let areaLookupPadhavi = padhaviVal;

 if (isSpecial) {
 const tickedUnit = getSelectedSpecialUnit();
 if (!tickedUnit) {
 currentAreaOptions = [];
 padhaviAreaGroup.hidden = true;
 padhaviAreaInput.required = false;
 padhaviAreaInput.value = '';
 setFieldError('padhaviArea', '');
 return;
 }
 cfg = UNIT_TICK_AREA_MAP[tickedUnit];
 areaLookupPadhavi = cfg.sourcePadhavi;
 }

 if (!cfg) {
 currentAreaOptions = [];
 padhaviAreaGroup.hidden = true;
 padhaviAreaInput.required = false;
 padhaviAreaInput.value = '';
 setFieldError('padhaviArea', '');
 return;
 }

 currentAreaOptions = getPadhaviAreaOptions(districtSelect.value, areaLookupPadhavi);
 padhaviAreaGroup.hidden = false;
 padhaviAreaInput.required = true;
 padhaviAreaLabel.textContent = currentLang === 'ta' ? cfg.ta : cfg.en;
 padhaviAreaInput.placeholder = currentLang === 'ta' ? cfg.phTa : cfg.phEn;
 if (!preserveValue) {
 padhaviAreaInput.value = '';
 }
}

specialUnitCheckboxes.forEach((cb) => {
 cb.addEventListener('change', () => {
 if (cb.checked) {
 specialUnitCheckboxes.forEach((other) => {
 if (other !== cb) other.checked = false;
 });
 setFieldError('specialUnit', '');
 }
 updatePadhaviAreaField(false);
 updateFormProgress();
 });
});

if (padhaviAreaInput && padhaviAreaMenu) {
 padhaviAreaInput.addEventListener('focus', () => {
 renderPadhaviAreaMenu(padhaviAreaInput.value);
 padhaviAreaMenu.hidden = false;
 });
 padhaviAreaInput.addEventListener('click', () => {
 renderPadhaviAreaMenu(padhaviAreaInput.value);
 padhaviAreaMenu.hidden = false;
 });
 padhaviAreaInput.addEventListener('input', () => {
 renderPadhaviAreaMenu(padhaviAreaInput.value);
 padhaviAreaMenu.hidden = false;
 });
 padhaviAreaInput.addEventListener('keydown', (e) => {
 if (e.key === 'Escape') {
 padhaviAreaMenu.hidden = true;
 }
 });
 document.addEventListener('click', (e) => {
 if (padhaviAreaCombobox && !padhaviAreaCombobox.contains(e.target)) {
 padhaviAreaMenu.hidden = true;
 }
 });
}

const DEFAULT_PORUPPU_OPTIONS = [
 { value: 'Thalaivar', en: 'President', ta: 'தலைவர்' },
 { value: 'Thunai Thalaivar', en: 'Vice President', ta: 'துணைத் தலைவர்' },
 { value: 'Seyalalar', en: 'Secretary', ta: 'செயலாளர்' },
 { value: 'Thunai Seyalalar', en: 'Joint Secretary', ta: 'துணைச் செயலாளர்' },
 { value: 'Member', en: 'Member', ta: 'நிர்வாகிகள்' }
];

const MAVATTA_PORUPPU_OPTIONS = [
 { value: 'மாவட்டத் தலைவர்', en: 'President', ta: 'தலைவர்' },
 { value: 'மாவட்டச் செயலாளர்', en: 'Secretary', ta: 'செயலாளர்' },
 { value: 'மாவட்ட பொருளாளர்', en: 'Treasurer', ta: 'பொருளாளர்' },
 { value: 'மாவட்டத் துணைத் தலைவர்', en: 'Vice President', ta: 'துணைத் தலைவர்' },
 { value: 'மாவட்டத் துணைச் செயலாளர்', en: 'Deputy Secretary', ta: 'துணைச் செயலாளர்' },
 { value: 'மாவட்ட இணைச்செயலாளர்', en: 'Joint Secretary', ta: 'இணைச்செயலாளர்' },
 { value: 'மாவட்ட கௌரவ தலைவர்', en: 'Honorary President', ta: 'கௌரவ தலைவர்' },
 { value: 'மாவட்ட சட்ட ஆலோசகர்', en: 'Legal Advisor', ta: 'சட்ட ஆலோசகர்' },
 { value: 'மாவட்ட ஒருங்கிணைப்பாளர்', en: 'Coordinator', ta: 'ஒருங்கிணைப்பாளர்' },
 { value: 'மாவட்ட அமைப்பாளர்', en: 'Organizer', ta: 'அமைப்பாளர்' },
 { value: 'மாவட்ட ஆலோசகர்', en: 'Advisor', ta: 'ஆலோசகர்' },
 { value: 'மாவட்ட காப்பாளர்', en: 'Patron', ta: 'காப்பாளர்' }
];

const COMMON_EXTRA_PORUPPU = [
 { value: 'மாவட்ட செய்தி தொடர்பாளர்', en: 'Spokesperson', ta: 'செய்தி தொடர்பாளர்' },
 { value: 'மாவட்ட பிரதிநிதி', en: 'Representative', ta: 'பிரதிநிதி' }
];

const SIX_ROLE_PADHAVIS = new Set([
 'இளைஞர் அணி நிர்வாகி',
 'பகுதி நிர்வாகி',
 'நகர நிர்வாகி',
 'ஒன்றிய நிர்வாகி',
 'கிளை நிர்வாகி',
 'தொகுதி நிர்வாகி'
]);

const isEnglishOnlyPortal = () => {
 const p = window.location.pathname.toLowerCase();
 return p.includes('mumbai.html') || p.includes('kerala.html') || p.includes('andhra.html');
};

function updatePoruppuOptions(preserveSelection = true) {
 if (!wingSelect) return;

 if (isEnglishOnlyPortal()) {
 if (wingSelectWrap) wingSelectWrap.hidden = false;
 if (customWingInput) {
 customWingInput.hidden = true;
 customWingInput.required = false;
 customWingInput.value = '';
 }
 wingSelect.required = true;
 const previousVal = preserveSelection ? wingSelect.value : '';
 const enRoles = [
 'President',
 'Vice President',
 'Secretary',
 'Joint Secretary',
 'Treasurer'
 ];
 wingSelect.innerHTML = '';
 const placeholder = document.createElement('option');
 placeholder.value = '';
 placeholder.textContent = '-- Select Role --';
 wingSelect.appendChild(placeholder);
 enRoles.forEach((role) => {
 const opt = document.createElement('option');
 opt.value = role;
 opt.textContent = role;
 wingSelect.appendChild(opt);
 });
 wingSelect.value = preserveSelection && enRoles.includes(previousVal) ? previousVal : '';
 return;
 }
 const customMode = isCustomWingMode();
 if (wingSelectWrap) wingSelectWrap.hidden = customMode;
 if (customWingInput) {
 customWingInput.hidden = !customMode;
 customWingInput.required = customMode;
 if (!customMode) {
 customWingInput.value = '';
 }
 }
 wingSelect.required = !customMode;

 if (customMode) {
 setFieldError('wing', '');
 return;
 }

 const previousVal = preserveSelection ? wingSelect.value : '';
 const selectedPadhavi = padhaviSelect ? padhaviSelect.value : '';
 const list =
 selectedPadhavi === 'தொகுதி நிர்வாகி'
 ? [{ value: 'தொகுதி பொறுப்பாளர்', en: 'Thoguthi Poruppalar (தொகுதி பொறுப்பாளர்)', ta: 'தொகுதி பொறுப்பாளர்' }]
 : [...MAVATTA_PORUPPU_OPTIONS, ...COMMON_EXTRA_PORUPPU];

 wingSelect.innerHTML = '';
 const placeholder = document.createElement('option');
 placeholder.value = '';
 placeholder.textContent = currentLang === 'ta'
 ? '-- பொறுப்பைத் தேர்ந்தெடுக்கவும் --'
 : '-- Select Role --';
 wingSelect.appendChild(placeholder);

 list.forEach((item) => {
 const opt = document.createElement('option');
 opt.value = item.value;
 opt.textContent = currentLang === 'ta' ? item.ta : item.en;
 wingSelect.appendChild(opt);
 });

 if (preserveSelection && list.some((item) => item.value === previousVal)) {
 wingSelect.value = previousVal;
 } else {
 wingSelect.value = '';
 }
}
const photoInput = document.getElementById('photoInput');
const photoUploadLabel = document.getElementById('photoUploadLabel');
const resetFormBtn = document.getElementById('resetFormBtn');

// Success Modal
const successModal = document.getElementById('successModal');
const closeSuccessBtn = document.getElementById('closeSuccessBtn');

let uploadedPhotoDataUrl = '';

function generateMemberId(districtName) {
 const code = getDistrictCode(districtName);
 const existing = getMembers();
 const distCount = existing.filter(
  (m) => (m.districtCode || getDistrictCode(m.district)) === code
 ).length;
 let seq = distCount + 1;
 let candidate = `DNI-${code}-2026-${String(seq).padStart(4, '0')}`;
 while (existing.some((m) => m.id === candidate)) {
  seq += 1;
  candidate = `DNI-${code}-2026-${String(seq).padStart(4, '0')}`;
 }
 return candidate;
}

function updateDistrictHint() {
 const path = window.location.pathname.toLowerCase();
 const isMumbai = path.includes('mumbai.html');
 const isKerala = path.includes('kerala.html');
 const isAndhra = path.includes('andhra.html');
 const distName = districtSelect.value.trim();

 if (isMumbai || isKerala || isAndhra) {
 const stateLabel = isMumbai ? 'Maharashtra' : isKerala ? 'Kerala' : 'Andhra Pradesh';
 const code = isMumbai ? 'MH' : isKerala ? 'KER' : 'AP';
 districtCodeHint.textContent = distName
 ? `Code: ${code} • ${stateLabel} (${distName})`
 : `Enter your ${stateLabel} district or area`;
 return;
 }

 if (distName) {
 const code = getDistrictCode(distName);
 districtCodeHint.textContent = currentLang === 'ta'
 ? `மாவட்டக் குறியீடு: ${code} • தமிழ்நாடு (${TAMIL_NADU_DISTRICTS.length} மாவட்டங்கள்)`
 : `District Code: ${code} • Tamil Nadu (${TAMIL_NADU_DISTRICTS.length} Districts)`;
 } else {
 districtCodeHint.textContent = currentLang === 'ta'
 ? 'உங்கள் மாவட்டக் குறியீட்டைப் பெற மாவட்டத்தைத் தேர்ந்தெடுக்கவும்'
 : 'Select a district to assign your district code';
 }
}

function setFieldError(id, message) {
 const inputEl = document.getElementById(id);
 const errorEl = document.getElementById(`${id}Error`);
 if (inputEl) {
 inputEl.classList.toggle('is-invalid', Boolean(message));
 }
 if (errorEl) {
 errorEl.textContent = message || '';
 }
}

function clearStepErrors(fields) {
 fields.forEach((f) => setFieldError(f, ''));
}

function clearAllErrors() {
 const fields = [
 'district',
 'houseNo',
 'address',
 'pincode',
 'padhavi',
 'specialUnit',
 'padhaviArea',
 'fullName',
 'guardianName',
 'dob',
 'gender',
 'bloodGroup',
 'aadhaar',
 'mobile',
 'email',
 'wing',
 'declaration'
 ];
 fields.forEach((f) => setFieldError(f, ''));
}

const formSteps = document.querySelectorAll('.form-step');
let currentStep = 1;

function showStep(stepNum, scrollToForm = false) {
 currentStep = stepNum;
 formSteps.forEach((stepEl) => {
 stepEl.hidden = Number(stepEl.dataset.step) !== stepNum;
 });
 [stepPill1, stepPill2, stepPill3].forEach((pill, idx) => {
 if (pill) {
 pill.classList.toggle('is-active', idx + 1 === stepNum);
 }
 });
 if (scrollToForm) {
 document.getElementById('-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
 }
}

function validateStep(stepNum) {
 let isValid = true;
 let firstInvalidEl = null;

 const markInvalid = (id, msg) => {
 setFieldError(id, msg);
 isValid = false;
 if (!firstInvalidEl) {
 firstInvalidEl = document.getElementById(id);
 }
 };

 const ta = currentLang === 'ta';
 if (stepNum === 1) {
 clearStepErrors(['district', 'houseNo', 'address', 'pincode', 'padhavi', 'specialUnit', 'padhaviArea']);
 if (!districtSelect.value) {
 markInvalid('district', ta ? 'தயவுசெய்து உங்கள் மாவட்டத்தைத் தேர்ந்தெடுக்கவும்.' : 'Please select your district.');
 }
 if (!document.getElementById('houseNo').value.trim()) {
 markInvalid('houseNo', ta ? 'வீட்டு எண் கட்டாயம்.' : 'House No. / Door No. is required.');
 }
 if (!document.getElementById('address').value.trim()) {
 markInvalid('address', ta ? 'வீட்டு முகவரி கட்டாயம்.' : 'Residential address is required.');
 }

 const pincode = document.getElementById('pincode').value.trim();
 if (!/^\d{6}$/.test(pincode)) {
 markInvalid('pincode', ta ? 'சரியான 6 இலக்க அஞ்சல் குறியீட்டை உள்ளிடவும்.' : 'Enter a valid 6-digit Tamil Nadu pincode.');
 }

 if (!document.getElementById('padhavi').value.trim()) {
 markInvalid('padhavi', ta ? 'பதவி கட்டாயம்.' : 'Padhavi is required.');
 }

 if (specialUnitGroup && !specialUnitGroup.hidden && !getSelectedSpecialUnit()) {
 markInvalid('specialUnit', ta ? 'மாவட்டம் / தொகுதி / பகுதி / கிளை / நகரம் / ஒன்றியம் ஒன்றைத் தேர்ந்தெடுக்கவும்.' : 'Please tick one unit type.');
 }

 if (padhaviAreaGroup && !padhaviAreaGroup.hidden && !padhaviAreaInput.value.trim()) {
 const labelTxt = padhaviAreaLabel ? padhaviAreaLabel.textContent : (ta ? 'பகுதி பெயர்' : 'Area Name');
 markInvalid('padhaviArea', ta ? `${labelTxt} கட்டாயம்.` : `${labelTxt} is required.`);
 }
 } else if (stepNum === 2) {
 clearStepErrors(['fullName', 'guardianName', 'dob', 'gender', 'bloodGroup', 'aadhaar']);
 if (!fullNameInput.value.trim()) markInvalid('fullName', ta ? 'முழுப் பெயர் கட்டாயம்.' : 'Full name is required.');
 if (!document.getElementById('guardianName').value.trim()) {
 markInvalid('guardianName', ta ? 'தந்தை / துணைவர் பெயர் கட்டாயம்.' : "Father's or spouse's name is required.");
 }

  const dobVal = document.getElementById('dob').value.trim();
  if (!dobVal) {
    markInvalid('dob', ta ? 'பிறந்த தேதி கட்டாயம்.' : 'Date of birth is required.');
  } else {
    const m = dobVal.match(/^(\d{2})[\/-](\d{2})[\/-](\d{4})$/);
    if (!m) {
      markInvalid('dob', ta ? 'DD/MM/YYYY வடிவில் பிறந்த தேதியை உள்ளிடவும்.' : 'Enter date of birth as DD/MM/YYYY.');
    } else {
      const dd = parseInt(m[1], 10);
      const mm = parseInt(m[2], 10);
      const yyyy = parseInt(m[3], 10);
      const dobDate = new Date(yyyy, mm - 1, dd);
      const today = new Date();
      if (
        dobDate.getFullYear() !== yyyy ||
        dobDate.getMonth() !== mm - 1 ||
        dobDate.getDate() !== dd ||
        yyyy < 1900 ||
        dobDate > today
      ) {
        markInvalid('dob', ta ? 'சரியான பிறந்த தேதியை உள்ளிடவும்.' : 'Enter a valid date of birth.');
      }
    }
  }

 if (!document.getElementById('gender').value) markInvalid('gender', ta ? 'பாலினத்தைத் தேர்ந்தெடுக்கவும்.' : 'Please select gender.');
 if (!bloodGroupSelect.value) markInvalid('bloodGroup', ta ? 'இரத்த வகையைத் தேர்ந்தெடுக்கவும்.' : 'Please select blood group.');

 const aadhaar = document.getElementById('aadhaar').value.trim();
 if (!/^\d{12}$/.test(aadhaar)) {
 markInvalid('aadhaar', ta ? 'சரியான 12 இலக்க ஆதார் எண்ணை உள்ளிடவும்.' : 'Enter a valid 12-digit Aadhaar number.');
 }
 if (!uploadedPhotoDataUrl) {
 markInvalid('photoInput', ta ? 'தயவுசெய்து பாஸ்போர்ட் அளவு புகைப்படத்தைப் பதிவேற்றவும்.' : 'Please upload a passport size photo.');
 }
 } else if (stepNum === 3) {
 clearStepErrors(['mobile', 'email', 'wing', 'declaration']);
 const mobile = mobileInput.value.trim();
 if (!/^[6-9]\d{9}$/.test(mobile)) {
 markInvalid('mobile', ta ? 'சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்.' : 'Enter a valid 10-digit Indian mobile number.');
 }

 const email = document.getElementById('email').value.trim();
 if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
 markInvalid('email', ta ? 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.' : 'Enter a valid email address.');
 }

 if (!getEffectiveWingValue()) {
 setFieldError('wing', ta ? 'பொறுப்பைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்.' : 'Please enter or select a role.');
 isValid = false;
 if (!firstInvalidEl) {
 firstInvalidEl = isCustomWingMode() ? customWingInput : wingSelect;
 }
 }

 if (!document.getElementById('declaration').checked) {
 markInvalid('declaration', ta ? 'தயவுசெய்து உறுதிமொழியை ஏற்கவும்.' : 'Please accept the membership declaration.');
 }
 }

 if (firstInvalidEl) {
 firstInvalidEl.focus();
 }

 return isValid;
}

function validateForm() {
 for (let s = 1; s <= 3; s++) {
 if (!validateStep(s)) {
 showStep(s, true);
 return false;
 }
 }
 return true;
}

document.querySelectorAll('.next-step-btn').forEach((btn) => {
 btn.addEventListener('click', () => {
 const nextStep = Number(btn.dataset.next);
 if (validateStep(currentStep)) {
 showStep(nextStep, true);
 }
 });
});

document.querySelectorAll('.prev-step-btn').forEach((btn) => {
 btn.addEventListener('click', () => {
 const prevStep = Number(btn.dataset.prev);
 showStep(prevStep, true);
 });
});

photoInput.addEventListener('change', (e) => {
 const file = e.target.files[0];
 if (!file) return;

 if (file.size > 2 * 1024 * 1024) {
 alert('Please upload a photo smaller than 2MB.');
 photoInput.value = '';
 return;
 }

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
   uploadedPhotoDataUrl = canvas.toDataURL('image/jpeg', 0.88);
   photoUploadLabel.innerHTML = `<strong>Selected:</strong> ${file.name}`;
  };
  img.onerror = () => {
   uploadedPhotoDataUrl = reader.result;
   photoUploadLabel.innerHTML = `<strong>Selected:</strong> ${file.name}`;
  };
  img.src = reader.result;
 };
 reader.readAsDataURL(file);
});

sameAsMobileCheck.addEventListener('change', () => {
 if (sameAsMobileCheck.checked) {
 whatsappInput.value = mobileInput.value;
 whatsappInput.readOnly = true;
 } else {
 whatsappInput.readOnly = false;
 }
});

mobileInput.addEventListener('input', () => {
 mobileInput.value = mobileInput.value.replace(/\D/g, '').slice(0, 10);
 if (sameAsMobileCheck.checked) {
 whatsappInput.value = mobileInput.value;
 }
});

whatsappInput.addEventListener('input', () => {
 whatsappInput.value = whatsappInput.value.replace(/\D/g, '').slice(0, 10);
});

document.getElementById('pincode').addEventListener('input', (e) => {
 e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6);
});

document.getElementById('aadhaar').addEventListener('input', (e) => {
 e.target.value = e.target.value.replace(/\D/g, '').slice(0, 12);
});

if (districtSelect && districtSelect.tagName !== 'SELECT') {
 districtSelect.addEventListener('input', () => {
 updateDistrictHint();
 updateFormProgress();
 });
}

districtSelect.addEventListener('change', () => {
 updateDistrictHint();
 updatePadhaviAreaField(false);
 updateFormProgress();
});

if (padhaviSelect) {
 padhaviSelect.addEventListener('change', () => {
 updatePadhaviAreaField(false);
 updatePoruppuOptions(true);
 updateFormProgress();
 });
}

function getLockedTnDistrict() {
 const p = window.location.pathname.toLowerCase();
 if (p.includes('mumbai.html') || p.includes('kerala.html') || p.includes('andhra.html')) return '';
 let d = '';
 try {
 d = localStorage.getItem('dni_tn_user_district') || sessionStorage.getItem('dni_tn_user_district') || '';
 } catch {
 d = sessionStorage.getItem('dni_tn_user_district') || '';
 }
 return d && d !== '__STATE__' ? d : '';
}

function enforceLockedTnDistrict() {
 const locked = getLockedTnDistrict();
 if (!locked || !districtSelect || districtSelect.tagName !== 'SELECT') return;
 const match = window.DNI_PORTAL.TAMIL_NADU_DISTRICTS.find(
 (d) => d.name === locked || d.taName === locked
 );
 const label = match ? (currentLang === 'ta' ? match.taName : match.name) : locked;
 const code = match ? match.code : getDistrictCode(locked);
 districtSelect.innerHTML = '';
 const opt = document.createElement('option');
 opt.value = match ? match.name : locked;
 opt.dataset.code = code;
 opt.textContent = label;
 opt.selected = true;
 districtSelect.appendChild(opt);
 districtSelect.value = opt.value;
 districtSelect.disabled = true;
}

function resetAll() {
 form.reset();
 enforceLockedTnDistrict();
 clearAllErrors();
 whatsappInput.readOnly = false;
 uploadedPhotoDataUrl = '';
 photoUploadLabel.innerHTML =
 '<strong>Click to upload photo</strong> or drag &amp; drop (JPG, PNG up to 2MB)';
 updateDistrictHint();
 updatePadhaviAreaField();
 updatePoruppuOptions(false);
 updateFormProgress();
 showStep(1);
}

// Live Form Progress Bar
const progressBarFill = document.getElementById('progressBarFill');
const progressPercentText = document.getElementById('progressPercentText');
const stepPill1 = document.getElementById('stepPill1');
const stepPill2 = document.getElementById('stepPill2');
const stepPill3 = document.getElementById('stepPill3');

const step3FinalActions = document.getElementById('step3FinalActions');
const step3UnlockHint = document.getElementById('step3UnlockHint');
const previewFormBtn = document.getElementById('previewFormBtn');
const formPreviewModal = document.getElementById('formPreviewModal');
const previewContent = document.getElementById('previewContent');
const closePreviewBtn = document.getElementById('closePreviewBtn');
const editFromPreviewBtn = document.getElementById('editFromPreviewBtn');
const confirmSubmitFromPreviewBtn = document.getElementById('confirmSubmitFromPreviewBtn');

function updateFormProgress() {
 const s1 = [
 districtSelect.value,
 document.getElementById('houseNo').value.trim(),
 document.getElementById('address').value.trim(),
 /^\d{6}$/.test(document.getElementById('pincode').value.trim()) ? 'ok' : '',
 document.getElementById('padhavi').value.trim()
 ];
 if (specialUnitGroup && !specialUnitGroup.hidden) {
 s1.push(getSelectedSpecialUnit());
 }
 if (padhaviAreaGroup && !padhaviAreaGroup.hidden) {
 s1.push(padhaviAreaInput.value.trim());
 }
 const s2 = [
 fullNameInput.value.trim(),
 document.getElementById('guardianName').value.trim(),
 document.getElementById('dob').value,
 document.getElementById('gender').value,
 bloodGroupSelect.value,
 /^\d{12}$/.test(document.getElementById('aadhaar').value.trim()) ? 'ok' : ''
 ];
 const s3 = [
 /^[6-9]\d{9}$/.test(mobileInput.value.trim()) ? 'ok' : '',
 getEffectiveWingValue(),
 document.getElementById('declaration').checked ? 'ok' : ''
 ];

 const all = [...s1, ...s2, ...s3];
 const doneCount = all.filter(Boolean).length;
 const pct = Math.round((doneCount / all.length) * 100);
 const allComplete = doneCount === all.length;

 if (progressBarFill) progressBarFill.style.width = `${pct}%`;
 if (progressPercentText) {
 progressPercentText.textContent = currentLang === 'ta'
 ? `${pct}% நிறைவடைந்தது`
 : `${pct}% Completed`;
 }
 if (stepPill1) stepPill1.classList.toggle('is-done', s1.every(Boolean));
 if (stepPill2) stepPill2.classList.toggle('is-done', s2.every(Boolean));
 if (stepPill3) stepPill3.classList.toggle('is-done', s3.every(Boolean));

 if (step3FinalActions) step3FinalActions.hidden = !allComplete;
 if (step3UnlockHint) step3UnlockHint.hidden = allComplete;
}

function buildPreviewSection(title, rows) {
 const esc = window.DNI_PORTAL.escapeHtml;
 const items = rows
 .map(
 ([label, val]) => `
 <div>
 <dt>${esc(label)}</dt>
 <dd>${esc(val || '—')}</dd>
 </div>
 `
 )
 .join('');
 return `
 <div class="preview-section-card">
 <h4>${esc(title)}</h4>
 <dl class="preview-list">${items}</dl>
 </div>
 `;
}

if (previewFormBtn) {
 previewFormBtn.addEventListener('click', () => {
 if (!validateForm()) return;
 const ta = currentLang === 'ta';
 const distDisplay = (districtSelect.options?.[districtSelect.selectedIndex]?.textContent || districtSelect.value).replace(/^\d+\.\s*/, '').trim();
 const padhaviDisplay = padhaviSelect.options[padhaviSelect.selectedIndex]?.textContent || padhaviSelect.value;
 const genderEl = document.getElementById('gender');
 const genderDisplay = genderEl.options[genderEl.selectedIndex]?.textContent || genderEl.value;

 const s1Fields = [
 [ta ? 'மாவட்டம்' : 'District', distDisplay],
 [ta ? 'வீட்டு எண்' : 'House No. / Door No.', document.getElementById('houseNo').value.trim()],
 [ta ? 'வீட்டு முகவரி' : 'Residential Address', document.getElementById('address').value.trim()],
 [ta ? 'அஞ்சல் குறியீடு' : 'Pincode', document.getElementById('pincode').value.trim()],
 [ta ? 'பதவி' : 'Padhavi', padhaviDisplay]
 ];
 if (padhaviAreaGroup && !padhaviAreaGroup.hidden) {
 s1Fields.push([padhaviAreaLabel.textContent, padhaviAreaInput.value.trim()]);
 }
 const s1Html = buildPreviewSection(ta ? '01 மாவட்டம் & பகுதி' : '01 District & Area', s1Fields);
 const s2Html = buildPreviewSection(ta ? '02 தனிப்பட்ட விவரம்' : '02 Personal Info', [
 [ta ? 'முழுப் பெயர்' : 'Full Name', fullNameInput.value.trim()],
 [ta ? 'தந்தை / துணைவர் பெயர்' : "Father's / Spouse's Name", document.getElementById('guardianName').value.trim()],
 [ta ? 'பிறந்த தேதி' : 'Date of Birth', document.getElementById('dob').value],
 [ta ? 'பாலினம்' : 'Gender', genderDisplay],
 [ta ? 'இரத்த வகை' : 'Blood Group', bloodGroupSelect.value],
 [ta ? 'ஆதார் எண்' : 'Aadhaar Number', document.getElementById('aadhaar').value.trim()],
 [ta ? 'பாஸ்போர்ட் புகைப்படம்' : 'Passport Photo', uploadedPhotoDataUrl ? (ta ? 'பதிவேற்றப்பட்டது' : 'Uploaded') : (ta ? 'பதிவேற்றப்படவில்லை' : 'Not uploaded')]
 ]);
 const s3Html = buildPreviewSection(ta ? '03 தொடர்பு & பொறுப்பு' : '03 Contact & Wing', [
 [ta ? 'கைபேசி எண்' : 'Mobile Number', `+91 ${mobileInput.value.trim()}`],
 [ta ? 'வாட்ஸ்அப் எண்' : 'WhatsApp Number', `+91 ${whatsappInput.value.trim() || mobileInput.value.trim()}`],
 [ta ? 'மின்னஞ்சல்' : 'Email Address', document.getElementById('email').value.trim()],
 [ta ? 'பொறுப்பு / பிரிவு' : 'Preferred Role', getEffectiveWingDisplay()],
 [ta ? 'அவசர இரத்த தானம்' : 'Emergency Blood Donor', document.getElementById('bloodDonor').checked ? (ta ? 'ஆம்' : 'Yes') : (ta ? 'இல்லை' : 'No')]
 ]);
 previewContent.innerHTML = s1Html + s2Html + s3Html;
 formPreviewModal.hidden = false;
 });
}

if (closePreviewBtn) {
 closePreviewBtn.addEventListener('click', () => {
 formPreviewModal.hidden = true;
 });
}

if (editFromPreviewBtn) {
 editFromPreviewBtn.addEventListener('click', () => {
 formPreviewModal.hidden = true;
 });
}

if (confirmSubmitFromPreviewBtn) {
 confirmSubmitFromPreviewBtn.addEventListener('click', () => {
 formPreviewModal.hidden = true;
 form.requestSubmit();
 });
}

if (formPreviewModal) {
 formPreviewModal.addEventListener('click', (e) => {
 if (e.target === formPreviewModal) {
 formPreviewModal.hidden = true;
 }
 });
}

form.addEventListener('input', updateFormProgress);
form.addEventListener('change', updateFormProgress);

// AI Assistant Chatbot
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotFab = document.getElementById('chatbotFab');
const openChatHeaderBtn = document.getElementById('openChatHeaderBtn');
const closeChatBtn = document.getElementById('closeChatBtn');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotForm = document.getElementById('chatbotForm');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotQuickChips = document.getElementById('chatbotQuickChips');

let currentLang = localStorage.getItem('dni_portal_lang') || 'ta';
let chatInitialized = false;

function addChatMessage(sender, htmlContent, actionConfig = null, msgId = null) {
 const msg = document.createElement('div');
 msg.className = `chat-msg ${sender}`;
 if (msgId) msg.id = msgId;
 msg.innerHTML = htmlContent;

 if (actionConfig) {
 const btn = document.createElement('button');
 btn.type = 'button';
 btn.className = 'chat-action-btn';
 btn.textContent = actionConfig.label;
 btn.addEventListener('click', actionConfig.onClick);
 msg.appendChild(document.createElement('br'));
 msg.appendChild(btn);
 }

 chatbotMessages.appendChild(msg);
 chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function openChatbot() {
 chatbotWindow.hidden = false;
 if (!chatInitialized) {
 chatInitialized = true;
 addChatMessage('bot', I18N[currentLang].aiGreeting, null, 'chatGreetingMsg');
 }
 chatbotInput.focus();
}

chatbotFab.addEventListener('click', () => {
 if (chatbotWindow.hidden) {
 openChatbot();
 } else {
 chatbotWindow.hidden = true;
 }
});

if (openChatHeaderBtn) {
 openChatHeaderBtn.addEventListener('click', openChatbot);
}

closeChatBtn.addEventListener('click', () => {
 chatbotWindow.hidden = true;
});

function getMissingFormFields() {
 const ta = currentLang === 'ta';
 const missing = [];
 if (!districtSelect.value) missing.push({ id: 'district', step: 1, label: ta ? 'மாவட்டம் (38 மாவட்டங்கள்)' : 'District (38 Districts)' });
 if (!document.getElementById('houseNo').value.trim()) missing.push({ id: 'houseNo', step: 1, label: ta ? 'வீட்டு எண்' : 'House No. / Door No.' });
 if (!document.getElementById('address').value.trim()) missing.push({ id: 'address', step: 1, label: ta ? 'முகவரி' : 'Residential Address' });
 if (!/^\d{6}$/.test(document.getElementById('pincode').value.trim())) {
 missing.push({ id: 'pincode', step: 1, label: ta ? '6 இலக்க அஞ்சல் குறியீடு (Pincode)' : '6-digit Pincode' });
 }
 if (!document.getElementById('padhavi').value.trim()) missing.push({ id: 'padhavi', step: 1, label: ta ? 'பதவி' : 'Padhavi' });
 if (specialUnitGroup && !specialUnitGroup.hidden && !getSelectedSpecialUnit()) {
 missing.push({ id: 'specialUnitGroup', step: 1, label: ta ? 'தொகுதி / கிளை / நகரம் / ஒன்றியம்' : 'Unit Type' });
 }
 if (padhaviAreaGroup && !padhaviAreaGroup.hidden && !padhaviAreaInput.value.trim()) {
 missing.push({ id: 'padhaviArea', step: 1, label: padhaviAreaLabel.textContent });
 }
 if (!fullNameInput.value.trim()) missing.push({ id: 'fullName', step: 2, label: ta ? 'முழுப் பெயர்' : 'Full Name' });
 if (!document.getElementById('guardianName').value.trim()) {
 missing.push({ id: 'guardianName', step: 2, label: ta ? 'தந்தை / துணைவர் பெயர்' : "Father's / Spouse's Name" });
 }
 if (!document.getElementById('dob').value) missing.push({ id: 'dob', step: 2, label: ta ? 'பிறந்த தேதி (18+)' : 'Date of Birth (18+)' });
 if (!document.getElementById('gender').value) missing.push({ id: 'gender', step: 2, label: ta ? 'பாலினம்' : 'Gender' });
 if (!bloodGroupSelect.value) missing.push({ id: 'bloodGroup', step: 2, label: ta ? 'இரத்த வகை' : 'Blood Group' });
 if (!/^\d{12}$/.test(document.getElementById('aadhaar').value.trim())) {
 missing.push({ id: 'aadhaar', step: 2, label: ta ? '12 இலக்க ஆதார் எண்' : '12-digit Aadhaar Number' });
 }
 if (!/^[6-9]\d{9}$/.test(mobileInput.value.trim())) {
 missing.push({ id: 'mobile', step: 3, label: ta ? '10 இலக்க கைபேசி எண்' : '10-digit Mobile Number' });
 }
 if (!getEffectiveWingValue()) {
 missing.push({
 id: isCustomWingMode() ? 'customWingInput' : 'wing',
 step: 3,
 label: ta ? 'விரும்பும் பொறுப்பு (Poruppu)' : 'Preferred Role'
 });
 }
 if (!document.getElementById('declaration').checked) {
 missing.push({ id: 'declaration', step: 3, label: ta ? 'உறுதிமொழி பெட்டி (Declaration)' : 'Membership Declaration checkbox' });
 }
 return missing;
}

function findMatchingDistrict(text) {
 const q = text.toLowerCase();
 const aliases = {
 trichy: 'Tiruchirappalli',
 tiruchi: 'Tiruchirappalli',
 திருச்சி: 'Tiruchirappalli',
 kanyakumari: 'Kanniyakumari',
 கன்னியாகுமரி: 'Kanniyakumari',
 kanchipuram: 'Kancheepuram',
 காஞ்சிபுரம்: 'Kancheepuram',
 tuticorin: 'Thoothukudi',
 தூத்துக்குடி: 'Thoothukudi',
 kovai: 'Coimbatore',
 கோவை: 'Coimbatore',
 கோயம்புத்தூர்: 'Coimbatore',
 nellai: 'Tirunelveli',
 திருநெல்வேலி: 'Tirunelveli',
 villupuram: 'Viluppuram',
 விழுப்புரம்: 'Viluppuram',
 சென்னை: 'Chennai',
 மதுரை: 'Madurai',
 சேலம்: 'Salem',
 ஈரோடு: 'Erode',
 தஞ்சாவூர்: 'Thanjavur',
 வேலூர்: 'Vellore',
 திருப்பூர்: 'Tiruppur',
 திண்டுக்கல்: 'Dindigul',
 நாமக்கல்: 'Namakkal',
 கரூர்: 'Karur',
 தேனி: 'Theni',
 கடலூர்: 'Cuddalore',
 நாகப்பட்டினம்: 'Nagapattinam',
 திருவாரூர்: 'Tiruvarur',
 புதுக்கோட்டை: 'Pudukkottai',
 சிவகங்கை: 'Sivagangai',
 விருதுநகர்: 'Virudhunagar',
 ராமநாதபுரம்: 'Ramanathapuram',
 தருமபுரி: 'Dharmapuri',
 கிருஷ்ணகிரி: 'Krishnagiri',
 நீலகிரி: 'Nilgiris',
 அரியலூர்: 'Ariyalur',
 பெரம்பலூர்: 'Perambalur',
 திருவள்ளூர்: 'Tiruvallur',
 திருவண்ணாமலை: 'Tiruvannamalai',
 செங்கல்பட்டு: 'Chengalpattu',
 கள்ளக்குறிச்சி: 'Kallakurichi',
 ராணிப்பேட்டை: 'Ranipet',
 திருப்பத்தூர்: 'Tirupathur',
 தென்காசி: 'Tenkasi',
 மயிலாடுதுறை: 'Mayiladuthurai'
 };
 for (const [alias, target] of Object.entries(aliases)) {
 if (q.includes(alias)) {
 return TAMIL_NADU_DISTRICTS.find((d) => d.name === target);
 }
 }
 return TAMIL_NADU_DISTRICTS.find((d) => q.includes(d.name.toLowerCase()));
}

function generateAiReply(rawText) {
 const q = rawText.trim().toLowerCase();
 const ta = currentLang === 'ta';

 // 1. Live form check
 if (
 q.includes('சரிபார்') ||
 q.includes('விடுபட்ட') ||
 q.includes('பிழை') ||
 q.includes('check') ||
 q.includes('missing') ||
 q.includes('error') ||
 q.includes('not submit')
 ) {
 const missing = getMissingFormFields();
 if (missing.length === 0) {
 return {
 html: ta
 ? 'உங்கள் படிவம் <strong>100% முழுமையாக</strong> நிரப்பப்பட்டுள்ளது! உங்கள் நிர்வாகிகள் எண்ணைப் பெற கீழே உள்ள <strong>Submit &amp; Get Member ID</strong> பொத்தானை அழுத்தவும்.'
 : 'Your form looks <strong>100% complete</strong>! Click <strong>Submit &amp; Get Member ID</strong> in Section 3 to receive your Member ID.',
 action: {
 label: ta ? 'சமர்ப்பி பொத்தானுக்குச் செல்' : 'Scroll to Submit Button',
 onClick: () => {
 showStep(3);
 document.querySelector('.form-step[data-step="3"] .step-nav').scrollIntoView({ behavior: 'smooth', block: 'center' });
 }
 }
 };
 }
 const previewList = missing.slice(0, 5).map((m) => `• ${m.label}`).join('<br>');
 const extra = missing.length > 5
 ? (ta ? `<br>...மேலும் ${missing.length - 5} விவரங்கள்.` : `<br>...and ${missing.length - 5} more.`)
 : '';
 const first = missing[0];
 return {
 html: ta
 ? `நீங்கள் இன்னும் <strong>${missing.length}</strong> விவரங்களை நிரப்ப வேண்டியுள்ளது:<br>${previewList}${extra}`
 : `You still need to complete <strong>${missing.length}</strong> field(s):<br>${previewList}${extra}`,
 action: {
 label: ta ? `${first.label} பகுதிக்குச் செல்` : `Jump to ${first.label}`,
 onClick: () => {
 showStep(first.step);
 const el = document.getElementById(first.id);
 if (el) {
 el.scrollIntoView({ behavior: 'smooth', block: 'center' });
 el.focus();
 }
 }
 }
 };
 }

 // 2. District detection
 const matchedDist = findMatchingDistrict(q);
 if (matchedDist) {
 return {
 html: ta
 ? `<strong>${matchedDist.name}</strong> எங்கள் 38 மாவட்டப் பட்டியலில் உள்ளது (குறியீடு: <strong>${matchedDist.code}</strong>). உங்கள் நிர்வாகிகள் எண் <code>DNI-${matchedDist.code}-2026-</code> எனத் தொடங்கும்.`
 : `<strong>${matchedDist.name}</strong> is in our 38-district directory (Code: <strong>${matchedDist.code}</strong>). Your Member ID will start with <code>DNI-${matchedDist.code}-2026-</code>.`,
 action: {
 label: ta ? `படிவத்தில் ${matchedDist.name} தேர்ந்தெடு` : `Select ${matchedDist.name} in Form`,
 onClick: () => {
 showStep(1);
 districtSelect.value = matchedDist.name;
 updateDistrictHint();
 updateFormProgress();
 districtSelect.scrollIntoView({ behavior: 'smooth', block: 'center' });
 }
 }
 };
 }

 // 3. How to join
 if (
 q.includes('எப்படி') ||
 q.includes('சேரு') ||
 q.includes('how') ||
 q.includes('join') ||
 q.includes('step') ||
 q.includes('register')
 ) {
 return {
 html: ta
 ? 'உறுப்பினராக சேர 3 எளிய படிகள்:<br><strong>1.</strong> 38 மாவட்டங்களில் உங்கள் மாவட்டத்தையும் முகவரியையும் உள்ளிடவும்.<br><strong>2.</strong> உங்கள் தனிப்பட்ட விவரங்களை (18+ வயது, இரத்த வகை, விருப்பப் புகைப்படம்) நிரப்பவும்.<br><strong>3.</strong> 10 இலக்க கைபேசி எண், விரும்பும் பிரிவு, மற்றும் உறுதிமொழியைத் தேர்வு செய்து சமர்ப்பிக்கவும்!'
 : 'Joining takes 3 quick steps:<br><strong>1.</strong> Select your district (38 districts) &amp; enter address.<br><strong>2.</strong> Fill in personal details (18+ years, blood group, optional photo).<br><strong>3.</strong> Enter your 10-digit mobile, pick a Narpani wing, accept the declaration, preview, and submit!'
 };
 }

 // 4. After submit / Member ID / Card
 if (
 q.includes('சமர்ப்பி') ||
 q.includes('பிறகு') ||
 q.includes('அட்டை') ||
 q.includes('எண்') ||
 q.includes('after') ||
 q.includes('submit') ||
 q.includes('id') ||
 q.includes('card') ||
 q.includes('copy')
 ) {
 return {
 html: ta
 ? 'படிவத்தைச் சமர்ப்பித்த உடனே, உங்கள் <strong>நிர்வாகிகள் எண் (Member ID)</strong> பாப்-அப் திரையில் தோன்றும். அதை <strong>Copy Member ID</strong> மூலம் நகலெடுக்கலாம். உங்கள் அதிகாரப்பூர்வ நிர்வாகிகள் அட்டை நிர்வாகத் தளத்தில் (Admin Portal) பராமரிக்கப்படும்.'
 : 'Right after submitting, a popup will show your unique <strong>Member ID</strong> with a one-click <strong>Copy Member ID</strong> button. Your official ID Card and full profile are managed by coordinators in the Admin Portal.'
 };
 }

 // 5. Wings
 if (q.includes('பிரிவு') || q.includes('wing') || q.includes('role') || q.includes('choose')) {
 return {
 html: ta
 ? 'உங்கள் ஆர்வத்திற்கு ஏற்ப பிரிவைத் தேர்வு செய்யலாம்:<br>• <strong>General Member</strong> — மாவட்ட சமூக நலப் பணிகள்<br>• <strong>Youth / Women\'s Wing</strong> — இளைஞர் &amp; மகளிர் நலன்<br>• <strong>Blood Donation &amp; Medical</strong> — இரத்ததானம் &amp; மருத்துவ உதவி<br>• <strong>Education / Social Media</strong> — கல்வி உதவி &amp; விழிப்புணர்வு'
 : 'You can pick any wing that matches your interest:<br>• <strong>General Member</strong> — District community service<br>• <strong>Youth / Women\'s Wing</strong> — Local outreach &amp; empowerment<br>• <strong>Blood Donation &amp; Medical</strong> — Emergency relief<br>• <strong>Education / Social Media</strong> — Student support &amp; awareness'
 };
 }

 // 6. Photo / Age
 if (q.includes('புகைப்படம்') || q.includes('photo') || q.includes('image') || q.includes('upload')) {
 return {
 html: ta
 ? 'பாஸ்போர்ட் அளவு புகைப்படம் பதிவேற்றுவது <strong>விருப்பத்திற்குரியது</strong>. நிர்வாக அட்டையில் உங்கள் படம் இடம்பெற <strong>2MB-க்குக் குறைவான</strong> JPG, PNG அல்லது WebP படத்தைப் பதிவேற்றலாம்.'
 : 'Uploading a passport photo is <strong>optional</strong>, but recommended so your Membership Card has your picture. Supported formats: JPG, PNG, or WebP up to <strong>2MB</strong>.'
 };
 }

 if (q.includes('வயது') || q.includes('பிறந்த') || q.includes('age') || q.includes('dob') || q.includes('birth')) {
 return {
 html: ta
 ? 'தனுஷ் நற்பணி இயக்கத்தில் உறுப்பினராக இணைய விண்ணப்பதாரருக்கு குறைந்தபட்சம் <strong>18 வயது</strong> பூர்த்தியாகியிருக்க வேண்டும்.'
 : 'Applicants must be at least <strong>18 years old</strong> to enroll as a member in Dhanush Narpani Iyakkam.'
 };
 }

 if (q.includes('வணக்கம்') || q.includes('vanakkam') || q.includes('hi') || q.includes('hello') || q.includes('help') || q.includes('உதவி')) {
 return {
 html: ta
 ? 'வணக்கம்! நீங்கள் கீழ்க்கண்டவாறு கேட்கலாம்:<br>• <em>"படிவத்தை சரிபார்"</em><br>• <em>"மதுரை"</em> அல்லது <em>"சென்னை"</em> (38 மாவட்டங்களில் எதுவும்)<br>• <em>"எந்த பிரிவை தேர்வு செய்வது?"</em><br>• <em>"சமர்ப்பித்த பிறகு என்ன நடக்கும்?"</em>'
 : 'Hello! Ask me things like:<br>• <em>"Check my form"</em><br>• <em>"Madurai"</em> (or any of the 38 districts)<br>• <em>"Which wing should I choose?"</em><br>• <em>"After submit?"</em>'
 };
 }

 if (q.includes('நன்றி') || q.includes('thank') || q.includes('nandri')) {
 return {
 html: ta
 ? 'நன்றி! உதவுவதில் மகிழ்ச்சி. படிவத்தைச் சமர்ப்பிப்பதற்கு முன் வேறு ஏதேனும் உதவி தேவைப்பட்டால் கேளுங்கள்.'
 : 'Thank you! Glad to help. Let me know if you need any guidance before submitting your membership application.'
 };
 }

 return {
 html: ta
 ? '<strong>38 மாவட்டத் தேர்வு</strong>, <strong>பிரிவு தேர்வு</strong>, <strong>புகைப்படம்/வயது விதிகள்</strong>, அல்லது உங்கள் படிவத்தில் <strong>விடுபட்ட விவரங்களைச் சரிபார்க்க</strong> நான் உதவ முடியும். கீழே உள்ள விரைவுப் பொத்தான்களை அழுத்திப் பாருங்கள்!'
 : 'I can help you with the <strong>38-district selection</strong>, <strong>choosing a Narpani wing</strong>, <strong>photo/age rules</strong>, or <strong>checking missing fields</strong> in your form. Try tapping one of the quick buttons below!'
 };
}

function handleUserChat(text) {
 const clean = text.trim();
 if (!clean) return;

 addChatMessage('user', window.DNI_PORTAL.escapeHtml(clean));
 const reply = generateAiReply(clean);
 setTimeout(() => {
 addChatMessage('bot', reply.html, reply.action || null);
 }, 180);
}

chatbotForm.addEventListener('submit', (e) => {
 e.preventDefault();
 const val = chatbotInput.value;
 chatbotInput.value = '';
 handleUserChat(val);
});

chatbotQuickChips.addEventListener('click', (e) => {
 const chip = e.target.closest('.chip-btn');
 if (chip) {
 handleUserChat(chip.dataset.prompt);
 }
});

resetFormBtn.addEventListener('click', resetAll);

let isSubmittingMember = false;

function showSavingPopup(show) {
 let overlay = document.getElementById('savingOverlayModal');
 if (!overlay && show) {
 overlay = document.createElement('div');
 overlay.id = 'savingOverlayModal';
 overlay.className = 'modal-backdrop saving-modal-backdrop';
 overlay.setAttribute('role', 'alertdialog');
 overlay.setAttribute('aria-modal', 'true');
 overlay.innerHTML = `
  <div class="modal-card saving-modal-card">
   <div class="saving-spinner" aria-hidden="true"></div>
   <h3 id="savingModalTitle">Please wait, saving...</h3>
   <p id="savingModalSub" class="modal-subtitle">Please wait while your details are being saved. Do not close or press submit again.</p>
  </div>
 `;
 document.body.appendChild(overlay);
 }
 if (!overlay) return;
 if (show) {
 const isTa = currentLang === 'ta';
 const tEl = overlay.querySelector('#savingModalTitle');
 const sEl = overlay.querySelector('#savingModalSub');
 if (tEl) {
 tEl.textContent = isTa ? 'தயவுசெய்து காத்திருக்கவும்...' : 'Please wait, saving...';
 }
 if (sEl) {
 sEl.textContent = isTa
 ? 'உங்கள் விவரங்கள் சேமிக்கப்படுகின்றன. தயவுசெய்து காத்திருக்கவும் — மீண்டும் சமர்ப்பிக்க வேண்டாம்.'
 : 'Your details are being saved. Please wait and do not click submit again.';
 }
 overlay.hidden = false;
 } else {
 overlay.hidden = true;
 }
}

form.addEventListener('submit', async (e) => {
 e.preventDefault();
 if (isSubmittingMember) return;
 if (!validateForm()) return;

 const submitBtn = form.querySelector('button[type="submit"]');
 isSubmittingMember = true;
 if (submitBtn) {
 submitBtn.disabled = true;
 submitBtn.style.pointerEvents = 'none';
 submitBtn.setAttribute('aria-busy', 'true');
 }
 if (confirmSubmitFromPreviewBtn) {
 confirmSubmitFromPreviewBtn.disabled = true;
 confirmSubmitFromPreviewBtn.style.pointerEvents = 'none';
 }
 showSavingPopup(true);

 try {
 const selectedDistrictText = districtSelect.options?.[districtSelect.selectedIndex]?.textContent || districtSelect.value;
 const cleanDistrictName = selectedDistrictText.replace(/^\d+\.\s*/, '').trim();
 const selectedGenderText = document.getElementById('gender').options[document.getElementById('gender').selectedIndex]?.textContent || document.getElementById('gender').value;
 const selectedPadhaviText = padhaviSelect.options[padhaviSelect.selectedIndex]?.textContent || padhaviSelect.value;
 const selectedWingText = getEffectiveWingDisplay();
 const selectedUnit = specialUnitGroup && !specialUnitGroup.hidden ? getSelectedSpecialUnit() : '';
 const areaVal = padhaviAreaGroup && !padhaviAreaGroup.hidden ? padhaviAreaInput.value.trim() : '';
 const formattedArea = selectedUnit && areaVal ? `${selectedUnit} - ${areaVal}` : areaVal;

 const memberId = generateMemberId(districtSelect.value);
 const newMember = {
 id: memberId,
 language: currentLang,
 district: cleanDistrictName,
 districtCode: getDistrictCode(districtSelect.value),
 houseNo: document.getElementById('houseNo').value.trim(),
 address: document.getElementById('address').value.trim(),
 pincode: document.getElementById('pincode').value.trim(),
 padhavi: selectedPadhaviText,
 padhaviArea: formattedArea,
 fullName: fullNameInput.value.trim(),
 guardianName: document.getElementById('guardianName').value.trim(),
 dob: document.getElementById('dob').value,
 gender: selectedGenderText,
 bloodGroup: bloodGroupSelect.value,
 aadhaar: document.getElementById('aadhaar').value.trim(),
 mobile: mobileInput.value.trim(),
 whatsapp: whatsappInput.value.trim() || mobileInput.value.trim(),
 email: document.getElementById('email').value.trim(),
 wing: selectedWingText,
 bloodDonor: document.getElementById('bloodDonor').checked,
 photo: uploadedPhotoDataUrl,
 createdAt: new Date().toISOString()
 };

 await createMember(newMember);
 showSavingPopup(false);
 successModal.hidden = false;
 resetAll();
 } catch (err) {
 showSavingPopup(false);
 alert(err && err.message ? err.message : 'Failed to save your form to the database. Please try again.');
 } finally {
 showSavingPopup(false);
 isSubmittingMember = false;
 if (submitBtn) {
 submitBtn.disabled = false;
 submitBtn.style.pointerEvents = '';
 submitBtn.removeAttribute('aria-busy');
 }
 if (confirmSubmitFromPreviewBtn) {
 confirmSubmitFromPreviewBtn.disabled = false;
 confirmSubmitFromPreviewBtn.style.pointerEvents = '';
 }
 }
});

closeSuccessBtn.addEventListener('click', () => {
 successModal.hidden = true;
});

successModal.addEventListener('click', (e) => {
 if (e.target === successModal) {
 successModal.hidden = true;
 }
});

// 3D Tilt & Specular Sheen Interaction
function init3DTilt() {
 if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const tiltCards = document.querySelectorAll('[data-tilt]');
 tiltCards.forEach((card) => {
 card.addEventListener('mousemove', (e) => {
 const rect = card.getBoundingClientRect();
 const x = e.clientX - rect.left;
 const y = e.clientY - rect.top;
 const px = (x / rect.width) * 100;
 const py = (y / rect.height) * 100;
 const rotateY = ((x / rect.width) - 0.5) * 10;
 const rotateX = ((0.5 - (y / rect.height))) * 10;

 card.style.setProperty('--mx', `${px}%`);
 card.style.setProperty('--my', `${py}%`);
 card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`;
 });

 card.addEventListener('mouseleave', () => {
 card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
 });
 });
}

// Language Switcher (English & Tamil Only)
const LANG_KEY = 'dni_portal_lang';
const I18N = {
 en: {
 brandTitle: 'Dhanush Narpani Iyakkam',
 brandSub: 'Membership Portal',
 navJoin: 'Join as a Member',
 navGuide: 'Guidelines',
 heroPill: '<span class="dot"></span> 51 Districts • Unified Welfare Network',
 heroTitle: 'District Coordinators <span class="text-red">Form</span>',
 heroDesc:
 'Fill out the official membership form below to enroll in <strong>Dhanush Narpani Iyakkam</strong>. Select your district from our 49-district network, complete the 3 simple steps, and submit your application. Your official Membership ID Card is managed by coordinators in the Admin Portal.',
 metricDist: 'Districts Covered',
 metricInstantVal: '3 Steps',
 metricInstant: 'Quick Application',
 metricVerified: 'Verified',
 enrollProcess: 'Process',
 urupinarPortalBadge: 'Membership Portal',
 heroChecklist:
 '<li>Select your district from the 49-district directory</li><li>Choose your Padhavi and enter your personal &amp; Aadhaar details</li><li>Preview your full application and submit securely</li><li>District coordinators review &amp; issue your official ID Card</li>',
 guideBadge: 'MEMBERSHIP GUIDE',
 guideHeading: 'After Submission &amp; Guidelines',
 memberIdOnlyTitle: 'Application Confirmation',
 memberIdOnlyDesc:
 'After completing all 3 sections, use <strong>Preview Full Form</strong> to verify your details and submit. Your application is securely recorded for district verification.',
 guidelinesTitle: 'Membership Guidelines',
 guidelinesList:
 '<li>Open to all residents aged 18+ across all 49 organizational districts.</li><li>One membership per mobile number is recommended for district coordination.</li><li>Your official Membership ID Card and full member record are managed in the <strong>Admin Portal</strong>.</li><li>District coordinators may reach out using your registered mobile number.</li>',
 formEyebrow: 'Official Form',
 formTitle: 'Membership Application',
 clearForm: 'Clear Form',
 progressLabel: 'Application Progress',
 pill1: '1. District &amp; Area',
 pill2: '2. Personal Info',
 pill3: '3. Contact &amp; Wing',
 s1Title: 'District &amp; Area Details',
 s1Sub: 'Select the district you wish to represent as a Member',
 lblDistrict: 'District (51 Districts)',
 optDistrict: '-- Select Your District (51 Districts) --',
 lblHouseNo: 'House No. / Door No.',
 phHouseNo: 'e.g., No. 44/86',
 lblAddress: 'Residential Address',
 phAddress: 'Door No., Street Name, Landmark',
 lblPincode: 'Pincode',
 lblPadhavi: 'Designation',
 optPadhavi: '-- Select Designation --',
 padhavi1: 'District Coordinator',
 padhavi2: 'Youth Wing Coordinator',
 padhavi3: 'Area / Zone Coordinator',
 padhavi4: 'City / Town Coordinator',
 padhavi5: 'Block / Union Coordinator',
 padhavi6: 'Branch Coordinator',
 padhavi7: 'Constituency Coordinator',
 padhavi8: 'Student Wing Coordinator',
 padhavi9: "Women's Wing Coordinator",
 padhavi10: 'IT / Social Media Wing Coordinator',
 padhavi11: 'NRI / Overseas Wing',
 padhavi12: 'Farmers Wing',
 padhavi13: 'Fishermen Wing',
 padhavi14: 'Medical Wing',
 padhavi15: 'Trade / Commerce Wing',
 padhavi16: 'Minority Wing',
 padhavi17: 'Environment Wing',
 padhavi18: 'Sports Development Wing',
 padhavi19: 'Volunteer Wing',
 padhavi20: 'Student Wing',
 lblSelectUnit: 'Select Unit Type (Tick one)',
 unitMavattam: 'Mavattam (மாவட்டம்)',
 unitThoguthi: 'Thoguthi (தொகுதி)',
 unitPagudhi: 'Pagudhi (பகுதி)',
 unitKilai: 'Kilai (கிளை)',
 unitNagaram: 'Nagaram (நகரம்)',
 unitOndriyam: 'Ondriyam (ஒன்றியம்)',
 btnNext2: 'Next: Personal Info →',
 s2Title: 'Personal Information',
 s2Sub: 'Used by the Admin Portal to generate your official Membership Card',
 lblFullName: 'Full Name',
 phFullName: 'Enter your full name',
 lblGuardian: "Father's / Spouse's Name",
 phGuardian: 'Enter guardian name',
 lblDob: 'Date of Birth',
 lblGender: 'Gender',
 optGender: '-- Select Gender --',
 optMale: 'Male',
 optFemale: 'Female',
 optOther: 'Other',
 lblBlood: 'Blood Group',
 optBlood: '-- Select Blood Group --',
 lblAadhaar: 'Aadhaar Number',
 phAadhaar: 'Enter 12-digit Aadhaar number',
 lblPhoto: 'Passport Size Photo *',
 photoUploadLabel: '<strong>Click to upload photo</strong> or drag &amp; drop (JPG, PNG up to 2MB)',
 btnPrev: '← Previous',
 btnNext3: 'Next: Contact &amp; Wing →',
 s3Title: 'Contact &amp; Narpani Wing',
 s3Sub: 'How district coordinators can reach you for welfare activities',
 lblMobile: 'Mobile Number',
 lblWhatsapp: 'WhatsApp Number',
 phWhatsapp: 'Same or alternate',
 lblSameMobile: 'Same as mobile number',
 lblEmail: 'Email Address',
 lblWing: 'Preferred Wing / Role',
 phCustomWing: 'Type your Poruppu / Role',
 optRole: '-- Select Role --',
 roleThalaivar: 'Thalaivar',
 roleThunaiThalaivar: 'Thunai Thalaivar',
 roleSeyalalar: 'Seyalalar',
 roleThunaiSeyalalar: 'Thunai Seyalalar',
 roleUrupinar: 'Member',
 lblBloodDonor: 'I am willing to be listed as a voluntary emergency blood donor in my district',
 lblDeclaration:
 'I hereby declare that the information provided above is true and accurate. I agree to uphold the values and community service mission of <strong>Dhanush Narpani Iyakkam</strong>. <span class="required">*</span>',
 topStripLeft: 'Membership Portal • All 51 Districts',
 footerSub: 'Membership Portal • Serving all 51 districts.',
 footerRight: 'Membership Portal • 2026',
 unlockHint:
 'Fill in your <strong>Mobile Number</strong>, <strong>Preferred Wing</strong>, and accept the <strong>Declaration</strong> above to unlock Preview &amp; Submit.',
 btnPreview: 'Preview Full Form',
 btnSubmit: 'Submit Application',
 previewEyebrow: 'Review Your Application',
 previewTitle: 'Full Form Preview',
 btnEditPreview: '← Edit Form',
 btnConfirmPreview: 'Confirm &amp; Submit',
 successTitle: 'Application Successfully Submitted!',
 successSub:
 'Thank you for joining <strong>Dhanush Narpani Iyakkam</strong>. Your membership application has been received.',
 successNote:
 'Your submitted details and Membership ID Card are managed by authorized coordinators in the Admin Portal.',
 btnDone: 'Done',
 aiHeaderBtn: '✦ AI Assistant',
 aiTitle: 'DNI AI Assistant',
 aiSubtitle: '<span class="online-dot"></span> Membership Guide',
 chipHow: 'How to join?',
 chipCheck: 'Check my form',
 chipAfter: 'After submit?',
 chipWing: 'Choose a wing',
 aiSend: 'Send',
 aiFab: 'AI Guide',
 aiPlaceholder: 'Ask anything or type your district...',
 aiGreeting:
 'Vanakkam! I am your <strong>DNI AI Assistant</strong>. I can guide you through joining as a member across all <strong>38 districts</strong>, help pick a wing, or check your form before you submit.'
 },
 ta: {
 brandTitle: 'தனுஷ் நற்பணி இயக்கம்',
 brandSub: 'நிர்வாகிகள் தளம்',
 navJoin: 'உறுப்பினராக சேர',
 navGuide: 'வழிகாட்டுதல்கள்',
 heroPill: '<span class="dot"></span> 51 மாவட்டங்கள் • ஒருங்கிணைந்த நற்பணி வலையமைப்பு',
 heroTitle: 'மாவட்ட நிர்வாகிகளின் <span class="text-red">படிவம்</span>',
 heroDesc:
 'தனுஷ் நற்பணி இயக்கத்தில் சேர கீழே உள்ள அதிகாரப்பூர்வ படிவத்தை நிரப்பவும். 49 மாவட்டப் பட்டியலில் உங்கள் மாவட்டத்தைத் தேர்ந்தெடுத்து, 3 எளிய படிகளை முடித்து விண்ணப்பத்தைச் சமர்ப்பிக்கவும். உங்கள் நிர்வாகிகள் அட்டை நிர்வாகத் தளத்தில் பராமரிக்கப்படும்.',
 metricDist: 'மாவட்டங்கள்',
 metricInstantVal: '3 படிகள்',
 metricInstant: 'எளிய விண்ணப்பம்',
 metricVerified: 'சரிபார்க்கப்பட்ட',
 enrollProcess: 'முறை',
 urupinarPortalBadge: 'நிர்வாகிகள் தளம்',
 heroChecklist:
 '<li>49 மாவட்டப் பட்டியலில் உங்கள் மாவட்டத்தைத் தேர்ந்தெடுக்கவும்</li><li>உங்கள் பதவி, தனிப்பட்ட &amp; ஆதார் விவரங்களை உள்ளிடவும்</li><li>முழுப் படிவ முன்னோட்டத்தில் சரிபார்த்து சமர்ப்பிக்கவும்</li><li>மாவட்ட ஒருங்கிணைப்பாளர்கள் உங்கள் நிர்வாகிகள் அட்டையை வழங்குவார்கள்</li>',
 guideBadge: 'நிர்வாகிகள் வழிகாட்டி',
 guideHeading: 'சமர்ப்பித்த பிறகு &amp; விதிமுறைகள்',
 memberIdOnlyTitle: 'விண்ணப்ப உறுதிப்படுத்தல்',
 memberIdOnlyDesc:
 '3 பகுதிகளையும் நிரப்பிய பிறகு, <strong>முழுப் படிவ முன்னோட்டம்</strong> மூலம் விவரங்களைச் சரிபார்த்து சமர்ப்பிக்கவும். உங்கள் விண்ணப்பம் பாதுகாப்பாகப் பதிவு செய்யப்படும்.',
 guidelinesTitle: 'நிர்வாகிகள் வழிகாட்டுதல்கள்',
 guidelinesList:
 '<li>49 மாவட்டங்களிலும் உள்ள 18 வயது நிரம்பியவர்கள் விண்ணப்பிக்கலாம்.</li><li>மாவட்ட ஒருங்கிணைப்பிற்கு ஒரு கைபேசி எண்ணிற்கு ஒரு நிர்வாகிகள் பதிவு பரிந்துரைக்கப்படுகிறது.</li><li>உங்கள் நிர்வாகிகள் அட்டை மற்றும் விவரங்கள் <strong>நிர்வாகத் தளத்தில் (Admin Portal)</strong> நிர்வகிக்கப்படும்.</li><li>மாவட்ட ஒருங்கிணைப்பாளர்கள் உங்கள் கைபேசி எண்ணில் தொடர்பு கொள்ளலாம்.</li>',
 formEyebrow: 'அதிகாரப்பூர்வப் படிவம்',
 formTitle: 'நிர்வாகிகள் விண்ணப்பம்',
 clearForm: 'படிவத்தை அழி',
 progressLabel: 'விண்ணப்ப முன்னேற்றம்',
 pill1: '1. மாவட்டம் &amp; பகுதி',
 pill2: '2. தனிப்பட்ட விவரம்',
 pill3: '3. தொடர்பு &amp; பிரிவு',
 s1Title: 'மாவட்டம் &amp; பகுதி விவரங்கள்',
 s1Sub: 'நீங்கள் உறுப்பினராக சேர விரும்பும் மாவட்டத்தைத் தேர்ந்தெடுக்கவும்',
 lblDistrict: 'மாவட்டம் (51 மாவட்டங்கள்)',
 optDistrict: '-- உங்கள் மாவட்டத்தைத் தேர்ந்தெடுக்கவும் (51 மாவட்டங்கள்) --',
 lblHouseNo: 'வீட்டு எண்',
 phHouseNo: 'எ.கா., எண் 44/86',
 lblAddress: 'வீட்டு முகவரி',
 phAddress: 'வீட்டு எண், தெரு பெயர், அடையாளம்',
 lblPincode: 'அஞ்சல் குறியீடு (Pincode)',
 lblPadhavi: 'பதவி',
 optPadhavi: '-- பதவியைத் தேர்ந்தெடுக்கவும் --',
 padhavi1: 'மாவட்ட நிர்வாகி',
 padhavi2: 'இளைஞர் அணி நிர்வாகி',
 padhavi3: 'பகுதி நிர்வாகி',
 padhavi4: 'நகர நிர்வாகி',
 padhavi5: 'ஒன்றிய நிர்வாகி',
 padhavi6: 'கிளை நிர்வாகி',
 padhavi7: 'தொகுதி நிர்வாகி',
 padhavi8: 'மாணவரணி நிர்வாகி',
 padhavi9: 'மகளிர் அணி நிர்வாகி',
 padhavi10: 'இணையதள நிர்வாகி',
 padhavi11: 'அயலக அணி',
 padhavi12: 'விவசாய அணி',
 padhavi13: 'மீனவர் அணி',
 padhavi14: 'மருத்துவ அணி',
 lblSelectUnit: 'பிரிவைத் தேர்ந்தெடுக்கவும் (Tick செய்யவும்)',
 unitMavattam: 'மாவட்டம்',
 unitThoguthi: 'தொகுதி',
 unitPagudhi: 'பகுதி',
 unitKilai: 'கிளை',
 unitNagaram: 'நகரம்',
 unitOndriyam: 'ஒன்றியம்',
 btnNext2: 'அடுத்து: தனிப்பட்ட விவரம் →',
 s2Title: 'தனிப்பட்ட தகவல்கள்',
 s2Sub: 'நிர்வாகத் தளத்தில் உங்கள் நிர்வாகிகள் அட்டை உருவாக்கப் பயன்படும்',
 lblFullName: 'முழுப் பெயர்',
 phFullName: 'உங்கள் முழுப் பெயரை உள்ளிடவும்',
 lblGuardian: 'தந்தை / துணைவர் பெயர்',
 phGuardian: 'தந்தை அல்லது துணைவர் பெயர்',
 lblDob: 'பிறந்த தேதி',
 lblGender: 'பாலினம்',
 optGender: '-- பாலினத்தைத் தேர்ந்தெடுக்கவும் --',
 optMale: 'ஆண்',
 optFemale: 'பெண்',
 optOther: 'மற்றவை',
 lblBlood: 'இரத்த வகை',
 optBlood: '-- இரத்த வகையைத் தேர்ந்தெடுக்கவும் --',
 lblAadhaar: 'ஆதார் எண்',
 phAadhaar: '12 இலக்க ஆதார் எண்ணை உள்ளிடவும்',
 lblPhoto: 'பாஸ்போர்ட் அளவு புகைப்படம் *',
 photoUploadLabel: '<strong>புகைப்படத்தைப் பதிவேற்ற அழுத்தவும்</strong> (JPG, PNG - 2MB வரை)',
 btnPrev: '← முந்தையது',
 btnNext3: 'அடுத்து: தொடர்பு &amp; பிரிவு →',
 s3Title: 'தொடர்பு &amp; நற்பணி பிரிவு',
 s3Sub: 'நற்பணி நடவடிக்கைகளுக்காக ஒருங்கிணைப்பாளர்கள் உங்களைத் தொடர்பு கொள்ள',
 lblMobile: 'கைபேசி எண்',
 lblWhatsapp: 'வாட்ஸ்அப் எண்',
 phWhatsapp: 'அதே எண் அல்லது மாற்று எண்',
 lblSameMobile: 'கைபேசி எண்ணே வாட்ஸ்அப் எண்',
 lblEmail: 'மின்னஞ்சல் முகவரி',
 lblWing: 'விரும்பும் பொறுப்பு / பிரிவு',
 phCustomWing: 'உங்கள் பொறுப்பை தட்டச்சு செய்யவும்',
 optRole: '-- பொறுப்பைத் தேர்ந்தெடுக்கவும் --',
 roleThalaivar: 'தலைவர்',
 roleThunaiThalaivar: 'துணைத் தலைவர்',
 roleSeyalalar: 'செயலாளர்',
 roleThunaiSeyalalar: 'துணைச் செயலாளர்',
 roleUrupinar: 'நிர்வாகிகள்',
 lblBloodDonor: 'என் மாவட்டத்தில் அவசர இரத்த தானம் செய்பவராகப் பதிவு செய்ய விரும்புகிறேன்',
 lblDeclaration:
 'மேலே வழங்கப்பட்ட தகவல்கள் அனைத்தும் உண்மையானவை மற்றும் சரியானவை என உறுதியளிக்கிறேன். <strong>தனுஷ் நற்பணி இயக்கத்தின்</strong> கொள்கைகள் மற்றும் சமூக சேவை நோக்கங்களைப் பின்பற்ற ஒப்புக்கொள்கிறேன். <span class="required">*</span>',
 topStripLeft: 'நிர்வாகிகள் தளம் • 51 மாவட்டங்கள்',
 footerSub: 'நிர்வாகிகள் தளம் • 49 மாவட்டங்களிலும் சேவை.',
 footerRight: 'நிர்வாகிகள் தளம் • 2026',
 unlockHint:
 'முன்னோட்டம் &amp; சமர்ப்பிப்பைத் திறக்க மேலே உள்ள <strong>கைபேசி எண்</strong>, <strong>விரும்பும் பிரிவு</strong> மற்றும் <strong>உறுதிமொழியை</strong> நிரப்பவும்.',
 btnPreview: 'முழுப் படிவ முன்னோட்டம்',
 btnSubmit: 'விண்ணப்பத்தைச் சமர்ப்பி',
 previewEyebrow: 'விண்ணப்பத்தைச் சரிபார்க்கவும்',
 previewTitle: 'முழுப் படிவ முன்னோட்டம்',
 btnEditPreview: '← திருத்து',
 btnConfirmPreview: 'உறுதி செய் &amp; சமர்ப்பி',
 successTitle: 'விண்ணப்பம் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!',
 successSub:
 '<strong>தனுஷ் நற்பணி இயக்கத்தில்</strong> இணைந்ததற்கு நன்றி. உங்கள் விண்ணப்பம் பெறப்பட்டது.',
 successNote:
 'உங்கள் விவரங்கள் மற்றும் நிர்வாகிகள் அட்டை நிர்வாகத் தளத்தில் (Admin Portal) பராமரிக்கப்படும்.',
 btnDone: 'முடிந்தது',
 aiHeaderBtn: '✦ AI உதவியாளர்',
 aiTitle: 'DNI AI உதவியாளர்',
 aiSubtitle: '<span class="online-dot"></span> நிர்வாகிகள் வழிகாட்டி',
 chipHow: 'எப்படி சேருவது?',
 chipCheck: 'படிவத்தை சரிபார்',
 chipAfter: 'சமர்ப்பித்த பிறகு?',
 chipWing: 'பிரிவு தேர்வு',
 aiSend: 'அனுப்பு',
 aiFab: 'AI வழிகாட்டி',
 aiPlaceholder: 'கேள்வி கேளுங்கள் அல்லது மாவட்டத்தை தட்டச்சு செய்யுங்கள்...',
 aiGreeting:
 'வணக்கம்! நான் உங்கள் <strong>DNI AI உதவியாளர்</strong>. தமிழ்நாட்டின் <strong>38 மாவட்டங்களில்</strong> உறுப்பினராக சேரவும், பிரிவைத் தேர்வு செய்யவும், உங்கள் படிவத்தைச் சரிபார்க்கவும் நான் வழிகாட்டுவேன்.'
 }
};

function applyLanguage(lang) {
 if (isEnglishOnlyPortal()) {
 currentLang = 'en';
 document.documentElement.lang = 'en';
 updatePoruppuOptions(true);
 updateDistrictHint();
 return;
 }
 currentLang = lang === 'ta' ? 'ta' : 'en';
 const dict = I18N[currentLang];
 document.documentElement.lang = currentLang;
 document.querySelectorAll('[data-i18n]').forEach((el) => {
 const key = el.getAttribute('data-i18n');
 if (dict[key]) {
 el.innerHTML = dict[key];
 }
 });
 document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
 const key = el.getAttribute('data-i18n-placeholder');
 if (dict[key]) {
 el.placeholder = dict[key];
 }
 });

 const _p = window.location.pathname.toLowerCase();
 const _isTn = !_p.includes('mumbai.html') && !_p.includes('kerala.html') && !_p.includes('andhra.html');
 if (_isTn && districtSelect && districtSelect.tagName === 'SELECT') {
 populateDistrictSelect(districtSelect, true, currentLang);
 enforceLockedTnDistrict();
 }
 updatePadhaviAreaField(true);
 updatePoruppuOptions(true);
 updateDistrictHint();
 updateFormProgress();

 if (chatbotInput) chatbotInput.placeholder = dict.aiPlaceholder;
 const chipPrompts = {
 chipHow: dict.chipHow,
 chipCheck: dict.chipCheck,
 chipAfter: dict.chipAfter,
 chipWing: dict.chipWing
 };
 Object.entries(chipPrompts).forEach(([id, val]) => {
 const el = document.getElementById(id);
 if (el) el.dataset.prompt = val;
 });

 const greetingEl = document.getElementById('chatGreetingMsg');
 if (greetingEl) greetingEl.innerHTML = dict.aiGreeting;

 document.querySelectorAll('.lang-btn').forEach((btn) => {
 btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
 });
 localStorage.setItem(LANG_KEY, currentLang);
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
 btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// Automatic Tanglish -> Tamil Phonetic Transliteration (when Tamil language is active)
const TAMIL_VOWELS = {
 a: { ind: 'அ', dep: '' },
 aa: { ind: 'ஆ', dep: 'ா' },
 A: { ind: 'ஆ', dep: 'ா' },
 i: { ind: 'இ', dep: 'ி' },
 ii: { ind: 'ஈ', dep: 'ீ' },
 ee: { ind: 'ஈ', dep: 'ீ' },
 I: { ind: 'ஈ', dep: 'ீ' },
 u: { ind: 'உ', dep: 'ு' },
 uu: { ind: 'ஊ', dep: 'ூ' },
 oo: { ind: 'ஊ', dep: 'ூ' },
 U: { ind: 'ஊ', dep: 'ூ' },
 e: { ind: 'எ', dep: 'ெ' },
 E: { ind: 'ஏ', dep: 'ே' },
 ae: { ind: 'ஏ', dep: 'ே' },
 ai: { ind: 'ஐ', dep: 'ை' },
 o: { ind: 'ஒ', dep: 'ொ' },
 O: { ind: 'ஓ', dep: 'ோ' },
 oa: { ind: 'ஓ', dep: 'ோ' },
 au: { ind: 'ஔ', dep: 'ௌ' },
 ou: { ind: 'ஔ', dep: 'ௌ' }
};

const TAMIL_CONSONANTS = {
 k: 'க', g: 'க', c: 'க',
 ng: 'ங',
 ch: 'ச', s: 'ச',
 nj: 'ஞ', ny: 'ஞ',
 t: 'ட', d: 'ட',
 N: 'ண',
 th: 'த', dh: 'த',
 n: 'ந',
 p: 'ப', b: 'ப', f: 'ப',
 m: 'ம',
 y: 'ய',
 r: 'ர', R: 'ற',
 l: 'ல', L: 'ள',
 v: 'வ', w: 'வ',
 zh: 'ழ', z: 'ழ',
 S: 'ஸ', sh: 'ஷ', j: 'ஜ', h: 'ஹ'
};

function transliterateTanglishWord(word) {
 if (!/^[A-Za-z]+$/.test(word)) return word;
 let out = '';
 let i = 0;

 while (i < word.length) {
 let cons = null;
 let cLen = 0;
 const c2 = word.slice(i, i + 2);
 const c2Lower = c2.toLowerCase();
 if (TAMIL_CONSONANTS[c2]) {
 cons = TAMIL_CONSONANTS[c2];
 cLen = 2;
 } else if (TAMIL_CONSONANTS[c2Lower]) {
 cons = TAMIL_CONSONANTS[c2Lower];
 cLen = 2;
 } else {
 const c1 = word[i];
 const c1Lower = c1.toLowerCase();
 if (TAMIL_CONSONANTS[c1]) {
 cons = TAMIL_CONSONANTS[c1];
 cLen = 1;
 } else if (TAMIL_CONSONANTS[c1Lower]) {
 cons = TAMIL_CONSONANTS[c1Lower];
 cLen = 1;
 }
 }

 if (cons) {
 i += cLen;
 const v2 = word.slice(i, i + 2);
 const v2Lower = v2.toLowerCase();
 const v1 = word[i] || '';
 const v1Lower = v1.toLowerCase();

 if (v2.length === 2 && (TAMIL_VOWELS[v2] || TAMIL_VOWELS[v2Lower])) {
 const vObj = TAMIL_VOWELS[v2] || TAMIL_VOWELS[v2Lower];
 out += cons + vObj.dep;
 i += 2;
 } else if (v1 && (TAMIL_VOWELS[v1] || TAMIL_VOWELS[v1Lower])) {
 const vObj = TAMIL_VOWELS[v1] || TAMIL_VOWELS[v1Lower];
 out += cons + vObj.dep;
 i += 1;
 } else {
 out += cons + '்';
 }
 continue;
 }

 const v2 = word.slice(i, i + 2);
 const v2Lower = v2.toLowerCase();
 const v1 = word[i];
 const v1Lower = v1.toLowerCase();
 if (v2.length === 2 && (TAMIL_VOWELS[v2] || TAMIL_VOWELS[v2Lower])) {
 const vObj = TAMIL_VOWELS[v2] || TAMIL_VOWELS[v2Lower];
 out += vObj.ind;
 i += 2;
 } else if (TAMIL_VOWELS[v1] || TAMIL_VOWELS[v1Lower]) {
 const vObj = TAMIL_VOWELS[v1] || TAMIL_VOWELS[v1Lower];
 out += vObj.ind;
 i += 1;
 } else {
 out += word[i];
 i += 1;
 }
 }

 return out;
}

const PROPER_TAMIL_WORDS = {
 street: 'தெரு',
 road: 'சாலை',
 lane: 'சந்து',
 avenue: 'நிழற்சாலை',
 cross: 'குறுக்கு',
 main: 'முதன்மை',
 east: 'கிழக்கு',
 west: 'மேற்கு',
 north: 'வடக்கு',
 south: 'தெற்கு',
 colony: 'காலனி',
 nagar: 'நகர்',
 temple: 'கோவில்',
 near: 'அருகில்',
 opposite: 'எதிரில்',
 behind: 'பின்புறம்',
 flat: 'அடுக்குமாடி',
 apartment: 'குடியிருப்பு',
 house: 'வீடு',
 village: 'கிராமம்',
 post: 'அஞ்சல்',
 district: 'மாவட்டம்',
 chennai: 'சென்னை'
};

async function fetchTamilWord(word) {
 const lower = word.toLowerCase();
 if (PROPER_TAMIL_WORDS[lower]) {
 return PROPER_TAMIL_WORDS[lower];
 }
 try {
 const trUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(word)}`;
 const trRes = await fetch(trUrl);
 if (trRes.ok) {
 const trData = await trRes.json();
 const translated = trData?.[0]?.[0]?.[0];
 if (translated && /[\u0B80-\u0BFF]/.test(translated)) {
 return translated;
 }
 }
 } catch {
 // Fallback to Input Tools
 }
 try {
 const url = `https://inputtools.google.com/request?text=${encodeURIComponent(word)}&itc=ta-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8`;
 const res = await fetch(url);
 if (res.ok) {
 const data = await res.json();
 if (data && data[0] === 'SUCCESS' && data[1]?.[0]?.[1]?.[0]) {
 return data[1][0][1][0];
 }
 }
 } catch {
 // Fallback to offline phonetic transliterator
 }
 return transliterateTanglishWord(word);
}

async function transliterateFieldTail(inputEl, convertAll = false) {
 if (currentLang !== 'ta' || !inputEl) return;
 const val = inputEl.value;
 if (!/[A-Za-z]/.test(val)) return;

 if (convertAll) {
 const tokens = val.split(/([A-Za-z]+)/);
 const converted = await Promise.all(
 tokens.map((tok) => (/^[A-Za-z]+$/.test(tok) ? fetchTamilWord(tok) : tok))
 );
 if (inputEl.value === val) {
 inputEl.value = converted.join('');
 }
 return;
 }

 const pos = inputEl.selectionStart ?? val.length;
 const before = val.slice(0, pos);
 const after = val.slice(pos);
 const match = before.match(/([A-Za-z]+)([\s,.;:\n])$/);
 if (!match) return;

 const engWord = match[1];
 const sep = match[2];
 const tamilWord = await fetchTamilWord(engWord);
 if (inputEl.value !== val) return;

 const newBefore = before.slice(0, before.length - match[0].length) + tamilWord + sep;
 inputEl.value = newBefore + after;
 inputEl.setSelectionRange(newBefore.length, newBefore.length);
}

function attachTamilTransliteration(el) {
 if (!el) return;
 el.addEventListener('input', () => {
 transliterateFieldTail(el, false);
 });
 el.addEventListener('blur', () => {
 transliterateFieldTail(el, true);
 });
}

// Initialize
const _pInit = window.location.pathname.toLowerCase();
const _isTnInit = !_pInit.includes('mumbai.html') && !_pInit.includes('kerala.html') && !_pInit.includes('andhra.html');
if (_isTnInit && districtSelect && districtSelect.tagName === 'SELECT') {
 populateDistrictSelect(districtSelect, true);
}
attachTamilTransliteration(document.getElementById('address'));
attachTamilTransliteration(padhaviAreaInput);
attachTamilTransliteration(fullNameInput);
attachTamilTransliteration(document.getElementById('guardianName'));
attachTamilTransliteration(customWingInput);
updateDistrictHint();
updateFormProgress();
showStep(1);
init3DTilt();
applyLanguage(localStorage.getItem(LANG_KEY) || 'ta');

// --- State Selector (Tamil Nadu / Mumbai / Kerala) ---
(function initStateSelector() {
 const stateSelector = document.getElementById("stateSelector");
 if (!stateSelector) return;

 const STATE_PAGES = {
 tamilnadu: "index.html",
 mumbai: "mumbai.html",
 kerala: "kerala.html",
 andhra: "andhra.html",
 };

 const path = window.location.pathname.toLowerCase();
 const currentState = path.includes("mumbai.html")
 ? "mumbai"
 : path.includes("kerala.html")
 ? "kerala"
 : path.includes("andhra.html")
 ? "andhra"
 : "tamilnadu";

 stateSelector.value = currentState;
 localStorage.setItem("dni_selected_state", currentState);

 stateSelector.addEventListener("change", (e) => {
 const nextState = STATE_PAGES[e.target.value] ? e.target.value : "tamilnadu";
 localStorage.setItem("dni_selected_state", nextState);
 window.location.href = STATE_PAGES[nextState];
 });
})();

// --- State-wise District Static Login Gate (all 4 states separately) ---
(function initTnDistrictLogin() {
 const loginSection = document.getElementById('tnDistrictLoginSection');
 const loginForm = document.getElementById('tnDistrictLoginForm');
 const userInput = document.getElementById('tnLoginUser');
 const passInput = document.getElementById('tnLoginPass');
 const loginError = document.getElementById('tnLoginError');
 const tnContent = document.getElementById('tamilnaduPortalContent');
 const logoutBtn = document.getElementById('tnLogoutBtn');

 if (!loginSection || !loginForm || !tnContent) return;

 const p = window.location.pathname.toLowerCase();
 const portalState = p.includes('mumbai.html')
 ? 'mumbai'
 : p.includes('kerala.html')
 ? 'kerala'
 : p.includes('andhra.html')
 ? 'andhra'
 : 'tamilnadu';

 const USER_DISTRICT_KEY = portalState === 'tamilnadu'
 ? 'dni_tn_user_district'
 : `dni_${portalState}_user_district`;

 const TN_DISTRICT_LOGINS = {
 "dni_sch": { pass: "5VPyu$iQjX8N", district: "South Chennai", wm: "WM-4107" },
 "dni_sce": { pass: "w8@rGFxL3TdA", district: "South Chennai East", wm: "WM-8324" },
 "dni_cch": { pass: "mbQ63f$J6zni", district: "Central Chennai", wm: "WM-2951" },
 "dni_vch": { pass: "8o7hVhRmYJ4$", district: "Vadachennai", wm: "WM-6418" },
 "dni_vcw": { pass: "@x23Y3gpqxKb", district: "Vadachennai west", wm: "WM-5073" },
 "dni_tls": { pass: "q6aEykDE*8aD", district: "Thiruvallur South", wm: "WM-7829" },
 "dni_tlw": { pass: "y@gQ3K6QsBY*", district: "Thiruvallur West", wm: "WM-3642" },
 "dni_cgl": { pass: "5gW6q*yDpZHS", district: "Chengalpat", wm: "WM-9156" },
 "dni_cpn": { pass: "Kn99aH$E78Mu", district: "Chennai Puranagar", wm: "WM-1483" },
 "dni_kpm": { pass: "Xb8@B9nBLY&3", district: "Kanjipuram", wm: "WM-6290" },
 "dni_cud": { pass: "@NswttkJ8299", district: "Cuddalore", wm: "WM-4735" },
 "dni_cbe": { pass: "o*JT27yscSVP", district: "Coimbatore", wm: "WM-8519" },
 "dni_cbs": { pass: "Vx*n9DH8aBGk", district: "Coimbatore South", wm: "WM-2364" },
 "dni_vlr": { pass: "VLw*@s3D6AvV", district: "Vellore", wm: "WM-7048" },
 "dni_tpt": { pass: "U*38Reqc8bAi", district: "Tirupaththur", wm: "WM-3912" },
 "dni_rpt": { pass: "w28&6j3tVL6@", district: "Ranipettai", wm: "WM-5687" },
 "dni_thn": { pass: "T$MNxbn*5h9r", district: "Theni", wm: "WM-9421" },
 "dni_vpm": { pass: "4fMJyZf8%XNB", district: "Viluppuram", wm: "WM-1875" },
 "dni_pdy": { pass: "UK25%jyGCyw5", district: "Pudhucherry", wm: "WM-6139" },
 "dni_pbl": { pass: "a6a2N%@dM#L3", district: "Perambalur", wm: "WM-4502" },
 "dni_try": { pass: "g26$B3Ws7bGi", district: "Trichy", wm: "WM-8096" },
 "dni_tnj": { pass: "7n*F2G#@iSxa", district: "Thanjavur", wm: "WM-2743" },
 "dni_krr": { pass: "%75KEkhC@zB8", district: "Karur", wm: "WM-7315" },
 "dni_nme": { pass: "by5d@Viq2i4W", district: "Namakkal east", wm: "WM-3189" },
 "dni_nmw": { pass: "wL74JeURv3&9", district: "Namakkal west/kumarapalayam", wm: "WM-5924" },
 "dni_dmp": { pass: "FxQj7iT6pf*R", district: "Dharmapuri", wm: "WM-9670" },
 "dni_kri": { pass: "r9hhMv2x#5H%", district: "Krishnagiri", wm: "WM-1258" },
 "dni_hsr": { pass: "iy7HEvz9r8&Y", district: "Hosur", wm: "WM-6841" },
 "dni_sle": { pass: "Nw4&4rFdU6m$", district: "Salem East", wm: "WM-4396" },
 "dni_slw": { pass: "P&K73iRqTMvg", district: "Salem West", wm: "WM-8762" },
 "dni_erd": { pass: "a*dQ4Sa6&4ny", district: "Erode", wm: "WM-2109" },
 "dni_dgl": { pass: "sk6hG7cYF4&#", district: "Dindigul", wm: "WM-7584" },
 "dni_mdu": { pass: "Evxyu7eY8f4&", district: "Madurai", wm: "WM-3427" },
 "dni_kkm": { pass: "6g643Hwk#H4R", district: "Kanyakumari/Nagarkovil", wm: "WM-5163" },
 "dni_ngp": { pass: "ZF*9Hw4Fdi3%", district: "Nagapatinam", wm: "WM-9835" },
 "dni_myd": { pass: "*4MDK5riuAp5", district: "Mayiladudurai", wm: "WM-1692" },
 "dni_pdk": { pass: "iSV@63fJTwa8", district: "Pudhukottai", wm: "WM-6057" },
 "dni_vns": { pass: "nDT*27No4ug5", district: "Viruthunagar South/Sivakasi", wm: "WM-4918" },
 "dni_vnn": { pass: "P8@NXmwok646", district: "Viruthunagar North", wm: "WM-8240" },
 "dni_svg": { pass: "n#N534jCwysv", district: "Sivagangai/Karaikudi", wm: "WM-2576" },
 "dni_tvl": { pass: "*99Qt&JFGfLv", district: "Thirunalveli", wm: "WM-7931" },
 "dni_ttk": { pass: "47hB8eTqjUU*", district: "Thoothukudi", wm: "WM-3085" },
 "dni_rmd": { pass: "V$TMM4xNf&n2", district: "Ramanadhapuram", wm: "WM-5419" },
 "dni_tpr": { pass: "f59TNsiU%3qJ", district: "Thiruppur", wm: "WM-9064" },
 "dni_tps": { pass: "FAo%AEiog54c", district: "Thiruppur South", wm: "WM-1937" },
 "dni_tvm": { pass: "PpTy5A*6V*3W", district: "Thiruvannamalai", wm: "WM-6723" },
 "dni_tvr": { pass: "9C*@2fknoVRb", district: "Thiruvarur", wm: "WM-4058" },
 "dni_klk": { pass: "DC2q4@qeAgND", district: "Kallakurichi", wm: "WM-8614" },
 "dni_ary": { pass: "#dKrf7Ru5kRF", district: "Ariyalur", wm: "WM-2893" },
 "dni_tnk": { pass: "Tnk#2026!Dni50", district: "Tenkasi", wm: "WM-7460" },
 "dni_mdw": { pass: "Mdw#2026!Dni51", district: "Madurai West", wm: "WM-3849" }
 };

 const TN_DISTRICT_WATERMARK_BY_NAME = Object.values(TN_DISTRICT_LOGINS).reduce((acc, item) => {
 acc[item.district] = item.wm;
 return acc;
 }, {});

 const OTHER_STATE_LOGINS = {
    mumbai: { "dni_maharashtra": { pass: "DniMh#2026!State", district: "__STATE__" } },
    kerala: { "dni_kerala": { pass: "DniKl#2026!State", district: "__STATE__" } },
    andhra: { "dni_andhra": { pass: "DniAp#2026!State", district: "__STATE__" } }
  };

  const ACTIVE_LOGINS = portalState === 'tamilnadu'
 ? TN_DISTRICT_LOGINS
 : (OTHER_STATE_LOGINS[portalState] || {});

 function syncFixedHeaderHeight() {
 const hdr = document.querySelector('.site-header');
 if (hdr) {
 document.documentElement.style.setProperty('--fixed-header-h', `${hdr.offsetHeight}px`);
 }
 }

 function updateHeaderWatermark(districtName) {
 if (portalState !== 'tamilnadu') return;
 const fab = document.getElementById('chatbotFab');
 if (!fab) return;

 const oldHdrWm = document.getElementById('tnHeaderWatermark');
 if (oldHdrWm) oldHdrWm.remove();

 let wmEl = document.getElementById('tnFabWm');
 const rawCode = districtName ? (TN_DISTRICT_WATERMARK_BY_NAME[districtName] || '') : '';
 const stealthCode = rawCode.replace(/^WM-/i, '');

 if (!stealthCode) {
 if (wmEl) wmEl.hidden = true;
 fab.classList.remove('has-wm');
 return;
 }

 if (!wmEl) {
 wmEl = document.createElement('span');
 wmEl.id = 'tnFabWm';
 wmEl.className = 'fab-wm';
 wmEl.setAttribute('aria-hidden', 'true');
 fab.appendChild(wmEl);
 }

 wmEl.textContent = stealthCode;
 wmEl.hidden = false;
 fab.classList.add('has-wm');
 }

 function applyTnLoginState(districtName) {
 const isLoggedIn = Boolean(districtName);
 loginSection.hidden = isLoggedIn;
 tnContent.hidden = !isLoggedIn;
 if (logoutBtn) logoutBtn.hidden = !isLoggedIn;
 updateHeaderWatermark(isLoggedIn ? districtName : '');
 document.body.classList.toggle('is-logged-in', isLoggedIn);
 if (isLoggedIn) {
 requestAnimationFrame(syncFixedHeaderHeight);
 }

 if (isLoggedIn && districtSelect && districtName !== '__STATE__') {
 enforceLockedTnDistrict();
 updateDistrictHint();
 if (typeof updatePadhaviAreaField === 'function') updatePadhaviAreaField(false);
 if (typeof updateAreaOptions === 'function') updateAreaOptions(true);
 if (typeof updateFormProgress === 'function') updateFormProgress();
 } else if (districtSelect) {
 if (portalState === 'tamilnadu' && districtSelect.tagName === 'SELECT') {
 populateDistrictSelect(districtSelect, true, currentLang);
 }
 districtSelect.disabled = false;
 }
 }

 window.addEventListener('resize', () => {
 if (document.body.classList.contains('is-logged-in')) syncFixedHeaderHeight();
 });

 loginForm.addEventListener('submit', (e) => {
 e.preventDefault();
 if (loginError) loginError.textContent = '';
 const u = (userInput ? userInput.value : '').trim().toLowerCase();
 const pass = passInput ? passInput.value : '';
 const cred = ACTIVE_LOGINS[u];

 if (cred && pass === cred.pass) {
 try { localStorage.setItem(USER_DISTRICT_KEY, cred.district); } catch {}
 try { sessionStorage.setItem(USER_DISTRICT_KEY, cred.district); } catch {}
 applyTnLoginState(cred.district);
 } else if (loginError) {
 loginError.textContent = 'Invalid district username or password.';
 }
 });

 if (logoutBtn) {
 logoutBtn.addEventListener('click', () => {
 try { localStorage.removeItem(USER_DISTRICT_KEY); } catch {}
 try { sessionStorage.removeItem(USER_DISTRICT_KEY); } catch {}
 loginForm.reset();
 applyTnLoginState('');
 });
 }

 let savedDistrict = '';
 try {
 savedDistrict = localStorage.getItem(USER_DISTRICT_KEY) || sessionStorage.getItem(USER_DISTRICT_KEY) || '';
 if (savedDistrict) localStorage.setItem(USER_DISTRICT_KEY, savedDistrict);
 } catch {
 savedDistrict = sessionStorage.getItem(USER_DISTRICT_KEY) || '';
 }
 applyTnLoginState(savedDistrict);
})();

// --- Screenshot & Screen-Capture Deterrent (all 4 state portals) ---
(function initCaptureProtection() {
 document.addEventListener('contextmenu', (e) => {
 if (!e.target.closest('input, textarea, select')) {
 e.preventDefault();
 }
 });

 document.addEventListener('keydown', (e) => {
 const key = (e.key || '').toLowerCase();
 if (
 e.key === 'PrintScreen' ||
 ((e.ctrlKey || e.metaKey) && (key === 'p' || key === 's'))
 ) {
 e.preventDefault();
 document.body.style.filter = 'blur(16px)';
 setTimeout(() => {
 document.body.style.filter = '';
 }, 1500);
 }
 });

 window.addEventListener('blur', () => {
 document.body.style.filter = 'blur(12px)';
 });

 window.addEventListener('focus', () => {
 document.body.style.filter = '';
 });
})();

// Auto-format manual Date of Birth input (DD/MM/YYYY)
(function initManualDobFormat() {
  const dobEl = document.getElementById('dob');
  if (!dobEl) return;
  dobEl.addEventListener('input', () => {
    const digits = dobEl.value.replace(/\D/g, '').slice(0, 8);
    let formatted = digits;
    if (digits.length > 4) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    } else if (digits.length > 2) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    if (dobEl.value !== formatted) {
      dobEl.value = formatted;
    }
  });
})();
