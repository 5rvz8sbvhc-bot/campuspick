// =====================================================
// 고객 페이지(index.html) 동작
//   카페 데이터(cafes)는 data.js에,
//   여러 페이지가 같이 쓰는 함수(금액 표시, 주문 저장, 확인 창 등)는 common.js에 있음
// =====================================================

// =====================================================
// 1. 상태(현재 화면에 필요한 값) 저장 변수
// =====================================================
let selectedCategory = "전체";       // 선택한 카테고리
let cart = { cafeId: null, items: {} }; // 장바구니: 한 번에 한 카페만 주문 가능

// =====================================================
// 2. 자주 쓰는 작은 함수들
// =====================================================

// 거리(m)를 도보 시간(분)으로 바꿈 (사람은 1분에 약 70m 걸음)
function walkMinutes(distance) {
  return Math.max(1, Math.round(distance / 70));
}

// 메뉴 평균 가격
function averagePrice(cafe) {
  const total = cafe.menu.reduce((sum, item) => sum + item.price, 0);
  return Math.round(total / cafe.menu.length);
}

// 지금 영업 중인지 확인
function isOpen(cafe) {
  const hour = new Date().getHours();
  return hour >= cafe.open && hour < cafe.close;
}

// =====================================================
// 3. 카페 목록 그리기 (검색 + 카테고리 + 정렬 반영)
// =====================================================
function renderCafes() {
  const keyword = document.getElementById("searchInput").value.trim();
  const sortBy = document.getElementById("sortSelect").value;

  // (1) 조건에 맞는 카페만 고르기
  let list = cafes.filter((cafe) => {
    const categoryOk = selectedCategory === "전체" || cafe.category === selectedCategory;
    const keywordOk =
      keyword === "" ||
      cafe.name.includes(keyword) ||
      cafe.menu.some((item) => item.name.includes(keyword));
    return categoryOk && keywordOk;
  });

  // (2) 정렬하기
  if (sortBy === "distance") {
    list.sort((a, b) => a.distance - b.distance);
  } else if (sortBy === "rating") {
    list.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "price") {
    list.sort((a, b) => averagePrice(a) - averagePrice(b));
  }

  // (3) HTML 만들어서 넣기
  const grid = document.getElementById("cafeGrid");
  if (list.length === 0) {
    grid.innerHTML = '<p class="empty">조건에 맞는 카페가 없어요.</p>';
    return;
  }

  grid.innerHTML = list
    .map((cafe) => {
      // 그림 위에 올릴 표시: 왼쪽은 영업 상태, 오른쪽은 도보 시간
      const openChip = isOpen(cafe)
        ? '<span class="chip chip-open">● 영업 중</span>'
        : '<span class="chip chip-closed">영업 종료</span>';
      const badges = `
        <div class="art-badges">
          ${openChip}
          <span class="chip">🚶 ${walkMinutes(cafe.distance)}분</span>
        </div>`;
      const tags = cafe.tags.map((tag) => `<span class="badge">${tag}</span>`).join("");

      // 카드 전체를 누르면 메뉴 창이 열림
      return `
        <div class="cafe-card" onclick="openMenu(${cafe.id})">
          ${storefrontHtml(cafe, "", badges)}
          <div class="cafe-body">
            <div class="cafe-title">
              <h3>${cafe.name}</h3>
              <span class="rating">⭐ ${cafe.rating}</span>
            </div>
            <p class="cafe-meta">
              ${cafe.category} · ${cafe.open}:00 ~ ${cafe.close}:00 · 평균 ${won(averagePrice(cafe))}
            </p>
            <p class="cafe-desc">${cafe.desc}</p>
            <div class="tags">${tags}</div>
          </div>
        </div>`;
    })
    .join("");
}

// =====================================================
// 4. 카페 메뉴 창
// =====================================================
function openMenu(cafeId) {
  const cafe = findCafe(cafeId);
  // 메뉴마다 그림 카드 하나씩
  const cards = cafe.menu
    .map(
      (item, index) => `
      <div class="menu-card">
        ${menuArtHtml(item.name)}
        <div class="menu-card-body">
          <strong>${item.name}</strong>
          <span class="menu-price">${won(item.price)}</span>
          <button class="btn btn-primary btn-small" onclick="addToCart(${cafe.id}, ${index})">+ 담기</button>
        </div>
      </div>`
    )
    .join("");

  // 위에는 카페 외관 그림, 아래에는 메뉴 목록
  document.getElementById("menuContent").innerHTML = `
    ${storefrontHtml(cafe, "menu-cover")}
    <div class="menu-inner">
      <h2>${cafe.name}</h2>
      <p class="cafe-meta">⭐ ${cafe.rating} · ${cafe.category} · 정문에서 도보 ${walkMinutes(cafe.distance)}분 · ${cafe.open}:00 ~ ${cafe.close}:00</p>
      <p>${cafe.desc}</p>
      <div class="menu-list">${cards}</div>
      <button class="btn btn-primary btn-full" onclick="closeModal('menuModal'); openCart();">장바구니 보기</button>
    </div>
  `;
  openModal("menuModal");
}

