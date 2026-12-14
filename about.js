// =====================================================
// 고객센터 페이지(about.html) 동작
//   입점 신청 현황 확인: 신청번호 + 연락처가 맞으면 진행 단계를 보여 줌
//   신청서는 입점 안내 페이지(partner.js)가 저장한 것을 common.js의 loadApplications()로 읽음
// =====================================================

// 연락처 비교할 때 "010-1234-5678"과 "01012345678"을 같은 번호로 보기 위해 숫자만 남김
function onlyDigits(text) {
  return text.replace(/\D/g, "");
}

// ---------- 1. 신청 현황 조회 ----------
function lookupStatus(event) {
  event.preventDefault(); // 폼 제출 시 페이지가 새로고침되는 것을 막음
  const number = document.getElementById("statusNumber").value.trim().toUpperCase();
  const phone = onlyDigits(document.getElementById("statusPhone").value);

  const application = loadApplications().find(
    (app) => app.number === number && onlyDigits(app.phone) === phone
  );

  if (!application) {
    document.getElementById("statusError").textContent =
      "신청번호나 연락처가 맞지 않아요. 신청할 때 받은 번호를 다시 확인해 주세요.";
    document.getElementById("statusResult").innerHTML = "";
    return;
  }

  document.getElementById("statusError").textContent = "";
  showResult(application);
}

// ---------- 2. 조회 결과 그리기 ----------
function showResult(application) {
  // 예전에 저장된 신청서에는 단계가 없으므로 "신청 접수"로 봄
  const status = applyStatus(application);
  const rejected = status === APPLY_REJECTED.key;
  const history = application.history || [{ status: "received", at: application.date }];
  const date = new Date(application.date);

  // 각 단계가 언제 처리됐는지 (운영팀 관리자 페이지에서 남긴 기록)
  const doneAt = (key) => {
    const record = history.find((h) => h.status === key);
    return record ? ` · ${dateTimeText(record.at)}` : "";
  };

  // 지금 단계 번호 (반려면 반려되기 직전 단계)
  let current = APPLY_STEPS.findIndex((step) => step.key === status);
  if (rejected) {
    const before = history.filter((h) => h.status !== APPLY_REJECTED.key).pop();
    current = APPLY_STEPS.findIndex((step) => step.key === (before ? before.status : "received"));
  }

  // 단계 표시: 지난 단계는 done, 지금 단계는 now (입점 완료는 끝난 단계라 done)
  const steps = APPLY_STEPS.map((step, index) => {
    const finished = index < current || (status === "approved" && index === current) || (rejected && index === current);
    const state = finished ? "done" : index === current ? "now" : "";
    return `
      <li class="timeline-step ${state}">
        <span class="timeline-dot">${finished ? "✓" : index + 1}</span>
        <div>
          <strong>${step.label}<span class="timeline-date">${index <= current ? doneAt(step.key) : ""}</span></strong>
          <p>${step.desc}</p>
        </div>
      </li>`;
  }).join("");

  // 아래 안내 문장: 단계에 따라 다르게
  let next;
  if (rejected) {
    next = `🙏 아쉽게도 이번 입점 신청은 <strong>반려</strong>됐어요 (${dateTimeText(history[history.length - 1].at)}).
      자세한 이유는 <a href="#contact">입점 문의</a>로 연락 주시면 안내해 드려요.`;
  } else if (status === "approved") {
    next = `🎉 입점이 완료됐어요! <a href="owner.html">사장님 주문 관리</a>에 로그인해서 주문을 받아 보세요.`;
  } else if (status === "received") {
    next = `📞 담당자가 <strong>${contactDueText(application)}</strong>까지
      ${escapeHtml(application.owner)} 사장님 연락처로 연락드려요.
      급한 문의는 <a href="#contact">입점 문의</a>로 연락 주세요.`;
  } else {
    next = `📞 담당자가 ${escapeHtml(application.owner)} 사장님 연락처로 진행 상황을 안내해 드리고 있어요.
      궁금한 점은 <a href="#contact">입점 문의</a>로 연락 주세요.`;
  }

  // 운영팀 담당자가 남긴 안내 메모 (관리자 페이지에서 저장한 것)
  const memoHtml = application.memo
    ? `<div class="status-memo">
        <strong>💬 담당자 안내</strong>
        ${application.memoAt ? `<span class="cafe-meta">${dateTimeText(application.memoAt)}</span>` : ""}
        <p>${escapeHtml(application.memo)}</p>
      </div>`
    : "";

  document.getElementById("statusResult").innerHTML = `
    <div class="status-result${rejected ? " is-rejected" : ""}">
      <div class="status-result-head">
        <div>
          <span class="badge apply-badge-${status}">${applyStatusLabel(status)}</span>
          <h3>${escapeHtml(application.shop)}</h3>
          <p class="cafe-meta">신청번호 ${application.number} · ${escapeHtml(application.category)} ·
            ${date.getMonth() + 1}월 ${date.getDate()}일 신청</p>
        </div>
      </div>
      ${memoHtml}
      <ol class="timeline">${steps}</ol>
      <p class="status-next">${next}</p>
    </div>`;

  document.getElementById("statusResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ---------- 3. 이 브라우저에서 낸 신청 목록 (시연용 바로가기) ----------
function renderMyApplications() {
  const list = loadApplications().filter((app) => app.number); // 신청번호가 있는 것만
  const box = document.getElementById("myApplications");
  if (list.length === 0) {
    box.innerHTML = `<p class="note-small my-apps-empty">아직 이 브라우저에서 낸 입점 신청이 없어요.
      <a href="partner.html#apply">입점 신청하러 가기 →</a></p>`;
    return;
  }
  box.innerHTML = `
    <p class="my-apps-title">이 브라우저에서 낸 신청</p>
    ${list
      .slice()
      .reverse()
      .map(
        (app) => `
        <button class="my-app" onclick="fillLookup('${app.number}')">
          <span>${escapeHtml(app.shop)}</span>
          <span class="cafe-meta">${app.number}</span>
        </button>`
      )
      .join("")}`;
}

// 목록에서 신청서를 누르면 신청번호를 칸에 넣고 연락처 칸으로 이동
function fillLookup(number) {
  document.getElementById("statusNumber").value = number;
  document.getElementById("statusPhone").focus();
}

// ---------- 4. 페이지가 열리면 실행되는 부분 ----------
document.getElementById("statusForm").addEventListener("submit", lookupStatus);
renderMyApplications();

// 신청 완료 창에서 "신청 현황 보기"로 오면 주소의 신청번호(?app=AP...)를 칸에 미리 넣어 둠
const appFromUrl = new URLSearchParams(location.search).get("app");
if (appFromUrl) {
  document.getElementById("statusNumber").value = appFromUrl;
  document.getElementById("statusPhone").focus();
}
