// ───────────────────────────────────────────────────────────
// 화면 레이어 (render) — 데이터를 화면(DOM)으로 그린다
//   입력 todos 배열 → 출력 화면. 데이터를 바꾸지는 않는다(읽기 전용).
// ───────────────────────────────────────────────────────────

// 할 일 목록을 그린다:  (todos, 목록요소) → 화면
function renderTodos(todos, listEl) {
  listEl.innerHTML = "";
  todos.forEach((t) => {
    const li = document.createElement("li");
    li.className = "item" + (t.done ? " done" : "");
    li.innerHTML =
      '<label class="chk">' +
      '  <input type="checkbox" class="toggle" data-id="' + t.id + '"' + (t.done ? " checked" : "") + " />" +
      '  <span class="text"></span>' +
      "</label>" +
      '<button class="del" data-id="' + t.id + '" aria-label="삭제">✕</button>';
    li.querySelector(".text").textContent = t.text; // 사용자 입력은 textContent로 안전하게
    listEl.appendChild(li);
  });
}

// 남은 개수 + 빈 상태 안내:  (todos, 개수요소, 빈상태요소) → 화면
function renderCount(todos, countEl, emptyEl) {
  const left = todos.filter((t) => !t.done).length;
  countEl.textContent = todos.length ? left + "개 남음" : "";
  emptyEl.style.display = todos.length ? "none" : "block";
}

// 전부 완료했는지 축하 메시지:  (todos, 축하요소) → 화면
//   할 일이 1개 이상이고 모두 done이면 "Perfect Day!"를 보여준다.
function renderCelebrate(todos, el) {
  const allDone = todos.length > 0 && todos.every((t) => t.done);
  el.hidden = !allDone;
}

// 이번 달 달력을 그린다:  (완벽한날 목록, 오늘 Date, {제목/스트릭/날짜칸 요소}) → 화면
//   완벽한 날엔 골드 도장(★)을, 오늘 칸엔 강조 링을 표시한다.
function renderCalendar(perfectDays, now, els) {
  const year = now.getFullYear();
  const month = now.getMonth(); // 0=1월
  const todayD = now.getDate();

  els.title.textContent = year + "년 " + (month + 1) + "월";

  const firstWeekday = new Date(year, month, 1).getDay(); // 0=일
  const totalDays = new Date(year, month + 1, 0).getDate();

  let html = "";
  for (let i = 0; i < firstWeekday; i++) {
    html += '<span class="cal-cell cal-empty"></span>'; // 1일 전 빈칸
  }

  let count = 0;
  for (let day = 1; day <= totalDays; day++) {
    const key =
      year + "-" + String(month + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
    const perfect = perfectDays.includes(key);
    if (perfect) count++;
    const cls =
      "cal-cell" + (perfect ? " perfect" : "") + (day === todayD ? " today" : "");
    html +=
      '<span class="' + cls + '" data-key="' + key + '">' +
      '<span class="cal-num">' + day + "</span>" +
      (perfect ? '<span class="cal-stamp">★</span>' : "") +
      "</span>";
  }
  els.days.innerHTML = html;
  els.streak.textContent = count ? "이번 달 ★ " + count : "";
}
