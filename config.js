/* ═══════════════════════════════════════════════════
   법인장부 · Firebase 설정

   ▸ 비어 있으면 '테스트 모드'로 열립니다 (이 컴퓨터 브라우저에만 저장).
   ▸ Firebase 프로젝트를 만든 뒤 값을 채우면 실제 저장으로 바뀝니다.
     Firebase 콘솔 → ⚙ 프로젝트 설정 → 내 앱 → SDK 설정 및 구성 → "구성"
   ▸ LEDGER_ADMIN_EMAIL : 장부에 로그인할 대표님 이메일 (firestore.rules 와 같게)
   ═══════════════════════════════════════════════════ */

window.LEDGER_FIREBASE = {
  apiKey: "AIzaSyAaxpKYzNxJNpptpD2M6DhH6GQr0mov9T0",
  authDomain: "stayyou-ledger.firebaseapp.com",
  projectId: "stayyou-ledger",
  storageBucket: "stayyou-ledger.firebasestorage.app",
  messagingSenderId: "902390877185",
  appId: "1:902390877185:web:8b26a96ff5d78b00e54400"
};

window.LEDGER_ADMIN_EMAIL = "toejis@gmail.com";
