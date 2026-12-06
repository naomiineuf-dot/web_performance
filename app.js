// =========================================================================
// STAGE KIT STUDIO — 공연창작 예술 & 《PULSE 01》 인터랙티브 웹 애플리케이션
// =========================================================================

const REPERTOIRE_DATA = [
  {
    id: "pulse-01",
    title: "《PULSE 01》",
    genre: "모던 리듬 넌버벌 퍼포먼스",
    cast: "8명 (컴팩트 5명)",
    duration: "60분 (컴팩트 45분)",
    stage: "10m × 8m (컴팩트 6m × 5m)",
    weight: "420kg (경량화 ≤250kg)",
    language: "대사 0% · 완전 넌버벌",
    tags: ["nonverbal", "tour-ready"],
    winner: true,
    note: "일상 사물(스틸 드럼·사다리·캔·LED 스틱) 기반. 언어 장벽이 없어 글로벌 공연 키트(Show-in-a-Box) 상품화 최적작."
  },
  {
    id: "starlight",
    title: "《별빛 그림자》",
    genre: "전래동화 그림자 아동극",
    cast: "4명 (배우 2 · 조작 2)",
    duration: "50분",
    stage: "6m × 5m (완전 암막 필수)",
    weight: "180kg",
    language: "한국어 대사 약 85%",
    tags: [],
    winner: false,
    note: "국내 도서관·유치원 순회에 강점이 있으나, 구연동화 대사 비중이 높아 해외 진출 시 성우 더빙 부담이 큼."
  },
  {
    id: "attic",
    title: "《심야의 다락방》",
    genre: "소극장 2인극 힐링 연극",
    cast: "2명",
    duration: "80분",
    stage: "7m × 6m",
    weight: "95kg (승용차 이동)",
    language: "한국어 일상 대사 100%",
    tags: [],
    winner: false,
    note: "가구는 현지 대여 가능하나 사투리·시적 독백 등 말맛이 핵심이라 번역 시 작품 매력이 반감될 우려가 있음."
  },
  {
    id: "metal-circus",
    title: "《메탈 서커스》",
    genre: "대형 야외 거리극·아크로바틱",
    cast: "14명 (배우 10 · 안전 4)",
    duration: "70분",
    stage: "야외 25m × 20m × 12m",
    weight: "1,850kg (2.5톤 트럭 2대)",
    language: "넌버벌",
    tags: ["nonverbal"],
    winner: false,
    note: "대사는 없으나 철제 트러스 구조물(950kg)과 안전 리깅 규격으로 인해 소극장·항공 운송 키트화 불가."
  },
  {
    id: "sound-flower",
    title: "《소리꽃 앙상블》",
    genre: "국악 퓨전 낭독 콘서트",
    cast: "6명 (연주 4 · 낭독 2)",
    duration: "75분",
    stage: "8m × 6m",
    weight: "310kg",
    language: "현대시 낭독 40% · 연주 60%",
    tags: [],
    winner: false,
    note: "전통 현악기가 온·습도에 민감하고 동식물성 소재(CITES 검역)로 인해 해외 세관 및 항공 반입 절차가 까다로움."
  }
];

