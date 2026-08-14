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

const THEMES = [
  { id: 'clean', name: '미니멀', base: '#ffffff', asset: null },
  { id: 'pink', name: '핑크 체크', base: '#fff5fa' },
  { id: 'blue', name: '블루 리본', base: '#f5fbff' },
  { id: 'floral', name: '봄꽃 가든', base: '#fff8e8' },
  { id: 'woodland', name: '포레스트', base: '#f5f1dc' },
  { id: 'galaxy', name: '갤럭시', base: '#0e133e' },
  { id: 'botanical', name: '보태니컬', base: '#f3fbf4' },
  { id: 'cherry', name: '체리 블라썸', base: '#fff6f8' },
  { id: 'daisy', name: '데이지', base: '#fbfff3' },
  { id: 'tulip', name: '튤립', base: '#fff8f7' },
  { id: 'lemon', name: '레몬', base: '#fffdf0' },
  { id: 'ocean', name: '오션', base: '#f1fcff' },
  { id: 'rainbow', name: '레인보우', base: '#fff9fb' },
  { id: 'cloud', name: '구름', base: '#f9fdff' },
  { id: 'heart', name: '하트', base: '#fff5f8' },
  { id: 'birthday', name: '생일', base: '#fff8f0' },
  { id: 'confetti', name: '컨페티', base: '#fffaf0' },
  { id: 'school', name: '스쿨', base: '#fffdf5' },
  { id: 'travel', name: '트래블', base: '#fff9f1' },
  { id: 'vintage', name: '빈티지', base: '#f8f0e2' },
  { id: 'film', name: '필름', base: '#f7f7f7' },
  { id: 'candy', name: '캔디', base: '#fff5fb' },
  { id: 'snow', name: '스노우', base: '#f9fdff' },
  { id: 'halloween', name: '할로윈', base: '#211c30' },
  { id: 'starry', name: '스타리 나이트', base: '#151b46' },
].map(theme => ({ ...theme, asset: theme.id === 'clean' ? null : `./assets/frames/${theme.id}.svg` }));

const state = {
  images: [], paper: 'A4', orientation: 'portrait', count: 4, theme: 'clean',
  frameSize: 9, fit: 'cover', gap: true, pagePadding: true, customFrame: null,
  selectedImageId: null,
};

const el = id => document.getElementById(id);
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
const themeGrid = el('themeGrid');
const imageEditorModal = el('imageEditorModal');
const editorPhoto = el('editorPhoto');
const editorCanvas = el('editorCanvas');
const imageEditorName = el('imageEditorName');
const zoomRange = el('zoomRange');
const positionXRange = el('positionXRange');
const positionYRange = el('positionYRange');

