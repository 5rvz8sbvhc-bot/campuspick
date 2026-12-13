// =====================================================
// 일러스트 그리기 (SVG)
// 사진 대신 코드로 그림을 그린다.
// SVG는 도형(원, 사각형, 선)을 좌표로 적어서 그림을 만드는 방식이다.
// 비슷한 그림(컵, 유리잔, 빵 등)은 함수 하나로 만들고 색만 바꿔서 재사용한다.
// =====================================================

// SVG 틀: viewBox는 그림의 좌표 범위 (가로 200, 세로 160)
// fill이 true면 칸을 꽉 채우고 넘치는 부분은 잘라냄 (가게 그림용)
function svg(content, viewBox = "0 0 200 160", fill = false) {
  const ratio = fill ? 'preserveAspectRatio="xMidYMid slice"' : "";
  return `<svg viewBox="${viewBox}" ${ratio} xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
}

// 점 여러 개 찍기 (토핑, 깨, 소금 등)
function dots(list, color, r = 3) {
  return list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`).join("");
}

// ---------- 1. 따뜻한 음료 컵 ----------
// liquid: 음료 색 / art: 라떼아트 / cream: 크림 / small: 작은 잔 / dripper: 드리퍼 / toppings: 위에 뜬 재료
function hotCup(o) {
  const outline = "#e2d6c9";
  let top = "";
  if (o.cream) {
    top = `<path d="M48 64 Q100 14 152 64 Z" fill="#fffaf1" stroke="${outline}" stroke-width="2"/>
           ${dots([[85, 45], [104, 38], [120, 50], [96, 55]], "#7a4a2a", 2.5)}`;
  } else {
    top = `<ellipse cx="100" cy="64" rx="54" ry="10" fill="${o.liquid}"/>`;
    if (o.crema) top += `<ellipse cx="100" cy="64" rx="44" ry="7" fill="${o.crema}"/>`;
    if (o.art) {
      top += `<path d="M100 70 C88 58 82 66 90 69 L100 73 L110 69 C118 66 112 58 100 70 Z" fill="#fff" opacity="0.95"/>`;
    }
    if (o.toppings) top += o.toppings;
  }

  // 김(스팀): 크림이나 드리퍼가 없을 때만
  const steam = o.cream || o.dripper ? "" : `
    <path d="M78 46 q-8 -10 0 -18 q8 -8 0 -18" fill="none" stroke="#d8ccbf" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    <path d="M100 42 q-8 -10 0 -18 q8 -8 0 -18" fill="none" stroke="#d8ccbf" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    <path d="M122 46 q-8 -10 0 -18 q8 -8 0 -18" fill="none" stroke="#d8ccbf" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`;

  const dripper = o.dripper ? `
    <path d="M66 22 L134 22 L114 60 L86 60 Z" fill="#f7f4f0" stroke="${outline}" stroke-width="2"/>
    <rect x="60" y="16" width="80" height="8" rx="4" fill="#ffffff" stroke="${outline}" stroke-width="2"/>
    <path d="M100 60 L100 66" stroke="${o.liquid}" stroke-width="3"/>` : "";

  const cup = `
    <ellipse cx="100" cy="134" rx="72" ry="12" fill="#ffffff" stroke="${outline}" stroke-width="2"/>
    <path d="M150 78 q30 -2 26 24 q-4 20 -30 18" fill="none" stroke="${outline}" stroke-width="12"/>
    <path d="M150 78 q30 -2 26 24 q-4 20 -30 18" fill="none" stroke="#ffffff" stroke-width="6"/>
    <path d="M46 64 L154 64 Q150 130 100 130 Q50 130 46 64 Z" fill="#ffffff" stroke="${outline}" stroke-width="2"/>
    ${top}
    <ellipse cx="100" cy="64" rx="54" ry="10" fill="none" stroke="${outline}" stroke-width="2"/>
    <path d="M58 82 Q62 112 84 122" fill="none" stroke="#f1ebe4" stroke-width="5" stroke-linecap="round"/>`;

  const body = o.small
    ? `<g transform="translate(30 42) scale(0.7)">${cup}</g>`
    : cup + steam + dripper;
  return svg(body);
}

