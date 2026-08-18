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
  { id: 'lace', name: '레이스 아이보리', base: '#fffdf8' },
  { id: 'scrapbook', name: '스크랩북', base: '#fff9e8' },
  { id: 'polaroid', name: '폴라로이드', base: '#ffffff' },
  { id: 'watercolor', name: '수채화 번짐', base: '#fffefe' },
  { id: 'gold', name: '골드 라인', base: '#fffef8' },
  { id: 'lavender', name: '라벤더 체크', base: '#fbf8ff' },
  { id: 'retro-pop', name: '레트로 팝', base: '#fff8e9' },
  { id: 'doodle', name: '낙서 노트', base: '#ffffff' },
  { id: 'citrus', name: '시트러스', base: '#fffdf2' },
  { id: 'ocean-wave', name: '오션 웨이브', base: '#f4fdff' },
  { id: 'picnic', name: '피크닉 체크', base: '#fffdf8' },
  { id: 'newspaper', name: '뉴스페이퍼', base: '#fbfbf8' },
  { id: 'neon', name: '네온 나이트', base: '#111733' },
  { id: 'ribbon-party', name: '리본 파티', base: '#fff7fb' },
  { id: 'garden-vine', name: '가든 바인', base: '#f7fff6' },
].map(theme => ({ ...theme, asset: theme.id === 'clean' ? null : `./assets/frames/${theme.id}.svg` }));

function svgDataUrl(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.replace(/\n+/g, ' ').trim())}`;
}

function stickerSvg(inner, background = 'none') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="${background}" fill-opacity="0"/>${inner}</svg>`;
}