function uid() {
  return globalThis.crypto?.randomUUID?.() || `img-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function defaultImageState(file, url) {
  return {
    id: uid(), file, url, name: file.name, naturalW: 0, naturalH: 0,
    photoOrientation: 'auto', rotation: 0, flipX: false, flipY: false,
    zoom: 1, x: 0, y: 0, fit: null,
  };
}

function addFiles(fileList) {
  const files = [...fileList].filter(file => /^image\/(jpeg|png|webp)$/.test(file.type));
  for (const file of files) {
    const url = URL.createObjectURL(file);
    const imageState = defaultImageState(file, url);
    state.images.push(imageState);
    const probe = new Image();
    probe.onload = () => {
      imageState.naturalW = probe.naturalWidth;
      imageState.naturalH = probe.naturalHeight;
      renderThumbs();
      renderPreview();
      if (state.selectedImageId === imageState.id) syncEditor();
    };
    probe.src = url;
  }
  renderAll();
}

function removeImage(id) {
  const found = state.images.find(image => image.id === id);
  if (found) URL.revokeObjectURL(found.url);
  state.images = state.images.filter(image => image.id !== id);
  if (state.selectedImageId === id) closeImageEditor();
  renderAll();
}

function resetImageState(image) {
  Object.assign(image, {
    photoOrientation: 'auto', rotation: 0, flipX: false, flipY: false,
    zoom: 1, x: 0, y: 0, fit: null,
  });
}

function resetAll() {
  state.images.forEach(image => URL.revokeObjectURL(image.url));
  if (state.customFrame) URL.revokeObjectURL(state.customFrame.url);
  Object.assign(state, {
    images: [], paper: 'A4', orientation: 'portrait', count: 4, theme: 'clean',
    frameSize: 9, fit: 'cover', gap: true, pagePadding: true, customFrame: null,
    selectedImageId: null,
  });
  paperSelect.value = 'A4';
  orientationSelect.value = 'portrait';
  fitSelect.value = 'cover';
  frameSize.value = '9';
  gapToggle.checked = true;
  pagePaddingToggle.checked = true;
  document.querySelectorAll('#countButtons button').forEach(button => button.classList.toggle('active', button.dataset.count === '4'));
  renderThemeOptions();
  frameFileName.textContent = '선택된 사용자 프레임 없음';
  closeImageEditor();
  renderAll();
}

function paperDims() {
  const paper = PAPER[state.paper];
  return state.orientation === 'portrait' ? { w: paper.w, h: paper.h } : { w: paper.h, h: paper.w };
}

function pageGroups() {
  const groups = [];
  for (let index = 0; index < state.images.length; index += state.count) {
    groups.push(state.images.slice(index, index + state.count));
  }
  return groups;
}

function getLayoutStyle() {
  let [cols, rows] = GRID[state.count];
  if (state.orientation === 'landscape' && rows > cols) [cols, rows] = [rows, cols];
  return { cols, rows };
}

function orientationRotation(image) {
  if (image.photoOrientation === 'auto' || !image.naturalW || !image.naturalH) return 0;
  const isPortrait = image.naturalH >= image.naturalW;
  if (image.photoOrientation === 'portrait' && !isPortrait) return 90;
  if (image.photoOrientation === 'landscape' && isPortrait) return 90;
  return 0;
}

function totalRotation(image) {
  return ((orientationRotation(image) + image.rotation) % 360 + 360) % 360;
}

function photoTransform(image) {
  const sx = image.zoom * (image.flipX ? -1 : 1);
  const sy = image.zoom * (image.flipY ? -1 : 1);
  return `translate3d(${image.x}%, ${image.y}%, 0) rotate(${totalRotation(image)}deg) scale(${sx}, ${sy})`;
}

function imageFit(image) {
  return image.fit || state.fit;
}

function selectedImage() {
  return state.images.find(image => image.id === state.selectedImageId) || null;
}

function renderThemeOptions() {
  el('themeCount').textContent = `${THEMES.length}개`;
  themeGrid.innerHTML = '';
  THEMES.forEach(theme => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.theme = theme.id;
    button.className = `theme-option${state.theme === theme.id ? ' active' : ''}`;
    button.setAttribute('aria-pressed', String(state.theme === theme.id));
    const swatch = document.createElement('span');
    swatch.className = 'theme-swatch';
    swatch.style.backgroundColor = theme.base;
    if (theme.asset) {
      swatch.style.backgroundImage = `url("${theme.asset}")`;
      swatch.style.backgroundSize = '100% 100%';
      swatch.style.backgroundRepeat = 'no-repeat';
    }
    const label = document.createElement('b');
    label.textContent = theme.name;
    button.append(swatch, label);
    button.addEventListener('click', () => {
      state.theme = theme.id;
      renderThemeOptions();
      renderPreview();
      renderPrint();
    });
    themeGrid.appendChild(button);
  });
}

function orientationLabel(image) {
  if (image.photoOrientation === 'portrait') return '세로';
  if (image.photoOrientation === 'landscape') return '가로';
  return '자동';
}

function renderThumbs() {
  thumbList.innerHTML = '';
  state.images.forEach((image, index) => {
    const item = document.createElement('div');
    item.className = 'thumb';
    item.innerHTML = `
      <img src="${image.url}" alt="${escapeHtml(image.name)}">
      <span class="thumb-number">${index + 1}</span>
      <span class="thumb-orientation">${orientationLabel(image)}</span>
      <button class="thumb-edit" type="button" aria-label="${escapeHtml(image.name)} 편집">편집</button>
      <button class="thumb-remove" type="button" aria-label="${escapeHtml(image.name)} 제거">×</button>`;
    item.querySelector('.thumb-edit').addEventListener('click', () => openImageEditor(image.id));
    item.querySelector('.thumb-remove').addEventListener('click', () => removeImage(image.id));
    item.querySelector('img').addEventListener('click', () => openImageEditor(image.id));
    thumbList.appendChild(item);
  });
}

function makeCell(image, forPrint = false) {
  const cell = document.createElement('div');
  cell.className = `print-cell${forPrint ? '' : ' editable-cell'}`;

  const frame = document.createElement('div');
  frame.className = `frame-box theme-${state.theme}`;
  const theme = THEMES.find(item => item.id === state.theme) || THEMES[0];
  frame.style.backgroundColor = theme.base;
  frame.style.setProperty('--framePad', `${forPrint ? Math.max(0, state.frameSize * 0.45) : state.frameSize}${forPrint ? 'mm' : 'px'}`);

  const wrap = document.createElement('div');
  wrap.className = 'photo-wrap';
  const photo = document.createElement('img');
  photo.className = 'photo';
  photo.src = image.url;
  photo.alt = image.name;
  photo.style.objectFit = imageFit(image);
  photo.style.transform = photoTransform(image);
  wrap.appendChild(photo);
  frame.appendChild(wrap);

  if (theme.asset) {
    const preset = document.createElement('img');
    preset.className = 'preset-frame-overlay';
    preset.src = theme.asset;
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

  if (!forPrint) {
    const editChip = document.createElement('button');
    editChip.className = 'cell-edit-chip';
    editChip.type = 'button';
    editChip.textContent = '편집';
    editChip.setAttribute('aria-label', `${image.name} 개별 편집`);
    editChip.addEventListener('click', event => {
      event.stopPropagation();
      openImageEditor(image.id);
    });
    cell.appendChild(editChip);
    cell.tabIndex = 0;
    cell.setAttribute('role', 'button');
    cell.setAttribute('aria-label', `${image.name} 선택하여 편집`);
    cell.addEventListener('click', () => openImageEditor(image.id));
    cell.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openImageEditor(image.id);
      }
    });
  }

  return cell;
}

function renderPreview() {
  const dims = paperDims();
  const groups = pageGroups();
  previewTitle.textContent = `${PAPER[state.paper].label} · ${state.count}장 배치 · ${state.orientation === 'portrait' ? '세로' : '가로'}`;
  pageSummary.textContent = state.images.length
    ? `총 ${state.images.length}개 이미지 · ${groups.length}페이지 · 사진을 클릭하면 개별 편집`
    : '이미지를 추가하면 미리보기가 생성됩니다.';
  previewStage.innerHTML = '';

  if (!state.images.length) {
    previewStage.innerHTML = '<div class="empty-state"><img src="./assets/logo.svg" alt=""><h3>이미지를 추가해 주세요</h3><p>선택한 사진이 용지 비율에 맞춰 자동으로 정렬됩니다.</p></div>';
    return;
  }

  const maxW = Math.min(760, previewStage.clientWidth - 28);
  const previewW = Math.max(240, maxW);
  const previewH = previewW * (dims.h / dims.w);
  const { cols, rows } = getLayoutStyle();

  groups.forEach((group, index) => {
    const page = document.createElement('div');
    page.className = 'preview-page';
    page.style.width = `${previewW}px`;
    page.style.height = `${previewH}px`;
    page.title = `${index + 1}페이지`;
    const grid = document.createElement('div');
    grid.className = 'sheet-grid';
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    grid.style.gap = state.gap ? '10px' : '0';
    grid.style.padding = state.pagePadding ? '18px' : '0';
    group.forEach(image => grid.appendChild(makeCell(image, false)));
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
    group.forEach(image => grid.appendChild(makeCell(image, true)));
    page.appendChild(grid);
    printRoot.appendChild(page);
  });
  updatePrintPageStyle(dims);
}

function updatePrintPageStyle(dims) {
  let style = document.getElementById('dynamicPrintStyle');
  if (!style) {
    style = document.createElement('style');
    style.id = 'dynamicPrintStyle';
    document.head.appendChild(style);
  }
  style.textContent = `@media print { @page { size: ${dims.w}mm ${dims.h}mm; margin: 0; } }`;
}

function renderAll() {
  renderThumbs();
  renderPreview();
  renderPrint();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function openImageEditor(id) {
  state.selectedImageId = id;
  imageEditorModal.hidden = false;
  document.body.classList.add('modal-open');
  syncEditor();
  requestAnimationFrame(() => el('editorCloseBtn').focus());
}

function closeImageEditor() {
  if (!imageEditorModal) return;
  imageEditorModal.hidden = true;
  document.body.classList.remove('modal-open');
  state.selectedImageId = null;
  renderPrint();
}

function syncEditor() {
  const image = selectedImage();
  if (!image) return;
  imageEditorName.textContent = image.name;
  editorPhoto.src = image.url;
  editorPhoto.style.objectFit = imageFit(image);
  editorPhoto.style.transform = photoTransform(image);

  zoomRange.value = String(Math.round(image.zoom * 100));
  positionXRange.value = String(Math.round(image.x));
  positionYRange.value = String(Math.round(image.y));
  el('zoomValue').textContent = `${Math.round(image.zoom * 100)}%`;
  el('positionXValue').textContent = String(Math.round(image.x));
  el('positionYValue').textContent = String(Math.round(image.y));

  document.querySelectorAll('[data-photo-orientation]').forEach(button => {
    const active = button.dataset.photoOrientation === image.photoOrientation;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('[data-photo-fit]').forEach(button => {
    const active = button.dataset.photoFit === imageFit(image);
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  el('flipXBtn').classList.toggle('active', image.flipX);
  el('flipYBtn').classList.toggle('active', image.flipY);
}

function editSelected(mutator, { fullRender = true } = {}) {
  const image = selectedImage();
  if (!image) return;
  mutator(image);
  syncEditor();
  if (fullRender) {
    renderThumbs();
    renderPreview();
  }
}

imageInput.addEventListener('change', event => {
  addFiles(event.target.files);
  imageInput.value = '';
});

['dragenter', 'dragover'].forEach(type => dropZone.addEventListener(type, event => {
  event.preventDefault();
  dropZone.classList.add('dragover');
}));
['dragleave', 'drop'].forEach(type => dropZone.addEventListener(type, event => {
  event.preventDefault();
  dropZone.classList.remove('dragover');
}));
dropZone.addEventListener('drop', event => addFiles(event.dataTransfer.files));

paperSelect.addEventListener('change', event => { state.paper = event.target.value; renderAll(); });
orientationSelect.addEventListener('change', event => { state.orientation = event.target.value; renderAll(); });
fitSelect.addEventListener('change', event => { state.fit = event.target.value; renderAll(); syncEditor(); });
frameSize.addEventListener('input', event => { state.frameSize = Number(event.target.value); renderAll(); });
gapToggle.addEventListener('change', event => { state.gap = event.target.checked; renderAll(); });
pagePaddingToggle.addEventListener('change', event => { state.pagePadding = event.target.checked; renderAll(); });

document.querySelectorAll('#countButtons button').forEach(button => button.addEventListener('click', () => {
  state.count = Number(button.dataset.count);
  document.querySelectorAll('#countButtons button').forEach(item => item.classList.toggle('active', item === button));
  renderAll();
}));

frameInput.addEventListener('change', event => {
  const file = event.target.files?.[0];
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
  if (!state.images.length) {
    alert('먼저 인쇄할 이미지를 추가해 주세요.');
    return;
  }
  renderPrint();
  window.print();
});

// 개별 이미지 편집 도구
el('editorCloseBtn').addEventListener('click', closeImageEditor);
el('applyImageEditBtn').addEventListener('click', closeImageEditor);
document.querySelectorAll('[data-editor-close]').forEach(node => node.addEventListener('click', closeImageEditor));

document.querySelectorAll('[data-photo-orientation]').forEach(button => button.addEventListener('click', () => {
  editSelected(image => { image.photoOrientation = button.dataset.photoOrientation; });
}));

document.querySelectorAll('[data-photo-fit]').forEach(button => button.addEventListener('click', () => {
  editSelected(image => { image.fit = button.dataset.photoFit; });
}));

el('rotateLeftBtn').addEventListener('click', () => editSelected(image => { image.rotation -= 90; }));
el('rotateRightBtn').addEventListener('click', () => editSelected(image => { image.rotation += 90; }));
el('flipXBtn').addEventListener('click', () => editSelected(image => { image.flipX = !image.flipX; }));
el('flipYBtn').addEventListener('click', () => editSelected(image => { image.flipY = !image.flipY; }));
el('resetImageEditBtn').addEventListener('click', () => editSelected(resetImageState));

zoomRange.addEventListener('input', event => editSelected(image => { image.zoom = Number(event.target.value) / 100; }));
positionXRange.addEventListener('input', event => editSelected(image => { image.x = Number(event.target.value); }));
positionYRange.addEventListener('input', event => editSelected(image => { image.y = Number(event.target.value); }));

let dragState = null;
editorCanvas.addEventListener('pointerdown', event => {
  const image = selectedImage();
  if (!image) return;
  dragState = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, imageX: image.x, imageY: image.y };
  editorCanvas.setPointerCapture?.(event.pointerId);
  editorCanvas.classList.add('dragging');
});
editorCanvas.addEventListener('pointermove', event => {
  if (!dragState || dragState.pointerId !== event.pointerId) return;
  const rect = editorCanvas.getBoundingClientRect();
  const dx = (event.clientX - dragState.startX) / Math.max(rect.width, 1) * 100;
  const dy = (event.clientY - dragState.startY) / Math.max(rect.height, 1) * 100;
  editSelected(image => {
    image.x = Math.max(-100, Math.min(100, dragState.imageX + dx));
    image.y = Math.max(-100, Math.min(100, dragState.imageY + dy));
  }, { fullRender: false });
});
function finishDrag(event) {
  if (!dragState || (event.pointerId != null && dragState.pointerId !== event.pointerId)) return;
  dragState = null;
  editorCanvas.classList.remove('dragging');
  renderThumbs();
  renderPreview();
}
editorCanvas.addEventListener('pointerup', finishDrag);
editorCanvas.addEventListener('pointercancel', finishDrag);

window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !imageEditorModal.hidden) closeImageEditor();
});
window.addEventListener('resize', () => { if (state.images.length) renderPreview(); });

renderThemeOptions();
renderAll();