// ---------- 2. 차가운 음료 유리잔 ----------
// liquid: 음료 색 / top: 위층 색(라떼처럼 두 층) / ice: 얼음 / straw: 빨대 색 / garnish: 장식
function icedGlass(o) {
  const ice = o.ice === false ? "" : `
    <rect x="80" y="56" width="20" height="20" rx="4" fill="#ffffff" opacity="0.55" transform="rotate(-12 90 66)"/>
    <rect x="104" y="64" width="20" height="20" rx="4" fill="#ffffff" opacity="0.55" transform="rotate(10 114 74)"/>
    <rect x="88" y="84" width="20" height="20" rx="4" fill="#ffffff" opacity="0.45" transform="rotate(6 98 94)"/>`;
  const topLayer = o.top ? `<path d="M68 46 L132 46 L130 78 L70 78 Z" fill="${o.top}"/>` : "";
  const straw = o.straw ? `<rect x="108" y="2" width="9" height="96" rx="4" fill="${o.straw}" transform="rotate(14 112 50)"/>` : "";
  return svg(`
    <ellipse cx="100" cy="148" rx="40" ry="6" fill="#000000" opacity="0.06"/>
    ${straw}
    <path d="M64 18 L136 18 L127 146 L73 146 Z" fill="#ffffff" opacity="0.6" stroke="#d9d0c7" stroke-width="2"/>
    <path d="M68 46 L132 46 L127 146 L73 146 Z" fill="${o.liquid}"/>
    ${topLayer}
    ${ice}
    ${o.garnish || ""}
    <path d="M76 30 L82 136" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
  `);
}

// 유리잔 장식: 레몬 조각, 딸기, 망고
const lemonSlice = `<circle cx="134" cy="26" r="16" fill="#f7dc4f" stroke="#e5b90f" stroke-width="3"/>
  <path d="M134 12 L134 40 M120 26 L148 26 M124 16 L144 36 M144 16 L124 36" stroke="#fff6c2" stroke-width="2"/>`;
const strawberryTop = `<path d="M128 14 C116 14 116 32 132 44 C148 32 148 14 136 14 Z" fill="#e8434f"/>
  <path d="M124 14 L132 8 L140 14 L132 18 Z" fill="#5aa04a"/>${dots([[128, 24], [136, 26], [132, 34]], "#ffd7a8", 1.6)}`;
const mangoTop = `<rect x="120" y="12" width="24" height="24" rx="5" fill="#ffb627" stroke="#f08c00" stroke-width="2" transform="rotate(12 132 24)"/>`;
const whip = `<path d="M68 46 Q70 24 88 30 Q96 14 112 26 Q128 20 132 46 Z" fill="#fffdf8" stroke="#eee4d8" stroke-width="2"/>`;

// ---------- 3. 빵 ----------
function croissant() {
  return svg(`
    <ellipse cx="100" cy="132" rx="74" ry="9" fill="#000000" opacity="0.06"/>
    <ellipse cx="44" cy="108" rx="14" ry="22" fill="#d38b3f" transform="rotate(-58 44 108)"/>
    <ellipse cx="156" cy="108" rx="14" ry="22" fill="#d38b3f" transform="rotate(58 156 108)"/>
    <ellipse cx="68" cy="94" rx="20" ry="32" fill="#e09d4f" transform="rotate(-34 68 94)"/>
    <ellipse cx="132" cy="94" rx="20" ry="32" fill="#e09d4f" transform="rotate(34 132 94)"/>
    <ellipse cx="100" cy="86" rx="26" ry="40" fill="#eaae5f"/>
    <path d="M88 60 Q100 54 112 60 M84 84 Q100 76 116 84 M86 106 Q100 100 114 106" fill="none" stroke="#c4802f" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="92" cy="70" rx="6" ry="14" fill="#f6cf8f" opacity="0.7"/>
  `);
}