// =====================================================
// 5. 장바구니
// =====================================================
function addToCart(cafeId, menuIndex) {
  // 다른 카페 메뉴가 이미 담겨 있으면 확인 창을 띄움
  if (cart.cafeId !== null && cart.cafeId !== cafeId) {
    askConfirm({
      icon: "🛒",
      title: "한 번에 한 카페만 담을 수 있어요",
      message:
        `장바구니에 <strong>${findCafe(cart.cafeId).name}</strong> 메뉴가 담겨 있어요.<br>` +
        `비우고 <strong>${findCafe(cafeId).name}</strong> 메뉴를 담을까요?`,
      okText: "비우고 담기",
      // "비우고 담기"를 누르면: 장바구니를 비운 뒤 다시 담기
      onOk: () => {
        cart = { cafeId: null, items: {} };
        addToCart(cafeId, menuIndex);
      },
    });
    return;
  }

  cart.cafeId = cafeId;
  cart.items[menuIndex] = (cart.items[menuIndex] || 0) + 1; // 수량 1 증가
  updateCartCount();
  showToast(findCafe(cafeId).menu[menuIndex].name + "을(를) 담았어요");
}

// 수량 변경 (+1 또는 -1)
function changeQty(menuIndex, change) {
  cart.items[menuIndex] += change;
  if (cart.items[menuIndex] <= 0) {
    delete cart.items[menuIndex];
  }
  if (Object.keys(cart.items).length === 0) {
    cart.cafeId = null;
  }
  updateCartCount();
  renderCart();
}

// 장바구니 총 개수와 총 금액 계산
function cartSummary() {
  let count = 0;
  let total = 0;
  if (cart.cafeId !== null) {
    const cafe = findCafe(cart.cafeId);
    for (const index in cart.items) {
      count += cart.items[index];
      total += cafe.menu[index].price * cart.items[index];
    }
  }
  return { count, total };
}

function updateCartCount() {
  document.getElementById("cartCount").textContent = cartSummary().count;
}

function renderCart() {
  const content = document.getElementById("cartContent");
  const form = document.getElementById("orderForm");

  if (cart.cafeId === null) {
    content.innerHTML = '<p class="empty">장바구니가 비어 있어요.<br>카페를 골라 메뉴를 담아 보세요.</p>';
    form.style.display = "none";
    return;
  }

  const cafe = findCafe(cart.cafeId);
  let rows = "";
  for (const index in cart.items) {
    const item = cafe.menu[index];
    const qty = cart.items[index];
    rows += `
      <div class="cart-row">
        ${menuArtHtml(item.name)}
        <div class="cart-row-info"><strong>${item.name}</strong><br><span class="menu-price">${won(item.price * qty)}</span></div>
        <div class="qty">
          <button onclick="changeQty(${index}, -1)">−</button>
          <span>${qty}</span>
          <button onclick="changeQty(${index}, 1)">+</button>
        </div>
      </div>`;
  }

  content.innerHTML = `
    <p class="cafe-meta">${cafe.emoji} ${cafe.name}에서 픽업</p>
    ${rows}
    <p class="cart-total"><span>합계</span><span>${won(cartSummary().total)}</span></p>
  `;
  form.style.display = "block";
  fillPickupTimes(cafe);
}

// 픽업 가능한 시간을 10분 단위로 만들기 (지금부터 15분 뒤 ~ 마감 30분 전)
function fillPickupTimes(cafe) {
  const select = document.getElementById("pickupTime");
  select.innerHTML = "";

  const time = new Date();
  time.setMinutes(time.getMinutes() + 15);
  time.setMinutes(Math.ceil(time.getMinutes() / 10) * 10, 0, 0); // 10분 단위로 올림

  // 아직 문 열기 전이면 오픈 시간부터
  const openTime = new Date();
  openTime.setHours(cafe.open, 0, 0, 0);
  if (time < openTime) time.setTime(openTime.getTime());

  const lastTime = new Date();
  lastTime.setHours(cafe.close, 0, 0, 0);
  lastTime.setMinutes(lastTime.getMinutes() - 30);

  while (time <= lastTime) {
    const label = time.getHours() + ":" + String(time.getMinutes()).padStart(2, "0");
    select.innerHTML += `<option value="${time.toISOString()}">오늘 ${label}</option>`;
    time.setMinutes(time.getMinutes() + 10);
  }

  if (select.options.length === 0) {
    select.innerHTML = '<option value="">오늘은 픽업 가능한 시간이 없어요</option>';
  }
}

function openCart() {
  renderCart();
  openModal("cartModal");
}

