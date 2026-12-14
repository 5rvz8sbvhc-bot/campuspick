// =====================================================
// 1. 카페 데이터
//    실제 서비스라면 서버(DB)에서 받아오지만,
//    이 프로젝트에서는 배열에 직접 적어 둔다. (모두 가상 카페)
// =====================================================
const cafes = [
  {
    id: 1, name: "오정 베이크하우스", category: "베이커리", emoji: "🥐", color: "#f6e3c6",
    distance: 250, rating: 4.7, open: 8, close: 21,
    desc: "매일 아침 직접 굽는 소금빵과 크루아상. 오전 수업 전 들르기 좋아요.",
    tags: ["당일 생산", "아침 할인"],
    menu: [
      { name: "소금빵", price: 2800 },
      { name: "크루아상", price: 3500 },
      { name: "초코 크루아상", price: 3900 },
      { name: "단팥빵", price: 2500 },
      { name: "크림빵", price: 2800 },
      { name: "베이글", price: 3200 },
      { name: "플레인 스콘", price: 3000 },
      { name: "마들렌", price: 2000 },
      { name: "아메리카노", price: 3000 },
      { name: "카페라떼", price: 3800 },
      { name: "밀크티", price: 4500 },
      { name: "우유", price: 1500 },
    ],
  },
  {
    id: 2, name: "한빛 커피랩", category: "커피", emoji: "☕", color: "#e8d7c3",
    distance: 400, rating: 4.8, open: 9, close: 23,
    desc: "원두를 직접 볶는 스페셜티 카페. 콘센트 많은 공부 좌석이 있어요.",
    tags: ["스페셜티", "공부하기 좋음"],
    menu: [
      { name: "핸드드립", price: 5000 },
      { name: "콜드브루", price: 4800 },
      { name: "아메리카노", price: 3500 },
      { name: "카페라떼", price: 4300 },
      { name: "바닐라라떼", price: 4800 },
      { name: "플랫화이트", price: 4500 },
      { name: "카푸치노", price: 4300 },
      { name: "아인슈페너", price: 5200 },
      { name: "마들렌", price: 2500 },
    ],
  },
  {
    id: 3, name: "캠퍼스 모닝", category: "커피", emoji: "🥤", color: "#dfeadf",
    distance: 120, rating: 4.3, open: 7, close: 20,
    desc: "정문 바로 앞 테이크아웃 전문점. 저렴한 가격으로 빠르게!",
    tags: ["가성비", "테이크아웃"],
    menu: [
      { name: "아메리카노", price: 1800 },
      { name: "아이스 아메리카노", price: 2000 },
      { name: "카페라떼", price: 2800 },
      { name: "바닐라라떼", price: 3300 },
      { name: "아이스티", price: 2500 },
      { name: "토스트", price: 3000 },
      { name: "에그 샌드위치", price: 3500 },
      { name: "우유", price: 1500 },
    ],
  },
  {
    id: 4, name: "달빛 디저트", category: "디저트", emoji: "🍰", color: "#f7dbe3",
    distance: 550, rating: 4.6, open: 11, close: 22,
    desc: "생크림 케이크와 시즌 타르트가 인기인 디저트 카페.",
    tags: ["케이크", "사진 맛집"],
    menu: [
      { name: "딸기 생크림 케이크", price: 6500 },
      { name: "초코 케이크", price: 6500 },
      { name: "치즈케이크", price: 6000 },
      { name: "티라미수", price: 6000 },
      { name: "레몬 타르트", price: 5500 },
      { name: "마카롱", price: 2500 },
      { name: "마들렌", price: 2200 },
      { name: "아메리카노", price: 4000 },
      { name: "카페라떼", price: 4500 },
      { name: "말차라떼", price: 5000 },
      { name: "얼그레이", price: 4500 },
    ],
  },
  {
    id: 5, name: "그린보울 브런치", category: "브런치", emoji: "🥗", color: "#e2f0d9",
    distance: 650, rating: 4.5, open: 10, close: 20,
    desc: "샐러드와 샌드위치로 가볍게 먹는 점심. 공강 시간 식사로 추천해요.",
    tags: ["건강식", "점심 세트"],
    menu: [
      { name: "닭가슴살 샐러드", price: 7900 },
      { name: "연어 샐러드", price: 9500 },
      { name: "아보카도 토스트", price: 8500 },
      { name: "프렌치토스트", price: 7500 },
      { name: "에그 샌드위치", price: 5900 },
      { name: "햄치즈 샌드위치", price: 6500 },
      { name: "그릭요거트볼", price: 6500 },
      { name: "오렌지 주스", price: 5000 },
      { name: "아메리카노", price: 3500 },
      { name: "카페라떼", price: 4000 },
    ],
  },
  {
    id: 6, name: "오정공방 티하우스", category: "티", emoji: "🍵", color: "#e6eedc",
    distance: 700, rating: 4.4, open: 11, close: 21,
    desc: "블렌딩 차와 전통 다과를 파는 조용한 찻집.",
    tags: ["조용함", "디카페인"],
    menu: [
      { name: "얼그레이", price: 4500 },
      { name: "캐모마일", price: 4500 },
      { name: "유자차", price: 4800 },
      { name: "쌍화차", price: 5500 },
      { name: "대추차", price: 5500 },
      { name: "약과 세트", price: 4000 },
      { name: "인절미 떡", price: 3500 },
    ],
  },
  {
    id: 7, name: "도서관옆 라떼", category: "커피", emoji: "📚", color: "#e3e1f2",
    distance: 300, rating: 4.5, open: 10, close: 24,
    desc: "자정까지 여는 늦은 시간 카페. 시험 기간 필수 코스.",
    tags: ["심야 영업", "시험기간 할인"],
    menu: [
      { name: "아메리카노", price: 2500 },
      { name: "아이스 아메리카노", price: 2800 },
      { name: "카페라떼", price: 3300 },
      { name: "바닐라라떼", price: 3800 },
      { name: "콜드브루", price: 4000 },
      { name: "아인슈페너", price: 4500 },
      { name: "초코라떼", price: 3800 },
      { name: "에너지 샷 추가", price: 500 },
      { name: "베이글", price: 3000 },
      { name: "초코칩 쿠키", price: 2000 },
    ],
  },
  {
    id: 8, name: "메이플 와플", category: "디저트", emoji: "🧇", color: "#f9e6c9",
    distance: 450, rating: 4.2, open: 12, close: 21,
    desc: "바삭한 크로플과 와플 전문점. 친구와 나눠 먹기 좋아요.",
    tags: ["크로플", "세트 할인"],
    menu: [
      { name: "플레인 크로플", price: 3500 },
      { name: "아이스크림 크로플", price: 5000 },
      { name: "아이스크림 와플", price: 5500 },
      { name: "초코 와플", price: 5000 },
      { name: "딸기 와플", price: 6000 },
      { name: "아메리카노", price: 2800 },
      { name: "초코라떼", price: 4000 },
      { name: "딸기 스무디", price: 4800 },
      { name: "우유", price: 1500 },
    ],
  },
  {
    id: 9, name: "브레드앤밀", category: "베이커리", emoji: "🍞", color: "#f1e2cf",
    distance: 800, rating: 4.6, open: 8, close: 20,
    desc: "통밀빵과 샌드위치를 파는 동네 빵집. 단체 주문도 가능해요.",
    tags: ["단체 주문", "통밀빵"],
    menu: [
      { name: "통밀 식빵", price: 5000 },
      { name: "우유 식빵", price: 4500 },
      { name: "바게트", price: 4000 },
      { name: "소금빵", price: 2800 },
      { name: "단팥빵", price: 2500 },
      { name: "크림빵", price: 2800 },
      { name: "베이글", price: 3200 },
      { name: "햄치즈 샌드위치", price: 5500 },
      { name: "에그 샌드위치", price: 5000 },
      { name: "아메리카노", price: 3000 },
      { name: "카페라떼", price: 3800 },
      { name: "우유", price: 1500 },
    ],
  },
  {
    id: 10, name: "스노우 빙수", category: "디저트", emoji: "🍧", color: "#dcecf5",
    distance: 600, rating: 4.3, open: 12, close: 22,
    desc: "1인 빙수와 과일 스무디가 있는 디저트 카페.",
    tags: ["1인 빙수", "스무디"],
    menu: [
      { name: "1인 우유빙수", price: 5900 },
      { name: "1인 망고빙수", price: 7500 },
      { name: "1인 팥빙수", price: 6500 },
      { name: "망고 스무디", price: 4800 },
      { name: "딸기 스무디", price: 4800 },
      { name: "블루베리 스무디", price: 4800 },
      { name: "그릭요거트볼", price: 6000 },
      { name: "아메리카노", price: 3000 },
    ],
  },
];