const TOUR_MODES = {
  standard: {
    label: "8인 표준 투어 (60분)",
    cast: "8명 (리드 2 + 앙상블 6)",
    duration: "60분 (인터미션 없음)",
    stage: "가로 10m × 세로 8m × 높이 5m",
    weightLimit: 420,
    limitLabel: "표준 화물 420kg",
    scenes: [
      {
        id: "s1",
        name: "Scene 1",
        title: "오프닝 — 정적과 메트로놈",
        time: "00:00 ~ 12:00",
        lighting: "객석 암전 후 5초 정적 → 중앙 메트로놈 핀조명(5600K) → 블루 워시",
        sound: "BGM Track 01 (90→120 BPM) + Lead A 핑거 스냅",
        note: "대형 메트로놈(15kg) 무대 중앙 고정 확인"
      },
      {
        id: "s2",
        name: "Scene 2",
        title: "워크숍 비트",
        time: "12:00 ~ 28:00",
        lighting: "18분경 객석 조명 30% 업 (관객 박수 유도)",
        sound: "무대 앞 바닥 콘덴서 마이크 4개(Ch 1~4) 수음",
        note: "사다리 4대 고무 패드 점검, 알루미늄 캔 24개 매 회차 교체"
      },
      {
        id: "s3",
        name: "Scene 3",
        title: "네온 펄스",
        time: "28:00 ~ 45:00",
        lighting: "3초 완전 암전 → 블랙라이트(UV LED 바 4대) 풀 가동",
        sound: "BGM Track 03 (일렉트로닉 베이스)",
        note: "8인 폭 9m 원형 대열 · LED 스틱 16쌍 2시간 전 100% 완충 필수"
      },
      {
        id: "s4",
        name: "Scene 4",
        title: "피날레 & 커튼콜",
        time: "45:00 ~ 60:00",
        lighting: "사이드 스트로보 + 버밀리온 백라이트",
        sound: "드럼 오버헤드 마이크 2개(Ch 5~6) 풀 게인 + Track 04 합주",
        note: "대형 스틸 드럼 4대 중앙 배치 및 바퀴 브레이크 잠금 필수"
      }
    ]
  },
  paris: {
    label: "5인 파리 컴팩트 (45분)",
    cast: "5명 (리드 2 + 앙상블 3)",
    duration: "45분 (15분 압축 편성)",
    stage: "가로 6m × 세로 5m × 높이 4.5m",
    weightLimit: 250,
    limitLabel: "항공 제한 ≤250kg",
    scenes: [
      {
        id: "s1",
        name: "Scene 1",
        title: "오프닝 — 컴팩트 메트로놈",
        time: "00:00 ~ 08:00",
        lighting: "객석 암전 → 중앙 핀조명(5600K) → 5인 블루 워시",
        sound: "BGM Track 01 단축 에딧 + Lead 2인 듀오 스냅",
        note: "출연진 5인 밀집 대형으로 6m 폭 무대에 최적화"
      },
      {
        id: "s2",
        name: "Scene 2",
        title: "워크숍 비트 (소극장형)",
        time: "08:00 ~ 20:00",
        lighting: "14분경 객석 조명 30% 업 (근접 관객 인터랙션)",
        sound: "바닥 콘덴서 마이크 4개(Ch 1~4) 수음",
        note: "천장 4.5m 이하 시 사다리 2단 앉은 자세로 대체, 캔은 파리 현지 마트 조달"
      },
      {
        id: "s3",
        name: "Scene 3",
        title: "네온 펄스 (V자 대열)",
        time: "20:00 ~ 33:00",
        lighting: "3초 완전 암전 → UV LED 바 풀 가동",
        sound: "BGM Track 03 (일렉트로닉 베이스)",
        note: "폭 6m 무대에 맞춰 원형 대신 V자·2열 대열로 전환 · LED 스틱 기내 수하물 휴대"
      },
      {
        id: "s4",
        name: "Scene 4",
        title: "피날레 (현지 렌탈 드럼)",
        time: "33:00 ~ 45:00",
        lighting: "사이드 스트로보 + 버밀리온 백라이트",
        sound: "오버헤드 마이크 2개 + 스네어 집중 마이킹 + Track 04",
        note: "대형 스틸 드럼 4대(140kg)는 파리 현지 렌탈로 대체하여 250kg 이하 달성"
      }
    ]
  }
};

