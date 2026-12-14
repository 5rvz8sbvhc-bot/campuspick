// =====================================================
// 운영팀 관리자 페이지(admin.html) - 입점 매장 관리
//   매장별 이번 달 주문 수, 거래액, 캠퍼스픽 수수료(3%), 사장님 정산액을 계산해서 표로 보여 줌
//   data.js의 cafes(매장 목록), common.js의 loadOrders()(주문), loadApplications()(입점 신청)를 씀
// =====================================================

const STORE_FEE_RATE = 0.03;                    // 캠퍼스픽 수수료 3%
const SETTLE_KEY = "campuspick_settlements";    // 정산 완료한 매장을 기억하는 이름 (localStorage)

// ---------- 시범 운영 가상 실적 ----------
// 실제 서비스라면 서버에 쌓인 주문으로 계산하지만, 과제에서는 매장마다 "하루 평균 주문 수"를 가정함
// joined: 입점일 (0이면 "이번 달 1일", 4면 "이번 달 5일"처럼 이번 달에 새로 들어온 매장)
const STORE_SAMPLE = {
  1:  { daily: 18, joined: "2026-09-01" },
  2:  { daily: 24, joined: "2026-09-01" },
  3:  { daily: 15, joined: "2026-09-15" },
  4:  { daily: 11, joined: "2026-10-01" },
  5:  { daily: 9,  joined: "2026-10-01" },
  6:  { daily: 7,  joined: "2026-10-20" },
  7:  { daily: 21, joined: "2026-11-01" },
  8:  { daily: 10, joined: "2026-11-10" },
  9:  { daily: 8,  joined: 0 },   // 이번 달 신규 입점 → 첫 달 수수료 면제
  10: { daily: 6,  joined: 4 },   // 이번 달 신규 입점 → 첫 달 수수료 면제
};

