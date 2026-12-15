const SPREADSHEET_ID = 'PASTE_SPREADSHEET_ID_HERE';
const SHEET_NAME = 'Alumni';
const HEADERS = [
  'Waktu kirim',
  'Nama lengkap',
  'Angkatan / tahun masuk',
  'WhatsApp',
  'Domisili Bandung',
  'Asal di Cianjur',
  'Kampus / instansi',
  'Jurusan / prodi',
  'Status saat ini',
];
const MAX_LENGTHS = {
  nama: 150,
  angkatan: 60,
  wa: 24,
  domisili: 120,
  asal: 120,
  kampus: 150,
  jurusan: 150,
  status: 80,
};
const ALLOWED_STATUSES = [
  'Mahasiswa Baru (Semester 1-2)',
  'Mahasiswa Aktif',
  'Mahasiswa Tingkat Akhir',
  'Alumni / Lulusan',
  'Bekerja / Berwirausaha',
];

function doGet() {
  return ContentService.createTextOutput('HIMAT alumni spreadsheet endpoint is running.');
}

function doPost(event) {
  const requestId = String((event && event.parameter && event.parameter.requestId) || '')
    .replace(/[^\w-]/g, '')
    .slice(0, 100);

  try {
    if (!event || !event.parameter || !event.parameter.payload) {
      throw new Error('Missing form payload.');
    }

    const data = JSON.parse(event.parameter.payload);
    if (String(data.website || '').trim()) {
      return createResponse_(requestId, true);
    }

    const submission = validateSubmission_(data);
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);

    try {
      const sheet = getSheet_();
      sheet.appendRow([
        new Date(),
        sheetValue_(submission.nama),
        sheetValue_(submission.angkatan),
        sheetValue_(submission.wa),
        sheetValue_(submission.domisili),
        sheetValue_(submission.asal),
        sheetValue_(submission.kampus),
        sheetValue_(submission.jurusan),
        sheetValue_(submission.status),
      ]);
    } finally {
      lock.releaseLock();
    }

    return createResponse_(requestId, true);
  } catch (error) {
    console.error('HIMAT alumni submission failed: ' + error.message);
    return createResponse_(requestId, false);
  }
}

function validateSubmission_(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Invalid form payload.');
  }

  const submission = {};
  Object.keys(MAX_LENGTHS).forEach(function (key) {
    const value = typeof data[key] === 'string' ? data[key] : '';
    submission[key] = value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim();

    if (submission[key].length > MAX_LENGTHS[key]) {
      throw new Error('Form field exceeds the maximum length: ' + key);
    }
  });

  if (!submission.nama || !submission.angkatan || !submission.wa || !submission.kampus) {
    throw new Error('Required form fields are missing.');
  }

  const normalizedPhone = submission.wa.replace(/[\s-]/g, '');
  if (!/^(\+?62|0)8[0-9]{7,12}$/.test(normalizedPhone)) {
    throw new Error('Invalid WhatsApp number.');
  }
  submission.wa = normalizedPhone;

  if (!ALLOWED_STATUSES.includes(submission.status)) {
    throw new Error('Invalid member status.');
  }

  return submission;
}

function getSheet_() {
  if (SPREADSHEET_ID === 'PASTE_SPREADSHEET_ID_HERE') {
    throw new Error('Configure SPREADSHEET_ID before deploying the web app.');
  }

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  }

  return sheet;
}

function sheetValue_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function createResponse_(requestId, ok) {
  const message = JSON.stringify({
    type: 'himat-alumni-save',
    requestId: requestId,
    ok: ok,
  });
  const html =
    '<!doctype html><html><body><script>window.top.postMessage(' +
    message +
    ', "*");</script></body></html>';

  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(
    HtmlService.XFrameOptionsMode.ALLOWALL,
  );
}
