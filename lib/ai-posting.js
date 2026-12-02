const DEFAULT_MODEL = 'gemini-2.5-flash';
const POST_ASSET_BASE = '/assets/illust/imagegen-assets/web/';
const POST_SUBCATEGORY_PREFIX = 'sub:';
const AI_POST_BODY_MIN_CHARS = { diary: 600, trend: 1300 };
const AI_POSTING_CONFIG_VERSION = 2;
const DEFAULT_MAX_OUTPUT_TOKENS = 8192;
const LEGACY_MASCOT_PROFILE = 'ERBELLO Gallery의 작은 안내자입니다. 조용히 작업물을 둘러보고, 오늘의 발견과 기분을 짧은 일기처럼 남깁니다.';
const LEGACY_DIARY_PROMPT = '마스코트가 ERBELLO Gallery에서 본 작은 변화, 작업 기록, 방문자에게 건네는 짧은 인사를 일기처럼 작성하세요.';
const PREVIOUS_TREND_PROMPT = '최근 뉴스와 트렌드를 정리하여 짧은 블로그 글을 작성하세요. 확인되지 않은 최신 뉴스처럼 단정하지 말고, 일반적인 흐름과 관찰 중심으로 씁니다. 전문적이고 정보를 전달하는 목적으로 사실을 기반하여 신뢰성 있는 출처와 함께 글을 작성합니다.';
const LEGACY_TREND_PROMPT = '최근 웹 제작, 개인 사이트, AI 도구 활용 흐름을 비교해 짧은 정리 글을 작성하세요. 확인되지 않은 최신 뉴스처럼 단정하지 말고, 일반적인 흐름과 관찰 중심으로 씁니다.';

const DEFAULT_AI_POSTING_CONFIG = {
  enabled: true,
  configVersion: AI_POSTING_CONFIG_VERSION,
  autoPublish: true,
  dailyRotation: true,
  useSearch: true,
  model: DEFAULT_MODEL,
  maxOutputTokens: DEFAULT_MAX_OUTPUT_TOKENS,
  temperature: 0.72,
  mascot: {
    name: 'Pello',
    visual: 'A cute sky-blue pixel penguin mascot wearing a tiny gold crown.',
    profile: 'ERBELLO Gallery의 작은 관리자 및 안내자입니다. 조용히 작업물을 둘러보고, 오늘의 발견과 기분을 짧은 일기처럼 남깁니다.',
    tone: '다정하고 귀엽지만 과하게 감성적이지 않게, 짧고 읽기 쉽게 씁니다.'
  },
  diary: {
    category: 'other',
    categoryTag: "Pello's Diary",
    autoAssets: true,
    tags: ["Pello's Diary", '마스코트', '다이어리', 'ERBELLO', 'AI 자동 포스팅'],
    prompt: '마스코트가 ERBELLO Gallery에서 본 작은 변화, 작업 기록, 방문자에게 건네는 짧은 인사를 일기처럼 작성하세요. 변화가 없더라도 귀여운 마스코트로서의 작은 일기를 완성하면 됩니다.'
  },
  trend: {
    category: 'other',
    categoryTag: 'AI posting',
    autoAssets: true,
    tags: ['AI posting', 'AI', '트렌드', '정리', 'AI 자동 포스팅'],
    prompt: '개인 창작자와 작은 웹 도구를 만드는 사람에게 도움이 되는 소식을 골라, 사실 위주로 차분하게 정리하세요.'
  }
};

const AI_POST_ASSETS = {
  diary: {
    header: ['typo-diary.png', 'typo-log.png', 'typo-today.png'],
    divider: ['divider-cloud-moon.png', 'divider-pink-beads.png', 'divider-dotted-bow-heart.png'],
    sticker: ['pello/pello-basic.png', 'pello/pello-diary.png', 'pello/pello-cloud.png', 'pello/pello-sleepy.png', 'pello/pello-cheer.png', 'pello/pello-wink-heart.png', 'pello/pello-curious.png', 'pello/pello-cloud-walk.png', 'pello/pello-mail.png', 'pello/pello-proud.png', 'potion-charm.png', 'cloud-soft.png', 'memo-card.png', 'bow-heart.png']
  },
  trend: {
    header: ['typo-new.png', 'typo-summary.png', 'typo-study.png'],
    divider: ['divider-blue-stars.png', 'divider-dashed-cloud-stars.png', 'divider-lavender-potion-gems.png'],
    sticker: ['pello/pello-trend-report.png', 'pello/pello-laptop.png', 'pello/pello-curious.png', 'pello/pello-proud.png', 'study-laptop.png', 'study-book.png', 'memo-card.png', 'gold-star.png']
  }
};