function saltBread() {
  return svg(`
    <ellipse cx="100" cy="130" rx="70" ry="9" fill="#000000" opacity="0.06"/>
    <path d="M36 118 Q30 66 100 60 Q170 66 164 118 Z" fill="#e3a659"/>
    <path d="M52 110 Q60 76 100 72 M70 116 Q78 88 120 82 M100 118 Q108 98 146 96" fill="none" stroke="#c9873c" stroke-width="4" stroke-linecap="round"/>
    <path d="M44 116 L156 116" stroke="#c9873c" stroke-width="5" stroke-linecap="round"/>
    ${dots([[70, 76], [90, 68], [112, 70], [132, 80], [82, 90], [120, 94], [146, 104], [60, 98]], "#ffffff", 2.6)}
  `);
}

function anpan() {
  return svg(`
    <ellipse cx="100" cy="134" rx="66" ry="9" fill="#000000" opacity="0.06"/>
    <ellipse cx="100" cy="90" rx="62" ry="44" fill="#c67532"/>
    <ellipse cx="88" cy="74" rx="34" ry="18" fill="#dd9450" opacity="0.8"/>
    <circle cx="100" cy="66" r="9" fill="#f5e6cf"/>
    ${dots([[97, 64], [103, 66], [99, 69]], "#2b2018", 1.8)}
  `);
}

function loaf() {
  return svg(`
    <ellipse cx="100" cy="138" rx="80" ry="8" fill="#000000" opacity="0.06"/>
    <path d="M80 132 L80 72 Q80 44 112 44 L140 44 Q172 44 172 72 L172 132 Z" fill="#9b6236"/>
    <path d="M60 134 L60 78 Q60 54 88 54 L104 54 Q132 54 132 78 L132 134 Z" fill="#d9b483" stroke="#8a552c" stroke-width="7"/>
    <path d="M34 134 L34 84 Q34 62 58 62 L70 62 Q94 62 94 84 L94 134 Z" fill="#dcba8b" stroke="#8a552c" stroke-width="7"/>
    ${dots([[50, 90], [66, 104], [56, 120], [78, 92], [74, 118], [100, 84], [112, 102], [104, 120]], "#9c7148", 2.2)}
  `);
}

// ---------- 4. 디저트 ----------
function cakeSlice() {
  return svg(`
    <ellipse cx="100" cy="140" rx="78" ry="10" fill="#ffffff" stroke="#ece2d7" stroke-width="2"/>
    <path d="M40 66 L120 48 L162 62 L82 82 Z" fill="#ffffff" stroke="#efe6dc" stroke-width="2"/>
    <path d="M82 82 L162 62 L162 120 L82 138 Z" fill="#f6e3b8"/>
    <path d="M40 66 L82 82 L82 138 L40 122 Z" fill="#f2d79e"/>
    <path d="M40 92 L82 106 L162 88 M40 78 L82 92 L162 74" fill="none" stroke="#ffffff" stroke-width="7"/>
    ${dots([[52, 96], [66, 101], [98, 101], [120, 96], [144, 91]], "#e8434f", 4)}
    <path d="M92 44 C78 44 78 64 98 74 C118 64 118 44 104 44 Z" fill="#e8434f"/>
    <path d="M90 44 L98 36 L106 44 L98 48 Z" fill="#5aa04a"/>
    ${dots([[94, 54], [102, 56], [98, 64]], "#ffd7a8", 1.6)}
  `);
}

function lemonTart() {
  return svg(`
    <ellipse cx="100" cy="128" rx="86" ry="18" fill="#ffffff" stroke="#ece2d7" stroke-width="2"/>
    <path d="M36 92 L36 108 Q100 136 164 108 L164 92 Z" fill="#cf9650"/>
    <ellipse cx="100" cy="92" rx="64" ry="24" fill="#dca865"/>
    <ellipse cx="100" cy="92" rx="54" ry="19" fill="#f7d94c"/>
    <circle cx="100" cy="88" r="12" fill="#fbe98a" stroke="#e8c11c" stroke-width="2"/>
    <path d="M100 76 L100 100 M88 88 L112 88" stroke="#fff6c2" stroke-width="2"/>
    ${dots([[70, 90], [80, 98], [126, 96], [132, 86], [114, 102]], "#ffffff", 1.8)}
  `);
}