const STICKERS = [
  ['heart', '하트', stickerSvg('<path d="M50 82 C18 62 12 38 27 26 C38 17 48 23 50 33 C53 22 64 17 75 26 C91 39 82 63 50 82Z" fill="#ff8eb6" stroke="#9d476b" stroke-width="5" stroke-linejoin="round"/>')],
  ['bow', '리본', stickerSvg('<path d="M49 48 C35 24 16 23 17 40 C18 54 35 56 49 48Z M51 48 C66 24 85 23 84 40 C83 54 66 56 51 48Z" fill="#ff9cbc" stroke="#9e5270" stroke-width="5"/><circle cx="50" cy="49" r="9" fill="#ffd2df" stroke="#9e5270" stroke-width="5"/><path d="M44 56 L34 84 L51 71 L67 84 L57 56" fill="#ff9cbc" stroke="#9e5270" stroke-width="5" stroke-linejoin="round"/>')],
  ['sparkle', '반짝이', stickerSvg('<path d="M50 12 L58 39 L85 48 L58 57 L50 86 L42 57 L15 48 L42 39Z" fill="#ffd75b" stroke="#b77724" stroke-width="5"/><path d="M79 12 L82 24 L94 28 L82 32 L79 44 L76 32 L64 28 L76 24Z" fill="#9b84ff" stroke="#5e4fb8" stroke-width="4"/>')],
  ['flower', '꽃', stickerSvg('<g fill="#ff9db9" stroke="#a94f72" stroke-width="4"><circle cx="50" cy="22" r="16"/><circle cx="77" cy="42" r="16"/><circle cx="67" cy="73" r="16"/><circle cx="33" cy="73" r="16"/><circle cx="23" cy="42" r="16"/></g><circle cx="50" cy="50" r="15" fill="#ffd65e" stroke="#aa7b27" stroke-width="4"/>')],
  ['cloud', '구름', stickerSvg('<path d="M24 71 C12 70 10 52 23 47 C24 29 46 24 55 38 C68 26 86 36 83 52 C96 58 90 73 77 73 H28Z" fill="#f8fbff" stroke="#6685bb" stroke-width="5" stroke-linejoin="round"/>')],
  ['smile', '스마일', stickerSvg('<circle cx="50" cy="50" r="36" fill="#ffd85f" stroke="#aa7a22" stroke-width="5"/><circle cx="37" cy="44" r="4" fill="#55462d"/><circle cx="63" cy="44" r="4" fill="#55462d"/><path d="M33 58 Q50 73 68 57" fill="none" stroke="#55462d" stroke-width="5" stroke-linecap="round"/>')],
  ['star', '별', stickerSvg('<path d="M50 12 L61 38 L89 40 L68 58 L75 86 L50 70 L25 86 L32 58 L11 40 L39 38Z" fill="#ffe36d" stroke="#b58a29" stroke-width="5" stroke-linejoin="round"/>')],
  ['ribbon', '리본 끈', stickerSvg('<path d="M19 23 C34 14 49 22 51 38 C53 53 72 56 83 44 C80 65 68 75 50 68 C32 61 28 47 19 23Z" fill="#ff7ca7" stroke="#a34a69" stroke-width="5"/><path d="M20 78 C37 68 55 71 82 86" fill="none" stroke="#a34a69" stroke-width="7" stroke-linecap="round"/>')],
  ['tape', '마스킹테이프', stickerSvg('<path d="M15 30 L84 22 L88 70 L20 79Z" fill="#f6cfd7" stroke="#b4707e" stroke-width="4"/><path d="M24 34 L76 28 M27 46 L79 40 M29 58 L81 52 M31 70 L82 64" stroke="#fff" stroke-width="4" opacity=".8"/>')],
  ['bubble', '말풍선', stickerSvg('<path d="M16 18 H84 Q92 18 92 27 V63 Q92 72 83 72 H52 L33 88 L36 72 H16 Q8 72 8 63 V27 Q8 18 16 18Z" fill="#fff" stroke="#59627a" stroke-width="5" stroke-linejoin="round"/>')],
  ['bunny', '토끼', stickerSvg('<path d="M34 34 C24 21 24 7 34 9 C43 10 44 25 44 35 M66 34 C76 21 76 7 66 9 C57 10 56 25 56 35" fill="#fff5f7" stroke="#9c6773" stroke-width="5"/><circle cx="50" cy="56" r="30" fill="#fff5f7" stroke="#9c6773" stroke-width="5"/><circle cx="40" cy="53" r="3"/><circle cx="60" cy="53" r="3"/><path d="M46 63 Q50 68 54 63" fill="none" stroke="#9c6773" stroke-width="4" stroke-linecap="round"/>')],
  ['bear', '곰', stickerSvg('<circle cx="28" cy="31" r="13" fill="#d7a977" stroke="#7d5736" stroke-width="5"/><circle cx="72" cy="31" r="13" fill="#d7a977" stroke="#7d5736" stroke-width="5"/><circle cx="50" cy="55" r="34" fill="#d7a977" stroke="#7d5736" stroke-width="5"/><circle cx="40" cy="51" r="3"/><circle cx="60" cy="51" r="3"/><ellipse cx="50" cy="64" rx="9" ry="7" fill="#f7dbc1"/><circle cx="50" cy="62" r="3"/>')],
  ['airplane', '비행기', stickerSvg('<path d="M11 55 L42 47 L70 15 L80 20 L62 48 L88 54 L92 63 L59 62 L49 83 L40 80 L44 61 L15 65Z" fill="#8dc8ff" stroke="#426c9d" stroke-width="5" stroke-linejoin="round"/>')],
  ['paw', '발바닥', stickerSvg('<ellipse cx="50" cy="62" rx="24" ry="20" fill="#d9b4ff" stroke="#75559b" stroke-width="5"/><circle cx="24" cy="42" r="10" fill="#d9b4ff" stroke="#75559b" stroke-width="5"/><circle cx="43" cy="29" r="10" fill="#d9b4ff" stroke="#75559b" stroke-width="5"/><circle cx="64" cy="31" r="10" fill="#d9b4ff" stroke="#75559b" stroke-width="5"/><circle cx="80" cy="46" r="10" fill="#d9b4ff" stroke="#75559b" stroke-width="5"/>')],
  ['music', '음표', stickerSvg('<path d="M42 24 V69 C42 79 30 84 22 78 C14 72 19 61 29 59 C34 58 38 59 42 61 V31 L77 23 V62 C77 72 65 77 57 71 C49 65 54 54 64 52 C69 51 73 52 77 54 V15Z" fill="#6da7ff" stroke="#3d5f9f" stroke-width="5" stroke-linejoin="round"/>')],
  ['camera', '카메라', stickerSvg('<rect x="13" y="29" width="74" height="52" rx="10" fill="#cab4ff" stroke="#66519d" stroke-width="5"/><path d="M31 29 L38 17 H62 L69 29" fill="#cab4ff" stroke="#66519d" stroke-width="5"/><circle cx="51" cy="55" r="17" fill="#fff" stroke="#66519d" stroke-width="5"/><circle cx="75" cy="40" r="4" fill="#ff8db3"/>')],
  ['cherry', '체리', stickerSvg('<path d="M47 47 Q47 22 65 14 M58 49 Q58 24 65 14 M65 14 Q79 13 83 26" fill="none" stroke="#5f8d58" stroke-width="6" stroke-linecap="round"/><circle cx="39" cy="65" r="19" fill="#ff6b7a" stroke="#a53d49" stroke-width="5"/><circle cx="66" cy="68" r="19" fill="#ff6b7a" stroke="#a53d49" stroke-width="5"/>')],
  ['gift', '선물', stickerSvg('<rect x="19" y="40" width="62" height="47" rx="5" fill="#ffb1c4" stroke="#9d5366" stroke-width="5"/><rect x="12" y="31" width="76" height="18" rx="5" fill="#ffd566" stroke="#9d6f29" stroke-width="5"/><path d="M50 31 C36 10 21 16 25 27 C28 36 40 35 50 31 C64 10 79 16 75 27 C72 36 60 35 50 31Z" fill="#8ed1ff" stroke="#4d7c9d" stroke-width="5"/><path d="M50 34 V87" stroke="#9d5366" stroke-width="6"/>')],
  ['rainbow', '무지개', stickerSvg('<path d="M15 72 A35 35 0 0 1 85 72" fill="none" stroke="#ff7c91" stroke-width="12"/><path d="M25 72 A25 25 0 0 1 75 72" fill="none" stroke="#ffd55e" stroke-width="10"/><path d="M35 72 A15 15 0 0 1 65 72" fill="none" stroke="#72cfa0" stroke-width="9"/><circle cx="17" cy="73" r="12" fill="#fff" stroke="#7893b5" stroke-width="4"/><circle cx="83" cy="73" r="12" fill="#fff" stroke="#7893b5" stroke-width="4"/>')],
  ['cake', '케이크', stickerSvg('<rect x="20" y="48" width="60" height="35" rx="8" fill="#ffd0dc" stroke="#9e5b6c" stroke-width="5"/><path d="M20 58 Q30 48 40 58 Q50 68 60 58 Q70 48 80 58" fill="#fff" stroke="#9e5b6c" stroke-width="4"/><rect x="47" y="25" width="7" height="23" rx="3" fill="#83b7ff"/><path d="M50 23 Q42 13 50 8 Q58 13 50 23Z" fill="#ffb946" stroke="#b2721e" stroke-width="3"/>')],
  ['sun', '해', stickerSvg('<circle cx="50" cy="50" r="23" fill="#ffd960" stroke="#a87c25" stroke-width="5"/><g stroke="#a87c25" stroke-width="5" stroke-linecap="round"><path d="M50 8 V19 M50 81 V92 M8 50 H19 M81 50 H92 M20 20 L28 28 M72 72 L80 80 M80 20 L72 28 M28 72 L20 80"/></g>')],
  ['moon', '달', stickerSvg('<path d="M66 15 C41 20 31 45 40 65 C47 82 65 89 82 82 C64 93 35 88 21 68 C6 47 16 20 39 11 C49 7 58 9 66 15Z" fill="#fff1a6" stroke="#a4863d" stroke-width="5"/>')],
  ['clover', '클로버', stickerSvg('<g fill="#89d58a" stroke="#4f8f54" stroke-width="5"><circle cx="38" cy="39" r="18"/><circle cx="62" cy="39" r="18"/><circle cx="38" cy="62" r="18"/><circle cx="62" cy="62" r="18"/></g><path d="M52 66 Q48 82 62 91" fill="none" stroke="#4f8f54" stroke-width="6" stroke-linecap="round"/>')],
  ['balloon', '풍선', stickerSvg('<ellipse cx="50" cy="38" rx="28" ry="31" fill="#8fcaff" stroke="#4f7aa0" stroke-width="5"/><path d="M50 69 L44 77 H56Z" fill="#8fcaff" stroke="#4f7aa0" stroke-width="4"/><path d="M50 77 Q36 86 51 96" fill="none" stroke="#6c6f80" stroke-width="4" stroke-linecap="round"/>')],
].map(([id, name, svg]) => ({ id, name, svg, src: svgDataUrl(svg) }));