function cleanString(value, max = 1000) {
  return String(value || '').replace(/\r\n/g, '\n').trim().slice(0, max);
}

function cleanTags(value) {
  const raw = Array.isArray(value) ? value : String(value || '').split(/[\n,#，、]+/);
  const seen = new Set();
  const tags = [];
  for (const item of raw) {
    const tag = cleanString(item, 28).replace(/^#+/, '').replace(/[<>"`]/g, '').trim();
    const key = tag.toLowerCase();
    if (!tag || seen.has(key)) continue;
    seen.add(key);
    tags.push(tag);
    if (tags.length >= 12) break;
  }
  return tags;
}

function cleanCategory(value, fallback = 'other') {
  const allowed = new Set(['tool', 'game', 'daily', 'study', 'cooking', 'fandom', 'design', 'chart', 'experiment', 'other']);
  const key = cleanString(value, 42).toLowerCase();
  return allowed.has(key) ? key : fallback;
}

function cleanNumber(value, fallback, min, max) {
  const next = Number(value);
  if (!Number.isFinite(next)) return fallback;
  return Math.min(max, Math.max(min, next));
}

function normalizeSection(input, fallback, legacyPrompt = '') {
  const src = input && typeof input === 'object' ? input : {};
  const categoryTag = cleanString(src.categoryTag || src.sidebarCategory || src.sidebarLabel, 40);
  const prompt = cleanString(src.prompt, 2400);
  return {
    category: categoryTag ? cleanCategory(src.category, fallback.category) : fallback.category,
    categoryTag: categoryTag || fallback.categoryTag || '',
    autoAssets: src.autoAssets !== false,
    tags: cleanTags(src.tags && cleanTags(src.tags).length ? src.tags : fallback.tags),
    prompt: !prompt || [].concat(legacyPrompt || []).includes(prompt) ? fallback.prompt : prompt
  };
}

function normalizeAiPostingConfig(input = {}) {
  const src = input && typeof input === 'object' ? input : {};
  const mascot = src.mascot && typeof src.mascot === 'object' ? src.mascot : {};
  const legacy = !(Number(src.configVersion) >= AI_POSTING_CONFIG_VERSION);
  const rawMaxTokens = Number(src.maxOutputTokens);
  // Gemini 2.5 models spend "thinking" tokens from the same output budget, so the old
  // 900~2400 limits cut posts short. Older saved configs are moved to the new default.
  const maxOutputTokens = legacy || !Number.isFinite(rawMaxTokens)
    ? DEFAULT_MAX_OUTPUT_TOKENS
    : rawMaxTokens;
  const profile = cleanString(mascot.profile, 1600);
  return {
    configVersion: AI_POSTING_CONFIG_VERSION,
    enabled: src.enabled !== false,
    // Saved configs from before version 2 defaulted to drafts, which kept every
    // automatic post hidden. The owner chose quality-checked auto publishing (2026-12).
    autoPublish: legacy ? true : Boolean(src.autoPublish),
    dailyRotation: src.dailyRotation !== false,
    useSearch: src.useSearch !== false,
    model: cleanString(src.model, 80) || DEFAULT_AI_POSTING_CONFIG.model,
    maxOutputTokens: Math.round(cleanNumber(maxOutputTokens, DEFAULT_MAX_OUTPUT_TOKENS, 1024, 16384)),
    temperature: Number(cleanNumber(src.temperature, DEFAULT_AI_POSTING_CONFIG.temperature, 0.1, 1.3).toFixed(2)),
    mascot: {
      name: cleanString(mascot.name, 40) || DEFAULT_AI_POSTING_CONFIG.mascot.name,
      visual: cleanString(mascot.visual, 500) || DEFAULT_AI_POSTING_CONFIG.mascot.visual,
      profile: !profile || profile === LEGACY_MASCOT_PROFILE ? DEFAULT_AI_POSTING_CONFIG.mascot.profile : profile,
      tone: cleanString(mascot.tone, 700) || DEFAULT_AI_POSTING_CONFIG.mascot.tone
    },
    diary: normalizeSection(src.diary, DEFAULT_AI_POSTING_CONFIG.diary, LEGACY_DIARY_PROMPT),
    trend: normalizeSection(src.trend, DEFAULT_AI_POSTING_CONFIG.trend, [LEGACY_TREND_PROMPT, PREVIOUS_TREND_PROMPT])
  };
}

function trimPostBody(value) {
  const text = cleanString(value, 9000);
  if (!text) return '';
  return text
    .split(/\n{3,}/)
    .map(part => part.trim())
    .filter(Boolean)
    .join('\n\n')
    .slice(0, 7000);
}

function bodyPlainText(value) {
  return String(value || '')
    .replace(/!\[[^\]]*]\([^)]+\)/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function aiPostBodyMinChars(kind) {
  return AI_POST_BODY_MIN_CHARS[kind === 'trend' ? 'trend' : 'diary'];
}

function aiPostBodyLooksShort(kind, body) {
  return bodyPlainText(body).length < aiPostBodyMinChars(kind);
}

function stripJsonFence(value) {
  let text = cleanString(value, 14000);
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenced) text = fenced[1].trim();
  return text;
}

function unescapeLooseJsonString(value) {
  return cleanString(value, 9000)
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '')
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\')
    .trim();
}

function looseJsonField(text, key) {
  const source = String(text || '');
  const marker = new RegExp(`"${key}"\\s*:\\s*"`, 'i');
  const match = marker.exec(source);
  if (!match) return '';
  const start = match.index + match[0].length;
  const rest = source.slice(start);
  const next = rest.search(new RegExp(`"\\s*,\\s*"(?:title|description|body|tags|category)"|"\\s*}\\s*$`, 'i'));
  const raw = next >= 0 ? rest.slice(0, next) : rest;
  return unescapeLooseJsonString(raw);
}

function parseLooseGeneratedPost(text) {
  const title = looseJsonField(text, 'title');
  const description = looseJsonField(text, 'description');
  const body = looseJsonField(text, 'body');
  if (!title && !description && !body) return null;
  return { title, description, body };
}

function parseGeneratedPost(rawText) {
  const text = stripJsonFence(rawText);
  for (const candidate of [text, text.replace(/[“”]/g, '"')]) {
    try {
      let parsed = JSON.parse(candidate);
      for (let i = 0; i < 2 && typeof parsed === 'string'; i += 1) {
        parsed = JSON.parse(stripJsonFence(parsed));
      }
      if (parsed && typeof parsed === 'object') return parsed;
    } catch (_) {}
  }
  const objectMatch = text.match(/\{[\s\S]*\}/);
  if (objectMatch) {
    try {
      const parsed = JSON.parse(objectMatch[0]);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch (_) {}
    const loose = parseLooseGeneratedPost(objectMatch[0]);
    if (loose) return loose;
  }
  const loose = parseLooseGeneratedPost(text);
  if (loose) return loose;
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
  return {
    title: lines[0] || 'AI 자동 포스팅',
    description: lines[1] || '',
    body: lines.slice(1).join('\n\n') || text
  };
}

function normalizeGeneratedPost(kind, generated, config, topic = null) {
  const safeKind = kind === 'trend' ? 'trend' : 'diary';
  const section = config[safeKind] || DEFAULT_AI_POSTING_CONFIG[safeKind];
  const categoryTag = aiPostCategoryTag(safeKind, config);
  const titleFallback = safeKind === 'trend' ? '이번 주 작은 트렌드 정리' : `${config.mascot.name}의 갤러리 일기`;
  const bodyFallback = safeKind === 'trend'
    ? '이번 주에는 개인 사이트와 작은 웹 도구를 더 가볍게 만들고 정리하는 흐름을 살펴보았습니다.'
    : `${config.mascot.name}가 ERBELLO Gallery를 둘러보며 오늘의 작은 기록을 남겼습니다.`;
  const src = generated && typeof generated === 'object' ? generated : {};
  const title = cleanString(src.title, 80) || titleFallback;
  const description = cleanString(src.description || src.summary, 220) || trimPostBody(src.body || bodyFallback).slice(0, 120);
  const body = trimPostBody(src.body || src.content || bodyFallback);
  const topicTags = topic && topic.label ? [topic.label] : [];
  const sectionTags = (section.tags || []).filter(tag => !(topic && topic.key !== 'trend' && safeKind === 'trend' && tag === '트렌드'));
  const tags = cleanTags([categoryTag, `${POST_SUBCATEGORY_PREFIX}${categoryTag}`, ...topicTags, ...sectionTags, ...(cleanTags(src.tags || []))]);
  return {
    title,
    description,
    body,
    tags,
    type: cleanCategory(section.category || src.category, section.category || 'other')
  };
}

function aiPostCategoryTag(kind, config) {
  const safeKind = kind === 'trend' ? 'trend' : 'diary';
  const section = config && config[safeKind] ? config[safeKind] : DEFAULT_AI_POSTING_CONFIG[safeKind];
  const fallback = safeKind === 'trend' ? 'AI posting' : "Pello's Diary";
  return cleanString(section.categoryTag, 40) || fallback;
}

function assetMarkdown(file, alt) {
  const safeFile = String(file || '')
    .replace(/\\/g, '/')
    .split('/')
    .map(part => part.replace(/[^a-z0-9._-]/gi, ''))
    .filter(Boolean)
    .join('/');
  if (!safeFile) return '';
  return `![${cleanString(alt, 40)}](${POST_ASSET_BASE}${safeFile})`;
}

function seedValue(value) {
  let hash = 0;
  const text = String(value || '');
  for (let i = 0; i < text.length; i += 1) {
    hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function pickAsset(list, seed) {
  const items = Array.isArray(list) ? list.filter(Boolean) : [];
  if (!items.length) return '';
  return items[seedValue(seed) % items.length];
}

function decorateAiPostBody(kind, generated, config) {
  const safeKind = kind === 'trend' ? 'trend' : 'diary';
  const section = config && config[safeKind] ? config[safeKind] : DEFAULT_AI_POSTING_CONFIG[safeKind];
  const body = trimPostBody(generated && generated.body);
  if (!body || section.autoAssets === false || /!\[[^\]]*]\(\/assets\/illust\//i.test(body)) return body;
  if (aiPostBodyLooksShort(safeKind, body)) return body;

  const assets = AI_POST_ASSETS[safeKind] || AI_POST_ASSETS.diary;
  const seed = `${safeKind}|${generated && generated.title || ''}|${body.slice(0, 80)}`;
  const decorationPool = safeKind === 'trend'
    ? assets.divider
    : [...(assets.divider || []), ...(assets.sticker || [])];
  const decoration = assetMarkdown(
    pickAsset(decorationPool, `${seed}|single-decoration`),
    safeKind === 'trend' ? 'trend divider' : 'diary asset'
  );
  return [body, decoration].filter(Boolean).join('\n\n');
}

function recentLines(recentPosts = []) {
  return recentPosts.slice(0, 12).map((post, index) => {
    const title = cleanString(post.title, 80) || 'Untitled';
    const summary = cleanString(post.description || post.body || '', 160);
    const tags = cleanTags(post.tags || []).join(', ');
    return `${index + 1}. ${title}${summary ? ` - ${summary}` : ''}${tags ? ` / tags: ${tags}` : ''}`;
  }).join('\n') || '최근 참고할 포스트가 아직 없습니다.';
}

/* ------------------------------------------------------------------ */
/* Daily topic rotation                                                 */
/* ------------------------------------------------------------------ */

const WEB_TIP_SUBJECTS = [
  '웹 접근성 기본: 색 대비와 글자 크기',
  '이미지 용량 줄이기: WebP와 적정 해상도 고르는 법',
  '모바일에서 읽기 편한 글 레이아웃 만들기',
  '색 조합 고르는 법: 기준색, 보조색, 강조색',
  '웹 폰트 고르기와 줄 간격 정하기',
  '브라우저 로컬 저장소(localStorage)의 장점과 주의점',
  '누르고 싶어지는 버튼과 링크 문구 쓰는 법',
  '다크 모드 화면을 만들 때 확인할 것',
  '개인 웹사이트 첫 화면 구성 요령',
  '아이콘과 일러스트를 일관되게 쓰는 법',
  '웹 페이지가 느려지는 흔한 원인과 점검 순서',
  '빈 화면과 오류 화면의 안내 문구 잘 쓰는 법',
  '파일 이름과 폴더를 정리하는 규칙 만들기',
  '작은 웹 도구에 들어갈 설명서 쓰는 법',
  '픽셀 아트 느낌의 UI를 깔끔하게 보이게 하는 법',
  '입력 폼을 덜 귀찮게 만드는 디자인 요령'
];

const LIFE_GUIDE_SUBJECTS = [
  { subject: '모임 비용을 깔끔하게 나누는 정산 요령', keywords: ['더치', '정산', '계산'] },
  { subject: '구독 서비스를 정리하고 새는 돈 찾는 법', keywords: ['구독'] },
  { subject: '냉장고 재료를 버리지 않고 쓰는 습관', keywords: ['냉장고', '요리', 'fridge'] },
  { subject: '타자 속도를 꾸준히 올리는 연습 방법', keywords: ['타자', '타이핑'] },
  { subject: '오래 앉아 있을 때 자세와 휴식 시간 챙기기', keywords: ['자세', 'posture', '타이머'] },
  { subject: '하루 계획과 습관 기록을 오래 이어가는 법', keywords: ['할 일', '습관', '스케줄'] },
  { subject: '만 나이와 날짜 계산이 헷갈릴 때 확인할 것', keywords: ['나이', '날짜'] },
  { subject: '인터넷 속도 측정 결과를 읽는 법', keywords: ['인터넷', '속도'] },
  { subject: '그림 연습 루틴을 만드는 법', keywords: ['그림', '드로잉', '챌린지'] },
  { subject: '이미지 파일 형식(PNG, JPG, WebP) 고르는 법', keywords: ['image', '이미지', 'converter'] },
  { subject: '굿즈 도안을 업체에 맡기기 전에 확인할 것', keywords: ['굿즈', 'goods'] },
  { subject: '심심한 날 할 일을 정하는 작은 방법들', keywords: ['오늘 뭐하지', '랜덤'] },
  { subject: 'QR코드와 바코드를 만들 때 주의할 점', keywords: ['qr', '바코드'] },
  { subject: '색을 고를 때 쓰기 좋은 팔레트 활용법', keywords: ['컬러', '팔레트', '색'] }
];

const EVERGREEN_TREND_SUBJECTS = [
  '개인 웹사이트를 꾸준히 운영하는 사람들이 공통으로 하는 일',
  '설치 없이 브라우저에서 바로 쓰는 웹 도구가 늘어난 이유',
  'AI 도구를 작업에 쓸 때 사람이 꼭 확인해야 하는 부분',
  '작은 프로젝트를 공개할 때 함께 쓰면 좋은 설명 문서',
  '창작자가 자기 작업을 기록하고 보관하는 방법'
];

const DAILY_TOPICS = {
  'project-guide': {
    key: 'project-guide', base: 'trend', label: '프로젝트 가이드', needsProject: true, minChars: 1300,
    mission: '갤러리에 실제로 올라와 있는 아래 프로젝트 하나를 골라, 처음 쓰는 사람을 위한 친절한 사용 가이드를 씁니다. 어떤 상황에서 쓰면 좋은지, 화면 순서대로 쓰는 법, 알아두면 좋은 팁, 주의할 점을 담으세요. 프로젝트 정보에 없는 기능을 지어내지 마세요.'
  },
  diary: {
    key: 'diary', base: 'diary', label: "Pello's Diary", minChars: 600,
    mission: '마스코트의 시점으로 ERBELLO Gallery의 작은 변화와 하루 분위기를 일기처럼 남깁니다. 아래 갤러리 프로젝트 중 하나를 둘러본 이야기를 자연스럽게 넣어도 좋습니다.'
  },
  'web-tips': {
    key: 'web-tips', base: 'trend', label: '웹·디자인 팁', minChars: 1300, subjects: WEB_TIP_SUBJECTS,
    mission: '개인 웹사이트나 작은 웹 도구를 만드는 사람에게 도움이 되는 실용 팁 글을 씁니다. 바로 따라 할 수 있는 구체적인 방법과 예시를 넣으세요. 통계 수치나 연구 결과를 지어내지 마세요.'
  },
  'tech-note': {
    key: 'tech-note', base: 'trend', label: '기술 노트', needsProject: true, minChars: 1300,
    mission: '아래 갤러리 프로젝트 하나를 예로 들어, 이런 종류의 웹 도구가 어떤 웹 기술(HTML, CSS, JavaScript, Canvas, 로컬 저장소 등)로 동작하는지 쉽게 풀어 설명하는 기술 해설을 씁니다. 제작자의 실제 제작 과정이나 개인사를 지어내지 말고, 일반적인 원리 설명으로 쓰세요.'
  },
  trend: {
    key: 'trend', base: 'trend', label: '트렌드 노트', search: true, minChars: 1300, subjects: EVERGREEN_TREND_SUBJECTS,
    mission: '최근 1~2주 사이 웹 제작, 개인 창작자 도구, AI 도구 분야에서 실제로 보도되거나 발표된 소식 2~4개를 구글 검색으로 확인하고, 개인 창작자 입장에서 의미를 정리합니다. 검색 결과에서 확인한 내용만 쓰고, 날짜와 주체(회사, 단체)를 분명히 적으세요.',
    fallbackMission: '최신 뉴스 대신, 아래 주제로 시간이 지나도 유효한 정보 글을 씁니다. 특정 날짜의 소식이나 수치를 단정하지 마세요.'
  },
  'life-guide': {
    key: 'life-guide', base: 'trend', label: '생활 가이드', needsProject: true, minChars: 1300, subjects: LIFE_GUIDE_SUBJECTS,
    mission: '일상에서 바로 써먹을 수 있는 생활 정보 글을 씁니다. 상황 예시, 단계별 방법, 자주 하는 실수를 담고, 아래 갤러리 도구가 어떤 단계에서 도움이 되는지 한 문단으로 자연스럽게 소개하세요. 법률, 의료, 금융 조언처럼 단정하지 마세요.'
  },
  weekly: {
    key: 'weekly', base: 'trend', label: '주간 정리', minChars: 1100,
    mission: '이번 주 ERBELLO Gallery에 올라온 포스트를 돌아보는 주간 정리 글을 씁니다. 아래 최근 포스트 목록에 있는 글만 언급하고, 각 글의 핵심을 한두 문장으로 정리한 뒤, 다음 주에 둘러보면 좋을 갤러리 프로젝트 하나를 추천하세요.'
  }
};

// 0 = Sunday ... 6 = Saturday (Korea time)
const WEEKDAY_TOPICS = ['weekly', 'project-guide', 'diary', 'web-tips', 'tech-note', 'trend', 'life-guide'];

function koreaDate(now = new Date()) {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000);
}

function koreaDateKey(now = new Date()) {
  return koreaDate(now).toISOString().slice(0, 10);
}

function dailyTopicKey(now = new Date()) {
  return WEEKDAY_TOPICS[koreaDate(now).getUTCDay()];
}

function resolveTopic(key) {
  const text = String(key || '').toLowerCase().trim();
  if (text === 'daily' || text === 'today') return DAILY_TOPICS[dailyTopicKey()];
  return DAILY_TOPICS[text] || DAILY_TOPICS.diary;
}

function topicKeys() {
  return Object.keys(DAILY_TOPICS);
}

function pickSubject(topic, recentPosts = [], seed = koreaDateKey()) {
  const list = Array.isArray(topic && topic.subjects) ? topic.subjects : [];
  if (!list.length) return null;
  const recentText = recentPosts.map(post => `${post.title || ''} ${post.description || ''}`).join(' ');
  const start = seedValue(`${topic.key}|${seed}`) % list.length;
  for (let i = 0; i < list.length; i += 1) {
    const item = list[(start + i) % list.length];
    const subject = typeof item === 'string' ? item : item.subject;
    const head = subject.split(/[:,(]/)[0].trim().slice(0, 10);
    if (head && recentText.includes(head)) continue;
    return item;
  }
  return list[start];
}

function pickProject(topic, projects = [], recentPosts = [], subject = null, seed = koreaDateKey()) {
  const pool = (projects || []).filter(item => item && item.title);
  if (!pool.length) return null;
  const recentText = recentPosts.map(post => `${post.title || ''} ${post.body || ''}`).join(' ');
  const keywords = subject && Array.isArray(subject.keywords) ? subject.keywords : [];
  if (keywords.length) {
    const match = pool.find(item => {
      const hay = `${item.title} ${item.description || ''} ${(item.tags || []).join(' ')}`.toLowerCase();
      return keywords.some(word => hay.includes(String(word).toLowerCase()));
    });
    if (match) return match;
  }
  const fresh = pool.filter(item => !recentText.includes(String(item.title).slice(0, 12)));
  const list = fresh.length ? fresh : pool;
  return list[seedValue(`${topic.key}|project|${seed}`) % list.length];
}

function projectBrief(project) {
  if (!project) return '';
  return [
    `제목: ${cleanString(project.title, 80)}`,
    `분류: ${cleanString(project.type, 30) || 'other'}`,
    `짧은 소개: ${cleanString(project.description, 240) || '(없음)'}`,
    `상세 설명: ${cleanString(project.detail, 1400) || '(없음)'}`
  ].join('\n');
}

function projectLines(projects = []) {
  return (projects || []).slice(0, 30).map((item, index) => `${index + 1}. ${cleanString(item.title, 60)} - ${cleanString(item.description, 100)}`).join('\n') || '(공개 프로젝트 정보 없음)';
}

function buildTopicPrompt(topic, config, context = {}) {
  const safeTopic = topic && topic.key ? topic : DAILY_TOPICS.diary;
  const isDiary = safeTopic.base === 'diary';
  const section = config[safeTopic.base] || DEFAULT_AI_POSTING_CONFIG[safeTopic.base];
  const recentPosts = context.recentPosts || [];
  const useFallback = Boolean(context.searchUnavailable && safeTopic.fallbackMission);
  const subject = context.subject ? (typeof context.subject === 'string' ? context.subject : context.subject.subject) : '';
  const lines = [
    'You write Korean blog posts for ERBELLO Gallery, a personal gallery of small web tools, games and creative projects.',
    context.search
      ? 'Use Google Search to verify facts. Return only one JSON object as plain text (no markdown fence).'
      : 'Return only valid JSON. Do not wrap it in markdown.',
    '',
    `Mascot name: ${config.mascot.name}`,
    `Mascot profile: ${config.mascot.profile}`,
    isDiary ? `Mascot visual: ${config.mascot.visual}` : '',
    `Tone: ${isDiary ? config.mascot.tone : '친절하고 정확한 정보 글. 과장 없이, 독자가 바로 써먹을 수 있게.'}`,
    '',
    `Today (Korea): ${context.dateKey || koreaDateKey()}`,
    `Post type: ${safeTopic.label}`,
    `Task: ${useFallback ? safeTopic.fallbackMission : safeTopic.mission}`,
    subject ? `Subject for today: ${subject}` : '',
    section.prompt && (isDiary || safeTopic.key === 'trend') ? `Owner's extra guidance: ${section.prompt}` : '',
    ''
  ];
  if (context.project) {
    lines.push('Gallery project to feature (use only these facts about it):', projectBrief(context.project), '');
  } else if (isDiary || safeTopic.key === 'weekly') {
    lines.push('Public gallery projects (you may mention one by its exact title):', projectLines(context.projects), '');
  }
  lines.push('Recent posts (do not repeat their titles, openings or subjects):', recentLines(recentPosts), '');
  lines.push('Constraints:');
  lines.push('- Korean only. Natural, human-sounding sentences. No filler.');
  lines.push('- Title: 16 to 40 Korean characters, specific and descriptive (not clickbait).');
  lines.push('- Description: one sentence under 100 Korean characters that summarizes the post.');
  if (isDiary) {
    lines.push('- Body: 7 to 10 short paragraphs, 700 to 1100 Korean characters in total.');
    lines.push('- Write as a diary from the mascot. Include one concrete small observation and a warm closing line.');
  } else {
    lines.push('- Body: 1500 to 2500 Korean characters in total.');
    lines.push('- Structure: an intro paragraph, then 3 to 5 sections. Start each section with a line "## 소제목" on its own paragraph.');
    lines.push('- You may use short bullet lists: each item on its own line starting with "- ".');
    lines.push('- End with a short wrap-up paragraph.');
  }
  lines.push('- Separate paragraphs with a blank line (\\n\\n inside the JSON string).');
  lines.push('- Do not include code blocks, HTML, or markdown images. Decorative assets are added by the site.');
  lines.push('- Do not write URLs or a source list; the site adds verified source links automatically.');
  lines.push('- Do not invent statistics, quotes, source names, dates or product features.');
  lines.push('- Do not ask visitors for personal information.');
  lines.push('- Do not mention API keys, cron, Gemini, prompts or admin-only details.');
  lines.push('');
  lines.push('JSON shape:');
  lines.push(`{"title":"...","description":"...","body":"...","tags":["3 to 5 short Korean topic tags"],"category":"${section.category || 'other'}"}`);
  return lines.filter(line => line !== null && line !== undefined).join('\n').replace(/\n{3,}/g, '\n\n');
}

function buildTopicRetryPrompt(topic, config, context = {}, previousPost = {}, reasons = []) {
  return [
    buildTopicPrompt(topic, config, context),
    '',
    'The previous output was rejected by the quality check.',
    `Previous title: ${cleanString(previousPost.title, 80) || '(none)'}`,
    `Previous body length: ${bodyPlainText(previousPost.body).length} characters`,
    `Problems: ${reasons.join(' / ') || 'too short'}`,
    'Retry now with a complete, longer body that fixes every problem. Return only the JSON object.'
  ].join('\n');
}

function assessGeneratedPost(topic, post, recentPosts = []) {
  const safeTopic = topic && topic.key ? topic : DAILY_TOPICS.diary;
  const reasons = [];
  const body = String(post && post.body || '');
  const plainLength = bodyPlainText(body).length;
  if (plainLength < (safeTopic.minChars || 600)) reasons.push(`본문이 짧음(${plainLength}자, 기준 ${safeTopic.minChars}자)`);
  if (safeTopic.base !== 'diary') {
    const headings = body.split('\n').filter(line => /^#{2,3}\s+\S/.test(line.trim())).length;
    if (headings < 2) reasons.push('소제목(##)이 2개 미만');
  }
  const title = cleanString(post && post.title, 80);
  if (!title || title.length < 6) reasons.push('제목이 너무 짧음');
  const normalizedTitle = title.replace(/\s+/g, '');
  if (normalizedTitle && recentPosts.some(item => String(item.title || '').replace(/\s+/g, '') === normalizedTitle)) {
    reasons.push('최근 글과 제목이 같음');
  }
  if (/(lorem ipsum|\[여기에|TODO|플레이스홀더|placeholder)/i.test(body)) reasons.push('임시 문구가 남아 있음');
  return { ok: reasons.length === 0, reasons, plainLength };
}

function escapeLinkText(value) {
  return cleanString(value, 120).replace(/[\[\]]/g, '').replace(/\s+/g, ' ').trim();
}

function appendRelatedProject(body, project, siteOrigin = '') {
  if (!project || !project.id) return body;
  const title = escapeLinkText(project.title) || '관련 프로젝트';
  const link = `${siteOrigin || ''}/project/${encodeURIComponent(String(project.id))}`;
  return [body, `## 함께 보면 좋은 프로젝트`, `[${title}](${link})${project.description ? `\n${cleanString(project.description, 160)}` : ''}`].join('\n\n');
}

function appendSources(body, sources = [], queries = []) {
  const list = (sources || []).filter(item => item && item.url && /^https:\/\//i.test(item.url)).slice(0, 8);
  if (!list.length) return body;
  const lines = list.map(item => `- [${escapeLinkText(item.title || item.domain || item.url)}](${item.url})${item.domain && item.title && !item.title.includes(item.domain) ? ` · ${item.domain}` : ''}`);
  const parts = [body, '## 참고한 자료', lines.join('\n')];
  const searchTerms = (queries || []).map(item => cleanString(item, 60)).filter(Boolean).slice(0, 4);
  if (searchTerms.length) parts.push(`이 글은 구글 검색 결과(검색어: ${searchTerms.join(', ')})를 바탕으로 정리했습니다. 자세한 내용과 최신 변경 사항은 각 원문에서 확인해 주세요.`);
  return parts.join('\n\n');
}

// Backward compatible wrappers for the original diary / trend prompts.
function buildGeminiPrompt(kind, config, recentPosts = []) {
  return buildTopicPrompt(kind === 'trend' ? DAILY_TOPICS.trend : DAILY_TOPICS.diary, config, { recentPosts, searchUnavailable: kind === 'trend' });
}

function buildGeminiRetryPrompt(kind, config, recentPosts = [], previousPost = {}) {
  const topic = kind === 'trend' ? DAILY_TOPICS.trend : DAILY_TOPICS.diary;
  return buildTopicRetryPrompt(topic, config, { recentPosts, searchUnavailable: kind === 'trend' }, previousPost, ['본문이 짧음']);
}

module.exports = {
  DEFAULT_AI_POSTING_CONFIG,
  DAILY_TOPICS,
  normalizeAiPostingConfig,
  parseGeneratedPost,
  normalizeGeneratedPost,
  decorateAiPostBody,
  buildGeminiPrompt,
  buildGeminiRetryPrompt,
  buildTopicPrompt,
  buildTopicRetryPrompt,
  assessGeneratedPost,
  aiPostBodyLooksShort,
  appendRelatedProject,
  appendSources,
  dailyTopicKey,
  koreaDateKey,
  resolveTopic,
  topicKeys,
  pickSubject,
  pickProject
};