const PULSE_GEAR_DATA = [
  { id: "g1", category: "타악기", name: "메인 대형 스틸 드럼 (4대)", weight: 140.0, note: "중앙 배치용 · 바퀴 브레이크 확인", rentable: true },
  { id: "g2", category: "운송", name: "장비 하드케이스 및 케이블 (6박스)", weight: 163.8, note: "항공 운송 규격 (경량화 시 3박스 축소 가능)", rentable: true },
  { id: "g3", category: "타악기", name: "휴대용 스네어 드럼 (8개)", weight: 36.0, note: "출연진 1인 1개 · 어깨 스트랩 포함", rentable: false },
  { id: "g4", category: "일상소품", name: "접이식 알루미늄 사다리 (4개)", weight: 32.0, note: "Scene 2 리듬 배틀용 · 미끄럼 방지 패드", rentable: false },
  { id: "g5", category: "일상소품", name: "공구함 퍼커션 박스 (4개)", weight: 20.0, note: "Scene 2 리듬 합주용", rentable: false },
  { id: "g6", category: "무대장치", name: "대형 메트로놈 오브제 (1대)", weight: 15.0, note: "Scene 1 오프닝 중앙 배치", rentable: false },
  { id: "g7", category: "LED장비", name: "프로그래밍 LED 스틱 (16쌍)", weight: 4.8, note: "⚠️ 리튬 배터리: 반드시 기내 수하물(Carry-on) 휴대", rentable: false },
  { id: "g8", category: "음향장비", name: "바닥 콘덴서 마이크 (4개)", weight: 3.2, note: "무대 앞라인 등간격 배치", rentable: false },
  { id: "g9", category: "음향장비", name: "오버헤드 마이크 (2개)", weight: 2.4, note: "드럼 상단 수음용", rentable: false },
  { id: "g10", category: "소모품", name: "리듬용 알루미늄 캔 (24개)", weight: 2.4, note: "♻️ 매 회차 교체 소모품 · 현지 마트 조달 가능", rentable: true }
];

const SUBTITLE_CUES = [
  {
    start: 0,
    end: 11,
    en: "“Welcome to PULSE 01, Paris Studio B Edition.”",
    ko: "(PULSE 01 파리 스튜디오 B 에디션에 오신 것을 환영합니다.)"
  },
  {
    start: 11,
    end: 18,
    en: "“Please silence your mobile phones. No flash photography during the show.”",
    ko: "(공연 중 휴대전화는 무음으로, 플래시 촬영은 삼가 주시기 바랍니다.)"
  },
  {
    start: 18,
    end: 999,
    en: "“No words needed. Feel the rhythm of everyday objects. Let the beat begin.”",
    ko: "(언어는 필요 없습니다. 일상의 사물이 만드는 리듬을 느껴보세요. 지금 시작합니다.)"
  }
];

