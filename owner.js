// =====================================================
// 사장님 주문 관리 페이지(owner.html) 동작
//   1) 로그인: 카페를 고르고 비밀번호를 넣으면 그 카페 주문 관리 화면으로
//   2) 주문 관리: 고객 페이지에서 들어온 주문을 접수 → 준비 완료 → 픽업 완료로 처리
//   주문은 common.js의 loadOrders(), saveOrders()로 고객 페이지와 같은 저장소를 씀
// =====================================================

// 과제용 데모 비밀번호 (모든 카페 공통)
// 실제 서비스라면 비밀번호를 코드에 적지 않고 서버에서 확인해야 함
const DEMO_PASSWORD = "1234";
const LOGIN_KEY = "campuspick_owner_cafe"; // 로그인한 카페 번호를 기억하는 이름 (sessionStorage)
const COMMISSION_RATE = 0.03;              // 캠퍼스픽 수수료 3%

let ownerCafe = null;        // 로그인한 카페
let selectedStatus = "all";  // 지금 보고 있는 상태 탭
let lastNewCount = 0;        // 새 주문 알림을 위해 기억해 두는 "접수 대기" 주문 수

// 상태 탭 목록 (all = 전체)
const STATUS_TABS = [
  { key: "all", label: "전체" },
  { key: "new", label: "새 주문" },
  { key: "accepted", label: "준비 중" },
  { key: "ready", label: "픽업 대기" },
  { key: "done", label: "픽업 완료" },
  { key: "rejected", label: "거절" },
];

// =====================================================
// 1. 로그인 / 로그아웃
// =====================================================

// 로그인 화면의 카페 선택 목록 채우기
function fillCafeOptions() {
  document.getElementById("loginCafe").innerHTML = cafes
    .map((cafe) => `<option value="${cafe.id}">${cafe.emoji} ${cafe.name}</option>`)
    .join("");
}

function login(event) {
  event.preventDefault(); // 폼 제출 시 페이지가 새로고침되는 것을 막음
  const cafeId = Number(document.getElementById("loginCafe").value);
  const password = document.getElementById("loginPassword").value;

  if (password !== DEMO_PASSWORD) {
    document.getElementById("loginError").textContent = "비밀번호가 맞지 않아요. (데모 비밀번호: 1234)";
    return;
  }

  // 창을 닫기 전까지 로그인 상태 유지
  sessionStorage.setItem(LOGIN_KEY, cafeId);
  document.getElementById("loginForm").reset();
  document.getElementById("loginError").textContent = "";
  showDashboard(cafeId);
  showToast(`${findCafe(cafeId).name} 사장님, 환영해요!`);
}

function logout() {
  sessionStorage.removeItem(LOGIN_KEY);
  ownerCafe = null;
  document.getElementById("dashView").hidden = true;
  document.getElementById("loginView").hidden = false;
  document.getElementById("logoutBtn").hidden = true;
  showToast("로그아웃했어요");
}

// 로그인 화면을 숨기고 주문 관리 화면을 보여 줌
function showDashboard(cafeId) {
  ownerCafe = findCafe(cafeId);
  selectedStatus = "all";
  document.getElementById("loginView").hidden = true;
  document.getElementById("dashView").hidden = false;
  document.getElementById("logoutBtn").hidden = false;

  const today = new Date();
  document.getElementById("dashCafeName").textContent = `${ownerCafe.emoji} ${ownerCafe.name}`;
  document.getElementById("dashToday").textContent =
    `오늘 ${today.getMonth() + 1}월 ${today.getDate()}일 · 영업시간 ${ownerCafe.open}:00 ~ ${ownerCafe.close}:00`;

  lastNewCount = myOrders().filter((order) => orderStatus(order) === "new").length;
  renderDashboard();
}

// =====================================================
// 2. 주문 고르기 / 숫자 계산
// =====================================================

// 우리 가게 주문만 고르기
function myOrders() {
  return loadOrders().filter((order) => orderCafeId(order) === ownerCafe.id);
}