const today = new Date();
const monthKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`; // 예: "2026-12"

// 입점일 (Date)
function joinedDate(cafeId) {
  const joined = STORE_SAMPLE[cafeId].joined;
  if (typeof joined === "number") return new Date(today.getFullYear(), today.getMonth(), 1 + joined);
  return new Date(joined);
}

// 이번 달에 입점했으면 첫 달이라 수수료 면제
function isFirstMonth(date) {
  return date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth();
}

// 한 번 주문할 때 평균 금액: 메뉴 평균 가격 × 1.5개 (100원 단위)
function averageOrder(cafe) {
  const avg = cafe.menu.reduce((sum, m) => sum + m.price, 0) / cafe.menu.length;
  return Math.round((avg * 1.5) / 100) * 100;
}

// ---------- 정산 기록 ----------
function loadSettlements() {
  const all = JSON.parse(localStorage.getItem(SETTLE_KEY) || "{}");
  return all[monthKey] || []; // 이번 달에 정산 완료한 매장 id 목록
}

function saveSettlement(cafeId) {
  const all = JSON.parse(localStorage.getItem(SETTLE_KEY) || "{}");
  all[monthKey] = [...(all[monthKey] || []), cafeId];
  localStorage.setItem(SETTLE_KEY, JSON.stringify(all));
}

// ---------- 매장별 실적 계산 ----------
function storeStats(cafe) {
  const joined = joinedDate(cafe.id);
  // 이번 달 영업한 날 수: 이번 달에 입점했으면 입점일부터 오늘까지
  const startDay = isFirstMonth(joined) ? joined.getDate() : 1;
  const days = Math.max(today.getDate() - startDay + 1, 0);

  // (1) 가상 실적
  let count = STORE_SAMPLE[cafe.id].daily * days;
  let sales = count * averageOrder(cafe);

  // (2) 이 브라우저에서 실제로 들어온 이번 달 주문 (거절한 주문은 빼고)
  const real = loadOrders().filter((o) => {
    const at = new Date(o.orderedAt || o.date || 0);
    return orderCafeId(o) === cafe.id && orderStatus(o) !== "rejected" &&
      at.getFullYear() === today.getFullYear() && at.getMonth() === today.getMonth();
  });
  count += real.length;
  sales += real.reduce((sum, o) => sum + o.total, 0);

  const free = isFirstMonth(joined);
  const fee = free ? 0 : Math.round(sales * STORE_FEE_RATE);
  return { cafe, joined, free, count, realCount: real.length, sales, fee, payout: sales - fee };
}

// ---------- 화면 그리기 ----------
function renderStores() {
  const settled = loadSettlements();
  const rows = cafes.map(storeStats).sort((a, b) => b.sales - a.sales); // 거래액 많은 순
  const total = (key) => rows.reduce((sum, r) => sum + r[key], 0);
  const maxSales = Math.max(...rows.map((r) => r.sales), 1);
  const month = today.getMonth() + 1;

  document.getElementById("storePeriod").textContent =
    `${month}월 1일 ~ ${month}월 ${today.getDate()}일 (오늘까지) 실적 · ${month}월분 정산은 ${month === 12 ? 1 : month + 1}월 10일 지급 예정`;

  // (1) 요약 숫자
  document.getElementById("statStores").textContent = cafes.length + "곳";
  document.getElementById("statGmv").textContent = won(total("sales"));
  document.getElementById("statFeeIncome").textContent = won(total("fee"));
  document.getElementById("statSettled").textContent = `${settled.length} / ${cafes.length}곳`;

  // (2) 매장별 줄
  document.getElementById("storeRows").innerHTML = rows.map((r) => {
    const isSettled = settled.includes(r.cafe.id);
    const share = Math.round((r.sales / maxSales) * 100); // 막대 길이 (1등 매장 = 100%)
    return `
      <tr>
        <td>
          <div class="store-name">
            <span class="store-emoji">${r.cafe.emoji}</span>
            <div>
              <strong>${r.cafe.name}</strong>
              <span class="cafe-meta">${r.cafe.category}</span>
            </div>
          </div>
        </td>
        <td>${r.joined.getFullYear()}.${r.joined.getMonth() + 1}.${r.joined.getDate()}
          ${r.free ? '<br><span class="badge free-badge">신규 · 첫 달 면제</span>' : ""}</td>
        <td>${r.count.toLocaleString("ko-KR")}건
          ${r.realCount ? `<br><span class="cafe-meta">실제 주문 ${r.realCount}건 포함</span>` : ""}</td>
        <td class="store-sales">
          ${won(r.sales)}
          <span class="share-bar"><span style="width:${share}%"></span></span>
        </td>
        <td>${r.free ? '<span class="cafe-meta">0원 (면제)</span>' : won(r.fee)}</td>
        <td><strong>${won(r.payout)}</strong></td>
        <td>${isSettled
          ? '<span class="badge apply-badge-approved">✓ 정산 완료</span>'
          : `<button class="btn btn-ghost btn-small" onclick="settleStore(${r.cafe.id})">정산 처리</button>`}</td>
      </tr>`;
  }).join("");

  // (3) 합계 줄
  document.getElementById("storeTotal").innerHTML = `
    <tr>
      <th>합계</th><th></th>
      <th>${total("count").toLocaleString("ko-KR")}건</th>
      <th>${won(total("sales"))}</th>
      <th>${won(total("fee"))}</th>
      <th>${won(total("payout"))}</th>
      <th></th>
    </tr>`;

  // (4) 입점 신청에서 '입점 완료'로 처리한 새 매장
  const approved = loadApplications().filter((app) => applyStatus(app) === "approved");
  document.getElementById("newStores").innerHTML = approved.length === 0 ? "" : `
    <h3 class="new-stores-title">🆕 입점 준비 중인 매장 ${approved.length}곳</h3>
    <p class="note-small">입점 신청에서 '입점 완료'로 처리한 매장이에요. 메뉴를 등록하면 위 표에 들어가고, 첫 달 수수료는 면제돼요.</p>
    <div class="new-stores">
      ${approved.map((app) => {
        const done = (app.history || []).find((h) => h.status === "approved");
        return `
          <div class="new-store">
            <strong>${escapeHtml(app.shop)}</strong>
            <span class="cafe-meta">${escapeHtml(app.category)} · ${escapeHtml(app.owner)} 사장님 ·
              ${done ? dateTimeText(done.at) : ""} 입점 완료</span>
          </div>`;
      }).join("")}
    </div>`;
}

// 정산 처리: 사장님에게 돈을 보내는 일이라 한 번 더 물어봄
function settleStore(cafeId) {
  const r = storeStats(findCafe(cafeId));
  askConfirm({
    icon: "💸",
    title: `${r.cafe.name} 정산을 처리할까요?`,
    message: `거래액 ${won(r.sales)}에서 수수료 ${won(r.fee)}을 뺀
      <strong>${won(r.payout)}</strong>을 사장님께 정산한 것으로 기록해요.<br>(과제용 기록이라 실제 돈은 오가지 않아요.)`,
    okText: "정산 완료",
    onOk: () => {
      saveSettlement(cafeId);
      renderStores();
      showToast(`${r.cafe.name} 정산을 완료했어요`);
    },
  });
}

// ---------- 화면 바꾸기: 입점 신청 관리 ↔ 입점 매장 관리 ----------
function showView(view) {
  const stores = view === "stores";
  document.getElementById("applyView").hidden = stores;
  document.getElementById("storeView").hidden = !stores;
  document.getElementById("tabApply").classList.toggle("active", !stores);
  document.getElementById("tabStores").classList.toggle("active", stores);
  history.replaceState(null, "", stores ? "#stores" : "#applications"); // 새로고침해도 같은 화면
  if (stores) renderStores();
}

// 다른 탭에서 주문이나 입점 신청이 바뀌면 매장 표도 새로 계산
window.addEventListener("storage", (event) => {
  if (!isLoggedIn() || document.getElementById("storeView").hidden) return;
  if ([ORDER_KEY, APPLY_KEY, SETTLE_KEY].includes(event.key)) renderStores();
});

// 주소가 admin.html#stores면 처음부터 매장 관리 화면
if (isLoggedIn() && location.hash === "#stores") showView("stores");
