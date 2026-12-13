// =====================================================
// 사장님(파트너) 페이지 동작
// =====================================================

const COMMISSION_RATE = 0.03;     // 캠퍼스픽 수수료 3%
const DELIVERY_APP_RATE = 0.10;   // 비교용 배달앱 수수료 10% (가정)
const APPLY_KEY = "campuspick_applications"; // 신청서를 저장할 이름

// 숫자를 "3,500원" 형태로 바꿈
function won(number) {
  return Math.round(number).toLocaleString("ko-KR") + "원";
}

// 화면 아래에 알림 메시지를 잠깐 표시
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// ---------- 1. 예상 수익 계산기 ----------
function updateCalculator() {
  const orders = Number(document.getElementById("calcOrders").value);
  const price = Number(document.getElementById("calcPrice").value);
  const days = Number(document.getElementById("calcDays").value);

  const sales = orders * price * days;           // 한 달 픽업 매출
  const fee = sales * COMMISSION_RATE;           // 캠퍼스픽 수수료
  const save = sales * DELIVERY_APP_RATE - fee;  // 배달앱 대비 아끼는 금액

  document.getElementById("resultSales").textContent = won(sales);
  document.getElementById("resultFee").textContent = won(fee);
  document.getElementById("resultSave").textContent = won(save);
}

// ---------- 2. 입점 신청서 제출 ----------
function submitApplication(event) {
  event.preventDefault(); // 페이지 새로고침 막기

  const application = {
    shop: document.getElementById("applyShop").value,
    category: document.getElementById("applyCategory").value,
    owner: document.getElementById("applyOwner").value,
    phone: document.getElementById("applyPhone").value,
    address: document.getElementById("applyAddress").value,
    date: new Date().toISOString(),
  };

  // 브라우저 저장소에 신청서 목록으로 저장 (실제 서비스라면 서버로 보냄)
  const list = JSON.parse(localStorage.getItem(APPLY_KEY) || "[]");
  list.push(application);
  localStorage.setItem(APPLY_KEY, JSON.stringify(list));

  document.getElementById("applyForm").reset();
  showToast(`${application.shop} 입점 신청이 접수됐어요. 2일 안에 연락드릴게요!`);
}

// ---------- 3. 이벤트 연결, 처음 계산 ----------
["calcOrders", "calcPrice", "calcDays"].forEach((id) => {
  document.getElementById(id).addEventListener("input", updateCalculator);
});
document.getElementById("applyForm").addEventListener("submit", submitApplication);

updateCalculator();
