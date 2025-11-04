# MOMENTUM 빠른 시작 가이드

## 5분 안에 시작하기

### 1️⃣ Firebase 프로젝트 생성 (2분)

1. https://console.firebase.google.com/ 접속
2. "프로젝트 추가" 클릭
3. 프로젝트 이름 입력 후 생성
4. **Authentication** 활성화 → 이메일/비밀번호 로그인 활성화
5. **Firestore Database** 생성 → 테스트 모드로 시작

### 2️⃣ Firebase 설정 복사 (1분)

1. 프로젝트 설정 ⚙️ → 일반 → 앱 추가 → 웹 앱
2. SDK 설정 코드 복사
3. 프로젝트 루트에 `firebase-config.js` 파일 생성:

```javascript
export const firebaseConfig = {
  apiKey: "여기에_복사한_값",
  authDomain: "여기에_복사한_값",
  projectId: "여기에_복사한_값",
  storageBucket: "여기에_복사한_값",
  messagingSenderId: "여기에_복사한_값",
  appId: "여기에_복사한_값"
};
```

### 3️⃣ 앱 실행 (2분)

```bash
# 패키지 설치 (처음만)
npm install

# 개발 서버 시작
npm start
```

→ 터미널에 나오는 QR 코드를 Expo Go 앱으로 스캔
→ 또는 `w` 키를 눌러 웹 브라우저에서 실행

## ✅ 완료!

이제 MOMENTUM 앱을 테스트할 수 있습니다.

## 📱 테스트 순서

1. 회원가입 (이메일/비밀번호)
2. 온보딩 설문 완료
3. 홈 화면에서 명상 시간 선택 (1분, 3분, 5분)
4. 상황 태그 선택 (선택사항)
5. "명상 시작하기" 버튼 클릭
6. 명상 세션 진행
7. 젠 가든에서 레벨업 확인
8. 프로필에서 통계 확인

## 🐛 문제 해결

### Firebase 연결 안 됨
→ `firebase-config.js` 파일 내용 다시 확인

### 패키지 설치 오류
```bash
rm -rf node_modules
npm install
```

### Expo 실행 안 됨
```bash
npm install -g expo-cli
expo start -c
```

## 📚 더 자세한 가이드

- 전체 설정 가이드: `SETUP_GUIDE.md` 참조
- 프로젝트 설명: `README.md` 참조
- 기능 요구사항: `MOMENTUM_기능요구.md` 참조

## 💡 팁

- 웹 브라우저에서 테스트하는 것이 가장 빠릅니다 (`npm run web`)
- iOS Simulator는 Mac에서만 가능합니다
- Android Emulator는 Android Studio 설치 필요
- Expo Go 앱으로 실제 기기에서 테스트 가능

---

문제가 있으면 이슈를 등록해주세요! 🚀