const ARCHIVE_FILES = [
  {
    cat: "강의 교안 · MD",
    title: "00_수업교안_공연키트_안티그래비티.md",
    desc: "90분 워크숍 타임테이블 및 안티그래비티 실전 프롬프트 가이드",
    href: "./assets/공연키트_강의패키지/00_수업교안_공연키트_안티그래비티.md",
    action: "열기 / 다운로드"
  },
  {
    cat: "완성 샘플 · HTML",
    title: "PULSE01_표준_공연키트_매뉴얼.html",
    desc: "해외 극장 스태프용 표준 공연 키트 & 큐시트 인터랙티브 매뉴얼",
    href: "./assets/공연키트_강의패키지/02_완성샘플_공연키트/PULSE01_표준_공연키트_매뉴얼.html",
    action: "새 탭에서 열기"
  },
  {
    cat: "완성 샘플 · HTML",
    title: "PULSE01_글로벌_쇼케이스_포스터.html",
    desc: "투어 도시·스펙 변경에 대응하는 글로벌 쇼케이스 웹 포스터",
    href: "./assets/공연키트_강의패키지/02_완성샘플_공연키트/PULSE01_글로벌_쇼케이스_포스터.html",
    action: "새 탭에서 열기"
  },
  {
    cat: "발표 슬라이드 · HTML",
    title: "03_발표자료_슬라이드.html",
    desc: "공연 키트 강의용 웹 프레젠테이션 슬라이드",
    href: "./assets/공연키트_강의패키지/03_발표자료_슬라이드.html",
    action: "새 탭에서 열기"
  },
  {
    cat: "발표 슬라이드 · PPTX",
    title: "공연키트_슬라이드.pptx",
    desc: "강의 및 공유용 파워포인트 원본 파일",
    href: "./assets/공연키트_강의패키지/공연키트_슬라이드.pptx",
    action: "다운로드",
    download: true
  },
  {
    cat: "오디오 · WAV",
    title: "PULSE01_오프닝_영문내레이션.wav",
    desc: "공연 시작 전 객석 안내용 영문 오프닝 음성 파일",
    href: "./assets/공연키트_강의패키지/02_완성샘플_공연키트/PULSE01_오프닝_영문내레이션.wav",
    action: "다운로드",
    download: true
  },
  {
    cat: "자막 · SRT",
    title: "PULSE01_다국어_자막_샘플.srt",
    desc: "오프닝 영문/국문 타임코드 자막 데이터",
    href: "./assets/공연키트_강의패키지/02_완성샘플_공연키트/PULSE01_다국어_자막_샘플.srt",
    action: "다운로드",
    download: true
  },
  {
    cat: "실습 원본 · PNG",
    title: "해외투어_긴급메일.png",
    desc: "파리 극장 5인·45분·250kg 스펙 변경 돌발 미션 이미지",
    href: "./assets/공연키트_강의패키지/01_실습용_원본자료/해외투어_긴급메일.png",
    action: "이미지 보기"
  },
  {
    cat: "실습 원본 · TXT",
    title: "연습실_공연메모.txt",
    desc: "극단 5개 레퍼토리 회의록 및 PULSE 01 씬별 연출 메모",
    href: "./assets/공연키트_강의패키지/01_실습용_원본자료/연습실_공연메모.txt",
    action: "원본 보기"
  },
  {
    cat: "실습 원본 · CSV",
    title: "장비_소품_리스트.csv",
    desc: "5개 작품 전체 장비·소품·무게·소모품 데이터표",
    href: "./assets/공연키트_강의패키지/01_실습용_원본자료/장비_소품_리스트.csv",
    action: "다운로드",
    download: true
  },
  {
    cat: "실습 원본 · TXT",
    title: "해외투어_기술라이더_및_FAQ.txt",
    desc: "해외 페스티벌 기술 질의응답, 배터리·세관 규정, 투어 피드백",
    href: "./assets/공연키트_강의패키지/01_실습용_원본자료/해외투어_기술라이더_및_FAQ.txt",
    action: "원본 보기"
  }
];

// 상태 관리
let currentMode = "standard";
let currentCueIdx = 0;
const checkedGear = new Set();
const localRentedGear = new Set();

// DOM 요소
const stageProgress = document.getElementById("stageProgress");
const cursorSpotlight = document.getElementById("cursorSpotlight");
const mainVideo = document.getElementById("mainVideo");
const videoStatusText = document.getElementById("videoStatusText");
const theaterModeBtn = document.getElementById("theaterModeBtn");
const narrationAudio = document.getElementById("narrationAudio");
const narrationToggleBtn = document.getElementById("narrationToggleBtn");
const subtitleLive = document.getElementById("subtitleLive");

// 1. 스크롤 진행률 & 스포트라이트
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
  stageProgress.style.width = `${pct}%`;
});

window.addEventListener("mousemove", (e) => {
  cursorSpotlight.style.left = `${e.clientX}px`;
  cursorSpotlight.style.top = `${e.clientY}px`;
});

// 2. 오디오 내레이션 & 자막 동기화
narrationToggleBtn.addEventListener("click", () => {
  if (narrationAudio.paused) {
    narrationAudio.play();
    narrationToggleBtn.textContent = "일시정지";
  } else {
    narrationAudio.pause();
    narrationToggleBtn.textContent = "재생하기";
  }
});