function waffle(withIceCream) {
  let cells = "";
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      cells += `<rect x="${58 + c * 22}" y="${42 + r * 22}" width="16" height="16" rx="3" fill="#c98535"/>`;
    }
  }
  const iceCream = withIceCream ? `
    <path d="M100 78 Q96 50 122 46 Q148 50 144 78 Q122 86 100 78 Z" fill="#fff5df"/>
    <path d="M104 76 q2 12 8 6 q4 10 10 2 q6 8 10 0 q4 6 8 -6" fill="#fff5df"/>
    <path d="M70 60 q20 10 40 -2 M66 98 q30 14 70 0" fill="none" stroke="#8a4a1f" stroke-width="4" stroke-linecap="round"/>` : "";
  return svg(`
    <ellipse cx="100" cy="140" rx="74" ry="10" fill="#ffffff" stroke="#ece2d7" stroke-width="2"/>
    <rect x="50" y="34" width="100" height="100" rx="14" fill="#e3a55a"/>
    ${cells}
    ${iceCream}
  `);
}

function croffle() {
  let lines = "";
  for (let i = -60; i < 200; i += 18) {
    lines += `<path d="M${i} 30 L${i + 100} 140" stroke="#c07a2e" stroke-width="4"/>`;
    lines += `<path d="M${i + 100} 30 L${i} 140" stroke="#c07a2e" stroke-width="4"/>`;
  }
  return svg(`
    <defs><clipPath id="croffleClip"><path d="M34 112 Q30 50 100 44 Q170 50 166 112 Q100 128 34 112 Z"/></clipPath></defs>
    <ellipse cx="100" cy="132" rx="74" ry="9" fill="#000000" opacity="0.06"/>
    <path d="M34 112 Q30 50 100 44 Q170 50 166 112 Q100 128 34 112 Z" fill="#dc9a4b"/>
    <g clip-path="url(#croffleClip)">${lines}</g>
    ${dots([[64, 76], [84, 64], [110, 62], [132, 74], [96, 90], [140, 96], [70, 100]], "#ffffff", 2.4)}
  `);
}

function bingsu() {
  return svg(`
    <ellipse cx="100" cy="146" rx="60" ry="7" fill="#000000" opacity="0.06"/>
    <path d="M82 128 L118 128 L124 144 L76 144 Z" fill="#e8f1f5" stroke="#cfdde4" stroke-width="2"/>
    <path d="M36 88 L164 88 Q158 130 100 130 Q42 130 36 88 Z" fill="#eaf4f8" stroke="#cfdde4" stroke-width="2"/>
    <path d="M44 90 Q48 30 100 22 Q152 30 156 90 Z" fill="#ffffff" stroke="#eef0f2" stroke-width="2"/>
    <path d="M70 50 q10 10 20 0 q10 12 22 0 q10 10 20 2" fill="none" stroke="#f3e3c4" stroke-width="5" stroke-linecap="round"/>
    <rect x="80" y="30" width="14" height="14" rx="3" fill="#f6f1e6" stroke="#e3d9c7" stroke-width="2"/>
    <rect x="104" y="28" width="14" height="14" rx="3" fill="#f6f1e6" stroke="#e3d9c7" stroke-width="2"/>
    ${dots([[66, 72], [86, 66], [118, 68], [136, 76], [100, 80]], "#e9e0d2", 2.5)}
  `);
}

function yakgwa() {
  let petals = "";
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    petals += `<circle cx="${100 + Math.cos(a) * 34}" cy="${84 + Math.sin(a) * 30}" r="18" fill="#b8692b"/>`;
  }
  return svg(`
    <ellipse cx="100" cy="132" rx="82" ry="16" fill="#ffffff" stroke="#ece2d7" stroke-width="2"/>
    ${petals}
    <ellipse cx="100" cy="84" rx="40" ry="35" fill="#c97b34"/>
    <ellipse cx="92" cy="74" rx="20" ry="12" fill="#de9b52" opacity="0.7"/>
    <ellipse cx="96" cy="84" rx="4" ry="6" fill="#f7ecd6"/>
    <ellipse cx="106" cy="86" rx="4" ry="6" fill="#f7ecd6"/>
  `);
}

