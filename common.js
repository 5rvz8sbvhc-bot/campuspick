// =====================================================
// 두 페이지(고객 페이지, 사장님 페이지)가 함께 쓰는 함수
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