// 픽업 날짜가 오늘인지
function isToday(order) {
  const time = new Date(order.pickupTime);
  const now = new Date();
  return time.toDateString() === now.toDateString();
}

// 처리 중인 주문(접수 대기, 준비 중, 픽업 대기)인지
function isActive(order) {
  return ["new", "accepted", "ready"].includes(orderStatus(order));
}

// 픽업까지 남은 시간 글자 (예: "25분 남음", "10분 지남")
function remainText(order) {
  const minutes = Math.round((new Date(order.pickupTime) - new Date()) / 60000);
  if (minutes >= 60) return `${Math.floor(minutes / 60)}시간 ${minutes % 60}분 남음`;
  if (minutes >= 0) return `${minutes}분 남음`;
  return `${-minutes}분 지남`;
}

// 목록 순서: 처리 중인 주문을 픽업 시간이 빠른 순으로 먼저, 끝난 주문은 그 아래
function sortOrders(orders) {
  return orders.sort((a, b) => {
    if (isActive(a) !== isActive(b)) return isActive(a) ? -1 : 1;
    const diff = new Date(a.pickupTime) - new Date(b.pickupTime);
    return isActive(a) ? diff : -diff;
  });
}

// =====================================================
// 3. 화면 그리기
// =====================================================
function renderDashboard() {
  if (!ownerCafe) return;
  const orders = myOrders();

  // (1) 오늘 요약: 거절한 주문은 매출에서 뺌
  const todayOrders = orders.filter((order) => isToday(order) && orderStatus(order) !== "rejected");
  const todaySales = todayOrders.reduce((sum, order) => sum + order.total, 0);
  document.getElementById("statOrders").textContent = todayOrders.length + "건";
  document.getElementById("statSales").textContent = won(todaySales);
  document.getElementById("statTodo").textContent = orders.filter(isActive).length + "건";
  document.getElementById("statFee").textContent = won(todaySales * COMMISSION_RATE);

  // (2) 상태 탭: 탭마다 주문 수 표시
  document.getElementById("statusTabs").innerHTML = STATUS_TABS.map((tab) => {
    const count = tab.key === "all" ? orders.length : orders.filter((o) => orderStatus(o) === tab.key).length;
    const active = tab.key === selectedStatus ? "active" : "";
    return `<button class="filter ${active}" onclick="selectStatus('${tab.key}')">${tab.label} ${count}</button>`;
  }).join("");

  // (3) 주문 목록
  const list = document.getElementById("ownerOrders");
  const shown = sortOrders(
    orders.filter((order) => selectedStatus === "all" || orderStatus(order) === selectedStatus)
  );

  if (orders.length === 0) {
    list.innerHTML = `
      <div class="owner-empty">
        <p>아직 들어온 주문이 없어요.</p>
        <p class="note-small">고객 페이지에서 <b>${ownerCafe.name}</b> 메뉴를 주문하면 여기에 바로 나타나요.</p>
        <a href="index.html" target="_blank" class="btn btn-primary btn-small">고객 페이지에서 주문해 보기 ↗</a>
      </div>`;
    return;
  }
  if (shown.length === 0) {
    list.innerHTML = '<p class="empty">이 상태의 주문이 없어요.</p>';
    return;
  }

  list.innerHTML = shown.map(orderCardHtml).join("");
}