// ---------- 5. 샌드위치·토스트 (자른 단면) ----------
// bread: 빵 색 / crust: 테두리 색 / fillings: 속재료 [색, 두께] 목록
function sandwich(o) {
  let y = 70;
  let layers = "";
  o.fillings.forEach(([color, height]) => {
    layers += `<rect x="42" y="${y}" width="116" height="${height}" fill="${color}"/>`;
    y += height;
  });
  const bottomTop = y;
  return svg(`
    <ellipse cx="100" cy="140" rx="74" ry="8" fill="#000000" opacity="0.06"/>
    <rect x="36" y="34" width="128" height="104" rx="16" fill="${o.crust}"/>
    <rect x="42" y="40" width="116" height="30" rx="10" fill="${o.bread}"/>
    ${layers}
    <rect x="42" y="${bottomTop}" width="116" height="${132 - bottomTop}" rx="10" fill="${o.bread}"/>
    ${o.extra || ""}
  `);
}

// ---------- 6. 그릇 요리 (샐러드, 요거트) ----------
function bowl(o) {
  return svg(`
    <ellipse cx="100" cy="142" rx="56" ry="7" fill="#000000" opacity="0.06"/>
    <path d="M30 82 L170 82 Q164 140 100 140 Q36 140 30 82 Z" fill="${o.bowl}"/>
    <ellipse cx="100" cy="82" rx="70" ry="16" fill="${o.base}"/>
    ${o.items}
    <path d="M44 96 Q56 126 86 134" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.5"/>
  `);
}

const saladItems = `
  <ellipse cx="64" cy="72" rx="18" ry="10" fill="#6aa84f" transform="rotate(-20 64 72)"/>
  <ellipse cx="136" cy="72" rx="18" ry="10" fill="#7cbf5a" transform="rotate(20 136 72)"/>
  <ellipse cx="100" cy="66" rx="20" ry="10" fill="#5c9a44"/>
  <rect x="78" y="70" width="34" height="11" rx="5" fill="#e8c79a" transform="rotate(-10 95 75)"/>
  <rect x="104" y="74" width="30" height="11" rx="5" fill="#dfb98a" transform="rotate(12 119 79)"/>
  <ellipse cx="70" cy="84" rx="12" ry="8" fill="#ffffff"/><circle cx="70" cy="84" r="5" fill="#f6c142"/>
  <circle cx="130" cy="88" r="7" fill="#e8434f"/><circle cx="88" cy="90" r="6" fill="#e8434f"/>`;

const yogurtItems = `
  ${dots([[62, 78], [70, 72], [78, 80], [86, 74], [94, 80], [68, 86], [84, 86]], "#c58a45", 4)}
  <circle cx="120" cy="74" r="7" fill="#4b5fa8"/><circle cx="132" cy="80" r="7" fill="#4b5fa8"/><circle cx="124" cy="86" r="7" fill="#3f5296"/>
  <path d="M104 70 C96 70 96 82 106 88 C116 82 116 70 108 70 Z" fill="#e8434f"/>
  <circle cx="142" cy="70" r="9" fill="#fff3b0" stroke="#f0d870" stroke-width="2"/>`;

