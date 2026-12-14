// =====================================================
// 운영팀 입점 신청 관리 페이지(admin.html) 동작
//   1) 로그인: 관리자 비밀번호를 넣으면 신청 관리 화면으로
//   2) 신청 관리: 입점 안내 페이지에서 들어온 신청서를
//      신청 접수 → 담당자 검토 → 상담·계약 → 입점 완료 (또는 반려)로 처리
//   신청서는 common.js의 loadApplications(), saveApplications()로
//   입점 안내 페이지·고객센터 페이지와 같은 저장소를 씀
// =====================================================

// 과제용 데모 비밀번호
// 실제 서비스라면 비밀번호를 코드에 적지 않고 서버에서 확인해야 함
const ADMIN_PASSWORD = "admin";
const ADMIN_LOGIN_KEY = "campuspick_admin"; // 로그인 상태를 기억하는 이름 (sessionStorage)

let selectedStatus = "all"; // 지금 보고 있는 단계 탭
let lastCount = 0;          // 새 신청 알림을 위해 기억해 두는 신청서 수

// 단계 탭 목록: 전체 + 4단계 + 반려
const STATUS_TABS = [{ key: "all", label: "전체" }, ...APPLY_STEPS, APPLY_REJECTED];

// =====================================================
// 1. 로그인 / 로그아웃
// =====================================================
function login(event) {
  event.preventDefault(); // 폼 제출 시 페이지가 새로고침되는 것을 막음
  if (document.getElementById("loginPassword").value !== ADMIN_PASSWORD) {
    document.getElementById("loginError").textContent = "비밀번호가 맞지 않아요. (데모 비밀번호: admin)";
    return;
  }
  sessionStorage.setItem(ADMIN_LOGIN_KEY, "yes"); // 창을 닫기 전까지 로그인 유지
  document.getElementById("loginForm").reset();
  document.getElementById("loginError").textContent = "";
  showDashboard();
  showToast("운영팀으로 로그인했어요");
}

function logout() {
  sessionStorage.removeItem(ADMIN_LOGIN_KEY);
  document.getElementById("dashView").hidden = true;
  document.getElementById("loginView").hidden = false;
  document.getElementById("logoutBtn").hidden = true;
  showToast("로그아웃했어요");
}

function isLoggedIn() {
  return sessionStorage.getItem(ADMIN_LOGIN_KEY) === "yes";
}

function showDashboard() {
  document.getElementById("loginView").hidden = true;
  document.getElementById("dashView").hidden = false;
  document.getElementById("logoutBtn").hidden = false;
  lastCount = loadApplications().length;
  renderDashboard();
}

// =====================================================
// 2. 화면 그리기
// =====================================================

// 처리 순서: 새 신청 → 검토 → 상담 → (끝난 것: 입점 완료, 반려)
const STATUS_ORDER = ["received", "reviewing", "consulting", "approved", "rejected"];

function renderDashboard() {
  // 신청번호가 있는 신청서만 (아주 예전 형식의 신청서는 제외)
  const list = loadApplications().filter((app) => app.number);
  const count = (status) => list.filter((app) => applyStatus(app) === status).length;

  // (1) 요약 숫자
  document.getElementById("statTotal").textContent = list.length + "건";
  document.getElementById("statNew").textContent = count("received") + "건";
  document.getElementById("statProgress").textContent = count("reviewing") + count("consulting") + "건";
  document.getElementById("statApproved").textContent = count("approved") + "건";

  // (2) 단계 탭
  document.getElementById("statusTabs").innerHTML = STATUS_TABS.map((tab) => {
    const number = tab.key === "all" ? list.length : count(tab.key);
    const active = tab.key === selectedStatus ? "active" : "";
    return `<button class="filter ${active}" onclick="selectStatus('${tab.key}')">${tab.label} ${number}</button>`;
  }).join("");

  // (3) 신청서 목록: 처리할 단계가 앞쪽, 같은 단계는 먼저 신청한 순
  const box = document.getElementById("applicationList");
  if (list.length === 0) {
    box.innerHTML = `
      <div class="owner-empty">
        <p>아직 들어온 입점 신청이 없어요.</p>
        <p class="note-small">입점 안내 페이지에서 신청서를 내면 여기에 바로 나타나요.</p>
        <a href="partner.html#apply" target="_blank" class="btn btn-primary btn-small">입점 신청해 보기 ↗</a>
      </div>`;
    return;
  }

  const shown = list
    .filter((app) => selectedStatus === "all" || applyStatus(app) === selectedStatus)
    .sort((a, b) => {
      const diff = STATUS_ORDER.indexOf(applyStatus(a)) - STATUS_ORDER.indexOf(applyStatus(b));
      return diff !== 0 ? diff : new Date(a.date) - new Date(b.date);
    });

  box.innerHTML = shown.length === 0
    ? '<p class="empty">이 단계의 신청서가 없어요.</p>'
    : shown.map(applicationCardHtml).join("");
}