narrationAudio.addEventListener("timeupdate", () => {
  const t = narrationAudio.currentTime;
  const cue = SUBTITLE_CUES.find((c) => t >= c.start && t < c.end) || SUBTITLE_CUES[0];
  subtitleLive.innerHTML = `
    <p class="sub-en">${cue.en}</p>
    <p class="sub-ko">${cue.ko}</p>
  `;
});

narrationAudio.addEventListener("ended", () => {
  narrationToggleBtn.textContent = "다시 재생";
});

// 3. 비디오 플레이어 제어 & 극장 암전 모드
mainVideo.addEventListener("play", () => {
  videoStatusText.textContent = "상영 중 · PULSE01_글로벌_홍보영상.mp4";
});

mainVideo.addEventListener("pause", () => {
  videoStatusText.textContent = "일시정지됨 · PULSE01_글로벌_홍보영상.mp4";
});

document.querySelectorAll(".speed-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const speed = parseFloat(btn.dataset.speed);
    mainVideo.playbackRate = speed;
    document.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

theaterModeBtn.addEventListener("click", () => {
  const active = document.body.classList.toggle("theater-active");
  theaterModeBtn.setAttribute("aria-pressed", String(active));
  theaterModeBtn.querySelector("span:last-child").textContent = active ? "극장 조명 켜기" : "극장 암전 모드";
});

// 4. 레퍼토리 필터 & 렌더링
function renderRepertoire(filter = "all") {
  const grid = document.getElementById("repertoireGrid");
  const list = REPERTOIRE_DATA.filter((item) => filter === "all" || item.tags.includes(filter));

  grid.innerHTML = list
    .map(
      (item) => `
      <article class="rep-card ${item.winner ? "is-winner" : ""}">
        <div class="rep-top">
          <span class="rep-genre">${item.genre}</span>
          <span class="rep-badge ${item.winner ? "winner" : "normal"}">
            ${item.winner ? "★ 글로벌 키트 최적작" : "레퍼토리"}
          </span>
        </div>
        <h3 class="rep-title">${item.title}</h3>
        <div class="rep-specs">
          <span>👥 ${item.cast}</span>
          <span>⏱ ${item.duration}</span>
          <span>📐 ${item.stage}</span>
          <span>⚖️ ${item.weight}</span>
        </div>
        <p class="rep-note">${item.note}</p>
      </article>
    `
    )
    .join("");
}

document.querySelectorAll(".filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderRepertoire(pill.dataset.filter);
  });
});

// 5. 투어 모드 & 큐시트 시뮬레이터
function renderSimulator() {
  const mode = TOUR_MODES[currentMode];

  // 상단 스펙 배너
  document.getElementById("specBanner").innerHTML = `
    <div class="spec-tile"><small>출연진 편성</small><strong>${mode.cast}</strong></div>
    <div class="spec-tile"><small>러닝타임</small><strong>${mode.duration}</strong></div>
    <div class="spec-tile"><small>최소 무대 규격</small><strong>${mode.stage}</strong></div>
    <div class="spec-tile"><small>항공 화물 기준</small><strong>${mode.limitLabel}</strong></div>
  `;

  document.getElementById("cueModeBadge").textContent = mode.label;

  // 큐시트 탭
  const cueTabs = document.getElementById("cueTabs");
  cueTabs.innerHTML = mode.scenes
    .map(
      (sc, idx) => `
      <button type="button" class="cue-tab ${idx === currentCueIdx ? "active" : ""}" data-cue-idx="${idx}">
        <strong>${sc.name}</strong>
        <span>${sc.time}</span>
      </button>
    `
    )
    .join("");

  cueTabs.querySelectorAll(".cue-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentCueIdx = Number(tab.dataset.cueIdx);
      renderSimulator();
    });
  });

  // 선택된 씬 상세
  const activeScene = mode.scenes[currentCueIdx];
  document.getElementById("cueDetailCard").innerHTML = `
    <h4>${activeScene.name} · ${activeScene.title} (${activeScene.time})</h4>
    <div class="cue-row"><strong>조명 큐</strong><span>${activeScene.lighting}</span></div>
    <div class="cue-row"><strong>음향 큐</strong><span>${activeScene.sound}</span></div>
    <div class="cue-row"><strong>무대·주의</strong><span>${activeScene.note}</span></div>
  `;

  renderGearList();
}