// =====================================================
// 메뉴 이름 → 일러스트와 배경색
// =====================================================
const menuArt = {
  "아메리카노": ["#efe3d4", () => hotCup({ liquid: "#3a2318" })],
  "카페라떼": ["#f3e6d8", () => hotCup({ liquid: "#c4955f", art: true })],
  "바닐라라떼": ["#f6ecd9", () => icedGlass({ liquid: "#f3e5cc", top: "#a5713f", straw: "#2c2c2c" })],
  "핸드드립": ["#ece1d3", () => hotCup({ liquid: "#4a2a17", dripper: true })],
  "아인슈페너": ["#efe3d4", () => hotCup({ liquid: "#3a2318", cream: true })],
  "에너지 샷 추가": ["#efe3d4", () => hotCup({ liquid: "#3a2318", crema: "#b37a45", small: true })],
  "말차라떼": ["#e4eedb", () => hotCup({ liquid: "#93b86d", art: true })],
  "초코라떼": ["#efe0d6", () => hotCup({ liquid: "#6b3d24", toppings: dots([[84, 62], [98, 60], [112, 64], [104, 67]], "#ffffff", 5) })],
  "아이스티": ["#f8e7d2", () => icedGlass({ liquid: "#c9692a", straw: "#f2f2f2", garnish: lemonSlice })],
  "망고 스무디": ["#fdf0d2", () => icedGlass({ liquid: "#ffb627", ice: false, straw: "#ffffff", garnish: whip + mangoTop })],
  "딸기 스무디": ["#fbe3e6", () => icedGlass({ liquid: "#ec6478", ice: false, straw: "#ffffff", garnish: whip + strawberryTop })],
  "우유": ["#e7eef6", () => icedGlass({ liquid: "#fbfbf8", ice: false })],
  "얼그레이": ["#f3e6dc", () => hotCup({ liquid: "#a0522d" })],
  "유자차": ["#fbf0d0", () => hotCup({ liquid: "#eaa53a", toppings: `<path d="M80 62 l14 4 M100 60 l12 6 M112 64 l12 -2 M88 67 l14 -2" stroke="#ffe27a" stroke-width="3" stroke-linecap="round"/>` })],
  "쌍화차": ["#f1e2da", () => hotCup({ liquid: "#5a2618", toppings: dots([[86, 62], [110, 64]], "#f5e6c8", 4) + dots([[98, 60], [118, 61]], "#b8342a", 4) })],
  "소금빵": ["#f8ecd9", saltBread],
  "크루아상": ["#fbeedb", croissant],
  "단팥빵": ["#f6e7d6", anpan],
  "통밀 식빵": ["#f3e8da", loaf],
  "딸기 생크림 케이크": ["#fbe6ea", cakeSlice],
  "레몬 타르트": ["#fbf4d6", lemonTart],
  "플레인 크로플": ["#f8ead6", croffle],
  "아이스크림 와플": ["#f8ead6", () => waffle(true)],
  "1인 우유빙수": ["#e6f1f6", bingsu],
  "약과 세트": ["#f5e8d8", yakgwa],
  "토스트": ["#fbefd9", () => sandwich({ bread: "#f3d6a2", crust: "#d39a52", fillings: [["#9fd27c", 10], ["#f6cf47", 16], ["#f0a35c", 6]] })],
  "에그 샌드위치": ["#fdf4dc", () => sandwich({ bread: "#fbf2de", crust: "#e7c58d", fillings: [["#f8dc6a", 34]], extra: dots([[60, 82], [88, 92], [120, 80], [140, 96], [104, 98]], "#ffffff", 4) })],
  "햄치즈 샌드위치": ["#fbeee4", () => sandwich({ bread: "#f7e8cc", crust: "#d8ab6c", fillings: [["#88c063", 8], ["#f3a3a6", 12], ["#f7cf45", 10], ["#f3a3a6", 8]] })],
  "닭가슴살 샐러드": ["#e9f2e1", () => bowl({ bowl: "#ffffff", base: "#4f8d3a", items: saladItems })],
  "그릭요거트볼": ["#eef0f8", () => bowl({ bowl: "#ffffff", base: "#fbfbf6", items: yogurtItems })],
};

// 메뉴 일러스트 HTML (목록에 없는 메뉴는 기본 커피잔)
function menuArtHtml(name, extraClass = "") {
  const [bg, draw] = menuArt[name] || ["#efe3d4", () => hotCup({ liquid: "#3a2318" })];
  return `<div class="art ${extraClass}" style="background:${bg}">${draw()}</div>`;
}