// =====================================================
// 6. 주문하기 (loadOrders, saveOrders는 common.js에 있음)
// =====================================================
function submitOrder(event) {
  event.preventDefault(); // 폼 제출 시 페이지가 새로고침되는 것을 막음

  const pickupTime = document.getElementById("pickupTime").value;
  if (pickupTime === "") {
    showToast("픽업 가능한 시간이 없어요");
    return;
  }

  const cafe = findCafe(cart.cafeId);
  const items = [];
  for (const index in cart.items) {
    items.push({ name: cafe.menu[index].name, qty: cart.items[index] });
  }

  const orders = loadOrders();
  const order = {
    number: "CP" + String(Date.now()).slice(-6), // 현재 시각으로 겹치지 않는 번호 만들기 (예: CP482913)
    cafeId: cafe.id,     // 사장님 페이지에서 우리 가게 주문만 골라 보기 위해 저장
    cafeName: cafe.name,
    status: "new",       // 처음에는 "접수 대기" → 사장님이 접수하면 바뀜
    orderedAt: new Date().toISOString(),
    items: items,
    total: cartSummary().total,
    name: document.getElementById("orderName").value,
    phone: document.getElementById("orderPhone").value,
    memo: document.getElementById("orderMemo").value,
    pickupTime: pickupTime,
  };

  orders.unshift(order); // 최신 주문을 맨 앞에
  saveOrders(orders);

  // 장바구니와 폼 초기화
  cart = { cafeId: null, items: {} };
  updateCartCount();
  document.getElementById("orderForm").reset();
  closeModal("cartModal");

  renderOrders();
  showToast(`주문 완료! 주문번호 ${order.number}`);
  document.getElementById("orders").scrollIntoView({ behavior: "smooth" });
}

function cancelOrder(number) {
  // 확인 창에서 "주문 취소"를 눌러야 실제로 지움
  askConfirm({
    icon: "🧾",
    title: "이 주문을 취소할까요?",
    message: `주문번호 <strong>${number}</strong> 주문이 목록에서 사라져요.`,
    okText: "주문 취소",
    onOk: () => {
      const orders = loadOrders().filter((order) => order.number !== number);
      saveOrders(orders);
      renderOrders();
      showToast("주문을 취소했어요");
    },
  });
}

function renderOrders() {
  const orders = loadOrders();
  const list = document.getElementById("orderList");

  if (orders.length === 0) {
    list.innerHTML = '<p class="empty">아직 주문 내역이 없어요.</p>';
    return;
  }

  list.innerHTML = orders
    .map((order) => {
      const itemText = order.items.map((item) => `${item.name} ${item.qty}개`).join(", ");
      const memo = order.memo ? ` · 요청: ${escapeHtml(order.memo)}` : "";
      // 사장님이 접수하기 전(접수 대기)이고 픽업 시간이 남아 있을 때만 취소 가능
      const canCancel = orderStatus(order) === "new" && new Date(order.pickupTime) > new Date();
      return `
        <div class="order-item">
          <div class="order-top">
            <span class="order-number">${order.number} · ${order.cafeName}</span>
            ${statusBadge(order)}
          </div>
          <p>${itemText}</p>
          <p class="cafe-meta">픽업 ${pickupText(order)} · ${won(order.total)} · ${escapeHtml(order.name)}${memo}</p>
          ${canCancel ? `<button class="btn btn-small" onclick="cancelOrder('${order.number}')">주문 취소</button>` : ""}
        </div>`;
    })
    .join("");
}

// =====================================================
// 7. 페이지가 열리면 실행되는 부분 (이벤트 연결)
// =====================================================

// 카테고리 버튼 클릭
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    renderCafes();
  });
});

// 검색어 입력, 정렬 변경
document.getElementById("searchInput").addEventListener("input", renderCafes);
document.getElementById("sortSelect").addEventListener("change", renderCafes);

// 장바구니 열기, 주문 제출
document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("orderForm").addEventListener("submit", submitOrder);

// 팝업 닫기 버튼(✕)과 바깥 어두운 부분 클릭 시 닫기
document.querySelectorAll(".modal-close").forEach((button) => {
  button.addEventListener("click", () => closeModal(button.dataset.close));
});
document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal(modal.id);
  });
});

// 다른 탭(사장님 주문 관리 페이지)에서 주문 상태를 바꾸면 내 주문 목록을 바로 새로 그림
window.addEventListener("storage", (event) => {
  if (event.key === ORDER_KEY) renderOrders();
});

// 메인 배너 오른쪽: 휴대폰 주문 → 픽업 장면 일러스트
function renderHeroVisual() {
  document.getElementById("heroVisual").innerHTML = heroScene();
}

// 처음 화면 그리기
document.getElementById("statCafes").textContent = cafes.length + "곳";
renderHeroVisual();
renderCafes();
renderOrders();
