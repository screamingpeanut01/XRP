# MOMENTUM - 마이크로 명상 앱

<div align="center">
  <h3>틈새 시간을 회복의 시간으로</h3>
  <p>1~5분의 짧은 시간으로 즉각적인 정신적 회복을 경험하세요</p>
</div>

## 📱 프로젝트 소개

MOMENTUM은 현대인의 짧은 틈새 시간(1~5분)을 활용하여 즉각적인 정신적 회복을 돕고, 게이미피케이션 및 인터랙티브 요소를 통해 명상 습관의 지속성을 높이는 마이크로 명상 모바일 앱입니다.

### 주요 기능

- 🧘 **마이크로 명상 세션**: 1분, 3분, 5분 선택 가능한 빠른 명상
- 🫁 **실시간 호흡 피드백**: 마이크 기반 호흡 감지 및 시각화
- 📳 **햅틱 피드백**: 몰입도를 높이는 촉각 가이드
- 🎮 **게이미피케이션**: Momentum Points, 레벨 시스템, 스킬 트리
- 🌳 **Zen Garden**: 성장을 시각화하는 나만의 정원
- 📊 **통계 & 분석**: 명상 기록 및 진행 상황 추적
- 🔐 **Firebase 인증**: 안전한 로그인 및 데이터 동기화

## 🚀 빠른 시작

### 필수 요구사항

- Node.js 16.x 이상
- npm 또는 yarn
- Expo CLI
- iOS Simulator (Mac) 또는 Android Emulator

### 설치 방법

1. **저장소 클론**
```bash
git clone <repository-url>
cd XRP
```

2. **의존성 설치**
```bash
npm install
```

3. **Firebase 설정**
   - Firebase Console에서 새 프로젝트 생성
   - `firebase-config.example.js`를 복사하여 `firebase-config.js` 생성
   - Firebase 프로젝트 설정에서 구성 정보 복사 후 입력

```bash
cp firebase-config.example.js firebase-config.js
# firebase-config.js 파일을 편집하여 실제 Firebase 설정 입력
```

4. **앱 실행**
```bash
npm start
```

그런 다음:
- `i`를 눌러 iOS 시뮬레이터에서 실행
- `a`를 눌러 Android 에뮬레이터에서 실행
- Expo Go 앱으로 QR 코드 스캔하여 실제 기기에서 실행

## 📂 프로젝트 구조

```
XRP/
├── src/
│   ├── contexts/          # React Context (인증 등)
│   │   └── AuthContext.js
│   ├── navigation/        # 네비게이션 설정
│   │   ├── AuthNavigator.js
│   │   └── MainNavigator.js
│   ├── screens/          # 화면 컴포넌트
│   │   ├── Auth/         # 인증 화면
│   │   │   ├── OnboardingScreen.js
│   │   │   ├── LoginScreen.js
│   │   │   └── SignUpScreen.js
│   │   └── Main/         # 메인 화면
│   │       ├── HomeScreen.js
│   │       ├── MeditationSessionScreen.js
│   │       ├── ZenGardenScreen.js
│   │       ├── StatsScreen.js
│   │       └── ProfileScreen.js
│   ├── services/         # 외부 서비스 연동
│   │   └── firebase.js
│   ├── styles/           # 스타일 및 테마
│   │   └── theme.js
│   └── utils/            # 유틸리티 함수
│       └── meditationHelpers.js
├── assets/               # 이미지 및 에셋
├── App.js               # 앱 진입점
├── package.json
└── app.json
```

## 🎨 디자인 시스템

### 컬러 팔레트 (초록색 키컬러)

- **Primary**: `#2d8659` (초록색)
- **Secondary**: `#4caf50`
- **Accent**: `#76ff03`
- **Background**: `#0f1f0f` (다크 그린)
- **Text**: `#e8f5e9`

### 주요 화면

1. **Onboarding**: 앱 소개 및 주요 기능 안내
2. **Login/SignUp**: Firebase 인증 기반 로그인
3. **Home**: 빠른 세션 시작, 상황별 명상 선택
4. **Meditation Session**: 실시간 호흡 가이드 및 진행
5. **Zen Garden**: 획득한 포인트로 정원 꾸미기
6. **Stats**: 명상 통계 및 진행 상황
7. **Profile**: 사용자 정보 및 설정

## 🔧 Firebase 설정

### Firestore 구조

```javascript
users/{userId}
  - email: string
  - nickname: string
  - stressLevel: number (1-5)
  - hasMeditationExperience: boolean
  - momentumPoints: number
  - level: number
  - totalSessions: number
  - totalMeditationTime: number (분)
  - skills: {
      focus: number,
      calm: number,
      recovery: number
    }
  - zenGardenItems: array
  - createdAt: timestamp
```

### Firebase 인증 활성화

Firebase Console에서 다음 인증 방법을 활성화하세요:
- 이메일/비밀번호
- (선택) Google, Apple, Kakao 소셜 로그인

## 📱 빌드 및 배포

### Android APK 빌드
```bash
expo build:android
```

### iOS IPA 빌드
```bash
expo build:ios
```

### Expo Application Services (EAS) 사용
```bash
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

## 🧪 테스트

현재 프로토타입 단계이며, 실제 테스트는 개발 진행에 따라 추가됩니다.

### 수동 테스트 체크리스트

- [ ] 회원가입 및 로그인
- [ ] 명상 세션 시작 및 완료
- [ ] 포인트 획득 및 레벨업
- [ ] Zen Garden 아이템 구매
- [ ] 통계 확인
- [ ] 로그아웃

## 🌟 주요 기능 상세

### 1. 마이크로 명상 세션

- **1분 세션**: 빠른 회복
- **3분 세션**: 균형잡힌 명상
- **5분 세션**: 깊은 몰입

### 2. 호흡 시각화

- 실시간 애니메이션 원
- 들숨-멈춤-날숨-멈춤 사이클
- 햅틱 피드백으로 리듬 가이드

### 3. 게이미피케이션

- **Momentum Points**: 세션 완료 시 획득
- **레벨 시스템**: 누적 포인트로 자동 레벨업
- **스킬 트리**: 집중/평온/회복 세 가지 스킬 성장

### 4. Zen Garden

- 포인트로 아이템 구매
- 나무, 꽃, 돌, 등불 등 다양한 아이템
- 성장을 시각화하는 나만의 공간

## 🔒 보안 및 프라이버시

- Firebase Authentication을 통한 안전한 인증
- Firestore Security Rules로 데이터 보호
- 개인 정보는 암호화하여 저장

## 📝 라이센스

이 프로젝트는 프로토타입이며, 추후 라이센스가 결정될 예정입니다.

## 👥 기여

프로젝트에 기여하고 싶으시다면 Pull Request를 보내주세요.

## 📧 문의

문의사항이 있으시면 이슈를 등록해주세요.

---

<div align="center">
  <p>Made with ❤️ for better mental wellness</p>
  <p>MOMENTUM v1.0.0</p>
</div>

