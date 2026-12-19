const TAB_NAME = '게임 기록';
const COLUMNS = [
  '기록 시간', '이벤트', '이벤트 ID', '익명 방문자 ID', '방문 ID',
  '게임 ID', '선택 의류', '점수', '유입 공유 ID',
  '유입 채널', '캠페인', '상품 코드',
];

function doPost(e) {
  try {
    const properties = PropertiesService.getScriptProperties();
    const secret = properties.getProperty('ANALYTICS_SHEET_SECRET');
    const sheetId = properties.getProperty('ANALYTICS_SHEET_ID');
    if (!secret || !sheetId || !e.postData || e.postData.contents.length > 1500) {
      return reply_(false, 'invalid');
    }
    const payload = JSON.parse(e.postData.contents);
    if (payload.secret !== secret || !valid_(payload.record)) return reply_(false, 'invalid');

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(5000)) return reply_(false, 'busy');
    try {
      return save_(SpreadsheetApp.openById(sheetId), payload.record);
    } finally {
      lock.releaseLock();
    }
  } catch (_) {
    return reply_(false, 'unavailable');
  }
}

function valid_(record) {
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const isId = (value) => typeof value === 'string' && uuid.test(value);
  if (!record || !isId(record.id) || !isId(record.visitorId)) return false;
  if (record.event === 'visit') return record.fromShare === null || isId(record.fromShare);
  if (record.event === 'round') {
    return isId(record.visitId) && ['dress', 'knit', 'jeans'].includes(record.outfit) &&
      Number.isInteger(record.score) && record.score >= 0 && record.score <= 500;
  }
  if (['share', 'store_click'].includes(record.event)) return isId(record.roundId);
  if (!isId(record.visitId)) return false;
  if (['game_start', 'style_select'].includes(record.event)) return ['dress', 'knit', 'jeans'].includes(record.outfit);
  if (record.event === 'map_click') return true;
  return record.event === 'product_detail_click' && typeof record.productId === 'string' &&
    /^IZI-W0[1-8]$/.test(record.productId) && (record.roundId === undefined || isId(record.roundId));
}

function save_(spreadsheet, record) {
  const sheet = spreadsheet.getSheetByName(TAB_NAME) || spreadsheet.insertSheet(TAB_NAME);
  if (!sheet.getLastRow()) {
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
  } else if (!sheet.getRange(1, COLUMNS.length).getValue()) {
    sheet.getRange(1, 10, 1, COLUMNS.length - 9).setValues([COLUMNS.slice(9)]);
  }
  const existing = find_(sheet, record.id);
  if (existing) return reply_(existing[1] === record.event && existing[3] === record.visitorId, 'invalid');

  let visitId = '';
  let roundId = '';
  let shareId = '';
  const label = (value) => typeof value === 'string' && /^[a-z0-9][a-z0-9_-]{0,49}$/i.test(value) ? value : '';
  let channel = '';
  let campaign = '';
  if (record.event === 'visit') {
    const source = record.fromShare && find_(sheet, record.fromShare);
    if (source && source[1] === 'share' && source[3] !== record.visitorId) shareId = record.fromShare;
    visitId = record.id;
    channel = label(record.channel);
    campaign = label(record.campaign);
  } else {
    const parentType = record.roundId ? 'round' : 'visit';
    const parent = find_(sheet, record.roundId || record.visitId);
    if (!parent || parent[1] !== parentType || parent[3] !== record.visitorId ||
        (record.visitId && record.visitId !== parent[4])) {
      return reply_(false, 'unlinked');
    }
    visitId = parent[4];
    roundId = record.event === 'round' ? record.id : record.roundId || '';
    channel = parent[9];
    campaign = parent[10];
  }
  sheet.appendRow([
    new Date(), record.event, record.id, record.visitorId, visitId,
    roundId, record.outfit || '', record.event === 'round' ? record.score : '', shareId,
    channel, campaign, record.productId || '',
  ]);
  SpreadsheetApp.flush();
  return reply_(true);
}

function find_(sheet, id) {
  const last = sheet.getLastRow();
  if (last < 2 || !id) return null;
  const cell = sheet.getRange(2, 3, last - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
  return cell ? sheet.getRange(cell.getRow(), 1, 1, COLUMNS.length).getValues()[0] : null;
}

function reply_(ok, code) {
  return ContentService.createTextOutput(JSON.stringify(ok ? { ok } : { ok, code }))
    .setMimeType(ContentService.MimeType.JSON);
}
