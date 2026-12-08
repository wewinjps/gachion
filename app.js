'use strict';

/* ============================================================
   「가치온」 — 모두가 같이 만드는 밝은 세상
   진심 봉사 구조: 서약 → 현장 → 기록 → 이어짐
   ============================================================ */

/* ============ 저장소 ============ */
const S = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  keys(p) { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf(p) === 0) out.push(k); } } catch (e) {} return out; }
};
const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ============ 우리의 다섯 약속 (진심 서약) ============ */
const VOWS = [
  { n: 1, t: '약속한 시간에 반드시 서겠습니다', d: '그 자리에 누군가 기다리고 있습니다. 부득이할 때는 사흘 전에 미리 알려, 다른 사람이 그 자리를 지킬 수 있게 하겠습니다.' },
  { n: 2, t: '돕는 사람이 아니라, 곁에 서는 사람이겠습니다', d: '연민보다 존중을 먼저 보겠습니다. 그분의 사정을 함부로 묻지 않고, 말보다 마음을 듣겠습니다.' },
  { n: 3, t: '얼굴과 사정은 허락받은 만큼만 남기겠습니다', d: '사진과 이야기는 동의를 받은 것만 기록하고, 얼굴은 가리겠습니다. 기록은 그분의 것이지 우리의 것이 아닙니다.' },
  { n: 4, t: '작은 일도 끝까지 하겠습니다', d: '설거지 하나, 계단 한 층, 인사 한마디를 대충 넘기지 않겠습니다. 진심은 큰일이 아니라 작은 일의 태도에서 드러납니다.' },
  { n: 5, t: '오늘의 마음을 기록으로 이어가겠습니다', d: '봉사 일지와 이웃의 변화를 남겨, 다음 사람이 같은 마음으로 이어갈 수 있게 하겠습니다.' }
];

/* ============ 모임장 다짐 ============ */
const HOSTVOWS = [
  { t: '매달 한 번은 직접 현장에 서겠습니다', d: '앞에서 지시하는 사람이 아니라, 함께 땀 흘리는 인솔자가 되겠습니다.' },
  { t: '숫자보다 한 사람을 오래 만나겠습니다', d: '회원 수를 자랑하지 않고, 곁을 지킨 시간으로 말하겠습니다.' },
  { t: '이웃의 사정을 이야깃거리로 만들지 않겠습니다', d: '모임 안에서도 존중을 지키고, 사진과 후기는 허락받은 것만 올리겠습니다.' },
  { t: '쉬어야 할 때는 솔직히 말하겠습니다', d: '지치면 멈추고, 다음 사람에게 자리를 넘기겠습니다. 오래 가는 것이 빠른 것보다 중요합니다.' }
];

/* ============ 기준 프로필 (초기 상태) ============ */
const BASE = {
  name: '김하늘',
  pts: 318,
  stats: { fieldCount: 9, fieldHours: 21, donate: 8, item: 2, people: 6, meet: 3, urgent: 5 }
};

/* ============ 진심 등급 — 점수와 현장 시간을 함께 봅니다 ============ */
const LEVELS = [
  { lv: 1, name: '새싹', emoji: '🌱', min: 0, fh: 0, benefit: '기본 참여' },
  { lv: 2, name: '잎새', emoji: '🍀', min: 100, fh: 6, benefit: '이름 앞 배지, 모임 가입 3곳' },
  { lv: 3, name: '가지', emoji: '🌿', min: 300, fh: 15, benefit: '선행 인증서, 동네 지킴이 핀' },
  { lv: 4, name: '나무', emoji: '🌳', min: 700, fh: 30, benefit: '곁을 지키는 모임의 인솔자' },
  { lv: 5, name: '숲', emoji: '🌲', min: 1500, fh: 60, benefit: '모임 정원 100명, 캠페인 투표' },
  { lv: 6, name: '마을', emoji: '🏞️', min: 3000, fh: 120, benefit: '공식 파트너 모임, 지역 캠페인' },
  { lv: 7, name: '온세상', emoji: '🌏', min: 6000, fh: 240, benefit: '연간 선행 리포트 표지 인물' }
];

/* ============ 0원 상점 ============ */
const SHOP = [
  { id: 'host', e: '🔑', n: '모임 인솔자 되기', c: 300, d: 'Lv.4 · 현장 30시간 이상' },
  { id: 'cap', e: '👥', n: '모임 정원 늘리기', c: 50, d: '+20명 (최대 90명)' },
  { id: 'urgent', e: '🟠', n: '긴급한 곁 알리기', c: 80, d: '동네 지도 24시간 노출' },
  { id: 'badge', e: '🎖️', n: '이름 앞의 칭호', c: 60, d: '배지 9종 중 선택' },
  { id: 'cert', e: '📜', n: '선행 인증서', c: 100, d: 'PNG 인증서 발급' },
  { id: 'vote', e: '🗳️', n: '캠페인 투표권', c: 150, d: '이달의 캠페인 결정' },
  { id: 'reserve', e: '⏰', n: '미리 자리 맡기', c: 60, d: '마감 임박 봉사 24시간 선예약' },
  { id: 'pin', e: '📍', n: '단골 곁 표시', c: 40, d: '내가 지키는 곳 하이라이트' }
];

/* ============ 지역 데이터 ============ */
const REGIONS = {
  daegu: {
    id: 'daegu', name: '대구 서구', short: '대구 서구', emoji: '🏙️', today: '12월 3일 목요일',
    sido: '대구광역시', stage: 2, feed: { count: 74 },
    dongs: ['내당동','비산동','평리동','이현동'],
    acts: [
      { id: 'dg1', dong: '비산동', e: '🍱', type: 'field', ttl: '독거 어르신 도시락 배달', org: '서구종합사회복지관', when: '오늘 10:30', dur: '2시간', place: '비산동 일대', dist: '0.8km', cap: 6, joined: 4, pts: 20, tags: ['곁', '동행'],
        tale: '비산동 오르막, 5층 계단을 오르면 발소리를 듣고 문 너머에서 기다리시는 분이 계십니다. 문을 열고 ‘도착했어요’ 한마디면, 그분의 하루가 시작됩니다.',
        need: '계단을 오르실 수 있는 분' },
      { id: 'dg2', dong: '이현동', e: '♻️', type: 'field', ttl: '이현공원 아침 줍깅', org: '서구자원봉사센터', when: '오늘 18:00', dur: '10분', place: '이현공원', dist: '0.4km', cap: 20, joined: 11, pts: 2, tags: ['시간', '곁'],
        tale: '주운 쓰레기 한 봉지가 동네의 아침을 조금 바꿉니다. 10분이면 충분합니다. 짧아도 진심이면 남습니다.',
        need: '편한 신발 한 켤레' },
      { id: 'dg3', dong: '평리동', e: '📚', type: 'care', ttl: '아동센터 학습 멘토', org: '우리지역아동센터', when: '내일 16:00', dur: '1시간 30분', place: '평리동', dist: '1.7km', cap: 4, joined: 2, pts: 15, tags: ['곁'],
        tale: '숙제 한 줄을 같이 풀어 주는 시간. 아이는 성적보다, 기다려 주는 어른을 오래 기억합니다.',
        need: '조용히 앉아 있어 줄 수 있는 분' },
      { id: 'dg4', dong: '', e: '🍚', type: 'give', ttl: '결식아동 도시락 · 공식 후원', org: '초록우산어린이재단', when: '상시', dur: '앱 밖', place: 'childfund.or.kr', dist: '—', cap: 0, joined: 0, pts: 0, url: 'https://www.childfund.or.kr', tags: ['후원'] },
      { id: 'dg5', dong: '비산동', e: '🧥', type: 'item', ttl: '겨울 외투 나눔', org: '서구 희망나눔', when: '이번 주 토요일', dur: '물품', place: '비산동 주민센터', dist: '1.2km', cap: 0, joined: 0, pts: 20, tags: ['물품'] },
      { id: 'dg6', dong: '내당동', e: '🩸', type: 'field', ttl: '헌혈로 하루 이어 주기', org: '대한적십자사 대구지사', when: '상시 참여', dur: '10분', place: '대구 헌혈의집', dist: '2.1km', cap: 0, joined: 0, pts: 5, tags: ['시간', '곁'],
        tale: '한 사람의 10분이 누군가의 하루를 이어 줍니다. 오늘, 팔을 잠시 내어주세요.',
        need: '몸이 편안하신 날' }
    ],
    urgent: [
      { id: 'du1', dong: '평리동', e: '🔥', ttl: '평리동 홀몸 어르신 연탄 300장', org: '서구 긴급지원팀', left: '오늘 17:00 마감', need: '2명 더 필요', pts: 20,
        tale: '해가 지면 영하로 내려갑니다. 오늘 안에 300장을 옮겨야 어르신의 방이 따뜻해집니다.' },
      { id: 'du2', dong: '이현동', e: '📦', ttl: '이현동 네 식구 이사 도움', org: '서구 희망나눔', left: '오늘 19:00 마감', need: '3명 더 필요', pts: 15,
        tale: '짐은 많지 않습니다. 다만 손이 모자랍니다. 오늘 저녁, 가벼운 마음으로 와 주세요.' },
      { id: 'du3', dong: '내당동', e: '🔧', ttl: '냉장고 고장 한부모 가정 긴급 수리', org: '서구 생활지원센터', left: '내일까지', need: '수리 재능기부 1명', pts: 25,
        tale: '반찬이 상해서 아이가 저녁을 굶었습니다. 수리 재능을 가진 한 분을 기다립니다.' }
    ],
    places: [
      { id: 'dp1', c: 'v', e: '🏠', n: '서구종합사회복지관', d: '도시락 배달 · 어르신 돌봄', addr: '대구 서구 달구벌대로 1234', tel: '053-000-0001', x: 26, y: 32, dist: '0.8km', hours: '평일 09:00–18:00' },
      { id: 'dp2', c: 'v', e: '🤝', n: '서구자원봉사센터', d: '봉사 연결 · 1365 연계', addr: '대구 서구 평리로 88', tel: '053-000-0002', x: 58, y: 22, dist: '1.1km', hours: '평일 09:00–18:00' },
      { id: 'dp3', c: 'd', e: '💙', n: '사랑의열매 대구지회', d: '후원처 · 공식 후원 페이지', addr: '대구 중구 동성로 12', tel: '053-000-0003', x: 74, y: 46, dist: '2.4km', hours: '평일 09:00–17:30' },
      { id: 'dp4', c: 'd', e: '💚', n: '함께나눔복지재단', d: '후원처 · 외부 공식 후원', addr: '대구 서구 달구벌대로 210', tel: '053-000-0004', x: 36, y: 62, dist: '1.6km', hours: '상시 온라인' },
      { id: 'dp5', c: 'm', e: '🍚', n: '평리동 무료급식소', d: '무료급식 · 평일 11:30', addr: '대구 서구 평리로 45', tel: '053-000-0005', x: 48, y: 43, dist: '1.3km', hours: '월–금 11:30–12:30' },
      { id: 'dp6', c: 'm', e: '🍲', n: '서구 노인복지관 경로식당', d: '무료급식 · 11:00–12:30', addr: '대구 서구 국채보상로 60', tel: '053-000-0006', x: 19, y: 72, dist: '2.0km', hours: '월–토 11:00–12:30' },
      { id: 'dp7', c: 'u', e: '⚡', n: '평리동 긴급 곁 현장', d: '긴급 · 연탄 배달', addr: '대구 서구 평리동 1100', tel: '053-000-0007', x: 64, y: 72, dist: '1.9km', hours: '오늘 17:00까지' },
      { id: 'dp8', c: 'g', e: '🌿', n: '이현공원 줍깅 모임', d: '모임 · 토 09:00 정기', addr: '대구 서구 이현공원', tel: '—', x: 82, y: 78, dist: '0.5km', hours: '토 09:00–10:00' }
    ],
    meets: [
      { id: 'dm1', e: '🐶', n: '평리동 유기동물 돌봄', sub: '보호소 주말 돌봄 · 이번 달 3회', mem: 38, guide: { name: '이서윤', field: 512, since: '5년째 같은 토요일', noShow: 0 }, note: '“사람을 잊은 아이들이 다시 사람을 믿게 되는 시간입니다.”' },
      { id: 'dm2', e: '🍱', n: '비산동 도시락 봉사단', sub: '매주 수요일 배달 · 24명', mem: 24, guide: { name: '김도현', field: 428, since: '4년째 같은 수요일', noShow: 0 }, note: '“계단이 가파릅니다. 천천히 오셔도 제가 기다리겠습니다.”' },
      { id: 'dm3', e: '🌿', n: '서구 줍깅 클럽', sub: '주말 하천 정화 · 71명', mem: 71, guide: { name: '박정민', field: 260, since: '3년째 주말 아침', noShow: 0 }, note: '“주운 것보다, 함께 걸은 시간이 남습니다.”' },
      { id: 'dm4', e: '📚', n: '아이들 학습 나눔', sub: '주 1회 학습 멘토 · 12명', mem: 12, guide: { name: '최가은', field: 180, since: '2년째 화요일', noShow: 0 }, note: '“실력보다 먼저, 기다려 주는 어른이 되고 싶습니다.”' }
    ],
    stories: [
      { e: '🌤️', who: '비산동 김 어르신', line: '“이제 목요일이 기다려집니다.” 도시락을 받으시고, 오랜만에 창가에 화분을 내놓으셨어요.', by: '도시락 배달 · 12월 1일' },
      { e: '🧣', who: '평리동 네 식구', line: '아이 셋이 겨울 외투를 나눠 입고 학교에 갔습니다. 엄마는 “올겨울은 덜 미안하다”고 하셨어요.', by: '겨울 외투 나눔 · 11월 28일' },
      { e: '🐾', who: '보호소의 보리', line: '처음엔 구석에서 나오지 않던 아이가, 이제 사람 발소리를 들으면 문가로 걸어옵니다.', by: '주말 돌봄 · 11월 30일' }
    ]
  },
  jinju: {
    id: 'jinju', name: '경남 진주시', short: '경남 진주', emoji: '🌾', today: '12월 3일 목요일',
    sido: '경상남도', stage: 2, feed: { count: 38 },
    dongs: ['평거동','상대동','충무공동','하모동','중앙동','강남동','장대동','사봉면'],
    acts: [
      { id: 'jn1', dong: '하모동', e: '🍜', type: 'field', ttl: '하모동 어르신 무료급식 배식', org: '하모동 복지회관', when: '오늘 11:00', dur: '2시간', place: '하모동', dist: '1.0km', cap: 8, joined: 5, pts: 20, tags: ['곁', '동행'],
        tale: '국그릇을 내려놓을 때 손등을 살며시 잡아 주시는 분이 계십니다. 배식은 음식이 아니라 온기를 나누는 일입니다.',
        need: '따뜻한 손' },
      { id: 'jn2', dong: '중앙동', e: '🧺', type: 'care', ttl: '중앙시장 장보기 동행', org: '진주종합사회복지관', when: '내일 14:00', dur: '1시간', place: '진주 중앙시장', dist: '2.3km', cap: 3, joined: 1, pts: 10, tags: ['곁'],
        tale: '무거운 장바구니를 대신 들어 드리는 삼십 분. 시장 골목에서 나눈 이야기가 어르신의 한 주를 채웁니다.',
        need: '천천히 걸어 주실 분' },
      { id: 'jn3', dong: '충무공동', e: '♻️', type: 'field', ttl: '남강 둔치 아침 줍깅', org: '진주시자원봉사센터', when: '오늘 17:30', dur: '10분', place: '남강 둔치', dist: '0.6km', cap: 30, joined: 12, pts: 2, tags: ['시간', '곁'],
        tale: '강바람이 부는 십 분. 허리를 한 번 굽힐 때마다 강가가 조금 밝아집니다.',
        need: '편한 신발 한 켤레' },
      { id: 'jn4', dong: '', e: '🍚', type: 'give', ttl: '사랑의열매 진주 · 공식 후원', org: '사회복지공동모금회(사랑의열매)', when: '상시', dur: '앱 밖', place: 'chest.or.kr', dist: '—', cap: 0, joined: 0, pts: 0, url: 'https://www.chest.or.kr', tags: ['후원'] },
      { id: 'jn5', dong: '상대동', e: '🧣', type: 'item', ttl: '겨울 이불 나눔', org: '진주 희망나눔', when: '이번 주 토요일', dur: '물품', place: '진주시청 1층', dist: '1.4km', cap: 0, joined: 0, pts: 30, tags: ['물품'] },
      { id: 'jn6', dong: '사봉면', e: '🐕', type: 'care', ttl: '유기동물 보호소 토요 봉사', org: '진주 유기동물보호소', when: '토 10:00', dur: '3시간', place: '사봉면', dist: '6.8km', cap: 12, joined: 5, pts: 30, tags: ['곁'],
        tale: '사람에게 상처받은 아이들이 있습니다. 한 번의 손길로 다시 사람을 믿게 됩니다.',
        need: '조용히 곁에 있어 줄 분' }
    ],
    urgent: [
      { id: 'ju1', dong: '강남동', e: '🔥', ttl: '진주역 인근 쪽방 어르신 난방 점검', org: '진주 긴급지원팀', left: '오늘 18:00 마감', need: '2명 더 필요', pts: 20,
        tale: '방 한 칸에 온기가 없습니다. 오늘 저녁, 함께 가 주세요.' },
      { id: 'ju2', dong: '장대동', e: '📦', ttl: '장대동 한부모 가정 이사 도움', org: '진주 희망나눔', left: '내일 오전', need: '3명 더 필요', pts: 15,
        tale: '아이 방 하나를 옮기는 일입니다. 손 세 명이면 충분합니다.' }
    ],
    places: [
      { id: 'jp1', c: 'v', e: '🏠', n: '진주종합사회복지관', d: '장보기 동행 · 어르신 돌봄', addr: '진주시 진주대로 100', tel: '055-000-0001', x: 30, y: 36, dist: '1.0km', hours: '평일 09:00–18:00' },
      { id: 'jp2', c: 'v', e: '🤝', n: '진주시자원봉사센터', d: '봉사 연결 · 1365', addr: '진주시 강남로 55', tel: '055-000-0002', x: 62, y: 26, dist: '1.8km', hours: '평일 09:00–18:00' },
      { id: 'jp3', c: 'd', e: '💙', n: '경남사회복지공동모금회', d: '후원처 · 공식 후원 페이지', addr: '진주시 동진로 12', tel: '055-000-0003', x: 72, y: 50, dist: '2.0km', hours: '평일 09:00–17:30' },
      { id: 'jp4', c: 'm', e: '🍜', n: '하모동 복지회관 급식소', d: '무료급식 · 11:00–12:30', addr: '진주시 하모동 210', tel: '055-000-0004', x: 42, y: 58, dist: '1.0km', hours: '월–금 11:00–12:30' },
      { id: 'jp5', c: 'm', e: '🍲', n: '진주 노인복지관 경로식당', d: '무료급식 · 11:30', addr: '진주시 모덕로 33', tel: '055-000-0005', x: 22, y: 74, dist: '2.6km', hours: '월–토 11:30–12:30' },
      { id: 'jp6', c: 'u', e: '⚡', n: '진주역 쪽방 긴급 현장', d: '긴급 · 난방 점검', addr: '진주시 강남동 7', tel: '055-000-0006', x: 66, y: 74, dist: '2.2km', hours: '오늘 18:00까지' },
      { id: 'jp7', c: 'g', e: '🌊', n: '남강 줍깅 모임', d: '모임 · 토 09:00', addr: '진주시 남강둔치', tel: '—', x: 84, y: 80, dist: '0.6km', hours: '토 09:00–10:00' }
    ],
    meets: [
      { id: 'jm1', e: '🐕', n: '진주 유기동물 보호소 봉사대', sub: '토요 돌봄 · 이번 달 4회', mem: 38, guide: { name: '정하늘', field: 380, since: '4년째 토요일', noShow: 0 }, note: '“말을 못 하는 아이들의 하루를 대신 지켜 드립니다.”' },
      { id: 'jm2', e: '🍜', n: '하모동 무료급식 봉사단', sub: '평일 배식 · 24명', mem: 24, guide: { name: '윤미숙', field: 640, since: '7년째 평일 아침', noShow: 0 }, note: '“국그릇 하나에 그분의 하루가 담깁니다.”' },
      { id: 'jm3', e: '🌊', n: '남강 줍깅', sub: '주말 정화 · 45명', mem: 45, guide: { name: '서준호', field: 210, since: '2년째 주말', noShow: 0 }, note: '“강이 깨끗해지면, 사람 마음도 조금 맑아집니다.”' }
    ],
    stories: [
      { e: '🍜', who: '하모동 어르신들', line: '배식 줄이 길어지던 날, 웃으시며 “오늘 국수는 누가 끓였노” 하고 물으셨어요.', by: '무료급식 배식 · 12월 2일' },
      { e: '🧺', who: '중앙시장 어르신', line: '장보기 동행 후, 시장 골목에서 손을 흔들어 주셨습니다. 다음 주도 같은 시간에 뵙기로 했어요.', by: '장보기 동행 · 11월 29일' },
      { e: '🌊', who: '남강 둔치', line: '주운 쓰레기 세 봉지. 그중 한 봉지는 산책하시던 어르신이 같이 담아 주셨어요.', by: '남강 줍깅 · 11월 27일' }
    ]
  },
  sacheon: {
    id: 'sacheon', name: '경남 사천시', short: '경남 사천', emoji: '⛰️', today: '12월 3일 목요일',
    sido: '경상남도', stage: 1, feed: { count: 21 },
    dongs: ['벌용동','용현면','곤명면','서포면'],
    acts: [
      { id: 'sa1', dong: '서포면', e: '🐕', type: 'care', ttl: '서포면 유기동물 보호소 봉사', org: '사천 유기동물보호소', when: '토 10:00', dur: '3시간', place: '서포면', dist: '5.2km', cap: 10, joined: 4, pts: 30, tags: ['곁'],
        tale: '새끼 두 마리가 아직 사람 손을 무서워합니다. 조용히 앉아 있는 것만으로도 돌봄이 됩니다.',
        need: '조용히 곁에 있어 줄 분' },
      { id: 'sa2', dong: '곤명면', e: '🌾', type: 'field', ttl: '농촌 일손 돕기 (감 수확)', org: '사천시농촌지원센터', when: '내일 09:00', dur: '4시간', place: '곤명면', dist: '12km', cap: 8, joined: 3, pts: 40, tags: ['곁', '동행'],
        tale: '어르신 혼자 감나무 두 그루를 다 못 땁니다. 손이 여덟이면 하루가 넉넉해집니다.',
        need: '몸을 움직이실 수 있는 분' },
      { id: 'sa3', dong: '벌용동', e: '♻️', type: 'field', ttl: '사천천 산책로 줍깅', org: '사천시자원봉사센터', when: '오늘 18:00', dur: '10분', place: '사천천 산책로', dist: '0.7km', cap: 20, joined: 6, pts: 2, tags: ['시간', '곁'],
        tale: '퇴근길 십 분, 허리를 한 번 굽히는 일. 그 십 분이 내일의 산책길을 만듭니다.',
        need: '편한 신발 한 켤레' },
      { id: 'sa4', dong: '', e: '🍚', type: 'give', ttl: '우리 동네 긴급지원 · 공식 후원', org: '사회복지공동모금회(사랑의열매)', when: '상시', dur: '앱 밖', place: 'chest.or.kr', dist: '—', cap: 0, joined: 0, pts: 0, url: 'https://www.chest.or.kr', tags: ['후원'] },
      { id: 'sa5', dong: '벌용동', e: '🍙', type: 'item', ttl: '쌀 10kg 나눔', org: '사천 희망나눔', when: '이번 주 금요일', dur: '물품', place: '사천시청', dist: '1.5km', cap: 0, joined: 0, pts: 30, tags: ['물품'] }
    ],
    urgent: [
      { id: 'su1', dong: '벌용동', e: '🔥', ttl: '벌말마을 독거 어르신 보일러 점검', org: '사천 긴급지원팀', left: '오늘 17:00 마감', need: '1명 더 필요', pts: 20,
        tale: '보일러가 멈춘 방에서 밤을 나시게 둘 수 없습니다.' },
      { id: 'su2', dong: '용현면', e: '🚗', ttl: '병원 동행 운전 재능기부', org: '사천 생활지원센터', left: '내일 오전', need: '1명 더 필요', pts: 15,
        tale: '혼자 병원에 가기 어려운 어르신입니다. 차 한 대와 마음 하나면 됩니다.' }
    ],
    places: [
      { id: 'sp1', c: 'v', e: '🏠', n: '사천시자원봉사센터', d: '봉사 연결 · 1365', addr: '사천시 용현면 시청로 1', tel: '055-000-1001', x: 34, y: 34, dist: '0.7km', hours: '평일 09:00–18:00' },
      { id: 'sp2', c: 'd', e: '💙', n: '사천 사랑의열매', d: '후원처 · 공식 후원 페이지', addr: '사천시 사천읍 22', tel: '055-000-1002', x: 68, y: 30, dist: '1.5km', hours: '평일 09:00–17:30' },
      { id: 'sp3', c: 'm', e: '🍲', n: '사천 노인복지관 식당', d: '무료급식 · 11:30', addr: '사천시 벌용동 41', tel: '055-000-1003', x: 44, y: 56, dist: '1.2km', hours: '월–금 11:30–12:30' },
      { id: 'sp4', c: 'u', e: '⚡', n: '벌말마을 긴급 현장', d: '긴급 · 보일러 점검', addr: '사천시 벌말길 8', tel: '055-000-1004', x: 62, y: 72, dist: '1.8km', hours: '오늘 17:00까지' },
      { id: 'sp5', c: 'g', e: '🌿', n: '사천천 줍깅 모임', d: '모임 · 토 09:00', addr: '사천천 산책로', tel: '—', x: 24, y: 76, dist: '0.7km', hours: '토 09:00–10:00' }
    ],
    meets: [
      { id: 'sm1', e: '🐕', n: '서포면 동물보호 봉사대', sub: '격주 토요일 · 22명', mem: 22, guide: { name: '한지우', field: 190, since: '2년째 격주 토요일', noShow: 0 }, note: '“아이들이 다시 사람 곁으로 오는 걸 기다립니다.”' },
      { id: 'sm2', e: '🌾', n: '사천 농촌 일손돕기', sub: '수확철 집중 · 16명', mem: 16, guide: { name: '조성민', field: 150, since: '3년째 수확철', noShow: 0 }, note: '“농부의 한 계절을 우리 손으로 마무리합니다.”' }
    ],
    stories: [
      { e: '🐕', who: '서포면 보호소', line: '새끼 두 마리가 처음으로 사람 손을 핥았습니다. 겁이 많던 아이들이었어요.', by: '보호소 봉사 · 11월 30일' },
      { e: '🌾', who: '곤명면 농가', line: '수확을 마친 어르신이 “사람 냄새 나서 좋다”고 하시며 손을 잡아 주셨어요.', by: '농촌 일손 · 11월 26일' },
      { e: '🍙', who: '벌말마을', line: '쌀 한 포대가 여섯 식구의 한 달을 바꿨습니다.', by: '물품 나눔 · 11월 25일' }
    ]
  }
};

/* ============ 전국 거점 합치기 ============ */
Object.keys(NATION.regions).forEach(k => { REGIONS[k] = NATION.regions[k]; });
const REGION_IDS = Object.keys(REGIONS);

/* ============ 초기 안전장치 — 기관 담당자 동반 · 검증 공고 ============
   출시 첫 1~2달은 기관(복지관·자원봉사센터·아동센터·복지재단)이 담당자를 붙여
   올린 공고를 먼저 세운다. 개척 방장이 여는 모임은 공공장소·소그룹 안내를 함께
   붙여, 검증되지 않은 자리가 검증된 자리보다 먼저 눈에 띄지 않게 한다. */
const INST_ORG = /복지관|자원봉사센터|아동센터|복지재단/;
Object.keys(REGIONS).forEach(function (rid) {
  const r = REGIONS[rid];
  (r.acts || []).forEach(function (a) {
    if (a && (a.type === 'field' || a.type === 'care') && INST_ORG.test(a.org || '')) {
      a.inst = true; a.staff = '기관 담당자 동반';
    }
  });
  (r.meets || []).forEach(function (m) {
    if (m && /도시락|배식/.test(m.n || '')) { m.inst = true; m.staff = '기관 담당자 동반'; }
  });
});
/* 기관회원이 직접 등록한 일손도 검증 공고로 본다 */
function isInst(a) { return !!(a && (a.inst === true || a.agency)); }
function sortInstFirst(list) {
  return (list || []).slice().sort(function (x, y) { return (isInst(y) ? 1 : 0) - (isInst(x) ? 1 : 0); });
}
function instBadge(a) {
  return isInst(a) ? '<i class="tag inst">🏛️ 기관 담당자 동반 · 검증</i>' : '';
}

/* ============ 계절·명절 자동 캠페인 ============ */
const SEASONS = [
  { id: 'winter', e: '❄️', n: '겨울 · 김장·연탄', period: '12월~2월',
    title: '한 겨울을 나는 가장 작은 방법',
    line: '김장 김치 열 포기, 연탄 300장, 겨울 이불 한 채. 숫자보다 그 방의 온도가 먼저입니다.',
    items: [['김장 김치', '10포기'], ['연탄', '300장'], ['겨울 이불', '8채']],
    goal: '연탄 300장 · 이불 8채', now: '64%', act: '🧣' },
  { id: 'newyear', e: '🧧', n: '명절 · 도시락', period: '설·추석 2주 전',
    title: '명절에 혼자 계신 분께',
    line: '명절 도시락과 차례 음식 나눔. 하루 전에 미리 준비해, 당일에 허둥대지 않습니다.',
    items: [['명절 도시락', '120개'], ['과일 바구니', '40개'], ['말벗 전화', '80통']],
    goal: '도시락 120개 · 과일 40개', now: '41%', act: '🍱' },
  { id: 'spring', e: '🌱', n: '봄 · 새학기', period: '3월',
    title: '새 학기, 빠지지 않는 책가방',
    line: '학용품과 교복, 급식 카드. 아이가 친구 앞에서 부끄럽지 않은 3월을 만듭니다.',
    items: [['학용품 세트', '60개'], ['교복', '20벌'], ['급식 카드', '30장']],
    goal: '학용품 60세트 · 교복 20벌', now: '준비 중', act: '🎒' },
  { id: 'summer', e: '💧', n: '여름 · 생수·선풍기', period: '7~8월',
    title: '폭염 속, 창문 하나 없는 방',
    line: '생수와 선풍기, 그늘막. 가장 더운 오후 두 시간을 견디게 합니다.',
    items: [['생수', '400병'], ['선풍기', '25대'], ['쿨매트', '40장']],
    goal: '생수 400병 · 선풍기 25대', now: '준비 중', act: '🧊' }
];

/* ============ 도착한 감사 답장 (기준 예시) ============ */
const BASE_THANKS = [
  { e: '💌', who: '비산동 김 어르신', org: '서구종합사회복지관', line: '“오늘 도시락이 따뜻했어요. 다음에도 와 주세요.”', by: '도시락 배달 · 11월 28일', kind: '기관 확인' },
  { e: '💌', who: '평리동 네 식구 엄마', org: '서구 희망나눔', line: '“외투 덕분에 아이들이 올겨울 덜 춥습니다. 고맙습니다.”', by: '겨울 외투 나눔 · 11월 26일', kind: '기관 확인' }
];

/* ============ 기업·동호회 ESG 챌린지 ============ */
const ESG_TEAMS = [
  { id: 't1', n: '푸른마을 새벽조', e: '🛒', mem: 12, h: 86, th: 120, f: 124, tf: 200 },
  { id: 't2', n: '서구 러닝크루', e: '🏃', mem: 9, h: 104, th: 120, f: 86, tf: 150 },
  { id: 't3', n: '비산동 엄마모임', e: '🧺', mem: 7, h: 42, th: 80, f: 64, tf: 100 }
];

/* ============ 안전 원칙 ============ */
const SAFETY = [
  '연령 제한은 없습니다. 누구나 참여할 수 있고, 모든 참여자는 진심 서약과 신원 확인을 거칩니다.',
  '단독 가정방문은 하지 않습니다. 현장은 기관 담당자 또는 3~4인 이상 동행으로만 진행합니다.',
  '2인 동행은 동성 2인만 허용합니다. 이성 2인 단독 매칭·동행은 불가합니다.',
  '1365 봉사자 상해보험 안내가 매칭 완료 시 자동으로 표시됩니다(체험).',
  '귀가 확인: 현장 종료 후 30분 안에 알림이 오고, 응답이 없으면 인솔자에게 전달됩니다.'
];

/* ============ 개척 방장 서약 ============ */
const PIONEER_VOWS = [
  { t: '90일 동안 현장에 네 번 서겠습니다', d: '빈 동네의 첫 자리는 약속을 지킨 사람이 엽니다.' },
  { t: '한 달에 한 번은 직접 일정을 열겠습니다', d: '모임을 만들어 놓고 떠나지 않겠습니다.' },
  { t: '동네 기관에 먼저 인사하고 허락을 받겠습니다', d: '우리 동네의 자리를 함부로 정하지 않겠습니다.' }
];

const CAT = [
  { id: 'v', e: '🟢', n: '봉사' },
  { id: 'd', e: '🔵', n: '후원처' },
  { id: 'm', e: '🟡', n: '무료급식' },
  { id: 'u', e: '🟠', n: '긴급도움' },
  { id: 'g', e: '❤️', n: '모임' }
];

const CATNOTE = {
  v: '기관의 안내를 따르고, 사진은 허락받은 것만 남깁니다.',
  d: '후원은 단체의 공식 페이지에서 직접 합니다. 「가치온」은 결제도 후원금도 받지 않습니다.',
  m: '배식은 어르신의 속도에 맞춥니다. 서두르지 않습니다.',
  u: '현장의 안전이 먼저입니다. 무리하지 말고 담당자와 함께 움직입니다.',
  g: '모임은 봉사 목적만 엽니다. 만남의 장이 아닙니다.'
};

const FILTERS = [
  { id: 'all', n: '전체' },
  { id: 'inst', n: '🏛️ 기관 검증' },
  { id: 'field', n: '현장 봉사' },
  { id: 'care', n: '돌봄·동행' },
  { id: 'talent', n: '재능 나눔' },
  { id: 'min', n: '10분' },
  { id: 'give', n: '후원 안내' },
  { id: 'item', n: '물품' }
];

/* ============ 상태 ============ */
let view = 'home';
let matching = false;
let pendingPhoto = '';
let pendingRv = '';
let pendingMin = 60;
let lastStories = [];

const regionId = () => (REGIONS[S.get('gachi.region', 'daegu')] ? S.get('gachi.region', 'daegu') : 'daegu');
const R = () => REGIONS[regionId()];

/* ============ 동네(동·읍·면) 2단계 구분 ============ */
function dongsOf(regId) {
  const r = regId ? REGIONS[regId] : R();
  return (r && Object.prototype.toString.call(r.dongs) === '[object Array]') ? r.dongs : [];
}
function dongId() {
  const d = S.get('gachi.dong', 'all');
  return (d && dongsOf().indexOf(d) >= 0) ? d : 'all';
}
function dongOf(a) { return (a && a.dong) ? a.dong : ''; }
/* 동네를 고르면 그 동네 공고만 남긴다. 온라인 나눔(dong 없음)은 어느 동네에서나 보인다. */
function inDong(a) {
  const d = dongId();
  return d === 'all' || !dongOf(a) || dongOf(a) === d;
}
function localShortName() { return dongId() === 'all' ? R().short : R().short + ' ' + dongId(); }
function localName() { return (townZoneOn() && myTown()) ? townName() : localShortName(); }

/* ============================================================
   내 동네 — 전국 어느 동네에 살아도 홈 1면은 내가 사는 동네부터
   · gachi.myTown  { sido, sigungu, dong, regionName, gps, hub, near }
   · gachi.townZone  내 동네가 거점(10곳)의 동네 목록에 없을 때 = 거점 전 동네
   ============================================================ */
function normName(s) { return String(s || '').replace(/\s+/g, ''); }
function sidoShort(s) {
  const t = normName(s);
  if (!t) return '';
  for (let i = 0; i < NATION.sido.length; i++) if (normName(NATION.sido[i].n) === t) return NATION.sido[i].n;
  for (let i = 0; i < NATION.sido.length; i++) if (t.indexOf(normName(NATION.sido[i].n)) === 0) return NATION.sido[i].n;
  return '';
}
function myTown() { const t = S.get('gachi.myTown', null); return (t && t.dong) ? t : null; }
function townZoneOn() { return !!S.get('gachi.townZone', false) && !!myTown(); }
function townName(t) {
  const x = t || myTown();
  if (!x) return localShortName();
  const region = String(x.regionName || ((x.sido ? x.sido + ' ' : '') + (x.sigungu || ''))).trim();
  return (region + ' ' + x.dong).trim();
}
function townKeyOf(t) {
  const x = t || myTown() || {};
  return normName((x.sido || '') + (x.sigungu || '') + (x.dong || '')) || 'town';
}
/* 이 동네가 속한 거점(시·군·구) — 없으면 null */
function hubOfTown(t) {
  if (!t) return null;
  const sido = sidoShort(t.sido);
  const sig = normName(t.sigungu);
  if (!sig) return null;
  for (let i = 0; i < REGION_IDS.length; i++) {
    const k = REGION_IDS[i], parts = String(REGIONS[k].name).split(/\s+/);
    const rsido = sidoShort(parts[0]) || parts[0];
    const rrest = normName(parts.slice(1).join(' '));
    if (sido && rsido !== sido) continue;
    if (sig === rrest || sig.endsWith(rrest) || rrest.endsWith(sig)) return k;
  }
  return null;
}
/* 거점이 없는 동네는 가까운 거점을 인접 거점으로 안내한다 */
function nearHubOf(t) {
  const h = hubOfTown(t);
  if (h) return { id: h, note: '같은 시·군·구 안', same: true };
  const sid = (t && t.sido) || '';
  const id = NATION.sidoNear[sid] || 'daegu';
  return { id: REGIONS[id] ? id : 'daegu', note: NATION.sidoNote[sid] || '차로 1시간', same: false };
}
function townOrgTail(t, tail) {
  const x = t || myTown() || {};
  const last = String(x.sigungu || '').split(/\s+/).pop() || '';
  const base = last.replace(/(특별시|광역시|특별자치시|특별자치도|시|군|구)$/, '') || last || '우리';
  return base + (tail || '');
}
/* 내 동네 저장 + 그 동네가 1면 기본이 되게 지역·동네 상태를 함께 맞춘다 */
function applyMyTown(t) {
  if (!t || !t.dong) return false;
  const sid = sidoShort(t.sido) || t.sido || '';
  let sig = String(t.sigungu || '').trim();
  if (!sig) return false;
  if (!sid) { const hit = TOWN_INDEX.find(function (x) { return normName(x.sigungu) === normName(sig); }); if (hit) t = Object.assign({}, t, { sido: hit.sido }); }
  const town = { sido: sidoShort(t.sido) || t.sido || '', sigungu: sig, dong: String(t.dong).trim() };
  const hub = hubOfTown(town);
  const near = nearHubOf(town);
  const inHub = !!(hub && dongsOf(hub).indexOf(town.dong) >= 0);
  const rec = {
    sido: town.sido, sigungu: town.sigungu, dong: town.dong,
    regionName: String(t.regionName || ((town.sido ? town.sido + ' ' : '') + town.sigungu)).trim(),
    gps: !!t.gps, free: !!t.free,
    hub: hub || null, near: hub ? null : near.id,
    note: hub ? (inHub ? '거점 동네' : '거점 인접 동네') : (near.note || ''),
    at: Date.now()
  };
  S.set('gachi.myTown', rec);
  S.set('gachi.region', hub || near.id);
  S.set('gachi.dong', inHub ? rec.dong : 'all');
  S.set('gachi.townZone', !inHub);
  return true;
}
function clearMyTown() { S.set('gachi.myTown', null); S.set('gachi.townZone', false); }
/* 지금 1면이 내 동네인가 */
function isMyTownHere() {
  const t = myTown(); if (!t) return false;
  if (townZoneOn()) return true;
  return hubOfTown(t) === regionId() && dongId() === t.dong;
}
function townChipLabel() {
  const t = myTown();
  if (!t) return '내 동네';
  return t.dong;
}

/* ---------- 검색 · 자유 입력 ---------- */
function townSuggest(q, n) {
  const raw = String(q || '').trim();
  const s = normName(raw);
  if (!s) return TOWN_INDEX.filter(function (x) {
    return (x.dong === '하단동') || (x.dong === '역삼동') || (x.dong === '정자동') || (x.dong === '상인동') || (x.dong === '수완동') || (x.dong === '대정읍');
  }).slice(0, n || 8);
  const tokens = raw.split(/\s+/).map(normName).filter(Boolean);
  const hits = [];
  TOWN_INDEX.forEach(function (x) {
    const full = normName(x.sido + x.sigungu + x.dong);
    const guDong = normName(x.sigungu + x.dong);
    const dong = normName(x.dong), gu = normName(x.sigungu);
    const allIn = tokens.every(function (t) { return full.indexOf(t) >= 0; });
    let sc = -1;
    if (full === s) sc = 0;
    else if (dong === s) sc = 1;
    else if (allIn && tokens.length >= 2) sc = 2;
    else if (guDong.indexOf(s) === 0) sc = 3;
    else if (dong.indexOf(s) === 0) sc = 4;
    else if (gu.indexOf(s) === 0) sc = 5;
    else if (full.indexOf(s) === 0) sc = 6;
    else if (gu.indexOf(s) >= 0 || full.indexOf(s) >= 0) sc = 7;
    if (sc >= 0) hits.push({ x: x, sc: sc });
  });
  hits.sort(function (a, b) { return a.sc - b.sc; });
  return hits.slice(0, n || 8).map(function (o) { return o.x; });
}
/* '시·군·구 + 동·읍·면' 자유 입력 해석 (목록에 없는 동네) */
function parseTown(q) {
  const raw = String(q || '').trim();
  if (!raw) return null;
  const t = raw.split(/\s+/).filter(Boolean);
  let sido = '', sigungu = '', dong = '';
  if (t.length >= 3) { sido = t[0]; sigungu = t.slice(1, t.length - 1).join(' '); dong = t[t.length - 1]; }
  else if (t.length === 2) { sigungu = t[0]; dong = t[1]; }
  else { dong = t[0]; }
  if (!sigungu || !/(동|읍|면|가|리)$/.test(dong)) return null;
  const sid = sidoShort(sido);
  if (sido && !sid) return null;
  let s = sid;
  if (!s) { const hit = TOWN_INDEX.find(function (x) { return normName(x.sigungu) === normName(sigungu); }); if (hit) s = hit.sido; }
  return { sido: s, sigungu: sigungu, dong: dong, regionName: ((s ? s + ' ' : '') + sigungu).trim(), free: true };
}
function townListHtml(q) {
  const list = townSuggest(q, 8);
  const rows = list.map(function (x) {
    const hub = hubOfTown(x);
    const tag = hub
      ? (dongsOf(hub).indexOf(x.dong) >= 0 ? '거점' : '거점 인접')
      : '거점 전 · 인접 ' + REGIONS[nearHubOf(x).id].short;
    return `<button class="trow ${hub ? 'hub' : ''}" data-act="town-set" data-sido="${esc(x.sido)}" data-sigungu="${esc(x.sigungu)}" data-dong="${esc(x.dong)}" data-region="${esc(x.regionName)}">
      <span class="trs">${esc(x.sido)} ${esc(x.sigungu)}</span><b>${esc(x.dong)}</b><i>${esc(tag)}</i></button>`;
  }).join('');
  const p = parseTown(q);
  const dup = p && list.some(function (x) { return normName(x.sido + x.sigungu) === normName((p.sido || '') + p.sigungu) && normName(x.dong) === normName(p.dong); });
  const free = (p && !dup)
    ? `<button class="trow free" data-act="town-free" data-q="${esc(String(q).trim())}"><span class="trs">목록에 없어도</span><b>${esc(p.regionName + ' ' + p.dong)}</b><i>직접 입력</i></button>`
    : '';
  if (!rows && !free) {
    return `<div class="tempty">‘${esc(q)}’에 맞는 동네를 찾지 못했습니다.<br>‘시·군·구 + 동·읍·면’으로 적어 주세요. 예: 부산 사하구 하단동</div>`;
  }
  return `<div class="tlist">${free}${rows}</div>`;
}

/* ---------- 홈 1면: 내 동네 바꾸기 시트 ---------- */
function openTownSheet() {
  const t = myTown();
  const cur = t ? townName(t) : localShortName();
  const tag = !t ? '지금 1면' : (t.hub ? (townZoneOn() ? '거점 인접 동네' : '거점 동네') : '거점 전 동네 · 인접 ' + REGIONS[t.near || 'daegu'].short);
  const raw = S.get('gachi.townQ', '') || '';
  openSheet(`<h3>📍 내 동네 바꾸기</h3>
    <div class="sub">전국 어느 동네에 살아도, 홈 1면은 <b>내가 사는 동네</b>부터 시작합니다.<br>시·군·구 + 동·읍·면을 검색하거나 직접 입력하세요.</div>
    <div class="tnow"><span>${esc(tag)}</span><b>${esc(cur)}</b><i>${townZoneOn() ? '거점 전 동네' : '거점 기준'}</i></div>
    <div class="tsearch">
      <input id="townq" type="search" autocomplete="off" value="${esc(raw)}" placeholder="예: 부산 사하구 하단동">
      <button class="tbtn" data-act="town-search">검색</button>
    </div>
    <button class="btn ghost wide tgb" data-act="town-gps" data-i="0">📍 내 위치로 자동 설정 (GPS)</button>
    <div id="townlist">${townListHtml(raw)}</div>
    <div class="tquick">
      <span>자주 찾는 동네</span>
      ${TOWN_INDEX.filter(function (x) { return ['하단동', '역삼동', '정자동', '상인동', '수완동', '대정읍'].indexOf(x.dong) >= 0; }).map(function (x) {
        return `<button class="tq" data-act="town-set" data-sido="${esc(x.sido)}" data-sigungu="${esc(x.sigungu)}" data-dong="${esc(x.dong)}" data-region="${esc(x.regionName)}">${esc(x.dong)}</button>`;
      }).join('')}
    </div>
    ${t ? `<button class="btn ghost wide" style="margin-top:9px" data-act="town-clear">내 동네 설정 지우기</button>` : ''}
    <div class="note">체험용입니다. GPS는 시뮬레이션이고 실제 위치를 읽지 않습니다.<br>목록에 없는 동네도 ‘시·군·구 + 동·읍·면’으로 직접 입력하면 그 동네가 1면이 됩니다.</div>`);
}

/* ---------- GPS 내 위치 시뮬레이션 ---------- */
const GPS_DEMO = [
  { sido: '부산', sigungu: '사하구', dong: '하단동', acc: '±35m', note: '낙동강 하구, 하단역 인근' },
  { sido: '경기', sigungu: '성남시 분당구', dong: '정자동', acc: '±25m', note: '정자일로 사거리 인근' },
  { sido: '대구', sigungu: '달서구', dong: '상인동', acc: '±40m', note: '상인역 인근' },
  { sido: '서울', sigungu: '강남구', dong: '역삼동', acc: '±20m', note: '역삼역 인근' }
];
function gpsDemo(i) { return GPS_DEMO[((i || 0) % GPS_DEMO.length + GPS_DEMO.length) % GPS_DEMO.length]; }
function openGpsSheet(i) {
  const g = gpsDemo(i || 0);
  openSheet(`<h3>📍 내 위치로 자동 설정 <span class="pill-demo">체험</span></h3>
    <div class="sub">위치를 확인해 가장 가까운 행정동을 내 동네로 제안합니다.<br>실제 위치 권한은 동의한 때만, 이 버튼을 눌렀을 때만 확인합니다.</div>
    <div class="gpsbox">
      <div class="gpsring">📡</div>
      <div class="gpsb"><b>${esc(g.sido)} ${esc(g.sigungu)} ${esc(g.dong)}</b><span>${esc(g.note)} · 정확도 ${esc(g.acc)} · 방금 확인</span></div>
    </div>
    <button class="btn wide" style="margin-top:12px" data-act="town-gps-set" data-i="${(i || 0) % GPS_DEMO.length}">이 동네를 내 동네로</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="town-gps" data-i="${((i || 0) + 1) % GPS_DEMO.length}">다시 찾기</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="town">직접 검색할게요</button>
    <div class="note">체험용 GPS 시뮬레이션입니다. 실제 좌표를 읽지 않고, 위치는 저장하지 않습니다(동네 이름만 저장).</div>`);
}

/* ---------- 거점 전 동네 — 비지 않는 1면 (1365·VMS 자동 매칭 + 온라인·1인 봉사) ---------- */
function townActs(t) {
  if (!townZoneOn()) return [];
  const x = t || myTown(); if (!x) return [];
  const d = x.dong, k = townKeyOf(x), h = hashNum(k);
  const cap = 4 + (h % 5), joined = Math.max(1, cap - 1 - (h % 3));
  const orgA = townOrgTail(x, '노인복지관'), orgB = townOrgTail(x, '종합사회복지관'), orgC = townOrgTail(x, '자원봉사센터');
  return [
    { id: 'tw-' + k + '-1', dong: d, e: '🍱', type: 'field', src: '1365', gen: true, ttl: d + ' 홀몸 어르신 도시락 배달', org: orgA, when: '오늘 11:00', dur: '2시간', place: d + ' 일대', dist: '0.9km', cap: cap, joined: joined, pts: 20, tags: ['곁', '동행'],
      tale: '문을 열면 “또 왔어?” 하고 먼저 웃으시는 분이 계십니다. 오늘 이 동네에서 그 문을 두드릴 사람을 기다립니다.',
      need: '계단을 오르실 수 있는 분' },
    { id: 'tw-' + k + '-2', dong: d, e: '♻️', type: 'field', gen: true, src: '1365', ttl: d + ' 저녁 줍깅 10분', org: orgC, when: '오늘 18:30', dur: '10분', place: d + ' 큰길', dist: '0.4km', cap: 20 + (h % 10), joined: 6 + (h % 8), pts: 2, tags: ['시간', '곁'],
      tale: '퇴근길 십 분, 집 앞 골목을 한 번 훑는 일. 그 십 분이 내일 걷는 길을 조금 다르게 만듭니다.',
      need: '편한 신발 한 켤레' },
    { id: 'tw-' + k + '-3', dong: d, e: '📚', type: 'care', gen: true, src: 'VMS', ttl: d + ' 아동센터 학습 멘토', org: orgB, when: '내일 17:00', dur: '1시간 30분', place: d, dist: '1.2km', cap: 4, joined: 2, pts: 15, tags: ['곁'],
      tale: '숙제 한 장을 같이 넘기는 시간. 아이는 점수보다 기다려 주는 어른을 오래 기억합니다.',
      need: '조용히 앉아 있어 줄 수 있는 분' },
    { id: 'tw-' + k + '-4', dong: d, e: '🧺', type: 'care', gen: true, src: 'VMS', ttl: d + ' 어르신 장보기 동행', org: orgB, when: '내일 14:00', dur: '1시간', place: d + ' 시장', dist: '1.6km', cap: 3, joined: 1, pts: 10, tags: ['곁'],
      tale: '장바구니를 대신 들어 드리는 삼십 분. 시장 골목에서 나눈 이야기가 그분의 한 주를 채웁니다.',
      need: '천천히 걸어 주실 분' }
  ];
}
function townUrgent(t) {
  if (!townZoneOn()) return [];
  const x = t || myTown(); if (!x) return [];
  const d = x.dong, k = townKeyOf(x), h = hashNum(k + 'u');
  return [
    { id: 'tw-' + k + '-u1', dong: d, gen: true, e: '🔥', ttl: d + ' 독거 어르신 보일러 점검', org: townOrgTail(x, '긴급지원팀'), left: '오늘 18:00 마감', need: '2명 더 필요', pts: 20,
      tale: '밤 기온이 영하입니다. 보일러 한 대가 이 집의 겨울을 정합니다.' },
    { id: 'tw-' + k + '-u2', dong: d, gen: true, e: '📦', ttl: (h % 2 ? '한부모 가정 이사 도움' : '쪽방 어르신 연탄 나르기'), org: townOrgTail(x, '희망나눔'), left: (h % 2 ? '내일 오전' : '오늘 17:00 마감'), need: (h % 2 ? '3명 더 필요' : '2명 더 필요'), pts: (h % 2 ? 15 : 20),
      tale: '손 두세 명이면 점심 전에 끝나는 일입니다. 오늘 그 손이 모자랍니다.' }
  ];
}
/* 거점 전 동네에서도 열리는 온라인 나눔 · 1인 봉사 (지리와 상관없이 오늘 할 수 있는 것) */
function townOnlineActs(t) {
  if (!townZoneOn()) return [];
  const x = t || myTown(); if (!x) return [];
  const d = x.dong, k = townKeyOf(x);
  return [
    { id: 'tw-' + k + '-o1', dong: '', e: '💛', type: 'give', gen: true, src: '온라인', ttl: '우리 동네 한 끼 · 공식 후원', org: '사회복지공동모금회(사랑의열매)', when: '상시', dur: '앱 밖', place: 'chest.or.kr', dist: '—', cap: 0, joined: 0, pts: 0, url: 'https://www.chest.or.kr', tags: ['후원'] },
    { id: 'tw-' + k + '-s1', dong: d, e: '♻️', type: 'field', gen: true, src: '1인', solo: true, ttl: d + ' 1인 줍깅 10분', org: '같이 1인 봉사', when: '오늘 언제든', dur: '10분', place: d + ' 골목', dist: '내 동네', cap: 0, joined: 0, pts: 2, tags: ['시간', '1인'] },
    { id: 'tw-' + k + '-s2', dong: '', e: '🔤', type: 'care', gen: true, src: '1인', solo: true, ttl: '재택 점자·번역 봉사', org: '같이 1인 봉사', when: '상시 참여', dur: '60분', place: '재택', dist: '—', cap: 0, joined: 0, pts: 8, tags: ['재능', '1인'] },
    { id: 'tw-' + k + '-s3', dong: '', e: '☎️', type: 'care', gen: true, src: '1인', solo: true, ttl: '말벗 전화 20분', org: '같이 1인 봉사', when: '상시 참여', dur: '20분', place: '전화', dist: '—', cap: 0, joined: 0, pts: 5, tags: ['재능', '곁'] }
  ];
}
/* 거점 전 동네에 실제로 남겨진 후기만 (예시 후기는 세지 않는다) */
function townOwnReviews(limit) {
  const out = [];
  if (!townZoneOn()) return out;
  townActs().concat(townOnlineActs()).forEach(function (a) {
    if (a.type === 'give' || a.type === 'item') return;
    const saved = S.get('gachi.review.' + regionId() + ':' + a.id, null);
    if (!saved) return;
    saved.forEach(function (r) { out.push({ r: r, a: a, reg: townName(), region: regionId(), mine: true }); });
  });
  return out.slice(0, limit || 3);
}
/* 가까운 거점의 후기 — 거점 전 동네 1면을 비우지 않기 위한 인접 거점 기록 */
function nearFrontReviews(limit) {
  const out = [];
  const reg = REGIONS[regionId()];
  if (!reg) return out;
  (reg.acts || []).forEach(function (a) {
    if (a.type === 'give' || a.type === 'item') return;
    reviewsIn(regionId(), a.id).forEach(function (r) { out.push({ r: r, a: a, reg: reg.short, region: regionId(), near: true }); });
  });
  return pickUnique(out, limit || 2);
}
const filterId = () => S.get('gachi.filter', 'all');
const catId = () => S.get('gachi.cat', 'v');
const joinKey = id => 'gachi.join.' + regionId() + ':' + id;
const doneKey = id => 'gachi.done.' + regionId() + ':' + id;
const recKey = id => 'gachi.rec.' + regionId() + ':' + id;

/* ============ 공통 계산 ============ */
function hashNum(s) {
  let h = 7;
  const t = String(s || '');
  for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 99991;
  return h;
}
function stageOf(n) { return NATION.stages.find(s => s.n === n) || NATION.stages[0]; }

/* ============ 생활 재능 봉사 (지역별 생성) ============ */
function talentActs() {
  const r = R();
  const org = (r.places[0] || {}).n || r.name;
  const d0 = dongsOf()[0] || '';
  return [
    { id: 'tal-' + r.id + '-1', dong: d0, e: '📱', type: 'field', talent: true, ttl: '어르신 스마트폰 알려드리기', org: org, when: '내일 14:00', dur: '1시간', place: r.short + ' 경로당', dist: '0.8km', cap: 3, joined: 1, pts: 10, tags: ['재능', '곁'],
      tale: '큰 글씨 하나, 사진 한 장 보내는 법 하나. 어르신께는 그것이 세상과 이어지는 문입니다.',
      need: '스마트폰 기본 기능을 아는 분' },
    { id: 'tal-' + r.id + '-2', dong: d0, e: '🔧', type: 'field', talent: true, ttl: '형광등·전구 교체 도움', org: org, when: '오늘 16:00', dur: '30분', place: r.short + ' 쪽방 일대', dist: '1.1km', cap: 2, joined: 1, pts: 5, tags: ['재능', '시간'],
      tale: '높은 곳에 손이 닿지 않아 몇 달을 어둡게 지내신 분이 있습니다. 사다리 하나면 끝나는 일입니다.',
      need: '사다리와 손 하나' },
    { id: 'tal-' + r.id + '-3', dong: '', e: '☎️', type: 'care', talent: true, ttl: '말벗 전화 20분', org: org, when: '상시 참여', dur: '20분', place: '전화', dist: '—', cap: 0, joined: 0, pts: 5, tags: ['재능', '곁'],
      tale: '“여보세요” 한마디에 목소리가 밝아지는 분이 계십니다. 오늘 스무 분이면 충분합니다.',
      need: '조용히 들어 줄 수 있는 분' },
    { id: 'tal-' + r.id + '-4', dong: d0, e: '✂️', type: 'field', talent: true, ttl: '찾아가는 이발 재능기부', org: org, when: '토 10:00', dur: '2시간', place: r.short + ' 복지관', dist: '1.4km', cap: 3, joined: 1, pts: 20, tags: ['재능', '곁'],
      tale: '거울을 보시고 “이제 사람 같다” 하시며 웃으십니다. 머리카락보다 마음이 먼저 가벼워집니다.',
      need: '이발 재능이 있는 분' }
  ];
}

/* ============ 기관이 직접 올린 일손 ============ */
function agencyActs() {
  return S.keys('gachi.agency.').map(k => S.get(k, {})).filter(a => a && a.region === regionId() && a.id);
}

function findAct(id) {
  const r = R();
  return r.acts.concat(r.urgent).concat(talentActs()).concat(agencyActs())
    .concat(townActs()).concat(townUrgent()).concat(townOnlineActs())
    .find(a => a.id === id) || null;
}
function kindOf(a) {
  if (a.type === 'give') return 'give';
  if (a.type === 'item') return 'item';
  return 'vol';
}
function isField(a) { return a.type === 'field' || a.type === 'care'; }

/* ============ 1365·VMS 경력 이관 ============ */
function careerState() { return S.get('gachi.career', null); }
function importCareer() {
  if (careerState()) return false;
  S.set('gachi.career', { at: Date.now(), hours: 30, source: '1365 자원봉사포털 24시간 + VMS 6시간', demo: true });
  addRec('career', 700, { src: 'career', min: 1800, ttl: '1365·VMS 경력 이관', e: '🪪', verified: true });
  return true;
}

/* ============ 빈 동네 1호 개척 방장 ============ */
function pioneerOf() { return S.get('gachi.pioneer.' + regionId(), null); }
function becomePioneer(name) {
  if (pioneerOf()) return false;
  S.set('gachi.pioneer.' + regionId(), { at: Date.now(), name: name || BASE.name, done: 0, until: Date.now() + 90 * 86400000 });
  S.set('gachi.mymeet.' + Date.now().toString(36), {
    n: R().short + ' 1호 개척 모임', purpose: '동네 수요처 발굴 · 현장 봉사', cap: '20',
    at: Date.now(), e: '🌱', provisional: true, region: regionId()
  });
  return true;
}

/* ============ QR·GPS 출석 ============ */
function qrKey(id) { return 'gachi.qr.' + regionId() + ':' + id; }
function qrOf(id) { return S.get(qrKey(id), null); }
function checkIn(id) {
  if (qrOf(id)) return false;
  S.set(qrKey(id), { at: Date.now(), method: 'QR + GPS 교차', dist: '12m' });
  return true;
}
function qrHtml(code) {
  let seed = hashNum(code) + 11;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  let out = '';
  for (let y = 0; y < 21; y++) {
    for (let x = 0; x < 21; x++) {
      const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      let on;
      if (finder) {
        const fx = x < 7 ? x : x - 14, fy = y < 7 ? y : y - 14;
        const ring = (fx === 0 || fx === 6 || fy === 0 || fy === 6);
        on = ring || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4);
      } else { on = rnd() > 0.55; }
      out += '<i class="' + (on ? 'on' : '') + '"></i>';
    }
  }
  return '<div class="qrbox">' + out + '</div>';
}

/* ============ 투명 활동 원장 (0원 · 금액 없이 사람·시간·물품·기록만) ============ */
function ledgerKey(id) { return 'gachi.ledger.' + regionId() + ':' + id; }
function ledgerBase(a) {
  const h = hashNum(regionId() + ':' + a.id);
  const people = a.cap ? Math.max(1, Math.min(a.cap + 2, (a.joined || 0) + 3)) : 4;
  const itemCount = a.type === 'item' ? 6 + (h % 9) : (a.type === 'give' ? 0 : 4 + (h % 7));
  const itemLabel = a.type === 'item' ? '물품 접수' : (a.type === 'give' ? '후원 안내(앱 밖)' : '간식·생수');
  const supplies = a.type === 'give'
    ? [{ n: '앱 밖 공식 페이지에서 직접 후원 — 「가치온」이 받지 않음', qty: '0건' }]
    : [
      { n: '생수·간식 (현장 인원)', qty: (24 + (h % 4) * 3) + '개' },
      { n: '장갑·마스크·쓰레기봉투', qty: (18 + (h % 3) * 2) + '개' },
      { n: '이동 지원 (기관 차량)', qty: '2회' }
    ];
  const records = 3 + (h % 5);
  return { people, itemCount, itemLabel, supplies, records };
}
function ledgerState(id) {
  const st = S.get(ledgerKey(id), null);
  if (!st) return { extra: 0, moves: [] };
  return { extra: st.extra || 0, moves: st.moves || [] };
}
function ledgerView(id) {
  const a = findAct(id);
  if (!a) return null;
  const b = ledgerBase(a);
  const st = ledgerState(id);
  const records = b.records + st.extra;
  return { a, b, st, records, moved: st.moves.length };
}
/* 기록 한 줄 보태기 — 금액이 아니라 기록이 쌓입니다 */
function ledgerAdd(id, n) {
  const st = ledgerState(id);
  st.extra += Math.max(1, Number(n) || 1);
  S.set(ledgerKey(id), st);
  return st.extra;
}
/* 기관 기록 보관함으로 전달 */
function ledgerMove(id) {
  const v = ledgerView(id);
  if (!v) return false;
  const st = ledgerState(id);
  st.moves.push({ at: Date.now(), to: v.a.org + ' 기록 보관함', records: v.records });
  S.set(ledgerKey(id), st);
  return st.moves.length;
}


/* ============ 공식 후원 페이지로 보내기 (앱 결제 0원) ============ */
function openGive(id) {
  const a = findAct(id);
  if (!a || a.type !== 'give') return;
  const org = a.org || '';
  const p = givePages().filter(function (x) { return org.indexOf(x.n) >= 0 || x.n.indexOf(org) >= 0 || (a.url && x.url === a.url); })[0] || givePageOf(org);
  openSheet(`<h3>💛 ${esc(a.ttl)}</h3>
    <div class="sub">${esc(a.org)} · 후원은 <b>앱 밖</b> 공식 페이지에서 직접 합니다.<br>「가치온」은 결제도 후원금도 받지 않습니다.</div>
    <div class="cleanrows" style="margin-top:14px">
      <div class="clrow"><b>앱이 받는 돈</b><span>0원 — 수수료·예치금·포인트 판매가 없습니다</span></div>
      <div class="clrow"><b>영수증</b><span>후원한 단체가 발급합니다. 앱은 영수증을 만들거나 보관하지 않습니다.</span></div>
      <div class="clrow keep"><b>가는 길</b><span>${esc(p.n)} 공식 페이지 · ${esc(p.host)}</span></div>
    </div>
    <a class="btn wide" style="margin-top:14px;text-align:center;display:block;padding:14px" href="${p.url}">${esc(p.host)} 공식 페이지 열기 →</a>
    <button class="btn ghost wide" style="margin-top:8px" data-act="givecert">🤍 외부 후원했다면 인증 표시 남기기 (선택 · 금액 없음)</button>
    <div class="vownote">🌿 후원은 곁을 대신하지 않습니다<br><span>배지·등급·방장 자리는 오직 현장 시간으로만 자랍니다. 후원으로는 1점도 오르지 않습니다.</span></div>
    <div class="note">링크는 각 단체의 공식 홈페이지입니다. 체험용 데모이며 실제 결제는 앱에서 일어나지 않습니다.</div>`);
}

/* ============ 광고 자리 — 1단계(심사 기간)에는 노출하지 않습니다 ============ */
function adSlot(label) {
  /* 공모전·창업지원 심사 기간에는 광고를 넣지 않는다.
     정식 정착 후 지역 소상공인·착한 기업 배너로 되살린다. */
  return '';
}

/* ============ 감사 답장 ============ */
function thanksList() {
  const mine = recList().filter(r => r && r.thanks).sort((a, b) => (b.at || 0) - (a.at || 0)).map(r => ({
    e: '💌', who: r.thanksFrom || (r.org + ' 담당자'), org: r.org, line: r.thanks,
    by: (r.ttl || '현장 기록') + ' · ' + dateStr(r.at), kind: '현장 기록 확인', mine: true
  }));
  return mine.concat(BASE_THANKS);
}
function thanksFor(a) {
  const lines = a.type === 'item'
    ? ['물품이 잘 도착했습니다. 받으신 분이 한참을 만지작거리셨어요.', '보내 주신 물건, 필요한 분께 그날 바로 전달했습니다.']
    : a.type === 'give'
      ? ['공식 페이지에서 보내 주신 마음, 오늘 도시락으로 바뀌었습니다. 고맙습니다.', '한 끼가 되었습니다. 그 끼니를 기억하겠습니다.']
      : ['현장에서 건넨 인사 한마디가 오래 남았다고 하십니다.', '“또 와 달라”는 말을 전해 달라고 하셨어요. 다음에 또 뵙겠습니다.'];
  return lines[hashNum(a.id) % lines.length];
}

/* ============ ESG 챌린지 ============ */
function esgState() { const s = S.get('gachi.esg', null); return s || { team: null, h: 0, f: 0 }; }
function esgJoin(teamId) {
  const st = esgState();
  st.team = st.team === teamId ? null : teamId;
  S.set('gachi.esg', st);
  return st.team;
}
function esgAdd(kind) {
  const st = esgState();
  if (!st.team) return false;
  if (kind === 'f') st.f += 10; else st.h += 1;
  S.set('gachi.esg', st);
  return true;
}

/* ============ 후원 · 공식 페이지 (앱은 돈을 받지 않습니다) ============ */
function givePages() { return NATION.mou; }
function givePageOf(org) {
  const p = givePages().filter(function (x) { return (org || '').indexOf(x.n) >= 0 || x.n.indexOf(org || '') >= 0; })[0];
  return p || givePages()[0];
}

/* ============ 리마인더 ============ */
function remindersOf(id) {
  return S.get('gachi.remind.' + regionId() + ':' + id, { d1: true, h1: true, home: true });
}
function reminderToggle(id, key) {
  const r = remindersOf(id);
  r[key] = !r[key];
  S.set('gachi.remind.' + regionId() + ':' + id, r);
  return r;
}

/* ============ 매칭 안전 규칙 ============ */
function matchRule(list, meSame) {
  const arr = list || [];
  if (arr.length >= 3) return { ok: true, why: arr.length + '인 소그룹 동행' };
  if (arr.length === 2) {
    const a = arr[0].g, b = arr[1].g;
    if (a === 'ME' || b === 'ME') {
      if (meSame === false) return { ok: false, why: '이성 2인 단독 매칭은 불가합니다' };
      return { ok: true, why: '동성 2인 동행' };
    }
    if (a && b && a !== b) return { ok: false, why: '이성 2인 단독 매칭은 불가합니다' };
    return { ok: true, why: '동성 2인 동행' };
  }
  return { ok: false, why: '2인 미만은 매칭하지 않습니다' };
}

/* ============ 포인트 · 등급 ============ */
function earned() { let t = 0; S.keys('gachi.rec.').forEach(k => { t += (S.get(k, {}) || {}).pts || 0; }); return t; }
function spent() { let t = 0; S.keys('gachi.spend.').forEach(k => { t += (S.get(k, {}) || {}).pts || 0; }); return t; }
function points() { return Math.max(0, BASE.pts + earned() - spent()); }

function recList() {
  return S.keys('gachi.rec.').map(k => S.get(k, {})).filter(Boolean);
}
function fieldHours() {
  let h = BASE.stats.fieldHours;
  recList().forEach(r => { if (r && r.min) h += r.min / 60; });
  return Math.round(h * 10) / 10;
}
function levelOf(p, h) {
  const pp = (p == null) ? points() : p;
  const hh = (h == null) ? fieldHours() : h;
  let cur = LEVELS[0];
  for (const l of LEVELS) { if (pp >= l.min && hh >= l.fh) cur = l; }
  return cur;
}
function nextLevel(lv) { return LEVELS.find(l => l.lv === lv.lv + 1) || null; }

function addRec(kind, pts, extra) {
  const key = 'gachi.rec.' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  S.set(key, Object.assign({ kind: kind, pts: pts, at: Date.now() }, extra || {}));
  return key;
}
function addSpend(pts, label) {
  S.set('gachi.spend.' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), { pts: pts, label: label, at: Date.now() });
}

function myStats() {
  const st = Object.assign({}, BASE.stats);
  recList().forEach(r => {
    const k = r.kind;
    if (k === 'vol' || k === 'care') {
      st.fieldCount += 1;
      st.fieldHours += (r.min ? r.min / 60 : 0);
    } else if (k === 'urgent') {
      st.urgent += 1; st.fieldCount += 1;
      st.fieldHours += (r.min ? r.min / 60 : 0);
    } else if (k === 'donate') { st.donate += 1; }
    else if (k === 'item') { st.item += 1; }
    else if (k === 'people') { st.people += 1; }
    else if (k === 'meet') { st.meet += 1; }
  });
  st.fieldHours = Math.round(st.fieldHours * 10) / 10;
  return st;
}
function myJournals() {
  return recList().filter(r => r.journal).sort((a, b) => (b.at || 0) - (a.at || 0));
}
function gateGap() {
  const p = points(), h = fieldHours();
  return { p: Math.max(0, 700 - p), h: Math.round((Math.max(0, 30 - h)) * 10) / 10 };
}

/* ============================================================
   참여 게이트 — 전부 0원. 댓글·활동은 가입인사 한 줄(10점)로 즉시 열린다.
   앱 안에서 결제·후원금·예치금이 오가지 않습니다.
   ============================================================ */
const GATE = { commentPts: 10 };

/* 신규 회원(가입 직후) 체험 토글 — 이 계정의 기본 점수(BASE.pts)를 빼고 판정합니다 */
function gatePreview() { return !!S.get('gachi.gate.preview', false); }

/* 모임방·선행 모임방 입장은 0원 — 누구나 들어갑니다 */
function gateEntry() { return true; }
function gatePts() { return gatePreview() ? Math.max(0, points() - BASE.pts) : points(); }
function gateComment() { return gatePts() >= GATE.commentPts; }

/* 첫 현장 기록 — '현장 첫걸음' 배지 + 응원 점수 (계정당 1회)
   가입인사(+10점)가 이미 문턱을 열었다면, 첫 기록은 배지와 응원으로 이어진다. */
const FIRST_FIELD = { badge: '🌱 현장 첫걸음', pts: 6 };
function firstFieldDone() { return !!S.get('gachi.firstField', null); }
function firstFieldBonus(a) {
  if (firstFieldDone()) return 0;
  if (recList().filter(function (r) { return r && (r.kind === 'vol' || r.kind === 'care' || r.kind === 'urgent'); }).length > 0) return 0;
  return FIRST_FIELD.pts;
}

/* 게이트 상태 카드 (홈·내 선행) */
function gateCard() {
  const pts = gatePts();
  const cmt = gateComment();
  const pv = gatePreview();
  const ver = verified();
  const firstMeet = (R().meets[0] || {}).id || '';
  const need = Math.max(0, GATE.commentPts - pts);
  return `<div class="gatecard ok">
    <div class="gch">
      <div><div class="gct">🚪 참여 게이트 · 전부 0원</div><div class="gcs">가입 0원 · 모임방 0원 · 댓글은 가입인사 ${WELCOME.pts}점이면 바로</div></div>
      <button class="mini" data-act="gate-info">규칙 보기</button>
    </div>
    <div class="gctrow"><b>회원가입</b><span class="gok">✓ 0원 · 구글·카카오 로그인</span></div>
    <div class="gctrow"><b>모임방 · 선행 모임방</b><span class="gok">✓ 0원 · 누구나 입장</span></div>
    <div class="gctrow"><b>댓글 쓰기</b><span class="${cmt ? 'gok' : 'gno'}">${cmt ? '✓ 가능 · 선행 ' + pts + '점' : '🔒 가입인사 한 줄이면 열립니다 · 지금 ' + pts + '점'}</span></div>
    ${cmt ? '' : (ver
      ? `<button class="btn wide gbtn" data-act="welcome">🌱 가입인사 한 줄 남기고 +${WELCOME.pts}점 (${need}점 남음)</button>`
      : `<button class="btn wide gbtn" data-act="signup">💬 카카오·구글 로그인하고 시작 (0원)</button>`)}
    <div class="gcpeek">👀 모임 공고·현장 후기·활동 원장은 로그인 전에도 볼 수 있어요
      <button class="mini" data-act="meetpeek" data-id="${firstMeet}">구경하기</button></div>
    <div class="gcfoot">
      <span>${pv ? '👤 신규 회원 체험 — 기본 ' + BASE.pts + '점을 빼고 봅니다 (지금 ' + pts + '점)' : '결제·후원금·예치금이 없습니다 · 앱 안에서 돈을 받지 않습니다'}</span>
      <button class="mini" data-act="gate-preview">${pv ? '체험 끄기' : '신규 회원(0점)으로 보기'}</button>
    </div>
  </div>`;
}

/* 방 안쪽에서 쓰는 잠금 안내 — 입장은 막지 않습니다 */
function gateLockHtml(where, mid) { return ''; }
function commentLockHtml() {
  const pts = gatePts();
  return `<div class="cmtlock">
    <div class="clt">🔒 댓글은 선행포인트 ${GATE.commentPts}점부터 쓸 수 있어요</div>
    <div class="cls">지금 ${pts}점 · <b>가입인사 한 줄</b>이면 바로 열립니다. 현장에서 돌아와 <b>기록을 한 줄</b> 남겨도 점수가 쌓입니다. (10분 봉사 +2점 · 도시락 배달 +20점)<br>돈으로는 이 점수를 살 수 없습니다 — 후원은 앱 밖 공식 페이지에서 따로 합니다.</div>
    <button class="mini" data-act="gate-info">점수 쌓는 방법</button>
  </div>`;
}

/* ============================================================
   🌱 가입인사 · 첫 다짐 — 신규 회원의 가장 쉬운 첫 10점
   카페·블로그의 가입인사 게시판처럼, 인증한 신규 회원이 한 줄을
   남기면 1인 1계정 1회 +10점. 그 자리에서 댓글방이 열린다.
   ============================================================ */
const WELCOME = { pts: 10, minLen: 10, minLenVow: 4, maxLen: 120 };
const WELCOME_VOWS = [
  { id: 'time', e: '⏰', t: '약속한 시간에 서겠습니다' },
  { id: 'small', e: '🤲', t: '작은 일도 끝까지 하겠습니다' },
  { id: 'respect', e: '🕊️', t: '얼굴과 사정은 허락받은 만큼만' },
  { id: 'long', e: '🌳', t: '한 사람을 오래 만나겠습니다' },
  { id: 'first', e: '👋', t: '먼저 인사하고 먼저 듣겠습니다' },
  { id: 'record', e: '📒', t: '오늘의 마음을 기록으로 잇겠습니다' }
];
let wvPick = '';
function welcomeOf() { return S.get('gachi.welcome', null); }
function welcomeDone() { return !!welcomeOf(); }
function welcomeNeed() { return !welcomeDone() && gatePts() < GATE.commentPts; }
function welcomeOpen() { return welcomeNeed() && verified(); }
function welcomeLen(t) { return String(t || '').replace(/\s+/g, '').length; }
function welcomeVow(id) { return WELCOME_VOWS.filter(function (v) { return v.id === id; })[0] || null; }
function welcomeErr(text, vow) {
  const n = welcomeLen(text);
  if (!n) return '한 줄 인사를 남겨 주세요';
  if (n < WELCOME.minLenVow) return '짧아도 ' + WELCOME.minLenVow + '자 이상은 적어 주세요';
  if (n > WELCOME.maxLen) return WELCOME.maxLen + '자까지 남길 수 있어요';
  if (n < WELCOME.minLen && !welcomeVow(vow)) return '10자 이상 쓰거나, 다짐 칩을 하나 골라 주세요';
  return '';
}
function submitWelcome(text, vow) {
  if (!verified()) return 'verify';
  if (welcomeDone()) return 'done';
  if (!welcomeNeed()) return 'over';
  const t = String(text || '').trim();
  const err = welcomeErr(t, vow);
  if (err) return 'err:' + err;
  const v = welcomeVow(vow);
  S.set('gachi.welcome', { at: Date.now(), n: welcomeLen(t), vow: v ? v.id : '', text: t.slice(0, WELCOME.maxLen), account: '1인 1계정', region: regionId() });
  addRec('welcome', WELCOME.pts, {
    src: 'welcome', region: regionId(), ttl: '🌱 가입인사 · 첫 다짐', e: '🌱',
    journal: t.slice(0, WELCOME.maxLen), vow: v ? v.t : '', badge: '🌱 첫 다짐',
    thanks: '첫 인사 고맙습니다. 이 한 줄이 이웃에게 닿는 첫걸음입니다.', thanksFrom: '같이 운영팀'
  });
  logConsent('가입인사 · 첫 다짐');
  return true;
}
function welcomeCard() {
  if (welcomeDone()) return '';
  const n = gatePts();
  const v = verified();
  const open = n < GATE.commentPts;
  return `<div class="welcard${open && v ? ' on' : ''}">
    <div class="wh">
      <div class="wb"><div class="wt">🌱 가입인사 · 첫 다짐</div>
        <div class="ws">${open ? '인사 한 줄이면 선행 ' + WELCOME.pts + '점 — 그 자리에서 지역·모임 댓글방이 열립니다' : '신규 회원(선행 ' + GATE.commentPts + '점 미만) 1회 한정'}</div></div>
      <span class="wpt">+${WELCOME.pts}점</span>
    </div>
    <div class="wsteps"><span>① 본인인증</span><span>② 인사·다짐 한 줄</span><span>③ 즉시 댓글방</span></div>
    ${!open ? `<div class="wlock">이미 선행 ${n}점이 있는 계정입니다 · 신규 회원(${GATE.commentPts}점 미만) 1회 한정</div><button class="btn wide wbtn" data-act="gate-preview">신규 회원(0점)으로 보고 체험</button>`
      : !v ? `<button class="btn wide wbtn" data-act="signup">🪪 본인인증 후 +${WELCOME.pts}점 시작</button>`
        : `<button class="btn wide wbtn" data-act="welcome">🌱 가입인사 남기고 +${WELCOME.pts}점 받기</button>`}
    <div class="wfoot">1인 1계정 1회 · 후원으로는 살 수 없는 점수</div>
  </div>`;
}
function openWelcome() {
  if (welcomeDone()) { openWelcomeDone(true); return; }
  if (!verified()) {
    openSheet(`<h3>🔒 가입인사는 본인인증 후</h3>
      <div class="sub">1인 1계정으로 인증한 회원에게 <b>1회</b>만 열립니다. 계정을 새로 만들어 반복할 수 없습니다.</div>
      <div class="vownote">🌱 왜 인증이 먼저인가요<br><span>가입인사 보너스는 새 회원의 첫 문턱을 낮추는 장치입니다. 인증 없이 열면 계정을 만들어 점수를 반복해서 받을 수 있습니다.</span></div>
      <button class="btn wide" style="margin-top:14px" data-act="signup">🪪 통합 본인인증 하기</button>
      <button class="btn ghost wide" style="margin-top:8px" data-act="cls">나중에 할게요</button>`);
    return;
  }
  if (!welcomeNeed()) {
    openSheet(`<h3>🌱 가입인사 · 첫 다짐</h3>
      <div class="sub">이미 선행 <b>${gatePts()}점</b>이 있는 계정입니다.<br>가입인사 보너스는 <b>신규 회원(${GATE.commentPts}점 미만) 1회</b> 한정입니다.</div>
      <div class="vownote">🎟️ 화면으로 미리 보기<br><span>신규 회원(0점)으로 보고 인사·다짐 화면과 +${WELCOME.pts}점 지급을 그대로 체험할 수 있습니다. 체험 데이터에만 기록됩니다.</span></div>
      <button class="btn wide" style="margin-top:14px" data-act="welcome-preview">신규 회원(0점)으로 보고 체험하기</button>
      <button class="btn ghost wide" style="margin-top:8px" data-act="cls">닫기</button>`);
    return;
  }
  const v = verifyState() || {};
  openSheet(`<h3>🌱 가입인사 · 첫 다짐</h3>
    <div class="sub">카페·블로그의 가입인사처럼, 첫 한 줄로 시작합니다.<br>인사를 남기면 <b>선행 ${WELCOME.pts}점</b>이 바로 붙어 <b>지역·모임 댓글방</b>이 열립니다.</div>
    <div class="wnick">🪪 ${esc(v.nickname || BASE.name)} · 1인 1계정 인증 완료</div>
    <div class="wlab">다짐 칩 (선택)</div>
    <div class="wvows">${WELCOME_VOWS.map(x => `<button class="wvow" data-act="wvow" data-id="${x.id}">${x.e} ${x.t}</button>`).join('')}</div>
    <div class="cwrite">
      <textarea id="weltext" maxlength="${WELCOME.maxLen}" rows="3" placeholder="예: 비산동에서 처음 인사드립니다. 이번 주 토요일 줍깅부터 시작해 보려고요."></textarea>
      <div class="crow"><span id="welcount">0/${WELCOME.maxLen}자</span><span class="wrule">10자 이상 또는 다짐 칩 + 한 줄</span></div>
    </div>
    <button class="btn wide" style="margin-top:12px" data-act="welcome-send">🌱 인사 남기고 +${WELCOME.pts}점 받기</button>
    <div class="vownote">🚪 남기면 바로 열립니다<br><span>지역 댓글방·모임방 댓글이 그 자리에서 열립니다. 1인 1계정 1회 한정이고, 후원으로는 살 수 없는 점수입니다.</span></div>
    <div class="note">체험용입니다. 남긴 인사는 이 폰의 체험 데이터에만 저장됩니다.</div>`);
}
function openWelcomeDone(repeat) {
  const w = welcomeOf() || {};
  const v = welcomeVow(w.vow);
  openSheet(`<h3>🌱 첫 다짐을 남겼어요</h3>
    <div class="wdone">
      <div class="wdpt">+${WELCOME.pts}<span>선행포인트</span></div>
      <div class="wdbadge">🌱 첫 다짐 배지</div>
      <div class="wdtext">“${esc(w.text || '')}”</div>
      ${v ? `<div class="wdvow">${v.e} ${esc(v.t)}</div>` : ''}
    </div>
    <div class="vownote">🚪 이제 댓글방이 열렸습니다<br><span>지역 댓글방·선행 모임방 댓글에 바로 글을 남길 수 있어요. 첫 현장 기록을 남기면 <b>현장 첫걸음 배지</b>와 응원 점수가 이어집니다.</span></div>
    <button class="btn wide" data-act="rboard" data-id="${regionId()}">🗣️ ${esc(R().short)} 지역 댓글방 들어가기</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="goto" data-tab="meet">❤️ 선행 모임 둘러보기</button>
    <div class="note">${repeat ? '이미 남긴 인사입니다 · 1인 1계정 1회 한정.' : '1인 1계정 1회 한정 · 다음 첫걸음은 현장에서 이어집니다.'}</div>`);
}

/* ============================================================
   🛡️ 보안 센터 · 2단계 잠금(2FA) · 파일·네트워크 방어
   ============================================================ */
const SEC = { failMax: 5, lockMin: 15, pinLen: 6 };
function secRaw() { return S.get('gachi.security', null) || {}; }
function securityOf() {
  const s = secRaw();
  return {
    pin: !!s.pin, pinHash: s.pinHash || '', bio: !!s.bio, otp: !!s.otp,
    login: s.login !== false, host: s.host !== false, portal: s.portal !== false,
    fails: Number(s.fails || 0), lockAt: Number(s.lockAt || 0), at: s.at || 0
  };
}
function secSave(patch) {
  const n = securityOf();
  Object.keys(patch || {}).forEach(function (k) { n[k] = patch[k]; });
  n.at = Date.now();
  S.set('gachi.security', n);
  return n;
}
function pinHash(p) {
  let h = 2166136261;
  const s = 'gachi:' + String(p);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36);
}
function secStep() {
  const s = securityOf();
  return (s.pin ? 1 : 0) + (s.otp ? 1 : 0) + (s.bio ? 1 : 0) + ((s.login && s.host && s.portal) ? 1 : 0);
}
function secLevelName(n) { return ['기본', '잠금 시작', '2단계', '강화', '최상'][n] || '기본'; }
function secLocked() {
  const s = securityOf();
  return s.fails >= SEC.failMax && (Date.now() - s.lockAt) < SEC.lockMin * 60000;
}
function secLeft() { const s = securityOf(); return Math.max(0, SEC.failMax - s.fails); }
function secTry(ok) {
  if (ok) { secSave({ fails: 0, lockAt: 0 }); return true; }
  const s = securityOf();
  const fails = s.fails + 1;
  secSave({ fails: fails, lockAt: fails >= SEC.failMax ? Date.now() : 0 });
  return false;
}
function secPinOk(p) { return /^\d{6}$/.test(String(p || '')); }
function secPinSave(p) {
  if (!secPinOk(p)) return 'PIN은 숫자 6자리입니다';
  secSave({ pin: true, pinHash: pinHash(p), fails: 0, lockAt: 0 });
  return true;
}
function secToggle(key) {
  const s = securityOf();
  if (key === 'bio' && !s.pin) return 'pin';
  const patch = {};
  patch[key] = !s[key];
  secSave(patch);
  return true;
}
function securityCard() {
  const s = securityOf();
  const step = secStep();
  const on = s.pin || s.otp;
  return `<div class="seccard${on ? ' on' : ''}">
    <div class="sch">
      <div><div class="sct">🛡️ 보안 센터 · 2단계 잠금</div>
        <div class="scs">앱 잠금 ${s.pin ? (s.bio ? 'PIN+생체' : 'PIN') : '꺼짐'} · 2단계 ${s.otp ? 'OTP' : '꺼짐'} · 방장위임·기관권한 ${(s.host && s.portal) ? '잠금' : '열림'}</div></div>
      <span class="scg">${secLevelName(step)}</span>
    </div>
    <div class="secgauge">${[0, 1, 2, 3].map(function (i) { return `<i class="${i < step ? 'on' : ''}"></i>`; }).join('')}</div>
    <div class="scfoot"><span>${secLocked() ? '🔒 ' + SEC.lockMin + '분 잠김' : '실패 ' + s.fails + '/' + SEC.failMax + '회 · ' + SEC.failMax + '회면 ' + SEC.lockMin + '분 잠금'}</span>
      <button class="mini" data-act="security">설정 열기</button></div>
  </div>`;
}
function openSecurity() {
  const s = securityOf();
  const step = secStep();
  const locked = secLocked();
  const row = (key, t, d, on) => `<div class="togrow"><div><b>${t}</b><span>${d}</span></div><button class="sw ${on ? 'on' : ''}" data-act="sec-toggle" data-key="${key}"><i></i></button></div>`;
  openSheet(`<h3>🛡️ 보안 센터 <span class="pill-demo">2단계 잠금 · 무료</span></h3>
    <div class="sub">로그인·방장 위임·기관 권한처럼 <b>한 번 더 확인해야 하는 순간</b>을 잠급니다.<br>보안 단계 <b>${secLevelName(step)}</b> · 실패 ${s.fails}/${SEC.failMax}회</div>
    <div class="secgauge">${[0, 1, 2, 3].map(function (i) { return `<i class="${i < step ? 'on' : ''}"></i>`; }).join('')}</div>
    <div class="secsec">앱 잠금</div>
    ${row('pin', '🔐 PIN 6자리', '앱을 다시 열 때 PIN으로 잠급니다', s.pin)}
    ${row('bio', '👆 생체 잠금', '지문·얼굴로 PIN을 대신합니다 (PIN 먼저)', s.bio)}
    <div class="secsec">로그인 2단계 (2FA)</div>
    ${row('otp', '🔢 OTP 6자리 (앱 내 TOTP, 무료)', '로그인·기기 변경 때 30초 OTP로 한 번 더', s.otp)}
    <div class="secsec">고위험 동작 잠금</div>
    ${row('login', '🔑 새 기기 로그인', '새 기기에서 로그인할 때 2FA를 요구합니다', s.login)}
    ${row('host', '🛡️ 방장 위임', '위임·교체·직권 회수 전에 재인증합니다', s.host)}
    ${row('portal', '🏛️ 기관 권한', '일손 등록·방 설정 변경 전에 재인증합니다', s.portal)}
    ${locked ? `<div class="seclock">🔒 ${SEC.failMax}회 실패로 잠겼습니다 · ${SEC.lockMin}분 뒤 풀립니다<br><span>카카오·구글 재로그인으로 즉시 해제할 수 있습니다.</span></div>`
      : `<button class="btn ghost wide" style="margin-top:10px" data-act="sec-fail">실패 ${SEC.failMax}회 잠금 재현 (체험)</button>`}
    <div class="vownote">🦠 사진·파일 업로드 방어<br><span>매직바이트 검사 → WebP 재인코딩(EXIF·위치정보 자동 제거, 100KB 이하) → 악성코드 스캔 → 통과한 파일만 공개 버킷, 의심 파일은 <b>격리 버킷</b>으로. 실행 파일·압축 파일은 받지 않습니다.</span></div>
    <div class="vownote">🌐 해킹·DDoS 방어<br><span>Cloudflare WAF + Rate Limit(분당 요청 제한) + 봇 차단, DB는 <b>RLS(행 단위 권한)</b>로 남의 기록을 읽지 못하게, 화면은 XSS·CSRF 토큰으로 보호합니다. 운영진 콘솔은 별도 잠금·IP 제한.</span></div>
    <div class="secstat4">
      <div><b>정상</b><span>WAF·봇</span></div>
      <div><b>0건</b><span>악성코드</span></div>
      <div><b>0건</b><span>격리 파일</span></div>
      <div><b>100%</b><span>EXIF 제거</span></div>
    </div>
    <div class="vownote">🔐 ${SEC.failMax}회 실패하면<br><span>${SEC.lockMin}분 동안 로그인·위임·기관 권한이 잠기고, 소셜 재로그인으로만 풀립니다. 새 기기 로그인은 알림으로 알려 드립니다.</span></div>
    <div class="vownote">🏛️ 운영진·기관 강화 잠금<br><span>운영진 콘솔·기관 포털은 <b>로그인 2단계를 끌 수 없고</b>, 방장 위임 전에는 재인증을 한 번 더 합니다. 실패 한도도 3회/${SEC.lockMin}분으로 더 짧습니다.</span></div>
    <div class="note">체험용 설정입니다. 실제 서비스는 OTP·생체를 기기 보안 영역에 두고 서버에는 해시만 보관합니다. 문자·PASS 인증은 쓰지 않습니다.</div>`);
}
function openSecPin() {
  openSheet(`<h3>🔐 앱 잠금 PIN</h3>
    <div class="sub">숫자 6자리. 앱을 다시 열 때 이 PIN을 묻습니다.<br>PIN은 기기 보안 영역에 두고 서버에는 해시만 보관합니다(체험).</div>
    <div class="field"><label>PIN 6자리</label><input id="secpin" type="password" inputmode="numeric" maxlength="6" placeholder="••••••"></div>
    <button class="btn wide" data-act="sec-pin-save">PIN 켜기</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="security">← 보안 센터로</button>
    <div class="note">5회 틀리면 ${SEC.lockMin}분 잠기고 소셜 재로그인으로만 풀립니다.</div>`);
}

/* ============================================================
   🕊️ 스플래시 · 버퍼링 · 브랜드 심볼(순수 벡터 SVG)
   ============================================================ */
let __svgSeq = 0;
function gachiSymbol(cls, size) {
  const p = 'sg' + (++__svgSeq) + '_';
  const s = size || 40;
  return `<svg${cls ? ' class="' + cls + '"' : ''} width="${s}" height="${s}" viewBox="0 0 512 512" role="img" aria-label="GACHI ON · 가치온"><defs>`
    + `<linearGradient id="${p}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12A273"/><stop offset="0.55" stop-color="#077A56"/><stop offset="1" stop-color="#034B37"/></linearGradient>`
    + `<radialGradient id="${p}glow" cx="0.78" cy="0.16" r="0.75"><stop offset="0" stop-color="#FFE9BF" stop-opacity="0.34"/><stop offset="1" stop-color="#FFE9BF" stop-opacity="0"/></radialGradient>`
    + `<radialGradient id="${p}halo" cx="0.5" cy="0.62" r="0.5"><stop offset="0" stop-color="#FFD79A" stop-opacity="0.55"/><stop offset="0.62" stop-color="#FFC97A" stop-opacity="0.18"/><stop offset="1" stop-color="#FFC97A" stop-opacity="0"/></radialGradient>`
    + `<linearGradient id="${p}armL" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="#A9FBD8"/><stop offset="0.55" stop-color="#4BE0AC"/><stop offset="1" stop-color="#17B383"/></linearGradient>`
    + `<linearGradient id="${p}armR" x1="0.9" y1="0" x2="0.1" y2="1"><stop offset="0" stop-color="#FFE2B0"/><stop offset="0.55" stop-color="#FFC176"/><stop offset="1" stop-color="#F08A3C"/></linearGradient>`
    + `<linearGradient id="${p}flame" x1="0.5" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#FFF7E4"/><stop offset="0.5" stop-color="#FFD99B"/><stop offset="1" stop-color="#FFAE53"/></linearGradient>`
    + `</defs>`
    + `<rect width="512" height="512" rx="118" fill="url(#${p}bg)"/>`
    + `<rect width="512" height="512" rx="118" fill="url(#${p}glow)"/>`
    + `<circle cx="256" cy="288" r="150" fill="url(#${p}halo)"/>`
    + `<path d="M132 138 C 82 230 96 354 188 404 C 210 416 236 421 258 421" fill="none" stroke="url(#${p}armL)" stroke-width="52" stroke-linecap="round"/>`
    + `<path d="M380 138 C 430 230 416 354 324 404 C 302 416 276 421 254 421" fill="none" stroke="url(#${p}armR)" stroke-width="52" stroke-linecap="round"/>`
    + `<path d="M256 150 C 289 196 306 230 296 264 C 287 298 269 318 250 318 C 228 318 211 297 207 271 C 202 242 218 219 234 199 C 245 184 252 168 256 150 Z" fill="url(#${p}flame)"/>`
    + `<path d="M254 216 C 268 236 274 250 270 264 C 266 278 258 286 249 286 C 239 286 231 277 231 266 C 231 254 239 240 246 230 C 249 225 252 221 254 216 Z" fill="#FFFDF6" fill-opacity="0.92"/>`
    + `</svg>`;
}
function splashHtml() {
  return `<div class="splash-in">
    <div class="splash-sym">${gachiSymbol('', 100)}</div>
    <div class="splash-name">Ga+chi On</div>
    <div class="splash-kr">가치온 · GACHI ON</div>
    <div class="splash-tag">모두가 같이 만드는 밝은 세상</div>
    <div class="splash-bar"><i></i></div>
    <div class="splash-foot">진심으로 봉사하는 사람들이 모이는 곳</div>
  </div>`;
}
function showSplash() {
  const el = document.getElementById('splash');
  if (!el) return false;
  el.classList.remove('go');
  try { el.offsetWidth; } catch (e) {}
  el.classList.add('go');
  return true;
}
let bufTimer = null;
function buffer(label, ms) {
  const el = document.getElementById('buffer');
  if (!el) return false;
  el.innerHTML = '<div class="bin">' + gachiSymbol('bspin', 26) + '<span class="bt">' + esc(label || '잠시만요') + '</span></div>';
  el.classList.add('on');
  if (bufTimer) clearTimeout(bufTimer);
  bufTimer = setTimeout(function () { el.classList.remove('on'); }, ms || 360);
  return true;
}

/* ============================================================
   🖼️ 홈 1면 상단 배너 (스와이프 · 자동 전환 · 점 이동)
   ============================================================ */
const BANNERS = [
  { id: 'mission', cls: 'b1', e: '🕊️', kicker: '같이의 약속', title: '모두가 같이 만드는<br>밝은 세상', sub: '거창하지 않아도 괜찮습니다. 곁에 서 주는 것만으로.', cta: '우리의 다섯 약속', act: 'vows' },
  { id: 'inst', cls: 'b2', e: '🏛️', kicker: '이번 주 우리 동네', title: '기관 검증 봉사<br>첫 체험 0원', sub: '기관 담당자 동반 공고 우선 · 첫 모임방 1회 0원', cta: '검증 공고 보기', act: 'banner-inst' },
  { id: 'honor', cls: 'b3', e: '🏅', kicker: '이달의 캠페인', title: '이달의 우수봉사<br>투명 활동 원장', sub: '현장 출석·노쇼 0회·감사 답장으로 뽑습니다', cta: '우수봉사·활동 보기', act: 'honor' }
];
let bnIdx = 0;
function bannerHtml() {
  return `<div class="bnp">
    <div class="bntrack" id="bntrack">
      ${BANNERS.map(function (b) { return `<button class="bn ${b.cls}" data-act="${b.act}">
        <span class="bne">${b.e}</span>
        <span class="bnk">${b.kicker}</span>
        <span class="bnt">${b.title}</span>
        <span class="bns">${b.sub}</span>
        <span class="bnc">${b.cta} →</span>
      </button>`; }).join('')}
    </div>
    <div class="bndots">${BANNERS.map(function (b, i) { return `<button class="bndot ${i === bnIdx ? 'on' : ''}" data-act="bn-go" data-i="${i}" aria-label="${esc(b.kicker)}"></button>`; }).join('')}</div>
  </div>`;
}
function syncBnDots() {
  const dots = document.querySelectorAll('.bndot');
  for (let i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i === bnIdx);
}
function bnGo(i) {
  bnIdx = Math.max(0, Math.min(BANNERS.length - 1, i));
  const tr = document.getElementById('bntrack');
  if (tr && typeof tr.scrollTo === 'function') {
    try { tr.scrollTo({ left: bnIdx * (tr.clientWidth || 0), behavior: 'smooth' }); }
    catch (e) { tr.scrollLeft = bnIdx * (tr.clientWidth || 0); }
  }
  syncBnDots();
  return bnIdx;
}
function brandCard() {
  return `<div class="sec"><h2>브랜드 · 로고 · 앱 아이콘</h2><span class="more">순수 벡터 SVG</span></div>
  <div class="brandcard">
    <div class="blk">${gachiSymbol('blogsym', 74)}
      <div class="blb"><b>Ga+chi On</b><span>가치온 · 모두가 같이 만드는 밝은 세상</span></div>
    </div>
    <div class="brow">
      <div class="bbi">${gachiSymbol('bbisym', 54)}</div>
      <div class="bbb"><b>플레이스토어 아이콘</b><span>512×512 · 1:1 · 두 팔이 감싼 온기 · 민트/앰버/딥그린 — 16px에서도 읽히는 미니멀 심볼</span></div>
    </div>
    <div class="brow2">
      <button class="mini" data-act="brand">로고·아이콘 크게 보기</button>
      <button class="mini" data-act="splash">🕊️ 스플래시 다시 보기</button>
    </div>
    <div class="bnote">파일 · brand/gachi-logo.svg · brand/gachi-app-icon.svg (같은 파일을 prototype/에도 두어 이 화면에서 바로 보입니다)</div>
  </div>`;
}
function openBrand() {
  openSheet(`<h3>🎨 GACHI ON (Ga+chi On) 로고 · 앱 아이콘</h3>
    <div class="sub">순수 벡터 SVG로 그렸습니다. 두 팔이 가운데를 감싸 쥐고, 그 사이에 작은 온기가 피어오르는 모양 — '가치의 연결'과 '온기'를 하나의 심볼로 묶었습니다.</div>
    <div class="brbig">${gachiSymbol('brbigsym', 112)}</div>
    <div class="brlock"><div class="brw">Ga+chi On</div><div class="brt">가치온 · 모두가 같이 만드는 밝은 세상</div></div>
    <div class="sec2">색</div>
    <div class="brsw"><span style="background:#12A273"></span>Emerald 12A273<span style="background:#077A56"></span>Deep 077A56<span style="background:#F08A3C"></span>Warm F08A3C<span style="background:#A9FBD8"></span>Mint A9FBD8<span style="background:#FFF7E4"></span>Cream FFF7E4</div>
    <div class="vownote">📱 앱 아이콘 규칙<br><span>512×512 정사각 · 모서리 118r(23%) · 핵심 그림은 가장자리 12% 안쪽 · 글자 없이 심볼만 · 다크 배경에서도 같은 파일 사용</span></div>
    <div class="vownote">🖋️ 워드마크<br><span>GACHI ON의 워드마크 Ga+chi On은 Jua 계열의 둥근 고딕. 인쇄·상표 출원용으로 낼 때는 글자를 아웃라인으로 변환해 주세요.</span></div>
    <div class="note">파일 · brand/gachi-logo.svg (760×196) · brand/gachi-app-icon.svg (512×512)</div>
    <button class="btn ghost wide" style="margin-top:12px" data-act="splash">🕊️ 스플래시 다시 보기</button>`);
}
function openGateLock(where, mid) {
  const pts = gatePts();
  openSheet(`<h3>🚪 ${esc(where)} · 참여 안내</h3>
    <div class="sub">입장은 <b>0원</b>입니다. 결제도 후원금도 없습니다.<br>댓글과 모임 활동은 <b>가입인사 한 줄</b>로 바로 열립니다.</div>
    <div class="cleanrows" style="margin-top:14px">
      <div class="clrow"><b>① 로그인 · 0원</b><span>구글·카카오 소셜 로그인 한 번. 문자·PASS 본인인증 비용이 없습니다.</span></div>
      <div class="clrow"><b>② 가입인사 한 줄 · +${WELCOME.pts}점</b><span>1인 1계정 1회. 남기면 그 자리에서 댓글방이 열립니다. 현재 ${pts}점.</span></div>
      <div class="clrow keep"><b>③ 모임방 입장 · 0원</b><span>모든 모임방·선행 모임방은 누구나 0원으로 들어갑니다.</span></div>
    </div>
    <button class="btn wide" style="margin-top:14px" data-act="welcome">🌱 가입인사 남기고 시작하기</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="meetpeek" data-id="${mid || ''}">👀 먼저 구경하기</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="cls">나중에 할게요</button>`);
}

/* 게이트 규칙 설명 */
function openGateInfo() {
  const pts = gatePts();
  openSheet(`<h3>🚪 참여 게이트 <span class="pill ok">전부 0원</span></h3>
    <div class="sub">문은 두 개입니다. 로그인은 열려 있고, 댓글은 가입인사 한 줄이면 열립니다.<br>돈이 오가는 문은 없습니다.</div>
    <div class="cleanrows">
      <div class="clrow"><b>① 회원가입 · 0원</b><span>구글·카카오 소셜 로그인(무료 OAuth)만 하면 끝입니다. 가입비·심사비·본인인증 비용이 없습니다.</span></div>
      <div class="clrow"><b>② 가입인사 한 줄 · +${WELCOME.pts}점</b><span>1인 1계정 1회. 한 줄을 남기면 <b>지역·모임 댓글방</b>이 그 자리에서 열립니다. 현재 ${pts}점.</span></div>
      <div class="clrow keep"><b>③ 모임방 입장 · 0원</b><span>모든 모임방·선행 모임방은 누구나 0원으로 들어갑니다. 첫 방·두 번째 방 구분이 없습니다.</span></div>
    </div>
    <div class="vownote">👀 구경하기<br><span>모임 공고·현장 후기·활동 원장은 <b>로그인 전에도</b> 볼 수 있습니다.</span></div>
    <div class="vownote">💸 앱이 받지 않는 것<br><span>입장료·후원금·예치금·유료 포인트·수수료. 후원은 공익법인 공식 페이지에서 직접 하고, 「가치온」은 1원도 거치지 않습니다.</span></div>
    <div class="vownote">🌿 왜 댓글에 ${WELCOME.pts}점인가요<br><span>가입만 하고 홍보·모집 글을 뿌리는 계정을 막기 위해서입니다. 가입인사 한 줄, 또는 10분 봉사(+2점) 한 번이면 넘는 문턱입니다. 돈으로는 이 점수를 살 수 없습니다.</span></div>
    <div class="note">체험용입니다. 실제 결제는 일어나지 않으며 앱에 결제 기능이 없습니다.</div>`);
}

/* ============ 렌더 공통 ============ */
function levelCard() {
  const p = points();
  const h = fieldHours();
  const lv = levelOf(p, h);
  const nx = nextLevel(lv);
  const baseP = lv.min, goalP = nx ? nx.min : lv.min + 2000;
  const baseH = lv.fh, goalH = nx ? nx.fh : lv.fh + 100;
  const pctP = Math.min(100, ((p - baseP) / Math.max(1, goalP - baseP)) * 100);
  const pctH = Math.min(100, ((h - baseH) / Math.max(1, goalH - baseH)) * 100);
  const pct = Math.max(6, Math.min(100, Math.min(pctP, pctH)));
  const need = [];
  if (nx) {
    if (nx.min - p > 0) need.push((nx.min - p) + '점');
    if (nx.fh - h > 0) need.push('현장 ' + Math.round((nx.fh - h) * 10) / 10 + '시간');
  }
  const st = myStats();
  return `<div class="lvlcard">
    <div class="row1">
      <div class="who">
        <div class="ava">${lv.emoji}</div>
        <div>
          <div class="nm">${BASE.name} 님의 진심</div>
          <div class="lvb">Lv.${lv.lv} ${lv.name} · 현장 ${h}시간 · 약속 지킴 ${st.fieldCount}회</div>
        </div>
      </div>
      <div class="pts">
        <div><span class="big num" data-live="pts">${p}</span><span class="unit">점</span></div>
        <div class="cap">${nx ? (need.length ? need.join(' · ') + ' 남음' : '곧 다음 등급') : '온세상'}</div>
      </div>
    </div>
    <div class="pbar"><i style="width:${pct}%"></i></div>
    <div class="lvlfoot">
      <span>${lv.emoji} ${lv.name} ${p}점 · ${h}h</span>
      <span>${nx ? nx.emoji + ' ' + nx.name + ' ' + nx.min + '점 · ' + nx.fh + 'h' : 'MAX'}</span>
    </div>
  </div>`;
}

function joinLabel(a) {
  if (a.type === 'give') return '공식 후원 페이지 보기';
  if (a.type === 'item') return '물품으로 함께하기';
  return '진심 서약하고 참여';
}
function tileClass(a) { return a.type === 'give' ? 'blue' : a.type === 'item' ? 'amber' : ''; }

function actTools(a) {
  if (!a.pts) return '';
  const q = qrOf(a.id);
  const lg = ledgerView(a.id);
  return `<div class="cardtools">
    <button class="mini ${q ? 'ok' : ''}" data-act="qr" data-id="${a.id}">${q ? '출석 확인 ✓' : '📷 QR 출석'}</button>
    <button class="mini" data-act="remind" data-id="${a.id}">🔔 리마인더</button>
    <button class="mini" data-act="ledger" data-id="${a.id}">📒 원장${lg && lg.moved > 0 ? ' ✓' : ''}</button>
    <button class="mini" data-act="reviews" data-id="${a.id}">📸 후기 ${reviewCountOf(a.id)}</button>
  </div>`;
}

function actCard(a) {
  const joined = !!S.get(joinKey(a.id), null);
  const done = !!S.get(doneKey(a.id), null);
  const tags = (a.tags || []).map(t => `<i class="tag">${t}</i>`).join('');
  let foot;
  if (done) foot = `<button class="btn done">${isField(a) ? '기록 남김 ✓' : '함께했어요 ✓'}</button>`;
  else if (joined && isField(a)) foot = `<button class="btn dark" data-act="record" data-id="${a.id}">현장 기록 남기기</button>`;
  else if (a.type === 'give') foot = `<button class="btn" data-act="give" data-id="${a.id}">공식 후원 페이지 보기 →</button>`;
  else if (joined) foot = `<button class="btn done">함께했어요 ✓</button>`;
  else foot = `<button class="btn" data-act="pledge" data-id="${a.id}">${joinLabel(a)}</button>`;
  return `<article class="card">
    <div class="act">
      <div class="tile ${tileClass(a)}">${a.e}</div>
      <div class="body">
        <div class="ttl">${a.ttl}${a.agency ? ' <i class="tag gray">기관 등록</i>' : instBadge(a)}${a.src ? ` <i class="tag src">${esc(a.src)}</i>` : ''}</div>
        <div class="org">${a.org}${isInst(a) ? ' · ' + esc(a.staff || '기관 담당자 동반') : ''}</div>
        <div class="meta">
          <span>🕒 ${a.when}</span><span>⏱ ${a.dur}</span><span>📍 ${a.place}${a.dist && a.dist !== '—' ? ' · ' + a.dist : ''}</span>
          ${a.cap ? `<span>👥 ${a.joined}/${a.cap}</span>` : ''}
        </div>
        <div class="tags">${tags}${joined && !done ? '<i class="tag pledgeon">약속함</i>' : ''}</div>
      </div>
    </div>
    <div class="cardfoot">
      <div class="ptbadge"><b>+${a.pts}</b>점${isField(a) ? '<span class="recsmall">기록 후</span>' : ''}</div>
      ${foot}
    </div>
    ${actTools(a)}
  </article>`;
}

/* 글로벌 에디션용 공고 카드 — 라벨만 현지 언어로, 공고 원문은 기관 언어 그대로 */
function gWhen(w) {
  const L = I18N.lang();
  let x = String(w || '');
  const rep = { ko: ['오늘', '내일'], en: ['Today', 'Tomorrow'], ja: ['今日', '明日'], zh: ['今天', '明天'], es: ['Hoy', 'Mañana'] }[L] || ['오늘', '내일'];
  x = x.replace('오늘', rep[0]).replace('내일', rep[1]);
  return x;
}
function gDur(d) {
  let x = String(d || '');
  x = x.replace(/(\d+)\s*시간/g, function (m, n) { return n + ' ' + I18N.t('g.hour'); });
  x = x.replace(/(\d+)\s*분/g, function (m, n) { return n + ' ' + I18N.t('g.min'); });
  return x;
}
function actCardGlobal(a) {
  const T = function (k) { return I18N.t(k); };
  const joined = !!S.get(joinKey(a.id), null);
  const done = !!S.get(doneKey(a.id), null);
  let foot;
  if (done) foot = `<button class="btn done">✓ ${T('g.record')}</button>`;
  else if (joined && isField(a)) foot = `<button class="btn dark" data-act="record" data-id="${a.id}">${T('g.record')}</button>`;
  else if (a.type === 'give') foot = `<button class="btn" data-act="give" data-id="${a.id}">${T('g.give')}</button>`;
  else if (joined) foot = `<button class="btn done">✓</button>`;
  else foot = `<button class="btn" data-act="pledge" data-id="${a.id}">${T('g.join')}</button>`;
  return `<article class="card">
    <div class="act">
      <div class="tile ${tileClass(a)}">${a.e}</div>
      <div class="body">
        <div class="ttl">${a.ttl}${isInst(a) ? ` <i class="tag gray">${T('g.verified')}</i>` : ''}</div>
        <div class="org">${a.org}</div>
        <div class="meta">
          <span>🕒 ${gWhen(a.when)}</span><span>⏱ ${gDur(a.dur)}</span><span>📍 ${a.place}${a.dist && a.dist !== '—' ? ' · ' + a.dist : ''}</span>
          ${a.cap ? `<span>👥 ${a.joined}/${a.cap}</span>` : ''}
        </div>
      </div>
    </div>
    <div class="cardfoot">
      <div class="ptbadge"><b>+${a.pts}</b> ${T('g.pts')}</div>
      ${foot}
    </div>
  </article>`;
}

function urgentCard(u) {
  const joined = !!S.get(joinKey(u.id), null);
  const done = !!S.get(doneKey(u.id), null);
  let foot;
  if (done) foot = `<button class="btn done">곁이 되었습니다 ✓</button>`;
  else if (joined) foot = `<button class="btn dark" data-act="record" data-id="${u.id}">현장 기록 남기기</button>`;
  else foot = `<button class="btn" data-act="pledge" data-id="${u.id}">진심 서약하고 돕기</button>`;
  return `<article class="card urgent">
    <div class="act">
      <div class="tile danger">${u.e}</div>
      <div class="body">
        <div class="ttl"><span class="pulse"></span>${u.ttl}</div>
        <div class="org">${u.org}</div>
        <div class="meta"><span class="left">⏳ ${u.left}</span><span>🙋 ${u.need}</span></div>
      </div>
    </div>
    <div class="cardfoot">
      <div class="ptbadge"><b>+${u.pts}</b>점<span class="recsmall">기록 후</span></div>
      ${foot}
    </div>
  </article>`;
}

/* ============ 화면: 오늘 곁으로 ============ */
/* 내 동네 바 — 1면 맨 위에서 지금 어느 동네를 보고 있는지 말하고, 바꾸는 문을 연다 */
function townBarHtml() {
  const t = myTown();
  const tz = townZoneOn();
  const here = t ? (tz ? townName(t) : localShortName()) : '내 동네를 정해 주세요';
  const mine = t ? (t.sigungu ? t.sigungu + ' ' + t.dong : t.dong) : '';
  const same = isMyTownHere();
  const sub = t
    ? (same ? (t.gps ? 'GPS로 확인한 내 동네 · 눌러서 바꾸기' : '내가 고른 동네 · 눌러서 바꾸기')
            : '보고 있는 곳 · 내 동네는 ' + mine + ' → 돌아가기')
    : '전국 어느 동네든, 시·군·구 + 동으로 설정';
  return `<div class="townbar ${same ? 'mine' : ''}">
    <button class="tbmain" data-act="${t && !same ? 'town-home' : 'town'}">
      <span class="tbp">📍</span>
      <span class="tbt"><b>${esc(here)}</b><i>${esc(sub)}</i></span>
    </button>
    <button class="tbgo" data-act="town">바꾸기 / 검색 ›</button>
  </div>`;
}
/* 거점 전 동네 — 비지 않는 1면 3단 Fallback 안내 */
function townFeedCount() {
  const t = myTown(); if (!t) return 0;
  return 12 + (hashNum(townKeyOf(t)) % 28);
}
function townFallbackHtml() {
  const t = myTown(); if (!t) return '';
  const near = REGIONS[regionId()] || R();
  const hub = t.hub ? REGIONS[t.hub] : null;
  const note = t.hub ? '같은 시·군·구 안' : (t.note || '차로 1시간');
  return `<div class="tfall">
    <div class="tfh">📍 ${esc(t.dong)} · 아직 거점 전 동네입니다 <i>빈 화면 없이 오늘 할 일을 만듭니다</i></div>
    <div class="tfr"><b>①</b><span><b>1365·VMS 공고 자동 매칭</b> — ${esc(t.regionName)} 공고 ${townFeedCount()}건 중 ${esc(t.dong)} 기준으로 ${townActs().length}건을 맞췄습니다 <i>체험: 예시 공고</i></span></div>
    <div class="tfr"><b>②</b><span><b>온라인 나눔 · 1인 줍깅 · 재택 봉사</b> — ${townOnlineActs().length}건은 어느 동네에서나 오늘 열립니다</span></div>
    <div class="tfr"><b>③</b><span><b>가까운 거점</b> ${esc(near.emoji)} ${esc(near.short)} · ${esc(note)} — ${esc(t.dong)}에서 100명이 모이면 ${REGION_IDS.length + 1}번째 거점이 됩니다</span></div>
    ${hub ? `<div class="tfn">같은 ${esc(hub.short)} 거점 안의 동네입니다. 거점 공고와 함께 보려면 <b>가까운 거점</b>을 눌러 주세요.</div>` : ''}
  </div>`;
}
/* ③ 인접 거점 확장 안내 카드 (거점 전 동네에서 지역 댓글방 자리에 선다) */
function nearHubCard() {
  const t = myTown() || {};
  const near = REGIONS[regionId()] || R();
  const note = t.hub ? '같은 시·군·구 안' : (t.note || '차로 1시간');
  return `<div class="nearhub">
    <div class="nhh"><span class="nhe">${near.emoji}</span><div><div class="nht">가까운 거점 · ${esc(near.short)}</div><div class="nhs">${esc(note)} · 주간 현장 24건 · 거점 ${REGION_IDS.length}곳 중 하나</div></div></div>
    <div class="nhl">${esc(t.dong || '내 동네')} · 아직 「가치온」 거점이 아닙니다. 그래도 오늘 곁은 있습니다 — 위의 1365·VMS 자동 매칭 공고와 온라인·1인 봉사로 시작하세요.</div>
    <div class="nhb">
      <button class="mini" data-act="town-near">인접 거점 공고 보기</button>
      <button class="mini" data-act="pioneer">1호 개척 방장 신청</button>
      <button class="mini" data-act="rboard" data-id="${near.id}">지역 댓글방</button>
    </div>
    <div class="nhn">거점이 되면 이 동네에도 방장·기관이 붙고, 1365 공고가 매일 아침 이 자리에 뜹니다.</div>
  </div>`;
}

function viewHome() {
  const r = R();
  const f = filterId();
  const tz = townZoneOn();
  const town = myTown();
  let acts = tz ? townActs().concat(townOnlineActs()) : r.acts.concat(talentActs()).concat(agencyActs());
  if (f === 'give') acts = acts.filter(a => a.type === 'give');
  else if (f === 'item') acts = acts.filter(a => a.type === 'item');
  else if (f === 'field') acts = acts.filter(a => a.type === 'field');
  else if (f === 'care') acts = acts.filter(a => a.type === 'care');
  else if (f === 'talent') acts = acts.filter(a => a.talent);
  else if (f === 'min') acts = acts.filter(a => (a.tags || []).some(t => t === '시간'));
  else if (f === 'inst') acts = acts.filter(isInst);
  else acts = sortInstFirst(acts);
  if (!tz && dongId() !== 'all') acts = acts.filter(inDong);

  const regions = `<button class="region mytown ${isMyTownHere() ? 'on' : ''}" data-act="town">📍 ${esc(townChipLabel())}${town ? '' : ' 바꾸기'}</button>`
    + REGION_IDS.map(k =>
    `<button class="region ${(k === regionId() && !tz) ? 'on' : ''}" data-act="region" data-id="${k}">${REGIONS[k].emoji} ${REGIONS[k].short}</button>`).join('')
    + `<button class="region nation" data-act="ops">🇰🇷 전국 17개 시·도</button>`;
  const dongs = dongsOf();
  const dg = dongId();
  const dongChips = tz
    ? `<div class="dongs">
      <span class="dlabel">📍 ${esc(townName(town))}</span>
      <button class="dong on" data-act="town-home">내 동네</button>
      <button class="dong" data-act="town-near">가까운 거점 ${esc(r.short)}</button>
    </div>`
    : `<div class="dongs">
      <span class="dlabel">📍 ${esc(r.short)} 동네</span>
      <button class="dong ${dg === 'all' ? 'on' : ''}" data-act="dong" data-id="all">전체</button>
      ${dongs.map(d => `<button class="dong ${dg === d ? 'on' : ''}" data-act="dong" data-id="${esc(d)}">${esc(d)}</button>`).join('')}
    </div>`;
  const townBar = townBarHtml();
  const fallback = tz ? townFallbackHtml() : '';
  const urgents = tz ? townUrgent() : r.urgent.filter(inDong);
  const sn = seasonNow();
  const rb = regionBoardOf(regionId());
  const rbFirst = rb[0] || { t: '아직 글이 없습니다. 오늘의 봉사 동행을 가장 먼저 남겨 보세요.', e: '🗣️' };
  const T = function (k) { return I18N.t(k); };
  const ko = I18N.lang() === 'ko';

  /* 1면 맨 앞 — 첫 서약·환영 댓글 → 포토 히어로 → 대표 선행 → 국가별 안내 */
  const top = firstPledgeCard() + heroPhoto() + signatureCard() + countryNote();

  if (!ko) {
    const empty = `<div class="card empty"><div style="font-size:26px">🌱</div><div class="et">${T('today.title')}</div></div>`;
    return top + `
      <div class="sec"><h2>${T('today.title')} <span class="cnt">${acts.length}</span></h2><span class="more">${T('today.more')}</span></div>
      <div class="list" id="actlist">${acts.length ? acts.slice(0, 6).map(actCardGlobal).join('') : empty}</div>
      <div class="cnote"><div class="hours">🌐 ${T('today.feednote')}</div></div>
      <div class="sec"><h2>${T('stories.title')}</h2><span class="more">${T('stories.more')}</span></div>
      ${storyPhotos()}
      <div class="sec"><h2>${T('tiles.title')}</h2><span class="more">${T('tiles.more')}</span></div>
      ${featureTiles()}
      ${adSlot('GACHI ON · global edition — 0 cost, ad-supported')}
      <div class="homefoot">
        <div class="q">${T('foot.quote')}</div>
        <div class="qq">${T('foot.by')}</div>
        <div class="qq">${T('foot.demo')}</div>
      </div>
      <div style="height:18px"></div>`;
  }

  return top + `
    ${bannerHtml()}
    ${kwBarHtml()}
    ${shareLineHtml()}
    ${townBar}
    <div class="regions">${regions}</div>
    ${dongChips}
    ${frontNine()}
    ${fallback}
    <div class="feedline">🔗 <b>1365·VMS 연동</b> ${tz ? `${esc(town.regionName)} 공고 ${townFeedCount()}건 · ${esc(town.dong)} 기준 자동 매칭` : `${r.name} 공고 ${r.feed ? r.feed.count : '—'}건`} · 오늘 06:00 갱신 · 봉사실적 이관 <i>체험</i></div>
    <div class="promise">
      <button class="pr ${f === 'give' ? 'on' : ''}" data-act="filter" data-f="give"><div class="e">${T('promise.3e')}</div><div class="t">${T('promise.3t')}</div><div class="s">${T('promise.3s')}</div></button>
      <button class="pr ${f === 'min' ? 'on' : ''}" data-act="filter" data-f="min"><div class="e">${T('promise.1e')}</div><div class="t">${T('promise.1t')}</div><div class="s">${T('promise.1s')}</div></button>
      <button class="pr" data-act="vows"><div class="e">${T('promise.2e')}</div><div class="t">${T('promise.2t')}</div><div class="s">${T('promise.2s')}</div></button>
    </div>
    <div class="chips">
      ${FILTERS.map(x => `<button class="chip ${f === x.id ? 'on' : ''}" data-act="filter" data-f="${x.id}">${x.n}</button>`).join('')}
    </div>
    <div class="sec"><h2>${T('today.title')}${(tz ? town.dong : (dg === 'all' ? '' : dg)) ? ' · ' + esc(tz ? town.dong : dg) : ''} <span class="cnt">${acts.length}</span></h2><span class="more">${T('today.more')}</span></div>
    ${f === 'inst'
      ? `<div class="instnote on">🏛️ <b>기관 담당자 동반 · 검증 공고만</b> — 기관이 담당자를 붙여 올린 공고 ${acts.length}건입니다. <button class="mini" data-act="filter" data-f="all">전체 보기</button></div>`
      : `<div class="instnote">🏛️ <b>기관 담당자 동반 · 검증 공고 우선</b> — 출시 첫 1~2달은 기관 담당자가 함께 서는 공고를 먼저 보여 드립니다. 개척 방장 모임에는 공공장소·소그룹 안내가 붙습니다. <button class="mini" data-act="filter" data-f="inst">검증 공고만 보기</button></div>`}
    <div class="list" id="actlist">
      ${acts.length ? acts.map(actCard).join('') : `<div class="card empty"><div style="font-size:26px">🌱</div><div class="et">${tz ? '이 필터에 맞는 곁이 오늘은 없습니다' : '이 동네의 곁은 아직 비어 있어요'}</div><div class="es">${tz ? '필터를 <b>전체</b>로 바꾸거나, 온라인 나눔·1인 봉사로 오늘 곁을 만들 수 있습니다.' : (dg === 'all' ? '필터를 바꾸거나' : '동네를 <b>전체</b>로 바꾸거나') + ' 내일 새로 열리는 곁을 기다려 주세요.'}</div></div>`}
    </div>
    ${tz ? nearHubCard() : `<button class="rboardcard" data-act="rboard" data-id="${r.id}">
      <div class="rbi">🗣️</div>
      <div class="rbb">
        <div class="rbt">${r.short} 지역 댓글방 <i>봉사 전용</i><i>🧹 ${CLEAN.boardDays}일 정리</i></div>
        <div class="rbl">${esc(rbFirst.t)}</div>
      </div>
      <div class="rbc">${rb.length}개<i>→</i></div>
    </button>`}
    <div class="sec"><h2>📒 현장 활동 원장 · 금액 0원</h2><span class="more">사람 + 시간 + 물품 + 기록</span></div>
    <div class="list single">${ledgerCards()}</div>
    ${gateCard()}
    ${levelCard()}
    ${memberOf() ? '' : memberCard()}
    <div class="season">
      <div class="sh"><span class="semoji">${sn.e}</span>${sn.title}<span class="pill ok">${sn.now}</span></div>
      <div class="sline">${sn.line}</div>
      <div class="sitems">${sn.items.map(i => `<span>${i[0]} <b>${i[1]}</b></span>`).join('')}</div>
      <div class="sfoot"><span>${sn.n} · 자동 캠페인 ${sn.period}</span><button class="mini" data-act="season" data-id="${sn.id}">캠페인 보기 →</button></div>
    </div>
    <div class="sseason">${SEASONS.map(s => `<button class="chip ${s.id === sn.id ? 'on' : ''}" data-act="season-set" data-id="${s.id}">${s.e} ${s.n.split(' · ')[0]}</button>`).join('')}</div>
    ${honorHomeCard()}
    ${adSlot('1면 중간 배너 광고 — 이용자 결제 0원')}
    <div class="sec"><h2>🟠 지금, 곁이 필요한 곳</h2><span class="more">${dg === 'all' ? '오늘 마감' : esc(dg) + ' 기준'}</span></div>
    <div class="list single">${urgents.length ? urgents.map(urgentCard).join('') : `<div class="card empty"><div style="font-size:26px">🌱</div><div class="et">이 동네의 긴급 곁은 오늘 없습니다</div><div class="es">다른 동네를 보거나, 내일 새로 열리는 곁을 기다려 주세요.</div></div>`}</div>
    <div class="sec"><h2>💌 도착한 감사 답장</h2><span class="more">현장에서 이어진 마음</span></div>
    <div class="thanks">${thanksList().slice(0, 6).map((t, i) => `<button class="thank" data-act="thanks" data-i="${i}">
      <div class="te">${t.e}</div>
      <div class="tw">${esc(t.who)}</div>
      <div class="tl">${esc(t.line)}</div>
      <div class="tb">${esc(t.by)} · ${esc(t.kind)}</div>
    </button>`).join('')}</div>
    <div class="sec"><h2>🏢 기업·동호회 ESG 챌린지</h2><span class="more">팀으로 서면 오래 갑니다</span></div>
    <div class="list single">${esgHomeCard()}</div>
    <div class="sec"><h2>📷 사진으로 보는 현장</h2><span class="more">이번 주 전국</span></div>
    ${storyPhotos()}
    <div class="sec"><h2>${T('stories.title')}</h2><span class="more">${tz ? '가까운 ' + esc(r.short) + ' 거점의 기록' : '현장에서 남긴 기록'}</span></div>
    <div class="stories">${storyCards(r)}</div>
    <div class="sec"><h2>📸 현장 후기</h2><span class="more" data-act="reviews-all">${tz ? '가까운 거점 후기 →' : '전체 보기 →'}</span></div>
    <div class="rvrow">${allReviews(3).map(x => rvHtml(x.r, x.a.ttl)).join('') || `<div class="card empty"><div class="et">아직 후기가 없어요</div></div>`}</div>
    <div class="honorbanner"><button class="hb-in" data-act="honor">🏅 이달의 우수봉사 — 실제 현장 출석·노쇼 0회·감사 답장·정성 후기로 선정 · 특별가산점 +${HONOR_BONUS}점</button></div>
    <div class="homefoot">
      <div class="q">${T('foot.quote')}</div>
      <div class="qq">${T('foot.by')}</div>
    </div>
    <div style="height:18px"></div>`;
}

/* ============================================================
   🌱 첫 서약 · 환영 댓글 — 신규 회원에게만 1면 맨 앞
   서약을 남기면 카드는 내려가고 '내 선행'의 기록으로 보관됩니다.
   ============================================================ */
const FP_KEY = 'gachi.firstPledge.v1';
let fpChecked = [false, false, false, false, false];
let fpDraft = '';
function fpData() { return S.get(FP_KEY, null); }
function fpAllOn() { return fpChecked.every(Boolean); }
function fpLen() { return String(fpDraft || '').replace(/\s+/g, '').length; }
function fpCanSend() { return fpAllOn() && fpLen() >= 10; }
function fpVowText(i) { return I18N.t('fp.vow' + (i + 1)); }

function firstPledgeCard() {
  if (fpData()) return '';
  const T = function (k) { return I18N.t(k); };
  const vows = [0, 1, 2, 3, 4].map(function (i) {
    return `<button class="fpvow ${fpChecked[i] ? 'on' : ''}" data-act="fp-vow" data-i="${i}" aria-pressed="${fpChecked[i] ? 'true' : 'false'}">
      <span class="n">${i + 1}</span><span style="min-width:0;flex:1">${T('fp.vow' + (i + 1))}</span><span class="ck">✓</span>
    </button>`;
  }).join('');
  return `<div class="fpcard" id="fpcard">
    <div class="fph">
      <div class="fpseal">${gachiSymbol('', 44)}</div>
      <div style="min-width:0">
        <div class="fpk"><span>${T('fp.kicker')}</span><i>NEW</i></div>
        <h2>${T('fp.title')}</h2>
      </div>
    </div>
    <div class="fps">${T('fp.sub')}</div>
    <div class="fpsteps"><span>① ${T('fp.step1')}</span><span>② ${T('fp.step2')}</span><span>③ ${T('fp.step3')}</span></div>
    <div class="fpvows">${vows}</div>
    <button class="fpall" data-act="fp-all">${fpAllOn() ? '✓ ' + T('fp.allon') : '＋ ' + T('fp.all')}</button>
    ${fpAllOn() ? `<div class="fpwrite">
      <textarea id="fptext" maxlength="140" rows="2" aria-label="${esc(T('fp.kicker'))}" placeholder="${esc(T('fp.placeholder'))}">${esc(fpDraft)}</textarea>
      <div class="fpmeta"><span>${T('fp.hint')}</span><span class="${fpCanSend() ? 'ok' : ''}">${String(fpDraft || '').length}/140</span></div>
    </div>
    <button class="fpgo" data-act="fp-send" ${fpCanSend() ? '' : 'disabled'}>${T('fp.cta')}</button>`
      : `<div class="fphint">✍️ ${T('fp.openHint')}</div>`}
    <div class="fpfoot"><span>🌱 ${T('fp.only')}</span></div>
  </div>`;
}

function submitFirstPledge() {
  if (fpData()) return 'done';
  if (!fpAllOn()) return 'vows';
  const txt = String(fpDraft || '').trim();
  if (String(txt).replace(/\s+/g, '').length < 10) return 'short';
  S.set(FP_KEY, {
    at: Date.now(), vows: fpChecked.slice(), text: txt.slice(0, 140),
    region: regionId(), lang: I18N.lang()
  });
  if (!welcomeDone()) {
    S.set('gachi.welcome', { at: Date.now(), n: txt.length, vow: '', text: txt.slice(0, 140), account: '1인 1계정', region: regionId() });
    addRec('welcome', WELCOME.pts, {
      src: 'welcome', region: regionId(), ttl: '🌱 첫 서약 · 환영 댓글', e: '🌱',
      journal: txt.slice(0, 140), badge: '🌱 첫 서약',
      thanks: '첫 인사 고맙습니다. 이 한 줄이 이웃에게 닿는 첫걸음입니다.', thanksFrom: '같이 운영팀'
    });
  } else {
    addRec('pledge', 0, {
      src: 'pledge', region: regionId(), ttl: '🌱 첫 서약 · 환영 댓글', e: '🌱',
      journal: txt.slice(0, 140), badge: '🌱 첫 서약'
    });
  }
  logConsent('첫 서약 · 환영 댓글');
  fpChecked = [false, false, false, false, false];
  fpDraft = '';
  return true;
}

/* ---------- 포토 히어로 ---------- */
function heroPhoto() {
  const T = function (k) { return I18N.t(k); };
  return `<section class="hero-ph">
    <img class="bg" src="img/hero.jpg" alt="GACHI ON — volunteers sharing a warm meal">
    <div class="veil"></div>
    <div class="inner">
      <div class="brandrow">${gachiSymbol('', 38)}<div class="browt"><b>GACHI ON</b><span>${T('hero.kicker')}</span></div></div>
      <span class="badge">🌿 ${T('hero.badge')}</span>
      <h1>${T('hero.t1')}<em>${T('hero.t2')}</em></h1>
      <p>${T('hero.sub')}</p>
      <div class="herobtns">
        <button class="hbtn" data-act="gotoacts">${T('hero.cta1')}</button>
        <button class="hbtn ghost" data-act="vows">${T('hero.cta2')}</button>
      </div>
    </div>
    <span class="credit">GACHI ON · 2026</span>
  </section>`;
}

/* ---------- 대표 선행 포스팅 (간판) ---------- */
function signatureCard() {
  const T = function (k) { return I18N.t(k); };
  const s = I18N.sig();
  const st = I18N.parts('sig.stats');
  return `<div class="sigwrap">
    <div class="sigkicker"><i></i>${T('sig.kicker')} · ${esc(s.place)}</div>
    <button class="sigcard" data-act="sig-open">
      <img src="img/story-meal.jpg" alt="${esc(s.title)}">
      <div class="sigbody">
        <div class="sighead">${T('sig.head')}</div>
        <div class="sigtitle">${esc(s.title)}</div>
        <div class="siglead">${esc(s.body)}</div>
        <div class="sigstats">
          <div><b>${esc(s.stats[0])}</b><span>${esc(st[0] || '')}</span></div>
          <div><b>${esc(s.stats[1])}</b><span>${esc(st[1] || '')}</span></div>
          <div><b>${esc(s.stats[2])}</b><span>${esc(st[2] || '')}</span></div>
        </div>
        <div class="sigmore"><span>${T('sig.cta')} →</span><em>${esc(s.by)}</em></div>
      </div>
    </button>
  </div>`;
}

function openSignature() {
  const T = function (k) { return I18N.t(k); };
  const s = I18N.sig();
  openSheet(`<h3>${T('sheet.sigTitle')}</h3>
    <div class="sub">${esc(s.place)} · ${esc(s.by)}</div>
    <div class="sigsheet">
      <img src="img/story-meal.jpg" alt="${esc(s.title)}">
      <div class="sigtitle" style="font-family:'Jua',sans-serif;font-size:22px;line-height:1.3;margin-top:12px;color:#0F172A">${esc(s.title)}</div>
      <div class="ssb">${esc(s.body)}</div>
      <div class="ssq">${esc(s.quote)}</div>
      <div class="cleanrows" style="margin-top:12px">
        <div class="clrow"><b>${esc(s.stats[0])}</b><span>${esc(I18N.parts('sig.stats')[0] || '')}</span></div>
        <div class="clrow"><b>${esc(s.stats[1])}</b><span>${esc(I18N.parts('sig.stats')[1] || '')}</span></div>
        <div class="clrow"><b>${esc(s.stats[2])}</b><span>${esc(I18N.parts('sig.stats')[2] || '')}</span></div>
      </div>
    </div>
    <button class="btn wide" style="margin-top:14px" data-act="fp-go">${T('sheet.seeStory')}</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="cls">${T('sheet.close')}</button>`);
}

/* ---------- 사진으로 보는 현장 ---------- */
function storyPhotos() {
  return `<div class="phostories"><div class="phos">
    ${I18N.stories().map(function (s, i) {
      return `<button class="pho" data-act="story-open" data-i="${i}">
        <img src="${s.img}" alt="${esc(s.title)}">
        <div class="pc"><div class="pt">${esc(s.tag)}</div><div class="pn">${esc(s.title)}</div><div class="pm">${esc(s.meta)}</div></div>
      </button>`;
    }).join('')}
  </div></div>`;
}
function openStoryPhoto(i) {
  const s = I18N.stories()[parseInt(i, 10) || 0];
  if (!s) return;
  openSheet(`<h3>${I18N.t('sheet.storyTitle')}</h3>
    <div class="sub">${esc(s.tag)} · ${esc(s.meta)}</div>
    <div class="sigsheet">
      <img src="${s.img}" alt="${esc(s.title)}">
      <div class="sigtitle" style="font-family:'Jua',sans-serif;font-size:21px;line-height:1.32;margin-top:12px">${esc(s.title)}</div>
      <div class="ssb">${esc(s.meta)}</div>
    </div>
    <button class="btn wide" style="margin-top:14px" data-act="fp-go">${I18N.t('sheet.seeStory')}</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="cls">${I18N.t('sheet.close')}</button>`);
}

/* ---------- 국가별 봉사 맥락 ---------- */
function countryNote() {
  const T = function (k) { return I18N.t(k); };
  const flags = { ko: '🇰🇷', en: '🌍', ja: '🇯🇵', zh: '🇨🇳', es: '🇪🇸' };
  const L = I18N.lang();
  return `<div class="cnote">
    <div class="ch"><span class="flag">${flags[L] || '🌍'}</span><span class="ct">${T('country.title')}</span><span class="cl">${T('country.money')}</span></div>
    <div class="inst">🏛️ ${T('country.inst')}</div>
    <div class="hours">⏳ ${T('country.hours')}</div>
    <div class="note">${T('country.note')}</div>
  </div>`;
}

/* ---------- 기능 타일 (글로벌 에디션) ---------- */
function featureTiles() {
  const T = function (k) { return I18N.t(k); };
  return `<div class="tiles">${[1, 2, 3, 4, 5, 6].map(function (i) {
    return `<div class="tl"><b>${T('tile.' + i + 't')}</b><span>${T('tile.' + i + 'd')}</span></div>`;
  }).join('')}</div>`;
}

/* ---------- 내 서약 기록 (내 선행) ---------- */
function pledgeRecordCard() {
  const T = function (k) { return I18N.t(k); };
  const d = fpData();
  if (!d) {
    return `<div class="pledgerec empty">
      <div class="prh"><span class="dot"></span><b>${T('me.pledge')}</b><span>NEW</span></div>
      <div class="prnote" style="margin-top:8px">${T('me.empty')} · ${T('me.emptySub')}</div>
      <button class="prcta" data-act="fp-go">${T('me.goPledge')}</button>
    </div>`;
  }
  const vows = (d.vows || []).map(function (on, i) { return on ? `<span>✓ ${esc(MY_FP_VOW(i))}</span>` : ''; }).join('');
  return `<div class="pledgerec">
    <div class="prh"><span class="dot"></span><b>${T('me.signed')}</b><span>${I18N.lang().toUpperCase()}</span></div>
    <div class="prdate">${T('me.recorded')} · ${esc(I18N.date(d.at))} · ${T('me.region')} ${esc(regionShortName(d.region))}</div>
    <div class="prvows">${vows}</div>
    <div class="prtext">“${esc(d.text || '')}”</div>
    <div class="pract"><button class="ghost" data-act="fp-reset">${T('me.undo')}</button></div>
    <div class="prnote">${T('me.moved')}<br>${T('me.undoNote')}</div>
  </div>`;
}
function MY_FP_VOW(i) { return I18N.t('fp.vow' + (i + 1)); }
function regionShortName(id) {
  try { return (REGIONS[id] && REGIONS[id].short) || id || ''; } catch (e) { return ''; }
}
/* ============ 계절 캠페인 · ESG · 활동 원장 카드 ============ */
function seasonNow() {
  const id = S.get('gachi.season', 'winter');
  return SEASONS.find(s => s.id === id) || SEASONS[0];
}
function esgStats() {
  const st = esgState();
  return ESG_TEAMS.map(t => ({
    t,
    h: t.h + (st.team === t.id ? st.h : 0),
    f: t.f + (st.team === t.id ? st.f : 0)
  }));
}
function esgHomeCard() {
  const list = esgStats();
  const tot = list.reduce((s, x) => s + x.h, 0);
  const totF = list.reduce((s, x) => s + x.f, 0);
  return `<article class="card esgcard" data-act="esg">
    <div class="act"><div class="tile">🏢</div><div class="body">
      <div class="ttl">이번 달 ${list.length}개 팀 · ${tot}시간 · 비품 ${totF}개</div>
      <div class="org">공동 목표(목표 시간 + 비품 나눔)를 팀으로 채우는 체험 방 · 결제 없음</div>
    </div></div>
    <div class="esgbars">${list.map(x => `<div class="eb"><span>${x.t.e} ${x.t.n}</span><i><b style="width:${Math.min(100, Math.round(x.h / x.t.th * 100))}%"></b></i></div>`).join('')}</div>
    <div class="lfoot"><span class="lgok make">기업 ESG 챌린지 · 결제 0원</span><span class="more">챌린지 방 열기 →</span></div>
  </article>`;
}
function ledgerCards() {
  const r = R();
  const base = townZoneOn() ? townActs() : r.acts.filter(inDong);
  const acts = base.filter(a => a.pts >= 10).slice(0, 2);
  if (!acts.length) return `<div class="card empty"><div class="et">아직 활동 원장이 없어요</div><div class="es">현장 봉사가 열리면 사람·시간·물품·기록이 함께 남습니다.</div></div>`;
  return acts.map(a => {
    const v = ledgerView(a.id);
    return `<article class="card" data-act="ledger" data-id="${a.id}">
      <div class="ledtop"><span class="le">${a.e}</span><div><div class="lt">${a.ttl}</div><div class="ls">${a.org} · ${a.when}</div></div></div>
      <div class="lg3">
        <div><b>${v.b.people}</b><span>인력 참여</span></div>
        <div><b>${v.b.itemCount}</b><span>${v.b.itemLabel}</span></div>
        <div><b>${v.records}</b><span>남긴 기록</span></div>
      </div>
      <div class="lbal"><span>물품·비품 ${v.b.supplies.length}종 · 현장 기록 ${v.records}건</span><b>금액 0원</b></div>
      <div class="lfoot"><span class="lgok">기관 기록 보관함 전달</span><span class="more">${v.moved > 0 ? '전달 완료 ✓' : '원장 열기 →'}</span></div>
    </article>`;
  }).join('');
}

/* ============ 이웃의 변화 ============ */
function storyCards(r) {
  const mine = myJournals().filter(x => x.change).slice(0, 2).map(x => ({
    e: x.e || '🌿', who: '나의 기록', line: x.change, by: (x.ttl || '현장 기록') + ' · ' + dateStr(x.at), mine: true
  }));
  const all = mine.concat(r.stories);
  lastStories = all;
  return all.map((s, i) => `<button class="story ${s.mine ? 'mine' : ''}" data-act="story" data-i="${i}">
      <div class="se">${s.e}</div>
      <div class="sw">${esc(s.who)}</div>
      <div class="sl">${esc(s.line)}</div>
      <div class="sb">${esc(s.by)}</div>
    </button>`).join('');
}

function dateStr(at) {
  const d = new Date(at || Date.now());
  return (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
}

/* ============ 화면: 같이 갈까요 ============ */
const POOL = [
  { n: '민지', e: '🧑‍🌾', g: 'F' }, { n: '수아', e: '👩‍🍳', g: 'F' }, { n: '영호', e: '🧑‍💻', g: 'M' },
  { n: '가은', e: '👩‍🎓', g: 'F' }, { n: '정민', e: '🧑‍🎨', g: 'F' }, { n: '도현', e: '🧑‍🔧', g: 'M' }
];
function group() { return S.get('gachi.group', null); }
function composeLine(g) {
  const all = [{ n: '나', g: 'ME' }].concat(g.members || []);
  const rule = matchRule(all, g.duoSame);
  return `<div class="compose ${rule.ok ? 'ok' : 'no'}">👥 ${all.map(m => m.n).join(' · ')} — ${all.length}인 ${rule.ok ? '✓ ' + rule.why : '✕ ' + rule.why}</div>`;
}
function roomInfo(g) {
  const cap = g.cap || 6;
  const n = (g.members || []).length + 1;
  return { cap: cap, n: n, full: n >= cap, staff: g.staff || ((R().places[0] || {}).n || R().name) + ' 담당자' };
}
function commentsOf(key) {
  const kk = (!key || key === 'group') ? '' : key;
  const k = kk ? 'gachi.comments.' + kk : 'gachi.comments';
  const seed = kk ? [
    { n: '인솔자', e: '🧑‍🌾', sp: 0, t: '이번 주 준비물은 장갑과 마스크입니다. 10분 전에 기관 앞에서 뵙겠습니다.', at: Date.now() - 7200000 },
    { n: '함께하는 사람', e: '🌿', t: '처음 참여합니다. 잘 부탁드립니다.', at: Date.now() - 5400000 }
  ] : [
    { n: '김도현 인솔자', e: '🧑‍🔧', sp: 0, t: '내일 비 소식이 있습니다. 우산 하나씩 챙겨 주세요.', at: Date.now() - 86400000 },
    { n: '민지', e: '🧑‍🌾', sp: 0, t: '10분 전에 기관 앞에서 뵙겠습니다!', at: Date.now() - 3600000 }
  ];
  const saved = S.get(k, null);
  return (saved || seed).slice(0, 12);
}
function addComment(text, key) {
  const t = String(text || '').trim();
  const kk = (!key || key === 'group') ? '' : key;
  const k = kk ? 'gachi.comments.' + kk : 'gachi.comments';
  if (roomClosed(key || 'group')) return false;
  if (!gateComment()) return false;          // 댓글 게이트 — 선행포인트 10점 이상
  if (!t || t.length > 500) return false;
  const g = piiGuard(t);
  piiLogAdd(g.types, '모임방 댓글', t);
  const list = commentsOf(key);
  list.unshift({ n: '나', e: '🌿', t: g.text, at: Date.now(), me: true, sp: 0, pii: g.types });
  S.set(k, list.slice(0, 12));
  return true;
}

/* ============ 모임방 상태 · 퇴장 즉시 종료 ============ */
function roomState(key) {
  const st = S.get('gachi.room.' + (key || 'group'), null);
  return st && st.status ? st : { status: 'open', at: 0 };
}
function roomClosed(key) { return roomState(key || 'group').status === 'closed'; }
function openRoom(key) { S.set('gachi.room.' + (key || 'group'), { status: 'open', at: 0 }); return true; }
function leaveRoom(key) {
  const k = key || 'group';
  if (roomClosed(k)) return false;
  S.set('gachi.room.' + k, { status: 'closed', at: Date.now(), by: '퇴장' });
  return true;
}
function roomDayLabel(key) {
  const st = roomState(key || 'group');
  if (st.purged) return dateStr(st.purged) + ' 자동 청소 완료';
  return CLEAN.roomDays + '일 뒤 자동 청소 예정';
}

/* ============ 현장관계자 1:1 챗 (참여자끼리는 차단) ============ */
function dmKey(key, who) { return 'gachi.dm.' + key + '.' + who; }
function staffName(g) { return (g && g.staff) ? g.staff : (((R().places[0] || {}).n) || R().name) + ' 담당자'; }
function dmOf(key, who, label) {
  const saved = S.get(dmKey(key, who), null);
  if (saved) return saved;
  if (who !== 'staff') return [];
  return [{ n: label || '현장관계자', e: '🧑‍🔧', staff: true,
    t: '지각·위치·준비물 문의는 여기로 한 줄만 남겨 주세요. 모임이 끝나고 방을 나가면 이 대화도 함께 종료됩니다.',
    at: Date.now() - 3600000 }];
}
function addDM(key, who, text) {
  const t = String(text || '').trim();
  if (who !== 'staff') return false;          // 참여자 간 사적 1:1 챗 차단
  if (roomClosed(key)) return false;          // 퇴장 후 재전송 차단
  if (!t || t.length > 500) return false;
  const g = piiGuard(t);
  piiLogAdd(g.types, '관계자 1:1 챗', t);
  const list = dmOf(key, 'staff');
  list.push({ n: '나', e: '🌿', t: g.text, at: Date.now(), me: true, sp: 0, pii: g.types });
  S.set(dmKey(key, 'staff'), list.slice(-40));
  return true;
}

/* ============ 전체 지역별 공개 댓글방 (10개 거점 · 500자) ============ */
function regionBoardKey(id) { return 'gachi.rboard.' + (REGIONS[id] ? id : regionId()); }
function regionBoardSeed(id) {
  const r = REGIONS[id] || R();
  const a = (r.acts || [])[0] || {};
  const u = (r.urgent || [])[0] || {};
  const m = (r.meets || [])[0] || {};
  const g = (r.places || [])[0] || {};
  const at = Date.now();
  return [
    { n: '동네지기', e: '🏘️', tag: '동행', sp: 0, at: at - 2 * 3600000,
      t: (a.place || r.short) + ' 근처 ' + (a.ttl || '이번 주 봉사') + ' 같이 가실 분 계신가요? ' + (a.when || '이번 주') + '에 30분이면 충분합니다.' },
    { n: '봉사소식', e: '📢', tag: '제보', at: at - 5 * 3600000,
      t: (r.short || r.name) + '에 새 일손이 올라왔어요. ' + (u.ttl || '긴급 현장') + ' — ' + (u.left || '오늘 마감') + '. ' + (g.n || r.name) + '에서 출발합니다.' },
    { n: '준비물 나눔', e: '🧤', tag: '준비물', sp: 0, at: at - 8 * 3600000,
      t: '이번 주 현장은 장갑과 마스크가 필요합니다. 여분 있으신 분은 댓글로 알려 주세요. 나눠 쓰면 됩니다.' },
    { n: '이어짐', e: '💌', tag: '모임', at: at - 26 * 3600000,
      t: (m.n || '동네 모임') + '에서 다음 주에도 함께할 분을 찾고 있어요. 처음 오셔도 인솔자가 함께 섭니다.' },
    { n: '안내', e: '✍️', tag: '안내', at: at - 50 * 3600000,
      t: '현장 기록은 돌아오는 길에 한 줄만 남겨도 됩니다. 사진은 얼굴을 가리고, 허락받은 것만 남겨 주세요.' }
  ];
}
function regionBoardOf(id) {
  const saved = S.get(regionBoardKey(id), null);
  return saved || regionBoardSeed(id);
}
function addRegionPost(text, id) {
  const t = String(text || '').trim();
  if (!gateComment()) return false;          // 댓글 게이트 — 선행포인트 10점 이상
  if (!t || t.length > 500) return false;
  const g = piiGuard(t);
  piiLogAdd(g.types, '지역 댓글방', t);
  const list = regionBoardOf(id);
  list.unshift({ n: '나', e: '🌿', t: g.text, at: Date.now(), me: true, tag: '나눔', sp: 0, pii: g.types });
  S.set(regionBoardKey(id), list.slice(0, 40));
  return true;
}

/* ============ 자동 청소(TTL) — 트래픽·데이터 최소화 ============ */
const CLEAN = { roomDays: 7, boardDays: 30 };
function cleanStats() {
  const st = S.get('gachi.clean', null);
  return st || { at: 0, board: 0, room: 0 };
}
function purgeOld(now) {
  const t = (now == null) ? Date.now() : now;
  let board = 0, room = 0;
  REGION_IDS.forEach(function (id) {
    const k = 'gachi.rboard.' + id;
    const raw = S.get(k, null);
    if (!raw || !raw.length) return;
    const keep = raw.filter(function (p) { return (p.at || 0) > t - CLEAN.boardDays * 86400000; });
    board += raw.length - keep.length;
    if (keep.length !== raw.length) S.set(k, keep);
  });
  S.keys('gachi.room.').forEach(function (k) {
    const st = S.get(k, null);
    if (!st || st.status !== 'closed' || !st.at) return;
    if (st.at > t - CLEAN.roomDays * 86400000) return;
    if (st.purged) return;
    const key = k.slice('gachi.room.'.length);
    let n = 0;
    const ck = key === 'group' ? 'gachi.comments' : 'gachi.comments.' + key;
    const c = S.get(ck, null);
    if (c && c.length) { n += c.length; S.set(ck, []); }
    S.keys('gachi.dm.' + key + '.').forEach(function (dk) {
      const arr = S.get(dk, []);
      if (arr && arr.length) { n += arr.length; S.set(dk, []); }
    });
    S.set(k, { status: 'closed', at: st.at, by: st.by || '퇴장', purged: t, cleaned: n });
    room += n;
  });
  const prev = cleanStats();
  if (board || room) S.set('gachi.clean', { at: Date.now(), board: (prev.board || 0) + board, room: (prev.room || 0) + room });
  return { board: board, room: room };
}

/* ============ 모임방 1:1 챗 영역 (관계자만) ============ */
function dmSection(g, key) {
  const staff = staffName(g);
  const peers = (g && g.members) || [];
  return `<div class="dmsec">
    <div class="dmt">💬 개별 1:1 챗 <span class="pill ok">현장관계자만</span></div>
    <div class="dms">참여자끼리 사적 1:1 챗은 열리지 않습니다. <b>지각·위치·준비물 문의만</b> 현장관계자와 나눕니다.</div>
    <button class="dmbtn staff" data-act="dm" data-who="staff" data-key="${key}" data-label="${esc(staff)}">
      <span class="de">🧑‍🔧</span><span class="dn"><b>${esc(staff)}</b><i>현장관계자 · 1:1 챗 열기</i></span><span class="dg">→</span>
    </button>
    ${peers.map((m, i) => `<button class="dmbtn locked" data-act="dm" data-who="m${i}" data-key="${key}">
      <span class="de">${m.e}</span><span class="dn"><b>${esc(m.n)}</b><i>참여자 · 사적 1:1 챗 잠김</i></span><span class="dg">🔒</span>
    </button>`).join('')}
    <div class="dmnote">🧹 이 대화는 방을 나가면 즉시 종료되고, 종료 ${CLEAN.roomDays}일 뒤 자동 청소됩니다.</div>
  </div>`;
}

/* --- 현장관계자 1:1 챗 시트 --- */
function openDM(who, key, label) {
  const rk = key || 'group';
  const g = group();
  const staff = label || (g ? staffName(g) : '현장관계자');
  if (roomClosed(rk)) {
    openSheet(`<h3>🔒 종료된 1:1 챗</h3>
      <div class="sub">${dateStr(roomState(rk).at)} 퇴장으로 모임방이 종료되었습니다.<br>관계자 1:1 챗도 함께 닫혔습니다.</div>
      <div class="vownote">🧹 보관 기한<br><span>${roomDayLabel(rk)} · 봉사시간과 정산 기록만 남습니다.</span></div>
      <button class="btn wide" style="margin-top:14px" data-act="rboard" data-id="${regionId()}">지역 댓글방 보기</button>`);
    return;
  }
  if (who !== 'staff') {
    openSheet(`<h3>참여자끼리 1:1 챗은 열리지 않습니다</h3>
      <div class="sub">모임 안에서는 <b>현장관계자(기관 담당자·공식 인솔자)와만</b> 개별 1:1 챗이 열립니다.</div>
      <div class="vownote">🛡️ 왜 이렇게 하나요<br><span>참여자 간 사적 대화는 오해·사적 연락·안전사고로 이어지기 쉽습니다. 모임의 대화는 공지·댓글로 남기고, 개인적인 연락은 관계자를 거칩니다.</span></div>
      <button class="btn wide" style="margin-top:14px" data-act="dm" data-who="staff" data-key="${rk}" data-label="${esc(staff)}">${esc(staff)}에게 1:1 챗 열기</button>`);
    return;
  }
  const list = dmOf(rk, 'staff', staff);
  openSheet(`<h3>💬 ${esc(staff)} · 1:1 챗</h3>
    <div class="sub">현장관계자와만 열리는 개별 대화 · 지각·위치·준비물 문의</div>
    <div class="chat" id="dmlist">${list.map(c => `<div class="cmt ${c.me ? 'me' : ''}"><div class="ca">${c.e}</div><div class="cb"><div class="cw">${esc(c.n)}${c.sp ? markHtml(c.sp) : ''}${c.staff ? ' · 현장관계자' : ''}</div><div class="ct">${esc(c.t)}</div><div class="cd">${dateStr(c.at)}</div></div></div>`).join('')}</div>
    <div class="cwrite">
      <textarea id="chtext" maxlength="500" rows="2" placeholder="예: 10분 늦을 것 같습니다. 먼저 시작하셔도 됩니다."></textarea>
      <div class="crow"><span id="chcount">0/500자</span><button class="btn" data-act="dm-send" data-key="${rk}" data-label="${esc(staff)}">보내기</button></div>
      ${piiHintHtml('chtext', 'piich')}
    </div>
    <div class="note">참여자끼리의 1:1 챗은 열리지 않습니다. 모임방을 나가면 이 대화도 즉시 종료되고, 종료 ${CLEAN.roomDays}일 뒤 자동 청소됩니다.</div>`);
}

/* --- 모임방 나가기 확인 --- */
function openLeaveConfirm(key) {
  const rk = key || 'group';
  openSheet(`<h3>모임방을 나갈까요?</h3>
    <div class="sub">봉사를 마쳤다면, 방을 나가 주세요.<br>사생활 보호와 데이터 비용을 함께 줄입니다.</div>
    <div class="vownote">🚪 나가면 이렇게 됩니다<br><span>① 모임방 댓글 쓰기 즉시 종료 ② 현장관계자 1:1 챗 즉시 종료 ③ 재전송 차단 · 댓글·대화는 종료 ${CLEAN.roomDays}일 뒤 자동 청소<br>봉사시간·활동 원장·감사 답장은 그대로 남습니다.</span></div>
    <button class="btn wide" style="margin-top:14px" data-act="room-leave-ok" data-key="${rk}">나가기 · 즉시 종료</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="cls">계속 함께하기</button>`);
}

/* --- 전체 지역별 공개 댓글방 (봉사 목적 전용) --- */
function openRegionBoard(id) {
  const cur = REGIONS[id] ? id : regionId();
  const r = REGIONS[cur];
  const posts = regionBoardOf(cur);
  buffer('댓글방을 여는 중', 300);
  openSheet(`<h3>🗣️ ${r.short} 지역 댓글방 <span class="pill-demo">봉사 전용</span></h3>
    <div class="sub">봉사 동행 · 현장 제보 · 준비물 조율만 · <b>500자 이내</b><br>잡담·만남·거래 목적 글은 운영정책상 삭제됩니다.</div>
    <div class="rbchips">${REGION_IDS.map(k => `<button class="chip ${k === cur ? 'on' : ''}" data-act="rb-region" data-id="${k}">${REGIONS[k].emoji} ${REGIONS[k].short}</button>`).join('')}</div>
    <div class="rbrule">🔒 공개방입니다. 실명·연락처·외부 링크는 쓰지 않습니다 · <b>선행 ${GATE.commentPts}점 이상만 글쓰기</b> · 신고 3회 시 글쓰기 정지 · 🧹 작성 ${CLEAN.boardDays}일 뒤 자동 청소</div>
    <div class="comments rblist">${posts.length ? posts.map(p => `<div class="cmt ${p.me ? 'me' : ''}"><div class="ca">${p.e || '🌿'}</div><div class="cb"><div class="cw">${esc(p.n)}${p.sp ? markHtml(p.sp) : ''}${p.tag ? ' · ' + esc(p.tag) : ''}</div><div class="ct">${esc(p.t)}</div><div class="cd">${dateStr(p.at)}</div></div></div>`).join('')
      : `<div class="rbempty">지난 댓글은 보관 기한(${CLEAN.boardDays}일)이 지나 자동 정리되었습니다.<br>오늘의 봉사 소식으로 새로 시작해 주세요.</div>`}</div>
    ${gateComment()
      ? `<div class="cwrite">
          <textarea id="rbtext" maxlength="500" rows="2" placeholder="우리 지역 봉사 동행·현장 제보·준비물 조율을 500자 이내로 남겨 주세요."></textarea>
          <div class="crow"><span id="rbcount">0/500자</span><button class="btn" data-act="rb-send" data-id="${cur}">글 남기기</button></div>
          ${piiHintHtml('rbtext', 'piirb')}
        </div>`
      : commentLockHtml()}
    <div class="note">이 방은 「가치온」의 중심인 <b>오늘의 현장 봉사</b>를 돕는 보조 공간입니다. 개인 연락처·외부 링크·모임 목적 외 글은 신고 대상입니다.</div>`);
}

/* ============ 봉사활동 후기란 (현장 기록 완료자만) ============ */
function reviewKey(id) { return 'gachi.review.' + regionId() + ':' + id; }
function reviewSeed(a) {
  const place = a.place || '현장';
  const pool = [
    { n: '민지', e: '🧑‍🌾', sp: 0, t: '처음이라 긴장했는데 인솔자가 먼저 인사해 주셔서 마음이 놓였어요. ' + place + '에서 보낸 시간이 오래 남습니다.' },
    { n: '영호', e: '🧑‍💻', sp: 0, t: (a.ttl || '봉사') + ' — 준비한 것보다 배운 것이 많았습니다.' },
    { n: '수아', e: '👩‍🍳', sp: 0, t: '아이와 함께 갔는데, 돌아오는 길에 “또 오고 싶다”고 하더라고요.' }
  ];
  const TAILS = [
    '다음에도 같은 시간에 서 보려고 합니다.',
    '기록 한 줄 남기고 오니 마음이 가벼웠어요.',
    '준비물은 장갑 하나면 충분했습니다.',
    '돌아오는 길에 동네가 조금 다르게 보였습니다.',
    '처음이신 분께도 이 시간을 권하고 싶어요.',
    '현장 담당자가 끝까지 함께해 주셔서 든든했습니다.'
  ];
  const h = hashNum(a.id);
  return [pool[h % 3], pool[(h + 1) % 3]].map((p, i) => ({
    n: p.n, e: p.e, sp: p.sp, t: p.t + ' ' + TAILS[(h + i * 3) % TAILS.length],
    at: Date.now() - (i + 1) * 86400000, photo: '', verified: true
  }));
}
function reviewsOf(id) {
  const a = findAct(id);
  const saved = S.get(reviewKey(id), null);
  if (saved) return saved;
  if (!a || a.gen) return [];   // 거점 전 동네의 체험 공고에는 예시 후기를 붙이지 않는다
  return reviewSeed(a);
}
function canReview(id) { return !!S.get(doneKey(id), null) && verified(); }
function addReview(id, text, photo) {
  const a = findAct(id);
  const t = String(text || '').trim();
  if (!a || !canReview(id)) return false;
  if (!t || t.length > 500) return false;
  const list = reviewsOf(id);
  list.unshift({ n: '나', e: '🌿', t: t, at: Date.now(), me: true, photo: photo || '', verified: true, sp: 0 });
  S.set(reviewKey(id), list.slice(0, 20));
  return true;
}
function reviewCountOf(id) { return reviewsOf(id).length; }
function allReviews(limit) {
  const out = [];
  R().acts.concat(talentActs()).forEach(function (a) {
    reviewsOf(a.id).forEach(function (r) { out.push({ r: r, a: a }); });
  });
  return out.sort(function (x, y) { return (y.r.at || 0) - (x.r.at || 0); }).slice(0, limit || 8);
}
function rvHtml(r, actName) {
  return `<div class="rv ${r.me ? 'me' : ''}">
    <div class="rvt"><span class="rve">${r.e || '🌿'}</span><b>${esc(r.n)}</b>${r.sp ? markHtml(r.sp, false) : ''}${r.verified ? '<i class="rvok">현장 기록 확인</i>' : ''}<span class="rvd">${dateStr(r.at)}</span></div>
    ${actName ? `<div class="rvact">${esc(actName)}</div>` : ''}
    <div class="rvx">${esc(r.t)}</div>
    ${r.photo ? `<img class="rvp" src="${r.photo}" alt="후기 사진">` : ''}
  </div>`;
}
function openReviews(id) {
  const a = findAct(id);
  if (!a) return;
  const list = reviewsOf(id);
  const ok = canReview(id);
  const done = !!S.get(doneKey(id), null);
  openSheet(`<h3>📸 현장 후기 <span class="pill ok">${list.length}</span></h3>
    <div class="sub">${a.e} <b>${esc(a.ttl)}</b> · ${esc(a.org)}<br>실제 현장 기록을 남긴 사람만 씁니다 · 500자 + 사진 1장</div>
    <div class="rvlist">${list.map(r => rvHtml(r)).join('')}</div>
    ${ok ? `<div class="field"><label>나의 후기 (500자 이내)</label>
        <textarea id="rvtext" maxlength="500" rows="3" placeholder="오늘 가장 마음에 남은 장면 한 가지를 남겨 주세요."></textarea>
        <div class="crow"><span id="rvcount">0/500자</span></div></div>
      <label class="photo">📷 <span>사진 한 장 (선택 · 150KB 이하 자동 압축)</span><input type="file" accept="image/*" id="rv-photo" hidden></label>
      <div id="rv-prev" class="prev"></div>
      <button class="btn wide" style="margin-top:12px" data-act="rv-send" data-id="${id}">후기 남기기</button>`
      : `<div class="lockedbox">${done
        ? '🔒 <b>통합 본인인증을 마치면 후기를 쓸 수 있습니다.</b><br>1인 1계정 확인으로 허위 후기를 막습니다. 인증은 내 선행에서 1분이면 됩니다.'
        : '🔒 <b>현장 기록을 남긴 사람만 후기를 쓸 수 있습니다.</b><br>허위 후기를 막고, 실제로 곁에 선 사람의 이야기만 남깁니다. 봉사 후 기록을 남기면 후기란도 함께 열립니다.'}</div>
        ${done && !verified() ? `<button class="btn wide" style="margin-top:10px" data-act="signup">본인인증 하러 가기</button>` : ''}
        ${!done && isField(a) ? `<button class="btn wide" style="margin-top:10px" data-act="pledge" data-id="${id}">이 현장에 서기</button>` : ''}`}
    <div class="note">후기는 500자 이내 · 사진은 얼굴을 가리고 허락받은 것만 · 신고 시 24시간 내 확인</div>`);
}
function openAllReviews() {
  const list = allReviews(20);
  openSheet(`<h3>📸 현장 후기 모아보기</h3>
    <div class="sub">실제 현장 기록을 남긴 사람만 쓴 후기입니다.<br>500자 + 사진 1장 · 얼굴은 가리고 허락받은 것만</div>
    <div class="rvlist">${list.length ? list.map(x => rvHtml(x.r, x.a.ttl)).join('') : `<div class="rbempty">아직 남겨진 후기가 없습니다.</div>`}</div>
    <button class="btn wide" style="margin-top:12px" data-act="gotoacts">오늘의 곁 보기</button>
    <div class="note">봉사 후기를 기록하면 봉사시간·활동 원장과 함께 남습니다. 댓글·대화와 달리 후기는 현장의 증거로 오래 보관됩니다.</div>`);
}

/* ============ 폰 1면 — 내 동네 후기 · 전국 대표 후기 ============ */
/* 다른 거점의 후기도 읽을 수 있게, 저장 키를 거점 단위로 읽는다 */
function reviewsIn(regId, id) {
  const reg = REGIONS[regId] || R();
  const saved = S.get('gachi.review.' + regId + ':' + id, null);
  if (saved) return saved;
  const a = (reg.acts || []).find(x => x.id === id);
  return a ? reviewSeed(a) : [];
}
function localFrontReviews(limit) {
  const out = [];
  R().acts.concat(talentActs()).forEach(function (a) {
    if (!inDong(a)) return;
    if (a.type === 'give' || a.type === 'item') return;
    reviewsIn(regionId(), a.id).forEach(function (r) { out.push({ r: r, a: a, reg: R().short, region: regionId() }); });
  });
  out.sort(function (x, y) {
    return ((y.r.sp || 0) - (x.r.sp || 0)) || ((y.r.at || 0) - (x.r.at || 0));
  });
  return out.slice(0, limit || 3);
}
function pickUnique(list, n) {
  const out = [], seen = {};
  list.forEach(function (x) {
    if (out.length >= n) return;
    const k = x.r.n;
    if (seen[k]) return;
    seen[k] = 1; out.push(x);
  });
  if (out.length < n) list.forEach(function (x) { if (out.length < n && out.indexOf(x) < 0) out.push(x); });
  return out;
}
function nationalFrontReviews(limit) {
  const out = [];
  REGION_IDS.forEach(function (k, ri) {
    const reg = REGIONS[k];
    const cand = [];
    (reg.acts || []).forEach(function (a) {
      if (a.type === 'give' || a.type === 'item') return;
      reviewsIn(k, a.id).forEach(function (r, i) {
        cand.push({ r: r, a: a, reg: reg.short, region: k,
          score: (r.t || '').length + (hashNum(a.id + r.n + i) % 45) });
      });
    });
    cand.sort(function (x, y) { return y.score - x.score; });
    /* 거점마다 한 사람씩 골고루 — 같은 사람 후기만 줄을 잇지 않게 */
    const byName = {}, names = [];
    cand.forEach(function (x) { if (!byName[x.r.n]) { byName[x.r.n] = x; names.push(x.r.n); } });
    if (names.length) out.push(byName[names[ri % names.length]]);
  });
  out.sort(function (x, y) { return y.score - x.score; });
  return out.slice(0, limit || 4);
}
function f9Item(x) {
  const dn = dongOf(x.a);
  const where = x.reg + (dn ? ' ' + dn : '');
  return `<button class="f9rv" data-act="rvopen" data-region="${x.region}" data-id="${x.a.id}">
      <div class="f9h"><span class="f9e">${x.r.e || '🌿'}</span><b>${esc(x.r.n)}</b><i class="f9ok">현장 기록 확인</i><span class="f9d">${dateStr(x.r.at)}</span></div>
      <div class="f9x">${esc(x.r.t)}</div>
      <div class="f9w">${x.a.e} ${esc(x.a.ttl)} · ${esc(where)}</div>
    </button>`;
}
function frontNine() {
  const tz = townZoneOn();
  const loc = tz ? townOwnReviews(2) : pickUnique(localFrontReviews(6), 2);
  const near = (tz && !loc.length) ? nearFrontReviews(2) : [];
  const nat = pickUnique(nationalFrontReviews(6), 2);
  const dn = localName();
  const localKey = myTown() ? '📍 내 동네 후기' : '📍 내 지역·동네 후기';
  const emptyLoc = tz
    ? `<div class="f9empty"><b>${esc(myTown().dong)}</b>에는 아직 실제 현장 후기가 없습니다.<br>가까운 거점의 기록을 먼저 보여 드립니다.</div>`
    : `<div class="f9empty">이 동네에 오늘 올라온 후기가 아직 없습니다. 동네를 바꾸거나 내일 다시 봐 주세요.</div>`;
  return `<div class="front9">
    <div class="f9top2"><h2>📸 폰 1면 후기</h2><span>${esc(dn)} · 전국 ${REGION_IDS.length}개 거점</span></div>
    <div class="f9grid">
      <section class="f9card">
        <div class="f9k">${localKey}<i>${esc(dn)}</i></div>
        <div class="f9list">${loc.length ? loc.map(f9Item).join('') : emptyLoc}${near.length ? `<div class="f9sub">가까운 ${esc(R().short)} 거점의 현장 기록</div>` + near.map(f9Item).join('') : ''}</div>
        <button class="f9more" data-act="front9" data-id="local">${tz ? esc(myTown().dong) : esc(dn)} 후기 모두 보기 →</button>
      </section>
      <section class="f9card nation">
        <div class="f9k">🇰🇷 전국 대표 우수 후기<i>${REGION_IDS.length}개 거점 · 실제 현장 기록</i></div>
        <div class="f9list">${nat.map(f9Item).join('')}</div>
        <button class="f9more" data-act="front9" data-id="nation">전국 대표 후기 모두 보기 →</button>
      </section>
    </div>
    <div class="f9note">후기는 <b>현장 기록을 남긴 사람</b>만 씁니다 · 후원이 아니라 현장으로 고릅니다</div>
  </div>`;
}
function openFrontReviews(mode) {
  if (mode === 'nation') {
    const list = nationalFrontReviews(REGION_IDS.length);
    openSheet(`<h3>🇰🇷 전국 대표 우수 후기 <span class="pill ok">${REGION_IDS.length}개 거점</span></h3>
      <div class="sub">거점마다 실제 현장 기록을 남긴 사람의 정성 후기를 한 편씩, 사람이 겹치지 않게 골랐습니다.<br>지역을 누르면 그 동네 화면으로 이동합니다.</div>
      <div class="rvlist">${list.map(x => `<div class="rvwrap" data-act="rvgo" data-region="${x.region}" data-id="${x.a.id}">
        <div class="rvreg">${REGIONS[x.region].emoji} ${esc(x.reg)}${dongOf(x.a) ? ' ' + esc(dongOf(x.a)) : ''}</div>
        ${rvHtml(x.r, x.a.ttl)}
      </div>`).join('')}</div>
      <div class="note">대표 후기는 돈이 아니라 <b>현장 기록과 정성 후기</b>로 고릅니다. 500자 이내 · 사진 1장 · 얼굴은 가리고 허락받은 것만</div>`);
    return;
  }
  const list = townZoneOn() ? townOwnReviews(20) : localFrontReviews(20);
  const dn = localName();
  if (townZoneOn()) {
    const near = list.length ? [] : nearFrontReviews(6);
    openSheet(`<h3>📍 ${esc(dn)} 후기 <span class="pill ok">${list.length}</span></h3>
      <div class="sub">${esc(dn)}에서 남겨진 실제 현장 후기입니다.<br>이 동네가 거점이 되면 1365·VMS 공고와 함께 후기가 매일 아침 쌓입니다.</div>
      <div class="rvlist">${list.length ? list.map(x => `<div class="rvwrap" data-act="reviews" data-id="${x.a.id}">
        <div class="rvreg">${x.a.e} ${esc(dn)}</div>
        ${rvHtml(x.r, x.a.ttl)}
      </div>`).join('') : `<div class="rbempty">${esc(myTown().dong)}에는 아직 실제 현장 후기가 없습니다.<br>가까운 ${esc(R().short)} 거점의 기록을 먼저 보여 드립니다.</div>`}</div>
      ${near.length ? `<div class="rvlist">${near.map(x => `<div class="rvwrap" data-act="rvopen" data-region="${x.region}" data-id="${x.a.id}">
        <div class="rvreg">${REGIONS[x.region].emoji} ${esc(x.reg)}${dongOf(x.a) ? ' ' + esc(dongOf(x.a)) : ''}</div>
        ${rvHtml(x.r, x.a.ttl)}
      </div>`).join('')}</div>` : ''}
      <button class="btn wide" style="margin-top:12px" data-act="gotoacts">오늘의 곁 보기</button>
      <div class="note">후기는 현장 기록을 남긴 사람만 씁니다. 동네를 바꾸면 그 동네 공고와 후기만 보입니다.</div>`);
    return;
  }
  openSheet(`<h3>📍 ${esc(dn)} 후기 <span class="pill ok">${list.length}</span></h3>
    <div class="sub">${dongId() === 'all' ? esc(R().short) + ' 전체 동네' : esc(dn) + '에서 남긴 후기'}를 모았습니다.<br>동네를 바꾸면 그 동네 공고와 후기만 보입니다.</div>
    <div class="rvlist">${list.length ? list.map(x => `<div class="rvwrap" data-act="reviews" data-id="${x.a.id}">
      <div class="rvreg">${x.a.e} ${esc(dongOf(x.a) || R().short)}</div>
      ${rvHtml(x.r, x.a.ttl)}
    </div>`).join('') : `<div class="rbempty">이 동네에는 아직 후기가 없습니다. 동네를 바꾸거나 첫 후기를 남겨 보세요.</div>`}</div>
    <button class="btn wide" style="margin-top:12px" data-act="gotoacts">오늘의 곁 보기</button>
    <div class="note">후기는 현장 기록을 남긴 사람만 씁니다. 동네별로 보고, 전국 대표 후기는 홈 1면에서 바로 볼 수 있습니다.</div>`);
}

/* ============ 이달의 우수봉사 · 특별가산점 (사비 0원) ============ */
const HONOR_BONUS = 30;
function honorClaimed() { return S.get('gachi.honor.' + regionId(), null); }
function honorMe() {
  const st = myStats();
  const thanks = thanksList().filter(function (t) { return t.mine; }).length;
  const reviews = allReviews(80).filter(function (x) { return x.r.me; }).length;
  return { field: st.fieldCount, noShow: 0, thanks: thanks, reviews: reviews,
    eligible: st.fieldCount >= 4 && thanks >= 1 && reviews >= 1 };
}
function honorList() {
  const r = R();
  const acts = r.acts || [];
  const seed = [
    { n: '민지', e: '🧑‍🌾', field: 46, thanks: 4, reviews: 14 },
    { n: '영호', e: '🧑‍💻', field: 38, thanks: 3, reviews: 11 },
    { n: '수아', e: '👩‍🍳', field: 52, thanks: 5, reviews: 17 }
  ];
  return seed.map(function (p, i) {
    const a = acts[i % Math.max(1, acts.length)] || {};
    return { n: p.n, e: p.e, field: p.field, noShow: 0, thanks: p.thanks, reviews: p.reviews,
      act: a.ttl || '현장 봉사', org: a.org || r.name, bonus: HONOR_BONUS };
  });
}
function honorHomeCard() {
  const p = honorList()[0];
  const me = honorMe();
  const claimed = honorClaimed();
  return `<button class="honorcard" data-act="honor">
    <div class="hc-e">🏅</div>
    <div class="hc-b">
      <div class="hc-t">이달의 우수봉사 · ${esc(p.n)} 님</div>
      <div class="hc-s">${esc(p.act)} · 현장 ${p.field}시간 · 노쇼 0회 · 감사 ${p.thanks}통</div>
      <div class="hc-n">후원이 아니라 실제 현장으로 뽑습니다 · 특별가산점 +${HONOR_BONUS}점</div>
    </div>
    <div class="hc-g">${claimed ? '🏅 선정' : (me.eligible ? '후보 ✓' : '기준 보기')}</div>
  </button>`;
}
function openHonor() {
  const list = honorList();  const me = honorMe();
  const claimed = honorClaimed();
  openSheet(`<h3>🏅 이달의 우수봉사 <span class="pill ok">${R().short}</span></h3>
    <div class="sub">후원이 아니라 <b>실제 현장</b>으로 뽑습니다.<br>현장 출석 · 노쇼 0회 · 기관 감사 답장 · 정성 후기 추천</div>
    <div class="honorrows">
      ${list.map((p, i) => `<div class="honor ${i === 0 ? 'top' : ''}">
        <div class="he">${p.e}</div>
        <div class="hb"><b>${p.n}${i === 0 ? ' 🏅' : ''}</b><span>${esc(p.act)} · ${esc(p.org)}</span>
          <i>현장 ${p.field}시간 · 노쇼 ${p.noShow}회 · 감사 ${p.thanks}통 · 후기 추천 ${p.reviews}</i></div>
        <div class="hp">+${p.bonus}</div></div>`).join('')}
    </div>
    <div class="sec2">특별가산점 (사비 0원)</div>
    <div class="honorbene">
      <div><b>+${HONOR_BONUS}점</b><span>신뢰 점수 가산</span></div>
      <div><b>🏅</b><span>이달의 우수봉사 배지</span></div>
      <div><b>🌳</b><span>방장·인솔자 승급 가산</span></div>
      <div><b>🏪</b><span>착한가게 우선 혜택</span></div>
    </div>
    <div class="sec2">나의 이달 기록</div>
    <div class="critlist">
      <div class="${me.field >= 4 ? 'ok' : ''}"><b>현장 출석 ${me.field}회</b><span>기준 4회 이상</span></div>
      <div class="ok"><b>노쇼 ${me.noShow}회</b><span>기준 0회</span></div>
      <div class="${me.thanks >= 1 ? 'ok' : ''}"><b>기관 감사 답장 ${me.thanks}통</b><span>기준 1통 이상</span></div>
      <div class="${me.reviews >= 1 ? 'ok' : ''}"><b>정성 후기 ${me.reviews}편</b><span>기준 1편 이상</span></div>
    </div>
    ${claimed ? `<div class="vownote">🏅 ${dateStr(claimed.at)} 선정 · 특별가산점 +${claimed.bonus}점 반영됨<br><span>배지 · 승급 가산 · 착한가게 우선 혜택이 함께 붙습니다.</span></div>`
      : (me.eligible ? `<button class="btn wide" style="margin-top:14px" data-act="honor-claim">체험: 이달의 우수봉사 선정 · +${HONOR_BONUS}점</button>`
        : `<div class="lockedbox">아직 기준에 닿지 않았습니다. 오늘의 곁에서 한 번 더 서 보세요.</div>`)}
    <div class="note">체험용 선정입니다. 실제 서비스는 매월 기관 확인·신고 검증을 거쳐 발표합니다. <b>후원은 선정에 반영되지 않습니다.</b></div>`);
}

function claimHonor() {
  if (honorClaimed()) return false;
  if (!honorMe().eligible) return false;
  addRec('bonus', HONOR_BONUS, { src: 'honor', ttl: '이달의 우수봉사 특별가산점', e: '🏅' });
  S.set('gachi.honor.' + regionId(), { at: Date.now(), bonus: HONOR_BONUS });
  return true;
}

/* ============ 회원 유형 — 일반회원 · 기업회원 · 기관회원 ============ */
const MTYPES = [
  { id: 'personal', e: '🌿', n: '일반회원', s: '개인 봉사·후원 안내', d: '봉사 참여·기록, 후원은 단체 공식 페이지 안내', tax: '외부 후원 · 앱 결제 없음', need: '구글·카카오 로그인' },
  { id: 'corp', e: '🏢', n: '기업회원', s: 'ESG 임직원 챌린지', d: '임직원 봉사·비품 나눔, 팀 챌린지 개설', tax: '회사명·담당자 이메일만', need: '회사명 · 담당자 이메일' },
  { id: 'org', e: '🏥', n: '기관회원', s: '복지관·지자체 담당자', d: '일손 등록 · QR 출석 · 활동 원장 운영', tax: '기관명·담당자 (금액 없음)', need: '기관명 · 담당자 이메일' }
];
function memberOf() { return S.get('gachi.member', null); }
function memberType() { const m = memberOf(); return m ? m.type : null; }
function MT(id) { for (let i = 0; i < MTYPES.length; i++) if (MTYPES[i].id === id) return MTYPES[i]; return null; }
function mtNow() { return MT(memberType()) || MT('personal'); }
function isCorp() { return memberType() === 'corp'; }
function bizNoFmt(v) { return String(v || '').trim(); }
function bizNoOk(v) { return true; }
function emailOk(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').trim()); }
function saveMember(type, info) {
  const t = MT(type);
  if (!t) return false;
  const prev = memberOf() || {};
  const src = info || {};
  const m = {
    type: t.id, at: prev.at || Date.now(), changedAt: Date.now(),
    mgrName: src.mgrName || prev.mgrName || '',
    bizName: src.bizName || prev.bizName || '',
    email: src.email || prev.email || '',
    orgName: src.orgName || prev.orgName || '',
    orgNo: src.orgNo || prev.orgNo || '',
    orgDept: src.orgDept || prev.orgDept || ''
  };
  S.set('gachi.member', m);
  logConsent('가입유형·' + t.n);
  return true;
}
function memberInfoError(type, info) {
  const i = info || {};
  if (type === 'corp') {
    if (!i.bizName) return '회사명을 적어 주세요';
    if (!emailOk(i.email)) return '담당자 이메일을 확인해 주세요';
  } else if (type === 'org') {
    if (!i.orgName) return '기관명을 적어 주세요';
    if (!emailOk(i.email)) return '담당자 이메일을 확인해 주세요';
  }
  return '';
}
function collectMemberInfo(type) {
  const info = { mgrName: String(val('vf-name')).trim() };
  if (type === 'corp') {
    info.bizName = String(val('vf-bizname')).trim();
    info.email = String(val('vf-email')).trim();
  } else if (type === 'org') {
    info.orgName = String(val('vf-orgname')).trim();
    info.orgNo = String(val('vf-orgno')).trim();
    info.orgDept = String(val('vf-orgdept')).trim();
    info.email = String(val('vf-email')).trim();
  }
  return info;
}

/* 유형별 상세 — 일반은 기부금영수증만, 기업은 사업자·세금계산서, 기관은 기관 권한 */
function memberDetailHtml() {
  const m = memberOf() || {};
  const t = MT(m.type) || MT('personal');
  if (t.id === 'corp') {
    return `<div class="msett">
      <div class="mtag">🏢 기업회원 · ESG 챌린지</div>
      <div class="msrow"><b>회사명</b><span>${esc(m.bizName || '미입력 · 회사명을 적어 주세요')}</span></div>
      <div class="msrow"><b>담당자 이메일</b><span>${esc(m.email || '미입력')}</span></div>
      <div class="msrow"><b>참여</b><span>임직원 봉사·비품 나눔 · 팀 챌린지</span></div>
      <div class="msrow"><b>결제·세금계산서</b><span>없음 — 앱은 회사에 청구하지 않습니다</span></div>
    </div>`;
  }
  if (t.id === 'org') {
    return `<div class="msett">
      <div class="mtag">🏥 기관회원 · 기관 관리자</div>
      <div class="msrow"><b>기관명</b><span>${esc(m.orgName || '미입력')}</span></div>
      <div class="msrow"><b>기관(고유)번호</b><span>${esc(m.orgNo || '선택 입력')}</span></div>
      <div class="msrow"><b>담당</b><span>${esc(m.orgDept || '담당자')} · ${esc(m.email || '이메일 미입력')}</span></div>
      <div class="msrow"><b>권한</b><span>일손 등록 · QR 출석 · 활동 원장 직접 운영</span></div>
      <div class="msrow"><b>금액</b><span>없음 — 모금·정산을 받지 않습니다</span></div>
    </div>`;
  }
  return `<div class="msett">
    <div class="mtag">🌿 일반회원 · 봉사 기록</div>
    <div class="msrow"><b>봉사 기록</b><span>현장 시간·일지·감사 답장 · 1365 실적 이관</span></div>
    <div class="msrow"><b>후원</b><span>공익법인 공식 페이지에서 직접 — 앱 결제 없음</span></div>
    <div class="msrow"><b>영수증</b><span>후원한 단체가 발급 · 앱은 보관하지 않음</span></div>
    <div class="msrow"><b>결제</b><span>없음 · 앱 안에 결제 수단이 없습니다</span></div>
  </div>`;
}

/* 홈·내 선행에 붙는 가입 유형 카드 */
function memberCard() {
  const m = memberOf();
  const t = m ? MT(m.type) : null;
  if (!t) {
    return `<div class="memcard ask">
      <div class="gch">
        <div><div class="gct">🪪 가입 유형을 먼저 고릅니다</div>
          <div class="gcs">일반회원 · 기업회원 · 기관회원 — 받는 정보와 권한이 달라 가입할 때 나눕니다</div></div>
        <button class="mini" data-act="signup">유형 고르기</button>
      </div>
      <div class="memchips">${MTYPES.map(x => `<span class="memchip">${x.e} ${x.n}</span>`).join('')}</div>
    </div>`;
  }
  return `<div class="memcard">
    <div class="gch">
      <div><div class="gct">${t.e} ${t.n}</div>
        <div class="gcs">${t.s} · ${t.tax}</div></div>
      <button class="mini" data-act="signup">내 가입 정보</button>
    </div>
    <div class="gcfoot">
      <span>${t.id === 'corp' ? 'ESG 챌린지 · 결제 없음' : t.id === 'org' ? '기관 권한 · 금액 없음' : '봉사 기록 · 후원은 앱 밖'}</span>
      <button class="mini" data-act="subs">후원 안내</button>
    </div>
  </div>`;
}

/* ============ 가입 통합 본인인증 · 보상 수령 슬롯 ============ */
function verifyState() { return S.get('gachi.verify', null); }
function verified() { const v = verifyState(); return !!(v && v.ok); }
function verifyAccount(method, nickname, type, info) {
  if (verified()) return false;
  S.set('gachi.verify', {
    ok: true, at: Date.now(), method: method || '카카오 소셜 로그인', account: '1인 1계정',
    name: BASE.name, phone: '010-****-****', nickname: nickname || '하늘', reward: true
  });
  const draft = type || S.get('gachi.member.draft', null) || null;
  if (draft || !memberOf()) saveMember(draft || 'personal', info || {});
  logConsent('가입·소셜로그인');
  logConsent('책임귀속');
  return true;
}
function rewardState() {
  const st = S.get('gachi.reward', null);
  return st || { open: false, coupon: '', at: 0 };
}
/* ============ 중개 플랫폼 지위 · 개인 책임 · 동의 로그 ============ */
const POLICY_VER = '2026-12-03.v1';
const LIABILITY = '「가치온」은 봉사 수요처와 참여자를 연결하는 중개 플랫폼입니다. 플랫폼의 고의·중과실이 없는 한, 현장에서의 안전수칙 위반·위법 행위·허위 게시물·사적 분쟁으로 인한 민·형사상 법적 책임은 행위 당사자 개인에게 귀속됩니다.';
function logConsent(kind, ver) {
  S.set('gachi.consent.' + kind + '.' + Date.now().toString(36), { kind: kind, ver: ver || POLICY_VER, at: Date.now() });
  return true;
}
function consentsOf(kind) {
  return S.keys('gachi.consent.' + kind + '.').map(function (k) { return S.get(k, {}); }).filter(Boolean);
}
function allConsents() {
  return S.keys('gachi.consent.').map(function (k) { return S.get(k, {}); }).filter(Boolean).sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
}
function openTerms() {
  const list = allConsents();
  openSheet(`<h3>📜 이용약관 · 책임의 범위</h3>
    <div class="sub">중개 플랫폼의 지위와 개인 책임을 분명히 적어 둡니다.</div>
    <div class="vownote" style="margin-top:14px">⚖️ 플랫폼의 지위<br><span>${LIABILITY}</span></div>
    <div class="sec2">개인이 지는 책임</div>
    <div class="critlist">
      <div><b>안전수칙 위반</b><span>현장 지시·안전 수칙을 어겨 생긴 사고</span></div>
      <div><b>위법·무리한 행위</b><span>법령을 어기거나 타인에게 손해를 준 행위</span></div>
      <div><b>허위 게시물</b><span>허위 후기·제보·기록으로 생긴 분쟁</span></div>
      <div><b>사적 분쟁</b><span>모임 밖 사적 연락·거래·분쟁</span></div>
    </div>
    <div class="sec2">동의 기록 (시각 · 버전)</div>
    <div class="consentlog">${list.length ? list.slice(0, 6).map(c => `<div class="cg"><b>${esc(c.kind)}</b><span>${dateStr(c.at)} · ${esc(c.ver)}</span></div>`).join('') : '<div class="rbempty">아직 기록된 동의가 없습니다.</div>'}</div>
    <div class="note">동의 시각과 약관 버전은 변경되지 않게 남깁니다. 정식 출시 전 변호사 약관 검토 1회를 거쳐 법적 효력을 확정합니다. 이 화면은 체험용입니다.</div>`);
}

function openSignup() {
  const v = verifyState();
  if (verified()) {
    const m = memberOf();
    const t = (m && MT(m.type)) || MT('personal');
    openSheet(`<h3>✅ 로그인 완료 · ${t.n}</h3>
      <div class="sub">${v.method} · ${dateStr(v.at)} · ${v.account}<br>이름·연락처는 1회만 확인하고, 공개 화면에는 닉네임과 마크만 보입니다.<br><b>가입비 0원</b> · 가입·로그인에는 결제가 없습니다.</div>
      <div class="lg3" style="margin-top:14px">
        <div><b>${t.e}</b><span>${t.n}</span></div>
        <div><b>${esc(v.nickname)}</b><span>공개 닉네임</span></div>
        <div><b>${String(v.phone).slice(-4)}</b><span>연락처 뒤 4자리</span></div>
      </div>
      ${memberDetailHtml()}
      <div class="vownote">🔐 이 로그인 하나로<br><span>① 중복 가입·유령계정·허위 후기 차단 ② 현장 서약·기록 ③ 후기·곁 배지 ④ 보상·선물 수령 ⑤ ${t.id === 'corp' ? 'ESG 팀 챌린지' : '1365·VMS 실적 이관'}까지 <b>재로그인 없이</b> 이어집니다.</span></div>
      <div class="vownote">⚖️ 책임의 범위 (${v.ver || POLICY_VER})<br><span>${LIABILITY}</span></div>
      <div class="vownote">🛡️ 2단계 잠금(2FA)이 켜진 계정입니다<br><span>앱 잠금(PIN·생체) · 로그인 OTP · 방장 위임 재인증을 <b>보안 센터</b>에서 관리합니다.</span></div>
      ${t.id === 'corp' ? `<button class="btn wide" style="margin-top:14px" data-act="biz-setup" data-id="corp">🏢 회사 정보 수정</button>` : ''}
      ${t.id === 'org' ? `<button class="btn wide" style="margin-top:14px" data-act="biz-setup" data-id="org">🏥 기관 정보 수정</button>
        <button class="btn ghost wide" style="margin-top:8px" data-act="agency">🏥 기관 관리자 포털</button>` : ''}
      <button class="btn ghost wide" style="margin-top:8px" data-act="subs">💛 후원 안내 · 공식 페이지 보기</button>
      <button class="btn ghost wide" style="margin-top:8px" data-act="reward">보상·선물 수령 슬롯 열기</button>
      <button class="btn ghost wide" style="margin-top:8px" data-act="member-switch">회원 유형 변경</button>
      <button class="btn ghost wide" style="margin-top:8px" data-act="security">🛡️ 보안 센터 · 2단계 잠금</button>
      <div class="note">구글·카카오 소셜 로그인은 무료입니다. 문자 인증·PASS는 쓰지 않아 건당 비용이 없습니다.</div>`);
    return;
  }
  openSheet(`<h3>🪪 가입 유형을 먼저 고릅니다 <span class="pill-demo">온보딩 01</span></h3>
    <div class="sub">일반회원과 기업회원은 <b>가입할 때부터</b> 나뉩니다.<br>받는 정보와 권한이 달라서, 나중에 섞으면 기록이 꼬입니다.</div>
    <div class="memtypes">${MTYPES.map(t => `<button class="memtype" data-act="msign-type" data-id="${t.id}">
      <div class="mte">${t.e}</div>
      <div class="mtb"><b>${t.n}</b><span>${t.s}</span><i>${t.d}</i><em>${t.tax}</em></div>
      <div class="mtg">→</div>
    </button>`).join('')}</div>
    <div class="vownote">💛 가입은 0원입니다<br><span>회원가입·로그인·참여·후원 안내 어디에서도 결제가 없습니다. 모임방 입장도 <b>0원</b>이고, 댓글은 <b>가입인사 한 줄(${WELCOME.pts}점)</b>이면 열립니다.</span></div>
    <div class="vownote">📌 유형은 언제든 바꿀 수 있습니다<br><span>봉사 기록·선행포인트·곁 배지는 그대로 두고, <b>받는 정보와 권한만</b> 바뀝니다. 기업회원은 회사명과 담당자 이메일만 받습니다.</span></div>
    <div class="vownote">🛡️ 가입과 함께 2단계 잠금<br><span>가입 후 앱 잠금(PIN·생체)과 로그인 2단계(OTP), 방장 위임 재인증을 켤 수 있습니다. <b>보안 센터</b>에서 한 번에 관리합니다.</span></div>
    <button class="btn ghost wide" style="margin-top:10px" data-act="security">🛡️ 보안 센터 미리 보기</button>
    <div class="note">체험용 가입입니다. 실제 문자 발송·결제는 일어나지 않으며, 입력한 정보는 이 폰에만 저장됩니다.<br>로그인 시 동의 시각과 약관 버전이 함께 기록됩니다.</div>`);
}

/* 가입 2단계 — 유형별 폼 */
function openSignupForm(type) {
  const t = MT(type) || MT('personal');
  const m = memberOf() || {};
  const corp = t.id === 'corp', org = t.id === 'org';
  S.set('gachi.member.draft', t.id);
  openSheet(`<h3>${t.e} ${t.n} 가입</h3>
    <div class="sub">${t.d}<br>필요한 것 · <b>${t.need}</b></div>
    <div class="field"><label>이름 (${corp || org ? '담당자' : '본인'})</label><input id="vf-name" value="${esc(m.mgrName || BASE.name)}" maxlength="12"></div>
    <div class="field"><label>휴대폰 번호 (선택)</label><input id="vf-phone" value="010-****-****" maxlength="16"></div>
    <div class="field"><label>공개 닉네임 (선택)</label><input id="vf-nick" placeholder="예: 하늘" maxlength="10"></div>
    ${corp ? `<div class="sec2">회사 정보 (기업회원 전용)</div>
      <div class="field"><label>회사명</label><input id="vf-bizname" value="${esc(m.bizName || '')}" placeholder="예: 푸른마을" maxlength="30"></div>
      <div class="field"><label>담당자 이메일</label><input id="vf-email" value="${esc(m.email || '')}" placeholder="name@company.co.kr" maxlength="60"></div>
      <div class="vownote">🏢 ESG 챌린지<br><span>임직원 봉사·비품 나눔을 팀으로 기록합니다. <b>결제·세금계산서는 없습니다</b> — 앱은 회사에 청구하지 않습니다.</span></div>` : ''}
    ${org ? `<div class="sec2">기관 정보 (기관회원 전용)</div>
      <div class="field"><label>기관명</label><input id="vf-orgname" value="${esc(m.orgName || '')}" placeholder="예: 서구종합사회복지관" maxlength="40"></div>
      <div class="field"><label>기관(고유)번호 (선택)</label><input id="vf-orgno" value="${esc(m.orgNo || '')}" placeholder="000-00-00000" maxlength="14"></div>
      <div class="field"><label>담당 부서</label><input id="vf-orgdept" value="${esc(m.orgDept || '')}" placeholder="예: 복지사업팀" maxlength="20"></div>
      <div class="field"><label>담당자 이메일</label><input id="vf-email" value="${esc(m.email || '')}" placeholder="name@org.or.kr" maxlength="60"></div>
      <div class="vownote">🏥 기관 권한<br><span>1분 일손 등록 · 초대 QR 발급 · 출석 명단 · 활동 원장을 직접 운영합니다. 모금·정산은 없습니다.</span></div>` : ''}
    ${t.id === 'personal' ? `<div class="vownote">🌿 일반회원은 여기까지<br><span>봉사 기록과 곁 배지. 후원은 공익법인 공식 페이지에서 직접 하시고, 앱에는 결제·영수증 기능이 없습니다.</span></div>` : ''}
    <div class="sec2">로그인 방법 (무료)</div>
    <div class="verimethods">
      <button class="vmethod" data-act="verify" data-id="카카오 소셜 로그인" data-type="${t.id}"><b>💬</b><span>카카오</span></button>
      <button class="vmethod" data-act="verify" data-id="구글 소셜 로그인" data-type="${t.id}"><b>🔵</b><span>구글</span></button>
    </div>
    <div class="vownote">⚖️ 책임의 범위 (${POLICY_VER})<br><span>${LIABILITY}</span></div>
    <button class="btn ghost wide" style="margin-top:10px" data-act="signup">← 유형 다시 고르기</button>
    <div class="note">체험용 가입입니다. 실제 로그인·문자 발송은 일어나지 않으며, 입력한 정보는 이 폰에만 저장됩니다.</div>`);
}

/* 가입 후 사업자·기관 정보 수정 */
function openBizSetup(type) {
  const t = MT(type) || MT('corp');
  const m = memberOf() || {};
  const corp = t.id === 'corp';
  openSheet(`<h3>${t.e} ${t.n} · ${corp ? '회사' : '기관'} 정보</h3>
    <div class="sub">${corp ? 'ESG 챌린지에 참여할 회사 정보입니다.<br><b>결제·세금계산서는 없습니다</b> — 앱은 회사에 청구하지 않습니다.' : '기관 명의로 일손을 올리고, 출석·활동 원장을 직접 운영합니다.'}</div>
    ${corp ? `<div class="field"><label>회사명</label><input id="vf-bizname" value="${esc(m.bizName || '')}" placeholder="예: 푸른마을" maxlength="30"></div>
      <div class="field"><label>담당자 이메일</label><input id="vf-email" value="${esc(m.email || '')}" placeholder="name@company.co.kr" maxlength="60"></div>
      <div class="msett"><div class="mtag">🏢 참여 방식</div>
        <div class="msrow"><b>참여</b><span>임직원 봉사 · 비품 나눔 · 팀 챌린지</span></div>
        <div class="msrow"><b>결제</b><span>없음 · 앱에 결제 기능이 없습니다</span></div>
        <div class="msrow"><b>세금계산서</b><span>없음 · 발행하지 않습니다</span></div>
      </div>` : `<div class="field"><label>기관명</label><input id="vf-orgname" value="${esc(m.orgName || '')}" placeholder="예: 서구종합사회복지관" maxlength="40"></div>
      <div class="field"><label>기관(고유)번호 (선택)</label><input id="vf-orgno" value="${esc(m.orgNo || '')}" placeholder="000-00-00000" maxlength="14"></div>
      <div class="field"><label>담당 부서</label><input id="vf-orgdept" value="${esc(m.orgDept || '')}" placeholder="예: 복지사업팀" maxlength="20"></div>
      <div class="field"><label>담당자 이메일</label><input id="vf-email" value="${esc(m.email || '')}" placeholder="name@org.or.kr" maxlength="60"></div>
      <div class="vownote">🏥 기관 운영<br><span>일손 등록·QR 출석·활동 원장을 직접 운영합니다. 앱은 모금액을 받지 않습니다.</span></div>`}
    <button class="btn wide" style="margin-top:14px" data-act="biz-save" data-id="${t.id}">저장하고 확인</button>
    <div class="note">체험용입니다. 실제 서비스는 기관 고유번호를 행안부 조회로 확인합니다.</div>`);
}

/* 회원 유형 전환 */
function openMemberSwitch() {
  const cur = memberType() || 'personal';
  openSheet(`<h3>회원 유형 변경</h3>
    <div class="sub">봉사 기록·선행포인트·곁 배지는 그대로 남습니다.<br>바뀌는 것은 <b>받는 정보와 권한</b>입니다.</div>
    <div class="memtypes">${MTYPES.map(t => `<button class="memtype ${cur === t.id ? 'on' : ''}" data-act="member-set" data-id="${t.id}">
      <div class="mte">${t.e}</div>
      <div class="mtb"><b>${t.n}</b><span>${t.s}</span><i>${t.tax}</i></div>
      <div class="mtg">${cur === t.id ? '현재' : '전환'}</div>
    </button>`).join('')}</div>
    <div class="vownote">⚠️ 섞으면 안 되는 것<br><span>기업은 <b>ESG 팀 챌린지</b>, 개인은 <b>봉사 기록</b>입니다. 금액·결제·세금계산서는 어느 유형에도 없습니다.</span></div>
    <div class="note">체험용입니다. 실제 전환은 회사·기관 정보 확인 후 반영됩니다.</div>`);
}
function openReward() {
  const st = rewardState();
  const v = verifyState();
  if (!verified()) {
    openSheet(`<h3>보상 수령 슬롯</h3>
      <div class="sub">보상·선물은 <b>로그인 계정</b>에만 연결됩니다.</div>
      <div class="lockedbox">🔒 먼저 카카오·구글 로그인을 마쳐 주세요.<br>1인 1계정으로 확인되면 보상 슬롯이 열립니다.</div>
      <button class="btn wide" style="margin-top:12px" data-act="signup">로그인 하러 가기</button>`);
    return;
  }
  openSheet(`<h3>🎁 보상·선물 수령 슬롯</h3>
    <div class="sub">지금은 사비 0원 디지털 보상부터.<br>앱이 자라면 기업 협찬·광고 수익 환원으로 넓어집니다.</div>
    <div class="rewardsteps">
      <div class="rstep on"><b>지금</b><span>디지털 보상 — 배지·인증서·후원 마크</span></div>
      <div class="rstep"><b>성장 후</b><span>기업 협찬 — 기프티콘·물품 발송 이벤트</span></div>
      <div class="rstep"><b>정착 후</b><span>수익 환원 포상 + 배지·인증서 확장</span></div>
    </div>
    <div class="sec2">수령 정보 (인증 1회로 계속 사용)</div>
    <div class="room" style="margin-top:0">
      <div class="rrow"><b>휴대폰</b><span>${v.phone} · 인증된 번호</span></div>
      <div class="rrow"><b>배송지</b><span>물품·기프티콘 수령 시에만 입력</span></div>
      <div class="rrow"><b>후원</b><span>공익법인 공식 페이지에서 직접 · 앱 결제 없음</span></div>
      <div class="rrow"><b>재인증</b><span>불필요 · 계정 인증 그대로 사용</span></div>
    </div>
    ${st.open ? `<div class="vownote">🎁 ${dateStr(st.at)} 수령 슬롯 열림<br><span>${esc(st.coupon || '기프티콘 1매 (체험)')} · 이벤트가 열리면 인증된 번호로 바로 받습니다.</span></div>`
      : `<button class="btn wide" style="margin-top:14px" data-act="reward-claim">체험: 보상 수령 슬롯 열기</button>`}
    <div class="note">체험용입니다. 실제 기프티콘·물품 발송은 정식 서비스와 제휴 후에만 진행합니다. 현금성 포상은 계획하지 않습니다.</div>`);
}

/* --- 자동 청소 정책 --- */
function openCleanup() {
  const st = cleanStats();
  openSheet(`<h3>🧹 자동 청소 · 보관 기한</h3>
    <div class="sub">소통은 짧게, 봉사 기록은 오래.<br>트래픽과 저장 비용을 매일 줄입니다.</div>
    <div class="cleanrows">
      <div class="clrow"><b>모임 댓글 · 관계자 1:1 챗</b><span>모임 종료·퇴장 <b>${CLEAN.roomDays}일</b> 뒤 영구 삭제</span></div>
      <div class="clrow"><b>지역 댓글방</b><span>작성 <b>${CLEAN.boardDays}일</b> 뒤 자동 삭제</span></div>
      <div class="clrow keep"><b>경량 보존</b><span>봉사시간 · 활동 원장 · 감사 답장만 남김</span></div>
    </div>
    <div class="lg3" style="margin-top:14px">
      <div><b>${st.at ? dateStr(st.at) : '오늘'}</b><span>마지막 정리</span></div>
      <div><b>${(st.board || 0).toLocaleString()}</b><span>지역 댓글 정리</span></div>
      <div><b>${(st.room || 0).toLocaleString()}</b><span>모임 대화 정리</span></div>
    </div>
    <button class="btn wide" style="margin-top:14px" data-act="clean-run">체험: ${CLEAN.boardDays}일 뒤로 돌려 자동 정리 실행</button>
    <div class="note">실제 서비스에서는 매일 06:00 배치가 보관 기한이 지난 글·대화를 지웁니다. 체험 버튼은 이 폰의 체험 데이터에만 적용되며, 봉사 기록·원장·감사 답장은 지우지 않습니다.</div>`);
}

/* --- 구경하기: 입장하지 않아도 공지·후기·정산은 보인다 --- */
function openMeetPeek(id) {
  const m = R().meets.find(x => x.id === id) || R().meets[0];
  if (!m) return;
  const joined = !!S.get('gachi.meet.' + regionId() + ':' + m.id, null);
  const rv = allReviews(2);
  const led = R().acts.filter(a => a.pts >= 10).slice(0, 2).map(a => ({ a: a, v: ledgerView(a.id) })).filter(x => x.v);
  openSheet(`<h3>${m.e} ${esc(m.n)} <span class="pill ok">👀 구경</span></h3>
    <div class="sub">${esc(m.sub)} · 인솔자 ${esc(m.guide.name)} (${esc(m.guide.since)})<br>들어가지 않아도 <b>공지·후기·활동 원장</b>은 볼 수 있습니다.</div>
    <div class="notice">
      <div class="nhead">📌 모임 공지 · ${esc(m.guide.since)}</div>
      <div class="ntext">${esc(m.note)}</div>
      <div class="nmeta">${isInst(m) ? '🏛️ 기관 담당자 동반 · 검증 모임' : '🌱 개척 방장 모임 · 첫 만남은 공공장소·3~4인 소그룹'}</div>
    </div>
    <div class="sec2">📸 현장 후기</div>
    <div class="rvlist">${rv.map(x => rvHtml(x.r, x.a.ttl)).join('') || '<div class="rbempty">아직 후기가 없습니다.</div>'}</div>
    <div class="sec2">📒 활동 원장 (금액 없이 사람·시간·기록만)</div>
    <div class="peekled">${led.map(x => `<div class="plrow"><span>${x.a.e}</span><div><b>${esc(x.a.ttl)}</b><span>${esc(x.a.org)} · 인력 ${x.v.b.people}명 · 기록 ${x.v.records}건 · 후원금 0원</span></div></div>`).join('') || '<div class="rbempty">아직 활동 원장이 없습니다.</div>'}</div>
    <div class="vownote">🚪 입장 조건<br><span>${joined ? '이미 함께하고 있습니다. 모임방에서 공지 댓글을 볼 수 있습니다.' : '입장은 <b>0원</b>입니다. 결제도 후원금도 없고, 누구나 곁에 설 수 있습니다.'}</span></div>
    ${joined
      ? `<button class="btn wide" style="margin-top:14px" data-act="meetroom" data-id="${m.id}">모임방 열기</button>`
      : `<button class="btn wide" style="margin-top:14px" data-act="meetjoin" data-id="${m.id}">곁에 서기 (0원)</button>`}
    ${wishBtn('meet', m.id, '🤍 이 모임 찜하기')}
    <button class="btn ghost wide" style="margin-top:8px" data-act="cls">나중에 볼게요</button>
    <div class="note">체험용 모임입니다. 실제 결제·전송은 일어나지 않습니다.</div>`);
}

/* --- 첫 1회 체험 입장 시트 --- */
/* --- 첫 1회 체험 시트는 0원 구조로 바뀌며 없어졌습니다 (모든 방이 0원) --- */

/* --- 선행 모임의 모임방 (공지 + 500자 댓글 + 관계자 1:1 챗 + 퇴장) --- */
function openMeetRoom(id) {
  const m = R().meets.find(x => x.id === id);
  if (!m) return;
  const mk = 'gachi.meet.' + regionId() + ':' + id;
  if (!S.get(mk, null)) { openMeetPeek(id); return; }
  const trialRoom = false;
  const key = 'meet:' + regionId() + ':' + id;
  const closed = roomClosed(key);
  const st = roomState(key);
  const cmts = commentsOf(key);
  const staff = m.guide.name + ' 인솔자';
  buffer('모임방을 여는 중', 420);
  openSheet(`<h3>${m.e} ${esc(m.n)} <span class="pill ok">모임방</span>${trialRoom ? ' <span class="pill-demo">🎟️ 체험 입장</span>' : ''}</h3>
    <div class="sub">${esc(m.sub)} · 인솔자 ${esc(m.guide.name)}<br>이 모임에 함께하는 사람만 들어옵니다 · 입장 0원</div>
    <div class="notice">
      <div class="nhead">📌 공지 · ${esc(m.guide.since)}</div>
      <div class="ntext">${esc(m.note)}</div>
      <div class="nmeta">단톡방은 없습니다 · <b>500자 이내 댓글</b> · 관계자와만 1:1 챗</div>
    </div>
    <div class="sec2">📊 진행 상태</div>
    ${progHtml('act', id)}
    ${closed ? `<div class="closedbox">
        <div class="cbt">🔒 종료된 모임방</div>
        <div class="cbs">${dateStr(st.at)} 퇴장 · 모임방과 관계자 1:1 챗이 종료되었습니다</div>
        <div class="cbl">댓글·1:1 챗은 더 보낼 수 없습니다.<br>${roomDayLabel(key)}</div>
      </div>` : `<div class="comments">
        ${cmts.map(c => `<div class="cmt ${c.me ? 'me' : ''}"><div class="ca">${c.e}</div><div class="cb"><div class="cw">${esc(c.n)}${c.sp ? markHtml(c.sp) : ''}</div><div class="ct">${esc(c.t)}</div><div class="cd">${dateStr(c.at)}</div></div></div>`).join('')}
      </div>
      <div class="cwrite">
        ${gateComment()
          ? `<textarea id="mcmt" maxlength="500" rows="2" placeholder="모임 공지에 대한 의견만 500자 이내로 남겨 주세요."></textarea>
            <div class="crow"><span id="mcmtcount">0/500자</span><button class="btn" data-act="mcmt-send" data-key="${key}">댓글 등록</button></div>
            ${piiHintHtml('mcmt', 'piim')}`
          : commentLockHtml()}
      </div>
      ${growStickerRow()}
      ${dmSection({ staff: staff, members: [] }, key)}
      <button class="btn ghost wide" style="margin-top:10px;color:var(--danger);border-color:var(--danger)" data-act="room-leave" data-key="${key}">🚪 모임방 나가기 (퇴장 · 즉시 종료)</button>
      <div class="note">퇴장하면 모임방과 관계자 1:1 챗이 <b>즉시 종료</b>되고, 댓글·대화는 종료 ${CLEAN.roomDays}일 뒤 자동 청소됩니다.</div>`}
    <div class="note">체험용 모임방입니다. 실제 전송·저장은 일어나지 않습니다.</div>`);
}

function viewMatch() {
  if (matching) {
    return `<div class="hd"><div><h1>같이 갈까요</h1><div class="sub">같은 시간, 같은 마음의 사람을 찾고 있어요…</div></div></div>
      <div class="matchwrap">
        <div class="hero" style="grid-column:1/-1">
          <div class="radar"><i></i><i></i><i></i><div class="core">🤝</div></div>
          <h2>곁을 찾는 중입니다</h2>
          <p>반경 3km · 오늘 같은 시간에 걸어갈 수 있는 사람<br>보통 8초 안에 만납니다</p>
        </div>
      </div>`;
  }
  const g = group();
  if (!g) {
    return `<div class="hd"><div><h1>같이 갈까요</h1><div class="sub">처음 가는 길이 낯설어도, 혼자는 아닙니다</div></div></div>
      <div class="matchwrap">
        <div class="hero" style="grid-column:1/-1">
          <div class="big-emoji">🚶‍♀️🚶‍♂️</div>
          <h2>혼자 가기엔, 조금 무거운 마음</h2>
          <p>처음 봉사하는 사람의 절반은 “혼자라서” 하루를 미룹니다.<br>「가치온」은 그 하루를 <b>한 사람의 곁</b>으로 바꿉니다.</p>
          <button class="bigbtn" data-act="match">같이 갈 사람 찾기</button>
          <div class="hint">매칭은 체험용 시뮬레이션이에요</div>
        </div>
      </div>
      <div class="sec"><h2>🛡️ 매칭 안전 원칙</h2><span class="more">연령 제한 없음</span></div>
      <div class="list single">
        <div class="safety">
          <div class="srow"><b>누구나 참여</b><span>연령 제한은 없습니다. 진심 서약과 신원 확인만 거칩니다.</span></div>
          <div class="srow"><b>이성 2인 단독 불가</b><span>2인 동행은 <b>동성 2인</b>만. 그 외에는 3~4인 소그룹으로만 매칭합니다.</span></div>
          <div class="srow"><b>단독 가정방문 금지</b><span>가정 방문은 기관 담당자 또는 3인 이상 동행으로만 진행합니다.</span></div>
          <div class="srow"><b>1365 상해보험 · 귀가 확인</b><span>매칭 완료 시 상해보험 안내와 귀가 확인 알림이 자동으로 붙습니다(체험).</span></div>
          <div class="srow"><b>관계자만 1:1 챗</b><span>모임에서는 참여자끼리 사적 1:1 챗이 열리지 않고, <b>현장관계자(기관 담당자·공식 인솔자)와만</b> 지각·위치·준비물 문의를 나눕니다.</span></div>
          <div class="srow"><b>퇴장하면 즉시 종료</b><span>모임방을 나가면 방과 관계자 1:1 챗이 바로 종료되고 다시 보낼 수 없습니다. 댓글·대화는 종료 7일 뒤 자동 청소됩니다.</span></div>
        </div>
        <div class="duo">
          <div class="dq">2인 동행, 어느 쪽으로 해 볼까요?</div>
          <div style="display:flex;gap:8px">
            <button class="btn ghost" style="flex:1" data-act="duo" data-id="same">동성 2인으로</button>
            <button class="btn ghost" style="flex:1" data-act="duo" data-id="diff">이성 2인으로</button>
          </div>
        </div>
        <button class="btn wide ghost" data-act="safety">안전 원칙 · 긴급 SOS 열기</button>
      </div>
      <div class="sec"><h2>참여하면 남는 것</h2><span class="more">사비 0원</span></div>
      <div class="list single">
        <div class="values">
          <div><b>⏳ 현장 시간</b><span>1365 실적과 인증서로 이어집니다</span></div>
          <div><b>🌳 신뢰 등급</b><span>쌓이면 모임을 여는 방장 권한이 됩니다</span></div>
          <div><b>💌 감사 답장</b><span>기관이 확인한 답장 카드가 도착합니다</span></div>
          <div><b>🏪 착한가게 혜택</b><span>동네 가게 할인·음료 (가게 사비, 회원 부담 0원)</span></div>
        </div>
      </div>
      <div class="sec"><h2>왜 함께 가나요</h2></div>
      <div class="list single">
        <div class="card"><div class="act"><div class="tile">🫱</div><div class="body"><div class="ttl">낯선 문 앞에서, 먼저 인사해 주는 사람</div><div class="org" style="line-height:1.6;margin-top:6px">인솔자가 함께 서면 첫 방문의 떨림이 절반이 됩니다. 그 절반이 다음 주를 만듭니다.</div></div></div></div>
        <div class="card"><div class="act"><div class="tile">🕯️</div><div class="body"><div class="ttl">끝나고 나누는 십 분의 이야기</div><div class="org" style="line-height:1.6;margin-top:6px">오늘 본 것을 함께 이야기하면, 봉사가 ‘한 번의 일’이 아니라 ‘이어지는 마음’이 됩니다.</div></div></div></div>
        <div class="card"><div class="act"><div class="tile">🌱</div><div class="body"><div class="ttl">다음 약속이 생깁니다</div><div class="org" style="line-height:1.6;margin-top:6px">“다음 주에도 같이 갈까요?” — 네 번의 탭이면 다음 일정이 잡힙니다.</div></div></div></div>
      </div>`;
  }
  const cmts = commentsOf();
  const gclosed = roomClosed('group');
  const gst = roomState('group');
  const hrec = hostRecord(regionId(), 'group') || { host: g.guide.name, since: g.guide.line };
  return `<div class="hd"><div><h1>같이 갈까요</h1><div class="sub">${R().short} · 반경 3km · ${g.members.length + 1}명</div></div><div class="top-right"><button class="iconbtn" data-act="sos">🚨</button><button class="iconbtn" data-act="unmatch">↺</button></div></div>
    <div class="matchwrap">
      <div class="gcard">
        <div class="ghead">
          <div class="gm">👥</div>
          <div><div class="gn">${g.title}</div><div class="gs">${g.when} · ${g.place}</div></div>
        </div>
        <div class="guidel">
          <span class="ge">${g.guide.e}</span>
          <div><b>${g.guide.name} 인솔자</b><span>${g.guide.line}</span></div>
        </div>
        <div class="memberswrap">
          <div class="members">
            <div class="m me">🌿<span>나</span></div>
            ${g.members.map(m => `<div class="m">${m.e}<span>${m.n}</span></div>`).join('')}
          </div>
        </div>
        ${composeLine(g)}
        <div class="room">
          <div class="rrow"><b>입장 조건</b><span>확정된 모집공고 신청자만 · ${roomInfo(g).n}/${roomInfo(g).cap}명</span></div>
          <div class="rrow"><b>방장</b><span>${esc(hrec.host || '공석')} · ${esc(hrec.since || '인솔자')} <button class="mini" data-act="host-delegate" data-id="group">👑 방장 위임</button></span></div>
          <div class="rrow"><b>방 운영진</b><span>${roomInfo(g).full ? '정원 충족 · 현장관계자 ' + roomInfo(g).staff + ' 우선 배정 + 인솔자 ' + g.guide.name : '정원 충족 시 현장관계자가 운영진으로 배정됩니다'}</span></div>
          <div class="rrow"><b>사전 취소 마감</b><span>봉사 D-3(72시간 전)까지 · D-2 이후는 노쇼 패널티</span></div>
          <div class="rrow"><b>모집 불발</b><span>D-3 최소 인원 미달 시 자동 불발 · 신청자 전원 안내 + 인근 대체 모임</span></div>
        </div>
        <div class="insure">🛡️ 1365 봉사자 상해보험 자동 안내(체험) · 귀가 확인 30분 후 알림</div>
        <div class="notice">
          <div class="nhead">📌 공지 · ${g.when} · ${g.place}</div>
          <div class="ntext">집합은 기관 앞입니다. 10분 전에 도착해 주세요. 부득이하면 사흘 전에 알려 주세요 — 그 자리는 다음 사람에게 갑니다.</div>
          <div class="nmeta">단톡방은 없습니다 · 공지 아래 <b>500자 이내 댓글</b>로만 소통합니다 · 사적 연락 금지</div>
        </div>
        ${gclosed
          ? `<div class="closedbox">
              <div class="cbt">🔒 종료된 모임방</div>
              <div class="cbs">${dateStr(gst.at)} 퇴장 · 모임방과 관계자 1:1 챗이 종료되었습니다</div>
              <div class="cbl">댓글·1:1 챗은 더 보낼 수 없습니다.<br>보관 기한이 지나면 자동으로 청소됩니다 — ${roomDayLabel('group')}</div>
            </div>`
          : `<div class="comments">
              ${cmts.map(c => `<div class="cmt ${c.me ? 'me' : ''}"><div class="ca">${c.e}</div><div class="cb"><div class="cw">${esc(c.n)}${c.sp ? markHtml(c.sp) : ''}</div><div class="ct">${esc(c.t)}</div><div class="cd">${dateStr(c.at)}</div></div></div>`).join('')}
            </div>
            ${gateComment()
              ? `<div class="cwrite">
                  <textarea id="cmt" maxlength="500" rows="2" placeholder="공지에 대한 의견만 500자 이내로 남겨 주세요."></textarea>
                  <div class="crow"><span id="cmtcount">0/500자</span><button class="btn" data-act="cmt-send">댓글 등록</button></div>
                </div>`
              : commentLockHtml()}
            ${dmSection(g, 'group')}`}
        <div class="penalty">
          <div class="ph">참여 여부와 패널티</div>
          <div class="prow"><b>사전 취소(D-3까지)</b><span>패널티 없음 · 대기자에게 자리 승계</span></div>
          <div class="prow"><b>무단 불참 1회</b><span>7일 참여 제한</span></div>
          <div class="prow"><b>무단 불참 2회</b><span>30일 제한 + 인솔자 자격 정지</span></div>
        </div>
        ${gateEntry() ? `<div class="joinrow">
          ${g.scheduled
            ? `<button class="btn done" style="flex:1">다음 곁 확정 ✓</button>`
            : `<button class="btn" style="flex:1" data-act="nextvol">다음 곁으로 이어가기 (+5점)</button>`}
        </div>` : ''}
        ${gclosed
          ? `<button class="btn ghost wide" style="margin-top:10px" data-act="unmatch">새 모임 찾기</button>
             <div class="note">이 모임의 봉사시간·활동 원장·감사 답장은 기록으로 남고, 댓글·1:1 대화만 청소됩니다.</div>`
          : gateEntry()
            ? `<button class="btn ghost wide" style="margin-top:10px;color:var(--danger);border-color:var(--danger)" data-act="room-leave" data-key="group">🚪 모임방 나가기 (퇴장 · 즉시 종료)</button>
             <div class="note">봉사를 마쳤다면 방을 나가 주세요. 모임방과 관계자 1:1 챗이 <b>즉시 종료</b>되고 재전송이 차단됩니다. 댓글·대화는 종료 <b>${CLEAN.roomDays}일 뒤 자동 청소</b>됩니다.</div>`
            : `<div class="note">방에 들어가면 공지 댓글과 현장관계자 1:1 챗이 함께 열립니다. 나가면 <b>즉시 종료</b>되고, 댓글·대화는 종료 ${CLEAN.roomDays}일 뒤 자동 청소됩니다.</div>`}
        <div class="note">공지·댓글은 화면 체험용이며 실제로 전송되지 않습니다. AI 운영자가 매일 공지·노쇼·활동 기록을 확인합니다.</div>
      </div>
      <div class="card" style="align-self:start">
        <div class="act"><div class="tile">🎁</div><div class="body">
          <div class="ttl">함께한 하루는 오래 남습니다</div>
          <div class="org" style="line-height:1.6;margin-top:6px">모임 활동 1회당 5점. 같은 자리에 두 번 서면 인솔자 활동 10점이 더 붙습니다. 혼자 한 봉사보다 오래 이어집니다.</div>
        </div></div>
      </div>
    </div>`;
}

/* ============ 화면: 선한 지도 ============ */
function viewMap() {
  const r = R();
  const c = catId();
  const all = r.places;
  const list = c === 'all' ? all : all.filter(p => p.c === c);
  const pins = list.map(p => `<button class="pin ${p.c}" data-act="pin" data-id="${p.id}" style="left:${p.x}%;top:${p.y}%">
      <div class="dot"><span>${p.e}</span></div><div class="cap">${p.n.replace(/\s/g, '').slice(0, 7)}</div></button>`).join('');

  const head = c === 'all' ? '가까운 곳' : CAT.find(x => x.id === c).e + ' ' + CAT.find(x => x.id === c).n;
  return `<div class="hd"><div><h1>우리 동네 선한 지도</h1><div class="sub">${r.name} · ${list.length}곳 · 곁이 필요한 곳, 곁을 내어줄 곳</div></div>
      <div class="top-right"><button class="iconbtn" data-act="goto" data-tab="home">🏘️</button></div></div>
    <div class="chips">
      <button class="chip ${c === 'all' ? 'on' : ''}" data-act="cat" data-f="all">전체</button>
      ${CAT.map(x => `<button class="chip ${c === x.id ? 'on' : ''}" data-act="cat" data-f="${x.id}">${x.e} ${x.n}</button>`).join('')}
    </div>
    <div class="map">
      <div class="roads">
        <i class="h" style="top:26%"></i><i class="h" style="top:58%"></i><i class="h" style="top:84%"></i>
        <i class="v" style="left:22%"></i><i class="v" style="left:52%"></i><i class="v" style="left:78%"></i>
      </div>
      <div class="river"></div>
      <div class="label" style="left:8%;top:12%">${r.short} 중심가</div>
      <div class="label" style="right:8%;bottom:6%">천변 산책로</div>
      ${pins}
    </div>
    <div class="sec"><h2>${head}</h2><span class="more">거리순</span></div>
    <div class="list single">
      ${list.map(p => `<article class="card" data-act="place" data-id="${p.id}" style="padding:0">
          <div class="placerow">
            <span class="pdot ${p.c}"></span>
            <div><div class="pn">${p.n}</div><div class="pd">${p.d} · ${p.hours}</div></div>
            <div class="dist">${p.dist}</div>
          </div>
        </article>`).join('') || `<div class="card empty"><div class="et">이 갈래의 자리는 아직 비어 있어요</div></div>`}
    </div>
    <div class="mfoot">“지도는 길을 알려 주지만, 걸어가는 것은 사람입니다.”</div>
    <div style="height:16px"></div>`;
}

/* ============ 화면: 선행 모임 ============ */
function myMeets() {
  return S.keys('gachi.mymeet.').map(k => S.get(k, {})).filter(Boolean).sort((a, b) => (b.at || 0) - (a.at || 0));
}

function viewMeet() {
  const r = R();
  const p = points();
  const h = fieldHours();
  const lv = levelOf(p, h);
  const gap = gateGap();
  const canHost = lv.lv >= 4 && gap.p === 0 && gap.h === 0;
  const created = myMeets();
  const cr = careerState();
  const pi = pioneerOf();

  const mine = created.map(m => `<article class="card mcard">
      <div class="top">
        <div class="em">${m.e || '🌱'}</div>
        <div style="flex:1;min-width:0">
          <div class="nm">${esc(m.n)} ${m.provisional ? '<span class="hostbadge">🌱 개척 방장(임시)</span>' : '<span class="hostbadge">👑 인솔자</span>'}</div>
          <div class="sub">${esc(m.purpose)} · 정원 ${esc(m.cap)}명</div>
        </div>
      </div>
      <div class="stats"><div><b>${m.provisional ? '0/4' : '1'}</b>${m.provisional ? '90일 현장' : '명'}</div><div><b>0</b>회 활동</div><div><b>${m.provisional ? '3' : '4'}</b>개 다짐</div></div>
      <div class="guidel small"><span class="ge">${m.provisional ? '🌱' : '🕊️'}</span><div><b>${m.provisional ? '90일 안에 현장 4회를 채우면 정식 인솔자' : '인솔자 다짐을 세웠습니다'}</b><span>${m.provisional ? '임시 개설 · 채우지 못하면 다음 사람에게 자리가 넘어갑니다' : '첫 현장을 기다리고 있어요'}</span></div></div>
      <div class="joinrow"><button class="btn ghost" style="flex:1" data-act="meetopen">첫 일정 등록하기</button><button class="btn ghost" style="flex:0 0 auto" data-act="host-delegate" data-id="own">👑 위임</button></div>
    </article>`).join('');

  const meetsSorted = sortInstFirst(r.meets);
  const list = meetsSorted.map(m => {
    const joined = !!S.get('gachi.meet.' + regionId() + ':' + m.id, null);
    const joinLabel = joined ? '함께하고 있어요 ✓' : '곁에 서기 (0원)';
    return `<article class="card mcard">
      <div class="top">
        <div class="em">${m.e}</div>
        <div style="flex:1;min-width:0">
          <div class="nm">${m.n} ${isInst(m) ? '<i class="tag inst">🏛️ 기관 담당자 동반 · 검증</i>' : '<i class="tag">🌱 개척 방장 모임</i>'}</div>
          <div class="sub">${m.sub}</div>
        </div>
      </div>
      <div class="stats"><div><b>${m.mem + (joined ? 1 : 0)}</b>명</div><div><b>${m.guide.field}</b>시간 인솔</div><div><b>${m.guide.noShow}</b>회 노쇼</div></div>
      <div class="guidel"><span class="ge">🧑‍🌾</span><div><b>${m.guide.name} 인솔자 · ${m.guide.since}</b><span>${esc(m.note)}</span></div></div>
      <div class="msafe">${isInst(m)
        ? '🏛️ 기관 담당자가 함께 서고, 장소·일정이 기관 확인을 거쳤습니다'
        : '🌱 개척 방장 모임 — 첫 만남은 공공장소, 3~4인 소그룹, 가정방문은 기관 담당자 동행만'}</div>
      <div class="joinrow">
        <button class="btn ${joined ? 'ghost' : ''}" style="flex:1" data-act="${joined ? 'nop' : 'meetjoin'}" data-id="${m.id}">${joinLabel}</button>
        ${wishBtn('meet', m.id)}
        ${joined ? `<button class="btn ghost" style="flex:0 0 auto" data-act="meetroom" data-id="${m.id}">모임방</button>` : `<button class="btn ghost" style="flex:0 0 auto" data-act="meetpeek" data-id="${m.id}">👀 구경</button>`}
        <a class="btn ghost" style="flex:0 0 auto;text-align:center" href="https://map.kakao.com/link/search/${encodeURIComponent(R().name + ' ' + m.n)}">위치</a>
      </div>
    </article>`;
  }).join('');

  const gapTxt = [];
  if (gap.p > 0) gapTxt.push(gap.p + '점');
  if (gap.h > 0) gapTxt.push('현장 ' + gap.h + '시간');

  return `<div class="hd"><div><h1>곁을 지키는 모임</h1><div class="sub">목적이 있는 모임만 · 숫자가 아니라 시간으로 말하는 사람들</div></div>
      <div class="top-right"><button class="iconbtn" data-act="host">➕</button></div></div>
    <div class="mhead">
      <div class="ic">👑</div>
      <div>
        <div class="t">${canHost ? '지금, 인솔자가 될 수 있어요' : '인솔자까지 ' + gapTxt.join(' · ') + ' 남았어요'}</div>
        <div class="s">${canHost ? 'Lv.' + lv.lv + ' ' + lv.name + ' · 현장 ' + h + '시간 · 개설권 300P' : 'Lv.4 🌳 나무(700점) + 현장 30시간 + 개설권 300P'}</div>
      </div>
      <button class="btn" data-act="host">개설</button>
    </div>
    <div class="sec"><h2>방장이 되는 세 갈래 길</h2><span class="more">빈 동네도 괜찮아요</span></div>
    <div class="tracks">
      <article class="track">
        <div class="th"><span class="te">🪪</span><div><div class="tn">① 1365·VMS 경력 이관</div><div class="td">이미 30시간을 쌓았다면, 오늘 바로 Lv.4 방장</div></div><span class="pill ${cr ? 'ok' : ''}">${cr ? '이관 완료' : '즉시'}</span></div>
        <button class="btn ${cr ? 'ghost' : ''} wide" data-act="career">${cr ? '이관 내역 보기 · 현장 ' + cr.hours + '시간' : '1365 경력 30시간 인증(데모)'}</button>
      </article>
      <article class="track">
        <div class="th"><span class="te">🌱</span><div><div class="tn">② 빈 동네 1호 개척 방장</div><div class="td">서약 + 성실 참여로 임시 개설, 90일 뒤 정식</div></div><span class="pill ${pi ? 'ok' : ''}">${pi ? '진행 중' : '개척'}</span></div>
        <button class="btn ${pi ? 'ghost' : ''} wide" data-act="pioneer">${pi ? '개척 진행 상황 보기' : '1호 개척 방장으로 서기'}</button>
      </article>
      <article class="track">
        <div class="th"><span class="te">🏢</span><div><div class="tn">③ 기관 공식 인솔자 · 기관 관리자</div><div class="td">양로원·복지관 담당자가 1분 만에 일손 등록 + QR 출석</div></div><span class="pill">체험</span></div>
        <button class="btn ghost wide" data-act="agency">기관 관리자 모드 열기</button>
      </article>
    </div>
    <div class="sec"><h2>방장을 넘기는 길</h2><span class="more">위임 · 인계 · 승계</span></div>
    <div class="tracks">
      <article class="track">
        <div class="th"><span class="te">👑</span><div><div class="tn">④ 방장 직접 위임</div><div class="td">같은 모임의 자격 충족 멤버에게 직접 — 후임 수락 후 발효</div></div><span class="pill">2단계</span></div>
        <button class="btn ghost wide" data-act="host-delegate" data-id="own">👑 방장 위임하기</button>
      </article>
      <article class="track">
        <div class="th"><span class="te">🛡️</span><div><div class="tn">⑤ 운영진 관리 위임</div><div class="td">대표 직권 지정·교체·회수 + 캡틴 AI 무응답 자동 승계</div></div><span class="pill">운영</span></div>
        <button class="btn ghost wide" data-act="hostconsole">운영진 방장 관리 콘솔</button>
      </article>
    </div>
    <div class="sec"><h2>🏛️ 기관 전용 방 · 🙋 개인방</h2><span class="more">기관은 방장이, 개인은 표준과제로</span></div>
    ${instEntranceHtml()}
    <div class="sec"><h2>인솔자는 이렇게 섭니다</h2><span class="more">숫자 1등이 아니라</span></div>
    <div class="list single" style="padding-bottom:2px">
      <div class="card" style="background:var(--mint2)">
        <div class="act"><div class="tile">🌳</div><div class="body">
          <div class="ttl">꾸준히 현장을 지킨 사람이 인솔자가 됩니다</div>
          <div class="org" style="line-height:1.65;margin-top:5px">돈으로는 오를 수 없는 자리입니다. 후원으로는 점수가 오르지 않아, 시간을 내어 곁에 선 사람이 언제나 먼저 도착합니다. 인솔자는 회원 수가 아니라 <b>지켜온 시간</b>으로 신뢰를 얻습니다.</div>
        </div></div>
      </div>
    </div>
    ${mine ? `<div class="sec"><h2>내가 세운 모임</h2><span class="more">${created.length}개</span></div><div class="list single">${mine}</div>` : ''}
    <div class="sec"><h2>${r.short}의 모임</h2><span class="more">${r.meets.length}곳</span></div>
    <div class="sec"><h2>초기 1~2달 안전 안내</h2><span class="more">검증된 자리를 먼저</span></div>
    <div class="list single">
      <div class="safety">
        <div class="srow"><b>🏛️ 기관 검증 모임 먼저</b><span>기관 담당자가 함께 서는 모임을 앞에 세웁니다. 공고·후기·활동 원장은 입장 전에도 보입니다.</span></div>
        <div class="srow"><b>🌱 개척 방장 모임</b><span>첫 만남은 <b>공공장소</b>(기관 앞·주민센터·도서관), 인원은 <b>3~4인 소그룹</b>으로 시작합니다.</span></div>
        <div class="srow"><b>🏠 가정방문</b><span>기관 담당자 동행 없이는 가정방문을 열지 않습니다. 개인 집에서의 단독 만남은 모임으로 인정되지 않습니다.</span></div>
        <div class="srow"><b>🪪 들어오는 사람</b><span>모든 참여자는 진심 서약과 신원 확인을 거칩니다. 첫 모임방은 본인인증 1인 1계정으로 1회만 체험합니다.</span></div>
      </div>
    </div>
    <div class="mlocknote ok">🚪 모임방 입장은 <b>0원</b>입니다 · 결제도 후원금도 오가지 않습니다<button class="mini" data-act="meetpeek" data-id="${(r.meets[0] || {}).id || ''}">👀 구경</button></div>
    <div class="list single">${list}</div>
    ${adSlot('모임 목록 아래 배너 광고 — 이용자 결제 0원')}
    <div class="mfoot">“모임장은 앞에 서는 사람이 아니라, 끝까지 남아 있는 사람입니다.”</div>
    <div style="height:16px"></div>`;
}

/* ============ 화면: 내 선행 ============ */
function subState() { return S.get('gachi.sub', { on: false, won: 0 }); }

/* ============ 곁 배지 (봉사 시간 기반) · 외부 후원 인증 (선택 · 금액 없음) ============ */
const MILE_MARKS = [
  { e: '🌱', n: '첫 곁', min: 1, cls: 'mk-seed' },
  { e: '🌟', n: '온기 별', min: 10, cls: 'mk-star' },
  { e: '🏅', n: '골드 빛무리', min: 30, cls: 'mk-gold' },
  { e: '🏛️', n: '곁의 파트너', min: 60, cls: 'mk-gold' }
];
function mileMark() {
  let m = null;
  MILE_MARKS.forEach(function (x) { if (fieldHours() >= x.min) m = x; });
  return m;
}
function markHtml(withName) {
  const m = mileMark();
  if (!m) return '';
  return `<span class="spmark ${m.cls}" title="${m.n} · 현장 ${Math.round(fieldHours())}시간">${m.e}${withName === false ? '' : '<i>' + m.n + '</i>'}</span>`;
}
/* 외부 후원 인증 — 금액·영수증을 앱에 남기지 않는 선택형 자기 확인 */
function giveCertOf() { return S.get('gachi.givecert', null); }
function giveCertToggle(name) {
  const cur = giveCertOf();
  if (cur && (!name || cur.org === name)) { S.set('gachi.givecert', null); return null; }
  const p = givePages().filter(function (x) { return x.n === name; })[0] || givePages()[0];
  S.set('gachi.givecert', { org: p.n, host: p.host, at: Date.now() });
  return p.n;
}
function giveSection() {
  const cert = giveCertOf();
  const m = mileMark();
  const pages = givePages();
  return `<div class="sec"><h2>💛 후원은 앱 밖에서</h2><span class="more">앱 수수료 0원</span></div>
    <div class="list single">
      <div class="card">
        <div class="ttl" style="font-size:13px;font-weight:900;letter-spacing:-.3px">「가치온」은 후원금을 받지 않습니다</div>
        <div class="org" style="line-height:1.65;margin-top:6px">후원은 협약된 공익법인·NGO의 <b>공식 페이지</b>에서 직접 합니다. 앱은 결제·계좌·영수증을 거치지 않아 <b>수수료 0원</b>, 기부금품법·세무 부담도 없습니다.</div>
        <div class="moulist" style="margin-top:10px">${pages.map(function (p) {
          return `<a class="mourow" href="${p.url}"><span class="moue">💙</span><div><b>${esc(p.n)}</b><span>${esc(p.scope)} · ${esc(p.host)}</span></div><span class="pill">공식 페이지 →</span></a>`;
        }).join('')}</div>
        <button class="btn ghost wide" style="margin-top:10px" data-act="givecert">${cert ? '✓ 외부 후원 인증 · ' + esc(cert.org) : '🤍 외부 후원 인증 남기기 (선택 · 금액 없음)'}</button>
        <div class="note">인증은 내 화면에만 남는 표시입니다. 금액·영수증은 앱에 저장하지 않고, 발급은 각 단체가 합니다.</div>
      </div>
    </div>
    <div class="sec"><h2>🌿 곁 배지</h2><span class="more">현장 시간으로만</span></div>
    <div class="list single"><div class="card">
      <div class="markladder">${MILE_MARKS.map(function (x) { return `<span class="ml ${x.cls}">${x.e} ${x.n}<i>현장 ${x.min}시간~</i></span>`; }).join('')}</div>
      <div class="note">배지는 봉사 시간으로만 자랍니다. 후원으로는 오르지 않습니다 — ${m ? '지금 ' + m.e + ' ' + m.n : '아직 배지 없음'} · 현장 ${fieldHours()}시간.</div>
    </div></div>`;
}

/* ============================================================
   0원 운영 구조 — 이용자는 1원도 내지 않고, 운영은 광고·제휴·지원금 3축
   ============================================================ */
const ZERO_COST = [
  { e: '🗄️', n: 'Supabase 무료 티어', v: '월 0원', d: '5만 MAU까지 무료 · 인증·DB·스토리지' },
  { e: '🖼️', n: 'Cloudflare R2', v: '월 0원', d: '무료 10GB · 전송료 0원 · 사진 WebP 100KB 이하' },
  { e: '🔔', n: 'Firebase FCM 푸시', v: '월 0원', d: '앱 푸시 무료 · 문자·카카오 알림톡(건당 7~50원) 없음' },
  { e: '🔑', n: '구글·카카오 로그인', v: '월 0원', d: 'OAuth 무료 · PASS/SMS 본인인증(건당 10~50원) 없음' },
  { e: '🏪', n: '구글 플레이 등록', v: '$25 · 1회', d: '최초 1회만 · 이후 갱신 없음' }
];
const REV_AXES = [
  { e: '📢', n: '① 구글 애드몹 앱 내 광고', v: '주 수익', d: '이용자는 결제·환불·기부금영수증 부담 0 · 광고 수익은 애드몹에서 정산' },
  { e: '🤝', n: '② NGO·기업 ESG 배너 제휴', v: '성장 후', d: '캠페인 홍보 배너 · 광고비는 앱 밖에서 별도 계약·정산' },
  { e: '🏛️', n: '③ 소셜벤처·예비창업패키지', v: '지원금', d: '정부 창업지원 사업 무상 출연금 · 성실 수행 시 상환 없음' }
];
function revMixCard() {
  return `<div class="sec"><h2>0원 운영 · 수익 3축</h2><span class="more">이용자 결제 0원</span></div>
    <div class="card revmix">
      ${REV_AXES.map(r => `<div class="rmrow"><span class="rme">${r.e}</span><div class="rmb"><b>${r.n}</b><span>${r.d}</span></div><span class="rmv">${r.v}</span></div>`).join('')}
      <div class="rmfoot">
        <span>이용자는 가입·참여·후원 어디에서도 결제하지 않습니다. 앱 안에 결제·환불·기부금영수증 기능이 없습니다.</span>
        <button class="mini" data-act="revmix">0원 구조 보기</button>
      </div>
    </div>`;
}
function openRevMix() {
  openSheet(`<h3>💸 0원 운영 구조 <span class="pill ok">이용자 결제 0원</span></h3>
    <div class="sub">서버·사진·알림·로그인을 모두 무료 티어로 돌립니다.<br>비용이 0원이라 <b>이용자에게서 받을 돈도 0원</b>입니다.</div>
    <div class="cleanrows" style="margin-top:14px">
      ${ZERO_COST.map(r => `<div class="clrow"><b>${r.e} ${r.n} · ${r.v}</b><span>${r.d}</span></div>`).join('')}
    </div>
    <div class="sec2">운영 수익 3축 (이용자 부담 없음)</div>
    <div class="cleanrows">
      ${REV_AXES.map(r => `<div class="clrow keep"><b>${r.e} ${r.n} · ${r.v}</b><span>${r.d}</span></div>`).join('')}
    </div>
    <div class="sec2">왜 앱에 결제가 없나</div>
    <div class="cleanrows">
      <div class="clrow"><b>결제·PG</b><span>PG 계약·정산·환불·세금계산서·부가세 신고가 모두 사라집니다</span></div>
      <div class="clrow"><b>기부금</b><span>후원은 공익법인 공식 페이지에서 직행 — 앱은 1원도 경유하지 않습니다</span></div>
      <div class="clrow keep"><b>광고</b><span>애드몹 광고는 구글이 결제·정산을 맡고, 앱은 수익금만 받습니다</span></div>
    </div>
    <div class="vownote">💰 그래도 남는 것<br><span>현장 시간·기록·감사 답장. 돈이 오가지 않으니 등급도 방장도 <b>오직 현장</b>으로만 자랍니다.</span></div>
    <div class="note">무료 티어 한도를 넘으면(예: Supabase 5만 MAU 초과) 광고 수익으로 그 부분만 덮습니다. 체험 화면의 수치는 공개 요금표 기준입니다.</div>`);
}

/* ============================================================
   4대 확장 모듈 — 후원 안내 · 1인 봉사 · 학교·학생 가산점 · 법무 특수 트랙
   모두 0원 체험용이며 실제 결제·기관 발급·정부 연계는 일어나지 않습니다.
   ============================================================ */

/* ---------- ① 후원 안내 · 공익법인 공식 페이지 (앱 결제 0원) ---------- */
function openSubs() {
  const cert = giveCertOf();
  const pages = givePages();
  openSheet(`<h3>💛 후원 안내 · 공식 페이지 <span class="pill ok">앱 0원</span></h3>
    <div class="sub">「가치온」은 후원금을 받지도, 보내지도 않습니다.<br>후원은 아래 <b>공익법인·NGO 공식 페이지</b>에서 직접 합니다.</div>
    <div class="moulist" style="margin-top:14px">${pages.map(function (p) {
      return `<a class="mourow" href="${p.url}"><span class="moue">💙</span><div><b>${esc(p.n)}</b><span>${esc(p.scope)} · ${esc(p.host)}</span></div><span class="pill">→</span></a>`;
    }).join('')}</div>
    <div class="sec2">앱이 하지 않는 것</div>
    <div class="cleanrows">
      <div class="clrow"><b>결제·정기후원</b><span>카드 등록·자동결제·해지 기능이 없습니다. 후원은 단체 페이지에서 직접.</span></div>
      <div class="clrow"><b>후원금 보관</b><span>계좌·예치금·포인트 판매가 없습니다. 앱 경유 금액 0원.</span></div>
      <div class="clrow"><b>영수증·세무</b><span>기부금영수증은 후원한 단체가 발급합니다. 앱은 세무 처리를 하지 않습니다.</span></div>
      <div class="clrow keep"><b>남는 것</b><span>원하면 내 화면에 <b>외부 후원 인증</b> 표시만 남깁니다(선택 · 금액 없음).</span></div>
    </div>
    <button class="btn ghost wide" style="margin-top:12px" data-act="givecert">${cert ? '✓ 외부 후원 인증 · ' + esc(cert.org) : '🤍 외부 후원 인증 남기기 (선택 · 금액 없음)'}</button>
    <div class="vownote">🌿 후원은 곁을 대신하지 않습니다<br><span>배지·등급·방장 자리는 오직 현장 시간으로만 자랍니다.</span></div>
    <div class="note">단체·링크는 각 기관의 공식 홈페이지입니다. 협약이 체결되면 협약 단체의 전용 후원 페이지만 따로 표시합니다.</div>`);
}

/* ---------- ② 1인 봉사 — 공공·비대면만 1인 허용 ---------- */
const SOLO_RULES = [
  '1인 허용: 동네 줍깅 · 헌혈 · 재택 점자·번역 · 복지관 도서정리 (공공·비대면)',
  '줍깅은 출발·도착 GPS와 전후 사진 2장을 함께 남깁니다',
  '헌혈은 헌혈증 사진으로 확인하고 1365 실적과 연결합니다',
  '가정방문·대면 돌봄은 2인 이상 — 이성 2인 단독은 불가합니다',
  '기록 없이는 점수도 없습니다. GPS·사진은 증거가 아니라 기록입니다'
];
const SOLO_ACTS = [
  { id: 'plog', e: '♻️', n: '동네 줍깅', where: '공공 장소', proof: 'GPS 전후 + 사진 2장', pts: 2, min: 10, need: ['gps', 'before', 'after'] },
  { id: 'blood', e: '🩸', n: '헌혈', where: '헌혈의 집', proof: '헌혈증 사진', pts: 10, min: 20, need: ['photo'] },
  { id: 'braille', e: '🔤', n: '재택 점자·번역', where: '재택 (비대면)', proof: '결과물 제출', pts: 8, min: 60, need: ['file'] },
  { id: 'book', e: '📚', n: '복지관 도서정리', where: '복지관 (공공)', proof: '기관 QR + 사진', pts: 6, min: 60, need: ['gps', 'photo'] },
  { id: 'home', e: '🏠', n: '가정방문 돌봄', where: '개인 가정', proof: '2인 이상 · 기관 담당자 동행', pts: 0, min: 0, need: [], blocked: '가정방문은 2인 이상만 — 이성 2인 단독은 안 됩니다' }
];
const PROOF_LABEL = { gps: 'GPS', before: '전 사진', after: '후 사진', photo: '사진', file: '결과물' };
function soloAct(id) { return SOLO_ACTS.find(function (x) { return x.id === id; }) || null; }
function soloState() { return S.get('gachi.solo', { proof: {}, done: {} }) || { proof: {}, done: {} }; }
function soloProof(id) { const s = soloState(); return (s.proof || {})[id] || {}; }
function soloDoneOf(id) { const s = soloState(); return (s.done || {})[id] || null; }
function soloNeedLeft(id) {
  const a = soloAct(id);
  if (!a || a.blocked) return [];
  const p = soloProof(id);
  return a.need.filter(function (k) { return !p[k]; });
}
function soloMark(id, kind) {
  if (!soloAct(id)) return null;
  const s = soloState();
  s.proof = s.proof || {};
  s.proof[id] = Object.assign({}, s.proof[id] || {});
  s.proof[id][kind] = true;
  S.set('gachi.solo', s);
  return soloNeedLeft(id);
}
function soloDo(id) {
  const a = soloAct(id);
  if (!a) return 'noact';
  if (a.blocked) return 'blocked';
  if (soloDoneOf(id)) return 'done';
  if (soloNeedLeft(id).length) return 'proof';
  const s = soloState();
  s.done = s.done || {};
  s.done[id] = { at: Date.now(), pts: a.pts };
  S.set('gachi.solo', s);
  addRec('vol', a.pts, { src: 'solo:' + id, ttl: a.n + ' · 1인 봉사', e: a.e, min: a.min });
  return 'ok';
}
function soloDoneCount() { const s = soloState(); return Object.keys(s.done || {}).length; }
function soloPoints() { const s = soloState(); let t = 0; Object.keys(s.done || {}).forEach(function (k) { t += (s.done[k].pts || 0); }); return t; }
function openSolo() {
  const cards = SOLO_ACTS.map(function (a) {
    const done = soloDoneOf(a.id);
    const pr = soloProof(a.id);
    const chips = a.need.map(function (k) {
      return `<span class="pf ${pr[k] ? 'on' : ''}">${pr[k] ? '✓ ' : ''}${PROOF_LABEL[k] || k}</span>`;
    }).join('');
    const badge = a.blocked ? '<span class="pill">2인 이상</span>' : done ? '<span class="pill ok">기록 완료</span>' : '<span class="pill ok">1인 가능</span>';
    return `<div class="card" style="margin-top:9px">
      <div style="display:flex;align-items:flex-start;gap:9px">
        <span style="font-size:20px">${a.e}</span>
        <div style="flex:1"><b style="font-size:12.5px;font-weight:900">${a.n}</b>
          <div style="font-size:10px;color:var(--ink3);font-weight:700;margin-top:3px;line-height:1.5">${a.where} · ${a.proof}${a.pts ? ' · ' + a.pts + '점' : ''}</div></div>
        ${badge}
      </div>
      ${a.blocked
        ? `<div class="vownote" style="margin-top:10px;background:#FFF4E5;border-color:#F3D27A;color:#8A5A00">🔒 ${a.blocked}<span>대면 돌봄·가정방문은 동성 2인 또는 3~4인 동행으로만 열립니다. 1인으로는 열리지 않습니다.</span></div>`
        : `<div class="proofrow">${chips}</div>
           <div style="display:flex;gap:6px;margin-top:9px">${a.need.map(function (k) {
             return `<button class="btn ghost" style="flex:1;padding:9px;font-size:10.5px" data-act="solo-proof" data-id="${a.id}" data-f="${k}" ${pr[k] ? 'disabled' : ''}>${PROOF_LABEL[k] || k} 확인</button>`;
           }).join('')}</div>
           <button class="btn wide" style="margin-top:8px;padding:12px;font-size:12px" data-act="solo-do" data-id="${a.id}" ${done ? 'disabled' : ''}>${done ? '✓ 기록을 남겼습니다' : '1인 봉사 기록 남기기'}</button>`}
    </div>`;
  }).join('');
  openSheet(`<h3>🙋 1인 봉사</h3>
    <div class="sub">혼자서도 되는 곁은 정해져 있습니다.<br>공공장소와 비대면 활동만 1인으로 열고, 사람의 집으로 들어가는 일은 2인 이상입니다.</div>
    ${cards}
    <div class="sec2">1인 봉사 규칙</div>
    <div class="cleanrows">${SOLO_RULES.map(function (r, i) { return `<div class="clrow"><b>${i + 1}</b><span>${r}</span></div>`; }).join('')}</div>
    <div class="note">체험용입니다. GPS·사진·결과물은 실제 위치정보를 쓰지 않고 화면에서만 확인합니다. 1인 봉사도 기록을 제출해야 점수가 쌓입니다.</div>`);
}

/* ---------- ③ 학교·학생·동아리 가산점 봉사 ---------- */
const SCHOOL_RULES = [
  '공고는 1365 자원봉사포털·두볼(청소년자원봉사) 연동 공고만 보여 줍니다',
  '보호자 동의가 있어야 신청할 수 있습니다 (만 14세 미만은 인솔자 불가)',
  '주간(09~18시) · 공공기관 · 기관 상주 현장만 열립니다',
  '개인 가정 방문·야간·민간 자체 공고는 필터에서 자동 제외됩니다',
  '동아리 단체 참여는 출석과 확인서를 한 장으로 정리해 학교에 냅니다 (건당 가산 +2점)'
];
const SCHOOL_POSTS = [
  { id: 'sc1', e: '📚', t: '주말 공공도서관 자료 정리', src: '1365', time: '토 10:00~13:00', place: '서구 공공도서관', hours: 3, ok: true, why: '주간 · 공공기관 · 1365 연동' },
  { id: 'sc2', e: '🍱', t: '청소년 급식 배식 도우미', src: '두볼', time: '토 11:00~14:00', place: '비산동 경로당', hours: 3, ok: true, why: '주간 · 공공기관 · 두볼 연동' },
  { id: 'sc3', e: '🌙', t: '야간 물품 나눔', src: '1365', time: '21:00~23:00', place: '○○복지관', hours: 2, ok: false, why: '야간(18시 이후) — 학생 참여 불가로 필터 제외' },
  { id: 'sc4', e: '🏠', t: '개인 가정 방문 학습 지도', src: '자체', time: '평일 16:00~18:00', place: '개인 주택', hours: 2, ok: false, why: '민간 가정 방문 — 학생 참여 불가로 필터 제외' }
];
const SCHOOL_BONUS = 2;
function schoolState() { return S.get('gachi.school', null) || { grade: '중2', school: '○○중학교', guardian: false, group: '봉사동아리' }; }
function schoolSet(patch) {
  const s = Object.assign({ grade: '중2', school: '○○중학교', guardian: false, group: '봉사동아리' }, schoolState(), patch || {});
  S.set('gachi.school', s);
  return s;
}
function schoolOpenList() { return SCHOOL_POSTS.filter(function (p) { return p.ok; }); }
function schoolJoined(id) { return !!((schoolState().joined || {})[id]); }
function schoolJoin(id) {
  const p = SCHOOL_POSTS.find(function (x) { return x.id === id; });
  if (!p) return 'noact';
  if (!p.ok) return 'filter';
  if (!schoolState().guardian) return 'guardian';
  if (schoolJoined(id)) return 'done';
  const s = schoolState();
  s.joined = s.joined || {};
  s.joined[id] = { at: Date.now(), hours: p.hours };
  S.set('gachi.school', s);
  addRec('vol', SCHOOL_BONUS, { src: 'school:' + id, ttl: '동아리 단체 봉사 가산 · ' + p.t, e: '🎒', min: 0 });
  return 'ok';
}
function schoolCertList() { const s = schoolState(); return SCHOOL_POSTS.filter(function (p) { return p.ok && (s.joined || {})[p.id]; }); }
function schoolHours() { return schoolCertList().reduce(function (t, p) { return t + (p.hours || 0); }, 0); }
function schoolBonus() { return schoolCertList().length * SCHOOL_BONUS; }
function openSchool() {
  const s = schoolState();
  const rows = SCHOOL_POSTS.map(function (p) {
    const joined = schoolJoined(p.id);
    return `<div class="clrow ${p.ok ? 'keep' : ''}">
      <b>${p.e} ${p.t} ${p.ok ? (joined ? '· 신청 완료' : '· 신청 가능') : '· 제외'}</b>
      <span>${p.src} · ${p.time} · ${p.place} · ${p.hours}시간<br>${p.why}</span>
      ${p.ok ? `<button class="mini" style="margin-top:7px;align-self:flex-start" data-act="school-join" data-id="${p.id}" ${joined ? 'disabled' : ''}>${joined ? '✓ 신청됨' : '신청하기'}</button>` : ''}
    </div>`;
  }).join('');
  openSheet(`<h3>🎒 학교·학생·동아리 봉사 <span class="pill-demo">체험</span></h3>
    <div class="sub">학생에게는 더 좁은 문을 엽니다.<br>주간·공공기관·기관 상주 현장만 보이고, 보호자 동의 없이는 신청할 수 없습니다.</div>
    <div class="togrow"><div><b>보호자 동의</b><span>${s.guardian ? '완료 · 신청할 수 있습니다' : '필요 · 동의 전에는 신청 버튼이 잠깁니다'} · ${s.school} ${s.grade}</span></div><button class="sw ${s.guardian ? 'on' : ''}" data-act="school-consent"><i></i></button></div>
    <div class="sec2">1365·두볼 연동 공고 (안전 필터 적용)</div>
    <div class="cleanrows">${rows}</div>
    <div class="sec2">동아리 단체 출석 · 확인서</div>
    <div class="cleanrows">
      <div class="clrow keep"><b>${schoolCertList().length}건 · ${schoolHours()}시간 · 가산 +${schoolBonus()}점</b><span>기관 출석 확인 · 학교 제출용 확인서 ${schoolCertList().length ? '1장' : '—'}</span></div>
    </div>
    <button class="btn wide" style="margin-top:10px" data-act="school-cert">확인서 보기 (학교 제출용)</button>
    <div class="sec2">안전 필터 규칙</div>
    <div class="cleanrows">${SCHOOL_RULES.map(function (r, i) { return `<div class="clrow"><b>${i + 1}</b><span>${r}</span></div>`; }).join('')}</div>
    <div class="note">체험용입니다. 실제 학생 봉사는 1365·두볼 공고와 보호자 동의서로 확인하며, 단체 확인서는 기관 발급 후 학교에 제출합니다.</div>`);
}
function openSchoolCert() {
  const s = schoolState();
  const list = schoolCertList();
  openSheet(`<h3>📜 동아리 봉사 확인서</h3>
    <div class="sub">${s.school} ${s.grade} · ${s.group}<br>1365·두볼 연동 공고 · 기관 출석 확인 기준</div>
    <div class="cleanrows">${list.length
      ? list.map(function (p) { return `<div class="clrow"><b>${p.t}</b><span>${p.time} · ${p.hours}시간 · ${p.place} · 기관 확인</span></div>`; }).join('')
      : `<div class="clrow"><b>아직 쌓인 확인서가 없습니다</b><span>보호자 동의를 켜고 공고에 신청하면 확인서에 자동으로 쌓입니다.</span></div>`}</div>
    <div class="vownote">합계 ${schoolHours()}시간 · 동아리 가산 +${schoolBonus()}점<br><span>단체 출석은 한 장으로 모아 학교에 냅니다. 개인별 시간은 기관 출석 대장과 1365 실적에서 확인합니다.</span></div>
    <div class="note">체험용 확인서이며 법적 효력은 없습니다. 실제 확인서는 봉사기관이 발급합니다.</div>`);
}

/* ---------- ④ 사회봉사명령·법무보호 특수 전용공간 (100% 분리) ---------- */
const SPECIAL_CODE = '482910';
const SPECIAL_TRACKS = [
  { id: 'probation', e: '⚖️', n: '보호관찰소 사회봉사명령', org: '법무부 보호관찰소 협력기관', d: '명령 집행 시간 확인 · 출석 대장 · 기관 확인서를 전용 화면에서만 다룹니다' },
  { id: 'rehab', e: '🌱', n: '출소자 자립 지원', org: '한국법무보호복지공단 · 교정기관', d: '숙식 · 취업 준비 · 멘토링을 기관 담당자와 2인 이상으로 진행합니다' }
];
const SPECIAL_ACTS = [
  { id: 'sp1', e: '🧹', t: '보호관찰소 지정 환경정비', org: '대구보호관찰소 협력기관', hours: 3, when: '지정 토요일 09:00', track: 'probation' },
  { id: 'sp2', e: '📦', t: '자립 가정 생필품 전달', org: '법무보호복지공단 대구지부', hours: 2, when: '지정 평일 14:00', track: 'rehab' }
];
const SPECIAL_RULES = [
  '일반 회원·학생 화면과 100% 분리된 폐쇄형 트랙입니다 — 공개 피드·랭킹·후원 마크에 노출되지 않습니다',
  '기관이 발급한 6자리 코드로만 열리고, 기록은 전용 장부에만 남습니다',
  '사회봉사명령은 법무부 보호관찰소 협력기관이 집행 시간과 출석을 확인합니다',
  '출소자 자립 지원은 교정·법무보호복지공단과 2인 이상 동행으로만 진행합니다',
  '법무부 인력지원 제도 안에서 운영하는 협력 사업이며, 별도의 정부 현금예산을 받는 수익처가 아닙니다'
];
function specialState() { return S.get('gachi.special', null) || { on: false, code: '', track: '', done: {} }; }
function specialVisible() { return !!specialState().on; }
function specialOn(code, track) {
  const c = String(code || '').trim();
  if (!/^\d{6}$/.test(c)) return 'format';
  if (c !== SPECIAL_CODE) return 'code';
  S.set('gachi.special', { on: true, code: c, track: track || 'probation', at: Date.now(), done: specialState().done || {} });
  logConsent('특수트랙', POLICY_VER);
  return 'ok';
}
function specialOff() {
  const s = specialState();
  if (!s.on) return false;
  S.set('gachi.special', { on: false, code: '', track: '', at: s.at, done: s.done || {} });
  return true;
}
function specialActs() { return specialVisible() ? SPECIAL_ACTS : []; }
function specialDoneOf(id) { return (specialState().done || {})[id] || null; }
function specialConfirm(id) {
  if (!specialVisible()) return 'locked';
  const a = SPECIAL_ACTS.find(function (x) { return x.id === id; });
  if (!a) return 'noact';
  if (specialDoneOf(id)) return 'done';
  const s = specialState();
  s.done = s.done || {};
  s.done[id] = { at: Date.now(), hours: a.hours, by: '기관 확인' };
  S.set('gachi.special', s);
  return 'ok';
}
function specialHours() { const s = specialState(); let t = 0; Object.keys(s.done || {}).forEach(function (k) { t += (s.done[k].hours || 0); }); return t; }
function openSpecial() {
  const s = specialState();
  if (!s.on) {
    openSheet(`<h3>🔒 사회봉사명령 · 법무보호 특수 트랙</h3>
      <div class="sub">이 공간은 일반 회원·학생 화면과 <b>100% 분리된 폐쇄형 트랙</b>입니다.<br>기관이 발급한 6자리 코드가 있어야만 열립니다.</div>
      <div class="cleanrows">${SPECIAL_TRACKS.map(function (t) {
        return `<div class="clrow"><b>${t.e} ${t.n}</b><span>${t.org} — ${t.d}</span></div>`;
      }).join('')}</div>
      <div class="sec2">기관 발급 코드 (체험 코드 482910)</div>
      <div class="field"><label>6자리 코드</label><input id="sp-code" inputmode="numeric" maxlength="6" placeholder="000000"></div>
      <button class="btn wide" style="margin-top:12px" data-act="special-on" data-id="probation">보호관찰 트랙 열기</button>
      <button class="btn ghost wide" style="margin-top:8px" data-act="special-on" data-id="rehab">법무보호(자립) 트랙 열기</button>
      <div class="sec2">분리 원칙</div>
      <div class="cleanrows">${SPECIAL_RULES.map(function (r, i) { return `<div class="clrow"><b>${i + 1}</b><span>${r}</span></div>`; }).join('')}</div>
      <div class="note">일반 회원·학생 트랙에서는 이 화면의 활동·시간·확인서가 보이지 않습니다. 반대로 이 트랙의 기록은 공개 프로필·등급·후원 마크에 반영되지 않습니다.</div>`);
    return;
  }
  const rows = SPECIAL_ACTS.filter(function (a) { return !s.track || a.track === s.track; }).map(function (a) {
    const done = specialDoneOf(a.id);
    return `<div class="clrow ${done ? 'keep' : ''}"><b>${a.e} ${a.t}</b>
      <span>${a.org} · ${a.when} · ${a.hours}시간 · ${done ? '기관 확인 완료' : '기관 확인 대기'}</span>
      <button class="mini" style="margin-top:7px;align-self:flex-start" data-act="special-done" data-id="${a.id}" ${done ? 'disabled' : ''}>${done ? '✓ 확인됨' : '기관 확인 받기(체험)'}</button>
    </div>`;
  }).join('');
  const tr = SPECIAL_TRACKS.filter(function (x) { return x.id === s.track; })[0] || SPECIAL_TRACKS[0];
  openSheet(`<h3>⚖️ 특수 트랙 · ${tr.n}</h3>
    <div class="sub">기관 코드로 열린 폐쇄형 공간입니다.<br>일반 화면과 <b>100% 분리</b>되어 있고, 기록은 전용 장부에만 남습니다.</div>
    <div class="vownote">🔐 열림 · ${tr.org}<br><span>이 트랙의 기록은 공개 피드·랭킹·후원 마크·등급에 반영되지 않습니다. 기관 확인서만 전용 보관함에 남습니다.</span></div>
    <div class="sec2">지정 활동</div>
    <div class="cleanrows">${rows}</div>
    <div class="critlist">
      <div><b>기관 확인 시간</b><span>${specialHours()}시간</span></div>
      <div><b>일반 점수 반영</b><span>없음 (100% 분리)</span></div>
      <div><b>공개 노출</b><span>없음</span></div>
    </div>
    <div class="sec2">운영 원칙</div>
    <div class="cleanrows">${SPECIAL_RULES.map(function (r, i) { return `<div class="clrow"><b>${i + 1}</b><span>${r}</span></div>`; }).join('')}</div>
    <button class="btn ghost wide" style="margin-top:12px" data-act="special-off">특수 트랙 닫기</button>
    <div class="note">체험용입니다. 실제 사회봉사명령 집행은 법무부 보호관찰소와 협력기관의 공식 절차로만 이루어지며, 「가치온」은 집행 기관이 아닙니다.</div>`);
}

/* ---------- 전체 순차 실행 로드맵 (Step 1~5) ---------- */
const ROADMAP = [
  { n: 1, e: '📱', t: '어플 구성·구동 완성', period: '현재', out: '5탭 · 서약·기록 · QR 출석 · 활동 원장 · 4대 확장 모듈이 한 화면에서 동작', gate: '미니앱 전 화면 무오류 · 대표 1인이 끝까지 써 보고 닫는다', next: '어플이 굴러가야 협업 제안서에 넣을 화면이 생깁니다' },
  { n: 2, e: '🤝', t: '1차 양로원·복지관·NGO MOU 협업', period: 'Step 1 뒤', out: '기관 3곳 MOU · 1분 일손 등록 · QR 출석 시범 · 활동 원장 3건 공개', gate: '기관 3곳 서면 협약 · 일손 등록 실사용 1건 이상', next: '기관이 있어야 스토어 테스트에 실제 봉사 현장을 넣을 수 있습니다' },
  { n: 3, e: '🛒', t: '플레이스토어 12명·14일 테스트 및 출시', period: 'Step 2 뒤', out: '비공개 테스트 → 프로덕션 신청 → 단계적 출시(10%→100%)', gate: '테스터 12명 14일 유지 · 피드백 2회 반영 · 개인정보처리방침 게시', next: '출시 기록이 있어야 지원사업 심사에서 실적으로 인정됩니다' },
  { n: 4, e: '🏛️', t: '예비창업패키지(소셜벤처)·예비사회적기업 창업지원', period: '출시 뒤', out: '사업계획서 · 임팩트 지표 · 지원금 신청 · (예비)사회적기업 인증 준비', gate: 'MAU·재참여·정산 공개 지표 확보 · 사업자·법인 정비', next: '지원금과 인증이 있어야 전국 확장 비용을 감당합니다' },
  { n: 5, e: '📍', t: '당근마켓식 전국 방장 자생 확장', period: '지원 뒤', out: '방장 신청만으로 거점 개설 · 기관 직접 등록 · AI 무인 운영', gate: '방장 모임 200개 · 기관 등록 500건 · 운영 인력 1명', next: '동네가 스스로 굴러가면 플랫폼은 규칙과 장부만 유지합니다' }
];
function stepState() { return S.get('gachi.step', null) || { done: [] }; }
function stepDoneOf(n) { return (stepState().done || []).indexOf(n) >= 0; }
function stepCur() {
  const s = stepState();
  for (let i = 0; i < ROADMAP.length; i++) if ((s.done || []).indexOf(ROADMAP[i].n) < 0) return ROADMAP[i].n;
  return 5;
}
function stepOpen(n) { return n <= stepCur(); }
function stepFinish(n) {
  const s = stepState();
  s.done = s.done || [];
  if (s.done.indexOf(n) < 0) s.done.push(n);
  S.set('gachi.step', s);
  return true;
}
function openStep(n) {
  const x = ROADMAP.filter(function (s) { return s.n === n; })[0];
  if (!x) return;
  const done = stepDoneOf(x.n);
  const open = stepOpen(x.n);
  openSheet(`<h3>Step ${x.n} · ${x.t}</h3>
    <div class="sub">${x.e} ${x.period} · ${done ? '완료' : open ? '지금 할 단계' : '앞 단계를 닫아야 열립니다'}</div>
    <div class="cleanrows">
      <div class="clrow"><b>만드는 것</b><span>${x.out}</span></div>
      <div class="clrow"><b>닫는 조건(게이트)</b><span>${x.gate}</span></div>
      <div class="clrow keep"><b>왜 이 순서인가</b><span>${x.next}</span></div>
    </div>
    <button class="btn wide" style="margin-top:12px" data-act="step-done" data-id="${x.n}" ${done || !open ? 'disabled' : ''}>${done ? '✓ 닫은 단계입니다' : '이 단계 닫기(체험)'}</button>
    <div class="note">앞 단계를 닫아야 다음 단계가 열립니다. 순서를 바꾸면 협업·심사·지원사업에서 다시 처음부터 설명해야 합니다.</div>`);
}

function viewMe() {
  const p = points();
  const h = fieldHours();
  const lv = levelOf(p, h);
  const nx = nextLevel(lv);
  const st = myStats();
  const own = id => S.get('gachi.shop.' + id, 0);
  const journals = myJournals();
  const badges = (welcomeDone() ? ['🌱 첫 다짐'] : []).concat(firstFieldDone() ? [FIRST_FIELD.badge] : []).concat((honorClaimed() ? ['🏅 이달의 우수봉사'] : []).concat(['🌱 첫 곁', '🕊️ 다섯 약속', '🍱 도시락 3회', '🔥 3주 연속', '🙋 함께 걸음']));
  const needTxt = nx ? ([nx.min - p > 0 ? (nx.min - p) + '점' : '', nx.fh - h > 0 ? '현장 ' + Math.round((nx.fh - h) * 10) / 10 + '시간' : ''].filter(Boolean).join(' · ') || '곧') : '';

  const shop = SHOP.map(s => {
    const n = own(s.id);
    const ok = p >= s.c;
    return `<div class="sitem">
      ${n ? `<span class="own">${n}개</span>` : ''}
      <div class="e">${s.e}</div>
      <div class="n">${s.n}</div>
      <div class="d">${s.d}</div>
      <div class="row">
        <span class="cost">${s.c}P</span>
        <button class="buy" ${ok ? '' : 'disabled'} data-act="buy" data-id="${s.id}">${s.id === 'host' ? '도전' : '교환'}</button>
      </div>
    </div>`;
  }).join('');

  const jlist = journals.length
    ? journals.map(x => `<article class="jcard">
        <div class="jtop"><span class="jdate">${dateStr(x.at)}</span><span class="jttl">${esc(x.ttl || '현장 기록')}</span></div>
        <p class="jtext">${esc(x.journal)}</p>
        ${x.change ? `<div class="jchange"><span>곁의 변화</span>${esc(x.change)}</div>` : ''}
        ${x.photo ? `<img class="jphoto" src="${x.photo}" alt="현장 사진">` : ''}
        <div class="jfoot">${x.min ? x.min + '분 함께함 · ' : ''}+${x.pts}점</div>
      </article>`).join('')
    : `<div class="card empty"><div style="font-size:24px">🕯️</div><div class="et">아직 남긴 기록이 없어요</div><div class="es">오늘의 곁에서 돌아오는 길에, 한 줄 남겨 주세요.<br>기록은 다음 사람의 등불이 됩니다.</div></div>`;

  return `<div class="hd"><div><h1>내 선행</h1><div class="sub">쌓인 기록이 곁이 됩니다</div></div>
      <div class="top-right"><button class="iconbtn" data-act="ops">🧩</button><button class="iconbtn" data-act="cert">📜</button></div></div>

    <div class="prof">
      <div class="r">
        <div class="ava">${lv.emoji}</div>
        <div>
          <div class="nm">${BASE.name}${markHtml()}</div>
          <div class="lv">Lv.${lv.lv} ${lv.name}${nx ? ' · 다음 ' + nx.emoji + ' ' + nx.name + '까지 ' + needTxt : ' · 최고 등급'}</div>
        </div>
        <div class="tp"><b class="num" data-live="pts">${p}</b><div>선행포인트</div></div>
      </div>
      <div class="badges">${badges.map(b => `<span class="bb">${b}</span>`).join('')}</div>
      <div class="trustline">🕊️ 다섯 약속에 서명했습니다 · 약속 지킴 <b>${st.fieldCount}회</b> · 노쇼 <b>0회</b></div>
    </div>
    <button class="vericard ${verified() ? 'ok' : ''}" data-act="signup">
      <div class="vi">${verified() ? '✅' : '🪪'}</div>
      <div class="vb"><b>${verified() ? mtNow().e + ' ' + mtNow().n + ' · 소셜 로그인 완료 · 1인 1계정' : '가입 유형 선택 → 구글·카카오 로그인 (0원)'}</b>
        <span>${verified() ? esc(verifyState().method) + ' · ' + dateStr(verifyState().at) + ' 로그인 · ' + mtNow().tax + ' · 보상 슬롯 연결됨' : '일반·기업·기관 회원을 가입할 때 나눕니다 — 받는 정보와 권한이 다릅니다'}</span></div>
      <div class="vg">${verified() ? '내 정보 →' : '유형 선택'}</div>
    </button>
    ${memberCard()}
    <button class="termsline" data-act="terms">📜 중개 플랫폼 지위 · 개인 책임 · 동의 기록 보기</button>
    <div class="sec"><h2>📜 ${I18N.t('me.pledge')}</h2><span class="more">${I18N.t('me.pledgeMore')}</span></div>
    ${pledgeRecordCard()}
    ${gateCard()}
    ${growCard()}
    ${securityCard()}

    <div class="stats4">
      <div class="st"><div class="e">🙌</div><div class="v">${st.fieldHours}h</div><div class="k">현장 시간</div></div>
      <div class="st"><div class="e">⏳</div><div class="v">${st.fieldCount}</div><div class="k">약속 지킴</div></div>
      <div class="st"><div class="e">🧡</div><div class="v">${st.people}</div><div class="k">이어진 사람</div></div>
      <div class="st"><div class="e">📒</div><div class="v">${journals.length}</div><div class="k">남긴 기록</div></div>
    </div>
    <div class="statnote">현장에서 보낸 시간이 등급의 절반입니다. 클릭도, 후원도 아니라 곁에 선 시간이 쌓입니다.</div>

    ${adSlot('내 선행 아래 배너 광고 — 앱은 이용자에게 돈을 받지 않습니다')}

    <div class="sec"><h2>🤍 찜한 모임</h2><span class="more">${wishAll().length}곳</span></div>
    <div class="list single">${wishListHtml()}</div>

    <div class="sec"><h2>나의 봉사 일지</h2><span class="more">${journals.length}편</span></div>
    <div class="list single">${jlist}</div>

    <div class="sec"><h2>💌 도착한 감사 답장</h2><span class="more">${thanksList().length}통</span></div>
    <div class="thanks">${thanksList().slice(0, 4).map((t, i) => `<button class="thank" data-act="thanks" data-i="${i}">
      <div class="te">${t.e}</div>
      <div class="tw">${esc(t.who)}</div>
      <div class="tl">${esc(t.line)}</div>
      <div class="tb">${esc(t.by)} · ${esc(t.kind)}</div>
    </button>`).join('')}</div>
    <div class="sec"><h2>선행 상점 · 0원</h2><span class="more">현금 교환 없음 · 권한만</span></div>
    <div class="shop">${shop}</div>
    <div style="padding:10px 20px 0"><div class="note" style="margin:0;border:none;padding:0">포인트는 현금·상품권으로 바꿀 수 없고, 오직 모임 권한·인증서·배지로만 씁니다. 그래서 운영비가 0원이고, 누구도 돈으로 1등이 될 수 없습니다.</div></div>

    ${giveSection()}

    ${revMixCard()}

    <div class="sec"><h2>선행 인증서</h2><span class="more">100P</span></div>
    <div class="list single" style="padding-bottom:14px">
      <div class="card">
        <div class="act"><div class="tile">📜</div><div class="body">
          <div class="ttl">한 해의 곁을 담은 인증서</div>
          <div class="org" style="line-height:1.6;margin-top:5px">현장에서 보낸 시간과 이웃에게 남긴 기록을 한 장에 담습니다. 학교·회사·SNS에 조용히 내어 보일 수 있어요.</div>
        </div></div>
        <div class="joinrow"><button class="btn wide" data-act="cert">인증서 발급 (100P)</button></div>
      </div>
    </div>
    <div class="sec"><h2>운영 관리</h2><span class="more">방장 위임 2트랙</span></div>
    <div class="list single" style="padding-bottom:6px">
      <article class="card" data-act="hostconsole">
        <div class="act"><div class="tile">🛡️</div><div class="body">
          <div class="ttl">운영진 방장 관리 콘솔</div>
          <div class="org">지역별 모임·방장 현황 · 대표 직권 지정·교체·회수 · 캡틴 AI 무응답 자동 승계 · 감사 로그</div>
        </div><span class="more">→</span></div>
      </article>
    </div>
    <div class="sec"><h2>마스터 설계도</h2><span class="more">전국 · 7대 시스템</span></div>
    <div class="list single" style="padding-bottom:6px">
      <article class="card" data-act="ops">
        <div class="act"><div class="tile">🧩</div><div class="body">
          <div class="ttl">전국 확장 · 7대 핵심 시스템</div>
          <div class="org">3단계 로드맵 · 거점 ${REGION_IDS.length}곳 · 기관 포털 · AI 무인 운영 · 0원 인프라</div>
        </div><span class="more">→</span></div>
      </article>
    </div>
    <div class="sec"><h2>4대 확장 모듈</h2><span class="more">후원 안내 · 1인 · 학생 · 법무</span></div>
    <div class="modulegrid">
      <button class="mod" data-act="subs"><b>💛</b><span>후원 안내</span></button>
      <button class="mod" data-act="solo"><b>🙋</b><span>1인 봉사</span></button>
      <button class="mod" data-act="school"><b>🎒</b><span>학교·학생</span></button>
      <button class="mod" data-act="special"><b>⚖️</b><span>법무 트랙</span></button>
    </div>
    <div class="sec"><h2>🏛️ 기관·개인 방 · 공유</h2><span class="more">v9</span></div>
    <div class="list single">
      <article class="card" data-act="instrooms">
        <div class="act"><div class="tile">🏛️</div><div class="body">
          <div class="ttl">기관 전용 방 (복지관·양로원)</div>
          <div class="org">기관 관리자가 방장 — 제목·인원(1~1,000명)·장소·일시·하는 일·준비물·마감 직접 작성 · 1명만 신청해도 진행 · 담당자 교체 시 초대 코드 위임 · D-1 무료 앱 푸시</div>
        </div><span class="more">→</span></div>
      </article>
      <article class="card" data-act="proom">
        <div class="act"><div class="tile">🙋</div><div class="body">
          <div class="ttl">개인방 — 표준과제 12종</div>
          <div class="org">자유 주제 개설 차단 · 공공장소·비대면만 · 전화번호·계좌·카톡 ID 자동 가림 · 방폭 7일/30일 제한</div>
        </div><span class="more">→</span></div>
      </article>
      <article class="card" data-act="watch">
        <div class="act"><div class="tile">🤖</div><div class="body">
          <div class="ttl">AI 상시 감시 모드</div>
          <div class="org">연락처·외부 링크·금전 요구 · 허위 기록·대리 출석 · 반복 노쇼·D-3 방폭 · 동일 기기 다계정 · 기관 공고 D-1 푸시</div>
        </div><span class="more">→</span></div>
      </article>
      <article class="card" data-act="notif">
        <div class="act"><div class="tile">🔔</div><div class="body">
          <div class="ttl">알림음 · 푸시 설정</div>
          <div class="org">Web Audio로 합성한 전용 알림음 5종 · ▶ 미리듣기 · D-1 무료 앱 푸시에 적용 · 외부 음원 0건</div>
        </div><span class="more">→</span></div>
      </article>
      <article class="card" data-act="share">
        <div class="act"><div class="tile">💌</div><div class="body">
          <div class="ttl">앱·초대 링크 공유</div>
          <div class="org">카톡 미리보기 카드(og:title·description·image·url) · 초대 링크 원클릭 복사 · 문자 공유</div>
        </div><span class="more">→</span></div>
      </article>
    </div>
    ${brandCard()}
    <div class="mfoot">「가치온」 프로토타입 · 모든 수치와 장소는 화면 체험용 예시입니다 · 결제·후원금 기능 없음</div>
    <div style="padding:0 20px 20px"></div>`;
}

/* ============ 화면: 마스터 콘솔 (전국 · 로드맵 · 7대 시스템) ============ */
function viewOps() {
  const hubs = REGION_IDS.length;
  const sidoHub = NATION.sido.filter(s => s.status === '거점').length;
  const feedSum = REGION_IDS.reduce((s, k) => s + ((REGIONS[k].feed && REGIONS[k].feed.count) || 0), 0);

  const stageCards = NATION.stages.map(s => {
    const cnt = REGION_IDS.filter(k => REGIONS[k].stage === s.n).length;
    return `<article class="stagecard">
      <div class="sh"><span class="sn">0${s.n}</span><div><div class="stt">${s.name}</div><div class="ssub">${s.period}</div></div><span class="pill ${cnt ? 'ok' : ''}">${cnt}개 거점</span></div>
      <p class="sgoal">${s.goal}</p>
      <ul class="slist">${s.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
      <div class="skpi">${s.kpi.map(k => `<div><b>${k[1]}</b><span>${k[0]}</span></div>`).join('')}</div>
    </article>`;
  }).join('');

  const rows = REGION_IDS.map(k => {
    const rr = REGIONS[k];
    return `<button class="devrow" data-act="region-go" data-id="${k}">
      <span class="de">${rr.emoji}</span>
      <span class="dn">${rr.name}</span>
      <span class="ds">${rr.stage}단계</span>
      <span class="df">${rr.feed ? rr.feed.count + '건' : '—'}</span>
    </button>`;
  }).join('');

  const sys = NATION.systems.map(s => `<article class="syscard">
    <div class="syh"><span class="sye">${s.e}</span><div><div class="syn">${s.n}</div><div class="syd">${s.d}</div></div></div>
    <div class="syf"><span class="pill ${/구현|가동/.test(s.status) ? 'ok' : ''}">${s.status}</span><button class="mini" data-act="sys" data-id="${s.key}">체험 →</button></div>
  </article>`).join('');

  const sido = NATION.sido.map(s => `<span class="sdchip ${s.status === '거점' ? 'on' : ''}">${s.n}${s.status === '거점' ? '' : ' · ' + s.status}</span>`).join('');

  const stepNow = stepCur();
  const stepCards = ROADMAP.map(function (x) {
    const done = stepDoneOf(x.n);
    const open = stepOpen(x.n);
    return `<div class="track ${x.n === stepNow ? 'cur' : ''} ${open ? '' : 'locked'}">
      <div class="th"><span class="te">${x.e}</span>
        <div><div class="tn">Step ${x.n} · ${x.t}</div><div class="td">${x.out}</div></div>
        <span class="pill ${done ? 'ok' : ''}">${done ? '완료' : (x.n === stepNow ? '지금' : (open ? '대기' : '잠김'))}</span>
      </div>
      <div class="gate">${open ? '게이트 · ' + x.gate : '앞 단계를 닫아야 열립니다'}</div>
      <button class="btn ghost" data-act="step" data-id="${x.n}">${done ? '기록 보기' : '자세히 보기'}</button>
    </div>`;
  }).join('');

  return `<div class="hd"><div><h1>마스터 설계도</h1><div class="sub">전국 ${hubs}개 거점 · ${NATION.sido.length}개 시·도 · Step ${stepNow}/5 진행</div></div>
      <div class="top-right"><button class="iconbtn" data-act="goto" data-tab="home">🏘️</button></div></div>

    <div class="opsum">
      <div><b>${NATION.sido.length}</b><span>시·도</span></div>
      <div><b>${sidoHub}</b><span>거점 시·도</span></div>
      <div><b>${hubs}</b><span>거점</span></div>
      <div><b>${feedSum}</b><span>1365 공고</span></div>
    </div>
    <div class="sidos">${sido}</div>

    <div class="sec"><h2>전체 순차 실행 로드맵</h2><span class="more">Step 1 → 5 · 순서 고정</span></div>
    <div class="stepnote">어플 구성이 끝나야 협업이 열리고, 협업이 있어야 스토어 테스트가 의미를 가집니다. 단계를 건너뛰지 않습니다.</div>
    <div class="tracks">${stepCards}</div>

    <div class="sec"><h2>3단계 성장 로드맵</h2><span class="more">연계 → 축적 → 자생</span></div>
    <div class="list single">${stageCards}</div>

    <div class="sec"><h2>전국 거점 현황</h2><span class="more">단계 · 1365 공고</span></div>
    <div class="devtable">${rows}</div>

    <div class="sec"><h2>7대 핵심 시스템</h2><span class="more">내부 운영 구조</span></div>
    <div class="sysgrid">${sys}</div>

    <div class="sec"><h2>0원 인프라 · 관리 방어</h2><span class="more">커져도 이용자 결제 0원</span></div>
    <div class="list single">
      <div class="card">
        <div class="scrow"><b>트래픽·데이터</b><span>Cloudflare R2 + CDN 정적 JSON(전송료 0원) · 사진 WebP 100KB 이하 · 모임 종료 7일 후 댓글 아카이빙 · 요금 상한(Billing Cap)</span></div>
        <div class="scrow"><b>결제·세무</b><span>앱에 결제·PG·세금계산서가 없습니다. 후원은 공익법인 공식 페이지 직행 — 앱 경유 금액 0원</span></div>
        <div class="scrow"><b>수익 3축</b><span>① 구글 애드몹 앱 내 광고 ② NGO·기업 ESG 배너 제휴(앱 외 정산) ③ 소셜벤처·예비창업패키지 지원금</span></div>
        <div class="scrow"><b>관리·CS</b><span>신고 누적 자동 블라인드 · AI 이상탐지 · 금지 규칙(이성 2인 단독·개인 간 직거래 차단) · 단계적 증설</span></div>
        <button class="btn ghost wide" style="margin-top:12px" data-act="scale">0원 인프라 시나리오 보기</button>
      </div>
    </div>

    <div class="sec"><h2>추가 체험 모듈</h2><span class="more">누르면 바로 동작</span></div>
    <div class="modulegrid">
      <button class="mod" data-act="season"><b>❄️</b><span>계절 캠페인</span></button>
      <button class="mod" data-act="thanks" data-i="0"><b>💌</b><span>감사 답장</span></button>
      <button class="mod" data-act="esg"><b>🏢</b><span>ESG 챌린지</span></button>
      <button class="mod" data-act="safety"><b>🛡️</b><span>안전·SOS</span></button>
      <button class="mod" data-act="agency"><b>🏥</b><span>기관 포털</span></button>
      <button class="mod" data-act="ai"><b>🤖</b><span>AI 운영</span></button>
      <button class="mod" data-act="subs"><b>💛</b><span>후원 안내</span></button>
      <button class="mod" data-act="solo"><b>🙋</b><span>1인 봉사</span></button>
      <button class="mod" data-act="school"><b>🎒</b><span>학교·학생</span></button>
      <button class="mod" data-act="special"><b>⚖️</b><span>법무 트랙</span></button>
      <button class="mod" data-act="hostconsole"><b>🛡️</b><span>방장 콘솔</span></button>
      <button class="mod" data-act="instrooms"><b>🏛️</b><span>기관 전용 방</span></button>
      <button class="mod" data-act="proom"><b>🙋</b><span>개인방 12종</span></button>
      <button class="mod" data-act="watch"><b>🤖</b><span>AI 감시 모드</span></button>
      <button class="mod" data-act="share"><b>💌</b><span>카톡 공유</span></button>
      <button class="mod" data-act="notif"><b>🔔</b><span>알림음 설정</span></button>
    </div>
    <div class="mfoot">체험용 데모입니다. 실제 수치·기관과 무관하며, 앱에는 결제·후원금 기능이 없습니다.</div>
    <div style="height:16px"></div>`;
}

/* ============================================================
   방장 위임 2트랙
   ① 방장 직접 위임 — 같은 모임의 자격 충족 멤버에게, 후임 수락 후 발효
   ② 운영진 관리 위임 — 대표 직권 지정·교체·회수 + 캡틴 AI 무응답 자동 승계
   두 트랙 모두 사유·이력·감사 로그를 남긴다. (위임 주체: 방장 직접 / 대표 직권 / 캡틴 AI)
   ============================================================ */
const DELEGATE_RULES = { acceptHours: 24, dday: 3, idleDays: 14, vacantDays: 3, minLv: 4 };

const DELEGATE_REASONS = [
  { id: 'schedule', e: '📅', t: '일정 변경·이사', d: '현장에 설 수 없는 사정이 생겼습니다.' },
  { id: 'personal', e: '🙋', t: '개인 사정·건강', d: '잠시 쉬어야 합니다. 자리는 비워 두지 않습니다.' },
  { id: 'coop', e: '🤝', t: '공동 운영', d: '두 사람이 함께 운영하려고 합니다.' },
  { id: 'succession', e: '🌱', t: '다음 사람에게', d: '더 오래 지킬 수 있는 사람에게 넘깁니다.' }
];

const DELEGATE_SUBJECTS = {
  host: { n: '방장 직접', e: '👑', cls: '' },
  ceo: { n: '대표 직권', e: '🏛️', cls: 'ceo' },
  captain: { n: '캡틴 AI', e: '🤖', cls: 'captain' }
};

const DELEGATE_TRACKS = [
  { id: 'host', e: '👑', t: '트랙 1 · 방장 직접 위임', d: '지금 방장이 같은 모임의 자격 충족 멤버에게 직접 넘깁니다. 후임이 수락해야 발효됩니다.' },
  { id: 'admin', e: '🛡️', t: '트랙 2 · 운영진 관리 위임', d: '대표가 지정·교체·직권 회수하고, 캡틴 AI가 D-3 무응답·미활동을 감지해 예비 방장으로 승계합니다.' }
];

/* 후임 후보 풀 — 같은 지역·모임 구성원 (Lv.4 이상 또는 현장관계자 + 본인인증 + 노쇼 0회) */
const HOST_POOL = [
  { n: '민지', e: '🧑‍🌾', lv: 4, fh: 96, role: 'member', verified: true, noShow: 0 },
  { n: '수아', e: '👩‍🍳', lv: 3, fh: 42, role: 'staff', verified: true, noShow: 0 },
  { n: '영호', e: '🧑‍💻', lv: 2, fh: 12, role: 'member', verified: true, noShow: 0 },
  { n: '가은', e: '👩‍🎓', lv: 4, fh: 64, role: 'member', verified: false, noShow: 0 },
  { n: '도현', e: '🧑‍🔧', lv: 5, fh: 212, role: 'staff', verified: true, noShow: 1 }
];

function delegateReasonOf(id) {
  return DELEGATE_REASONS.filter(function (r) { return r.id === id; })[0] || { id: 'memo', e: '📝', t: '사유 기록', d: '' };
}
function delegateSubjectOf(k) { return DELEGATE_SUBJECTS[k] || DELEGATE_SUBJECTS.host; }
function stampStr(at) {
  const d = new Date(at || Date.now());
  const hh = ('0' + d.getHours()).slice(-2), mm = ('0' + d.getMinutes()).slice(-2);
  return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + hh + ':' + mm;
}

/* ---------- 방장 현황 저장 (지역별) ---------- */
function hostKey(regId) { return 'gachi.hosts.' + (REGIONS[regId] ? regId : regionId()); }

/* 지역별 초기 방장 상태 — noresp(D-3 무응답) · idle(14일+ 미활동) · ok */
const HOST_SEED_PATTERN = {
  daegu: ['ok', 'noresp', 'idle', 'ok'],
  jinju: ['ok', 'idle', 'ok'],
  busan: ['ok', 'noresp'],
  seoul: ['ok', 'idle']
};
function hostSeedMode(regId, i) {
  const pat = HOST_SEED_PATTERN[regId];
  return (pat && pat[i]) || 'ok';
}
function hostSeed(regId) {
  const r = REGIONS[regId] || R();
  return (r.meets || []).map(function (m, i) {
    const mode = hostSeedMode(regId, i);
    return {
      id: m.id, n: m.n, host: m.guide.name, since: m.guide.since,
      lv: 4, fh: m.guide.field || 30,
      dday: mode === 'noresp' ? 2 : 3 + (i % 3) * 4,
      resp: mode !== 'noresp',
      lastAct: mode === 'idle' ? 26 : 1 + (i % 4),
      backup: mode === 'noresp' ? '수아' : null,
      status: 'active', pending: null, proposed: null, history: []
    };
  });
}
function hostRecords(regId) {
  const saved = S.get(hostKey(regId), null);
  return (saved && saved.length) ? saved : hostSeed(regId);
}
function saveHosts(regId, list) { S.set(hostKey(regId), list); }

function hostRecord(regId, id) {
  const list = hostRecords(regId);
  const found = list.filter(function (x) { return x.id === id; })[0] || null;
  if (found) return found;
  if (id === 'group') {
    const g = group();
    if (!g) return null;
    return { id: 'group', n: g.title || '같이 갈까요 모임', host: (g.guide || {}).name || '인솔자', since: (g.guide || {}).line || '', lv: 4, fh: 30, dday: 5, resp: true, lastAct: 1, backup: null, status: 'active', pending: null, proposed: null, history: [] };
  }
  if (id === 'own') {
    const m = ownMeet();
    return { id: 'own', n: (m && m.n) || '내가 세운 모임', host: BASE.name, since: '방장', lv: 4, fh: fieldHours(), dday: 6, resp: true, lastAct: 1, backup: null, status: 'active', pending: null, proposed: null, history: [] };
  }
  return null;
}
function ownMeet() { const l = myMeets(); return l[0] || null; }
function ensureHost(regId, id) {
  const list = hostRecords(regId);
  let rec = list.filter(function (x) { return x.id === id; })[0] || null;
  if (!rec) { rec = hostRecord(regId, id); if (rec) list.push(rec); }
  return { list: list, rec: rec };
}

/* ---------- 후임 후보 · 자격 ---------- */
function hostCandidates(regId, meetId) {
  const rot = hashNum(String(meetId || ''));
  return HOST_POOL.map(function (c, i) { return HOST_POOL[(i + rot) % HOST_POOL.length]; });
}
function hostEligible(c) {
  if (!c) return { ok: false, why: '후보 정보 없음' };
  if (!(c.lv >= DELEGATE_RULES.minLv || c.role === 'staff')) return { ok: false, why: 'Lv.' + DELEGATE_RULES.minLv + ' 나무 이상 또는 현장관계자만' };
  if (!c.verified) return { ok: false, why: '통합 본인인증이 필요합니다' };
  if ((c.noShow || 0) > 0) return { ok: false, why: '최근 90일 노쇼 ' + c.noShow + '회' };
  return { ok: true, why: c.role === 'staff' ? '현장관계자 · 본인인증 완료' : 'Lv.' + c.lv + ' 나무 · 현장 ' + c.fh + '시간' };
}
function hostSuccessor(regId, rec) {
  if (rec && rec.backup && rec.backup !== rec.host) return { n: rec.backup, source: '예비 방장', e: '🛟' };
  const el = hostCandidates(regId, rec && rec.id).filter(function (c) { return hostEligible(c).ok; });
  if (el.length) return { n: el[0].n, source: '자격 충족 멤버', e: el[0].e };
  return { n: '1호 개척 후보', source: '1호 개척 후보', e: '🌱' };
}

/* ---------- 상태 판정 ---------- */
function hostFlag(rec) {
  if (!rec) return { k: 'none', n: '모임 없음', cls: '' };
  if (rec.status === 'vacant' || !rec.host) return { k: 'vacant', n: '공석', cls: 'bad' };
  if (rec.pending) return { k: 'pending', n: '수락 대기', cls: '' };
  if (!rec.resp && rec.dday <= DELEGATE_RULES.dday) return { k: 'noresp', n: 'D-' + rec.dday + ' 무응답', cls: 'bad' };
  if ((rec.lastAct || 0) >= DELEGATE_RULES.idleDays) return { k: 'idle', n: rec.lastAct + '일 미활동', cls: 'bad' };
  return { k: 'ok', n: '활동 중', cls: 'ok' };
}
function hostNeed(rec) {
  if (!rec) return null;
  if (rec.status === 'vacant' || !rec.host) return { kind: '공석', why: '방장이 비어 있습니다. 다음 일정 전에 승계가 필요합니다', urgent: true };
  if (!rec.resp && rec.dday <= DELEGATE_RULES.dday) return { kind: 'D-3 무응답', why: 'D-' + rec.dday + ' 마감 전 인원·공지 확인에 응답이 없습니다', urgent: true };
  if ((rec.lastAct || 0) >= DELEGATE_RULES.idleDays) return { kind: '미활동', why: rec.lastAct + '일 동안 일정 등록·현장 기록이 없습니다', urgent: true };
  return null;
}
function hostSummary(regId) {
  const s = { total: 0, ok: 0, need: 0, pend: 0, vacant: 0 };
  hostRecords(regId).forEach(function (r) {
    s.total += 1;
    const f = hostFlag(r);
    if (f.k === 'ok') s.ok += 1;
    else if (f.k === 'pending') s.pend += 1;
    else if (f.k === 'vacant') s.vacant += 1;
    else s.need += 1;
  });
  return s;
}
function hostNationSummary() {
  const s = { total: 0, ok: 0, need: 0, pend: 0, vacant: 0 };
  REGION_IDS.forEach(function (k) {
    const x = hostSummary(k);
    s.total += x.total; s.ok += x.ok; s.need += x.need; s.pend += x.pend; s.vacant += x.vacant;
  });
  return s;
}

/* ---------- 감사 로그 ---------- */
function delegateLogs(regId) {
  const all = S.get('gachi.delegate.log', []) || [];
  return regId ? all.filter(function (x) { return x.region === regId; }) : all;
}
function logDelegate(d) {
  const list = delegateLogs();
  list.unshift(Object.assign({ at: Date.now() }, d));
  S.set('gachi.delegate.log', list.slice(0, 40));
  return list[0];
}

/* ---------- 트랙 1 · 방장 직접 위임 (제안 → 후임 수락) ---------- */
function delegatePropose(regId, id, to, reasonId, memo, subject) {
  const h = ensureHost(regId, id);
  if (!h.rec) return false;
  if (h.rec.pending) return false;
  if (!h.rec.host || h.rec.status === 'vacant') return false;
  if (!to || to === h.rec.host) return false;
  const cand = hostCandidates(regId, id).filter(function (c) { return c.n === to; })[0];
  if (!cand || !hostEligible(cand).ok) return false;
  const reason = DELEGATE_REASONS.filter(function (r) { return r.id === reasonId; })[0];
  if (!reason) return false;
  h.rec.pending = { to: to, e: cand.e, reason: reason.id, memo: String(memo || '').slice(0, 60), at: Date.now(), hours: DELEGATE_RULES.acceptHours, subject: subject || 'host' };
  saveHosts(regId, h.list);
  logDelegate({ region: regId, regionName: (REGIONS[regId] || {}).short || '', meet: id, meetName: h.rec.n, from: h.rec.host, to: to, subject: subject || 'host', action: '위임 제안', reason: reason.id });
  return true;
}
function delegateAccept(regId, id) {
  const h = ensureHost(regId, id);
  if (!h.rec || !h.rec.pending) return false;
  const p = h.rec.pending, from = h.rec.host;
  h.rec.host = p.to;
  h.rec.status = 'active'; h.rec.resp = true; h.rec.lastAct = 0; h.rec.dday = 6;
  h.rec.pending = null; h.rec.proposed = null; delete h.rec.vacantAt;
  h.rec.history = (h.rec.history || []).concat([{ from: from, to: p.to, at: Date.now(), subject: p.subject || 'host', reason: p.reason }]);
  saveHosts(regId, h.list);
  logDelegate({ region: regId, regionName: (REGIONS[regId] || {}).short || '', meet: id, meetName: h.rec.n, from: from, to: p.to, subject: p.subject || 'host', action: '위임 완료', reason: p.reason });
  return true;
}
function delegateReject(regId, id) {
  const h = ensureHost(regId, id);
  if (!h.rec || !h.rec.pending) return false;
  const p = h.rec.pending;
  h.rec.pending = null;
  saveHosts(regId, h.list);
  logDelegate({ region: regId, regionName: (REGIONS[regId] || {}).short || '', meet: id, meetName: h.rec.n, from: h.rec.host, to: p.to, subject: p.subject || 'host', action: '후임 거절', reason: p.reason });
  return true;
}
function delegateCancel(regId, id) {
  const h = ensureHost(regId, id);
  if (!h.rec || !h.rec.pending) return false;
  const p = h.rec.pending;
  h.rec.pending = null;
  saveHosts(regId, h.list);
  logDelegate({ region: regId, regionName: (REGIONS[regId] || {}).short || '', meet: id, meetName: h.rec.n, from: h.rec.host, to: p.to, subject: p.subject || 'host', action: '위임 철회', reason: p.reason });
  return true;
}

/* ---------- 트랙 2 · 운영진 관리 위임 (대표 직권 · 캡틴 AI) ---------- */
function adminAssign(regId, id, name, reasonId, memo) {
  const h = ensureHost(regId, id);
  if (!h.rec) return false;
  const to = String(name || '').trim();
  if (!to) return false;
  const reason = DELEGATE_REASONS.filter(function (r) { return r.id === reasonId; })[0];
  if (!reason) return false;
  const from = h.rec.host || '';
  if (from === to) return false;
  const action = from ? '교체' : '지정';
  h.rec.host = to;
  h.rec.status = 'active'; h.rec.resp = true; h.rec.lastAct = 0; h.rec.dday = 6;
  h.rec.pending = null; h.rec.proposed = null; delete h.rec.vacantAt;
  h.rec.history = (h.rec.history || []).concat([{ from: from, to: to, at: Date.now(), subject: 'ceo', reason: reason.id }]);
  saveHosts(regId, h.list);
  logDelegate({ region: regId, regionName: (REGIONS[regId] || {}).short || '', meet: id, meetName: h.rec.n, from: from, to: to, subject: 'ceo', action: action, reason: reason.id, memo: String(memo || '').slice(0, 60) });
  return true;
}
function adminRevoke(regId, id, reasonId, memo) {
  const h = ensureHost(regId, id);
  if (!h.rec || !h.rec.host) return false;
  const reason = DELEGATE_REASONS.filter(function (r) { return r.id === reasonId; })[0];
  if (!reason) return false;
  const from = h.rec.host;
  h.rec.host = '';
  h.rec.status = 'vacant'; h.rec.vacantAt = Date.now();
  h.rec.pending = null; h.rec.proposed = null;
  h.rec.history = (h.rec.history || []).concat([{ from: from, to: '', at: Date.now(), subject: 'ceo', reason: reason.id }]);
  saveHosts(regId, h.list);
  logDelegate({ region: regId, regionName: (REGIONS[regId] || {}).short || '', meet: id, meetName: h.rec.n, from: from, to: '', subject: 'ceo', action: '직권 회수', reason: reason.id, memo: String(memo || '').slice(0, 60) });
  return true;
}
function captainScan() {
  const out = [];
  REGION_IDS.forEach(function (regId) {
    hostRecords(regId).forEach(function (rec) {
      if (rec.pending) return;
      const need = hostNeed(rec);
      if (need) out.push({ region: regId, regionName: REGIONS[regId].short, id: rec.id, name: rec.n, host: rec.host || '공석', need: need, to: hostSuccessor(regId, rec) });
    });
  });
  return out;
}
function captainPropose(regId, id) {
  const h = ensureHost(regId, id);
  if (!h.rec) return null;
  const need = hostNeed(h.rec);
  if (!need) return null;
  const s = hostSuccessor(regId, h.rec);
  h.rec.proposed = { to: s.n, source: s.source, need: need.kind, at: Date.now() };
  saveHosts(regId, h.list);
  logDelegate({ region: regId, regionName: (REGIONS[regId] || {}).short || '', meet: id, meetName: h.rec.n, from: h.rec.host || '', to: s.n, subject: 'captain', action: '승계 제안', reason: 'auto', why: need.kind });
  return s.n;
}
function captainDelegate(regId, id) {
  const h = ensureHost(regId, id);
  if (!h.rec) return null;
  const need = hostNeed(h.rec);
  if (!need) return null;
  const s = hostSuccessor(regId, h.rec);
  const from = h.rec.host || '';
  h.rec.host = s.n;
  h.rec.status = 'active'; h.rec.resp = true; h.rec.lastAct = 0; h.rec.dday = 6;
  h.rec.pending = null; h.rec.proposed = null; delete h.rec.vacantAt;
  h.rec.history = (h.rec.history || []).concat([{ from: from, to: s.n, at: Date.now(), subject: 'captain', reason: 'auto' }]);
  saveHosts(regId, h.list);
  logDelegate({ region: regId, regionName: (REGIONS[regId] || {}).short || '', meet: id, meetName: h.rec.n, from: from, to: s.n, subject: 'captain', action: '자동 승계', reason: 'auto', why: need.kind });
  return s.n;
}

/* ---------- 공통 HTML ---------- */
function hostHistoryHtml(rec) {
  const hs = (rec.history || []).slice(-3).reverse();
  if (!hs.length) return `<div class="hlog"><b>아직 위임 이력이 없습니다</b><span>초대 방장입니다. 넘길 때 이 자리에 전임 → 후임이 시각과 함께 남습니다.</span></div>`;
  return hs.map(function (x) {
    const s = delegateSubjectOf(x.subject), r = delegateReasonOf(x.reason);
    return `<div class="hlog"><b>${esc(x.from || '공석')} → ${esc(x.to || '공석')}</b> <span>${stampStr(x.at)}</span><br><span class="hsubj ${s.cls}">${s.e} ${s.n}</span> · ${r.e} ${r.t}</div>`;
  }).join('');
}
function delegateLogHtml(limit, regId) {
  const list = delegateLogs(regId).slice(0, limit || 6);
  if (!list.length) return `<div class="hlog"><b>아직 감사 기록이 없습니다</b><span>방장 직접 위임 · 대표 직권 · 캡틴 AI 승계가 모두 여기에 남습니다.</span></div>`;
  return list.map(function (x) {
    const s = delegateSubjectOf(x.subject), r = delegateReasonOf(x.reason);
    return `<div class="hlog"><b>${esc(x.meetName)}</b> <span>${stampStr(x.at)}</span><br>${x.from ? esc(x.from) + ' → ' : ''}${esc(x.to || '공석')} · <span class="hsubj ${s.cls}">${s.e} ${s.n}</span> · ${r.e} ${r.t} · ${x.action}${x.why ? ' (' + x.why + ')' : ''}</div>`;
  }).join('');
}
function candRow(c, act, picked) {
  const el = hostEligible(c);
  const on = picked === c.n;
  return `<button class="hpick ${on ? 'on' : ''} ${el.ok ? '' : 'no'}" data-act="${act}" data-id="${esc(c.n)}"${el.ok ? '' : ' disabled'}>
    <span class="ha">${c.e}</span>
    <span class="hb"><b>${esc(c.n)}${c.role === 'staff' ? ' <span class="pill ok">현장관계자</span>' : ''}</b>
      <span>Lv.${c.lv} · 현장 ${c.fh}시간 · 노쇼 ${c.noShow}회 · ${c.verified ? '본인인증 ✓' : '본인인증 ✗'}</span>
      <span>${el.ok ? '✓ ' + el.why : '🔒 ' + el.why}</span></span>
    <span class="hk">${on ? '✓' : ''}</span>
  </button>`;
}

/* ---------- 트랙 1 시트 ---------- */
let dlState = { region: null, id: 'group', reason: 'schedule', pick: '', ack: false };
function openHostDelegate(id, regId) {
  const rid = REGIONS[regId] ? regId : regionId();
  dlState = { region: rid, id: id || 'group', reason: DELEGATE_REASONS[0].id, pick: '', ack: false };
  const rec = hostRecord(rid, dlState.id);
  if (!rec) {
    openSheet(`<h3>👑 방장 위임하기</h3>
      <div class="sub">지금은 넘길 모임이 없습니다. 모임방에 들어가거나 모임을 먼저 세워 주세요.</div>
      <button class="btn ghost wide" style="margin-top:14px" data-act="hostconsole">🛡️ 운영진 방장 관리 콘솔</button>`);
    return;
  }
  renderDelegateSheet();
}
function renderDelegateSheet() {
  const rid = dlState.region, id = dlState.id;
  const rec = hostRecord(rid, id);
  if (!rec) { openHostDelegate(id, rid); return; }
  const cands = hostCandidates(rid, id);
  const okCount = cands.filter(function (c) { return hostEligible(c).ok; }).length;
  const pend = rec.pending;
  const pick = dlState.pick;
  const reason = delegateReasonOf(dlState.reason);

  if (pend) {
    openSheet(`<h3>⏳ 방장 위임 · 후임 수락 대기 <span class="pill-demo">체험</span></h3>
      <div class="sub">${esc(rec.n)}<br>${esc(rec.host)} → <b>${esc(pend.to)}</b> · ${stampStr(pend.at)} 요청</div>
      <div class="hstat">
        <div><b>24h</b><span>수락 기한</span></div>
        <div><b>${esc(delegateReasonOf(pend.reason).t)}</b><span>위임 사유</span></div>
        <div><b>👑 방장 직접</b><span>위임 주체</span></div>
        <div><b>대기</b><span>권한 상태</span></div>
      </div>
      <div class="vownote" style="margin-top:12px">🕊️ 수락 전에는 아무 권한도 넘어가지 않습니다.<br><span>후임이 거절하거나 방장이 철회하면 위임은 성립하지 않고, 방장 권한은 ${esc(rec.host)}님에게 그대로 남습니다. 수락 기한은 24시간입니다.</span></div>
      <div class="sec2">이력</div>
      <div class="cleanrows">${hostHistoryHtml(rec)}</div>
      <button class="btn wide" style="margin-top:14px" data-act="dl-accept">${esc(pend.to)}님 수락 (체험) — 방장 권한 인계</button>
      <button class="btn ghost wide" style="margin-top:8px" data-act="dl-reject">후임 거절 (체험)</button>
      <button class="btn ghost wide" style="margin-top:8px" data-act="dl-cancel">방장이 위임 철회</button>
      <div class="note">후임은 수락 전에 언제든 거절할 수 있습니다. 원치 않는 위임은 성립하지 않습니다.</div>`);
    return;
  }

  openSheet(`<h3>👑 방장 위임하기 <span class="pill-demo">체험</span></h3>
    <div class="sub">${esc(rec.n)}<br>지금 방장 <b>${esc(rec.host)}</b> · ${esc(rec.since || '인솔자')} · 현장 ${rec.fh}시간</div>
    <div class="hstat">
      <div><b>${cands.length}명</b><span>모임 구성원</span></div>
      <div><b>${okCount}명</b><span>자격 충족</span></div>
      <div><b>${(rec.history || []).length}회</b><span>위임 이력</span></div>
      <div><b>${DELEGATE_RULES.acceptHours}h</b><span>수락 기한</span></div>
    </div>
    <div class="sec2">1. 후임 고르기 — 같은 모임에서 조건을 채운 사람만</div>
    <div class="note" style="margin:0 0 8px;border:none;padding:0">Lv.${DELEGATE_RULES.minLv} 🌳 나무 이상 또는 현장관계자 · 통합 본인인증 완료 · 최근 90일 노쇼 0회</div>
    ${cands.map(function (c) { return candRow(c, 'dl-pick', pick); }).join('')}
    <div class="sec2">2. 위임 사유</div>
    <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:8px">
      ${DELEGATE_REASONS.map(function (r) { return `<button class="chip ${dlState.reason === r.id ? 'on' : ''}" data-act="dl-reason" data-id="${r.id}">${r.e} ${r.t}</button>`; }).join('')}
    </div>
    <div class="note" style="margin-top:8px;border:none;padding:0">${reason.e} ${reason.d}</div>
    <div class="field" style="margin-top:10px"><label>사유 한 줄 (선택)</label><input id="dl-memo" maxlength="60" placeholder="예: 1월부터 이사합니다. 다음 분께 부탁드립니다."></div>
    <div class="sec2">3. 인계 확인 — 무단 방치를 막는 단계</div>
    <button class="vowitem ${dlState.ack ? 'on' : ''}" data-act="dl-ack" style="width:100%;text-align:left">
      <div class="no">✓</div>
      <div><div class="vt">후임에게 사유와 다음 일정을 직접 전했습니다</div>
        <div class="vd">수락 전까지 방장 권한은 현재 방장에게 있습니다. 수락 뒤 14일 미활동이면 캡틴 AI가 다시 승계를 제안합니다.</div></div>
      <div class="ck">✓</div>
    </button>
    <button class="btn wide" style="margin-top:14px" data-act="dl-propose">👑 ${pick ? esc(pick) : '후임'}님에게 방장을 위임합니다</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="hostconsole">🛡️ 운영진 방장 관리 콘솔</button>
    <div class="sec2">위임 이력</div>
    <div class="cleanrows">${hostHistoryHtml(rec)}</div>
    <div class="note">위임은 방장 권한만 넘깁니다. 모임 기록·활동 원장·감사 답장은 그대로 남고, 위임 주체와 시각이 감사 로그에 기록됩니다.</div>`);
}

/* ---------- 트랙 2 · 운영진 콘솔 ---------- */
let hcRegion = null;
function openHostConsole(regId) {
  hcRegion = REGIONS[regId] ? regId : (hcRegion || regionId());
  renderHostConsole();
}
function renderHostConsole() {
  const rid = hcRegion || regionId();
  const list = hostRecords(rid);
  const nat = hostNationSummary();
  const scan = captainScan().filter(function (x) { return x.region === rid; });
  const rows = list.map(function (rec) {
    const f = hostFlag(rec);
    return `<div class="hrow"><div>
      <b>${esc(rec.n)}</b>
      <span>방장 ${esc(rec.host || '공석')} · D-${rec.dday} · 최근 활동 ${rec.lastAct}일 전${rec.backup ? ' · 예비 방장 ' + esc(rec.backup) : ''}</span>
      <div class="hold">
        <span class="pill ${f.cls}">${f.n}</span>
        <button class="mini" data-act="hc-assign" data-id="${rec.id}" data-reg="${rid}">${rec.host ? '교체' : '지정'}</button>
        ${rec.host ? `<button class="mini" data-act="hc-revoke" data-id="${rec.id}" data-reg="${rid}">회수</button>` : ''}
        <button class="mini" data-act="hc-captain" data-id="${rec.id}" data-reg="${rid}">캡틴 제안</button>
      </div>
    </div></div>`;
  }).join('');
  const detects = scan.length
    ? scan.map(function (x) {
      return `<div class="hrow"><div>
        <b>🤖 ${esc(x.name)} · ${x.need.kind}</b>
        <span>${esc(x.need.why)} · 방장 ${esc(x.host)}</span>
        <span>추천 후임 ${x.to.e} <b>${esc(x.to.n)}</b> (${x.to.source})</span>
        <div class="hold">
          <button class="mini" data-act="hc-captain" data-id="${x.id}" data-reg="${x.region}">근거 보기</button>
          <button class="mini ok" data-act="captain-run" data-id="${x.id}" data-reg="${x.region}">자동 승계</button>
        </div>
      </div></div>`;
    }).join('')
    : `<div class="hlog"><b>감지된 위험 없음</b><span>D-3 무응답 · 14일 미활동 · 공석이 없습니다. 캡틴 AI가 매일 06·18시 같은 기준으로 확인합니다.</span></div>`;

  openSheet(`<h3>🛡️ 운영진 방장 관리 콘솔 <span class="pill-demo">체험</span></h3>
    <div class="sub">지역별 모임·방장 현황 · 지정·교체·직권 회수 · 캡틴 AI 무응답 자동 승계<br>모든 조치에 <b>위임 주체</b>와 시각이 붙어 감사 로그에 남습니다.</div>
    <div class="seclock2">🛡️ 운영진 강화 잠금 — 이 콘솔은 <b>2단계 잠금(OTP/PASS)</b>과 <b>방장 위임 재인증</b>이 켜져 있을 때만 열립니다. 지정·교체·회수 전에 본인확인을 한 번 더 합니다. <button class="mini" data-act="security">보안 센터</button></div>
    ${watchConsoleHtml()}
    <div class="hstat">
      <div><b>${nat.total}</b><span>전국 모임</span></div>
      <div><b>${nat.ok}</b><span>활동 방장</span></div>
      <div><b>${nat.need}</b><span>조치 필요</span></div>
      <div><b>${nat.pend}</b><span>수락 대기</span></div>
    </div>
    <div class="cleanrows" style="margin-top:10px">
      ${DELEGATE_TRACKS.map(function (t) { return `<div class="clrow"><b>${t.e} ${t.t}</b><span>${t.d}</span></div>`; }).join('')}
    </div>
    <div class="sec2">캡틴 AI 감지 · D-3 무응답 · ${DELEGATE_RULES.idleDays}일 미활동 · 공석</div>
    ${detects}
    <div class="sec2">${esc((REGIONS[rid] || {}).short || '')} 방장 현황 · 지정 / 교체 / 회수</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
      ${REGION_IDS.map(function (k) { return `<button class="chip ${k === rid ? 'on' : ''}" data-act="hc-region" data-id="${k}">${REGIONS[k].short}</button>`; }).join('')}
    </div>
    ${rows}
    <div class="sec2">감사 로그 · 위임 주체</div>
    <div class="cleanrows">${delegateLogHtml(8)}</div>
    <button class="btn ghost wide" style="margin-top:12px" data-act="captain-scan">🤖 캡틴 AI 전국 스캔 결과 보기</button>
    <div class="note">대표 직권은 후임 수락 없이 발효되지만 후임에게 즉시 통지되고, 3일 안에 거절하면 다음 후보로 재지정합니다. 회수는 방장 권한만 가져오고 기록·정산은 그대로 남깁니다.</div>`);
}
function openHostAssign(regId, id) {
  const rec = hostRecord(regId, id);
  if (!rec) return;
  asState = { region: regId, id: id, pick: '', reason: DELEGATE_REASONS[0].id };
  renderHostAssign(true);
}
let asState = { region: null, id: '', pick: '', reason: 'schedule' };
function renderHostAssign() {
  const rid = asState.region, id = asState.id;
  const rec = hostRecord(rid, id);
  if (!rec) { renderHostConsole(); return; }
  const cands = hostCandidates(rid, id);
  openSheet(`<h3>🏛️ 대표 직권 · 방장 ${rec.host ? '교체' : '지정'} <span class="pill-demo">체험</span></h3>
    <div class="sub">${esc(rec.n)}<br>현재 ${esc(rec.host || '공석')}${rec.backup ? ' · 예비 방장 ' + esc(rec.backup) : ''}</div>
    <div class="sec2">1. 후임 고르기 — 자격 미달은 잠금</div>
    ${cands.map(function (c) { return candRow(c, 'as-pick', asState.pick); }).join('')}
    <div class="sec2">2. 사유</div>
    <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:8px">
      ${DELEGATE_REASONS.map(function (r) { return `<button class="chip ${asState.reason === r.id ? 'on' : ''}" data-act="as-reason" data-id="${r.id}">${r.e} ${r.t}</button>`; }).join('')}
    </div>
    <div class="field" style="margin-top:10px"><label>사유 한 줄 (선택)</label><input id="as-memo" maxlength="60" placeholder="예: 방장 무응답 3회 · 대표 확인 후 교체"></div>
    <button class="btn wide" style="margin-top:14px" data-act="as-run">${rec.host ? '방장 교체' : '방장 지정'} 실행 — 후임에게 즉시 통지</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="hostconsole">콘솔로 돌아가기</button>
    <div class="note">직권 지정은 후임 수락 없이 발효됩니다. 대신 후임에게 바로 알림이 가고, 3일 안에 거절하면 다음 후보로 재지정합니다. 지정·교체 모두 '대표 직권'으로 감사 로그에 남습니다.</div>`);
}
function openHostRevoke(regId, id) {
  const rec = hostRecord(regId, id);
  if (!rec || !rec.host) { renderHostConsole(); return; }
  rvState = { region: regId, id: id, reason: DELEGATE_REASONS[0].id };
  renderHostRevoke();
}
let rvState = { region: null, id: '', reason: 'schedule' };
function renderHostRevoke() {
  const rid = rvState.region, id = rvState.id;
  const rec = hostRecord(rid, id);
  if (!rec) { renderHostConsole(); return; }
  openSheet(`<h3>🏛️ 대표 직권 · 방장 회수 <span class="pill-demo">체험</span></h3>
    <div class="sub">${esc(rec.n)}<br>현재 방장 <b>${esc(rec.host || '공석')}</b> · ${esc(rec.since || '')}</div>
    <div class="vownote" style="margin-top:12px">회수하면 이 모임은 <b>공석</b>이 되고, 캡틴 AI가 예비 방장에게 승계를 제안합니다.<br><span>모임 기록·활동 원장·감사 답장은 그대로 남고, 방장 권한만 가져옵니다.</span></div>
    <div class="sec2">회수 사유</div>
    <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:8px">
      ${DELEGATE_REASONS.map(function (r) { return `<button class="chip ${rvState.reason === r.id ? 'on' : ''}" data-act="rv-reason" data-id="${r.id}">${r.e} ${r.t}</button>`; }).join('')}
    </div>
    <div class="field" style="margin-top:10px"><label>사유 한 줄 (선택)</label><input id="rv-memo" maxlength="60" placeholder="예: 3주 연락 두절 · 대표 확인 후 회수"></div>
    <button class="btn wide" style="margin-top:14px;background:var(--danger);box-shadow:none" data-act="rv-run">방장 권한 회수</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="hostconsole">콘솔로 돌아가기</button>
    <div class="note">회수는 되돌릴 수 없습니다. 같은 사람을 다시 세우려면 '지정'으로 새 이력을 남깁니다.</div>`);
}
function openCaptainSheet(regId, id) {
  const rec = hostRecord(regId, id);
  if (!rec) { renderHostConsole(); return; }
  const need = hostNeed(rec);
  const to = hostSuccessor(regId, rec);
  openSheet(`<h3>🤖 캡틴 AI · 방장 승계 <span class="pill-demo">체험</span></h3>
    <div class="sub">${esc(rec.n)} · 현재 ${esc(rec.host || '공석')}</div>
    ${need
      ? `<div class="vownote" style="margin-top:12px">🚨 감지 · <b>${need.kind}</b><br><span>${esc(need.why)}</span></div>`
      : `<div class="vownote" style="margin-top:12px">✅ 지금은 승계가 필요하지 않습니다.<br><span>D-3 무응답 · ${DELEGATE_RULES.idleDays}일 미활동 · 공석일 때만 제안합니다.</span></div>`}
    <div class="sec2">추천 후임 · 순서</div>
    <div class="cleanrows">
      <div class="clrow keep"><b>${to.e} ${esc(to.n)} · ${to.source}</b><span>${esc(rec.host || '공석')} → ${esc(to.n)} · 캡틴 AI 승계 시 감사 로그에 남습니다</span></div>
      <div class="clrow"><b>1순위 예비 방장</b><span>${rec.backup ? esc(rec.backup) : '지정된 예비 방장 없음'}</span></div>
      <div class="clrow"><b>2순위 자격 충족 멤버</b><span>Lv.4 이상 또는 현장관계자 · 본인인증 · 노쇼 0회</span></div>
      <div class="clrow"><b>3순위 1호 개척 후보</b><span>빈 동네 개척자 서약 + 90일 현장 4회 약속</span></div>
    </div>
    ${need ? `<button class="btn wide" style="margin-top:14px" data-act="captain-run" data-reg="${regId}" data-id="${id}">🤖 ${esc(to.n)}님으로 자동 승계 실행</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="captain-propose" data-reg="${regId}" data-id="${id}">제안만 기록하고 대표 확인 받기</button>` : ''}
    <button class="btn ghost wide" style="margin-top:8px" data-act="hostconsole">콘솔로 돌아가기</button>
    <div class="note">캡틴 AI는 사람을 대신해 판단하지 않습니다. 기준에 걸린 사실만 알리고, 승계·보류 모두 '캡틴 AI' 주체로 감사 로그에 남겨 대표가 언제든 되짚을 수 있게 합니다.</div>`);
}

/* ============ 시트 ============ */
function openSheet(html) {
  const wrap = document.getElementById('sheetwrap');
  wrap.innerHTML = `<div class="sheetbg" data-act="cls"></div>
    <div class="sheet"><div class="handle"></div><button class="xbtn" data-act="cls">✕</button>${html}</div>`;
  wrap.classList.add('show');
  try { document.body.style.overflow = 'hidden'; } catch (e) {}
}
function closeSheet() {
  const wrap = document.getElementById('sheetwrap');
  wrap.classList.remove('show');
  wrap.innerHTML = '';
  try { document.body.style.overflow = ''; } catch (e) {}
}
function val(id) { const el = document.getElementById(id); return el ? (el.value || '') : ''; }

/* --- 우리의 다섯 약속 --- */
function openVows() {
  if (I18N.lang() !== 'ko') { openVowsGlobal(); return; }
  openSheet(`<h3>우리의 다섯 약속</h3>
    <div class="sub">이 다섯 줄은 앱이 만든 규칙이 아니라,<br>우리가 서로에게 하는 약속입니다.</div>
    <div class="vowlist">${VOWS.map(v => `<div class="vowitem on"><div class="no">${v.n}</div><div><div class="vt">${v.t}</div><div class="vd">${v.d}</div></div></div>`).join('')}</div>
    <div class="pledgefoot">밝은 세상은 멀리 있지 않습니다.<br>오늘 내 곁에서, 이 다섯 줄로 시작됩니다.</div>`);
}

function openVowsGlobal() {
  const T = function (k) { return I18N.t(k); };
  openSheet(`<h3>${T('vows.title')}</h3>
    <div class="sub">${T('vows.sub')}</div>
    <div class="vowlist">${[1, 2, 3, 4, 5].map(function (n) {
      return `<div class="vowitem on"><div class="no">${n}</div><div><div class="vt">${T('fp.vow' + n)}</div></div></div>`;
    }).join('')}</div>
    <div class="pledgefoot">${T('vows.foot')}</div>`);
}

/* --- 현장 상세 --- */
function openPlace(id) {
  const p = R().places.find(x => x.id === id);
  if (!p) return;
  const cat = CAT.find(x => x.id === p.c);
  openSheet(`<h3>${p.e} ${p.n}</h3>
    <div class="sub">${cat.e} ${cat.n} · ${p.d}</div>
    <div style="margin-top:14px;display:flex;flex-direction:column;gap:9px;font-size:12.5px">
      <div>📍 <b>${p.addr}</b></div>
      <div>🕒 ${p.hours}</div>
      <div>📞 ${p.tel}</div>
      <div>🚶 ${R().short} 기준 ${p.dist}</div>
    </div>
    <div class="vownote">🕊️ 이곳에서의 약속<br><span>${CATNOTE[p.c]}</span></div>
    <div style="display:flex;gap:8px;margin-top:16px">
      <a class="btn ghost" style="flex:1;text-align:center;padding:13px" href="https://map.kakao.com/link/search/${encodeURIComponent(p.n + ' ' + R().name)}">길찾기</a>
      <button class="btn" style="flex:1" data-act="goto" data-tab="home">오늘의 곁 보기</button>
    </div>
    <div class="note">장소·연락처는 체험용 예시입니다.</div>`);
}

/* --- 진심 서약 --- */
function openPledge(id) {
  const a = findAct(id);
  if (!a) return;
  if (I18N.lang() !== 'ko') { openPledgeGlobal(a); return; }
  if (a.type === 'give') { openGive(id); return; }
  if (!isField(a)) { quickJoinAndToast(id); return; }
  if (S.get(joinKey(id))) { openRecord(id); return; }
  openSheet(`<h3>진심 서약</h3>
    <div class="sub">${a.e} <b>${a.ttl}</b><br>${a.org} · ${a.when} · ${a.place}</div>
    ${a.tale ? `<div class="tale">${a.tale}</div>` : ''}
    ${a.need ? `<div class="needline">이 자리에 필요한 사람 — ${a.need}</div>` : ''}
    <div class="vowlead">오늘의 곁에 서기 전에, 다섯 줄을 마음에 새겨 주세요.</div>
    <div class="vowlist" id="vowlist">${VOWS.map(v => `<button class="vowitem" data-act="vowcheck"><div class="no">${v.n}</div><div><div class="vt">${v.t}</div><div class="vd">${v.d}</div></div><div class="ck">✓</div></button>`).join('')}</div>
    <div class="vowlead">이 자리를 지키면 남는 것</div>
    <div class="values" style="margin-top:8px">
      <div><b>⏳ 현장 시간</b><span>1365 실적·인증서로 이어집니다</span></div>
      <div><b>🌳 신뢰 등급</b><span>쌓이면 방장 권한이 됩니다</span></div>
      <div><b>💌 감사 답장</b><span>기관 확인 답장 카드</span></div>
      <div><b>🏪 착한가게</b><span>동네 혜택 · 회원 사비 0원</span></div>
    </div>
    <div class="field"><label>이름</label><input id="pl-name" value="${BASE.name}" maxlength="12"></div>
    <div class="vownote">⚖️ 서약 전 확인<br><span>${LIABILITY}</span></div>
    <button class="btn wide" style="margin-top:14px" data-act="accept-pledge" data-id="${id}">다섯 약속에 마음을 담아, 서겠습니다</button>
    <div class="note">서약은 구속이 아니라 다짐입니다. 부득이할 때는 사흘 전(D-3)에 알려 주세요. 그 자리는 다음 사람이 지킬 수 있습니다.<br>취소 마감 이후 무단 불참은 1회 7일 · 2회 30일 참여 제한입니다.<br>서약 시 동의 시각·약관 버전(${POLICY_VER})이 기록됩니다.</div>`);
}

function openPledgeGlobal(a) {
  const T = function (k) { return I18N.t(k); };
  if (S.get(joinKey(a.id))) { openSheet(`<h3>${T('g.pledgeTitle')}</h3><div class="sub">${a.e} <b>${a.ttl}</b><br>${a.org} · ${gWhen(a.when)} · ${a.place}</div>
    <div class="vownote">🕊️ ${T('g.joined')}<br><span>${T('g.pledgeLead')}</span></div>
    <button class="btn wide" style="margin-top:12px" data-act="record" data-id="${a.id}">${T('g.record')}</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="cls">${T('sheet.close')}</button>`); return; }
  openSheet(`<h3>${T('g.pledgeTitle')}</h3>
    <div class="sub">${a.e} <b>${a.ttl}</b><br>${a.org} · ${gWhen(a.when)} · ${a.place}</div>
    <div class="vowlead">${T('g.pledgeLead')}</div>
    <div class="vowlist" id="gvowlist">${[1, 2, 3, 4, 5].map(function (n) {
      return `<button class="vowitem" data-act="gvow"><div class="no">${n}</div><div><div class="vt">${T('fp.vow' + n)}</div></div><div class="ck">✓</div></button>`;
    }).join('')}</div>
    <div class="vownote">💚 ${T('country.money')}<br><span>${T('country.note')}</span></div>
    <button class="btn wide" style="margin-top:14px" data-act="g-join" data-id="${a.id}">${T('g.confirm')}</button>
    <div class="note">${T('g.pledgeLead')}</div>`);
}

/* --- 현장 기록 --- */
function openRecord(id) {
  const a = findAct(id);
  if (!a) return;
  if (!S.get(joinKey(id))) { toast('먼저 진심 서약으로 참여를 약속해 주세요', '🕊️'); openPledge(id); return; }
  if (S.get(doneKey(id))) { toast('이미 기록을 남기셨어요', '✓'); return; }
  pendingPhoto = '';
  pendingMin = 60;
  openSheet(`<h3>오늘의 현장 기록</h3>
    <div class="sub">${a.e} <b>${a.ttl}</b> · ${a.org}<br>기록은 다음 사람이 이어 걸을 수 있도록 남기는 작은 등불입니다.</div>
    <div class="field"><label>오늘 함께한 시간</label>
      <div class="mins" id="mins">
        ${[10, 30, 60, 90, 120, 180].map(m => `<button class="mchip ${m === 60 ? 'on' : ''}" data-act="min" data-f="${m}">${m < 60 ? m + '분' : (m / 60) + '시간'}</button>`).join('')}
      </div>
    </div>
    <div class="field"><label>오늘의 봉사 일지</label>
      <textarea id="fr-journal" rows="3" placeholder="오늘 가장 마음에 남은 장면 한 가지를 적어 주세요."></textarea>
    </div>
    <div class="field"><label>곁에 있던 분의 하루는 어땠나요</label>
      <input id="fr-change" placeholder="예: 문을 열고 먼저 웃어 주셨어요.">
    </div>
    <div class="field"><label>현장 사진 (선택 · 허락받은 것만)</label>
      <label class="photo">📷 <span>사진 한 장 남기기</span><input type="file" accept="image/*" id="fr-photo" hidden></label>
      <div id="fr-prev" class="prev"></div>
    </div>
    <button class="btn wide" style="margin-top:16px" data-act="submit-record" data-id="${id}">기록을 남기고 마무리하기</button>
    <div class="note">기록을 남기면 ${a.pts}점 + 기록 2점${firstFieldBonus(a) > 0 ? ' + <b>첫걸음 응원 +' + firstFieldBonus(a) + '점</b>' : ''}이 쌓입니다. 사진은 얼굴을 가리고, 허락받은 것만 남겨 주세요.${firstFieldBonus(a) > 0 ? '<br>첫 현장 기록이라 <b>' + FIRST_FIELD.badge + ' 배지</b>가 함께 붙습니다.' + (gateComment() ? '' : ' 이 한 번으로 선행 ' + (a.pts + 2 + firstFieldBonus(a)) + '점 — <b>댓글방이 바로 열립니다</b>.') : ''}<br>${verified() ? '남긴 일지는 이 현장의 <b>후기란</b>에도 함께 올라갑니다.' : '통합 본인인증을 마치면 남긴 일지가 <b>후기란</b>에도 함께 올라갑니다.'}</div>
    <button class="linkbtn" data-act="cancel" data-id="${id}">부득이하면 사흘 전에 미리 알리기</button>`);
}

/* --- 모임 인솔자 게이트 --- */
function openHostSheet() {
  const p = points();
  const h = fieldHours();
  const lv = levelOf(p, h);
  const gap = gateGap();
  if (lv.lv < 4 || gap.p > 0 || gap.h > 0) {
    const pct = Math.min(100, Math.round((Math.min(p / 700, h / 30)) * 100));
    const gapTxt = [];
    if (gap.p > 0) gapTxt.push(gap.p + '점');
    if (gap.h > 0) gapTxt.push('현장 ' + gap.h + '시간');
    openSheet(`<h3>인솔자는 Lv.4 🌳 나무부터</h3>
      <div class="sub">숫자 1등이 아니라, 꾸준히 현장을 지킨 사람이 서는 자리입니다.<br>지금 ${p}점 · 현장 ${h}시간입니다. ${gapTxt.join('과 ')}이 더 필요합니다.</div>
      <div class="gate" style="margin-top:16px">
        <div class="lk">🔒</div>
        <h3 style="font-size:15px;margin-top:6px">${lv.emoji} Lv.${lv.lv} ${lv.name}</h3>
        <div class="gatebar">
          <div><span>선행포인트</span><b>${p} / 700</b></div>
          <div class="pbar" style="background:var(--line);margin-top:5px"><i style="width:${Math.min(100, Math.round(p / 7))}%;background:linear-gradient(90deg,#3FD3A0,#0E9F6E)"></i></div>
        </div>
        <div class="gatebar">
          <div><span>현장 시간</span><b>${h} / 30시간</b></div>
          <div class="pbar" style="background:var(--line);margin-top:5px"><i style="width:${Math.min(100, Math.round((h / 30) * 100))}%;background:linear-gradient(90deg,#BDF7DC,#37C08C)"></i></div>
        </div>
        <p>후원으로는 점수가 오르지 않습니다.<br>현장 1시간 = 10점, 그리고 그 시간이 등급에 함께 쌓입니다.</p>
        <button class="btn wide" style="margin-top:14px" data-act="demo" data-fill="1">체험용으로 ${gapTxt.join(' · ')} 채우기</button>
        <button class="btn ghost wide" style="margin-top:8px" data-act="demo">+100점 받아 보기</button>
        <button class="btn ghost wide" style="margin-top:8px;border:none;background:none;box-shadow:none;color:var(--ink3);font-size:11.5px" data-act="goto" data-tab="home">직접 현장에 서러 가기 →</button>
      </div>
      <div class="note">체험용 버튼은 데모에서 잠금을 풀어 보기 위한 것입니다. 실제 서비스에는 없습니다.</div>`);
    return;
  }
  openSheet(`<h3>곁을 지키는 모임 세우기</h3>
    <div class="sub">Lv.${lv.lv} ${lv.name} · 현장 ${h}시간 · 개설권 300P를 사용합니다</div>
    <div class="field"><label>모임 이름</label><input id="fm-name" maxlength="20" placeholder="예: 비산동 겨울 이불 나눔"></div>
    <div class="field"><label>모임의 목적</label><select id="fm-purpose">
      <option>어르신 돌봄</option><option>아이 돌봄·학습</option><option>유기동물 보호</option>
      <option>환경·줍깅</option><option>무료급식</option><option>긴급 지원</option>
    </select></div>
    <div class="field"><label>정원</label><select id="fm-cap">
      <option value="10">10명</option><option value="20">20명</option><option value="30" selected>30명</option>
    </select></div>
    <div class="vowlead" style="margin-top:16px">인솔자의 다짐 — 네 줄을 확인해 주세요.</div>
    <div class="vowlist" id="hostvows">${HOSTVOWS.map((v, i) => `<button class="vowitem" data-act="hostvow"><div class="no">${i + 1}</div><div><div class="vt">${v.t}</div><div class="vd">${v.d}</div></div><div class="ck">✓</div></button>`).join('')}</div>
    <button class="btn wide" style="margin-top:16px" data-act="create-meet">300P를 쓰고, 인솔자로 서겠습니다</button>
    <div class="note">모임은 봉사 목적만 열 수 있어요. 친목·만남 목적 모임은 운영정책상 만들 수 없습니다. 60일 무활동이면 '쉬는 모임'으로 표시됩니다.</div>`);
}

/* --- 이웃의 변화 상세 --- */
function openStory(i) {
  const s = lastStories[i];
  if (!s) return;
  openSheet(`<h3>${s.e} 곁의 변화</h3>
    <div class="sub">${esc(s.who)} · ${esc(s.by)}</div>
    <div class="tale">${esc(s.line)}</div>
    <div class="vownote">🕊️ 이 변화는 누군가의 하루와, 그 하루를 기억한 기록에서 시작되었습니다.<br><span>사진과 이야기는 당사자의 허락을 받은 것만 남깁니다.</span></div>
    <button class="btn wide" style="margin-top:16px" data-act="goto" data-tab="home">오늘의 곁 보기</button>`);
}

/* --- 1365·VMS 경력 이관 --- */
function openCareer() {
  const c = careerState();
  if (c) {
    openSheet(`<h3>1365·VMS 경력 이관 완료</h3>
      <div class="sub">${c.source}<br>현장 ${c.hours}시간을 「가치온」 기록으로 옮겼습니다.</div>
      <div class="lg3" style="margin-top:14px">
        <div><b>${c.hours}h</b><span>이관 시간</span></div>
        <div><b>Lv.4</b><span>방장 자격</span></div>
        <div><b>1회</b><span>인증 절차</span></div>
      </div>
      <div class="vownote">🪪 이관된 시간은 1365·VMS에서 인증된 기록입니다.<br><span>체험용 데모 · 실제 서비스는 본인 인증 후 실적만 읽어옵니다.</span></div>
      <button class="btn wide" style="margin-top:14px" data-act="host">모임 개설로 이어가기</button>`);
    return;
  }
  openSheet(`<h3>1365·VMS 경력 이관</h3>
    <div class="sub">이미 쌓아 온 시간은 사라지지 않습니다.<br>30시간이 있으면 오늘 바로 Lv.4 방장이 될 수 있습니다.</div>
    <div class="careerlist">
      <div><span>1365 자원봉사포털</span><b>24시간</b><i>인증</i></div>
      <div><span>VMS 사회복지자원봉사</span><b>6시간</b><i>인증</i></div>
      <div class="tot"><span>합계</span><b>30시간</b><i>→ Lv.4</i></div>
    </div>
    <div class="vownote">🪪 이관하면 현장 30시간과 700점이 한 번에 인정됩니다.<br><span>체험용 데모입니다. 실제 서비스는 1365·VMS 본인 인증을 거칩니다.</span></div>
    <button class="btn wide" style="margin-top:14px" data-act="career-import">30시간 인증하고 방장 자격 받기</button>`);
}

/* --- 빈 동네 1호 개척 방장 --- */
function openPioneer() {
  const p = pioneerOf();
  if (p) {
    openSheet(`<h3>1호 개척 방장 · 진행 중</h3>
      <div class="sub">${R().name} · ${dateStr(p.at)} 시작<br>90일 안에 현장 4회를 채우면 정식 인솔자가 됩니다.</div>
      <div class="gatebar" style="margin-top:16px"><div><span>개척 진행</span><b>${p.done} / 4회</b></div>
        <div class="pbar" style="background:var(--line);margin-top:6px"><i style="width:${p.done / 4 * 100}%;background:linear-gradient(90deg,#BDF7DC,#37C08C)"></i></div></div>
      <div class="vownote">🌱 임시 개설 상태입니다.<br><span>4회를 채우지 못하면 '쉬는 모임'으로 표시되고 다음 사람에게 자리가 넘어갑니다.</span></div>
      <button class="btn wide" style="margin-top:14px" data-act="meetopen">첫 일정 등록하기</button>
      <button class="btn ghost wide" style="margin-top:8px" data-act="pioneer-done">체험: 현장 1회 채우기</button>`);
    return;
  }
  openSheet(`<h3>빈 동네 1호 개척 방장</h3>
    <div class="sub">${R().short}에는 아직 방장이 없습니다. 첫 자리는 약속을 지킨 사람이 엽니다.</div>
    <div class="vowlead">개척자 서약 — 세 줄을 확인해 주세요.</div>
    <div class="vowlist" id="pvows">${PIONEER_VOWS.map((v, i) => `<button class="vowitem" data-act="pvow"><div class="no">${i + 1}</div><div><div class="vt">${v.t}</div><div class="vd">${v.d}</div></div><div class="ck">✓</div></button>`).join('')}</div>
    <div class="field"><label>동네에서 처음 인사할 곳</label><input id="pv-place" value="${R().short} 주민센터" maxlength="24"></div>
    <button class="btn wide" style="margin-top:14px" data-act="become-pioneer">개척 방장으로 서기 (임시 개설)</button>
    <div class="note">임시 개설 후 90일 안에 현장 4회를 채우면 정식 인솔자로 전환됩니다. 채우지 못하면 '쉬는 모임'으로 표시됩니다.<br>체험용 데모입니다.</div>`);
}

/* --- 기관 관리자 모드 --- */
function openAgency() {
  const mine = S.keys('gachi.agency.').map(k => S.get(k, {})).filter(a => a && a.region === regionId());
  openSheet(`<h3>기관 관리자 모드 <span class="pill-demo">체험</span></h3>
    <div class="sub">양로원·복지관·주민센터 담당자가 1분 만에 봉사 일손을 올리고, 현장에서 QR로 출석을 찍습니다.</div>
    <div class="field"><label>기관명</label><input id="ag-org" placeholder="예: 행복양로원" maxlength="24"></div>
    <div class="field"><label>필요한 일손</label><input id="ag-need" placeholder="예: 어르신 말분 봉사" maxlength="40"></div>
    <div class="field"><label>인원 · 일시</label><input id="ag-when" placeholder="예: 오늘 15:00 · 2명" maxlength="30"></div>
    <div class="field"><label>현장 비품·진행비 예산(원)</label><input id="ag-budget" value="150000" inputmode="numeric"></div>
    <button class="btn wide" style="margin-top:14px" data-act="agency-submit">1분 만에 일손 등록하기</button>
    ${mine.length ? `<div class="sec2">우리 기관이 올린 일손</div>${mine.map(a => `<div class="agrow"><div><b>${esc(a.ttl)}</b><span>${esc(a.when)} · 정원 ${a.cap}명 · 예산 ${(a.budget || 0).toLocaleString()}원</span></div><button class="mini" data-act="qr" data-id="${a.id}">QR</button></div>`).join('')}` : ''}
    <button class="btn ghost wide" style="margin-top:10px" data-act="instrooms">🏛️ 기관 전용 방 관리 · 담당자 인계</button>
    <div class="note">등록한 일손은 이 폰에만 저장되는 체험 데이터입니다. 실제 서비스에서는 기관 계정과 사업자 확인 후 게시됩니다.</div>`);
}
function submitAgency(d) {
  const data = d || {};
  const org = String(data.org || '').trim();
  if (!org) return null;
  const id = 'ag' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const cap = parseInt(data.cap, 10) || 2;
  S.set('gachi.agency.' + id, {
    id: id, region: regionId(), dong: String(data.dong || '').trim(), org: org, ttl: String(data.need || '기관 봉사 일손').trim(),
    when: String(data.when || '오늘 15:00').trim(), dur: '1시간', place: org, dist: '—',
    cap: cap, joined: 0, pts: 20, budget: parseInt(data.budget, 10) || 0,
    tags: ['기관', '현장'], e: '🏢', agency: true,
    tale: org + '에서 오늘 손이 모자랍니다. 담당자가 직접 올린 일손입니다.',
    need: '기관 담당자와 함께 움직일 수 있는 분', at: Date.now()
  });
  return id;
}

/* --- 현장 QR 출석 --- */
function openQR(id) {
  const a = findAct(id);
  if (!a) return;
  const q = qrOf(id);
  const code = 'GACHI/' + regionId().toUpperCase() + '/' + String(a.id).toUpperCase() + '/2026';
  openSheet(`<h3>현장 QR 출석</h3>
    <div class="sub">${a.e} <b>${a.ttl}</b><br>${a.org} · ${a.when} · ${a.place}</div>
    <div class="qrwrap">${qrHtml(code)}<div class="qrcode">${code}</div></div>
    <div class="qrrows">
      <div><span>출석 방식</span><b>현장 QR + GPS 교차 확인</b></div>
      <div><span>노쇼 방어</span><b>D-3 취소는 벌점 없음</b></div>
      <div><span>인정 시간</span><b>${a.dur}</b></div>
    </div>
    ${q ? `<div class="vownote">✅ 출석 확인 — ${dateStr(q.at)} · ${q.method} · 현장 12m<br><span>이제 현장 기록을 남기면 점수가 쌓입니다.</span></div>
      <button class="btn wide" style="margin-top:14px" data-act="record" data-id="${id}">현장 기록 남기기</button>`
      : `<button class="btn wide" style="margin-top:14px" data-act="qr-check" data-id="${id}">QR 스캔해서 출석 찍기(체험)</button>`}
    <div class="note">화면의 QR은 체험용으로 그린 그림이며 실제 스캔은 되지 않습니다. 실제 서비스는 기관 담당자가 발급한 QR을 현장에서 찍습니다.</div>`);
}

/* --- 투명 활동 원장 --- */
function openLedger(id) {
  const v = ledgerView(id);
  if (!v) return;
  const a = v.a, b = v.b, moves = v.st.moves;
  openSheet(`<h3>📒 투명 활동 원장 <span class="pill ok">금액 0원</span></h3>
    <div class="sub">${a.e} <b>${a.ttl}</b><br>${a.org} · ${a.when} · ${a.place}</div>
    <div class="lg3" style="margin-top:14px">
      <div><b>${b.people}</b><span>인력 참여</span></div>
      <div><b>${b.itemCount}</b><span>${b.itemLabel}</span></div>
      <div><b>${v.records}</b><span>남긴 기록</span></div>
    </div>
    <div class="sec2">현장에 가져간 것</div>
    <div class="rcps">${b.supplies.map(x => `<div class="rcp"><span>${esc(x.n)}</span><b>${esc(x.qty)}</b><i>확인</i></div>`).join('')}</div>
    <div class="balbox">
      <div><span>받은 후원금</span><b>0원</b></div>
      <div><span>앱이 받은 수수료</span><b>0원</b></div>
      <div class="tot"><span>공개 기록</span><b>${v.records}건</b></div>
    </div>
    ${moves.length ? `<div class="moves">${moves.map(m => `<div class="mv"><span>🗂️ ${m.to}로 전달</span><b>${m.records}건</b><i>${dateStr(m.at)} 완료</i></div>`).join('')}</div>` : ''}
    <div style="display:flex;gap:8px;margin-top:14px">
      <button class="btn ghost" style="flex:1" data-act="ledger-add" data-id="${id}">+기록 한 줄 보태기</button>
      <button class="btn" style="flex:1" data-act="ledger-move" data-id="${id}">기관 기록 보관함으로 전달</button>
    </div>
    <div class="note">이 원장에는 <b>금액이 없습니다</b>. 사람·시간·물품·기록만 공개합니다. 후원은 단체 공식 페이지에서 직접 하고, 「가치온」은 후원금을 받지 않습니다.<br>체험용 데모입니다.</div>`);
}

/* --- 신고·안전 검증 --- */
const REPORT_REASONS = ['약속을 지키지 않았어요(노쇼)', '말과 태도가 불편했어요', '사진·이야기가 허락 없이 올라갔어요', '허위 기록이 의심돼요'];
function openReport() {
  openSheet(`<h3>🛡️ 신고·안전 검증</h3>
    <div class="sub">신고는 24시간 안에 처리되고, 3회 누적되면 기록이 자동으로 가려집니다. 신고한 사람의 이름은 상대에게 전달되지 않습니다.</div>
    <div class="vowlead">무엇이 불편했나요?</div>
    <div class="vowlist" id="rplist">${REPORT_REASONS.map((r, i) => `<button class="vowitem" data-act="rpick"><div class="no">${i + 1}</div><div><div class="vt">${r}</div></div><div class="ck">✓</div></button>`).join('')}</div>
    <div class="field"><label>상황 설명 (선택)</label><textarea id="rp-memo" rows="2" placeholder="있었던 일을 한 줄로 적어 주세요."></textarea></div>
    <button class="btn wide" style="margin-top:14px" data-act="report-submit">신고 접수하기</button>
    <div class="note">신고 3회 누적 시 해당 기록·모임이 자동 숨김되고, 확인 후 다시 공개될 수 있습니다. 허위 신고는 되돌려 처리됩니다.</div>`);
}
function submitReport(reason, memo) {
  if (!reason) return false;
  if (String(reason).indexOf('노쇼') >= 0 || String(reason).indexOf('약속') >= 0) growDrop('신고 접수');
  S.set('gachi.report.' + Date.now().toString(36), { reason: reason, memo: memo || '', at: Date.now(), region: regionId(), status: '접수' });
  return true;
}

/* --- 리마인더 --- */
function openReminder(id) {
  const a = findAct(id);
  if (!a) return;
  const r = remindersOf(id);
  openSheet(`<h3>🧭 스마트 리마인더</h3>
    <div class="sub">${a.ttl} · ${a.when}<br>잊지 않게, 그러나 재촉하지 않게 알려 드립니다.</div>
    <div class="togrow"><div><b>전날 20:00 알림</b><span>내일의 약속을 미리 떠올립니다</span></div><button class="sw ${r.d1 ? 'on' : ''}" data-act="remind-toggle" data-f="d1" data-id="${id}"><i></i></button></div>
    <div class="togrow"><div><b>1시간 전 알림</b><span>준비물과 이동 시간을 확인합니다</span></div><button class="sw ${r.h1 ? 'on' : ''}" data-act="remind-toggle" data-f="h1" data-id="${id}"><i></i></button></div>
    <div class="togrow"><div><b>귀가 확인</b><span>종료 30분 뒤 응답이 없으면 인솔자에게 전달</span></div><button class="sw ${r.home ? 'on' : ''}" data-act="remind-toggle" data-f="home" data-id="${id}"><i></i></button></div>
    <div class="note">야간(22시~08시)에는 알림을 보내지 않습니다. 체험용 데모입니다.</div>`);
}

/* --- AI 무인 운영 --- */
function aiState() { return S.get('gachi.ai', { fixed: 0 }); }
function openAI() {
  const st = aiState();
  openSheet(`<h3>🤖 AI 무인 운영</h3>
    <div class="sub">매일 06:00·18:00 피드 갱신 · 사람 손 0회를 목표로 합니다.</div>
    <div class="airows">
      <div><span>피드 마지막 갱신</span><b>오늘 06:00</b></div>
      <div><span>다음 갱신</span><b>오늘 18:00</b></div>
      <div><span>자동 조치 누계</span><b>${st.fixed}건</b></div>
      <div><span>월 인프라 비용</span><b>0원</b></div>
      <div><span>댓글·대화 자동 청소</span><b>매일 06:00 · 모임 ${CLEAN.roomDays}일 / 지역 ${CLEAN.boardDays}일</b></div>
      <div><span>마지막 청소</span><b>${cleanStats().at ? dateStr(cleanStats().at) + ' · ' + ((cleanStats().board || 0) + (cleanStats().room || 0)) + '건' : '오늘 06:00 예정'}</b></div>
    </div>
    <div class="sec2">이상탐지 대기</div>
    <div class="airows">
      <div><span>동일 기관 7일 3회 참여 의심</span><b class="warn">확인 대기</b></div>
      <div><span>야간(22시 이후) 알림 요청</span><b>차단</b></div>
      <div><span>마감 지난 공고 링크</span><b>자동 숨김</b></div>
    </div>
    <button class="btn wide" style="margin-top:14px" data-act="ai-run">지금 점검 실행(체험)</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="clean">🧹 자동 청소 · 보관 기한 보기</button>
    <div class="note">AI는 신고·이상탐지·링크 점검까지만 하고, 사람에 대한 판단은 사람이 합니다.</div>`);
}

/* --- 정산 방식 A / B (대표 매출·세무) --- */
/* 정산 방식 A/B 표는 0원 무결제 구조로 바뀌며 없어졌습니다 */
function openSettle() {
  openSheet(`<h3>💸 0원 · 무결제 구조 <span class="pill ok">이용자 결제 0원</span></h3>
    <div class="sub">앱 안에 결제·정산·세금계산서가 없습니다.<br>돈이 흐르지 않으니 <b>PG·계좌·부가세·기부금품법 부담이 0</b>입니다.</div>
    <div class="sethead"><span class="sc-a">앱이 하지 않는 것</span><span class="sc-b">앱이 하는 것</span></div>
    <div class="settrows">
      <div class="scrow"><b>결제</b><div class="sc-a"><i>✕</i><span>카드·계좌·간편결제·예치금 없음</span></div><div class="sc-b"><i>○</i><span>모임 참여·입장 모두 0원</span></div></div>
      <div class="scrow"><b>후원금</b><div class="sc-a"><i>✕</i><span>받지도, 보관하지도 않음</span></div><div class="sc-b"><i>○</i><span>공익법인 공식 페이지로 연결만</span></div></div>
      <div class="scrow"><b>영수증·세무</b><div class="sc-a"><i>✕</i><span>기부금영수증·세금계산서 발행 없음</span></div><div class="sc-b"><i>○</i><span>후원한 단체가 직접 발급</span></div></div>
      <div class="scrow"><b>정산</b><div class="sc-a"><i>✕</i><span>PG 정산·월 마감·대사 없음</span></div><div class="sc-b"><i>○</i><span>활동 원장(사람·시간·물품·기록)</span></div></div>
      <div class="scrow"><b>운영 수익</b><div class="sc-a"><i>✕</i><span>이용자에게서 받는 돈 0원</span></div><div class="sc-b"><i>○</i><span>애드몹 광고 · 배너 제휴 · 창업지원금</span></div></div>
    </div>
    <div class="sec2">운영 수익 3축</div>
    <div class="cleanrows">
      ${REV_AXES.map(r => `<div class="clrow keep"><b>${r.e} ${r.n} · ${r.v}</b><span>${r.d}</span></div>`).join('')}
    </div>
    <div class="vownote">🚫 절대 하지 않는 4가지<br><span>① 앱 통장으로 후원금 받기 ② 이용자에게 결제 요구 ③ 세금계산서 발행 ④ 개인 계좌로 광고 수익 받기 — 애드몹 수익은 사업자 명의 정산 계좌로만 받습니다.</span></div>
    <div class="vownote">📒 대신 남기는 것<br><span>사람·시간·물품·기록을 <b>활동 원장</b>에 공개합니다. 돈이 없어도 신뢰는 투명하게 남습니다.</span></div>
    <button class="btn ghost wide" style="margin-top:8px" data-act="revmix">💸 0원 운영 구조 · 무료 티어 보기</button>
    <div class="note">체험용 안내입니다. 정식 출시 전 세무사 검토 1회로 문구를 확정합니다.</div>`);
}

/* --- MOU · 수익 배분 --- */
function openMOU() {
  const pages = givePages();
  openSheet(`<h3>공익법인 · 공식 후원 페이지</h3>
    <div class="sub">「가치온」은 후원금을 받지 않고, 단체의 <b>공식 페이지</b>로만 안내합니다.</div>
    <div class="moulist">${pages.map(function (p) {
      return `<a class="mourow" href="${p.url}"><span class="moue">💙</span><div><b>${esc(p.n)}</b><span>${esc(p.scope)} · ${esc(p.host)}</span></div><span class="pill">공식 페이지</span></a>`;
    }).join('')}</div>
    <div class="sec2">운영 수익 3축 (이용자 부담 없음)</div>
    <div class="revlist">${NATION.revenue.map(r => `<div class="rev"><b>${r.n}</b><span>${r.d}</span><i>${r.v}</i></div>`).join('')}</div>
    <div class="cleanrows">
      <div class="clrow"><b>앱이 받는 후원금</b><span>0원 — 계좌·예치금·수수료가 없습니다</span></div>
      <div class="clrow"><b>영수증</b><span>후원한 단체가 발급합니다</span></div>
    </div>
    <button class="btn ghost wide" style="margin-top:12px" data-act="settle">💸 0원 · 무결제 구조 보기</button>
    <div class="note">모든 단체·링크는 공식 홈페이지입니다. 협약이 체결되면 협약 단체의 전용 후원 페이지만 따로 표시합니다.</div>`);
}

/* --- 세금공제 --- */
function openTax() { openSubs(); }
function openReceipt() { openSubs(); }

/* --- 안전 · SOS --- */
function openSafety() {
  openSheet(`<h3>🛡️ 안전 원칙</h3>
    <div class="sub">누구나 참여할 수 있지만, 처음부터 위험한 자리는 만들지 않습니다.</div>
    <div class="safety">${SAFETY.map((t, i) => `<div class="srow"><b>${i + 1}</b><span>${t}</span></div>`).join('')}
      <div class="srow"><b>${SAFETY.length + 1}</b><span>가입 시 통합 본인인증(PASS·소셜)으로 1인 1계정을 확인합니다. 유령계정·중복 참여·허위 후기는 차단됩니다.</span></div>
      <div class="srow"><b>${SAFETY.length + 2}</b><span><b>중개 플랫폼·개인 책임</b> — 「가치온」은 연결하는 중개 플랫폼이며, 플랫폼의 고의·중과실이 없는 한 현장 내 개인의 안전수칙 위반·위법 행위·허위 게시물·사적 분쟁의 민·형사상 책임은 당사자 개인에게 있습니다.</span></div>
    </div>
    <div class="duo"><div class="dq">매칭 구성 체험</div><div style="display:flex;gap:8px"><button class="btn ghost" style="flex:1" data-act="duo" data-id="same">동성 2인</button><button class="btn ghost" style="flex:1" data-act="duo" data-id="diff">이성 2인</button></div></div>
    <button class="btn wide" style="margin-top:12px" data-act="sos">🚨 긴급 SOS 열기</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="terms">📜 이용약관 · 책임의 범위 · 동의 기록</button>
    <div class="note">1365 봉사자 상해보험은 매칭 완료 시 자동 안내됩니다(체험).</div>`);
}
function openSOS() {
  openSheet(`<h3>🚨 긴급 SOS</h3>
    <div class="sub">몸이 위험하거나 누군가 다쳤을 때, 지금 바로 누를 곳입니다.</div>
    <div class="sosgrid">
      <a class="sosbtn red" href="tel:119"><b>119</b><span>응급·구급</span></a>
      <a class="sosbtn" href="tel:112"><b>112</b><span>경찰</span></a>
      <a class="sosbtn" href="tel:053-000-0001"><b>기관</b><span>현장 담당자</span></a>
      <a class="sosbtn" href="tel:010-0000-0000"><b>인솔자</b><span>김도현</span></a>
    </div>
    <button class="btn wide" style="margin-top:14px" data-act="sos-share">지금 위치 공유(체험)</button>
    <div class="vownote">🛡️ 안전 수칙<br><span>① 다치면 무리하게 옮기지 말고 119에 먼저 전화합니다. ② 기관 담당자에게 즉시 알립니다. ③ 귀가 확인 알림에 반드시 응답합니다.</span></div>
    <div class="note">화면의 번호는 체험용 예시입니다. 실제 서비스는 기관·인솔자 번호가 자동으로 채워집니다.</div>`);
}

/* --- 매칭 구성 체험 (이성 2인 단독 차단) --- */
function openDuo(kind) {
  if (kind === 'group') {
    S.set('gachi.group', {
      title: R().short + ' 도시락 배달 팀', when: '12월 5일 (토) 10:00', place: '서구종합사회복지관 앞',
      next: '12월 12일 (토) 10:00 · 비산동 도시락 배달',
      guide: { name: '김도현', e: '🧑‍🔧', line: '4년째 같은 수요일 · 현장 428시간 · 노쇼 0회' },
      members: [{ n: '민지', e: '🧑‍🌾', g: 'F' }, { n: '수아', e: '👩‍🍳', g: 'F' }, { n: '영호', e: '🧑‍💻', g: 'M' }],
      cap: 4, staff: '서구종합사회복지관 담당자', scheduled: false
    });
    closeSheet(); matching = false; openRoom('group'); render();
    toast('4인 소그룹으로 매칭했습니다 · 안전 규칙 통과', '🛡️');
    return;
  }
  const same = kind === 'same';
  const partner = same ? { n: '민지', e: '🧑‍🌾', g: 'F' } : { n: '영호', e: '🧑‍💻', g: 'M' };
  const rule = matchRule([{ n: '나', g: 'ME' }, partner], same);
  if (!rule.ok) {
    openSheet(`<h3>이성 2인 단독은 매칭할 수 없습니다</h3>
      <div class="sub">2인 동행은 <b>동성 2인</b>만 가능합니다.<br>이성과 함께 가려면 3~4인 소그룹으로 매칭해 드립니다.</div>
      <div class="vownote">🛡️ 왜 이렇게 하나요<br><span>이성 2인 단독 동행은 오해와 안전사고가 생기기 쉬운 구성입니다. 「가치온」은 처음부터 그 자리를 만들지 않습니다.</span></div>
      <button class="btn wide" style="margin-top:14px" data-act="duo" data-id="group">4인 소그룹으로 매칭하기</button>
      <button class="btn ghost wide" style="margin-top:8px" data-act="duo" data-id="same">동성 2인으로 매칭하기</button>`);
    return;
  }
  S.set('gachi.group', {
    title: R().short + ' 동성 2인 동행', when: '12월 5일 (토) 10:00', place: '서구종합사회복지관 앞',
    next: '12월 12일 (토) 10:00 · 비산동 도시락 배달',
    guide: { name: '김도현', e: '🧑‍🔧', line: '4년째 같은 수요일 · 현장 428시간 · 노쇼 0회' },
    members: [partner], duoSame: same, cap: 2, staff: '서구종합사회복지관 담당자', scheduled: false
  });
  closeSheet(); matching = false; openRoom('group'); render();
  toast('동성 2인 동행으로 매칭했습니다', '🛡️');
}

/* --- 계절 캠페인 --- */
function openSeason(id) {
  const s = SEASONS.find(x => x.id === id) || seasonNow();
  openSheet(`<h3>${s.e} ${s.n}</h3>
    <div class="sub">${s.period} · 계절·명절 자동 캠페인</div>
    <div class="tale">${s.title}<br>${s.line}</div>
    <div class="sitems big">${s.items.map(i => `<span>${i[0]} <b>${i[1]}</b></span>`).join('')}</div>
    <div class="balbox" style="margin-top:12px"><div><span>목표 물품</span><b>${s.goal}</b></div><div class="tot"><span>현재</span><b>${s.now}</b></div></div>
    <button class="btn wide" style="margin-top:14px" data-act="season-join" data-id="${s.id}">이 캠페인으로 함께하기(체험)</button>
    <div class="note">계절·명절이 바뀌면 앱이 테마와 물품을 알아서 바꿉니다. 물품은 직접 준비하거나 단체 공식 페이지에서 후원합니다 — 앱 결제는 없습니다.</div>`);
}

/* --- ESG 챌린지 방 --- */
function openESG() {
  const st = esgState();
  const list = esgStats();
  openSheet(`<h3>🏢 ESG 챌린지 방</h3>
    <div class="sub">기업·동호회가 팀으로 시간과 비품을 모읍니다.<br>금액이 아니라 <b>시간과 물품 수량</b>으로 채웁니다 — 결제·정산이 없습니다.</div>
    <div class="teams">${list.map(x => `<div class="team ${st.team === x.t.id ? 'on' : ''}">
      <div class="tmh"><span>${x.t.e}</span><b>${x.t.n}</b><i>${x.t.mem}명</i></div>
      <div class="tbar"><span>현장 ${x.h} / ${x.t.th}시간</span><i><b style="width:${Math.min(100, x.h / x.t.th * 100)}%"></b></i></div>
      <div class="tbar"><span>비품 ${x.f} / ${x.t.tf}개</span><i><b style="width:${Math.min(100, x.f / x.t.tf * 100)}%"></b></i></div>
      <button class="btn ${st.team === x.t.id ? 'done' : 'ghost'} wide" data-act="esg-join" data-id="${x.t.id}">${st.team === x.t.id ? '우리 팀 ✓' : '이 팀으로 참여'}</button>
    </div>`).join('')}</div>
    ${st.team ? `<div class="duo"><div class="dq">체험: 우리 팀에 보태기</div><div style="display:flex;gap:8px"><button class="btn ghost" style="flex:1" data-act="esg-add" data-f="h">+1시간</button><button class="btn ghost" style="flex:1" data-act="esg-add" data-f="f">+10개</button></div></div>` : ''}
    <div class="note">기업 예산은 앱을 거치지 않습니다. 회사가 직접 물품을 준비하거나 봉사에 참여하고, 앱은 <b>시간과 물품 수량</b>만 기록합니다.<br>운영 수익은 ① 애드몹 광고 ② NGO·기업 배너 제휴(앱 외 정산) ③ 창업지원금 3축입니다.</div>
    <button class="btn ghost wide" style="margin-top:8px" data-act="revmix">💸 0원 운영 구조 보기</button>`);
}

/* --- 확장 비용·세무 시나리오 --- */
function openScale() {
  const rows = [
    ['MAU 1만', 'Supabase 무료 · R2 무료 · FCM 무료', '사진 12만 장 · 약 12GB · 댓글 보관 7일', '광고 수익으로 충분'],
    ['MAU 5만', '무료 한도 근접 · R2 10GB 이내', '사진 60만 장 · WebP 100KB 이하 유지', '애드몹 수익으로 흡수'],
    ['MAU 10만', 'Supabase Pro $25 · R2 소액', '사진 원본 미보관 · 댓글 7일 아카이빙', '광고 수익 > 인프라 비용']
  ];
  openSheet(`<h3>0원 인프라 시나리오 <span class="pill ok">이용자 결제 0원</span></h3>
    <div class="sub">커져도 월 비용이 광고 수익을 앞지르지 않게 설계합니다.<br>이용자에게서 받는 돈은 어느 단계에서도 0원입니다.</div>
    <div class="scalerows">${rows.map(r => `<div class="scalerow"><b>${r[0]}</b><span>${r[1]}</span><span>${r[2]}</span><span>${r[3]}</span></div>`).join('')}</div>
    <div class="vownote">💡 방어 4원칙<br><span>① 정적 JSON + CDN(Egress 0원) ② 사진 WebP 100KB 이하·원본 미보관 ③ 광고 자리는 읽기 화면에만, 결제 유도 없음 ④ 보관 기한 TTL — 모임 댓글·1:1 챗 ${CLEAN.roomDays}일, 지역 댓글 ${CLEAN.boardDays}일 뒤 자동 청소</span></div>
    <div class="vownote">📢 수익 3축<br><span>① 구글 애드몹 앱 내 광고 ② NGO·기업 ESG 배너 제휴(앱 외 정산) ③ 소셜벤처·예비창업패키지 지원금</span></div>
    <div class="note">체험용 추정치입니다. 실제 요금은 사용량에 따라 달라지므로 월 요금 상한(Billing Cap)을 설정합니다.</div>`);
}

/* --- 감사 답장 상세 --- */
function openThanks(i) {
  const t = thanksList()[i];
  if (!t) return;
  openSheet(`<h3>${t.e} 감사 답장</h3>
    <div class="sub">${esc(t.who)} · ${esc(t.org)}<br>${esc(t.by)} · ${esc(t.kind)}</div>
    <div class="tale">${esc(t.line)}</div>
    <div class="vownote">💌 이 답장은 기관 담당자가 확인한 기록에만 붙습니다.<br><span>기록은 다음 사람의 등불이 되고, 답장은 그 기록이 닿았다는 증거가 됩니다.</span></div>
    <button class="btn wide" style="margin-top:14px" data-act="goto" data-tab="home">오늘의 곁 보기</button>`);
}

/* --- 7대 시스템 체험 연결 --- */
function openSys(key) {
  if (key === 'trust') { openReport(); return; }
  if (key === 'qr') { const a = R().acts.find(isField); if (a) openQR(a.id); return; }
  if (key === 'link') { openCareer(); return; }
  if (key === 'match') { const a = R().acts.find(isField); if (a) openReminder(a.id); return; }
  if (key === 'ledger') { const a = R().acts.find(x => x.pts >= 10); if (a) openLedger(a.id); return; }
  if (key === 'portal') { openAgency(); return; }
  if (key === 'ai') { openAI(); return; }
}

/* ============ 참여 · 기록 (순수 로직) ============ */
function acceptPledge(id, name) {
  const a = findAct(id);
  if (!a) return false;
  if (S.get(joinKey(id))) return false;
  S.set(joinKey(id), { at: Date.now(), name: name || BASE.name, region: regionId() });
  S.set('gachi.d1.' + regionId() + ':' + id, { at: Date.now(), when: a.when || '', room: 'act' });
  logConsent('진심서약');
  return true;
}

function submitRecord(id, data) {
  const a = findAct(id);
  if (!a) return false;
  if (!S.get(joinKey(id))) return false;
  if (S.get(doneKey(id))) return false;
  const d = data || {};
  const min = Math.max(10, parseInt(d.min, 10) || 60);
  const journal = String(d.journal || '').trim();
  const change = String(d.change || '').trim();
  const bonus = firstFieldBonus(a);
  const pts = a.pts + 2 + bonus;
  S.set(doneKey(id), { at: Date.now(), pts: pts });
  if (bonus > 0) S.set('gachi.firstField', { at: Date.now(), bonus: bonus, badge: FIRST_FIELD.badge, src: id, region: regionId() });
  addRec(kindOf(a), pts, {
    src: id, region: regionId(), min: min, journal: journal, change: change,
    photo: d.photo || '', ttl: a.ttl, org: a.org, e: a.e, first: bonus > 0 ? bonus : 0,
    badge: bonus > 0 ? FIRST_FIELD.badge : '',
    thanks: thanksFor(a), thanksFrom: a.org + ' 담당자'
  });
  if (journal && verified()) {
    const rv = reviewsOf(id);
    rv.unshift({ n: '나', e: '🌿', t: journal.slice(0, 500), at: Date.now(), me: true, photo: d.photo || '', verified: true, min: min, sp: 0 });
    S.set(reviewKey(id), rv.slice(0, 20));
  }
  growAdd(GROW.record, 'record', BASE.name);
  return pts;
}

function quickJoin(id) {
  const a = findAct(id);
  if (!a) return false;
  if (S.get(joinKey(id))) return false;
  S.set(joinKey(id), { at: Date.now(), region: regionId() });
  S.set(doneKey(id), { at: Date.now(), pts: a.pts });
  const extra = { src: id, region: regionId(), ttl: a.ttl, org: a.org, e: a.e, thanks: thanksFor(a), thanksFrom: a.org + ' 담당자' };
  addRec(kindOf(a), a.pts, extra);
  return true;
}
function quickJoinAndToast(id) {
  const a = findAct(id);
  if (!a) return;
  if (S.get(joinKey(id))) { toast('이미 함께하고 있어요', '💚'); return; }
  const before = levelOf(points(), fieldHours());
  quickJoin(id);
  const after = levelOf(points(), fieldHours());
  closeSheet(); render();
  toast(a.type === 'item' ? '물품이 전달되었습니다 · ' + a.pts + '점' : '함께했습니다 · ' + a.pts + '점', '💛');
  if (after.lv > before.lv) setTimeout(() => levelUp(after), 520);
}
function cancelPromise(id) {
  const a = findAct(id);
  if (!a) return;
  if (S.get(doneKey(id))) return;
  S.set(joinKey(id), null);
  toast('미리 알려 주셔서 고맙습니다. 다음 곁에서 만나요.', '🕊️');
  render();
}

/* ============ 인증서 ============ */
function issueCert() {
  const p = points();
  if (p < 100) { toast('인증서 발급에는 100P가 필요해요', '📜'); return; }
  addSpend(100, '선행 인증서');
  S.set('gachi.shop.cert', S.get('gachi.shop.cert', 0) + 1);
  const st = myStats();
  const h = fieldHours();
  const lv = levelOf(points(), h);
  const url = drawCert(lv, st);
  render();
  openSheet(`<h3>선행 인증서가 발급됐어요 📜</h3>
    <div class="sub">100P를 사용했습니다. 아래에서 이미지로 저장할 수 있어요.</div>
    <img src="${url}" alt="선행 인증서" style="width:100%;border-radius:14px;margin-top:14px;border:1px solid var(--line)">
    <a class="btn wide" style="margin-top:14px;display:block;text-align:center" download="같이_선행인증서_${BASE.name}.png" href="${url}">이미지로 저장하기</a>
    <div class="note">체험용 데모 인증서이며 실제 효력은 없습니다.</div>`);
}

function rrect(g, x, y, w, h, r) {
  g.beginPath();
  if (typeof g.roundRect === 'function') { g.roundRect(x, y, w, h, r); return; }
  g.moveTo(x + r, y);
  g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y);
  g.closePath();
}

function drawCert(lv, st) {
  const c = document.createElement('canvas');
  c.width = 900; c.height = 1270;
  const g = c.getContext('2d');
  g.fillStyle = '#FFFBF2'; g.fillRect(0, 0, 900, 1270);
  g.strokeStyle = '#0E9F6E'; g.lineWidth = 6; g.strokeRect(36, 36, 828, 1198);
  g.strokeStyle = '#C9EBD9'; g.lineWidth = 2; g.strokeRect(52, 52, 796, 1166);

  g.textAlign = 'center';
  g.fillStyle = '#0E9F6E';
  g.font = '26px Jua, Pretendard, sans-serif';
  g.fillText('Ga+chi On · 가치온', 450, 126);

  g.fillStyle = '#5D6B64';
  g.font = '19px Pretendard, sans-serif';
  g.fillText('모두가 같이 만드는 밝은 세상', 450, 164);

  g.fillStyle = '#16241E';
  g.font = '56px Jua, Pretendard, sans-serif';
  g.fillText('선 행 인 증 서', 450, 240);

  g.fillStyle = '#5D6B64';
  g.font = '18px Pretendard, sans-serif';
  g.fillText('Certificate of Good Deeds', 450, 282);

  g.strokeStyle = '#E9E3D4'; g.beginPath(); g.moveTo(160, 316); g.lineTo(740, 316); g.stroke();

  g.fillStyle = '#8B978F'; g.font = '19px Pretendard, sans-serif';
  g.fillText('성명', 450, 370);
  g.fillStyle = '#16241E'; g.font = '44px Jua, Pretendard, sans-serif';
  g.fillText(BASE.name, 450, 424);

  g.fillStyle = '#5D6B64'; g.font = '19px Pretendard, sans-serif';
  g.fillText('위 사람은 우리 동네에서 곁을 지키는 시간을 쌓아', 450, 486);
  g.fillText('이웃의 하루를 조금 더 밝게 만든 사람임을 확인합니다.', 450, 518);

  rrect(g, 170, 566, 560, 158, 24);
  g.fillStyle = '#EFFBF4'; g.fill();
  g.fillStyle = '#0E9F6E'; g.font = '50px Jua, Pretendard, sans-serif';
  g.fillText(lv.emoji + '  Lv.' + lv.lv + ' ' + lv.name, 450, 640);
  g.fillStyle = '#076B4C'; g.font = '21px Pretendard, sans-serif';
  g.fillText('선행포인트 ' + points() + '점 · 현장 ' + fieldHours() + '시간', 450, 684);

  const rows = [
    ['현장에서 보낸 시간', st.fieldHours + '시간'],
    ['약속을 지킨 횟수', st.fieldCount + '회'],
    ['남긴 기록', myJournals().length + '편'],
    ['이어진 사람', st.people + '명']
  ];
  g.textAlign = 'left';
  rows.forEach((r, i) => {
    const y = 792 + i * 52;
    g.fillStyle = '#8B978F'; g.font = '20px Pretendard, sans-serif';
    g.fillText(r[0], 230, y);
    g.fillStyle = '#16241E'; g.font = '24px Pretendard, sans-serif';
    g.textAlign = 'right'; g.fillText(r[1], 670, y); g.textAlign = 'left';
  });
  g.strokeStyle = '#F0EBDE';
  rows.forEach((r, i) => { const y = 792 + i * 52 + 16; g.beginPath(); g.moveTo(230, y); g.lineTo(670, y); g.stroke(); });

  g.beginPath(); g.arc(450, 1062, 62, 0, Math.PI * 2);
  g.fillStyle = 'rgba(14,159,110,.08)'; g.fill();
  g.strokeStyle = '#0E9F6E'; g.lineWidth = 2; g.stroke();
  g.textAlign = 'center';
  g.fillStyle = '#0E9F6E'; g.font = '22px Jua, Pretendard, sans-serif';
  g.fillText('Ga+chi On', 450, 1058); g.font = '15px Jua, Pretendard, sans-serif'; g.fillText('가치온 · 인증', 450, 1084);

  const d = new Date();
  g.fillStyle = '#8B978F'; g.font = '17px Pretendard, sans-serif';
  g.fillText(d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일', 450, 1176);
  g.fillStyle = 'rgba(228,87,46,.7)'; g.font = '14px Pretendard, sans-serif';
  g.fillText('체험용 데모 · 실제 발급 효력 없음 · 「가치온」', 450, 1206);
  return c.toDataURL('image/png');
}

/* ============ 토스트 / 레벨업 ============ */
let toastTimer = null;
function toast(text, emoji) {
  const el = document.getElementById('toast');
  el.innerHTML = `<div class="in">${emoji ? `<span>${emoji}</span>` : ''}<span>${text}</span></div>`;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2400);
}

function levelUp(lv) {
  const el = document.getElementById('levelup');
  const conf = ['🌿', '🍃', '✨', '💚', '🌱', '⭐'];
  let c = '';
  for (let i = 0; i < 14; i++) {
    c += `<span class="confetti" style="left:${Math.random() * 100}%;animation-delay:${(Math.random() * 2).toFixed(1)}s;font-size:${14 + Math.random() * 16}px">${conf[i % conf.length]}</span>`;
  }
  el.innerHTML = c + `<div class="box">
    <div class="em">${lv.emoji}</div>
    <h2>Lv.${lv.lv} ${lv.name}</h2>
    <p>${lv.lv === 4 ? '이제 <b>곁을 지키는 모임의 인솔자</b>가 될 수 있습니다.<br>숫자가 아니라, 쌓인 시간이 연 자리입니다.' : '쌓인 시간이 등급이 되었습니다.<br>오늘의 곁이 내일의 누군가에게 이어집니다.'}</p>
    <button class="btn" data-act="closelv">좋아요</button>
  </div>`;
  el.classList.add('on');
}

/* ============================================================
   v9 — ① 기관(복지관·양로원) 전용 방 ② 개인방 표준과제 12종
        ③ 개인정보·외부 연락처 실시간 자동 가림 ④ 🤖 AI 상시 감시 모드
        ⑤ 카톡 공유(OG) · D-1 무료 앱 푸시 · 🔔 전용 알림음 5종
   ============================================================ */

/* ---------- ③ 개인정보·외부 연락처 실시간 탐지 ---------- */
const PII_RULES = [
  { id: 'phone', e: '📞', n: '전화번호', re: /0\d{1,2}[-.\s]?\d{3,4}[-.\s]?\d{4}/g, min: 9 },
  { id: 'email', e: '✉️', n: '이메일', re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, min: 0 },
  { id: 'link', e: '🔗', n: '외부 링크', re: /(https?:\/\/[^\s]+|www\.[^\s]+|open\.kakao\.com[^\s]*|band\.us[^\s]*|t\.me[^\s]*)/g, min: 0 },
  { id: 'account', e: '🏦', n: '계좌번호', re: /\d{2,6}[-\s]\d{2,6}[-\s]\d{2,7}/g, min: 10 },
  { id: 'kakao', e: '💬', n: '카톡·SNS 아이디', re: /(카카오톡|카톡|카카오|오픈채팅|텔레그램|인스타그램|인스타|kakaotalk|kakao|telegram|openchat|@[A-Za-z0-9._]{2,})/g, min: 0 },
  { id: 'money', e: '💸', n: '금전 요구·직거래', re: /(송금|입금해|입금해\s*주|계좌로\s*보내|현금으로\s*주|카톡으로\s*보내|이체해|직거래|돈\s*보내)/g, min: 0 }
];
const PII_MASK = {
  phone: '[전화번호 자동 가림]',
  email: '[이메일 자동 가림]',
  account: '[계좌번호 자동 가림]',
  kakao: '[카톡·SNS 아이디 차단]',
  link: '[외부 링크 차단]',
  money: '[금전 요구·직거래 차단]'
};
function piiName(id) { const r = PII_RULES.filter(function (x) { return x.id === id; })[0]; return r ? r.n : id; }
function piiDigits(s) { return String(s || '').replace(/\D/g, ''); }
function piiScan(text) {
  const src = String(text || '');
  let chars = src.split('');
  const hits = [];
  PII_RULES.forEach(function (rule) {
    const work = chars.join('');
    let m;
    rule.re.lastIndex = 0;
    while ((m = rule.re.exec(work)) !== null) {
      const raw = m[0];
      const okLen = rule.min ? piiDigits(raw).length >= rule.min : true;
      if (okLen && raw.length > 0) {
        hits.push({ id: rule.id, e: rule.e, n: rule.n, at: m.index, len: raw.length, raw: raw });
        for (let i = m.index; i < m.index + raw.length; i++) chars[i] = ' ';
      }
      if (m.index === rule.re.lastIndex) rule.re.lastIndex++;
    }
  });
  hits.sort(function (a, b) { return a.at - b.at; });
  return hits;
}
function piiMask(text) {
  const src = String(text || '');
  const hits = piiScan(src);
  if (!hits.length) return src;
  let out = '';
  let cur = 0;
  hits.forEach(function (h) {
    if (h.at < cur) return;
    out += src.slice(cur, h.at) + (PII_MASK[h.id] || '[차단]');
    cur = h.at + h.len;
  });
  out += src.slice(cur);
  return out;
}
function piiTypes(text) {
  const seen = {};
  piiScan(text).forEach(function (h) { seen[h.id] = 1; });
  return Object.keys(seen);
}
function piiGuard(text) {
  const types = piiTypes(text);
  return { text: piiMask(text), types: types, hit: types.length > 0 };
}
function piiLog() { return S.get('gachi.pii.log', []); }
function piiLogAdd(types, where, text) {
  if (!types || !types.length) return null;
  const list = piiLog();
  const sample = String(text || '').replace(/\s+/g, ' ').slice(0, 34);
  list.unshift({ at: Date.now(), types: types, where: where || '댓글', sample: sample });
  S.set('gachi.pii.log', list.slice(0, 30));
  return list[0];
}
function piiHintHtml(id, out) {
  return `<div class="piihint" id="${out || 'piih'}">🛡️ 전화번호·계좌번호·카톡 ID·외부 링크는 <b>자동으로 가려집니다</b> · 개인 연락은 모임 밖에서 이어가지 않습니다</div>`;
}
function piiPreview(inputId, outId) {
  const el = document.getElementById(outId);
  if (!el) return '';
  const v = val(inputId);
  const g = piiGuard(v);
  el.innerHTML = !v ? '🛡️ 전화번호·계좌번호·카톡 ID·외부 링크는 <b>자동으로 가려집니다</b> · 개인 연락은 모임 밖에서 이어가지 않습니다'
    : (g.hit ? '🛡️ <b>' + g.types.map(piiName).join(' · ') + '</b>를 찾아 자동으로 가립니다 → ' + esc(g.text) : '🛡️ 개인정보·외부 연락처가 없습니다');
  return g.hit ? 'hit' : 'clean';
}

/* ---------- ① 기관(복지관·양로원) 전용 방 ---------- */
const INST_CAP = { min: 1, max: 1000 };
const INST_ROOMS_SEED = [
  {
    id: 'namsan', name: '대구시 중구 남산복지관방', org: '대구시 중구 남산복지관',
    addr: '대구광역시 중구 명덕로 120 (남산동)',
    title: '할아버지 목욕시키기',
    task: '3층 목욕실에서 어르신 6분의 목욕을 보조합니다. 탈의·욕탕 이동 동행, 미끄럼 방지 매트 설치, 목욕 후 머리 말리기와 옷 갈아입기까지 담당자와 2인 1조로 진행합니다. 어르신의 사정과 몸 상태는 방 밖으로 가져가지 않습니다.',
    place: '남산복지관 3층 목욕실', date: '2026-12-07', time: '10:00~12:00',
    prep: '미끄럼 방지 슬리퍼 · 여벌 수건 2장 · 위생장갑 · 개인 사물함 자물쇠',
    cap: 12, capMin: 1, capMax: 1000, closeAt: '2026-12-05 18:00',
    host: '복지관 관리자(1)', hostName: '김남산', hostRole: '복지관 관리자', adminNo: 1,
    staff: '박담당', code: 'NAMSAN-7391',
    respAgoH: 6, idleD: 2, dday: 5, confirmed: true, status: 'open', top: false
  },
  {
    id: 'bom', name: '대구시 중구 봄빛요양원방', org: '대구시 중구 봄빛요양원',
    addr: '대구광역시 중구 달구벌대로 2088 (봉산동)',
    title: '겨울 이불 정리·세탁 돕기',
    task: '요양원 세탁실에서 겨울 이불 40채를 정리하고 세탁기 3대를 돌립니다. 이불 건조대 설치, 방별 라벨 부착, 어르신 방 배달 동행까지 담당자와 함께합니다.',
    place: '봄빛요양원 지하 세탁실', date: '2026-12-06', time: '13:00~16:00',
    prep: '앞치마 · 고무장갑 · 미끄럼 방지 신발',
    cap: 8, capMin: 1, capMax: 1000, closeAt: '2026-12-05 12:00',
    host: '복지관 관리자(1)', hostName: '이봄', hostRole: '시설 관리자', adminNo: 1,
    staff: '최담당', code: 'BOMBIT-2048',
    respAgoH: 20, idleD: 5, dday: 2, confirmed: false, status: 'open', top: false
  },
  {
    id: 'dongsan', name: '대구시 중구 동산양로원방', org: '대구시 중구 동산양로원',
    addr: '대구광역시 중구 국채보상로 655 (동산동)',
    title: '어르신 말벗·산책 동행',
    task: '어르신 4분과 원내 정원을 30분씩 산책하고 말벗을 해 드립니다. 휠체어 이동 보조, 낙상 방지를 위한 2인 1조 동행, 산책 뒤 손 씻기와 수분 섭취까지 담당자와 함께합니다.',
    place: '동산양로원 1층 정원', date: '2026-12-08', time: '15:00~17:00',
    prep: '편한 신발 · 얇은 겉옷 · 손소독제',
    cap: 10, capMin: 1, capMax: 1000, closeAt: '2026-12-06 18:00',
    host: '복지관 관리자(1)', hostName: '정동산', hostRole: '시설 관리자', adminNo: 1,
    staff: '한담당', code: 'DONGSAN-5512',
    respAgoH: 96, idleD: 16, dday: 4, confirmed: true, status: 'open', top: false
  },
  {
    id: 'seongno', name: '대구시 중구 성로요양원방', org: '대구시 중구 성로요양원',
    addr: '대구광역시 중구 성로 30 (성내동)',
    title: '식사 배식·설거지 도우미',
    task: '점심 배식 90인분을 담당자와 함께 나르고, 식판 회수와 설거지 3조를 돕습니다. 위생모·앞치마 착용, 화상 주의, 어르신 신원과 식사량은 방 밖으로 가져가지 않습니다.',
    place: '성로요양원 1층 식당', date: '2026-12-09', time: '11:00~14:00',
    prep: '위생모 · 앞치마 · 미끄럼 방지 신발',
    cap: 15, capMin: 1, capMax: 1000, closeAt: '2026-12-07 18:00',
    host: '복지관 관리자(1)', hostName: '오성로', hostRole: '시설 관리자', adminNo: 1,
    staff: '서담당', code: 'SEONGNO-8801',
    respAgoH: 240, idleD: 33, dday: 2, confirmed: false, status: 'open', top: false
  }
];
function instSeedRooms() { return JSON.parse(JSON.stringify(INST_ROOMS_SEED)); }
function instRooms() {
  const saved = S.get('gachi.instrooms', null);
  if (saved && saved.length) return saved;
  const seed = instSeedRooms();
  S.set('gachi.instrooms', seed);
  return seed;
}
function instRoomsSorted() {
  const list = instRooms().slice();
  return list.filter(function (r) { return r.top; }).concat(list.filter(function (r) { return !r.top; }));
}
function instRoomOf(id) {
  return instRooms().filter(function (r) { return r.id === id; })[0] || null;
}
function instCapOk(n) {
  const v = Number(n);
  return isFinite(v) && v >= INST_CAP.min && v <= INST_CAP.max && Math.floor(v) === v;
}
function fmtNum(n) { return String(Number(n) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function instCapLabel(r) {
  if (!r) return '';
  return fmtNum(r.cap) + '명 (허용 ' + fmtNum(r.capMin) + '~' + fmtNum(r.capMax) + '명)';
}
function instSaveRoom(id, patch) {
  const list = instRooms();
  const i = list.map(function (r) { return r.id; }).indexOf(id);
  if (i < 0) return null;
  const next = Object.assign({}, list[i], patch);
  list[i] = next;
  S.set('gachi.instrooms', list);
  return next;
}
function instRoomError(d) {
  const title = String((d || {}).title || '').trim();
  const place = String((d || {}).place || '').trim();
  const date = String((d || {}).date || '').trim();
  const time = String((d || {}).time || '').trim();
  const task = String((d || {}).task || '').trim();
  const close = String((d || {}).closeAt || '').trim();
  if (!title) return '방 제목을 적어 주세요';
  if (!instCapOk(d.capMin) || !instCapOk(d.capMax)) return '인원은 1~1,000명 사이여야 합니다';
  if (Number(d.capMin) > Number(d.capMax)) return '최소 인원이 최대 인원보다 클 수 없습니다';
  if (!place) return '약속장소(기관 주소)를 적어 주세요';
  if (!date || !time) return '날짜와 시간을 적어 주세요';
  if (task.length < 20) return '하는 일은 20자 이상 자세히 적어 주세요';
  if (!close) return '모집 마감을 정해 주세요';
  return '';
}
function instLog() { return S.get('gachi.instlog', []); }
function instLogAdd(roomId, kind, from, to, memo) {
  const list = instLog();
  list.unshift({ at: Date.now(), room: roomId, kind: kind, from: from, to: to, memo: memo || '' });
  S.set('gachi.instlog', list.slice(0, 40));
  return list[0];
}
function instRoomLog(roomId, limit) {
  return instLog().filter(function (x) { return x.room === roomId; }).slice(0, limit || 6);
}
function instCodeMake() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  let n = Date.now() % 100000 + hashNum('inst' + Date.now());
  for (let i = 0; i < 4; i++) { out += chars.charAt(n % chars.length); n = Math.floor(n / chars.length) + 7; }
  return 'GACHI-' + out;
}
function instHandoverOk(r, name, code) {
  if (!r) return { ok: false, why: '방을 찾을 수 없습니다' };
  const nm = String(name || '').trim();
  const cd = String(code || '').trim();
  if (nm.length < 2) return { ok: false, why: '새 담당자 이름을 2자 이상 적어 주세요' };
  if (nm === r.hostName) return { ok: false, why: '이미 방장인 담당자입니다' };
  if (!cd) return { ok: false, why: '기관 초대 코드를 입력해 주세요' };
  if (cd.toUpperCase() !== String(r.code || '').toUpperCase()) return { ok: false, why: '기관 초대 코드가 맞지 않습니다' };
  return { ok: true, why: '' };
}
function instHandoverRun(id) {
  const r = instRoomOf(id);
  if (!r) return 'noroom';
  const chk = instHandoverOk(r, val('inst-new-name'), val('inst-code'));
  if (!chk.ok) return chk.why;
  const no = (r.adminNo || 1) + 1;
  const from = (r.host || '복지관 관리자(1)') + ' ' + (r.hostName || '');
  const to = '담당자(' + no + ') ' + String(val('inst-new-name')).trim();
  instSaveRoom(id, {
    host: '담당자(' + no + ')', hostName: String(val('inst-new-name')).trim(),
    hostRole: '기관 담당자', adminNo: no, code: instCodeMake(), respAgoH: 0
  });
  instLogAdd(id, 'handover', from, to, '기관 초대 코드로 방장 위임 · 인계 로그');
  return 'ok';
}

/* 예정일 전날(D-1) 무료 앱 푸시(FCM) — 카톡 알림톡(건당 7~15원) 대신 0원 */
const PUSH = { label: 'D-1', hour: 21, channel: 'FCM 자체 앱 푸시', cost: 0 };
function dayBefore(dateStr2) {
  const m = String(dateStr2 || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return '';
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]) - 1);
  return (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
}
function instRemindOf(id) { return S.get('gachi.instremind.' + id, null); }
function instRemindPlan(r) {
  const snd = notifSoundDef(notifSound());
  const when = dayBefore(r && r.date) || '예정일 전날';
  return {
    label: PUSH.label, when: when + ' ' + PUSH.hour + ':00',
    to: '신청자 전원 · 담당자 ' + ((r && r.hostName) || ''),
    channel: PUSH.channel, cost: 0, sound: snd.n, soundId: snd.id,
    on: notifCatOn('d1'), delivery: notifDelivery()
  };
}
function instRemindSend(id) {
  const r = instRoomOf(id);
  if (!r) return 'noroom';
  if (!notifCatOn('d1')) return 'off';
  const plan = instRemindPlan(r);
  S.set('gachi.instremind.' + id, { at: Date.now(), when: plan.when, to: plan.to, channel: plan.channel, cost: 0, sound: plan.soundId });
  instLogAdd(id, 'push', '캡틴 AI', plan.to, 'D-1 무료 앱 푸시 · 알림음 ' + plan.sound);
  return 'ok';
}
function instRemindHtml(r) {
  const plan = instRemindPlan(r);
  const sent = instRemindOf(r.id);
  return `<div class="carebox pushbox">
    <div class="carenow">🔔 <b>예정일 전날(D-1) 무료 앱 푸시</b><span class="pill ok">0원</span></div>
    <div class="caredesc">${esc(plan.when)}에 <b>${esc(plan.to)}</b>에게 알림이 갑니다. 카톡 알림톡(건당 7~15원) 대신 <b>FCM 자체 앱 푸시</b>라 비용이 0원입니다.</div>
    <div class="pushrows">
      <div><span>채널</span><b>${esc(plan.channel)}</b></div>
      <div><span>알림음</span><b>${esc(plan.sound)}</b></div>
      <div><span>비용</span><b>0원 · 알림톡 7~15원/건 대체</b></div>
    </div>
    ${sent ? `<div class="carelog">발송 기록 · ${dateStr(sent.at)} · ${esc(sent.when)} · ${esc(sent.sound)}</div>` : ''}
    <button class="btn ${sent ? 'ghost' : ''} wide" style="margin-top:10px" data-act="inst-remind" data-id="${r.id}" ${plan.on ? '' : 'disabled'}>${plan.on ? (sent ? '🔔 다시 보내기 (체험)' : '🔔 D-1 푸시 예약하고 미리보기') : '🔕 D-1 알림이 꺼져 있습니다'}</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="notif">🔔 알림음 바꾸기</button>
  </div>`;
}

/* ---------- 🔔 「가치온」 전용 알림음 5종 (Web Audio 합성 · 저작권 0건) ---------- */
const NOTIF_SOUNDS = [
  { id: 'gachi', e: '🌱', n: '같이~♪', d: '밝은 시그니처 징글 — 경쾌한 3음 마림바', notes: [659.25, 783.99, 1046.5], dur: 0.46, type: 'sine' },
  { id: 'sun', e: '☀️', n: '따뜻한 햇살 차임', d: '포근하게 겹치는 3화음', notes: [523.25, 659.25, 783.99], dur: 0.8, type: 'triangle' },
  { id: 'ding', e: '🤝', n: '함께 딩동 벨', d: '부드러운 2음 벨', notes: [830.61, 1244.51], dur: 0.52, type: 'sine' },
  { id: 'drop', e: '🌿', n: '조용한 물방울 톡', d: '짧고 깔끔한 팝', notes: [1244.51, 740], dur: 0.2, type: 'sine' },
  { id: 'silent', e: '🔕', n: '무음 (진동만)', d: '소리 없이 진동만', notes: [], dur: 0, type: 'sine' }
];
function notifSoundOf(id) { return NOTIF_SOUNDS.filter(function (x) { return x.id === id; })[0] || null; }
function notifSoundDef(id) { return notifSoundOf(id) || NOTIF_SOUNDS[0]; }

/* ---- 개인 알림 설정: 방식 3단 · 전체 마스터 · 부분별 토글 · 야간 방해금지 ---- */
const NOTIF_MODES = [
  { id: 'sound', e: '🔊', n: '소리', d: '고른 알림음으로 소리 + 진동' },
  { id: 'vibe', e: '📳', n: '진동', d: '소리 없이 진동만' },
  { id: 'off', e: '🔕', n: '무음', d: '소리·진동 없이 배지만' }
];
const NOTIF_CATS = [
  { id: 'd1', e: '🗓️', n: '예정일 D-1 리마인드', d: '예정일 전날 21:00 · 참여자·담당자', on: true },
  { id: 'chat', e: '💬', n: '댓글 · 1:1 챗', d: '모임방 댓글 · 현장관계자 챗', on: true },
  { id: 'feed', e: '📢', n: '새 봉사 공고 · 긴급 곁', d: '내 동네 새 공고 · 긴급 곁', on: true },
  { id: 'money', e: '💛', n: '후원 안내', d: '공식 후원 페이지 · 외부 후원 인증', on: false },
  { id: 'ops', e: '🛡️', n: '방장 위임 · 운영 안내', d: '위임 · 인계 · 운영 공지', on: true }
];
const NOTIF_DND = { from: 22, to: 8 };
function notifState() {
  const raw = S.get('gachi.notif', null) || {};
  const snd = raw.sound || S.get('gachi.notif.sound', 'gachi');
  const cats = {};
  NOTIF_CATS.forEach(function (c) { cats[c.id] = c.on; });
  if (raw.cats) Object.keys(raw.cats).forEach(function (k) { cats[k] = !!raw.cats[k]; });
  return {
    mode: raw.mode || 'sound',
    master: raw.master === undefined ? true : !!raw.master,
    dnd: !!raw.dnd,
    sound: snd,
    cats: cats
  };
}
function notifSave(patch) {
  const st = notifState();
  const next = Object.assign({}, st, patch || {});
  if (patch && patch.cats) next.cats = Object.assign({}, st.cats, patch.cats);
  S.set('gachi.notif', next);
  return next;
}
function notifSound() { return notifState().sound; }
function notifMode() { return notifState().mode; }
function notifModeDef(id) { return NOTIF_MODES.filter(function (m) { return m.id === id; })[0] || null; }
function notifSetMode(id) {
  if (!notifModeDef(id)) return null;
  notifSave({ mode: id });
  return id;
}
function notifCatOn(id) { const st = notifState(); return !!(st.master && st.cats[id]); }
function notifToggleCat(id) {
  const st = notifState();
  const next = !st.cats[id];
  notifSave({ cats: (function () { const o = {}; o[id] = next; return o; })() });
  return next;
}
function notifToggleMaster() { const st = notifState(); return notifSave({ master: !st.master }).master; }
function notifToggleDnd() { const st = notifState(); return notifSave({ dnd: !st.dnd }).dnd; }
function notifQuietAt(hour) {
  const st = notifState();
  if (!st.dnd) return false;
  const h = Number(hour);
  return h >= NOTIF_DND.from || h < NOTIF_DND.to;
}
function notifDelivery() {
  const st = notifState();
  if (!st.master) return '전체 알람 꺼짐';
  if (st.mode === 'off') return '배지로만 표시';
  if (st.mode === 'vibe') return '진동으로 알림';
  return '소리 + 진동';
}
function notifSet(id) {
  if (!notifSoundOf(id)) return null;
  S.set('gachi.notif.sound', id);
  const st = notifState();
  notifSave({ sound: id, mode: st.mode === 'off' || st.mode === 'vibe' ? 'sound' : st.mode });
  return id;
}
function notifAudio() {
  try {
    const AC = (typeof AudioContext !== 'undefined') ? AudioContext : (typeof webkitAudioContext !== 'undefined' ? webkitAudioContext : null);
    if (!AC) return null;
    return new AC();
  } catch (e) { return null; }
}
function notifPlay(id) {
  const s = notifSoundOf(id || notifSound());
  if (!s) return 'nosound';
  if (!s.notes.length) return 'silent';
  const ac = notifAudio();
  if (!ac) return 'noaudio';
  try {
    const t0 = (ac.currentTime || 0) + 0.02;
    const gap = s.dur / Math.max(1, s.notes.length);
    s.notes.forEach(function (f, i) {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = s.type;
      o.frequency.value = f;
      const st = t0 + i * gap;
      g.gain.setValueAtTime(0.0001, st);
      g.gain.exponentialRampToValueAtTime(0.2, st + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, st + s.dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(st);
      o.stop(st + s.dur + 0.06);
    });
    if (ac.resume) ac.resume();
    return 'played';
  } catch (e) { return 'error'; }
}
function notifPlan() {
  const st = notifState();
  const s = notifSoundDef(st.sound);
  return {
    label: PUSH.label, hour: PUSH.hour, channel: PUSH.channel, cost: 0,
    sound: s.n, soundId: s.id, mode: st.mode, delivery: notifDelivery(),
    master: st.master, dnd: st.dnd, on: notifCatOn('d1'),
    to: '참여자 · 기관 담당자'
  };
}
function openNotif() {
  const st = notifState();
  const cur = st.sound;
  const modes = NOTIF_MODES.map(function (m) {
    const on = st.mode === m.id;
    return `<button class="nmode${on ? ' on' : ''}" data-act="notif-mode" data-id="${m.id}">
      <b>${m.e}</b><span>${m.n}</span>
    </button>`;
  }).join('');
  const rows = NOTIF_SOUNDS.map(function (s) {
    const on = cur === s.id;
    return `<div class="nsrow${on ? ' on' : ''}${st.mode === 'sound' ? '' : ' dim'}">
      <button class="nsplay" data-act="notif-play" data-id="${s.id}">▶</button>
      <div class="nsb"><b>${s.e} ${s.n}</b><span>${s.d}</span></div>
      <button class="nspick${on ? ' on' : ''}" data-act="notif-pick" data-id="${s.id}">${on ? '✓ 사용 중' : '선택'}</button>
    </div>`;
  }).join('');
  const cats = NOTIF_CATS.map(function (c) {
    const on = !!st.cats[c.id];
    return `<div class="togrow${st.master ? '' : ' dim'}">
      <div><b>${c.e} ${c.n}</b><span>${c.d}${on ? '' : ' · 꺼짐'}</span></div>
      <button class="sw ${on ? 'on' : ''}" data-act="notif-cat" data-id="${c.id}"><i></i></button>
    </div>`;
  }).join('');
  const plan = notifPlan();
  openSheet(`<h3>🔔 알림음 · 푸시 설정</h3>
    <div class="sub">「가치온」이 직접 만든 알림음 5종입니다. 외부 음원 없이 <b>Web Audio로 합성</b>해 <b>저작권 0건</b>입니다.<br>예정일 전날(<b>D-1</b>) <b>무료 앱 푸시(FCM)</b>에 이 설정이 그대로 쓰입니다.</div>
    <div class="togrow master">
      <div><b>🔔 전체 알람</b><span>${st.master ? '켜짐 · 아래에서 부분별로 고릅니다' : '꺼짐 · 모든 알림이 배지로만 표시됩니다'}</span></div>
      <button class="sw ${st.master ? 'on' : ''}" data-act="notif-master"><i></i></button>
    </div>
    <div class="sec2">알림 방식</div>
    <div class="nmodes">${modes}</div>
    <div class="nmnote">${st.mode === 'sound' ? '🔊 소리 모드 — 아래에서 알림음을 고르고 ▶로 미리 들어 보세요.' : (st.mode === 'vibe' ? '📳 진동 모드 — 소리는 나지 않고, 고른 알림음은 소리 모드로 바꾸면 적용됩니다.' : '🔕 무음 모드 — 소리·진동 없이 배지만 남습니다. 알림을 끄는 것이 아닙니다.')}</div>
    <div class="sec2">알림음 고르기 · ▶ 미리듣기</div>
    ${rows}
    <div class="sec2">부분별 알림</div>
    ${cats}
    <div class="togrow dnd">
      <div><b>🌙 야간 방해금지 (${NOTIF_DND.from}:00~0${NOTIF_DND.to}:00)</b><span>${st.dnd ? '켜짐 · 이 시간의 알림은 아침 8시에 묶어서 보냅니다 (D-1 21:00은 해당 없음)' : '꺼짐 · 밤에도 바로 알립니다'}</span></div>
      <button class="sw ${st.dnd ? 'on' : ''}" data-act="notif-dnd"><i></i></button>
    </div>
    ${kwSectionHtml()}
    <div class="pushbox2">
      <div><span>지금 설정</span><b>${esc(notifDelivery())} · ${esc(notifSoundDef(cur).n)} · D-1 ${plan.on ? '켜짐' : '꺼짐'}</b></div>
      <div><span>발송 시점</span><b>${PUSH.label} · ${PUSH.hour}:00 (방해금지 시간 밖)</b></div>
      <div><span>대상</span><b>${plan.to}</b></div>
      <div><span>채널</span><b>${PUSH.channel}</b></div>
      <div><span>비용</span><b>0원 — 카톡 알림톡 7~15원/건 대신</b></div>
    </div>
    <div class="vownote">🧩 알림은 두 겹으로 끕니다<br><span><b>전체 알람</b>을 끄면 모든 알림이 배지로만 남고, 켜 둔 상태에서 <b>부분별</b>로 필요한 것만 고를 수 있습니다. 소리·진동·무음은 <b>방식</b>이라 부분별 설정과 따로 동작합니다.</span></div>
    <div class="vownote">📱 기기별 차이<br><span>Android·웹은 Web Audio로 바로 재생됩니다. iPhone은 앱 화면에서 Web Audio가 막히는 경우가 있어, 정식 앱에서는 같은 합성음을 <b>m4a 파일</b>로 넣어 알림에 씁니다(음색은 동일 · 자체 제작).</span></div>
    <div class="note">체험용입니다. 여기서 고른 알림 설정은 이 폰의 체험 설정에 저장되고, 다음에 열어도 그대로입니다.</div>`);
}
function instJoinState(id) { return S.get('gachi.instjoin.' + id, null); }
function instJoin(id) {
  const r = instRoomOf(id);
  if (!r) return 'noroom';
  if (r.status !== 'open') return 'closed';
  S.set('gachi.instjoin.' + id, { at: Date.now() });
  return 'ok';
}

/* ---------- 기관 전용 방 화면 ---------- */
function instCardHtml(r) {
  const joined = !!instJoinState(r.id);
  const sent = instRemindOf(r.id);
  return `<article class="instcard ${r.status === 'reclaimed' ? 'off' : ''}" data-act="instroom" data-id="${r.id}">
    <div class="ich">
      <span class="icb">🏛️</span>
      <div class="icn"><b>${esc(r.name)}</b><span>${esc(r.org)}${r.top ? ' · 📌 상단 고정' : ''}</span></div>
      <span class="pill ok">${joined ? '신청함' : '모집 중 · 1명부터'}</span>
    </div>
    <div class="ict">${esc(r.title)}</div>
    <div class="icm">👥 ${instCapLabel(r)} · 📍 ${esc(r.place)} · 🗓️ ${esc(r.date)} ${esc(r.time)}</div>
    <div class="icf">방장 ${esc(r.host)} ${esc(r.hostName)} · 마감 ${esc(r.closeAt)} · ${sent ? '🔔 D-1 푸시 발송' : '🔔 D-1 무료 푸시 예정'}</div>
    <div class="icw">${wishBtn('inst', r.id)}</div>
  </article>`;
}
function instEntranceHtml() {
  return `<div class="instentry">
    <button class="instbig" data-act="instrooms">
      <span class="ibe">🏛️</span>
      <div><b>기관 전용 방</b><span>복지관·양로원 관리자가 방장 — 제목·인원(1~1,000명)·장소·일시·하는 일·준비물을 직접 적고, 담당자가 바뀌면 초대 코드로 방장을 넘깁니다</span></div>
      <span class="ibg">→</span>
    </button>
    <button class="instbig" data-act="proom">
      <span class="ibe">🙋</span>
      <div><b>개인방 — 표준과제 12종</b><span>자유 주제 개설은 막혀 있습니다. 공공장소·비대면 표준과제 중 하나만 골라 열고, 전화번호·계좌·카톡 ID는 자동으로 가려집니다</span></div>
      <span class="ibg">→</span>
    </button>
  </div>`;
}
function openInstRooms() {
  const list = instRoomsSorted();
  const sent = list.filter(function (r) { return !!instRemindOf(r.id); }).length;
  openSheet(`<h3>🏛️ 기관 전용 방 <span class="pill-demo">복지관·양로원</span></h3>
    <div class="sub">기관 담당자가 <b>방장</b>입니다. 방 제목·인원(<b>1~1,000명</b>)·약속장소(기관 주소)·날짜·시간·하는 일·준비물·모집 마감을 직접 적고 고칩니다.<br>담당자가 바뀌면 <b>기관 초대 코드</b>로 방장을 넘기고 인계 로그를 남깁니다.</div>
    <div class="inststat">
      <div><b>${list.length}</b><span>기관 방</span></div>
      <div><b>${sent}</b><span>D-1 푸시 발송</span></div>
      <div><b>1~1,000</b><span>인원 허용</span></div>
    </div>
    <div class="sec2">기관 방 목록 · 1명부터 진행</div>
    <div class="instlist">${list.map(instCardHtml).join('')}</div>
    <div class="vownote">🏛️ 기관만 여는 방<br><span>개인은 기관 방을 만들 수 없습니다. 기관회원 인증(기관 고유번호)과 담당자 본인인증을 마친 계정만 방장이 됩니다.</span></div>
    <div class="vownote">🙋 1명만 신청해도 진행합니다<br><span>복지관·양로원은 검증된 공공 장소라, <b>인원이 모자라 취소하지 않습니다</b>. 설정창에서 최소 인원을 <b>1명</b>으로 두면 한 사람이 와도 그대로 진행합니다.</span></div>
    <div class="vownote">🔔 예정일 전날(D-1) 무료 앱 푸시<br><span>참여자와 담당자에게 <b>FCM 자체 앱 푸시</b>로 리마인드를 보냅니다. 카톡 알림톡은 건당 7~15원이라 쓰지 않습니다 — <b>비용 0원</b>.</span></div>
    <button class="btn ghost wide" style="margin-top:10px" data-act="watch">🤖 AI 감시 모드 · 기관 방 경보 보기</button>
    <div class="note">체험용입니다. 기관·주소·담당자·일정은 모두 화면 예시이며 실제 모집이 아닙니다.</div>`);
}
function openInstRoom(id) {
  const r = instRoomOf(id);
  if (!r) return;
  const joined = !!instJoinState(id);
  const sent = instRemindOf(id);
  openSheet(`<h3>🏛️ ${esc(r.name)}</h3>
    <div class="sub">${esc(r.org)} · 방장 <b>${esc(r.host)} ${esc(r.hostName)}</b> (${esc(r.hostRole)})<br>${r.status === 'reclaimed' ? '운영진이 회수한 공간입니다 · 타 기관 방이 상단에 섰습니다' : '기관 담당자가 직접 관리하는 방입니다 · 1명만 신청해도 진행합니다'}</div>
    <div class="insthero">
      <div class="iht">${esc(r.title)}</div>
      <div class="ihm">👥 ${instCapLabel(r)} · 🗓️ 모집 마감 ${esc(r.closeAt)}</div>
    </div>
    <div class="instrows">
      <div><span>약속장소</span><b>${esc(r.place)}<br>${esc(r.addr)}</b></div>
      <div><span>날짜·시간</span><b>${esc(r.date)} ${esc(r.time)}</b></div>
      <div><span>인원</span><b>${instCapLabel(r)}</b></div>
      <div><span>모집 마감</span><b>${esc(r.closeAt)}</b></div>
      <div><span>준비물</span><b>${esc(r.prep)}</b></div>
    </div>
    <div class="insttask"><b>하는 일</b><p>${esc(r.task)}</p></div>
    <div class="sec2">📊 진행 상태</div>
    ${progHtml('inst', id)}
    <button class="btn ghost wide" style="margin-top:8px" data-act="inst-step" data-id="${r.id}">${progNow('inst', id) ? progNow('inst', id).e + ' ' + progNow('inst', id).n + ' 단계로 (체험)' : '✅ 모두 마쳤습니다'}</button>
    <div class="sec2">🔔 D-1 리마인드 · 무료 앱 푸시</div>
    ${instRemindHtml(r)}
    <div class="sec2">인계 로그</div>
    <div class="cleanrows">${instRoomLog(id, 5).map(function (x) { return `<div class="clrow"><b>${esc(x.from)} → ${esc(x.to)}</b><span>${dateStr(x.at)} · ${esc(x.memo)}</span></div>`; }).join('') || '<div class="clrow"><b>인계 없음</b><span>방장이 바뀌면 기관 초대 코드로 위임하고 여기에 남습니다.</span></div>'}</div>
    <button class="btn wide" style="margin-top:14px" data-act="inst-join" data-id="${r.id}">${joined ? '✓ 참여 신청했습니다' : '참여 신청하기 · 1명이어도 진행'}</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="inst-setup" data-id="${r.id}">🏛️ 복지관 관리자 방장 설정창</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="inst-invite" data-id="${r.id}">🤝 담당자 교체 · 방장 위임</button>
    <div class="joinrow" style="margin-top:8px">${wishBtn('inst', r.id)}<button class="btn ghost" style="flex:1" data-act="grow">🌱 함께 자람 보기</button></div>
    <div class="note">${sent ? 'D-1 푸시 발송 · ' + dateStr(sent.at) + ' · ' + esc(sent.when) + ' · 알림음 ' + esc(notifSoundDef(sent.sound).n) : '아직 D-1 푸시를 보내지 않았습니다 · 예정일 전날 21:00 자동 발송'}</div>`);
}
function openInstSetup(id) {
  const r = instRoomOf(id);
  if (!r) return;
  openSheet(`<h3>🏛️ 복지관 관리자 방장 설정창 <span class="pill-demo">관리자 전용</span></h3>
    <div class="sub">${esc(r.org)} · 방장 ${esc(r.host)} ${esc(r.hostName)}<br>방 제목·인원·장소·일시·하는 일·준비물·모집 마감을 직접 고칩니다. 인원은 <b>1~1,000명</b>이고, 최소 인원을 1명으로 두면 <b>한 사람만 와도 진행</b>합니다.</div>
    <div class="field"><label>방 제목</label><input id="inst-title" value="${esc(r.title)}" maxlength="40" placeholder="예: 할아버지 목욕시키기"></div>
    <div class="frow2">
      <div class="field"><label>최소 인원</label><input id="inst-capmin" value="${r.capMin}" inputmode="numeric"></div>
      <div class="field"><label>최대 인원</label><input id="inst-capmax" value="${Number(r.capMax).toLocaleString()}" inputmode="numeric"></div>
    </div>
    <div class="field"><label>모집 정원</label><input id="inst-cap" value="${r.cap}" inputmode="numeric"></div>
    <div class="field"><label>약속장소 (기관 주소)</label><input id="inst-place" value="${esc(r.place)}" maxlength="60"><span class="fhint">${esc(r.addr)}</span></div>
    <div class="frow2">
      <div class="field"><label>날짜</label><input id="inst-date" value="${esc(r.date)}" placeholder="2026-12-07"></div>
      <div class="field"><label>시간</label><input id="inst-time" value="${esc(r.time)}" placeholder="10:00~12:00"></div>
    </div>
    <div class="field"><label>하는 일 (업무 상세)</label><textarea id="inst-task" rows="4" maxlength="400">${esc(r.task)}</textarea><span class="fhint">현장에서 무엇을, 몇 명과, 어디까지 하는지 적습니다. 20자 이상.</span></div>
    <div class="field"><label>준비물</label><input id="inst-prep" value="${esc(r.prep)}" maxlength="80"></div>
    <div class="field"><label>모집 마감</label><input id="inst-close" value="${esc(r.closeAt)}" placeholder="2026-12-05 18:00"></div>
    <button class="btn wide" style="margin-top:14px" data-act="inst-save" data-id="${r.id}">저장하고 방에 바로 반영</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="inst-invite" data-id="${r.id}">🤝 담당자 교체 · 방장 위임</button>
    <div class="note">인원은 3명 미만·1,000명 초과로 저장되지 않습니다. 주소는 기관 주소 그대로 두고, 동·층만 덧붙입니다.</div>`);
}
function instSetupSave(id) {
  const capMaxRaw = piiDigits(val('inst-capmax')) || val('inst-capmax');
  const d = {
    title: val('inst-title'), capMin: Number(piiDigits(val('inst-capmin'))), capMax: Number(piiDigits(val('inst-capmax'))),
    cap: Number(piiDigits(val('inst-cap'))) || 3, place: val('inst-place'), date: val('inst-date'), time: val('inst-time'),
    task: val('inst-task'), prep: val('inst-prep'), closeAt: val('inst-close')
  };
  const err = instRoomError(d);
  if (err) return err;
  if (d.cap < d.capMin) return '모집 정원은 최소 인원보다 작을 수 없습니다';
  if (d.cap > d.capMax) return '모집 정원은 최대 인원보다 클 수 없습니다';
  instSaveRoom(id, {
    title: String(d.title).trim(), capMin: d.capMin, capMax: d.capMax, cap: d.cap,
    place: String(d.place).trim(), date: String(d.date).trim(), time: String(d.time).trim(),
    task: String(d.task).trim(), prep: String(d.prep).trim(), closeAt: String(d.closeAt).trim(),
    respAgoH: 0, dday: 9
  });
  instLogAdd(id, 'edit', '복지관 관리자(1)', '방 설정 수정', '제목·인원·장소·일시·하는 일·준비물·마감 갱신');
  return 'ok';
}
function openInstInvite(id) {
  const r = instRoomOf(id);
  if (!r) return;
  openSheet(`<h3>🤝 담당자 교체 · 방장 위임</h3>
    <div class="sub">${esc(r.name)}<br>관리자(${r.adminNo || 1}) <b>${esc(r.hostName)}</b>가 새 담당자(${(r.adminNo || 1) + 1})에게 <b>기관 초대 코드</b>를 건네고 방장을 넘깁니다.</div>
    <div class="codebox"><span>기관 초대 코드</span><b>${esc(r.code)}</b><em>이 코드를 새 담당자에게 직접 전달하세요 · 1회용</em></div>
    <div class="field"><label>새 담당자 이름(2)</label><input id="inst-new-name" maxlength="16" placeholder="예: 박새봄"></div>
    <div class="field"><label>기관 초대 코드</label><input id="inst-code" maxlength="20" placeholder="예: ${esc(r.code)}"></div>
    <button class="btn wide" style="margin-top:14px" data-act="inst-handover" data-id="${r.id}">방장 위임 실행 · 인계 로그 남기기</button>
    <div class="sec2">인계 로그</div>
    <div class="cleanrows">${instRoomLog(id, 6).map(function (x) { return `<div class="clrow"><b>${esc(x.from)} → ${esc(x.to)}</b><span>${dateStr(x.at)} · ${esc(x.memo)}</span></div>`; }).join('') || '<div class="clrow"><b>아직 인계 없음</b><span>방장이 바뀌면 위임 주체·전임→후임·시각이 여기에 남습니다.</span></div>'}</div>
    <div class="vownote">🔐 코드는 한 번만<br><span>위임이 끝나면 새 코드가 발급됩니다. 코드 없이 이름만으로는 넘길 수 없고, 회수·교체 기록은 운영진 콘솔에서도 보입니다.</span></div>
    <div class="note">체험용입니다. 실제 서비스에서는 기관 관리자 본인인증과 2단계 잠금을 거쳐 위임합니다.</div>`);
}

/* ---------- ② 개인방 — 표준과제 12종 선택형 ---------- */
const TASK12 = [
  { id: 't1', e: '♻️', n: '도심·하천 줍깅·플로깅', where: 'public', time: '40~90분', people: '1~10인', proof: 'GPS + 전후 사진', pts: 20 },
  { id: 't2', e: '🩸', n: '헌혈 동행·헌혈증 나눔', where: 'public', time: '40~60분', people: '1~2인', proof: '헌혈증 사진', pts: 10 },
  { id: 't3', e: '🍱', n: '푸드뱅크 소분·진열', where: 'public', time: '90~150분', people: '2~8인', proof: '센터 QR + 수량 일지', pts: 20 },
  { id: 't4', e: '📚', n: '도서관 정리·점자 라벨링', where: 'public', time: '120~180분', people: '1~6인', proof: '전후 사진 + 수량 일지', pts: 15 },
  { id: 't5', e: '🐕', n: '유기동물 보호센터 청소·사료', where: 'public', time: '120~180분', people: '2~4인', proof: '센터 QR + 활동 사진', pts: 20 },
  { id: 't6', e: '📱', n: '어르신 디지털 안내', where: 'public', time: '60~90분', people: '2~4인', proof: '복지관 QR + 설문', pts: 20 },
  { id: 't7', e: '📖', n: '지역아동센터 책 읽어주기', where: 'public', time: '90~120분', people: '2~3인', proof: '활동일지 + 센터장 확인', pts: 20 },
  { id: 't8', e: '⛰️', n: '국립공원·등산로 정화', where: 'public', time: '180~300분', people: '3~15인', proof: '예약번호 QR + 전후 사진', pts: 30 },
  { id: 't9', e: '🧦', n: '생필품·방한용품 키트 제작', where: 'public', time: '120~180분', people: '2~15인', proof: '완성 수량 사진', pts: 20 },
  { id: 't10', e: '🔤', n: '비대면 점자 입력·오디오북 검수', where: 'online', time: '60~120분', people: '1인~', proof: '산출물 링크 + 접수 회신', pts: 12 },
  { id: 't11', e: '🍚', n: '무료급식소 배식·설거지', where: 'public', time: '180~240분', people: '3~15인', proof: '급식소 QR + 확인서', pts: 25 },
  { id: 't12', e: '🎨', n: '시설 재능기부(사진·미용·벽화)', where: 'public', time: '120~240분', people: '1~5인', proof: '결과물 사진 + 기관 확인', pts: 20 }
];
const PROOM_PLACES = [
  { id: 'public', e: '🏞️', n: '공공장소', d: '공원·하천·도서관·복지관·보호센터 — 담당자가 있는 곳', ok: true },
  { id: 'online', e: '💻', n: '비대면', d: '집에서 하는 점자 입력·녹음 모니터링·안부엽서', ok: true },
  { id: 'home', e: '🏠', n: '가정집·개인 집', d: '개인 집에서 사람을 만나는 방 — 개설할 수 없습니다', ok: false }
];
const PROOM_RULES = [
  '자유 주제로 방을 만들 수 없습니다. 표준과제 12종 중 하나만 고릅니다',
  '장소는 공공장소와 비대면만. 가정집·개인 집 개설은 차단됩니다',
  '전화번호·계좌·카톡 ID·외부 링크는 댓글·공지·1:1 챗에서 자동으로 가려집니다',
  'D-1 확정 · D-3 무단 방폭 시 7일 제한, 두 번째는 30일 제한입니다',
  '3인 미만은 공공장소에서만, 이성 2인 단독은 열리지 않습니다'
];
let prTask = 't1';
let prPlace = 'public';
function proomState() { return S.get('gachi.proom', { room: null, blows: 0 }); }
function proomTask(id) { return TASK12.filter(function (x) { return x.id === id; })[0] || null; }
function proomPlace(id) { return PROOM_PLACES.filter(function (x) { return x.id === id; })[0] || null; }
function proomTaskOk(id) { return !!proomTask(id); }
function proomPlaceOk(id) { const p = proomPlace(id); return !!(p && p.ok); }
function proomCreate(taskId, placeId) {
  if (!proomTaskOk(taskId)) return 'task';
  if (!proomPlaceOk(placeId)) return 'place';
  const st = proomState();
  if (st.room) return 'exists';
  const t = proomTask(taskId);
  st.room = { id: 'pr' + Date.now().toString(36), task: taskId, place: placeId, n: t.n, e: t.e, time: t.time, people: t.people, proof: t.proof, at: Date.now(), status: 'open', confirmed: false, mask: true };
  S.set('gachi.proom', st);
  return 'ok';
}
function proomBlowLimit(n) { return Number(n) >= 2 ? '30일 제한 + 방 개설 90일 정지' : '7일 제한 + 다음 모임 후순위'; }
function proomBlow() {
  const st = proomState();
  st.blows = (st.blows || 0) + 1;
  st.lastBlow = Date.now();
  S.set('gachi.proom', st);
  return proomBlowLimit(st.blows);
}
function openProom() {
  const st = proomState();
  const room = st.room;
  const t = proomTask(prTask) || TASK12[0];
  const p = proomPlace(prPlace) || PROOM_PLACES[0];
  const taskBtns = TASK12.map(function (x) {
    return `<button class="ptask ${x.id === prTask ? 'on' : ''}" data-act="proom-task" data-id="${x.id}"><b>${x.e}</b><span>${x.n}</span><i>${x.where === 'online' ? '비대면' : '공공'}</i></button>`;
  }).join('');
  const placeBtns = PROOM_PLACES.map(function (x) {
    return `<button class="pplace${x.id === prPlace ? ' on' : ''}${x.ok ? '' : ' off'}" data-act="proom-place" data-id="${x.id}"><b>${x.e} ${x.n}</b><span>${x.d}</span></button>`;
  }).join('');
  openSheet(`<h3>🙋 개인방 — 표준과제 12종 <span class="pill-demo">선택형</span></h3>
    <div class="sub">개인은 자유 주제로 방을 만들 수 없습니다. 아래 <b>표준과제 12종</b> 중에서만 고르고, 장소는 <b>공공장소·비대면</b>만 열립니다.<br>가정집·개인 집 개설은 처음부터 차단됩니다.</div>
    ${room ? `<div class="prnow"><b>${room.e} ${esc(room.n)}</b><span>${room.place === 'online' ? '비대면' : '공공장소'} · ${esc(room.time)} · ${esc(room.people)} · 개인정보 자동 가림 켜짐</span><button class="mini" data-act="proom">방 다시 보기</button></div>` : ''}
    <div class="sec2">1. 표준과제 고르기</div>
    <div class="ptasks">${taskBtns}</div>
    <div class="sec2">2. 장소</div>
    <div class="pplaces">${placeBtns}</div>
    <div class="ptaskdetail">
      <div class="ptdh">${t.e} <b>${t.n}</b></div>
      <div class="ptdm">⏱ ${t.time} · 👥 ${t.people} · ✅ ${t.proof} · +${t.pts}점</div>
      <div class="ptdn">${p.n}${p.ok ? ' · 지금 고를 수 있습니다' : ' · 개설할 수 없습니다'}</div>
    </div>
    <button class="btn wide" style="margin-top:12px" data-act="proom-create">이 과제로 개인방 열기</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="proom-free">✍️ 자유 주제로 방 만들기 (막힘)</button>
    <div class="sec2">개인방 규칙</div>
    <div class="cleanrows">${PROOM_RULES.map(function (r, i) { return `<div class="clrow"><b>${i + 1}</b><span>${r}</span></div>`; }).join('')}</div>
    <div class="vownote">🚪 방폭 방지<br><span>D-1까지 인원을 확정하지 않으면 방이 자동으로 닫히고, D-3 뒤 무단으로 나가면 <b>7일 제한</b>, 두 번째는 <b>30일 제한</b>입니다. 남은 자리는 대기자에게 바로 넘어갑니다.</span></div>
    <div class="note">체험용입니다. 실제 개설은 본인인증과 기관 협의를 거칩니다.</div>`);
}

/* ---------- ④ 🤖 AI 상시 감시 모드 ---------- */
const AI_WATCH_RULES = [
  { id: 'contact', e: '📞', n: '연락처·외부 링크·금전 요구', d: '전화번호·계좌번호·카톡 ID·외부 링크·송금 요구를 문장에서 찾아 즉시 가리고, 운영진에 알립니다.', act: '자동 가림 · 블라인드' },
  { id: 'fake', e: '🧾', n: '허위 기록·대리 출석', d: '같은 사진 재사용·QR 10분 내 중복·GPS와 기관 주소 불일치를 대조합니다.', act: '기록 보류 · 재확인' },
  { id: 'noshow', e: '🚪', n: '반복 노쇼·D-3 무단 방폭', d: 'D-3 이후 무단 취소·확정 인원 미이행·연속 노쇼를 세어 제한합니다.', act: '7일/30일 제한' },
  { id: 'device', e: '📱', n: '동일 기기 다계정', d: '같은 기기·같은 인증수단으로 만든 계정이 한 현장에 겹치면 막습니다.', act: '중복 참여 차단' },
  { id: 'inst', e: '🏛️', n: '기관 공고 관리', d: 'D-1 리마인드 누락·마감 지난 공고·장소 미확인을 찾아 무료 앱 푸시로 알립니다.', act: 'D-1 무료 푸시 · 공고 정리' }
];
const WATCH_SEED = [
  { id: 'fake-photo', rule: 'fake', who: '○○중학교 봉사동아리 3인', what: '같은 사진 3장 재사용 — 현장 기록 대조에서 걸렸습니다', act: '기록 보류 · 재확인 요청' },
  { id: 'fake-qr', rule: 'fake', who: '비산동 도시락 배달 현장', what: 'QR 체크인 8분 안에 2회 — 대리 출석 의심', act: '출석 보류 · 기관 확인' },
  { id: 'dev-two', rule: 'device', who: '같은 기기 2계정', what: '동일 기기·동일 인증수단으로 같은 현장에 동시 신청', act: '중복 계정 참여 차단' },
  { id: 'noshow-two', rule: 'noshow', who: '이현동 줍깅 참여자', what: 'D-3 지난 뒤 무단 불참 2회 · 연락 두절', act: '30일 제한 · 인솔자 자격 정지' }
];
function watchBlind() { return S.get('gachi.watch.blind', []); }
function watchBlindAdd(id) {
  const list = watchBlind();
  if (list.indexOf(id) < 0) list.push(id);
  S.set('gachi.watch.blind', list);
  return list;
}
function watchFindings() {
  const blind = watchBlind();
  const out = [];
  piiLog().slice(0, 4).forEach(function (p) {
    out.push({
      id: 'pii-' + p.at, rule: 'contact', who: p.where || '댓글·1:1 챗',
      what: (p.types || []).map(piiName).join('·') + ' 자동 가림 — "' + p.sample + '"',
      act: '자동 마스킹 · 블라인드', at: p.at
    });
  });
  WATCH_SEED.forEach(function (x) { out.push(Object.assign({}, x, { at: 0 })); });
  hostRecords(regionId()).forEach(function (rec) {
    const f = hostFlag(rec);
    if (f.k === 'noresp' || f.k === 'idle') {
      out.push({ id: 'host-' + rec.id, rule: 'noshow', who: rec.n + ' · ' + rec.host, what: f.n + ' — 확정 인원과 공지 응답이 없습니다', act: '대기자 승계 · 제한 검토', at: 0 });
    }
  });
  instRooms().forEach(function (r) {
    if (instRemindOf(r.id)) return;
    const plan = instRemindPlan(r);
    out.push({ id: 'instrem-' + r.id, rule: 'inst', who: r.name, what: 'D-1 알림 미발송 — ' + plan.when + ' 예정', act: '무료 FCM 푸시 1건', at: 0 });
  });
  return out.map(function (x) { return Object.assign({}, x, { blind: blind.indexOf(x.id) >= 0 }); });
}
function watchActive() { return watchFindings().filter(function (f) { return !f.blind; }); }
function watchCount(rule) { return watchActive().filter(function (f) { return f.rule === rule; }).length; }
function watchScan() {
  const list = watchActive();
  let n = 0;
  list.forEach(function (f) {
    if (f.rule === 'contact' || f.rule === 'device') { watchBlindAdd(f.id); n++; }
  });
  S.set('gachi.watch.scan', { at: Date.now(), n: n, total: list.length });
  return { blind: n, total: list.length };
}
function openWatch() {
  const active = watchActive();
  const blindN = watchBlind().length;
  const rules = AI_WATCH_RULES.map(function (r) {
    const n = watchCount(r.id);
    return `<div class="wrule"><span class="wre">${r.e}</span><div><b>${r.n}</b><span>${r.d}</span><em>${r.act}</em></div><span class="wrn ${n ? 'on' : ''}">${n}건</span></div>`;
  }).join('');
  const finds = active.slice(0, 8).map(function (f) {
    return `<div class="wfind">
      <div><b>${esc(f.who)}</b><span>${esc(f.what)}</span><em>${esc(f.act)}</em></div>
      <button class="mini" data-act="watch-blind" data-id="${f.id}">지금 차단</button>
    </div>`;
  }).join('') || '<div class="wempty">지금은 새 경보가 없습니다. 캡틴 AI가 5분마다 같은 기준으로 다시 봅니다.</div>';
  const instRows = instRooms().map(function (r) {
    const plan = instRemindPlan(r);
    const sent = instRemindOf(r.id);
    return `<div class="wfind"><div><b>${esc(r.name)}</b><span>${esc(plan.when)} · ${esc(plan.to)} · 알림음 ${esc(plan.sound)}</span><em>${sent ? '발송 완료 · 0원' : 'D-1 무료 푸시 예정'}</em></div>${sent ? '' : `<button class="mini" data-act="inst-remind" data-id="${r.id}">푸시 보내기</button>`}</div>`;
  }).join('');
  openSheet(`<h3>🤖 AI 감시 모드 <span class="pill-demo">상시</span></h3>
    <div class="sub">캡틴 AI가 <b>5분마다</b> 같은 기준으로 다시 봅니다. 사람을 판정하지 않고, <b>문장과 기록만</b> 봅니다.<br>찾은 것은 바로 가리거나 블라인드하고, 운영진 콘솔에 경보로 올립니다.</div>
    <div class="wstat">
      <div><b>${active.length}</b><span>실시간 경보</span></div>
      <div><b>${blindN}</b><span>자동 블라인드</span></div>
      <div><b>${AI_WATCH_RULES.length}</b><span>감시 규칙</span></div>
    </div>
    <div class="sec2">감시 규칙 · 무엇을 자동으로 하는가</div>
    <div class="wrules">${rules}</div>
    <div class="sec2">실시간 경보 · 자동 조치</div>
    <div class="wfinds">${finds}</div>
    <div class="sec2">🏛️ 기관 공고 · D-1 무료 앱 푸시</div>
    <div class="wfinds">${instRows}</div>
    <button class="btn wide" style="margin-top:12px" data-act="watch-scan">🤖 지금 점검 · 연락처·다계정 자동 블라인드</button>
    <div class="vownote">👁 사람이 마지막에 봅니다<br><span>AI는 <b>가리기·보류·제한 검토</b>까지만 합니다. 자격 박탈·정산·계정 정지는 운영진이 확인해야 확정됩니다. 모든 조치는 사유·시각과 함께 감사 로그에 남습니다.</span></div>
    <div class="note">체험용입니다. 실제 서비스는 같은 규칙을 서버 크론과 웹훅으로 돌립니다.</div>`);
}
function watchConsoleHtml() {
  const active = watchActive();
  const n = active.length;
  const chips = AI_WATCH_RULES.map(function (r) {
    const c = watchCount(r.id);
    return `<span class="wchip ${c ? 'on' : ''}">${r.e} ${r.n.split('·')[0]} <b>${c}</b></span>`;
  }).join('');
  const live = active.slice(0, 2).map(function (f) {
    return `<div class="wcline">· ${esc(f.what)} <b>${esc(f.act)}</b></div>`;
  }).join('') || '<div class="wcline">· 지금은 새 경보가 없습니다.</div>';
  return `<div class="wconsole">
    <div class="wch"><span class="wdot"></span><b>🤖 AI 감시 모드</b><span class="pill ${n ? 'bad' : 'ok'}">실시간 경보 ${n}건</span><button class="mini" data-act="watch">패널 열기</button></div>
    <div class="wcgrid">${chips}</div>
    <div class="wclive">${live}</div>
  </div>`;
}

/* ---------- ⑤ 카톡 공유 · OG 카드 ---------- */
const OG = {
  title: '같이 — 모두가 같이 만드는 밝은 세상',
  desc: '한 줄 인사 + 10분 + 1명, 가장 작은 시작. 결제도 후원금도 앱을 거치지 않는 0원 봉사 앱 — 오늘 내 곁에서 시작됩니다.',
  image: 'https://gachi.app/og/gachi-og.png',
  url: 'https://gachi.app/',
  site: 'GACHI ON'
};
function inviteCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let n = hashNum(BASE.name + '|' + regionId() + '|gachi');
  let out = '';
  for (let i = 0; i < 4; i++) { out += chars.charAt(n % chars.length); n = Math.floor(n / chars.length) + 3; }
  return 'GACHI-' + out;
}
function inviteLink() { return 'https://gachi.app/i/' + inviteCode(); }
function shareCopy() {
  try {
    const el = document.getElementById('invitelink');
    if (el && document.createRange && (window.getSelection || document.getSelection)) {
      const rng = document.createRange();
      rng.selectNodeContents(el);
      const sel = window.getSelection ? window.getSelection() : document.getSelection();
      if (sel) { sel.removeAllRanges(); sel.addRange(rng); return 'selected'; }
    }
  } catch (e) { }
  return 'manual';
}
function shareLineHtml() {
  return `<button class="sharebar" data-act="share">💌 앱·초대 링크 공유 <span>카톡 미리보기 카드 · 원클릭 복사</span></button>`;
}
function openShare() {
  const link = inviteLink();
  openSheet(`<h3>💌 앱·초대 링크 공유 <span class="pill-demo">카톡 · 문자</span></h3>
    <div class="sub">링크를 보내면 카카오톡·SNS에 <b>미리보기 카드</b>가 뜹니다. 카드의 제목·설명·그림은 <b>og 태그</b>가 정합니다.</div>
    <div class="kktalk">
      <div class="kkbubble">
        <img class="kkthumb" src="gachi-og.svg" alt="같이 초대 카드 미리보기">
        <div class="kkbody">
          <div class="kktitle">${esc(OG.title)}</div>
          <div class="kkdesc">${esc(OG.desc)}</div>
          <div class="kkbtns"><span>같이 시작하기</span><span>자세히 보기</span></div>
          <div class="kkhost">gachi.app</div>
        </div>
      </div>
      <div class="kkmeta">카카오톡 미리보기 · 1200×630</div>
    </div>
    <div class="sec2">초대 링크</div>
    <div class="linkbox"><span id="invitelink">${esc(link)}</span><button class="mini" data-act="share-copy">복사</button></div>
    <button class="btn wide" style="margin-top:12px" data-act="share-kakao">💬 카톡으로 보내기</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="share-sms">✉️ 문자로 보내기</button>
    <button class="btn ghost wide" style="margin-top:8px" data-act="share-copy">🔗 초대 링크 원클릭 복사</button>
    <div class="sec2">공유 카드에 쓰는 og 태그</div>
    <div class="cleanrows">
      <div class="clrow"><b>og:title</b><span>${esc(OG.title)}</span></div>
      <div class="clrow"><b>og:description</b><span>${esc(OG.desc)}</span></div>
      <div class="clrow"><b>og:image</b><span>${esc(OG.image)} · 1200×630 PNG</span></div>
      <div class="clrow"><b>og:url</b><span>${esc(OG.url)}</span></div>
      <div class="clrow"><b>og:type · og:locale</b><span>website · ko_KR</span></div>
    </div>
    <div class="note">체험용입니다. 실제 카톡 발송은 일어나지 않고, 복사·미리보기만 확인합니다.</div>`);
}

/* ============================================================
   v9.2 — 🌱 함께 자람 · 원터치 고마워요 스티커 · 🔎 키워드 알림
           📊 4단계 진행 상태바 · 🤍 찜
   ============================================================ */

/* ---------- 🌱 함께 자람 (cm) ---------- */
const GROW = { base: 15, max: 999, min: 0, sticker: 1, record: 2, noShow: 3 };
const GROW_STICKERS = [
  { id: 'time', e: '⏰', n: '시간 약속 딱 지켜요', add: 1 },
  { id: 'warm', e: '🔥', n: '분위기가 따뜻해요', add: 1 },
  { id: 'team', e: '🤝', n: '손발이 척척 맞아요', add: 1 },
  { id: 'care', e: '🌿', n: '끝까지 곁을 지켜요', add: 1 }
];
function growState() {
  const st = S.get('gachi.grow', null) || {};
  return { cm: st.cm === undefined ? GROW.base : Number(st.cm), thanks: st.thanks || [], drops: st.drops || 0 };
}
function growOf() { return growState().cm; }
function growLevel(cm) {
  const n = Number(cm);
  if (n >= 60) return { e: '🌲', n: '숲' };
  if (n >= 30) return { e: '🌳', n: '나무' };
  if (n >= 10) return { e: '🌿', n: '잎새' };
  return { e: '🌱', n: '새싹' };
}
function growSticker(id) { return GROW_STICKERS.filter(function (s) { return s.id === id; })[0] || null; }
function growAdd(n, kind, who) {
  const st = growState();
  const add = Number(n) || 0;
  st.cm = Math.min(GROW.max, Math.max(GROW.min, st.cm + add));
  st.thanks.unshift({ id: kind || 'record', who: who || '함께한 사람', at: Date.now(), add: add });
  st.thanks = st.thanks.slice(0, 30);
  S.set('gachi.grow', st);
  return st.cm;
}
function growGive(id, who) {
  const s = growSticker(id);
  if (!s) return null;
  return growAdd(s.add, s.id, who || '함께한 사람');
}
function growDrop(who) {
  const st = growState();
  st.cm = Math.max(GROW.min, st.cm - GROW.noShow);
  st.drops = (st.drops || 0) + 1;
  st.thanks.unshift({ id: 'noshow', who: who || '노쇼', at: Date.now(), add: -GROW.noShow });
  st.thanks = st.thanks.slice(0, 30);
  S.set('gachi.grow', st);
  return st.cm;
}
function growPct(cm) { return Math.max(0, Math.min(100, Math.round((Number(cm) / 60) * 100))); }
function growHtml() {
  const cm = growOf();
  const lv = growLevel(cm);
  return `<button class="growbadge" data-act="grow">🌱 ${cm}cm 자람 <i>${lv.e} ${lv.n}</i> <em>?</em></button>`;
}
function growReceived() {
  const st = growState();
  const out = {};
  (st.thanks || []).forEach(function (x) {
    if (!x || x.id === 'noshow' || x.id === 'record') return;
    out[x.id] = (out[x.id] || 0) + 1;
  });
  return out;
}
function growCard() {
  const cm = growOf();
  const lv = growLevel(cm);
  const st = growState();
  return `<div class="growcard" data-act="grow">
    <div class="tc-h"><span class="tc-e">🌱</span>
      <div><b>함께 자람 ${cm}cm</b><span>${lv.e} ${lv.n} · 봉사와 고마워요 스티커로 1cm씩 자랍니다</span></div>
      <button class="mini" data-act="grow">자세히</button>
    </div>
    <div class="tcbar"><i style="width:${growPct(cm)}%"></i></div>
    <div class="tc-f">스티커 ${st.thanks.filter(function (x) { return (x.add || 0) > 0 && x.id !== 'record'; }).length}회 · 현장 기록 ${st.thanks.filter(function (x) { return x.id === 'record'; }).length}회 · 노쇼 ${st.drops}회 · <b>노쇼 −${GROW.noShow}cm</b></div>
  </div>`;
}
function openGrow() {
  const cm = growOf();
  const lv = growLevel(cm);
  const st = growState();
  const buttons = GROW_STICKERS.map(function (s) {
    return `<button class="tsticker" data-act="grow-give" data-id="${s.id}"><b>${s.e}</b><span>${s.n}</span><i>+${s.add}cm</i></button>`;
  }).join('');
  const hist = (st.thanks || []).slice(0, 8).map(function (x) {
    const s = growSticker(x.id);
    return `<div class="clrow"><b>${x.id === 'noshow' ? '🚪 노쇼' : (s ? s.e + ' ' + s.n : '📜 현장 기록')}</b><span>${esc(x.who)} · ${dateStr(x.at)} · ${(x.add || 0) > 0 ? '+' + x.add : String(x.add || 0)}cm</span></div>`;
  }).join('') || '<div class="clrow"><b>아직 자란 기록이 없습니다</b><span>현장을 마친 뒤 함께한 사람에게 한 번의 스티커를 남겨 보세요.</span></div>';
  openSheet(`<h3>🌱 함께 자람 <span class="pill ok">${cm}cm</span></h3>
    <div class="sub">${lv.e} <b>${lv.n}</b> · <b>${GROW.base}cm</b>에서 시작합니다.<br>봉사 기록 <b>+${GROW.record}cm</b>, 고마워요 스티커 <b>+${GROW.sticker}cm</b>, 노쇼 <b>−${GROW.noShow}cm</b>.<br>돈으로는 자라지 않습니다. 내가 심은 나무의 키입니다.</div>
    <div class="tcbar big"><i style="width:${growPct(cm)}%"></i></div>
    <div class="tcscale"><span>🌱 0</span><span>🌿 10</span><span>🌳 30</span><span>🌲 60</span></div>
    <div class="sec2">어떻게 자라나요</div>
    <div class="growhow">
      <div><b>📜 현장 기록</b><span>현장을 마치고 기록을 남기면 <b>+${GROW.record}cm</b></span></div>
      <div><b>⏰🔥🤝🌿 고마워요 스티커</b><span>함께한 사람이 한 번 남길 때마다 <b>+${GROW.sticker}cm</b> (한 현장 1회)</span></div>
      <div><b>🚪 노쇼</b><span>연락 없는 무단 불참 <b>−${GROW.noShow}cm</b> · 사전 취소(D-3)는 그대로</span></div>
      <div><b>💰 돈</b><span>기부·후원으로는 <b>자라지 않습니다</b></span></div>
    </div>
    <div class="sec2">🌿 성장 단계</div>
    <div class="growstages">${[['🌱', '새싹', '0~9cm', 0], ['🌿', '잎새', '10~29cm', 10], ['🌳', '나무', '30~59cm', 30], ['🌲', '숲', '60cm+', 60]].map(function (g) {
      const on = cm >= g[3] && (g[3] === 60 || cm < (g[3] + (g[3] === 0 ? 10 : (g[3] === 10 ? 20 : 30))));
      return `<div class="gs${on ? ' on' : ''}"><b>${g[0]}</b><span>${g[1]}</span><i>${g[2]}</i></div>`;
    }).join('')}</div>
    <div class="sec2">내가 받은 고마워요 스티커</div>
    <div class="growgot">${GROW_STICKERS.map(function (s) {
      const n = growReceived()[s.id] || 0;
      return `<span class="gg${n ? ' on' : ''}">${s.e} ${s.n} <b>${n}</b></span>`;
    }).join('')}</div>
    <div class="sec2">원터치 고마워요 스티커</div>
    <div class="tstickers">${buttons}</div>
    <div class="sec2">최근 자람 기록</div>
    <div class="cleanrows">${hist}</div>
    <div class="vownote">🚪 노쇼는 −${GROW.noShow}cm<br><span>사전 취소(D-3까지)는 줄지 않습니다. <b>연락 없는 무단 불참</b>만 줄고, 두 번이면 30일 제한이 함께 붙습니다.</span></div>
    <div class="vownote">🤝 서로에게만<br><span>스티커는 <b>같은 현장을 함께한 사람</b>에게만, 현장이 끝난 뒤 7일 안에 한 번 남길 수 있습니다. 서로 짜고 올리는 것을 막기 위해 한 현장당 1회입니다.</span></div>
    <div class="note">체험용입니다. 자람은 이 폰의 체험 데이터에만 쌓입니다.</div>`);
}
function growStickerRow() {
  return `<div class="sec2">🌱 함께 자람 · 고마워요 스티커</div>
    <div class="tempinline">${growHtml()}<span class="ti-note">함께한 사람에게 한 번의 칭찬을 남겨 보세요</span></div>
    <div class="tstickers">${GROW_STICKERS.map(function (s) {
      return `<button class="tsticker" data-act="grow-give" data-id="${s.id}"><b>${s.e}</b><span>${s.n}</span><i>+${s.add}cm</i></button>`;
    }).join('')}</div>`;
}

/* ---------- 🤍 찜 ---------- */
function wishKey(kind, id) { return 'gachi.wish.' + kind + ':' + id; }
function wishOf(kind, id) { return S.get(wishKey(kind, id), null); }
function wished(kind, id) { return !!wishOf(kind, id); }
function wishAll() { return S.keys('gachi.wish.').map(function (k) { return S.get(k, null); }).filter(Boolean).sort(function (a, b) { return (b.at || 0) - (a.at || 0); }); }
function wishToggle(kind, id) {
  const k = wishKey(kind, id);
  if (S.get(k, null)) { try { localStorage.removeItem(k); } catch (e) { } return false; }
  let n = '', e = '🤍', sub = '';
  if (kind === 'meet') {
    const m = (R().meets || []).filter(function (x) { return x.id === id; })[0];
    if (!m) return null;
    n = m.n; e = m.e; sub = m.sub;
  } else if (kind === 'inst') {
    const r = instRoomOf(id);
    if (!r) return null;
    n = r.title; e = '🏛️'; sub = r.name;
  } else {
    const a = findAct(id);
    if (!a) return null;
    n = a.ttl; e = a.e; sub = a.org;
  }
  S.set(k, { kind: kind, id: id, n: n, e: e, sub: sub, at: Date.now() });
  return true;
}
function wishBtn(kind, id, label) {
  const on = wished(kind, id);
  return `<button class="wishbtn${on ? ' on' : ''}" data-act="wish" data-kind="${kind}" data-id="${id}">${on ? '🤍 찜함' : (label || '🤍 찜')}</button>`;
}
function wishListHtml() {
  const list = wishAll();
  if (!list.length) return `<div class="card empty"><div style="font-size:22px">🤍</div><div class="et">찜한 모임이 없어요</div><div class="es">모임 카드의 🤍를 눌러 두면, 여기서 한 번에 다시 볼 수 있습니다.</div></div>`;
  return list.map(function (w) {
    return `<div class="wishrow">
      <span class="we">${w.e || '🤍'}</span>
      <div><b>${esc(w.n)}</b><span>${esc(w.sub)}</span></div>
      <button class="mini" data-act="wish" data-kind="${esc(w.kind)}" data-id="${esc(w.id)}">빼기</button>
    </div>`;
  }).join('');
}

/* ---------- 📊 4단계 진행 상태바 ---------- */
const PROG = [
  { id: 'apply', e: '📝', n: '신청 완료' },
  { id: 'd1', e: '🔔', n: 'D-1 알림' },
  { id: 'qr', e: '📱', n: '현장 QR' },
  { id: 'rec', e: '📜', n: '기록·실적' }
];
function progState(kind, id) {
  const applied = kind === 'inst' ? !!S.get('gachi.instjoin.' + id, null) : !!S.get(joinKey(id), null);
  const d1 = kind === 'inst' ? !!S.get('gachi.instremind.' + id, null) : !!S.get('gachi.d1.' + regionId() + ':' + id, null);
  const qr = kind === 'inst' ? !!S.get('gachi.instqr.' + id, null) : !!qrOf(id);
  const rec = kind === 'inst' ? !!S.get('gachi.instrec.' + id, null) : !!(S.get(recKey(id), null) || S.get(doneKey(id), null));
  return [applied, d1, qr, rec];
}
function progDoneCount(kind, id) { return progState(kind, id).filter(Boolean).length; }
function progNow(kind, id) {
  const st = progState(kind, id);
  const i = st.indexOf(false);
  return i < 0 ? null : PROG[i];
}
function progHtml(kind, id) {
  const st = progState(kind, id);
  const done = st.filter(Boolean).length;
  const cur = st.indexOf(false);
  return `<div class="prog">
    <div class="progbar"><i style="width:${done / PROG.length * 100}%"></i></div>
    <div class="progsteps">${PROG.map(function (p, i) {
      const ok = st[i];
      return `<div class="pstep${ok ? ' ok' : ''}${cur === i ? ' cur' : ''}"><span class="pe">${ok ? '✓' : p.e}</span><b>${p.n}</b></div>`;
    }).join('')}</div>
    <div class="prognote">${done === PROG.length ? '✅ 모든 단계를 마쳤습니다 · 기록이 실적이 됩니다' : '지금: <b>' + PROG[cur].e + ' ' + PROG[cur].n + '</b> 단계 · ' + done + '/' + PROG.length}</div>
  </div>`;
}
function instStepNext(id) {
  const st = progState('inst', id);
  if (!st[0]) { instJoin(id); return 'apply'; }
  if (!st[1]) { if (!notifCatOn('d1')) return 'off'; instRemindSend(id); return 'd1'; }
  if (!st[2]) { S.set('gachi.instqr.' + id, { at: Date.now() }); return 'qr'; }
  if (!st[3]) { S.set('gachi.instrec.' + id, { at: Date.now() }); return 'rec'; }
  return 'done';
}

/* ---------- 🔎 키워드 알림 ---------- */
const KEYWORD_POOL = ['배식', '유기견', '주말오전', '도서관', '줍깅', '푸드뱅크', '헌혈', '키트', '점자', '어르신', '아동', '공원'];
function kwState() { return S.get('gachi.kw', { on: {} }) || { on: {} }; }
function kwOn(k) { const st = kwState(); return !!(st.on || {})[k]; }
function kwToggle(k) {
  const key = String(k || '').replace(/[#\s]/g, '').slice(0, 12);
  if (!key) return null;
  const st = kwState();
  st.on = st.on || {};
  st.on[key] = !st.on[key];
  S.set('gachi.kw', st);
  return st.on[key];
}
function kwActive() {
  const st = kwState();
  return Object.keys(st.on || {}).filter(function (k) { return st.on[k]; });
}
function kwMatch() {
  const kws = kwActive();
  if (!kws.length) return 0;
  const hay = R().acts.concat(talentActs()).map(function (a) { return String(a.ttl || '') + ' ' + String(a.org || '') + ' ' + (a.tags || []).join(' '); });
  return hay.filter(function (t) {
    return kws.some(function (k) { return t.indexOf(k) >= 0; });
  }).length;
}
function kwBarHtml() {
  const kws = kwActive();
  if (!kws.length) {
    return `<button class="kwbar" data-act="notif">🔎 관심 키워드를 등록하면 <b>새 공고·긴급 곁</b>을 먼저 알려 드립니다</button>`;
  }
  const n = kwMatch();
  return `<button class="kwbar on" data-act="notif">🔎 ${kws.map(function (k) { return '#' + esc(k); }).join(' ')} <span>${n > 0 ? '오늘 ' + n + '건' : '새 공고 알림 켜짐'} · 바꾸기</span></button>`;
}
function kwSectionHtml() {
  const kws = kwActive();
  return `<div class="sec2">🔎 키워드 알림</div>
    <div class="kwchips">${KEYWORD_POOL.map(function (k) {
      const on = kwOn(k);
      return `<button class="chip${on ? ' on' : ''}" data-act="kw" data-id="${k}">#${k}</button>`;
    }).join('')}</div>
    <div class="field" style="margin-top:10px"><label>직접 추가</label><input id="kw-new" maxlength="12" placeholder="예: 산책, 저녁, 토요일"><span class="fhint"># 없이 단어만 적으면 됩니다 · 최대 12자</span></div>
    <button class="btn ghost wide" style="margin-top:8px" data-act="kw-add">＋ 키워드 알림 추가</button>
    <div class="kwnow">${kws.length ? '지금 켜진 키워드: ' + kws.map(function (k) { return '#' + esc(k); }).join(' ') + ' · ' + (kwMatch() > 0 ? '오늘 걸리는 공고 ' + kwMatch() + '건' : '내 동네에 새 공고가 올라오면 바로 알려 드립니다') : '아직 켜진 키워드가 없습니다. #배식 #유기견 처럼 관심사를 골라 두세요'}</div>`;
}

/* ============ 렌더 ============ */
function render() {
  const map = { home: viewHome, match: viewMatch, map: viewMap, meet: viewMeet, me: viewMe, ops: viewOps };
  document.querySelectorAll('.view').forEach(v => {
    const id = v.dataset.view;
    v.innerHTML = map[id]();
    v.classList.toggle('on', id === view);
  });
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab === view));
  try {
    if (I18N.lang() !== 'ko') {
      document.querySelectorAll('.view').forEach(function (v) {
        if (v.dataset.view === 'home' || !v.classList.contains('on')) return;
        const n = document.createElement('div');
        n.className = 'gtabnote';
        n.innerHTML = '🌐 ' + I18N.t('gtab.note');
        v.insertBefore(n, v.firstChild);
      });
    }
  } catch (e) {}
  try { if (window.GACHI_PAINT_CHROME) window.GACHI_PAINT_CHROME(); } catch (e) {}
}
function go(tab) { view = tab; matching = false; try { window.scrollTo(0, 0); } catch (e) {} buffer('화면을 여는 중', 260); render(); }

/* ============ 현장 사진 ============ */
function shrinkPhoto(file) {
  try {
    const fr = new FileReader();
    fr.onload = function () {
      const img = new Image();
      img.onload = function () {
        try {
          const W = 420;
          const w = Math.min(W, img.width || W);
          const h = Math.round((img.height || W) * (w / (img.width || W)));
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          const g = c.getContext('2d');
          g.drawImage(img, 0, 0, w, h);
          pendingPhoto = (function () {
            try {
              const w = c.toDataURL('image/webp', 0.62);
              if (w.indexOf('data:image/webp') === 0) return w;
            } catch (err) {}
            return c.toDataURL('image/jpeg', 0.55);
          })();
          const prev = document.getElementById('fr-prev');
          if (prev) prev.innerHTML = '<img src="' + pendingPhoto + '" alt="현장 사진 미리보기">';
          toast('사진 한 장을 담았습니다 · WebP 압축', '📷');
        } catch (err) {}
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  } catch (e) {}
}

function shrinkReviewPhoto(file) {
  try {
    const fr = new FileReader();
    fr.onload = function () {
      const img = new Image();
      img.onload = function () {
        try {
          const W = 360;
          const w = Math.min(W, img.width || W);
          const h = Math.round((img.height || W) * (w / (img.width || W)));
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          const g = c.getContext('2d');
          g.drawImage(img, 0, 0, w, h);
          pendingRv = (function () {
            try {
              const w = c.toDataURL('image/webp', 0.55);
              if (w.indexOf('data:image/webp') === 0) return w;
            } catch (err) {}
            return c.toDataURL('image/jpeg', 0.5);
          })();
          const prev = document.getElementById('rv-prev');
          if (prev) prev.innerHTML = '<img src="' + pendingRv + '" alt="후기 사진 미리보기">';
          toast('사진 한 장을 담았습니다 · WebP 100KB 이하로 압축', '📷');
        } catch (err) {}
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  } catch (e) {}
}

/* ============ 이벤트 ============ */
document.addEventListener('click', function (e) {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.dataset.act;

  switch (act) {
    case 'tab': go(t.dataset.tab); break;
    case 'lang': {
      const l = t.dataset.lang;
      if (!l || l === I18N.lang()) break;
      I18N.set(l);
      fpChecked = [false, false, false, false, false];
      fpDraft = '';
      closeSheet();
      if (view !== 'home') { go('home'); } else { render(); }
      try { window.scrollTo(0, 0); } catch (e) {}
      toast(I18N.t('toast.lang'), '🌐');
      break;
    }
    case 'fp-vow': {
      const i = parseInt(t.dataset.i, 10) || 0;
      fpChecked[i] = !fpChecked[i];
      render();
      break;
    }
    case 'fp-all': {
      const on = fpChecked.every(Boolean);
      fpChecked = fpChecked.map(function () { return !on; });
      render();
      break;
    }
    case 'fp-send': {
      const res = submitFirstPledge();
      if (res === true) {
        render();
        try { window.scrollTo(0, 0); } catch (e) {}
        toast(I18N.t('toast.fp'), '🌱');
      } else if (res === 'vows') toast(I18N.t('fp.need'), '🌱');
      else if (res === 'short') toast(I18N.t('fp.short'), '✍️');
      break;
    }
    case 'fp-reset': {
      try { localStorage.removeItem('gachi.firstPledge.v1'); } catch (e) {}
      fpChecked = [false, false, false, false, false];
      fpDraft = '';
      render();
      try { window.scrollTo(0, 0); } catch (e) {}
      toast(I18N.t('toast.fpreset'), '🌱');
      break;
    }
    case 'fp-go': {
      closeSheet();
      go('home');
      setTimeout(function () {
        try {
          const el = document.getElementById('fpcard');
          if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } catch (e) {}
      }, 140);
      break;
    }
    case 'gvow': { t.classList.toggle('on'); break; }
    case 'g-join': {
      const id = t.dataset.id;
      const a = findAct(id);
      let n = 0;
      try { n = document.querySelectorAll('#gvowlist .vowitem.on').length; } catch (e) { n = 0; }
      if (n < 5) { toast(I18N.t('fp.need'), '🕊️'); break; }
      if (!a) break;
      if (!acceptPledge(id, BASE.name)) { toast(I18N.t('g.joined'), '✓'); break; }
      closeSheet(); render();
      toast(I18N.t('g.joined'), '🕊️');
      break;
    }
    case 'sig-open': openSignature(); break;
    case 'story-open': openStoryPhoto(t.dataset.i); break;
    case 'goto': closeSheet(); go(t.dataset.tab); break;
    case 'gotoacts': {
      try {
        const el = document.getElementById('actlist');
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (err) {}
      break;
    }
    case 'region': S.set('gachi.region', t.dataset.id); S.set('gachi.dong', 'all'); S.set('gachi.townZone', false); render(); break;
    case 'dong': {
      const d = t.dataset.id || 'all';
      S.set('gachi.dong', d);
      if (d !== 'all') {
        const parts = String(R().name).split(/\s+/);
        applyMyTown({ sido: parts[0], sigungu: parts.slice(1).join(' '), dong: d });
      }
      render();
      break;
    }
    case 'town': openTownSheet(); break;
    case 'town-search': {
      const q = val('townq');
      S.set('gachi.townQ', q);
      const box = document.getElementById('townlist');
      if (box) box.innerHTML = townListHtml(q);
      break;
    }
    case 'town-set': {
      const ok = applyMyTown({ sido: t.dataset.sido, sigungu: t.dataset.sigungu, dong: t.dataset.dong, regionName: t.dataset.region, gps: t.dataset.gps === '1' });
      closeSheet();
      if (ok) { toast('내 동네를 ' + townName() + '으로 정했습니다', '📍'); go('home'); }
      break;
    }
    case 'town-free': {
      const p = parseTown(t.dataset.q || '');
      if (!p) { toast('시·군·구와 동·읍·면을 함께 적어 주세요', '📍'); break; }
      applyMyTown(p);
      closeSheet();
      toast('내 동네를 ' + townName() + '으로 정했습니다', '📍');
      go('home');
      break;
    }
    case 'town-gps': openGpsSheet(parseInt(t.dataset.i || '0', 10) || 0); break;
    case 'town-gps-set': {
      const g = gpsDemo(parseInt(t.dataset.i || '0', 10) || 0);
      applyMyTown({ sido: g.sido, sigungu: g.sigungu, dong: g.dong, gps: true });
      closeSheet();
      toast('GPS로 ' + townName() + '을 내 동네로 정했습니다', '📡');
      go('home');
      break;
    }
    case 'town-home': {
      const mt = myTown();
      if (mt) applyMyTown(mt);
      closeSheet(); render();
      break;
    }
    case 'town-near': S.set('gachi.townZone', false); closeSheet(); go('home'); break;
    case 'town-clear': clearMyTown(); closeSheet(); render(); break;
    case 'front9': openFrontReviews(t.dataset.id); break;
    case 'rvopen':
    case 'rvgo': {
      const rid = t.dataset.region;
      if (rid && REGIONS[rid] && rid !== regionId()) S.set('gachi.region', rid);
      closeSheet(); render();
      openReviews(t.dataset.id);
      break;
    }
    case 'filter': {
      const f = t.dataset.f;
      S.set('gachi.filter', filterId() === f ? 'all' : f);
      render();
      break;
    }
    case 'cat': S.set('gachi.cat', t.dataset.f); render(); break;

    case 'pledge': openPledge(t.dataset.id); break;
    case 'give': openGive(t.dataset.id); break;
    case 'givecert': { const n = giveCertToggle(); closeSheet(); render(); toast(n ? '외부 후원 인증을 남겼습니다 · ' + n : '인증을 지웠습니다', n ? '💛' : '🤍'); break; }
    case 'record': openRecord(t.dataset.id); break;
    case 'vows': openVows(); break;

    case 'vowcheck': {
      try {
        t.classList.toggle('on');
        const list = document.querySelectorAll('#vowlist .vowitem');
        let n = 0;
        for (let i = 0; i < list.length; i++) if (list[i].classList.contains('on')) n++;
        const btn = document.querySelector('[data-act="accept-pledge"]');
        if (btn) btn.classList.toggle('ready', n === list.length);
      } catch (err) {}
      break;
    }
    case 'hostvow': { try { t.classList.toggle('on'); } catch (err) {} break; }

    case 'accept-pledge': {
      const id = t.dataset.id;
      const a = findAct(id);
      if (!a) break;
      let n = 0;
      try { n = document.querySelectorAll('#vowlist .vowitem.on').length; } catch (err) { n = 0; }
      if (n < VOWS.length) { toast('다섯 약속을 하나씩 확인해 주세요', '🕊️'); break; }
      const before = levelOf(points(), fieldHours());
      if (!acceptPledge(id, val('pl-name'))) { toast('이미 약속하셨어요', '✓'); break; }
      closeSheet(); render();
      openSheet(`<h3>약속을 새겼습니다 🕊️</h3>
        <div class="sub">${a.e} <b>${a.ttl}</b><br>${a.when} · ${a.place}<br>${a.org}</div>
        <div class="tale">그 자리에 누군가 기다리고 있습니다.<br>오늘의 약속이 그분의 하루가 됩니다.</div>
        <div class="vownote">🕊️ 돌아오는 길에 <b>현장 기록</b>을 남겨 주세요.<br><span>한 줄의 일지와 곁의 변화가 다음 사람의 등불이 됩니다.</span></div>
        <button class="btn wide" style="margin-top:16px" data-act="record" data-id="${id}">현장 기록 남기러 가기</button>
        <button class="btn ghost wide" style="margin-top:8px" data-act="cls">나중에 남길게요</button>
        <div class="note">부득이하게 못 가시게 되면, 사흘 전에 알려 주세요. 그 자리는 다음 사람이 지킬 수 있습니다.</div>`);
      toast('약속을 새겼습니다 · ' + a.when, '🕊️');
      break;
    }

    case 'submit-record': {
      const id = t.dataset.id;
      const a = findAct(id);
      if (!a) break;
      const journal = val('fr-journal');
      if (journal.trim().length < 4) { toast('한 줄이면 충분해요. 오늘의 장면을 적어 주세요', '✍️'); break; }
      const before = levelOf(points(), fieldHours());
      const cmtBefore = gateComment();
      const wasFirst = firstFieldBonus(a) > 0;
      const ok = submitRecord(id, { min: pendingMin, journal: journal, change: val('fr-change'), photo: pendingPhoto });
      if (!ok) { toast('기록을 남기지 못했어요', '💧'); break; }
      const after = levelOf(points(), fieldHours());
      pendingPhoto = '';
      closeSheet(); render();
      toast('기록을 남겼습니다 · ' + ok + '점' + (wasFirst ? ' · ' + FIRST_FIELD.badge + ' 배지' : '') + (!cmtBefore && gateComment() ? ' · 댓글방이 열렸어요' : ''), '🕯️');
      if (after.lv > before.lv) setTimeout(() => levelUp(after), 560);
      break;
    }

    case 'min': {
      const m = parseInt(t.dataset.f, 10) || 60;
      pendingMin = m;
      try {
        const list = document.querySelectorAll('#mins .mchip');
        for (let i = 0; i < list.length; i++) list[i].classList.remove('on');
        t.classList.add('on');
      } catch (err) {}
      break;
    }

    case 'cancel': closeSheet(); cancelPromise(t.dataset.id); break;

    case 'story': openStory(parseInt(t.dataset.i, 10) || 0); break;

    case 'match': {
      if (!gateEntry()) { openGateLock('모임방'); break; }
      matching = true; render();
      setTimeout(function () {
        const pick = [{ n: '민지', e: '🧑‍🌾', g: 'F' }, { n: '수아', e: '👩‍🍳', g: 'F' }, { n: '영호', e: '🧑‍💻', g: 'M' }];
        S.set('gachi.group', {
          title: R().short + ' 도시락 배달 팀',
          when: '12월 5일 (토) 10:00',
          place: '서구종합사회복지관 앞',
          next: '12월 12일 (토) 10:00 · 비산동 도시락 배달',
          guide: { name: '김도현', e: '🧑‍🔧', line: '4년째 같은 수요일 · 현장 428시간 · 노쇼 0회' },
          members: pick, cap: 4, staff: '서구종합사회복지관 담당자', scheduled: false
        });
        matching = false;
        addRec('meet', 5, { src: 'match', ttl: '첫 동행', e: '🤝' });
        openRoom('group');
        render();
        toast('같이 걸어갈 사람 세 명을 만났어요', '🤝');
      }, 1900);
      break;
    }
    case 'unmatch': S.set('gachi.group', null); openRoom('group'); render(); break;
    case 'nextvol': {
      const g = group();
      if (!g) break;
      if (!gateEntry()) { openGateLock('모임방'); break; }
      g.scheduled = true; S.set('gachi.group', g);
      addRec('meet', 5, { src: 'nextvol', ttl: '다음 곁 동행', e: '📅' });
      render();
      toast('다음 곁이 확정되었습니다 · 5점', '📅');
      break;
    }

    case 'pin': openPlace(t.dataset.id); break;
    case 'place': openPlace(t.dataset.id); break;
    case 'meetjoin': {
      const mid = t.dataset.id || '';
      S.set('gachi.meet.' + regionId() + ':' + mid, { at: Date.now() });
      render(); toast('곁에 섰습니다. 첫 일정에 함께 가요 · 입장 0원', '❤️');
      break;
    }
    case 'meetpeek': openMeetPeek(t.dataset.id || ''); break;
    case 'meetopen': toast('모임 일정 등록은 정식 버전에서 열려요', '🗓️'); break;
    case 'nop': break;
    case 'host': openHostSheet(); break;

    case 'demo': {
      const gap = gateGap();
      const before = levelOf(points(), fieldHours());
      const add = t.dataset.fill === '1' ? gap.p : 100;
      if (add > 0) addRec('bonus', add, { src: 'demo' });
      if (t.dataset.fill === '1' && gap.h > 0) {
        addRec('vol', 0, { src: 'demo', min: Math.round(gap.h * 60), demo: true });
      }
      const after = levelOf(points(), fieldHours());
      closeSheet(); render();
      toast('체험용으로 ' + (add > 0 ? add + '점' : '') + (t.dataset.fill === '1' && gap.h > 0 ? ' · 현장 ' + gap.h + '시간' : '') + ' 채웠습니다', '✨');
      if (after.lv > before.lv) setTimeout(() => levelUp(after), 400);
      if (after.lv >= 4) setTimeout(() => { openHostSheet(); }, 600);
      break;
    }

    case 'create-meet': {
      const nm = val('fm-name');
      const purpose = (document.getElementById('fm-purpose') || {}).value || '어르신 돌봄';
      const cap = (document.getElementById('fm-cap') || {}).value || 30;
      if (!nm.trim()) { toast('모임 이름을 적어 주세요', '✏️'); break; }
      let n = 0;
      try { n = document.querySelectorAll('#hostvows .vowitem.on').length; } catch (err) { n = 0; }
      if (n < HOSTVOWS.length) { toast('인솔자의 네 가지 다짐을 확인해 주세요', '🕊️'); break; }
      if (points() < 300) { toast('개설권 300P가 필요해요', '🔑'); break; }
      addSpend(300, '모임 인솔자 개설권');
      S.set('gachi.mymeet.' + Date.now().toString(36), { n: nm.trim(), purpose: purpose, cap: cap, at: Date.now(), e: '🌱' });
      closeSheet(); render();
      toast('인솔자로 섰습니다. 첫 자리를 기다릴게요', '🌳');
      break;
    }

    case 'buy': {
      const s = SHOP.find(x => x.id === t.dataset.id);
      if (!s) break;
      if (s.id === 'cert') { issueCert(); break; }
      if (s.id === 'host') { openHostSheet(); break; }
      if (points() < s.c) { toast('포인트가 ' + (s.c - points()) + '점 부족해요', '💧'); break; }
      addSpend(s.c, s.n);
      S.set('gachi.shop.' + s.id, S.get('gachi.shop.' + s.id, 0) + 1);
      render();
      toast(s.n + ' 완료', s.e);
      break;
    }
    case 'cert': issueCert(); break;

    /* ---- 전국 · 마스터 콘솔 ---- */
    case 'ops': go('ops'); break;
    case 'region-go': S.set('gachi.region', t.dataset.id); closeSheet(); go('home'); break;
    case 'sys': openSys(t.dataset.id); break;

    /* ---- 방장 3트랙 ---- */
    case 'career': openCareer(); break;
    case 'career-import': {
      const before = levelOf(points(), fieldHours());
      if (!importCareer()) { toast('이미 이관했어요', '🪪'); break; }
      const after = levelOf(points(), fieldHours());
      closeSheet(); render();
      toast('1365·VMS 30시간 이관 · Lv.4 방장 자격', '🪪');
      if (after.lv > before.lv) setTimeout(function () { levelUp(after); }, 420);
      setTimeout(function () { openHostSheet(); }, 780);
      break;
    }
    case 'pioneer': openPioneer(); break;
    case 'pvow': { try { t.classList.toggle('on'); } catch (err) {} break; }
    case 'become-pioneer': {
      let n = 0;
      try { n = document.querySelectorAll('#pvows .vowitem.on').length; } catch (err) { n = 0; }
      if (n < PIONEER_VOWS.length) { toast('세 줄의 서약을 확인해 주세요', '🌱'); break; }
      if (!becomePioneer()) { toast('이미 개척 방장이에요', '🌱'); break; }
      closeSheet(); render();
      toast('1호 개척 방장으로 섰습니다 · 임시 개설', '🌱');
      break;
    }
    case 'pioneer-done': {
      const p = pioneerOf();
      if (!p) break;
      p.done = Math.min(4, p.done + 1);
      S.set('gachi.pioneer.' + regionId(), p);
      openPioneer();
      render();
      toast(p.done >= 4 ? '정식 인솔자로 전환되었습니다' : '현장 ' + p.done + '/4회를 채웠습니다', '🌱');
      break;
    }

    /* ---- 기관 관리자 · QR ---- */
    case 'agency': openAgency(); break;
    case 'agency-submit': {
      const when = val('ag-when');
      const m = /(\d+)\s*명/.exec(when);
      const id = submitAgency({ org: val('ag-org'), need: val('ag-need'), when: when, cap: m ? m[1] : 2, budget: val('ag-budget') });
      if (!id) { toast('기관명을 적어 주세요', '🏢'); break; }
      closeSheet(); render();
      toast('일손을 등록했습니다 · 오늘의 곁에 올랐어요', '🏢');
      setTimeout(function () { openQR(id); }, 520);
      break;
    }
    case 'qr': openQR(t.dataset.id); break;
    case 'qr-check': {
      const id = t.dataset.id;
      if (!checkIn(id)) { toast('이미 출석 확인됐어요', '✓'); break; }
      openQR(id);
      render();
      toast('출석 확인 · QR+GPS 12m', '📷');
      break;
    }

    /* ---- 활동 원장 ---- */
    case 'ledger': openLedger(t.dataset.id); break;
    case 'ledger-add': { ledgerAdd(t.dataset.id, 1); openLedger(t.dataset.id); render(); toast('현장 기록 한 줄을 보탰습니다', '📒'); break; }
    case 'ledger-move': {
      const amt = ledgerMove(t.dataset.id);
      if (!amt) { toast('남은 잔액이 없어요', '✓'); break; }
      openLedger(t.dataset.id);
      render();
      toast(amt.toLocaleString() + '원을 100% 기부 이관했습니다', '🎁');
      break;
    }

    /* ---- 리마인더 ---- */
    case 'remind': openReminder(t.dataset.id); break;
    case 'remind-toggle': { reminderToggle(t.dataset.id, t.dataset.f); openReminder(t.dataset.id); break; }

    /* ---- 신고 · 안전 ---- */
    case 'report': openReport(); break;
    case 'rpick': { try { t.classList.toggle('on'); } catch (err) {} break; }
    case 'report-submit': {
      let reason = '';
      try { const el = document.querySelector('#rplist .vowitem.on .vt'); reason = el ? el.textContent : ''; } catch (err) { reason = ''; }
      if (!submitReport(reason, val('rp-memo'))) { toast('신고 사유를 골라 주세요', '🛡️'); break; }
      closeSheet();
      openSheet(`<h3>신고가 접수되었습니다 🛡️</h3>
        <div class="sub">접수번호 ${'R' + Date.now().toString(36).toUpperCase()}<br>24시간 안에 확인하고 결과를 알려 드립니다.</div>
        <div class="vownote">🛡️ 신고 3회 누적 시 해당 기록·모임이 자동으로 가려집니다.<br><span>신고자의 이름은 상대에게 전달되지 않습니다.</span></div>
        <button class="btn wide" style="margin-top:14px" data-act="cls">확인</button>`);
      break;
    }
    case 'safety': openSafety(); break;
    case 'sos': openSOS(); break;
    case 'sos-share': toast('현장 위치를 인솔자와 기관에 공유했습니다(체험)', '📍'); break;
    case 'duo': openDuo(t.dataset.id); break;
    case 'cmt-send': {
      if (roomClosed('group')) { toast('종료된 모임방에는 글을 남길 수 없어요', '🔒'); break; }
      if (!gateComment()) { toast('댓글은 선행 ' + GATE.commentPts + '점부터 쓸 수 있어요 · 지금 ' + gatePts() + '점', '🔒'); break; }
      if (!addComment(val('cmt'))) { toast('500자 이내로 한 줄만 남겨 주세요', '✍️'); break; }
      render();
      toast('댓글을 남겼습니다 · 사적 연락은 제한됩니다', '💬');
      break;
    }
    case 'mcmt-send': {
      const key = t.dataset.key || '';
      if (roomClosed(key)) { toast('종료된 모임방에는 글을 남길 수 없어요', '🔒'); break; }
      if (!gateComment()) { toast('댓글은 선행 ' + GATE.commentPts + '점부터 쓸 수 있어요 · 지금 ' + gatePts() + '점', '🔒'); break; }
      if (!addComment(val('mcmt'), key)) { toast('500자 이내로 한 줄만 남겨 주세요', '✍️'); break; }
      openMeetRoom((key.split(':')[2] || ''));
      toast('댓글을 남겼습니다', '💬');
      break;
    }

    /* ---- 관계자 1:1 챗 · 퇴장 즉시 종료 ---- */
    case 'dm': openDM(t.dataset.who, t.dataset.key || 'group', t.dataset.label); break;
    case 'dm-send': {
      const key = t.dataset.key || 'group';
      if (roomClosed(key)) { toast('종료된 모임방의 1:1 챗은 닫혔습니다', '🔒'); break; }
      if (!addDM(key, 'staff', val('chtext'))) { toast('500자 이내로 한 줄만 남겨 주세요', '✍️'); break; }
      openDM('staff', key, t.dataset.label || (group() ? staffName(group()) : '현장관계자'));
      toast('관계자에게 보냈습니다', '💬');
      break;
    }
    case 'room-leave': openLeaveConfirm(t.dataset.key || 'group'); break;
    case 'room-leave-ok': {
      const key = t.dataset.key || 'group';
      if (!leaveRoom(key)) { toast('이미 종료된 방입니다', '🔒'); break; }
      closeSheet();
      render();
      if (key === 'group') {
        openSheet(`<h3>모임방을 나왔습니다 🔒</h3>
          <div class="sub">${dateStr(roomState(key).at)} · 모임방과 관계자 1:1 챗이 즉시 종료되었습니다.</div>
          <div class="vownote">🕊️ 오늘의 곁은 기록으로 남습니다.<br><span>댓글·1:1 대화는 종료 ${CLEAN.roomDays}일 뒤 자동 청소됩니다. 봉사시간·활동 원장·후기·감사 답장은 그대로 남습니다.</span></div>
          <button class="btn wide" style="margin-top:14px" data-act="rboard" data-id="${regionId()}">지역 댓글방에서 다음 곁 보기</button>
          <button class="btn ghost wide" style="margin-top:8px" data-act="unmatch">새 모임 찾기</button>`);
      } else {
        toast('모임방을 나왔습니다 · 관계자 1:1 챗도 종료', '🔒');
      }
      break;
    }

    /* ---- 전체 지역별 댓글방 ---- */
    case 'rboard': openRegionBoard(t.dataset.id || regionId()); break;
    case 'rb-region': {
      S.set('gachi.region', t.dataset.id);
      S.set('gachi.dong', 'all');
      render();
      openRegionBoard(t.dataset.id);
      break;
    }
    case 'rb-send': {
      const id = t.dataset.id || regionId();
      if (!gateComment()) { toast('댓글은 선행 ' + GATE.commentPts + '점부터 쓸 수 있어요 · 지금 ' + gatePts() + '점', '🔒'); break; }
      if (!addRegionPost(val('rbtext'), id)) { toast('500자 이내로 한 줄만 남겨 주세요', '✍️'); break; }
      render();
      openRegionBoard(id);
      toast('지역 댓글방에 남겼습니다 · ' + CLEAN.boardDays + '일 뒤 자동 정리', '🗣️');
      break;
    }

    /* ---- 참여 게이트 ---- */
    case 'gate-first': {
      closeSheet();
      if (!verified()) { openSignup(); break; }
      openWelcome();
      break;
    }
    case 'gate-preview': {
      const on = !gatePreview();
      S.set('gachi.gate.preview', on);
      render();
      toast(on ? '신규 회원 체험 — 기본 점수를 빼고 봅니다' : '체험을 끄고 내 계정으로 돌아왔습니다', '👤');
      break;
    }
    case 'gate-info': openGateInfo(); break;

    /* ---- 자동 청소 · 우수봉사 · 후기 ---- */
    case 'clean': openCleanup(); break;
    case 'clean-run': {
      const r = purgeOld(Date.now() + CLEAN.boardDays * 86400000);
      render();
      openCleanup();
      toast('자동 정리 체험 · 지역 댓글 ' + r.board + '건 · 모임 대화 ' + r.room + '건 삭제', '🧹');
      break;
    }
    case 'honor': openHonor(); break;
    case 'honor-claim': {
      if (honorClaimed()) { toast('이미 이달의 우수봉사로 선정되었습니다', '🏅'); break; }
      if (!claimHonor()) { toast('아직 선정 기준에 닿지 않았습니다', '🌱'); break; }
      render();
      openHonor();
      toast('이달의 우수봉사 선정 · 특별가산점 +' + HONOR_BONUS + '점', '🏅');
      break;
    }
    case 'reviews': openReviews(t.dataset.id); break;
    case 'signup': openSignup(); break;
    case 'msign-type': openSignupForm(t.dataset.id); break;
    case 'member-switch': openMemberSwitch(); break;
    case 'member-set': {
      const id = t.dataset.id;
      if (id === memberType()) { toast('이미 ' + (MT(id) || { n: '이 유형' }).n + '입니다', '✅'); break; }
      if (id === 'corp' || id === 'org') {
        saveMember(id);
        render();
        openBizSetup(id);
        toast((MT(id) || {}).n + '으로 전환 · 정보를 마저 적어 주세요', id === 'corp' ? '🏢' : '🏥');
        break;
      }
      saveMember('personal');
      render();
      openSignup();
      toast('일반회원으로 전환했습니다 · 봉사 기록으로 이어집니다', '🌿');
      break;
    }
    case 'biz-setup': openBizSetup(t.dataset.id || 'corp'); break;
    case 'biz-save': {
      const id = t.dataset.id || 'corp';
      const info = collectMemberInfo(id);
      const err = memberInfoError(id, info);
      if (err) { toast(err, '⚠️'); break; }
      saveMember(id, info);
      render();
      openSignup();
      toast((MT(id) || {}).n + ' 정보를 저장했습니다', id === 'corp' ? '🧾' : '🏥');
      break;
    }
    case 'settle': openSettle(); break;
    case 'revmix': openRevMix(); break;
    case 'verify': {
      const tp = t.dataset.type || '';
      const info = tp ? collectMemberInfo(tp) : {};
      const err = tp ? memberInfoError(tp, info) : '';
      if (err) { toast(err, '⚠️'); break; }
      if (!verifyAccount(t.dataset.id, val('vf-nick'), tp || undefined, info)) { toast('이미 로그인된 계정입니다', '✅'); break; }
      render();
      openSignup();
      const tt = mtNow();
      toast('소셜 로그인 완료 · ' + tt.n + ' · 보상 슬롯 연결', '🪪');
      break;
    }
    case 'reward': openReward(); break;
    case 'reward-claim': {
      const st = rewardState();
      st.open = true; st.at = Date.now(); st.coupon = '따뜻한 커피 1잔 (체험)';
      S.set('gachi.reward', st);
      render();
      openReward();
      toast('보상 수령 슬롯을 열었습니다 · 인증된 번호로 수령', '🎁');
      break;
    }
    case 'terms': openTerms(); break;
    case 'reviews-all': openAllReviews(); break;
    case 'rv-send': {
      const id = t.dataset.id;
      if (!addReview(id, val('rvtext'), pendingRv)) { toast(S.get(doneKey(id), null) ? '통합 본인인증 후 후기를 쓸 수 있어요' : '현장 기록을 남긴 사람만 후기를 쓸 수 있어요', '🔒'); break; }
      pendingRv = '';
      render();
      openReviews(id);
      toast('후기를 남겼습니다 · 현장 기록 확인', '📸');
      break;
    }
    case 'meetroom': openMeetRoom(t.dataset.id); break;

    /* ---- 계절 캠페인 ---- */
    case 'season': openSeason(t.dataset.id); break;
    case 'season-set': S.set('gachi.season', t.dataset.id); render(); toast('캠페인 테마를 바꿨습니다', '🍂'); break;
    case 'season-join': {
      const s = SEASONS.find(x => x.id === t.dataset.id) || seasonNow();
      S.set('gachi.season.join.' + s.id, { at: Date.now() });
      addRec('meet', 0, { src: 'season-' + s.id, ttl: s.title, org: '계절 캠페인 · ' + s.n, e: s.e, thanks: s.n + ' 캠페인에 함께해 주셔서 고맙습니다.', thanksFrom: '캠페인 담당자' });
      closeSheet();
      render();
      toast(s.n + ' 캠페인에 함께했습니다 · 0원', s.e);
      break;
    }

    /* ---- ESG ---- */
    case 'esg': openESG(); break;
    case 'esg-join': { esgJoin(t.dataset.id); render(); openESG(); break; }
    case 'esg-add': { esgAdd(t.dataset.f); render(); openESG(); toast('우리 팀 목표에 보탰습니다', '🏢'); break; }

    /* ---- 공익법인 · 공식 후원 페이지 ---- */
    case 'mou': openMOU(); break;

    /* ---- AI · 확장 방어 · 감사 답장 ---- */
    case 'ai': openAI(); break;
    case 'ai-run': { const st = aiState(); st.fixed += 1; S.set('gachi.ai', st); render(); openAI(); toast('점검 실행 · 이상 1건 자동 처리', '🤖'); break; }

    /* ---- v9 · 기관 전용 방 · 개인방 · AI 감시 · 공유 ---- */
    case 'instrooms': openInstRooms(); break;
    case 'instroom': openInstRoom(t.dataset.id); break;
    case 'inst-setup': openInstSetup(t.dataset.id); break;
    case 'inst-save': {
      const err = instSetupSave(t.dataset.id);
      if (err === 'ok') { render(); openInstRoom(t.dataset.id); toast('방 설정을 저장했습니다 · 방에 바로 반영', '🏛️'); }
      else toast(err, '⚠️');
      break;
    }
    case 'inst-invite': openInstInvite(t.dataset.id); break;
    case 'inst-handover': {
      const r = instHandoverRun(t.dataset.id);
      if (r === 'ok') { render(); openInstInvite(t.dataset.id); toast('방장을 넘겼습니다 · 인계 로그에 남았습니다', '🤝'); }
      else toast(r, '⚠️');
      break;
    }
    case 'inst-remind': {
      const r = instRemindSend(t.dataset.id);
      render();
      if (r === 'ok') { openInstRoom(t.dataset.id); toast('D-1 예정 · 무료 앱 푸시를 예약했습니다 (알림톡 0원 대체)', '🔔'); }
      else if (r === 'off') { openNotif(); toast('D-1 알림이 꺼져 있습니다 · 부분별 알림에서 켜 주세요', '🔕'); }
      else toast('방을 찾을 수 없습니다', '⚠️');
      break;
    }
    case 'notif': openNotif(); break;
    case 'grow': openGrow(); break;
    case 'grow-give': {
      const v = growGive(t.dataset.id, BASE.name);
      render();
      if (v === null) toast('스티커를 찾을 수 없습니다', '⚠️');
      else toast('고마워요 스티커를 남겼습니다 · 함께 자람 ' + v + 'cm', '🌱');
      break;
    }
    case 'wish': {
      const r = wishToggle(t.dataset.kind, t.dataset.id);
      render();
      if (r === null) toast('찜할 대상을 찾을 수 없습니다', '⚠️');
      else toast(r ? '찜했습니다 · 내 선행에서 모아 볼 수 있어요' : '찜을 뺐습니다', '🤍');
      break;
    }
    case 'kw': { const on = kwToggle(t.dataset.id); openNotif(); toast(on ? '#' + t.dataset.id + ' 알림을 켰습니다' : '#' + t.dataset.id + ' 알림을 껐습니다', on ? '🔎' : '🔕'); break; }
    case 'kw-add': {
      const k = val('kw-new');
      const key = String(k || '').replace(/[#\s]/g, '').slice(0, 12);
      if (!key) { toast('키워드를 2자 이상 적어 주세요', '⚠️'); break; }
      if (!kwOn(key)) kwToggle(key);
      openNotif();
      toast('#' + key + ' 알림을 추가했습니다', '🔎');
      break;
    }
    case 'inst-step': {
      const r = instStepNext(t.dataset.id);
      render();
      openInstRoom(t.dataset.id);
      toast(r === 'off' ? 'D-1 알림이 꺼져 있습니다 · 설정에서 켜 주세요' : (r === 'done' ? '모든 단계를 마쳤습니다' : '다음 단계로 넘어갔습니다'), r === 'off' ? '🔕' : '📊');
      break;
    }
    case 'notif-master': { const on = notifToggleMaster(); openNotif(); toast(on ? '전체 알람을 켰습니다' : '전체 알람을 껐습니다 · 배지로만 표시', '🔔'); break; }
    case 'notif-mode': { const id = notifSetMode(t.dataset.id); openNotif(); toast(id ? notifModeDef(id).n + ' 모드로 바꿨습니다' : '알림 방식을 찾을 수 없습니다', notifModeDef(id) ? notifModeDef(id).e : '🔔'); break; }
    case 'notif-cat': { const on = notifToggleCat(t.dataset.id); openNotif(); toast(on ? '알림을 켰습니다' : '알림을 껐습니다', on ? '🔔' : '🔕'); break; }
    case 'notif-dnd': { const on = notifToggleDnd(); openNotif(); toast(on ? '야간 방해금지 22:00~08:00을 켰습니다' : '야간 방해금지를 껐습니다', '🌙'); break; }
    case 'notif-pick': {
      const id = notifSet(t.dataset.id);
      openNotif();
      toast(id ? '알림음을 ' + notifSoundDef(id).n + '(으)로 바꿨습니다' : '알림음을 찾을 수 없습니다', '🔔');
      break;
    }
    case 'notif-play': {
      const r = notifPlay(t.dataset.id);
      toast(r === 'played' ? '미리듣기 재생' : (r === 'silent' ? '무음 · 진동만 울립니다' : (r === 'noaudio' ? '이 화면은 소리를 낼 수 없어요 · Android 앱에서 들려 드립니다' : '재생하지 못했습니다')), '🔔');
      break;
    }
    case 'inst-join': {
      const r = instJoin(t.dataset.id);
      if (r === 'ok') { render(); openInstRoom(t.dataset.id); toast('참여 신청을 남겼습니다 · 1명이어도 그대로 진행합니다', '🙋'); }
      else toast('지금은 신청할 수 없는 방입니다', '🔒');
      break;
    }
    case 'proom': openProom(); break;
    case 'proom-task': prTask = t.dataset.id; openProom(); break;
    case 'proom-place': {
      const p = proomPlace(t.dataset.id);
      if (p && !p.ok) { toast(p.n + '은(는) 개설할 수 없습니다 · 공공장소나 비대면만 됩니다', '🏠'); break; }
      prPlace = t.dataset.id;
      openProom();
      break;
    }
    case 'proom-create': {
      const r = proomCreate(prTask, prPlace);
      if (r === 'ok') { render(); openProom(); toast('개인방을 열었습니다 · 개인정보 자동 가림이 켜졌습니다', '🙋'); }
      else if (r === 'task') toast('표준과제 12종 중에서만 고를 수 있습니다', '⚠️');
      else if (r === 'place') toast('가정집·개인 집은 개설할 수 없습니다', '🏠');
      else toast('이미 개인방이 있습니다', '🙋');
      break;
    }
    case 'proom-free': toast('자유 주제 개설은 막혀 있습니다 · 표준과제 12종만 열립니다', '🔒'); break;
    case 'watch': openWatch(); break;
    case 'watch-scan': {
      const r = watchScan();
      render();
      openWatch();
      toast('AI 점검 · 경보 ' + r.total + '건 중 ' + r.blind + '건 자동 블라인드', '🤖');
      break;
    }
    case 'watch-blind': { watchBlindAdd(t.dataset.id); render(); openWatch(); toast('블라인드 처리했습니다 · 감사 로그에 남았습니다', '🤖'); break; }
    case 'share': openShare(); break;
    case 'share-copy': {
      const how = shareCopy();
      toast(how === 'selected' ? '링크를 골랐습니다 · 길게 눌러 복사하세요' : '링크를 길게 눌러 복사해 주세요 · ' + inviteLink(), '🔗');
      break;
    }
    case 'share-kakao': toast('카톡 공유 창을 여는 중(체험) · 미리보기 카드는 og 태그로 만들어집니다', '💬'); break;
    case 'share-sms': toast('문자 공유 창을 여는 중(체험) · ' + inviteLink(), '✉️'); break;
    case 'scale': openScale(); break;
    case 'thanks': openThanks(parseInt(t.dataset.i, 10) || 0); break;

    /* ---- 4대 확장 모듈 · Step 로드맵 ---- */
    case 'subs': openSubs(); break;
    case 'solo': openSolo(); break;
    case 'solo-proof': {
      const left = soloMark(t.dataset.id, t.dataset.f);
      if (left === null) { toast('확인할 수 없는 활동이에요', '🙋'); break; }
      openSolo(); render();
      toast(left.length ? '기록 확인 · 남은 확인 ' + left.length + '개' : '기록이 모두 갖춰졌습니다', '📷');
      break;
    }
    case 'solo-do': {
      const r = soloDo(t.dataset.id);
      const msg = { noact: '없는 활동이에요', blocked: '가정방문은 2인 이상만 가능해요', done: '이미 기록한 활동이에요', proof: 'GPS·사진 등 기록을 먼저 확인해 주세요' }[r];
      if (r !== 'ok') { toast(msg || '기록하지 못했어요', '🔒'); break; }
      render(); openSolo();
      toast('1인 봉사 기록 완료 · ' + ((soloAct(t.dataset.id) || {}).pts || 0) + '점', '🕯️');
      break;
    }
    case 'school': openSchool(); break;
    case 'school-consent': {
      const s = schoolState();
      schoolSet({ guardian: !s.guardian });
      render(); openSchool();
      toast(!s.guardian ? '보호자 동의 완료 · 주간·공공기관 공고만 열립니다' : '동의를 끄면 신청할 수 없습니다', '🎒');
      break;
    }
    case 'school-join': {
      const r = schoolJoin(t.dataset.id);
      const msg = { noact: '없는 공고예요', filter: '안전 필터에서 제외된 공고입니다', guardian: '보호자 동의가 먼저 필요합니다', done: '이미 신청했어요' }[r];
      if (r !== 'ok') { toast(msg || '신청하지 못했어요', '🔒'); break; }
      render(); openSchool();
      toast('신청 완료 · 단체 출석과 확인서에 쌓입니다', '🎒');
      break;
    }
    case 'school-cert': openSchoolCert(); break;
    case 'special': openSpecial(); break;
    case 'special-on': {
      const r = specialOn(val('sp-code'), t.dataset.id);
      const msg = { format: '6자리 코드를 입력해 주세요', code: '기관 발급 코드가 맞지 않습니다' }[r];
      if (r !== 'ok') { toast(msg || '열 수 없습니다', '🔒'); break; }
      render(); openSpecial();
      toast('특수 트랙이 열렸습니다 · 일반 화면과 100% 분리', '⚖️');
      break;
    }
    case 'special-off': {
      if (!specialOff()) { toast('이미 닫혀 있습니다', '🔒'); break; }
      render(); openSpecial();
      toast('특수 트랙을 닫았습니다 · 기록은 전용 공간에만', '🔒');
      break;
    }
    case 'special-done': {
      const r = specialConfirm(t.dataset.id);
      if (r !== 'ok') { toast(r === 'locked' ? '기관 코드로 먼저 열어 주세요' : '이미 확인된 기록이에요', '⚖️'); break; }
      render(); openSpecial();
      toast('기관 확인 완료 · 전용 장부에만 기록됩니다', '⚖️');
      break;
    }
    case 'step': openStep(parseInt(t.dataset.id, 10) || 1); break;
    case 'step-done': {
      const n = parseInt(t.dataset.id, 10) || 1;
      stepFinish(n); render(); openStep(n);
      toast('Step ' + n + ' 완료 · 다음 단계가 열렸습니다', '✅');
      break;
    }
    case 'host-delegate': openHostDelegate(t.dataset.id || 'group', t.dataset.reg); break;
    case 'dl-reason': dlState.reason = t.dataset.id; renderDelegateSheet(); break;
    case 'dl-pick': dlState.pick = t.dataset.id; renderDelegateSheet(); break;
    case 'dl-ack': dlState.ack = !dlState.ack; renderDelegateSheet(); break;
    case 'dl-propose': {
      if (!dlState.pick) { toast('먼저 후임을 골라 주세요', '👑'); break; }
      if (!dlState.ack) { toast('인계 확인에 먼저 체크해 주세요', '🕊️'); break; }
      const pOk = delegatePropose(dlState.region, dlState.id, dlState.pick, dlState.reason, val('dl-memo'), 'host');
      render(); renderDelegateSheet();
      toast(pOk ? dlState.pick + '님에게 위임을 요청했습니다' : '지금은 위임을 요청할 수 없습니다', pOk ? '👑' : '⚠️');
      break;
    }
    case 'dl-accept': {
      const aOk = delegateAccept(dlState.region, dlState.id);
      render(); renderDelegateSheet();
      if (aOk) toast('방장 권한이 인계되었습니다', '👑');
      break;
    }
    case 'dl-reject': {
      delegateReject(dlState.region, dlState.id); render(); renderDelegateSheet();
      toast('후임이 거절했습니다 · 권한은 그대로입니다', '↩️'); break;
    }
    case 'dl-cancel': {
      delegateCancel(dlState.region, dlState.id); render(); renderDelegateSheet();
      toast('위임을 철회했습니다', '↩️'); break;
    }
    case 'hostconsole': openHostConsole(t.dataset.id || hcRegion || regionId()); break;
    case 'hc-region': hcRegion = t.dataset.id; renderHostConsole(); break;
    case 'hc-assign': openHostAssign(t.dataset.reg || hcRegion, t.dataset.id); break;
    case 'hc-revoke': openHostRevoke(t.dataset.reg || hcRegion, t.dataset.id); break;
    case 'hc-captain': openCaptainSheet(t.dataset.reg || hcRegion, t.dataset.id); break;
    case 'as-pick': asState.pick = t.dataset.id; renderHostAssign(); break;
    case 'as-reason': asState.reason = t.dataset.id; renderHostAssign(); break;
    case 'as-run': {
      if (!asState.pick) { toast('먼저 후임을 골라 주세요', '🏛️'); break; }
      const mOk = adminAssign(asState.region, asState.id, asState.pick, asState.reason, val('as-memo'));
      hcRegion = asState.region; render(); renderHostConsole();
      toast(mOk ? '대표 직권으로 방장을 세웠습니다' : '지정할 수 없습니다', mOk ? '🏛️' : '⚠️');
      break;
    }
    case 'rv-reason': rvState.reason = t.dataset.id; renderHostRevoke(); break;
    case 'rv-run': {
      const rOk = adminRevoke(rvState.region, rvState.id, rvState.reason, val('rv-memo'));
      hcRegion = rvState.region; render(); renderHostConsole();
      toast(rOk ? '방장 권한을 회수했습니다 · 캡틴 AI가 승계를 제안합니다' : '회수할 수 없습니다', rOk ? '🛡️' : '⚠️');
      break;
    }
    case 'captain-propose': {
      const who = captainPropose(t.dataset.reg || hcRegion, t.dataset.id);
      hcRegion = t.dataset.reg || hcRegion; render(); renderHostConsole();
      toast(who ? '캡틴 AI 제안을 기록했습니다 · ' + who : '지금은 제안할 사유가 없습니다', '🤖');
      break;
    }
    case 'captain-run': {
      const to = captainDelegate(t.dataset.reg || hcRegion, t.dataset.id);
      hcRegion = t.dataset.reg || hcRegion; render(); renderHostConsole();
      toast(to ? '캡틴 AI 자동 승계 · ' + to : '지금은 승계할 사유가 없습니다', '🤖');
      break;
    }
    case 'captain-scan': { const n = captainScan().length; hcRegion = hcRegion || regionId(); renderHostConsole(); toast('캡틴 AI 전국 스캔 · 감지 ' + n + '건', '🤖'); break; }
    case 'cls': closeSheet(); break;
    case 'welcome': openWelcome(); break;
    case 'welcome-preview': S.set('gachi.gate.preview', true); closeSheet(); render(); openWelcome(); break;
    case 'wvow': {
      const on = !t.classList.contains('on');
      try {
        const all = document.querySelectorAll('.wvow');
        for (let i = 0; i < all.length; i++) all[i].classList.remove('on');
      } catch (err) {}
      if (on) t.classList.add('on');
      wvPick = on ? (t.dataset.id || '') : '';
      break;
    }
    case 'welcome-send': {
      const r = submitWelcome(val('weltext'), wvPick);
      if (r === true) {
        wvPick = '';
        render();
        openWelcomeDone();
        toast('가입인사 완료 · 선행 ' + WELCOME.pts + '점 · 댓글방이 열렸어요', '🌱');
      } else if (String(r).indexOf('err:') === 0) {
        toast(String(r).slice(4), '✍️');
      } else if (r === 'done') {
        toast('이미 남긴 인사입니다 · 1인 1계정 1회', '🌱');
      } else if (r === 'over') {
        toast('가입인사 보너스는 신규 회원(10점 미만) 1회입니다', '🌱');
      } else {
        toast('본인인증 후에 열립니다', '🪪');
      }
      break;
    }
    case 'security': closeSheet(); render(); openSecurity(); break;
    case 'sec-toggle': {
      const k = t.dataset.key;
      if (k === 'pin' && !securityOf().pin) { openSecPin(); break; }
      const r = secToggle(k);
      if (r === 'pin') { toast('PIN을 먼저 켜 주세요', '🔐'); break; }
      openSecurity();
      render();
      toast('보안 설정을 바꿈습니다', '🛡️');
      break;
    }
    case 'sec-pin-save': {
      const r = secPinSave(val('secpin'));
      if (r === true) { openSecurity(); render(); toast('앱 잠금 PIN을 켰습니다', '🔐'); }
      else toast(String(r), '🔐');
      break;
    }
    case 'sec-fail': {
      let n = 0;
      while (n < SEC.failMax && !secLocked()) { secTry(false); n++; }
      openSecurity();
      render();
      toast(SEC.failMax + '회 실패 · ' + SEC.lockMin + '분 잠금', '🔒');
      break;
    }
    case 'brand': openBrand(); break;
    case 'splash': closeSheet(); showSplash(); break;
    case 'bn-go': bnGo(parseInt(t.dataset.i, 10) || 0); break;
    case 'banner-inst': {
      S.set('gachi.filter', 'inst');
      S.set('gachi.townZone', false);
      closeSheet();
      go('home');
      toast('기관 담당자 동반 · 검증 공고만 모았습니다', '🏛️');
      break;
    }
    case 'closelv': document.getElementById('levelup').classList.remove('on'); render(); break;
  }
});

document.addEventListener('change', function (e) {
  if (e.target && e.target.id === 'fr-photo' && e.target.files && e.target.files[0]) {
    shrinkPhoto(e.target.files[0]);
  }
  if (e.target && e.target.id === 'rv-photo' && e.target.files && e.target.files[0]) {
    shrinkReviewPhoto(e.target.files[0]);
  }
});

document.addEventListener('input', function (e) {
  if (e.target.id === 'townq') {
    const q = e.target.value || '';
    S.set('gachi.townQ', q);
    const box = document.getElementById('townlist');
    if (box) box.innerHTML = townListHtml(q);
  }
  if (e.target.id === 'cmt') {
    const n = (e.target.value || '').length;
    const c = document.getElementById('cmtcount');
    if (c) c.textContent = n + '/500자';
  }
  if (e.target.id === 'mcmt') {
    const n = (e.target.value || '').length;
    const c = document.getElementById('mcmtcount');
    if (c) c.textContent = n + '/500자';
  }
  if (e.target.id === 'rbtext') {
    const n = (e.target.value || '').length;
    const c = document.getElementById('rbcount');
    if (c) c.textContent = n + '/500자';
  }
  if (e.target.id === 'chtext') {
    const n = (e.target.value || '').length;
    const c = document.getElementById('chcount');
    if (c) c.textContent = n + '/500자';
  }
  if (e.target.id === 'rvtext') {
    const n = (e.target.value || '').length;
    const c = document.getElementById('rvcount');
    if (c) c.textContent = n + '/500자';
  }
  if (e.target.id === 'fptext') {
    fpDraft = e.target.value || '';
    const btn = document.querySelector('.fpcard .fpgo');
    if (btn) btn.disabled = !fpCanSend();
    const cnt = document.querySelector('.fpcard .fpmeta span:last-child');
    if (cnt) { cnt.textContent = fpDraft.length + '/140'; cnt.className = fpCanSend() ? 'ok' : ''; }
  }
  if (e.target.id === 'weltext') {
    const n = (e.target.value || '').length;
    const c = document.getElementById('welcount');
    if (c) c.textContent = n + '/' + WELCOME.maxLen + '자';
  }
});

/* 초기 렌더 */
(function boot() {
  purgeOld();
  const mt = myTown();
  if (mt) applyMyTown(mt);   // 앱을 다시 열면 1면은 언제나 내 동네부터
  try {
    if (document.body && document.body.appendChild && !document.getElementById('splash')) {
      const sp = document.createElement('div');
      sp.id = 'splash';
      sp.className = 'splash go';
      sp.innerHTML = splashHtml();
      document.body.appendChild(sp);
      const bf = document.createElement('div');
      bf.id = 'buffer';
      bf.className = 'buffer';
      bf.innerHTML = '<div class="bin">' + gachiSymbol('bspin', 26) + '<span class="bt">잠시만요</span></div>';
      document.body.appendChild(bf);
    }
  } catch (e) {}
  if (document.addEventListener) {
    document.addEventListener('scroll', function (e) {
      const tr = e && e.target;
      if (!tr || tr.id !== 'bntrack') return;
      const w = tr.clientWidth || 1;
      bnIdx = Math.max(0, Math.min(BANNERS.length - 1, Math.round((tr.scrollLeft || 0) / w)));
      syncBnDots();
    }, true);
  }
  if (typeof setInterval === 'function') {
    setInterval(function () {
      if (view !== 'home') return;
      const tr = document.getElementById('bntrack');
      if (!tr) return;
      bnGo((bnIdx + 1) % BANNERS.length);
    }, 6500);
  }
  render();
})();