// 신청서 카드 한 장
function applicationCardHtml(app) {
  const status = applyStatus(app);
  const stepIndex = APPLY_STEPS.findIndex((step) => step.key === status);
  const nextStep = APPLY_STEPS[stepIndex + 1]; // 다음 단계 (입점 완료, 반려면 없음)

  // 처리 기록 (예: 신청 접수 12월 14일 19:05 → 담당자 검토 12월 14일 19:20)
  const history = (app.history || [{ status: "received", at: app.date }])
    .map((h) => `<li><b>${applyStatusLabel(h.status)}</b> ${dateTimeText(h.at)}</li>`)
    .join("");

  // 진행 중일 때만 버튼 표시: 반려 / 다음 단계로
  let actions = "";
  if (nextStep) {
    actions = `
      <button class="btn btn-ghost btn-small" onclick="rejectApplication('${app.number}')">반려</button>
      <button class="btn btn-primary btn-small" onclick="setApplyStatus('${app.number}', '${nextStep.key}')">${nextStep.label} →</button>`;
  }

  return `
    <div class="owner-order apply-card apply-${status}">
      <div class="owner-order-top">
        <div>
          <span class="pickup-time">${escapeHtml(app.shop)}</span>
          <span class="remain">${escapeHtml(app.category)}</span>
        </div>
        <span class="badge apply-badge-${status}">${applyStatusLabel(status)}</span>
      </div>
      <p class="cafe-meta">신청번호 ${app.number} · ${dateTimeText(app.date)} 신청 · 연락 예정 ${contactDueText(app)}까지</p>

      <dl class="apply-info">
        <dt>사장님</dt><dd>${escapeHtml(app.owner)}</dd>
        <dt>연락처</dt><dd>${escapeHtml(app.phone)}</dd>
        <dt>가게 위치</dt><dd>${escapeHtml(app.address || "적지 않음")}</dd>
      </dl>

      <!-- 담당자 안내 메모: 저장하면 사장님(신청자)이 고객센터 신청 현황에서 볼 수 있음 -->
      <label class="apply-memo-label" for="memo-${app.number}">💬 사장님께 보이는 안내 메모
        ${app.memoAt ? `<span>· ${dateTimeText(app.memoAt)} 저장</span>` : ""}</label>
      <div class="apply-memo">
        <input type="text" id="memo-${app.number}" value="${escapeHtml(app.memo || "").replace(/"/g, "&quot;")}" placeholder="예: 12월 16일 오후 2시에 가게로 방문 상담드릴게요">
        <button class="btn btn-ghost btn-small" onclick="saveMemo('${app.number}')">안내 저장</button>
      </div>

      <ul class="apply-history">${history}</ul>

      <div class="owner-order-bottom">
        <span class="note-small">${nextStep ? `다음 단계: ${nextStep.label}` : "처리 끝난 신청서예요."}</span>
        <div class="owner-actions">${actions}</div>
      </div>
    </div>`;
}

function selectStatus(key) {
  selectedStatus = key;
  renderDashboard();
}

// =====================================================
// 3. 신청서 처리
// =====================================================

// 신청서 하나를 찾아서 고친 뒤 저장
function updateApplication(number, change) {
  const list = loadApplications().map((app) => (app.number === number ? change(app) : app));
  saveApplications(list);
  lastCount = list.length;
  renderDashboard();
}

// 단계 바꾸기 (처리 기록도 함께 남김)
function setApplyStatus(number, status) {
  updateApplication(number, (app) => ({
    ...app,
    status: status,
    history: [...(app.history || [{ status: "received", at: app.date }]), { status, at: new Date().toISOString() }],
  }));
  showToast(`${applyStatusLabel(status)} 단계로 바꿨어요. 고객센터 신청 현황에도 바로 표시돼요.`);
}

// 반려는 되돌릴 수 없으니 한 번 더 물어봄
function rejectApplication(number) {
  const app = loadApplications().find((a) => a.number === number);
  askConfirm({
    icon: "🙅",
    title: "이 입점 신청을 반려할까요?",
    message: `<strong>${escapeHtml(app.shop)}</strong> (${number}) 신청이 사장님에게 <strong>반려</strong>로 표시돼요.`,
    okText: "반려하기",
    onOk: () => setApplyStatus(number, "rejected"),
  });
}

function saveMemo(number) {
  const memo = document.getElementById(`memo-${number}`).value.trim();
  // 저장한 시간도 함께 남김 (신청 현황에 "언제 남긴 안내인지" 표시)
  updateApplication(number, (app) => ({ ...app, memo: memo, memoAt: new Date().toISOString() }));
  showToast(memo ? "안내를 저장했어요. 사장님 신청 현황에 바로 보여요." : "안내 메모를 지웠어요");
}

// =====================================================
// 4. 페이지가 열리면 실행되는 부분
// =====================================================
document.getElementById("loginForm").addEventListener("submit", login);
document.getElementById("logoutBtn").addEventListener("click", logout);

// 확인 창 바깥 어두운 부분을 누르면 닫기
document.getElementById("confirmModal").addEventListener("click", (event) => {
  if (event.target.id === "confirmModal") answerConfirm(false);
});

// 다른 탭(입점 안내 페이지)에서 새 신청서가 들어오면 바로 새로 그림
window.addEventListener("storage", (event) => {
  if (event.key !== APPLY_KEY || !isLoggedIn()) return;
  const count = loadApplications().length;
  if (count > lastCount) showToast("🔔 새 입점 신청이 들어왔어요!");
  lastCount = count;
  renderDashboard();
});

// 처음 화면: 이미 로그인한 상태면 신청 관리 화면, 아니면 로그인 화면
if (isLoggedIn()) showDashboard();
