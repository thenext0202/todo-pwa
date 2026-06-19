// ───────────────────────────────────────────────────────────
// 데이터 레이어 (store) — 폰에 저장/불러오기만 담당
//   loadTodos:  입력 없음        → 출력 todos 배열
//   saveTodos:  입력 todos 배열   → 출력 (localStorage에 저장)
// ───────────────────────────────────────────────────────────
const STORE_KEY = "todos";
const DAYS_KEY = "perfectDays"; // 모두 완료한 '완벽한 날'들 (["2026-06-19", ...])

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTodos(todos) {
  localStorage.setItem(STORE_KEY, JSON.stringify(todos));
}

// 완벽한 날 목록 불러오기 / 저장하기 (달력 도장용)
function loadPerfectDays() {
  try {
    return JSON.parse(localStorage.getItem(DAYS_KEY)) || [];
  } catch {
    return [];
  }
}

function savePerfectDays(days) {
  localStorage.setItem(DAYS_KEY, JSON.stringify(days));
}
