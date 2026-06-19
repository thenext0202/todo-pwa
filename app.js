// ───────────────────────────────────────────────────────────
// 연결 레이어 (app) — 레이어들을 잇는다
//   흐름:  이벤트 → 동작(actions)으로 새 목록 계산
//          → 저장(store)  → 화면(render)  → (해당 항목만 애니메이션)
//   모든 변경은 update() 한 곳을 거친다 (저장+화면을 동시에).
// ───────────────────────────────────────────────────────────
let todos = loadTodos();              // [store] 시작할 때 폰에서 불러오기
let perfectDays = loadPerfectDays();  // [store] 완벽했던 날들 (달력 도장)

const listEl = document.getElementById("list");
const countEl = document.getElementById("count");
const emptyEl = document.getElementById("empty");
const formEl = document.getElementById("form");
const inputEl = document.getElementById("input");
const celebrateEl = document.getElementById("celebrate");
const calEls = {
  title: document.getElementById("cal-title"),
  streak: document.getElementById("cal-streak"),
  days: document.getElementById("cal-days"),
};

// 오늘이 '완벽한 날'인지 달력에 반영한다. 새로 완벽해졌으면 도장 모션을 찍는다.
function syncCalendar() {
  const now = new Date();
  const key = dateKey(now);                                  // [actions] 오늘 키
  const allDone = todos.length > 0 && todos.every((t) => t.done);
  const was = perfectDays.includes(key);

  if (allDone && !was) perfectDays = markPerfectDay(perfectDays, key);   // [actions]
  if (!allDone && was) perfectDays = unmarkPerfectDay(perfectDays, key); // [actions]
  savePerfectDays(perfectDays);                              // [store] 저장
  renderCalendar(perfectDays, now, calEls);                  // [render] 달력

  // 오늘 막 완벽해진 순간에만 도장 쾅! 모션
  if (allDone && !was) {
    const cell = calEls.days.querySelector('[data-key="' + key + '"]');
    if (cell) cell.classList.add("stamping");
  }
}

// 새 목록을 받아 → 저장하고 → 화면을 다시 그린다 (변경의 단일 통로)
function update(newTodos) {
  todos = newTodos;
  saveTodos(todos);                          // [store] 저장
  renderTodos(todos, listEl);                // [render] 목록
  renderCount(todos, countEl, emptyEl);      // [render] 개수/빈상태
  renderCelebrate(todos, celebrateEl);       // [render] 전부 완료 축하
  syncCalendar();                            // [render] 달력 + 도장
}

// id로 화면의 항목(li)을 찾는다 — 애니메이션 클래스를 붙이기 위해
function findItem(id) {
  const el = listEl.querySelector('[data-id="' + id + '"]');
  return el ? el.closest(".item") : null;
}

// 추가 (form 제출 / Enter)
formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = inputEl.value;
  update(addTodo(todos, text));          // [actions] → update
  if (text.trim()) {
    // 방금 추가한 항목은 목록 맨 끝 → 등장 애니메이션
    const last = listEl.lastElementChild;
    if (last) last.classList.add("entering");
  }
  inputEl.value = "";
  inputEl.focus();
});

// 완료 토글 / 삭제 (목록 클릭 위임)
listEl.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  // 완료 토글: 새로 그린 뒤 해당 항목에 팝/취소선 애니메이션
  if (e.target.classList.contains("toggle")) {
    update(toggleTodo(todos, id));
    const item = findItem(id);
    if (item) item.classList.add("flash");
  }

  // 삭제: 먼저 퇴장 애니메이션을 보여주고, 끝나면 실제로 제거
  if (e.target.classList.contains("del")) {
    const item = e.target.closest(".item");
    if (!item) { update(removeTodo(todos, id)); return; }
    item.classList.add("leaving");
    item.addEventListener("animationend", () => update(removeTodo(todos, id)), { once: true });
  }
});

// 첫 화면
renderTodos(todos, listEl);
renderCount(todos, countEl, emptyEl);
renderCelebrate(todos, celebrateEl);
syncCalendar();

// [오] 서비스워커 등록 (HTTPS 또는 localhost에서만 동작)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
