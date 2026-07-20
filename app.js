const state = {
  view: 'attendance', sessionActive: false, scanIndex: 0, workerCount: 248,
  scanPeople: [
    { name: 'Sok Vanna', initials: 'SV', company: 'Megacity Contractors', id: 'WRK-2070', type: 'CLOCK IN', time: '07:46', avatar: 'avatar-pink' },
    { name: 'Arif Rahman', initials: 'AR', company: 'Hexa Build', id: 'WRK-2048', type: 'CLOCK OUT', time: '12:03', avatar: 'avatar-teal' },
    { name: 'Nur Aiman', initials: 'NA', company: 'NSG Engineering', id: 'WRK-2094', type: 'CLOCK IN', time: '12:08', avatar: 'avatar-green' }
  ]
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const t = (key, params) => window.i18n.t(key, params);
const WIZARD_DRAFT_KEY = 'gobuid.biometric.addWorkerDraft';

function todayISO() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

function generateNextWorkerId() {
  const sourceText = ['#workerTable', '#attendanceTable', '#recentList'].map(selector => $(selector)?.textContent || '').join(' ');
  const ids = (sourceText.match(/WRK-(\d+)/g) || []).map(value => Number(value.slice(4)));
  return `WRK-${String(Math.max(2094, ...ids) + 1).padStart(4, '0')}`;
}

function emptyWizardState(workerId = generateNextWorkerId()) {
  return {
    currentStep: 1,
    completedSteps: [],
    basicInformation: { legalName: '', workerId, nationality: '', workPassType: '', workPassNumber: '', workPassExpiry: '' },
    workInformation: { employer: '', trade: '', assignedProject: '', startDate: '', active: true },
    faceConsent: false
  };
}

function loadWizardDraft() {
  try {
    const stored = JSON.parse(localStorage.getItem(WIZARD_DRAFT_KEY));
    if (!stored || !stored.basicInformation || !stored.workInformation) return emptyWizardState();
    return {
      ...emptyWizardState(stored.basicInformation.workerId || generateNextWorkerId()),
      ...stored,
      currentStep: [1, 2, 3].includes(Number(stored.currentStep)) ? Number(stored.currentStep) : 1,
      completedSteps: Array.isArray(stored.completedSteps) ? stored.completedSteps.filter(step => [1, 2].includes(step)) : []
    };
  } catch (_) {
    return emptyWizardState();
  }
}

state.wizard = loadWizardDraft();

function showView(viewName) {
  state.view = viewName;
  $$('.view').forEach(view => view.classList.toggle('active', view.id === `view-${viewName}`));
  $$('[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === viewName));
  $('.sidebar').classList.remove('open');
  if (viewName === 'enrollment') renderWizard();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
}

$$('[data-view]').forEach(button => button.addEventListener('click', event => {
  event.preventDefault(); showView(button.dataset.view);
}));

$('#mobileMenu').addEventListener('click', () => $('.sidebar').classList.toggle('open'));

function toast(titleKey, messageKey, params = {}) {
  const item = document.createElement('div');
  item.className = 'toast';
  item.dataset.titleKey = titleKey;
  item.dataset.messageKey = messageKey;
  item.innerHTML = '<span>✓</span><div><strong></strong><small></small></div>';
  $('strong', item).textContent = t(titleKey, params);
  $('small', item).textContent = t(messageKey, params);
  $('#toastStack').append(item);
  setTimeout(() => item.remove(), 3600);
}

function filterRows(input, table) {
  const query = input.value.trim().toLowerCase();
  $$('tbody tr', table).forEach(row => row.hidden = !row.textContent.toLowerCase().includes(query));
}
$('#workerSearch').addEventListener('input', event => filterRows(event.target, $('#workerTable')));
$('#attendanceSearch').addEventListener('input', event => filterRows(event.target, $('#attendanceTable')));

const drawer = $('#detailDrawer');
function openDrawer(row) {
  const name = $('strong', row)?.textContent || 'Ming Chao';
  $('#drawerWorker').textContent = name;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  $('#drawerBackdrop').classList.remove('hidden');
  setTimeout(() => $('#closeDrawer').focus(), 50);
}
function closeDrawer() {
  drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); $('#drawerBackdrop').classList.add('hidden');
}
$$('#attendanceTable tbody tr, #workerTable tbody tr').forEach(row => row.addEventListener('click', event => {
  if (!event.target.closest('button')) openDrawer(row);
}));
$('#closeDrawer').addEventListener('click', closeDrawer);
$('#drawerBackdrop').addEventListener('click', closeDrawer);

$$('.tab, [data-tab]').forEach(tab => tab.addEventListener('click', () => {
  if (!tab.dataset.tab) return;
  showView('attendance');
  $$('.tab').forEach(item => item.classList.toggle('active', item.dataset.tab === tab.dataset.tab));
  const target = tab.dataset.tab;
  $$('#attendanceTable tbody tr').forEach(row => {
    row.hidden = target !== 'all' && row.dataset.state !== target;
  });
}));

const wizardFields = ['legalName', 'workerId', 'nationality', 'workPassType', 'workPassNumber', 'workPassExpiry', 'employer', 'trade', 'assignedProject', 'startDate'];
const basicFieldIds = ['legalName', 'nationality', 'workPassType', 'workPassNumber', 'workPassExpiry'];
const workFieldIds = ['employer', 'trade', 'assignedProject'];

function saveWizardDraft() {
  try { localStorage.setItem(WIZARD_DRAFT_KEY, JSON.stringify(state.wizard)); } catch (_) { /* File previews may block storage. */ }
}

function syncWizardFromFields() {
  state.wizard.basicInformation = {
    legalName: $('#legalName').value.trim(),
    workerId: $('#workerId').value,
    nationality: $('#nationality').value,
    workPassType: $('#workPassType').value,
    workPassNumber: $('#workPassNumber').value.trim().toUpperCase(),
    workPassExpiry: $('#workPassExpiry').value
  };
  state.wizard.workInformation = {
    employer: $('#employer').value,
    trade: $('#trade').value,
    assignedProject: $('#assignedProject').value,
    startDate: $('#startDate').value,
    active: $('#workerActive').checked
  };
  state.wizard.faceConsent = $('#consentCheck').checked;
}

function populateWizardFields() {
  const basic = state.wizard.basicInformation;
  const work = state.wizard.workInformation;
  $('#legalName').value = basic.legalName || '';
  $('#workerId').value = basic.workerId || generateNextWorkerId();
  $('#nationality').value = basic.nationality || '';
  $('#workPassType').value = basic.workPassType || '';
  $('#workPassNumber').value = basic.workPassNumber || '';
  $('#workPassExpiry').value = basic.workPassExpiry || '';
  $('#employer').value = work.employer || '';
  $('#trade').value = work.trade || '';
  $('#assignedProject').value = work.assignedProject || '';
  $('#startDate').value = work.startDate || '';
  $('#workerActive').checked = work.active !== false;
  $('#consentCheck').checked = Boolean(state.wizard.faceConsent);
}

function demoExpiryISO() {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 2);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

function fillDemoWorkerData() {
  const currentStep = state.wizard.currentStep;
  const workerId = state.wizard.basicInformation.workerId || generateNextWorkerId();
  state.wizard = {
    currentStep,
    completedSteps: [1, 2],
    basicInformation: {
      legalName: 'Farid Hassan',
      workerId,
      nationality: 'Bangladesh',
      workPassType: 'WP',
      workPassNumber: 'F7654321N',
      workPassExpiry: demoExpiryISO()
    },
    workInformation: {
      employer: 'Hexa Build Pte Ltd',
      trade: 'General Worker',
      assignedProject: 'Creston Residences',
      startDate: todayISO(),
      active: true
    },
    faceConsent: state.wizard.faceConsent
  };
  populateWizardFields();
  [...basicFieldIds, ...workFieldIds].forEach(clearFieldError);
  saveWizardDraft();
  renderWizard();
  toast('toast.demoFilled.title', 'toast.demoFilled.body');
}

function clearFieldError(fieldId) {
  const field = $(`#${fieldId}`);
  const container = field?.closest('.field');
  const error = $(`#${fieldId}Error`);
  container?.classList.remove('invalid');
  field?.removeAttribute('aria-invalid');
  if (error) error.textContent = '';
}

function setFieldError(fieldId, messageKey) {
  const field = $(`#${fieldId}`);
  const container = field.closest('.field');
  const error = $(`#${fieldId}Error`);
  container.classList.add('invalid');
  field.setAttribute('aria-invalid', 'true');
  error.textContent = t(messageKey);
}

function validateBasicInformation(focusFirst = true) {
  syncWizardFromFields();
  basicFieldIds.forEach(clearFieldError);
  const basic = state.wizard.basicInformation;
  const errors = [];
  if (!basic.legalName) errors.push(['legalName', 'validation.required']);
  if (!basic.nationality) errors.push(['nationality', 'validation.required']);
  if (!basic.workPassType) errors.push(['workPassType', 'validation.required']);
  if (!basic.workPassNumber) errors.push(['workPassNumber', 'validation.required']);
  else if (!/^[A-Z0-9]{7,10}$/.test(basic.workPassNumber)) errors.push(['workPassNumber', 'validation.workPassFormat']);
  if (!basic.workPassExpiry) errors.push(['workPassExpiry', 'validation.required']);
  else if (basic.workPassExpiry < todayISO()) errors.push(['workPassExpiry', 'validation.expiryDate']);
  errors.forEach(([fieldId, key]) => setFieldError(fieldId, key));
  if (errors.length && focusFirst) $(`#${errors[0][0]}`).focus();
  return errors.length === 0;
}

function validateWorkInformation(focusFirst = true) {
  syncWizardFromFields();
  workFieldIds.forEach(clearFieldError);
  const work = state.wizard.workInformation;
  const errors = [];
  if (!work.employer) errors.push(['employer', 'validation.required']);
  if (!work.trade) errors.push(['trade', 'validation.required']);
  if (!work.assignedProject) errors.push(['assignedProject', 'validation.required']);
  errors.forEach(([fieldId, key]) => setFieldError(fieldId, key));
  if (errors.length && focusFirst) $(`#${errors[0][0]}`).focus();
  return errors.length === 0;
}

function updateWorkerStatusCopy() {
  const active = $('#workerActive').checked;
  $('.toggle-copy strong').textContent = t(active ? 'worker.active' : 'worker.inactive');
  $('.toggle-copy small').textContent = t(active ? 'worker.activeHelp' : 'worker.inactiveHelp');
}

function updateEnrollmentSummary() {
  const name = state.wizard.basicInformation.legalName || t('worker.new');
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase() || 'NW';
  $('#enrollmentWorkerName').textContent = name;
  $('#enrollmentWorkerId').textContent = state.wizard.basicInformation.workerId;
  $('#enrollmentInitials').textContent = initials;
}

function renderWizard() {
  const currentStep = state.wizard.currentStep;
  $$('[data-wizard-panel]').forEach(panel => panel.classList.toggle('hidden', Number(panel.dataset.wizardPanel) !== currentStep));
  $$('.stepper .step').forEach(stepButton => {
    const step = Number(stepButton.dataset.step);
    const completed = state.wizard.completedSteps.includes(step);
    const unlocked = step === 1 || (step === 2 && state.wizard.completedSteps.includes(1)) || (step === 3 && state.wizard.completedSteps.includes(2));
    stepButton.classList.toggle('active', step === currentStep);
    stepButton.classList.toggle('done', completed && step !== currentStep);
    stepButton.classList.toggle('locked', !unlocked);
    stepButton.setAttribute('aria-disabled', String(!unlocked));
    if (step === currentStep) stepButton.setAttribute('aria-current', 'step');
    else stepButton.removeAttribute('aria-current');
    $('span', stepButton).textContent = completed && step !== currentStep ? '✓' : String(step);
  });
  $('#completeEnrollment').disabled = !state.wizard.faceConsent;
  updateWorkerStatusCopy();
  updateEnrollmentSummary();
}

function goToWizardStep(targetStep) {
  const unlocked = targetStep === 1 || (targetStep === 2 && state.wizard.completedSteps.includes(1)) || (targetStep === 3 && state.wizard.completedSteps.includes(2));
  if (!unlocked) return;
  state.wizard.currentStep = targetStep;
  saveWizardDraft();
  renderWizard();
  const heading = $(`[data-wizard-panel="${targetStep}"] h2`);
  heading?.setAttribute('tabindex', '-1');
  heading?.focus({ preventScroll: true });
}

function completeWizardStep(step, nextStep) {
  const valid = step === 1 ? validateBasicInformation() : validateWorkInformation();
  if (!valid) return;
  if (!state.wizard.completedSteps.includes(step)) state.wizard.completedSteps.push(step);
  state.wizard.currentStep = nextStep;
  syncWizardFromFields();
  saveWizardDraft();
  renderWizard();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function addWorkerToList() {
  const basic = state.wizard.basicInformation;
  const work = state.wizard.workInformation;
  const initials = basic.legalName.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  const row = document.createElement('tr');
  row.dataset.worker = basic.workerId.toLowerCase();
  row.innerHTML = `<td><div class="person-cell"><div class="avatar avatar-blue">${escapeHtml(initials)}</div><span><strong>${escapeHtml(basic.legalName)}</strong><small>${escapeHtml(basic.nationality)}</small></span></div></td><td>${escapeHtml(basic.workerId)}</td><td>${escapeHtml(work.employer)}</td><td>${escapeHtml(basic.workPassType)}</td><td>${escapeHtml(work.trade)}</td><td>${escapeHtml(work.assignedProject)}</td><td><span class="status positive" data-worker-translation="face"><i></i>${escapeHtml(t('worker.faceReady'))}</span></td><td><span class="status ${work.active ? 'neutral' : 'muted'}" data-worker-translation="${work.active ? 'active' : 'inactive'}">${escapeHtml(t(work.active ? 'worker.active' : 'worker.inactive'))}</span></td>`;
  row.addEventListener('click', event => { if (!event.target.closest('button')) openDrawer(row); });
  $('#workerTable tbody').prepend(row);
  state.workerCount += 1;
  updateWorkerCount();
}

function updateWorkerCount() {
  $('.result-count').textContent = t('worker.count', { count: state.workerCount });
}

function updateDynamicWorkerTranslations() {
  $$('[data-worker-translation]').forEach(element => {
    const key = element.dataset.workerTranslation;
    const icon = $('i', element);
    element.textContent = t(key === 'face' ? 'worker.faceReady' : `worker.${key}`);
    if (icon) element.prepend(icon);
  });
}

populateWizardFields();
$('#workPassExpiry').min = todayISO();
$('#fillDemoWorker').addEventListener('click', fillDemoWorkerData);

wizardFields.forEach(fieldId => {
  const field = $(`#${fieldId}`);
  field.addEventListener('input', () => {
    if (fieldId === 'workPassNumber') field.value = field.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    clearFieldError(fieldId);
    syncWizardFromFields();
    saveWizardDraft();
    if (fieldId === 'legalName') updateEnrollmentSummary();
  });
  field.addEventListener('change', () => { syncWizardFromFields(); saveWizardDraft(); });
});

$('#workerActive').addEventListener('change', () => { syncWizardFromFields(); updateWorkerStatusCopy(); saveWizardDraft(); });
$('#consentCheck').addEventListener('change', event => {
  state.wizard.faceConsent = event.target.checked;
  $('#completeEnrollment').disabled = !event.target.checked;
  saveWizardDraft();
});
$$('.stepper .step, [data-step]').forEach(button => button.addEventListener('click', () => goToWizardStep(Number(button.dataset.step))));
$$('[data-next-step]').forEach(button => button.addEventListener('click', () => completeWizardStep(state.wizard.currentStep, Number(button.dataset.nextStep))));
$$('.finish-later').forEach(button => button.addEventListener('click', () => { syncWizardFromFields(); saveWizardDraft(); }));

$('#completeEnrollment').addEventListener('click', () => {
  if (!validateBasicInformation(false) || !validateWorkInformation(false) || !state.wizard.faceConsent) return;
  syncWizardFromFields();
  const workerName = state.wizard.basicInformation.legalName;
  addWorkerToList();
  try { localStorage.removeItem(WIZARD_DRAFT_KEY); } catch (_) { /* File previews may block storage. */ }
  state.wizard = emptyWizardState();
  populateWizardFields();
  renderWizard();
  toast('toast.faceEnabled.title', 'toast.faceEnabled.body', { name: workerName });
  setTimeout(() => showView('workers'), 500);
});
$('#uploadZone').addEventListener('click', () => toast('toast.demo.title', 'toast.demo.body'));
$('#uploadZone').addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') event.currentTarget.click(); });

$('#startSession').addEventListener('click', () => {
  state.sessionActive = true; $('#clockSetup').classList.add('hidden'); $('#scannerScreen').classList.remove('hidden'); toast('toast.sessionStarted.title', 'toast.sessionStarted.body');
});
$('#endSession').addEventListener('click', () => {
  state.sessionActive = false; $('#scannerScreen').classList.add('hidden'); $('#clockSetup').classList.remove('hidden'); toast('toast.sessionEnded.title', 'toast.sessionEnded.body');
});

function clearScannerState() {
  $('#recognitionResult').classList.add('hidden'); $('#recognitionError').classList.add('hidden'); $('#cameraPrompt').classList.remove('hidden');
  $('#cameraPrompt strong').textContent = t('scanner.facePrompt');
  $('#cameraPrompt span').textContent = t('scanner.distance');
  state.currentError = null;
}

$('#simulateScan').addEventListener('click', () => {
  clearScannerState();
  const button = $('#simulateScan');
  button.disabled = true; button.innerHTML = `<span class="scan-dot"></span>${t('scanner.processing')}`;
  $('#cameraPrompt strong').textContent = t('scanner.recognising'); $('#cameraPrompt span').textContent = t('scanner.holdStill');
  setTimeout(() => {
    const person = state.scanPeople[state.scanIndex % state.scanPeople.length]; state.scanIndex += 1;
    $('#resultName').textContent = person.name; $('#resultType').textContent = person.type; $('#resultTime').textContent = person.time;
    $('#cameraPrompt').classList.add('hidden'); $('#recognitionResult').classList.remove('hidden');
    button.disabled = false; button.innerHTML = `<span class="scan-dot"></span>${t('scanner.simulateNext')}`;
    const article = document.createElement('article');
    article.innerHTML = `<div class="avatar ${person.avatar}">${person.initials}</div><div><strong>${person.name}</strong><small>${person.company} · ${person.id}</small><span><b class="in">${person.type === 'CLOCK IN' ? 'IN' : 'OUT'}</b> ${person.time}</span></div><button class="icon-button compact" type="button">•••</button>`;
    $('#recentList').prepend(article); $('#sessionCount').textContent = String(Number($('#sessionCount').textContent) + 1);
    setTimeout(clearScannerState, 2600);
  }, 900);
});

let errorIndex = 0;
const errors = [
  ['error.retry.title', 'error.retry.body'],
  ['error.multiple.title', 'error.multiple.body'],
  ['error.liveness.title', 'error.liveness.body'],
  ['error.roster.title', 'error.roster.body']
];
$('#simulateError').addEventListener('click', () => {
  clearScannerState(); const issue = errors[errorIndex % errors.length]; errorIndex += 1;
  state.currentError = issue;
  $('#errorTitle').textContent = t(issue[0]); $('#errorMessage').textContent = t(issue[1]); $('#cameraPrompt').classList.add('hidden'); $('#recognitionError').classList.remove('hidden');
});
$('#retryScan').addEventListener('click', clearScannerState);
$('#fixResult').addEventListener('click', () => { clearScannerState(); openModal(); });

function openModal() { $('#manualModal').classList.remove('hidden'); $('#modalBackdrop').classList.remove('hidden'); }
function closeModal() { $('#manualModal').classList.add('hidden'); $('#modalBackdrop').classList.add('hidden'); }
$('#manualMode').addEventListener('click', openModal);
$$('[data-close-modal]').forEach(button => button.addEventListener('click', closeModal));
$('#modalBackdrop').addEventListener('click', closeModal);
$$('.segmented button').forEach(button => button.addEventListener('click', () => { $$('.segmented button').forEach(item => item.classList.remove('active')); button.classList.add('active'); }));
$('#submitManual').addEventListener('click', () => { closeModal(); clearScannerState(); toast('toast.manual.title', 'toast.manual.body'); });

$('#approveRecord').addEventListener('click', () => { closeDrawer(); toast('toast.approved.title', 'toast.approved.body'); });
$('#rejectRecord').addEventListener('click', () => { closeDrawer(); toast('toast.rejected.title', 'toast.rejected.body'); });
$('#editRecord').addEventListener('click', () => { closeDrawer(); openModal(); });

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { closeDrawer(); closeModal(); $('.sidebar').classList.remove('open'); }
});

