// =====================================================
// 여러 페이지(고객, 입점 안내, 사장님 주문 관리)가 함께 쓰는 함수
// 같은 코드를 두 번 쓰지 않도록 이 파일 하나에 모아 둔다.
// =====================================================

// 숫자를 "3,500원" 형태로 바꿈
function won(number) {
  return Math.round(number).toLocaleString("ko-KR") + "원";
}

// 화면 아래에 알림 메시지를 잠깐(2.5초) 표시
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// 사용자가 입력한 글자에 HTML 태그가 들어가도 그대로 글자로 보이게 처리
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// id로 카페 찾기 (data.js의 cafes 사용)
function findCafe(id) {
  return cafes.find((cafe) => cafe.id === id);
}

// =====================================================
// 팝업 창
// =====================================================
function openModal(id) {
  document.getElementById(id).classList.add("open");
}
function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

// 확인 창: 브라우저 기본 confirm() 대신 페이지 안에 직접 띄우는 창
// (confirm()은 일부 브라우저에서 화면에 뜨지 않고 저절로 '취소'되기 때문)
// o = { icon, title, message, okText, onOk }  →  확인 버튼을 누르면 onOk 실행
let confirmAction = null;

function askConfirm(o) {
  document.getElementById("confirmIcon").textContent = o.icon;
  document.getElementById("confirmTitle").textContent = o.title;
  document.getElementById("confirmMessage").innerHTML = o.message;
  document.getElementById("confirmOk").textContent = o.okText;
  confirmAction = o.onOk;
  openModal("confirmModal");
}

// 확인 창의 버튼: ok가 true면 확인, false면 취소
function answerConfirm(ok) {
  closeModal("confirmModal");
  const action = confirmAction;
  confirmAction = null;
  if (ok && action) action();
}

// =====================================================
// 주문 저장 (브라우저 저장소 localStorage)
//   고객 페이지에서 주문을 저장하고, 사장님 페이지에서 같은 주문을 읽어 처리한다.
//   (같은 브라우저 안에서만 공유됨. 실제 서비스라면 서버에 저장)
// =====================================================
const ORDER_KEY = "campuspick_orders";

function loadOrders() {
  return JSON.parse(localStorage.getItem(ORDER_KEY) || "[]");
}

function saveOrders(orders) {
  localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
}

// 주문 진행 상태: 새 주문 → 준비 중 → 픽업 대기 → 픽업 완료 (또는 거절)
const ORDER_STATUS = {
  new:      { label: "접수 대기", className: "status-new" },
  accepted: { label: "준비 중",   className: "status-accepted" },
  ready:    { label: "픽업 대기", className: "status-ready" },
  done:     { label: "픽업 완료", className: "status-done" },
  rejected: { label: "주문 거절", className: "status-rejected" },
};

// 예전에 저장된 주문에는 상태가 없으므로 "접수 대기"로 봄
function orderStatus(order) {
  return order.status || "new";
}

// 주문이 어느 카페 것인지 (예전 주문은 카페 이름으로 찾음)
function orderCafeId(order) {
  if (order.cafeId) return order.cafeId;
  const cafe = cafes.find((c) => c.name === order.cafeName);
  return cafe ? cafe.id : null;
}

// 픽업 시간을 "12/14 13:40" 형태로
function pickupText(order) {
  const time = new Date(order.pickupTime);
  return `${time.getMonth() + 1}/${time.getDate()} ${time.getHours()}:${String(time.getMinutes()).padStart(2, "0")}`;
}

// 상태 표시 배지 HTML
function statusBadge(order) {
  const status = ORDER_STATUS[orderStatus(order)];
  return `<span class="badge ${status.className}">${status.label}</span>`;
}
