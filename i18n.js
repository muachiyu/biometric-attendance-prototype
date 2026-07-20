(function () {
  'use strict';

  const STORAGE_KEY = 'gobuid.biometric.locale';
  const SUPPORTED_LOCALES = ['en', 'zh-TW'];

  const english = {
    'GoBuid｜生物辨識打卡': 'GoBuid | Biometric Attendance',
    '目前專案': 'Current project',
    '員工管理': 'Worker Management',
    '臉部資料設定': 'Face Data Setup',
    '現場打卡': 'Site Clock In/Out',
    '出勤與覆核': 'Attendance & Review',
    '設定': 'Settings',
    '公司管理員': 'Company Admin',
    '人力管理 / 員工': 'Manpower / Workers',
    '管理專案人員資料、指派與臉部辨識狀態。': 'Manage worker profiles, project assignments, and face recognition status.',
    '批次匯入': 'Bulk Import',
    '＋ 新增員工': '+ Add Worker',
    '專案：Creston Residences': 'Project: Creston Residences',
    '臉部狀態：全部': 'Face status: All',
    '啟用中': 'Active',
    '共 248 位': '248 workers',
    '員工': 'Worker',
    '雇主公司': 'Employer',
    '專案': 'Project',
    '臉部狀態': 'Face Status',
    '人員狀態': 'Worker Status',
    '可使用': 'Ready',
    '需要更新': 'Update Required',
    '處理中': 'Processing',
    '未設定': 'Not Set Up',
    '已停用': 'Inactive',
    '← 返回員工管理': '← Back to Worker Management',
    '新增員工': 'Add Worker',
    '建立人員資料並完成臉部生物特徵註冊。': 'Create a worker profile and complete biometric face enrolment.',
    '草稿已自動儲存': 'Draft autosaved',
    '帶入 Demo 資料': 'Fill Demo Data',
    '基本資料': 'Basic Information',
    '身分與工作證件': 'Identity and work pass',
    '工作資料': 'Work Information',
    '公司、工種與專案': 'Employer, trade, and project',
    '臉部資料': 'Face Data',
    '照片與資料同意': 'Photos and consent',
    '步驟 1 / 3': 'Step 1 / 3',
    '輸入基本資料': 'Enter Basic Information',
    '使用員工的法定姓名與有效工作證件建立人員檔案。': 'Create the worker profile using their legal name and valid work pass.',
    '* 必填欄位': '* Required fields',
    '法定姓名': 'Legal Name',
    '儲存後將使用此識別碼。': 'This identifier will be used after saving.',
    '國籍': 'Nationality',
    '選擇國籍': 'Select nationality',
    'Work Pass 類型': 'Work Pass Type',
    '選擇 Work Pass 類型': 'Select work pass type',
    'Work Pass 號碼': 'Work Pass Number',
    '例如 FIN1234567': 'e.g. FIN1234567',
    '使用 7–10 位英文字母與數字。': 'Use 7–10 letters and numbers.',
    'Work Pass 到期日': 'Work Pass Expiry Date',
    '繼續：工作資料': 'Continue: Work Information',
    '步驟 2 / 3': 'Step 2 / 3',
    '設定工作資料': 'Set Up Work Information',
    '指派雇主、工種與專案，讓員工出現在正確的工地名單。': 'Assign the employer, trade, and project so the worker appears on the correct site roster.',
    '雇主公司': 'Employer',
    '選擇雇主公司': 'Select employer',
    '選擇 Trade': 'Select trade',
    '指派專案': 'Assigned Project',
    '選擇專案': 'Select project',
    '到職日期': 'Start Date',
    '員工可被指派至專案並使用打卡功能。': 'The worker can be assigned to projects and use attendance features.',
    '繼續：臉部資料': 'Continue: Face Data',
    '正在新增': 'Adding worker',
    '新員工': 'New worker',
    '步驟 3 / 3': 'Step 3 / 3',
    '設定臉部資料': 'Set Up Face Data',
    '上傳 1–3 張清晰照片，系統會建立加密生物特徵模板。': 'Upload 1–3 clear photos to create an encrypted biometric template.',
    '安全處理': 'Secure Processing',
    '照片如何被使用？': 'How are these photos used?',
    '照片只用於建立臉部特徵模板；打卡影像驗證完成後不會作為一般附件保存。': 'Photos are used only to create a face template. Clocking images are not retained as general attachments after verification.',
    '了解資料政策': 'View Data Policy',
    '拖放照片到這裡，或點擊選擇檔案': 'Drop photos here or select files',
    'JPG、PNG · 每張上限 10 MB · 建議正面、不戴口罩': 'JPG or PNG · Up to 10 MB each · Front-facing and without a mask',
    '選擇照片': 'Select Photos',
    '正面照片': 'Front Photo',
    '品質良好': 'Good Quality',
    '單一人臉': 'One face detected',
    '正面角度': 'Front-facing angle',
    '光線清晰': 'Good lighting',
    '無明顯遮擋': 'No visible obstruction',
    '側面照片': 'Side Photo',
    '需要替換': 'Replace Photo',
    '臉部角度過大且光線不足，請改用正面、明亮的照片。': 'The face angle is too wide and lighting is insufficient. Use a bright, front-facing photo.',
    '重新上傳': 'Upload Again',
    '我已確認員工知悉並同意使用臉部資料進行身分驗證，且公司有權依資料政策處理此資料。': 'I confirm that the worker has been informed and consents to the use of face data for identity verification, and that the company may process it under the data policy.',
    '返回上一步': 'Back',
    '稍後完成': 'Finish Later',
    '完成並啟用辨識': 'Complete and Enable Recognition',
    'Manpower / 現場打卡': 'Manpower / Site Clock In/Out',
    '啟動打卡工作階段': 'Start Attendance Session',
    '確認專案與裝置狀態後，即可開始連續辨識現場人員。': 'Confirm the project and device status before continuously recognising site workers.',
    '工地／打卡地點': 'Site / Attendance Location',
    '裝置／出入口名稱': 'Device / Access Point Name',
    '裝置檢查': 'Device Check',
    '開始前確認現場環境可正常使用': 'Confirm the site setup is ready before starting',
    '相機權限': 'Camera Permission',
    '前置相機已開啟': 'Front camera enabled',
    '正常': 'Ready',
    '網路連線': 'Network Connection',
    '延遲 42 ms': '42 ms latency',
    '穩定': 'Stable',
    '專案人員名單': 'Project Worker List',
    '248 位 · 剛剛更新': '248 workers · Updated just now',
    '最新': 'Up to Date',
    '裝置時間': 'Device Time',
    '已同步': 'Synced',
    '本次監督者': 'Session Supervisor',
    '開始連續辨識': 'Start Continuous Recognition',
    '連線穩定': 'Stable Connection',
    '今日': 'Today',
    '人': 'people',
    '被動活體檢測已開啟': 'Passive liveness detection on',
    '請面向鏡頭': 'Face the Camera',
    '保持一個手臂的距離': 'Keep one arm’s length away',
    '修正': 'Correct',
    '需要再試一次': 'Try Again',
    '請移除口罩並面向鏡頭。': 'Remove your mask and face the camera.',
    '重新辨識': 'Retry Recognition',
    '人工處理': 'Manual Entry',
    '模擬辨識下一位': 'Simulate Next Recognition',
    '模擬失敗狀態': 'Simulate Failure',
    '即時紀錄': 'Live Activity',
    '最近打卡': 'Recent Attendance',
    '待覆核': 'Pending Review',
    '查看今日全部紀錄': 'View All Today’s Records',
    '查看即時打卡、處理異常並保留完整稽核歷程。': 'Monitor live attendance, resolve exceptions, and retain a complete audit trail.',
    '匯出紀錄': 'Export Records',
    '啟動現場打卡': 'Start Site Attendance',
    '4 筆紀錄需要覆核': '4 records need review',
    '包含 2 筆人工打卡、1 筆低信心比對與 1 筆缺少 Clock Out。': 'Includes 2 manual entries, 1 low-confidence match, and 1 missing Clock Out.',
    '開始處理': 'Review Now',
    '今日在場': 'On Site Today',
    '相較昨日同時間': 'vs. the same time yesterday',
    '今日已打卡': 'Clocked Today',
    '92.3% 專案人員': '92.3% of project workers',
    '最早等待 42 分鐘': 'Oldest waiting for 42 minutes',
    '裝置狀態': 'Device Status',
    '所有出入口均在線': 'All access points online',
    '全部紀錄': 'All Records',
    '未完成出勤': 'Incomplete Attendance',
    '今天，17 Jul': 'Today, 17 Jul',
    '全部出入口': 'All Access Points',
    '公司': 'Company',
    '出入口': 'Access Point',
    '來源': 'Source',
    '辨識狀態': 'Recognition Status',
    '同步': 'Sync',
    '生物辨識': 'Biometric',
    '已確認': 'Confirmed',
    '✓ 已同步': '✓ Synced',
    '人工打卡': 'Manual Entry',
    '低信心': 'Low Confidence',
    '缺少紀錄': 'Missing Record',
    '離線人工': 'Offline Manual',
    '排隊中': 'Queued',
    '顯示 1–6，共 248 筆': 'Showing 1–6 of 248 records',
    '人工打卡紀錄': 'Manual Attendance Record',
    '打卡內容': 'Attendance Details',
    '動作': 'Action',
    '時間': 'Time',
    '監督者': 'Supervisor',
    '需要覆核的原因': 'Reason for Review',
    '臉部辨識多次失敗': 'Repeated face recognition failure',
    '現場光線不足，監督者已核對工作證並建立人工打卡。': 'Site lighting was insufficient. The supervisor verified the work pass and created a manual record.',
    '稽核歷程': 'Audit Trail',
    '不可修改': 'Immutable',
    '建立人工 Clock In': 'Manual Clock In created',
    '已同步至 GoBuid': 'Synced to GoBuid',
    '系統自動處理': 'System generated',
    '等待專案管理員覆核': 'Awaiting project admin review',
    '已等待 42 分鐘': 'Waiting for 42 minutes',
    '拒絕紀錄': 'Reject Record',
    '核准紀錄': 'Approve Record',
    '現場例外處理': 'Site Exception Handling',
    '人工建立打卡': 'Create Manual Attendance',
    '此紀錄不會標示為生物辨識，並需要專案管理員覆核。': 'This record will not be marked as biometric and requires project admin review.',
    '搜尋員工': 'Search Worker',
    '打卡動作': 'Attendance Action',
    '人工打卡原因': 'Manual Entry Reason',
    '臉部資料尚未設定': 'Face data not set up',
    '網路或服務中斷': 'Network or service interruption',
    '其他': 'Other',
    '補充說明': 'Additional Notes',
    '現場光線不足，已核對工作證。': 'Site lighting was insufficient. Work pass verified.',
    '取消': 'Cancel',
    '建立待覆核紀錄': 'Create Pending Record',
    '打卡': 'Clock',
    '出勤': 'Attendance',
    '主要導覽': 'Main navigation',
    'GoBuid 首頁': 'GoBuid home',
    '介面語言': 'Interface language',
    '切換為繁體中文': 'Switch to Traditional Chinese',
    '切換為英文': 'Switch to English',
    '帳號選單': 'Account menu',
    '開啟選單': 'Open menu',
    '上傳員工照片': 'Upload worker photos',
    '新增員工步驟': 'Add worker steps',
    '移除照片': 'Remove photo',
    '切換相機': 'Switch camera',
    '結束工作階段': 'End attendance session',
    '更多篩選': 'More filters',
    '紀錄詳情': 'Record details',
    '關閉詳情': 'Close details',
    '行動版導覽': 'Mobile navigation',
    '搜尋員工或 Worker ID': 'Search worker or Worker ID',
    '搜尋姓名、Worker ID 或公司': 'Search name, Worker ID, or company',
    '說明已核對的身分資料或現場情況': 'Describe the identity check or site conditions'
  };

  const messages = {
    en: {
      'toast.faceEnabled.title': 'Face data enabled',
      'toast.faceEnabled.body': '{name} can now use biometric attendance.',
      'toast.demoFilled.title': 'Demo data added',
      'toast.demoFilled.body': 'Steps 1 and 2 are ready for review.',
      'validation.required': 'This field is required.',
      'validation.workPassFormat': 'Use 7–10 letters and numbers only.',
      'validation.expiryDate': 'Choose today or a future date.',
      'worker.active': 'Active',
      'worker.inactive': 'Inactive',
      'worker.activeHelp': 'The worker can be assigned to projects and use attendance features.',
      'worker.inactiveHelp': 'The worker remains in the list but cannot use attendance features.',
      'worker.new': 'New worker',
      'worker.faceReady': 'Ready',
      'worker.count': '{count} workers',
      'toast.demo.title': 'Demo mode',
      'toast.demo.body': 'Photo quality checks and replacement states are shown below.',
      'toast.sessionStarted.title': 'Attendance session started',
      'toast.sessionStarted.body': 'Main Gate A is ready for continuous recognition.',
      'toast.sessionEnded.title': 'Attendance session ended',
      'toast.sessionEnded.body': 'Records for all 37 workers have been saved.',
      'scanner.processing': 'Recognition and liveness check in progress…',
      'scanner.recognising': 'Recognising',
      'scanner.holdStill': 'Please hold still',
      'scanner.simulateNext': 'Simulate Next Recognition',
      'scanner.facePrompt': 'Face the Camera',
      'scanner.distance': 'Keep one arm’s length away',
      'error.retry.title': 'Try Again',
      'error.retry.body': 'Lighting is insufficient. Move to a brighter area and face the camera.',
      'error.multiple.title': 'Multiple Faces Detected',
      'error.multiple.body': 'Only one worker should be inside the frame at a time.',
      'error.liveness.title': 'Liveness Could Not Be Confirmed',
      'error.liveness.body': 'Do not use a photo or screen. Face the camera and try again.',
      'error.roster.title': 'Not on This Project’s Worker List',
      'error.roster.body': 'Search for the worker to run a 1:1 check or create a supervised manual entry.',
      'toast.manual.title': 'Manual record created',
      'toast.manual.body': 'This Clock In has been marked as pending review.',
      'toast.approved.title': 'Record approved',
      'toast.approved.body': 'The source record and approval have been added to the audit trail.',
      'toast.rejected.title': 'Record rejected',
      'toast.rejected.body': 'The original event remains available in the audit trail.'
    },
    'zh-TW': {
      'toast.faceEnabled.title': '臉部資料已啟用',
      'toast.faceEnabled.body': '{name} 現在可以進行生物辨識打卡。',
      'toast.demoFilled.title': '已帶入 Demo 資料',
      'toast.demoFilled.body': 'Step 1、2 已填妥，可直接檢查或前往臉部資料。',
      'validation.required': '此欄位為必填。',
      'validation.workPassFormat': '僅可輸入 7–10 位英文字母與數字。',
      'validation.expiryDate': '請選擇今天或之後的日期。',
      'worker.active': '啟用中',
      'worker.inactive': '已停用',
      'worker.activeHelp': '員工可被指派至專案並使用打卡功能。',
      'worker.inactiveHelp': '員工仍保留於名單，但不能使用打卡功能。',
      'worker.new': '新員工',
      'worker.faceReady': '可使用',
      'worker.count': '共 {count} 位',
      'toast.demo.title': '示範模式',
      'toast.demo.body': '照片品質檢查與替換狀態已顯示於下方。',
      'toast.sessionStarted.title': '工作階段已啟動',
      'toast.sessionStarted.body': 'Main Gate A 已準備連續辨識。',
      'toast.sessionEnded.title': '工作階段已結束',
      'toast.sessionEnded.body': '本次 37 位人員的紀錄均已保存。',
      'scanner.processing': '辨識與活體檢測中…',
      'scanner.recognising': '正在辨識',
      'scanner.holdStill': '請保持不動',
      'scanner.simulateNext': '模擬辨識下一位',
      'scanner.facePrompt': '請面向鏡頭',
      'scanner.distance': '保持一個手臂的距離',
      'error.retry.title': '需要再試一次',
      'error.retry.body': '光線不足，請移至較明亮處並面向鏡頭。',
      'error.multiple.title': '畫面中有多張人臉',
      'error.multiple.body': '請一次只讓一位員工站在取景框內。',
      'error.liveness.title': '無法確認為真人',
      'error.liveness.body': '請勿使用照片或螢幕，並重新面向鏡頭。',
      'error.roster.title': '不在目前專案名單',
      'error.roster.body': '可搜尋員工進行 1:1 驗證，或由監督者人工處理。',
      'toast.manual.title': '人工紀錄已建立',
      'toast.manual.body': '此筆 Clock In 已標記為待覆核。',
      'toast.approved.title': '紀錄已核准',
      'toast.approved.body': '原始紀錄與核准操作已寫入稽核歷程。',
      'toast.rejected.title': '紀錄已拒絕',
      'toast.rejected.body': '原始事件仍保留於稽核歷程。'
    }
  };

  let locale = readStoredLocale();
  const textRecords = [];
  const attributeRecords = [];

  function readStoredLocale() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LOCALES.includes(stored) ? stored : 'en';
    } catch (_) {
      return 'en';
    }
  }

  function captureStaticContent() {
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (['SCRIPT', 'STYLE'].includes(node.parentElement?.tagName)) continue;
      const original = node.nodeValue;
      if (!original.trim()) continue;
      textRecords.push({ node, original });
    }

    document.querySelectorAll('[placeholder], [aria-label], [title]').forEach(element => {
      ['placeholder', 'aria-label', 'title'].forEach(name => {
        if (element.hasAttribute(name)) attributeRecords.push({ element, name, original: element.getAttribute(name) });
      });
    });
  }

  function translateStatic(value) {
    if (locale === 'zh-TW') return value;
    return english[value] || value;
  }

  function renderStaticContent() {
    textRecords.forEach(record => {
      const leading = record.original.match(/^\s*/)?.[0] || '';
      const trailing = record.original.match(/\s*$/)?.[0] || '';
      const core = record.original.trim();
      record.node.nodeValue = `${leading}${translateStatic(core)}${trailing}`;
    });
    attributeRecords.forEach(record => record.element.setAttribute(record.name, translateStatic(record.original)));
  }

  function t(key, params = {}) {
    const active = messages[locale] || messages.en;
    let value = active[key] ?? messages.en[key];
    if (value == null) {
      console.warn(`[i18n] Missing translation: ${key}`);
      return '';
    }
    Object.entries(params).forEach(([name, replacement]) => {
      value = value.replaceAll(`{${name}}`, String(replacement));
    });
    return value;
  }

  function updateControls() {
    document.querySelectorAll('[data-locale]').forEach(button => {
      const active = button.dataset.locale === locale;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
      if (button.dataset.locale === 'zh-TW') button.setAttribute('aria-label', locale === 'en' ? 'Switch to Traditional Chinese' : '切換為繁體中文');
      if (button.dataset.locale === 'en') button.setAttribute('aria-label', locale === 'en' ? 'Switch to English' : '切換為英文');
    });
  }

  function setLocale(nextLocale, persist = true) {
    if (!SUPPORTED_LOCALES.includes(nextLocale)) nextLocale = 'en';
    locale = nextLocale;
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-Hant';
    renderStaticContent();
    updateControls();
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, locale); } catch (_) { /* File previews may block storage. */ }
    }
    window.dispatchEvent(new CustomEvent('localechange', { detail: { locale } }));
  }

  captureStaticContent();
  document.querySelectorAll('[data-locale]').forEach(button => button.addEventListener('click', () => setLocale(button.dataset.locale)));

  window.i18n = {
    get locale() { return locale; },
    supportedLocales: [...SUPPORTED_LOCALES],
    setLocale,
    t
  };

  setLocale(locale, false);
})();
