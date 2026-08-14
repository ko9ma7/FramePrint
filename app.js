const PAPER = {
  A4: { label: 'A4', w: 210, h: 297 },
  A5: { label: 'A5', w: 148, h: 210 },
  A3: { label: 'A3', w: 297, h: 420 },
  LETTER: { label: 'Letter', w: 216, h: 279 },
  '4X6': { label: '4×6', w: 102, h: 152 },
};

const GRID = {
  1: [1, 1], 2: [1, 2], 4: [2, 2], 6: [2, 3], 8: [2, 4],
  9: [3, 3], 12: [3, 4], 16: [4, 4],
};

const state = {
  images: [], paper: 'A4', orientation: 'portrait', count: 4, theme: 'clean',
  frameSize: 9, fit: 'cover', gap: true, pagePadding: true, customFrame: null,
};

const el = (id) => document.getElementById(id);
const imageInput = el('imageInput');
const dropZone = el('dropZone');
const thumbList = el('thumbList');
const paperSelect = el('paperSelect');
const orientationSelect = el('orientationSelect');
const fitSelect = el('fitSelect');
const frameSize = el('frameSize');
const gapToggle = el('gapToggle');
const pagePaddingToggle = el('pagePaddingToggle');
const previewStage = el('previewStage');
const previewTitle = el('previewTitle');
const pageSummary = el('pageSummary');
const printRoot = el('printRoot');
const frameInput = el('frameInput');
const frameFileName = el('frameFileName');

function addFiles(fileList) {
  const files = [...fileList].filter(f => /^image\/(jpeg|png|webp)$/.test(f.type));
  for (const file of files) {
    const url = URL.createObjectURL(file);
    state.images.push({ id: crypto.randomUUID(), file, url, name: file.name });
  }
  renderAll();
}

function removeImage(id) {
  const found = state.images.find(x => x.id === id);
  if (found) URL.revokeObjectURL(found.url);
  state.images = state.images.filter(x => x.id !== id);
  renderAll();
}

function resetAll() {
  state.images.forEach(x => URL.revokeObjectURL(x.url));
  if (state.customFrame) URL.revokeObjectURL(state.customFrame.url);
  Object.assign(state, { images: [], paper: 'A4', orientation: 'portrait', count: 4, theme: 'clean', frameSize: 9, fit: 'cover', gap: true, pagePadding: true, customFrame: null });
  paperSelect.value = 'A4'; orientationSelect.value = 'portrait'; fitSelect.value = 'cover'; frameSize.value = '9'; gapToggle.checked = true; pagePaddingToggle.checked = true;
  document.querySelectorAll('#countButtons button').forEach(b => b.classList.toggle('active', b.dataset.count === '4'));
  document.querySelectorAll('#themeGrid button').forEach(b => b.classList.toggle('active', b.dataset.theme === 'clean'));
  frameFileName.textContent = '선택된 사용자 프레임 없음';
  renderAll();
}

function paperDims() {
  const p = PAPER[state.paper];
  return state.orientation === 'portrait' ? { w: p.w, h: p.h } : { w: p.h, h: p.w };
}

function pageGroups() {
  const groups = [];
  for (let i = 0; i < state.images.length; i += state.count) groups.push(state.images.slice(i, i + state.count));
  return groups;
}

function renderThumbs() {
  thumbList.innerHTML = '';
  state.images.forEach(img => {
    const item = document.createElement('div');
    item.className = 'thumb';
    item.innerHTML = `<img src="${img.url}" alt="${escapeHtml(img.name)}"><button type="button" aria-label="${escapeHtml(img.name)} 제거">×</button>`;
    item.querySelector('button').addEventListener('click', () => removeImage(img.id));
    thumbList.appendChild(item);
  });
}

function getLayoutStyle() {
  let [cols, rows] = GRID[state.count];
  if (state.orientation === 'landscape' && rows > cols) [cols, rows] = [rows, cols];
  return { cols, rows };
}

function makeCell(img, forPrint = false) {
  const cell = document.createElement('div');
  cell.className = 'print-cell';
  const frame = document.createElement('div');
  frame.className = `frame-box theme-${state.theme}`;
  frame.style.setProperty('--framePad', `${state.frameSize}${forPrint ? 'mm' : 'px'}`);
  if (forPrint) frame.style.setProperty('--framePad', `${Math.max(0, state.frameSize * 0.45)}mm`);
  frame.style.setProperty('--fit', state.fit);
  const wrap = document.createElement('div');
  wrap.className = 'photo-wrap';
  const photo = document.createElement('img');
  photo.className = 'photo';
  photo.src = img.url;
  photo.alt = img.name;
  wrap.appendChild(photo);
  frame.appendChild(wrap);
  if (state.theme !== 'clean') {
    const preset = document.createElement('img');
    preset.className = 'preset-frame-overlay';
    preset.src = `./assets/frames/${state.theme}.svg`;
    preset.alt = '';
    frame.appendChild(preset);
  }
  if (state.customFrame) {
    const overlay = document.createElement('img');
    overlay.className = 'custom-frame-overlay';
    overlay.src = state.customFrame.url;
    overlay.alt = '';
    frame.appendChild(overlay);
  }
  cell.appendChild(frame);
  return cell;
}

