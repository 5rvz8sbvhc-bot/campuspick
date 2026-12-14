// =====================================================
// 사장님(파트너) 페이지 동작
// =====================================================

const COMMISSION_RATE = 0.03;     // 캠퍼스픽 수수료 3%
const DELIVERY_APP_RATE = 0.10;   // 비교용 배달앱 수수료 10% (가정)

// won(), showToast(), loadApplications(), saveApplications()는 common.js에 있음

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
    number: "AP" + String(Date.now()).slice(-6), // 신청번호 (예: AP482913)
    shop: document.getElementById("applyShop").value,
    category: document.getElementById("applyCategory").value,
    owner: document.getElementById("applyOwner").value,
    phone: document.getElementById("applyPhone").value,
    address: document.getElementById("applyAddress").value,
    date: new Date().toISOString(),
    status: "received", // 처음 단계: 신청 접수 → 운영팀 관리자 페이지(admin.html)에서 다음 단계로 바꿈
  };
  // 단계가 바뀐 기록 (언제 어떤 단계가 됐는지)
  application.history = [{ status: "received", at: application.date }];

  // 브라우저 저장소에 신청서 목록으로 저장 (실제 서비스라면 서버로 보냄)
  const list = loadApplications();
  list.push(application);
  saveApplications(list);

  document.getElementById("applyForm").reset();

  // 신청 완료 창: 신청번호와 연락 예정일, 신청 현황 페이지로 가는 버튼
  document.getElementById("doneShop").textContent = application.shop;
  document.getElementById("doneNumber").textContent = application.number;
  document.getElementById("doneDue").textContent = contactDueText(application);
  document.getElementById("doneStatusLink").href = `about.html?app=${application.number}#status`;
  openModal("applyDoneModal");
}

// ---------- 3. 이벤트 연결, 처음 계산 ----------
["calcOrders", "calcPrice", "calcDays"].forEach((id) => {
  document.getElementById(id).addEventListener("input", updateCalculator);
});
document.getElementById("applyForm").addEventListener("submit", submitApplication);

// 신청 완료 창: 닫기 버튼과 바깥 어두운 부분을 누르면 닫기
document.getElementById("doneClose").addEventListener("click", () => closeModal("applyDoneModal"));
document.getElementById("applyDoneModal").addEventListener("click", (event) => {
  if (event.target.id === "applyDoneModal") closeModal("applyDoneModal");
});

updateCalculator();