const state = {
  images: [], paper: 'A4', orientation: 'portrait', count: 4, theme: 'clean',
  frameSize: 9, fit: 'cover', gap: true, pagePadding: true, customFrame: null,
  layoutMode: 'smart', selectedImageId: null, selectedStickerId: null,
};

const el = id => document.getElementById(id);
const imageInput = el('imageInput');
const dropZone = el('dropZone');
const thumbList = el('thumbList');
const paperSelect = el('paperSelect');
const orientationSelect = el('orientationSelect');
const layoutModeSelect = el('layoutModeSelect');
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
const editorStickerLayer = el('editorStickerLayer');
const imageEditorName = el('imageEditorName');
const zoomRange = el('zoomRange');
const positionXRange = el('positionXRange');
const positionYRange = el('positionYRange');
const stickerGrid = el('stickerGrid');
const stickerInput = el('stickerInput');
const stickerAdjustPanel = el('stickerAdjustPanel');
const stickerScaleRange = el('stickerScaleRange');
const stickerRotationRange = el('stickerRotationRange');

function uid() {
  return globalThis.crypto?.randomUUID?.() || `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function defaultImageState(file, url) {
  return {
    id: uid(), file, url, name: file.name, naturalW: 0, naturalH: 0,
    photoOrientation: 'auto', rotation: 0, flipX: false, flipY: false,
    zoom: 1, x: 0, y: 0, fit: null, stickers: [],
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
      renderAll();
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
    zoom: 1, x: 0, y: 0, fit: null, stickers: [],
  });
  state.selectedStickerId = null;
}

function resetAll() {
  state.images.forEach(image => URL.revokeObjectURL(image.url));
  if (state.customFrame) URL.revokeObjectURL(state.customFrame.url);
  Object.assign(state, {
    images: [], paper: 'A4', orientation: 'portrait', count: 4, theme: 'clean',
    frameSize: 9, fit: 'cover', gap: true, pagePadding: true, customFrame: null,
    layoutMode: 'smart', selectedImageId: null, selectedStickerId: null,
  });
  paperSelect.value = 'A4';
  orientationSelect.value = 'portrait';
  layoutModeSelect.value = 'smart';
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
  for (let index = 0; index < state.images.length; index += state.count) groups.push(state.images.slice(index, index + state.count));
  return groups;
}

function getFixedLayout() {
  let [cols, rows] = GRID[state.count] || [1, state.count];
  if (state.orientation === 'landscape' && rows > cols) [cols, rows] = [rows, cols];
  return { cols, rows, mode: 'fixed' };
}

function layoutCandidates(count) {
  const all = [];
  for (let cols = 1; cols <= count; cols += 1) {
    if (count % cols === 0) all.push({ cols, rows: count / cols, mode: 'smart' });
  }
  return all;
}

function cellMetrics(layout) {
  const dims = paperDims();
  const pad = state.pagePadding ? 5 : 0;
  const gap = state.gap ? 2.5 : 0;
  const cellW = Math.max(1, (dims.w - pad * 2 - gap * (layout.cols - 1)) / layout.cols);
  const cellH = Math.max(1, (dims.h - pad * 2 - gap * (layout.rows - 1)) / layout.rows);
  const framePad = Math.max(0, state.frameSize * 0.45);
  const photoW = Math.max(1, cellW - framePad * 2);
  const photoH = Math.max(1, cellH - framePad * 2);
  return { ...dims, cellW, cellH, photoW, photoH, aspect: photoW / photoH, pad, gap, framePad };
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

function effectiveImageAspect(image) {
  if (!image.naturalW || !image.naturalH) return 1;
  let ratio = image.naturalW / image.naturalH;
  if (totalRotation(image) % 180 !== 0) ratio = 1 / ratio;
  return ratio;
}

function smartLayoutForGroup(group) {
  const candidates = layoutCandidates(state.count);
  if (!group.length) return getFixedLayout();
  let best = null;
  for (const candidate of candidates) {
    const metrics = cellMetrics(candidate);
    if (metrics.aspect < 0.28 || metrics.aspect > 3.4) continue;
    const mismatch = group.reduce((sum, image) => sum + Math.abs(Math.log(Math.max(0.05, effectiveImageAspect(image)) / metrics.aspect)), 0) / group.length;
    const balancePenalty = Math.max(0, Math.abs(Math.log(metrics.aspect)) - 1.05) * 0.16;
    const score = mismatch + balancePenalty;
    if (!best || score < best.score) best = { ...candidate, score };
  }
  return best || getFixedLayout();
}

function layoutForGroup(group) {
  return state.layoutMode === 'smart' ? smartLayoutForGroup(group) : getFixedLayout();
}

function groupInfoForImage(imageId) {
  const index = state.images.findIndex(image => image.id === imageId);
  if (index < 0) return null;
  const groupIndex = Math.floor(index / state.count);
  const groups = pageGroups();
  const group = groups[groupIndex] || [];
  const layout = layoutForGroup(group);
  return { groupIndex, group, layout, metrics: cellMetrics(layout), positionInGroup: index % state.count };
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

function selectedSticker() {
  const image = selectedImage();
  return image?.stickers?.find(sticker => sticker.id === state.selectedStickerId) || null;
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

function renderStickerCatalog() {
  stickerGrid.innerHTML = '';
  STICKERS.forEach(sticker => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sticker-option';
    button.title = `${sticker.name} 추가`;
    button.innerHTML = `<img src="${sticker.src}" alt=""><span>${sticker.name}</span>`;
    button.addEventListener('click', () => addSticker({ name: sticker.name, src: sticker.src }));
    stickerGrid.appendChild(button);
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
      ${image.stickers.length ? `<span class="thumb-sticker-count">★${image.stickers.length}</span>` : ''}
      <button class="thumb-edit" type="button" aria-label="${escapeHtml(image.name)} 편집">편집</button>
      <button class="thumb-remove" type="button" aria-label="${escapeHtml(image.name)} 제거">×</button>`;
    item.querySelector('.thumb-edit').addEventListener('click', () => openImageEditor(image.id));
    item.querySelector('.thumb-remove').addEventListener('click', () => removeImage(image.id));
    item.querySelector('img').addEventListener('click', () => openImageEditor(image.id));
    thumbList.appendChild(item);
  });
}