// =====================================================
// 카페 외관 일러스트 (가게 앞모습)
// =====================================================
const categoryColor = {
  "커피": "#7a4a2c",
  "베이커리": "#c8743a",
  "디저트": "#d06a84",
  "브런치": "#5f9450",
  "티": "#6f8f5c",
};

function storefront(cafe) {
  const accent = categoryColor[cafe.category] || "#7a4a2c";

  // 줄무늬 차양(어닝)
  let awning = "";
  for (let i = 0; i < 8; i++) {
    const color = i % 2 === 0 ? accent : "#ffffff";
    awning += `<rect x="${40 + i * 40}" y="118" width="40" height="26" fill="${color}"/>`;
    awning += `<circle cx="${60 + i * 40}" cy="144" r="20" fill="${color}"/>`;
  }

  return svg(`
    <rect width="400" height="300" fill="${cafe.color}"/>
    <circle cx="340" cy="46" r="26" fill="#ffffff" opacity="0.5"/>
    <rect y="262" width="400" height="38" fill="#000000" opacity="0.06"/>
    <rect x="40" y="58" width="320" height="206" rx="6" fill="#fffaf3"/>
    <rect x="80" y="70" width="240" height="38" rx="10" fill="${accent}"/>
    <text x="200" y="96" text-anchor="middle" font-size="20" font-weight="800" fill="#ffffff"
          font-family="Pretendard, 'Malgun Gothic', sans-serif">${cafe.name}</text>
    <rect x="40" y="112" width="320" height="8" fill="${accent}" opacity="0.85"/>
    ${awning}
    <rect x="66" y="172" width="168" height="84" rx="6" fill="#d7e9ee" stroke="${accent}" stroke-width="5"/>
    <path d="M84 186 L104 186 M84 196 L96 196" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
    <text x="150" y="234" text-anchor="middle" font-size="48">${cafe.emoji}</text>
    <rect x="254" y="168" width="78" height="96" rx="6" fill="${accent}"/>
    <rect x="266" y="182" width="54" height="40" rx="4" fill="#d7e9ee" opacity="0.9"/>
    <circle cx="318" cy="234" r="4" fill="#f6d27a"/>
    <rect x="44" y="238" width="18" height="24" rx="4" fill="#b8693a"/>
    <circle cx="53" cy="230" r="14" fill="#6aa84f"/>
    <rect x="338" y="238" width="18" height="24" rx="4" fill="#b8693a"/>
    <circle cx="347" cy="230" r="14" fill="#6aa84f"/>
  `, "0 0 400 300", true);
}

// =====================================================
// 메인 배너 일러스트: "휴대폰으로 주문 → 시간 맞춰 픽업" 장면
// =====================================================

// 이미 만든 메뉴 그림(SVG)을 큰 그림 안의 원하는 위치·크기에 넣기
function placeArt(name, x, y, w, h) {
  const [, draw] = menuArt[name];
  return draw().replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
}