window.addEventListener('localechange', () => {
  $$('.toast').forEach(item => {
    $('strong', item).textContent = t(item.dataset.titleKey);
    $('small', item).textContent = t(item.dataset.messageKey);
  });
  const scanButton = $('#simulateScan');
  scanButton.innerHTML = `<span class="scan-dot"></span>${t(scanButton.disabled ? 'scanner.processing' : 'scanner.simulateNext')}`;
  if (scanButton.disabled) {
    $('#cameraPrompt strong').textContent = t('scanner.recognising');
    $('#cameraPrompt span').textContent = t('scanner.holdStill');
  } else if (state.currentError) {
    $('#errorTitle').textContent = t(state.currentError[0]);
    $('#errorMessage').textContent = t(state.currentError[1]);
  } else {
    $('#cameraPrompt strong').textContent = t('scanner.facePrompt');
    $('#cameraPrompt span').textContent = t('scanner.distance');
  }
  updateWorkerStatusCopy();
  updateWorkerCount();
  updateDynamicWorkerTranslations();
  updateEnrollmentSummary();
  if (basicFieldIds.some(fieldId => $(`#${fieldId}`)?.closest('.field')?.classList.contains('invalid'))) validateBasicInformation(false);
  if (workFieldIds.some(fieldId => $(`#${fieldId}`)?.closest('.field')?.classList.contains('invalid'))) validateWorkInformation(false);
});

const previewParams = new URLSearchParams(window.location.search);
const previewView = previewParams.get('view');
if (['workers', 'enrollment', 'clock', 'attendance'].includes(previewView)) showView(previewView);
if (previewView === 'clock' && previewParams.get('session') === '1') {
  state.sessionActive = true;
  $('#clockSetup').classList.add('hidden');
  $('#scannerScreen').classList.remove('hidden');
}