// =====================================================
// 2. 상태(현재 화면에 필요한 값) 저장 변수
// =====================================================
let selectedCategory = "전체";       // 선택한 카테고리
let cart = { cafeId: null, items: {} }; // 장바구니: 한 번에 한 카페만 주문 가능
const ORDER_KEY = "campuspick_orders";  // 브라우저 저장소(localStorage) 이름

// =====================================================
// 3. 자주 쓰는 작은 함수들
// =====================================================

// won(), showToast()는 두 페이지가 같이 쓰므로 common.js에 있음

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

// id로 카페 찾기
function findCafe(id) {
  return cafes.find((cafe) => cafe.id === id);
}

// 사용자가 입력한 글자에 HTML 태그가 들어가도 그대로 글자로 보이게 처리
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}


// 팝업 창 열기 / 닫기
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
// 4. 카페 목록 그리기 (검색 + 카테고리 + 정렬 반영)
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
// 5. 카페 메뉴 창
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
// 6. 장바구니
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
// 7. 주문하기 (localStorage에 저장)
// =====================================================
function loadOrders() {
  return JSON.parse(localStorage.getItem(ORDER_KEY) || "[]");
}

function saveOrders(orders) {
  localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
}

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
    cafeName: cafe.name,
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
      const time = new Date(order.pickupTime);
      const timeText = `${time.getMonth() + 1}/${time.getDate()} ${time.getHours()}:${String(time.getMinutes()).padStart(2, "0")}`;
      const upcoming = time > new Date();
      const itemText = order.items.map((item) => `${item.name} ${item.qty}개`).join(", ");
      const memo = order.memo ? ` · 요청: ${escapeHtml(order.memo)}` : "";
      return `
        <div class="order-item">
          <div class="order-top">
            <span class="order-number">${order.number} · ${order.cafeName}</span>
            <span class="badge ${upcoming ? "" : "badge-closed"}">${upcoming ? "픽업 예정" : "픽업 시간 지남"}</span>
          </div>
          <p>${itemText}</p>
          <p class="cafe-meta">픽업 ${timeText} · ${won(order.total)} · ${escapeHtml(order.name)}${memo}</p>
          ${upcoming ? `<button class="btn btn-small" onclick="cancelOrder('${order.number}')">주문 취소</button>` : ""}
        </div>`;
    })
    .join("");
}

// =====================================================
// 8. 페이지가 열리면 실행되는 부분 (이벤트 연결)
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

// 메인 배너 오른쪽: 휴대폰 주문 → 픽업 장면 일러스트
function renderHeroVisual() {
  document.getElementById("heroVisual").innerHTML = heroScene();
}

// 처음 화면 그리기
document.getElementById("statCafes").textContent = cafes.length + "곳";
renderHeroVisual();
renderCafes();
renderOrders();