function applyStickerStyle(node, sticker) {
  node.style.left = `${sticker.x}%`;
  node.style.top = `${sticker.y}%`;
  node.style.transform = `translate(-50%, -50%) rotate(${sticker.rotation}deg) scale(${sticker.scale})`;
}

function makeStickerNode(sticker, interactive = false) {
  const node = document.createElement(interactive ? 'button' : 'span');
  node.className = interactive ? 'editor-sticker' : 'photo-sticker';
  if (interactive) {
    node.type = 'button';
    node.dataset.stickerId = sticker.id;
    node.classList.toggle('selected', sticker.id === state.selectedStickerId);
    node.setAttribute('aria-label', `${sticker.name || '스티커'} 선택`);
  }
  const img = document.createElement('img');
  img.src = sticker.src;
  img.alt = '';
  img.draggable = false;
  node.appendChild(img);
  applyStickerStyle(node, sticker);
  return node;
}

function appendStickerLayer(wrap, image) {
  if (!image.stickers?.length) return;
  const layer = document.createElement('div');
  layer.className = 'photo-sticker-layer';
  image.stickers.forEach(sticker => layer.appendChild(makeStickerNode(sticker, false)));
  wrap.appendChild(layer);
}

function makeCell(image, { forPrint = false, scale = 1 } = {}) {
  const cell = document.createElement('div');
  cell.className = `print-cell${forPrint ? '' : ' editable-cell'}`;

  const frame = document.createElement('div');
  frame.className = `frame-box theme-${state.theme}`;
  const theme = THEMES.find(item => item.id === state.theme) || THEMES[0];
  frame.style.backgroundColor = theme.base;
  const pad = Math.max(0, state.frameSize * 0.45);
  frame.style.setProperty('--framePad', forPrint ? `${pad}mm` : `${pad * scale}px`);

  const wrap = document.createElement('div');
  wrap.className = 'photo-wrap';
  const photo = document.createElement('img');
  photo.className = 'photo';
  photo.src = image.url;
  photo.alt = image.name;
  photo.style.objectFit = imageFit(image);
  photo.style.transform = photoTransform(image);
  wrap.appendChild(photo);
  appendStickerLayer(wrap, image);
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

function layoutLabel(layout) {
  const metrics = cellMetrics(layout);
  const shape = metrics.aspect > 1.12 ? '가로 칸' : metrics.aspect < 0.89 ? '세로 칸' : '정방형 칸';
  return `${layout.cols}×${layout.rows} · ${shape}`;
}

function renderPreview() {
  const dims = paperDims();
  const groups = pageGroups();
  previewTitle.textContent = `${PAPER[state.paper].label} · ${state.count}장 · ${state.orientation === 'portrait' ? '세로 용지' : '가로 용지'} · ${state.layoutMode === 'smart' ? '스마트 자동' : '고정 그리드'}`;
  pageSummary.textContent = state.images.length
    ? `총 ${state.images.length}개 이미지 · ${groups.length}페이지 · 미리보기와 개별 편집 영역이 실제 인쇄 비율과 일치합니다.`
    : '이미지를 추가하면 미리보기가 생성됩니다.';
  previewStage.innerHTML = '';

  if (!state.images.length) {
    previewStage.innerHTML = '<div class="empty-state"><img src="./assets/logo.svg" alt=""><h3>이미지를 추가해 주세요</h3><p>선택한 사진의 비율을 보고 페이지별 칸 방향까지 자동으로 정합니다.</p></div>';
    return;
  }

  const maxW = Math.min(760, Math.max(280, previewStage.clientWidth - 28));
  const previewW = Math.max(240, maxW);
  const previewH = previewW * (dims.h / dims.w);
  const scale = previewW / dims.w;

  groups.forEach((group, index) => {
    const layout = layoutForGroup(group);
    const page = document.createElement('div');
    page.className = 'preview-page';
    page.style.width = `${previewW}px`;
    page.style.height = `${previewH}px`;
    page.title = `${index + 1}페이지`;

    const badge = document.createElement('span');
    badge.className = 'page-layout-badge';
    badge.textContent = `${index + 1}P · ${layoutLabel(layout)}`;
    page.appendChild(badge);

    const grid = document.createElement('div');
    grid.className = 'sheet-grid';
    grid.style.gridTemplateColumns = `repeat(${layout.cols}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${layout.rows}, 1fr)`;
    grid.style.gap = state.gap ? `${2.5 * scale}px` : '0';
    grid.style.padding = state.pagePadding ? `${5 * scale}px` : '0';
    group.forEach(image => grid.appendChild(makeCell(image, { forPrint: false, scale })));
    page.appendChild(grid);
    previewStage.appendChild(page);
  });
}

function renderPrint() {
  const dims = paperDims();
  const groups = pageGroups();
  printRoot.innerHTML = '';
  groups.forEach(group => {
    const layout = layoutForGroup(group);
    const page = document.createElement('section');
    page.className = 'print-page';
    page.style.width = `${dims.w}mm`;
    page.style.height = `${dims.h}mm`;
    const grid = document.createElement('div');
    grid.className = 'sheet-grid';
    grid.style.gridTemplateColumns = `repeat(${layout.cols}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${layout.rows}, 1fr)`;
    grid.style.gap = state.gap ? '2.5mm' : '0';
    grid.style.padding = state.pagePadding ? '5mm' : '0';
    group.forEach(image => grid.appendChild(makeCell(image, { forPrint: true, scale: 1 })));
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
  state.selectedStickerId = null;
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
  state.selectedStickerId = null;
  renderPrint();
}

function syncEditorCropGeometry() {
  const image = selectedImage();
  if (!image) return;
  const info = groupInfoForImage(image.id);
  if (!info) return;
  const { layout, metrics, groupIndex } = info;
  editorCanvas.style.aspectRatio = `${metrics.photoW} / ${metrics.photoH}`;
  editorCanvas.dataset.shape = metrics.aspect > 1.12 ? 'landscape' : metrics.aspect < 0.89 ? 'portrait' : 'square';
  const wrapWidth = Math.max(260, Math.min(660, el('editorCanvas')?.parentElement?.clientWidth || 660));
  const maxHeight = Math.max(240, Math.min(560, window.innerHeight * 0.58));
  let canvasW = wrapWidth;
  let canvasH = canvasW / metrics.aspect;
  if (canvasH > maxHeight) {
    canvasH = maxHeight;
    canvasW = canvasH * metrics.aspect;
  }
  editorCanvas.style.width = `${Math.max(180, canvasW)}px`;
  editorCanvas.style.height = `${Math.max(140, canvasH)}px`;
  const ratioText = `${metrics.photoW.toFixed(1)} × ${metrics.photoH.toFixed(1)} mm`;
  el('editorCropInfo').textContent = `${groupIndex + 1}P · ${layoutLabel(layout)}`;
  el('editorCropLabel').textContent = `실제 사진 영역 · ${metrics.aspect > 1.12 ? '가로형' : metrics.aspect < 0.89 ? '세로형' : '정방형'}`;
  el('editorCropDetail').textContent = `${ratioText} · 프레임 안쪽 기준`;
  el('editorLayoutExplain').textContent = `${PAPER[state.paper].label} ${state.orientation === 'portrait' ? '세로' : '가로'} / ${state.count}장 / ${layout.cols}열 × ${layout.rows}행 → 인쇄 사진 칸 ${ratioText}`;
}

function renderEditorStickers() {
  const image = selectedImage();
  editorStickerLayer.innerHTML = '';
  if (!image) return;
  image.stickers.forEach(sticker => {
    const node = makeStickerNode(sticker, true);
    node.addEventListener('click', event => {
      event.stopPropagation();
      state.selectedStickerId = sticker.id;
      renderEditorStickers();
      syncStickerControls();
    });
    node.addEventListener('pointerdown', startStickerDrag);
    editorStickerLayer.appendChild(node);
  });
}

function syncStickerControls() {
  const sticker = selectedSticker();
  stickerAdjustPanel.hidden = !sticker;
  if (!sticker) return;
  stickerScaleRange.value = String(Math.round(sticker.scale * 100));
  stickerRotationRange.value = String(Math.round(sticker.rotation));
  el('stickerScaleValue').textContent = `${Math.round(sticker.scale * 100)}%`;
  el('stickerRotationValue').textContent = `${Math.round(sticker.rotation)}°`;
}

function syncEditor() {
  const image = selectedImage();
  if (!image) return;
  imageEditorName.textContent = image.name;
  editorPhoto.src = image.url;
  editorPhoto.style.objectFit = imageFit(image);
  editorPhoto.style.transform = photoTransform(image);
  syncEditorCropGeometry();
  renderEditorStickers();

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
  syncStickerControls();
}

function editSelected(mutator, { fullRender = true } = {}) {
  const image = selectedImage();
  if (!image) return;
  mutator(image);
  syncEditor();
  if (fullRender) {
    renderThumbs();
    renderPreview();
    renderPrint();
  }
}

function addSticker({ name, src }) {
  const image = selectedImage();
  if (!image) return;
  const sticker = { id: uid(), name: name || '스티커', src, x: 50, y: 50, scale: 1, rotation: 0 };
  image.stickers.push(sticker);
  state.selectedStickerId = sticker.id;
  syncEditor();
  renderThumbs();
  renderPreview();
  renderPrint();
}

function deleteSelectedSticker() {
  const image = selectedImage();
  if (!image || !state.selectedStickerId) return;
  image.stickers = image.stickers.filter(item => item.id !== state.selectedStickerId);
  state.selectedStickerId = null;
  syncEditor();
  renderThumbs();
  renderPreview();
  renderPrint();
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

paperSelect.addEventListener('change', event => { state.paper = event.target.value; renderAll(); syncEditor(); });
orientationSelect.addEventListener('change', event => { state.orientation = event.target.value; renderAll(); syncEditor(); });
layoutModeSelect.addEventListener('change', event => { state.layoutMode = event.target.value; renderAll(); syncEditor(); });
fitSelect.addEventListener('change', event => { state.fit = event.target.value; renderAll(); syncEditor(); });
frameSize.addEventListener('input', event => { state.frameSize = Number(event.target.value); renderAll(); syncEditor(); });
gapToggle.addEventListener('change', event => { state.gap = event.target.checked; renderAll(); syncEditor(); });
pagePaddingToggle.addEventListener('change', event => { state.pagePadding = event.target.checked; renderAll(); syncEditor(); });

document.querySelectorAll('#countButtons button').forEach(button => button.addEventListener('click', () => {
  state.count = Number(button.dataset.count);
  document.querySelectorAll('#countButtons button').forEach(item => item.classList.toggle('active', item === button));
  renderAll();
  syncEditor();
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

stickerInput.addEventListener('change', event => {
  const file = event.target.files?.[0];
  if (!file || !/image\/(svg\+xml|png|webp)/.test(file.type)) return;
  const reader = new FileReader();
  reader.onload = () => addSticker({ name: file.name, src: String(reader.result) });
  reader.readAsDataURL(file);
  stickerInput.value = '';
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
el('centerImageBtn').addEventListener('click', () => editSelected(image => { image.x = 0; image.y = 0; }));
el('guideToggle').addEventListener('change', event => editorCanvas.classList.toggle('show-guides', event.target.checked));

zoomRange.addEventListener('input', event => editSelected(image => { image.zoom = Number(event.target.value) / 100; }));
positionXRange.addEventListener('input', event => editSelected(image => { image.x = Number(event.target.value); }));
positionYRange.addEventListener('input', event => editSelected(image => { image.y = Number(event.target.value); }));

stickerScaleRange.addEventListener('input', event => {
  const sticker = selectedSticker();
  if (!sticker) return;
  sticker.scale = Number(event.target.value) / 100;
  syncEditor();
  renderPreview();
  renderPrint();
});
stickerRotationRange.addEventListener('input', event => {
  const sticker = selectedSticker();
  if (!sticker) return;
  sticker.rotation = Number(event.target.value);
  syncEditor();
  renderPreview();
  renderPrint();
});
el('deleteStickerBtn').addEventListener('click', deleteSelectedSticker);
document.querySelectorAll('[data-sticker-nudge]').forEach(button => button.addEventListener('click', () => {
  const sticker = selectedSticker();
  if (!sticker) return;
  const [dx, dy] = button.dataset.stickerNudge.split(',').map(Number);
  sticker.x = Math.max(0, Math.min(100, sticker.x + dx));
  sticker.y = Math.max(0, Math.min(100, sticker.y + dy));
  syncEditor();
  renderPreview();
  renderPrint();
}));

let photoDragState = null;
editorCanvas.addEventListener('pointerdown', event => {
  if (event.target.closest('.editor-sticker')) return;
  const image = selectedImage();
  if (!image) return;
  state.selectedStickerId = null;
  renderEditorStickers();
  syncStickerControls();
  photoDragState = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, imageX: image.x, imageY: image.y };
  editorCanvas.setPointerCapture?.(event.pointerId);
  editorCanvas.classList.add('dragging');
});
editorCanvas.addEventListener('pointermove', event => {
  if (!photoDragState || photoDragState.pointerId !== event.pointerId) return;
  const rect = editorCanvas.getBoundingClientRect();
  const dx = (event.clientX - photoDragState.startX) / Math.max(rect.width, 1) * 100;
  const dy = (event.clientY - photoDragState.startY) / Math.max(rect.height, 1) * 100;
  editSelected(image => {
    image.x = Math.max(-100, Math.min(100, photoDragState.imageX + dx));
    image.y = Math.max(-100, Math.min(100, photoDragState.imageY + dy));
  }, { fullRender: false });
});
function finishPhotoDrag(event) {
  if (!photoDragState || (event.pointerId != null && photoDragState.pointerId !== event.pointerId)) return;
  photoDragState = null;
  editorCanvas.classList.remove('dragging');
  renderThumbs();
  renderPreview();
  renderPrint();
}
editorCanvas.addEventListener('pointerup', finishPhotoDrag);
editorCanvas.addEventListener('pointercancel', finishPhotoDrag);

let stickerDragState = null;
function startStickerDrag(event) {
  const node = event.currentTarget;
  const image = selectedImage();
  const sticker = image?.stickers?.find(item => item.id === node.dataset.stickerId);
  if (!sticker) return;
  event.preventDefault();
  event.stopPropagation();
  state.selectedStickerId = sticker.id;
  stickerDragState = { pointerId: event.pointerId, stickerId: sticker.id, startX: event.clientX, startY: event.clientY, x: sticker.x, y: sticker.y };
  document.querySelectorAll('.editor-sticker').forEach(item => item.classList.toggle('selected', item.dataset.stickerId === sticker.id));
  syncStickerControls();
  node.setPointerCapture?.(event.pointerId);
}
editorStickerLayer.addEventListener('pointermove', event => {
  if (!stickerDragState || stickerDragState.pointerId !== event.pointerId) return;
  const image = selectedImage();
  const sticker = image?.stickers?.find(item => item.id === stickerDragState.stickerId);
  if (!sticker) return;
  const rect = editorCanvas.getBoundingClientRect();
  sticker.x = Math.max(0, Math.min(100, stickerDragState.x + (event.clientX - stickerDragState.startX) / Math.max(1, rect.width) * 100));
  sticker.y = Math.max(0, Math.min(100, stickerDragState.y + (event.clientY - stickerDragState.startY) / Math.max(1, rect.height) * 100));
  const node = editorStickerLayer.querySelector(`[data-sticker-id="${sticker.id}"]`);
  if (node) applyStickerStyle(node, sticker);
  syncStickerControls();
});
function finishStickerDrag(event) {
  if (!stickerDragState || (event.pointerId != null && stickerDragState.pointerId !== event.pointerId)) return;
  stickerDragState = null;
  renderThumbs();
  renderPreview();
  renderPrint();
}
editorStickerLayer.addEventListener('pointerup', finishStickerDrag);
editorStickerLayer.addEventListener('pointercancel', finishStickerDrag);

window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !imageEditorModal.hidden) closeImageEditor();
  if ((event.key === 'Delete' || event.key === 'Backspace') && !imageEditorModal.hidden && selectedSticker() && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')) {
    event.preventDefault();
    deleteSelectedSticker();
  }
});
window.addEventListener('resize', () => { if (state.images.length) renderPreview(); if (selectedImage()) syncEditorCropGeometry(); });

renderThemeOptions();
renderStickerCatalog();
renderAll();