function renderGearList() {
  const mode = TOUR_MODES[currentMode];
  const gearList = document.getElementById("gearList");

  let totalWeight = 0;
  PULSE_GEAR_DATA.forEach((g) => {
    if (!localRentedGear.has(g.id)) {
      totalWeight += g.weight;
    }
  });

  const weightEl = document.getElementById("totalWeightValue");
  const limitBadge = document.getElementById("weightLimitBadge");
  const barFill = document.getElementById("weightBarFill");
  const isOver = totalWeight > mode.weightLimit;

  weightEl.textContent = `${totalWeight.toFixed(1)} kg`;
  weightEl.classList.toggle("over", isOver);
  limitBadge.textContent = isOver
    ? `제한(${mode.weightLimit}kg) 초과 — 현지 렌탈 권장`
    : `${mode.weightLimit}kg 기준 충족 ✓`;

  const ratio = Math.min(100, (totalWeight / 420) * 100);
  barFill.style.width = `${ratio}%`;
  barFill.classList.toggle("over", isOver);

  gearList.innerHTML = PULSE_GEAR_DATA.map((g) => {
    const isChecked = checkedGear.has(g.id);
    const isRented = localRentedGear.has(g.id);
    return `
      <li class="gear-item ${isRented ? "local-rented" : ""}">
        <label class="gear-left">
          <input type="checkbox" data-check-id="${g.id}" ${isChecked ? "checked" : ""} />
          <div>
            <span class="gear-name">[${g.category}] ${g.name}</span>
            <span class="gear-meta">${g.note}</span>
          </div>
        </label>
        <div class="gear-right">
          <span class="gear-weight">${isRented ? "0.0 kg (현지)" : `${g.weight.toFixed(1)} kg`}</span>
          ${
            g.rentable
              ? `<button type="button" class="rental-btn ${isRented ? "active" : ""}" data-rent-id="${g.id}">
                  ${isRented ? "현지 조달중" : "현지 렌탈"}
                </button>`
              : ""
          }
        </div>
      </li>
    `;
  }).join("");

  gearList.querySelectorAll("input[data-check-id]").forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) checkedGear.add(cb.dataset.checkId);
      else checkedGear.delete(cb.dataset.checkId);
    });
  });

  gearList.querySelectorAll("button[data-rent-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.rentId;
      if (localRentedGear.has(id)) localRentedGear.delete(id);
      else localRentedGear.add(id);
      renderGearList();
    });
  });
}

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentMode = btn.dataset.mode;

    // 파리 컴팩트 모드 선택 시 대형 스틸 드럼 & 하드케이스 현지 렌탈 자동 제안
    if (currentMode === "paris") {
      localRentedGear.add("g1");
      localRentedGear.add("g2");
      localRentedGear.add("g10");
    } else {
      localRentedGear.clear();
    }
    renderSimulator();
  });
});

// 6. 자료실 렌더링
function renderArchive() {
  const grid = document.getElementById("archiveGrid");
  grid.innerHTML = ARCHIVE_FILES.map(
    (f) => `
    <article class="archive-item">
      <div>
        <small>${f.cat}</small>
        <h4>${f.title}</h4>
        <p>${f.desc}</p>
      </div>
      <a
        href="${encodeURI(f.href)}"
        class="archive-link"
        ${f.download ? `download="${f.title}"` : 'target="_blank" rel="noopener noreferrer"'}
      >
        <span>${f.action}</span>
        <span aria-hidden="true">→</span>
      </a>
    </article>
  `
  ).join("");
}

// 초기화
renderRepertoire("all");
renderSimulator();
renderArchive();