// 주문 카드 한 장
function orderCardHtml(order) {
  const status = orderStatus(order);
  const time = new Date(order.pickupTime);
  const timeLabel = `${time.getHours()}:${String(time.getMinutes()).padStart(2, "0")}`;
  const dateLabel = isToday(order) ? "오늘" : `${time.getMonth() + 1}/${time.getDate()}`;
  const items = order.items.map((item) => `<li>${item.name} <b>× ${item.qty}</b></li>`).join("");
  const memo = order.memo ? `<p class="owner-memo">💬 ${escapeHtml(order.memo)}</p>` : "";

  // 상태에 따라 누를 수 있는 버튼이 달라짐
  let actions = "";
  if (status === "new") {
    actions = `
      <button class="btn btn-ghost btn-small" onclick="rejectOrder('${order.number}')">거절</button>
      <button class="btn btn-primary btn-small" onclick="setStatus('${order.number}', 'accepted')">주문 접수</button>`;
  } else if (status === "accepted") {
    actions = `<button class="btn btn-primary btn-small" onclick="setStatus('${order.number}', 'ready')">준비 완료</button>`;
  } else if (status === "ready") {
    actions = `<button class="btn btn-primary btn-small" onclick="setStatus('${order.number}', 'done')">픽업 완료</button>`;
  }

  return `
    <div class="owner-order ${ORDER_STATUS[status].className}">
      <div class="owner-order-top">
        <div>
          <span class="pickup-time">${dateLabel} ${timeLabel} 픽업</span>
          ${isActive(order) ? `<span class="remain">${remainText(order)}</span>` : ""}
        </div>
        ${statusBadge(order)}
      </div>
      <p class="cafe-meta">주문번호 ${order.number} · ${escapeHtml(order.name)} · ${escapeHtml(order.phone)}</p>
      <ul class="owner-items">${items}</ul>
      ${memo}
      <div class="owner-order-bottom">
        <strong>${won(order.total)}</strong>
        <div class="owner-actions">${actions}</div>
      </div>
    </div>`;
}

// 상태 탭 누르기
function selectStatus(key) {
  selectedStatus = key;
  renderDashboard();
}

// =====================================================
// 4. 주문 상태 바꾸기
// =====================================================
const STATUS_MESSAGE = {
  accepted: "주문을 접수했어요. 메뉴를 준비해 주세요!",
  ready: "준비 완료! 고객에게 픽업 대기로 표시돼요.",
  done: "픽업 완료 처리했어요.",
  rejected: "주문을 거절했어요.",
};

function setStatus(number, status) {
  const orders = loadOrders().map((order) =>
    order.number === number ? { ...order, status: status } : order
  );
  saveOrders(orders);
  lastNewCount = myOrders().filter((order) => orderStatus(order) === "new").length;
  renderDashboard();
  showToast(STATUS_MESSAGE[status]);
}

// 거절은 되돌릴 수 없으니 한 번 더 물어봄
function rejectOrder(number) {
  askConfirm({
    icon: "🙅",
    title: "이 주문을 거절할까요?",
    message: `주문번호 <strong>${number}</strong> 주문이 고객에게 <strong>주문 거절</strong>로 표시돼요.`,
    okText: "거절하기",
    onOk: () => setStatus(number, "rejected"),
  });
}

// =====================================================
// 5. 페이지가 열리면 실행되는 부분
// =====================================================
document.getElementById("loginForm").addEventListener("submit", login);
document.getElementById("logoutBtn").addEventListener("click", logout);

// 확인 창 바깥 어두운 부분을 누르면 닫기
document.getElementById("confirmModal").addEventListener("click", (event) => {
  if (event.target.id === "confirmModal") answerConfirm(false);
});

// 다른 탭(고객 페이지)에서 새 주문이 들어오거나 취소되면 바로 새로 그림
window.addEventListener("storage", (event) => {
  if (event.key !== ORDER_KEY || !ownerCafe) return;
  const newCount = myOrders().filter((order) => orderStatus(order) === "new").length;
  if (newCount > lastNewCount) showToast("🔔 새 주문이 들어왔어요!");
  lastNewCount = newCount;
  renderDashboard();
});

// 1분마다 "○분 남음" 글자를 새로 계산
setInterval(renderDashboard, 60000);

// 처음 화면: 이미 로그인한 상태면 주문 관리 화면, 아니면 로그인 화면
fillCafeOptions();
const savedCafeId = Number(sessionStorage.getItem(LOGIN_KEY));
if (savedCafeId && findCafe(savedCafeId)) {
  showDashboard(savedCafeId);
}