// 그림 속 글자 (글꼴, 크기, 색, 굵기, 정렬)
function label(x, y, text, size, color, weight = 600, anchor = "start") {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}"
    font-family="Pretendard, 'Malgun Gothic', sans-serif">${text}</text>`;
}

function heroScene() {
  const ink = "#1c1917";
  const accent = "#c8743a";
  return svg(`
    <defs>
      <filter id="heroShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#1c1917" flood-opacity="0.15"/>
      </filter>
    </defs>

    <!-- 배경 원 -->
    <circle cx="270" cy="235" r="195" fill="#f4ede4"/>
    <circle cx="455" cy="95" r="34" fill="#f6d9c0"/>
    <circle cx="60" cy="355" r="22" fill="#e4eedb"/>
    ${dots([[110, 70], [470, 330], [40, 250], [430, 420]], "#e3d3c2", 5)}

    <!-- 휴대폰 -->
    <g filter="url(#heroShadow)">
      <rect x="160" y="36" width="200" height="380" rx="34" fill="${ink}"/>
      <rect x="172" y="50" width="176" height="352" rx="24" fill="#ffffff"/>
    </g>
    <rect x="232" y="58" width="56" height="10" rx="5" fill="${ink}"/>

    <!-- 휴대폰 화면: 앱 내용 -->
    ${label(186, 96, "☕ 캠퍼스픽", 14, ink, 800)}
    <rect x="186" y="108" width="148" height="62" rx="12" fill="#fbeedb"/>
    ${placeArt("크루아상", 190, 112, 54, 54)}
    ${label(250, 134, "오정 베이크하우스", 11, ink, 800)}
    ${label(250, 152, "⭐ 4.7 · 도보 4분", 10, "#78716c", 500)}

    <rect x="186" y="182" width="148" height="44" rx="10" fill="#faf8f5"/>
    ${placeArt("카페라떼", 190, 184, 40, 40)}
    ${label(236, 202, "카페라떼", 11, ink, 700)}
    ${label(236, 217, "3,800원", 10, "#78716c", 500)}
    <circle cx="318" cy="204" r="9" fill="${ink}"/>${label(318, 208, "+", 13, "#ffffff", 700, "middle")}

    <rect x="186" y="232" width="148" height="44" rx="10" fill="#faf8f5"/>
    ${placeArt("소금빵", 190, 234, 40, 40)}
    ${label(236, 252, "소금빵", 11, ink, 700)}
    ${label(236, 267, "2,800원", 10, "#78716c", 500)}
    <circle cx="318" cy="254" r="9" fill="${ink}"/>${label(318, 258, "+", 13, "#ffffff", 700, "middle")}

    <rect x="186" y="290" width="148" height="36" rx="18" fill="#fdf1e6"/>
    ${label(260, 313, "🕐 픽업 12:40 (10분 후)", 11, accent, 700, "middle")}
    <rect x="186" y="336" width="148" height="40" rx="20" fill="${ink}"/>
    ${label(260, 361, "픽업 주문하기", 13, "#ffffff", 800, "middle")}

    <!-- 주문 완료 알림 카드 (오른쪽 위) -->
    <g filter="url(#heroShadow)">
      <rect x="318" y="70" width="178" height="56" rx="16" fill="#ffffff"/>
    </g>
    <circle cx="344" cy="98" r="14" fill="#22a35a"/>
    <path d="M337 98 l5 5 l9 -10" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${label(366, 94, "주문 완료!", 13, ink, 800)}
    ${label(366, 112, "주문번호 CP0427", 10, "#78716c", 500)}

    <!-- 시계 말풍선 (왼쪽) -->
    <g filter="url(#heroShadow)">
      <circle cx="92" cy="168" r="50" fill="#ffffff"/>
    </g>
    <circle cx="92" cy="168" r="38" fill="none" stroke="#ece2d7" stroke-width="4"/>
    <path d="M92 168 L92 142 M92 168 L110 178" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="92" cy="168" r="5" fill="${accent}"/>
    <g filter="url(#heroShadow)">
      <rect x="34" y="232" width="118" height="36" rx="18" fill="${accent}"/>
    </g>
    ${label(93, 255, "수업 끝! 🏃", 13, "#ffffff", 800, "middle")}

    <!-- 픽업 봉투와 음료 (오른쪽 아래) -->
    <g filter="url(#heroShadow)">
      <path d="M380 262 L470 262 L480 410 L370 410 Z" fill="#d9a066"/>
    </g>
    <path d="M380 262 L470 262 L466 280 L384 280 Z" fill="#c78a50"/>
    <path d="M405 270 Q405 236 425 236 Q445 236 445 270" fill="none" stroke="#8a5a30" stroke-width="5"/>
    <circle cx="448" cy="330" r="24" fill="#ffffff"/>
    ${label(448, 327, "캠퍼스픽", 9, accent, 800, "middle")}
    ${label(448, 340, "PICK UP", 8, ink, 700, "middle")}
    ${placeArt("바닐라라떼", 330, 300, 120, 120)}
  `, "0 0 520 440");
}

// 카페 외관 HTML
function storefrontHtml(cafe, extraClass = "", inside = "") {
  return `<div class="art ${extraClass}">${storefront(cafe)}${inside}</div>`;
}
