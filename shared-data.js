/* ==========================================================================
   NBN 뉴뷰티넥서스 — 리뉴얼 시안(데모) 공용 데이터 모듈
   - 공개 홈(index.html)과 관리자 대시보드(admin.html)가 같은 localStorage 키를 공유합니다.
   - 키: nbn_db_v1  (브라우저에만 저장 · 외부 서버 전송 없음)
   ========================================================================== */
(function (global) {
  'use strict';

  var KEY = 'nbn_db_v1';
  var DISMISS_PREFIX = 'nbn_popup_dismissed_';

  var IMG = {
    hero: 'images/hero-beauty-studio.webp',
    aesthetic: 'images/aesthetic-mood.webp',
    cosmetics: 'images/cosmetics-editorial.webp',
    nail: 'images/nail-studio.webp',
    pmu: 'images/pmu-brows-editorial.webp',
    consulting: 'images/consulting-table.webp'
  };

  var IMAGE_OPTIONS = [
    { slug: 'hero-beauty-studio', label: '히어로 — 뷰티 컨설팅 아틀리에 (16:9)', src: IMG.hero },
    { slug: 'aesthetic-mood', label: '에스테틱 — 린넨·세라믹 정물 (4:3)', src: IMG.aesthetic },
    { slug: 'cosmetics-editorial', label: '화장품 — 유리병·스톤 정물 (4:3)', src: IMG.cosmetics },
    { slug: 'nail-studio', label: '네일 — 스톤 트레이 정물 (4:3)', src: IMG.nail },
    { slug: 'pmu-brows-editorial', label: '반영구 — 살롱 도구 정물 (4:3)', src: IMG.pmu },
    { slug: 'consulting-table', label: '컨설팅 — 기획 자료·소재 샘플 테이블 (16:9)', src: IMG.consulting }
  ];

  var SERVICE_STATUS = ['신규', '연락중', '완료'];
  var POST_CATEGORIES = ['포트폴리오', '공지', '인사이트'];

  function seed() {
    return {
      version: 1,
      updatedAt: '2026-12-25T02:00:00.000Z',
      site: {
        name: 'NBN 뉴뷰티넥서스',
        nameEn: 'NEW BEAUTY NEXUS',
        rep: '김은지',
        repTitle: '리추얼 설계자 · 스칼피스트',
        phone: '010-6789-9291',
        email: 'beautynexus@naver.com'
      },
      services: [
        { id: 'srv_01', order: 1, name: '창업', desc: '상권 분석부터 브랜드 콘셉트·초기 세팅까지, 검증된 파트너와 함께 설계합니다.' },
        { id: 'srv_02', order: 2, name: '재창업', desc: '기존 매장을 진단하고 수익 구조와 브랜드를 다시 설계합니다.' },
        { id: 'srv_03', order: 3, name: '폐업', desc: '권리금 정리, 기기 매각, 원상복구까지 검증된 파트너를 연결합니다.' },
        { id: 'srv_04', order: 4, name: '수출', desc: '해외 바이어, 인허가, 물류까지 검증된 파트너를 연결합니다.' },
        { id: 'srv_05', order: 5, name: '수입', desc: '글로벌 브랜드 소싱·통관·국내 유통망 연계를 돕습니다.' },
        { id: 'srv_06', order: 6, name: '샵인샵', desc: '유휴 공간을 수익화하고 이종 뷰티 업종을 결합합니다.' },
        { id: 'srv_07', order: 7, name: '뷰티프랜차이즈', desc: '가맹 시스템을 설계하고 검증된 본사·가맹점을 매칭합니다.' }
      ],
      industries: [
        { id: 'ind_pmu', name: '반영구', enName: 'PMU & Brows', image: IMG.pmu, desc: '위생·기술력 중심의 검증된 아카데미 및 샵 연결', active: true },
        { id: 'ind_est', name: '에스테틱', enName: 'Aesthetic', image: IMG.aesthetic, desc: '기기·화장품·공간 리추얼 기반 스파 비즈니스 설계', active: true },
        { id: 'ind_cos', name: '화장품', enName: 'Cosmetics', image: IMG.cosmetics, desc: 'OEM/ODM, 패키지, 수출입 및 유통 채널 커넥팅', active: true },
        { id: 'ind_nail', name: '네일', enName: 'Nail Studio', image: IMG.nail, desc: '트렌드 살롱 창업 및 샵인샵·재료 공급 파트너십', active: true }
      ],
      partners: [
        { id: 'prt_01', name: '아틀리에 르네', industryId: 'ind_est', service: '창업', summary: '청담·성수권 하이엔드 에스테틱 공간 설계 전문', since: '2024', active: true },
        { id: 'prt_02', name: '코스모브릿지 랩', industryId: 'ind_cos', service: '수출', summary: '동남아·일본 화장품 인허가 및 바이어 매칭', since: '2023', active: true },
        { id: 'prt_03', name: '루미에 스칼프 스튜디오', industryId: 'ind_pmu', service: '재창업', summary: '반영구·두피 아카데미 운영 및 기존 샵 리브랜딩 자문', since: '2025', active: true },
        { id: 'prt_04', name: '누보 네일 아틀리에', industryId: 'ind_nail', service: '샵인샵', summary: '미니멀 네일 스튜디오 브랜딩·공간 공유 계약 설계', since: '2024', active: true },
        { id: 'prt_05', name: '한결 통관 물류', industryId: 'ind_cos', service: '수입', summary: '화장품 원료·완제품 통관 및 국내 유통 창고 연계', since: '2022', active: true },
        { id: 'prt_06', name: '브릿지 프랜차이즈 파트너스', industryId: 'ind_est', service: '뷰티프랜차이즈', summary: '가맹 계약 구조·상권 검증·가맹점 매칭 자문', since: '2023', active: true }
      ],
      posts: [
        {
          id: 'post_01', category: '포트폴리오',
          title: '성수동 20평 스칼프·에스테틱 리브랜딩 및 파트너 매칭 사례',
          summary: '기존 노후 매장을 웜 미니멀 리추얼 공간으로 재창업 설계',
          content: '초기 30분 무료 상담을 통해 상권과 타깃을 재정의하고, 인테리어·기기 파트너 3곳을 비교 제안하여 90일 만에 재오픈을 완료했습니다.\n\n기존 매장의 고정비를 먼저 정리한 뒤, 시술 동선과 고객 체류 시간을 기준으로 공간을 다시 나눴습니다. 오픈 후 30·60·90일 점검에서 예약 전환율과 재방문율을 함께 확인했습니다.',
          tags: ['에스테틱', '재창업', '리브랜딩'], industryId: 'ind_est',
          image: IMG.aesthetic, createdAt: '2026-12-10'
        },
        {
          id: 'post_02', category: '포트폴리오',
          title: '반영구 아카데미 겸 브로우 살롱 — 교육과 시술 동선을 함께 설계',
          summary: '예비 원장을 위한 교육·시술 병행 공간과 위생 동선 제안',
          content: '교육생과 고객이 겹치지 않는 동선을 먼저 설계하고, 위생 기준을 충족하는 도구 트레이와 소독 구역을 함께 구성했습니다.\n\n아카데미 수료생의 창업 연계까지 파트너 2곳과 역할을 나누어 운영했습니다.',
          tags: ['반영구', '창업', '아카데미'], industryId: 'ind_pmu',
          image: IMG.pmu, createdAt: '2026-11-26'
        },
        {
          id: 'post_03', category: '포트폴리오',
          title: '수입 화장품 브랜드의 국내 유통·수출 인허가 병행 매칭',
          summary: '통관·표시광고 검토·해외 바이어 연결을 한 번에 정리',
          content: '수입 통관 파트너와 수출 인허가 파트너를 각각 비교 제안하고, 국내 유통 채널은 계약 조건을 함께 검토했습니다.\n\n인허가 일정과 첫 유통 채널 오픈 시점을 맞추기 위해 3개월 단위 실행 계획서를 만들었습니다.',
          tags: ['화장품', '수입', '수출'], industryId: 'ind_cos',
          image: IMG.cosmetics, createdAt: '2026-11-04'
        },
        {
          id: 'post_04', category: '인사이트',
          title: '무료 30분 상담에서 먼저 확인하는 다섯 가지',
          summary: '상담 자리에서 무엇을 준비해 오시면 좋은지 정리했습니다',
          content: '첫째, 지금의 매출 구조와 고정비입니다. 둘째, 꼭 지키고 싶은 조건(지역·예산·시기)입니다. 셋째, 이미 검토한 파트너나 공간이 있는지입니다.\n\n넷째, 원하는 것과 피하고 싶은 것입니다. 다섯째, 90일 뒤 어떤 상태이면 성공인지에 대한 기준입니다. 이 다섯 가지를 정리해 오시면 상담이 훨씬 구체적으로 진행됩니다.',
          tags: ['상담', '창업', '가이드'], industryId: '',
          image: '', createdAt: '2026-10-28'
        },
        {
          id: 'post_05', category: '공지',
          title: '2027 상반기 무료 30분 비즈니스 진단 예약 안내',
          summary: '창업·재창업·수출입 파트너 매칭이 필요한 대표님을 위한 사전 진단',
          content: '2027년 상반기 무료 30분 비즈니스 진단 예약을 받습니다. 창업·재창업·폐업·수출·수입·샵인샵·뷰티프랜차이즈 7대 영역에서 지금 필요한 연결이 무엇인지 먼저 정리해 드립니다.\n\n상담 신청은 아래 상담 폼을 통해 접수해 주세요. (시안 데모이므로 실제 접수는 되지 않습니다.)',
          tags: ['공지', '상담'], industryId: '',
          image: '', createdAt: '2026-12-20'
        },
        {
          id: 'post_06', category: '포트폴리오',
          title: '네일 살롱 샵인샵 — 유휴 공간을 수익으로 바꾼 90일',
          summary: '공간 공유 계약 조건과 동선 분리를 설계한 샵인샵 사례',
          content: '오전 시간대 유휴 공간을 네일 스튜디오로 나누어 쓰기 위해 공간 공유 계약서의 핵심 조건과 동선 분리를 먼저 정리했습니다.\n\n계약은 고객과 파트너가 직접 체결하고, NBN은 30·60·90일 점검에서 수익 배분과 고객 동선을 함께 확인했습니다.',
          tags: ['네일', '샵인샵', '공간'], industryId: 'ind_nail',
          image: IMG.nail, createdAt: '2026-10-12'
        }
      ],
      inquiries: [
        {
          id: 'inq_01', name: '김서연', phone: '010-1234-5678', email: 'sykim@example.com',
          service: '창업', industry: '에스테틱', region: '서울 성수',
          message: '내년 상반기 15평 규모 1인 에스테틱 창업 상담 요청드립니다.',
          agree: true, status: '신규', createdAt: '2026-12-24T09:12:00+09:00'
        },
        {
          id: 'inq_02', name: '박도윤', phone: '010-2222-3333', email: 'dy.park@example.com',
          service: '수입', industry: '화장품', region: '부산 서면',
          message: '해외 화장품 브랜드 수입 통관과 국내 유통을 함께 검토하고 싶습니다.',
          agree: true, status: '연락중', createdAt: '2026-12-22T15:40:00+09:00'
        }
      ],
      popups: [
        {
          id: 'pop_01', enabled: true,
          title: '2027 상반기 무료 30분 비즈니스 진단 예약',
          body: '창업·재창업·수출입 파트너 매칭이 필요하신 대표님을 위한 1:1 사전 진단 세션을 진행합니다. 12월 한 달간 우선 예약을 받습니다.',
          startDate: '2026-12-01', endDate: '2027-01-31', linkUrl: '#contact'
        }
      ]
    };
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function load() {
    try {
      var raw = global.localStorage.getItem(KEY);
      if (!raw) return seed();
      var parsed = JSON.parse(raw);
      var base = seed();
      // 누락 키 보완 (스키마 확장 대비)
      ['services', 'industries', 'partners', 'posts', 'inquiries', 'popups'].forEach(function (k) {
        if (!Array.isArray(parsed[k])) parsed[k] = base[k];
      });
      if (!parsed.site) parsed.site = base.site;
      return parsed;
    } catch (e) {
      return seed();
    }
  }

  /** localStorage 저장. 실패(용량 초과·시크릿 모드 등) 시 false 를 반환해 호출부가 성공을 표시하지 않도록 함 */
  function save(db) {
    db.updatedAt = new Date().toISOString();
    try {
      global.localStorage.setItem(KEY, JSON.stringify(db));
      return true;
    } catch (e) {
      return false;
    }
  }

  function reset() {
    try {
      global.localStorage.removeItem(KEY);
      for (var i = global.localStorage.length - 1; i >= 0; i--) {
        var k = global.localStorage.key(i);
        if (k && k.indexOf(DISMISS_PREFIX) === 0) global.localStorage.removeItem(k);
      }
    } catch (e) {}
    return seed();
  }

  var _seq = 0;
  function uid(prefix) {
    _seq += 1;
    return (prefix || 'id') + '_' + Date.now().toString(36) + _seq.toString(36) + Math.floor(Math.random() * 1296).toString(36);
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /** 로컬 기준 YYYY-MM-DD */
  function todayLocal() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  /** ISO/날짜 문자열 → YYYY-MM-DD */
  function dateOnly(v) {
    if (!v) return '';
    if (/^\d{4}-\d{2}-\d{2}/.test(v)) return v.slice(0, 10);
    var d = new Date(v);
    if (isNaN(d.getTime())) return String(v).slice(0, 10);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  /** 2026.12.24 형태 */
  function dateDot(v) {
    var s = dateOnly(v);
    return s ? s.replace(/-/g, '.') : '';
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /** 팝업이 지금 노출 가능한지 (enabled && startDate <= today <= endDate && 미닫힘) */
  function isPopupVisible(popup, nowMs) {
    if (!popup || !popup.enabled) return false;
    var today = todayLocal();
    if (popup.startDate && today < dateOnly(popup.startDate)) return false;
    if (popup.endDate && today > dateOnly(popup.endDate)) return false;
    var until = 0;
    try { until = parseInt(global.localStorage.getItem(DISMISS_PREFIX + popup.id) || '0', 10) || 0; } catch (e) {}
    if (until && (nowMs || Date.now()) < until) return false;
    return true;
  }

  function dismissPopup(id, hours) {
    // '오늘 하루 보지 않기' → 오늘 자정(다음 날 00:00)까지 차단
    var now = new Date();
    var until = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0).getTime();
    if (hours) until = Date.now() + hours * 60 * 60 * 1000;
    try { global.localStorage.setItem(DISMISS_PREFIX + id, String(until)); } catch (e) {}
  }

  /** 날짜/ISO 문자열 → 타임스탬프(정렬용). 실패 시 0 */
  function ts(v) {
    if (!v) return 0;
    var t = new Date(v).getTime();
    return isNaN(t) ? 0 : t;
  }

  /** 팝업 링크 등 안전한 URL 만 통과: 내부 앵커(#...), http(s), mailto, tel, 상대경로. 그 외 javascript: 등은 fallback */
  function safeUrl(url, fallback) {
    var fb = fallback == null ? '#contact' : fallback;
    var u = String(url == null ? '' : url).trim();
    if (!u) return fb;
    if (u.charAt(0) === '#') return u;
    if (/^https?:\/\//i.test(u) || /^mailto:/i.test(u) || /^tel:/i.test(u)) return u;
    // 스킴(콜론 포함)이 없는 상대 경로만 허용 (예: index.html, ./admin.html)
    if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) return u;
    return fb;
  }

  global.NBN = {
    KEY: KEY,
    DISMISS_PREFIX: DISMISS_PREFIX,
    IMG: IMG,
    IMAGE_OPTIONS: IMAGE_OPTIONS,
    SERVICE_STATUS: SERVICE_STATUS,
    POST_CATEGORIES: POST_CATEGORIES,
    seed: seed,
    load: load,
    save: save,
    reset: reset,
    clone: clone,
    uid: uid,
    todayLocal: todayLocal,
    dateOnly: dateOnly,
    dateDot: dateDot,
    ts: ts,
    safeUrl: safeUrl,
    escapeHTML: escapeHTML,
    isPopupVisible: isPopupVisible,
    dismissPopup: dismissPopup
  };
})(window);