function renderPreview() {
  const dims = paperDims();
  const groups = pageGroups();
  previewTitle.textContent = `${PAPER[state.paper].label} · ${state.count}장 배치 · ${state.orientation === 'portrait' ? '세로' : '가로'}`;
  pageSummary.textContent = state.images.length ? `총 ${state.images.length}개 이미지 · ${groups.length}페이지` : '이미지를 추가하면 미리보기가 생성됩니다.';
  previewStage.innerHTML = '';

  if (!state.images.length) {
    previewStage.innerHTML = `<div class="empty-state"><img src="./assets/logo.svg" alt=""><h3>이미지를 추가해 주세요</h3><p>선택한 사진이 용지 비율에 맞춰 자동으로 정렬됩니다.</p></div>`;
    return;
  }

  const maxW = Math.min(760, previewStage.clientWidth - 28);
  const previewW = Math.max(240, maxW);
  const previewH = previewW * (dims.h / dims.w);
  const { cols, rows } = getLayoutStyle();

  groups.forEach((group, idx) => {
    const page = document.createElement('div');
    page.className = 'preview-page';
    page.style.width = `${previewW}px`;
    page.style.height = `${previewH}px`;
    page.title = `${idx + 1}페이지`;
    const grid = document.createElement('div');
    grid.className = 'sheet-grid';
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    grid.style.gap = state.gap ? '10px' : '0';
    grid.style.padding = state.pagePadding ? '18px' : '0';
    group.forEach(img => grid.appendChild(makeCell(img, false)));
    page.appendChild(grid);
    previewStage.appendChild(page);
  });
}

function renderPrint() {
  const dims = paperDims();
  const groups = pageGroups();
  const { cols, rows } = getLayoutStyle();
  printRoot.innerHTML = '';
  groups.forEach(group => {
    const page = document.createElement('section');
    page.className = 'print-page';
    page.style.width = `${dims.w}mm`;
    page.style.height = `${dims.h}mm`;
    const grid = document.createElement('div');
    grid.className = 'sheet-grid';
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    grid.style.gap = state.gap ? '2.5mm' : '0';
    grid.style.padding = state.pagePadding ? '5mm' : '0';
    group.forEach(img => grid.appendChild(makeCell(img, true)));
    page.appendChild(grid);
    printRoot.appendChild(page);
  });
  updatePrintPageStyle(dims);
}

function updatePrintPageStyle(dims) {
  let style = document.getElementById('dynamicPrintStyle');
  if (!style) { style = document.createElement('style'); style.id = 'dynamicPrintStyle'; document.head.appendChild(style); }
  style.textContent = `@media print { @page { size: ${dims.w}mm ${dims.h}mm; margin: 0; } }`;
}

function renderAll() {
  renderThumbs(); renderPreview(); renderPrint();
}

function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));
}

imageInput.addEventListener('change', e => { addFiles(e.target.files); imageInput.value = ''; });
['dragenter','dragover'].forEach(type => dropZone.addEventListener(type, e => { e.preventDefault(); dropZone.classList.add('dragover'); }));
['dragleave','drop'].forEach(type => dropZone.addEventListener(type, e => { e.preventDefault(); dropZone.classList.remove('dragover'); }));
dropZone.addEventListener('drop', e => addFiles(e.dataTransfer.files));

paperSelect.addEventListener('change', e => { state.paper = e.target.value; renderAll(); });
orientationSelect.addEventListener('change', e => { state.orientation = e.target.value; renderAll(); });
fitSelect.addEventListener('change', e => { state.fit = e.target.value; renderAll(); });
frameSize.addEventListener('input', e => { state.frameSize = Number(e.target.value); renderAll(); });
gapToggle.addEventListener('change', e => { state.gap = e.target.checked; renderAll(); });
pagePaddingToggle.addEventListener('change', e => { state.pagePadding = e.target.checked; renderAll(); });

document.querySelectorAll('#countButtons button').forEach(btn => btn.addEventListener('click', () => {
  state.count = Number(btn.dataset.count);
  document.querySelectorAll('#countButtons button').forEach(b => b.classList.toggle('active', b === btn));
  renderAll();
}));

document.querySelectorAll('#themeGrid button').forEach(btn => btn.addEventListener('click', () => {
  state.theme = btn.dataset.theme;
  document.querySelectorAll('#themeGrid button').forEach(b => b.classList.toggle('active', b === btn));
  renderAll();
}));

frameInput.addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (state.customFrame) URL.revokeObjectURL(state.customFrame.url);
  state.customFrame = { file, url: URL.createObjectURL(file) };
  frameFileName.textContent = file.name;
  frameInput.value = '';
  renderAll();
});

el('removeFrameBtn').addEventListener('click', () => {
  if (state.customFrame) URL.revokeObjectURL(state.customFrame.url);
  state.customFrame = null;
  frameFileName.textContent = '선택된 사용자 프레임 없음';
  renderAll();
});

el('resetBtn').addEventListener('click', resetAll);
el('printBtn').addEventListener('click', () => {
  if (!state.images.length) { alert('먼저 인쇄할 이미지를 추가해 주세요.'); return; }
  renderPrint();
  window.print();
});

window.addEventListener('resize', () => { if (state.images.length) renderPreview(); });
renderAll();
