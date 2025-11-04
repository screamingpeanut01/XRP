# MOMENTUM - 마이크로 명상 앱

틈새 시간을 회복의 시간으로 전환하는 인터랙티브 마이크로 명상 모바일 앱

## 📱 주요 기능

### 사용자 인증
- 이메일 로그인/회원가입
- 소셜 로그인 지원 (Google, Apple, Kakao)
- 초기 온보딩 설문

### 마이크로 명상 세션
- 1분, 3분, 5분 Quick Session
- 상황 기반 태그 선택
- 실시간 호흡 가이드 및 시각화
- 햅틱 피드백
- 세션 기록 및 집중도 측정

### 게이미피케이션
- Momentum Point 시스템
- 레벨 시스템
- 스킬 트리 (집중/평온/회복)
- 일일/주간 퀘스트

### Zen Garden
- 명상 기록 시각화
- 레벨별 잠금 해제 아이템
- 정원 꾸미기

### 통계 및 분석
- 주간/월간/연간 통계
- 명상 시간 및 횟수 추적
- 집중도 분석 (Premium)
- 감정 트렌드 (Premium)

### 프리미엄 기능
- 전체 콘텐츠 라이브러리
- 고급 분석 및 인사이트
- 무제한 스킬 업그레이드

## 🚀 설치 및 실행

### 사전 요구사항
- Node.js (v16 이상)
- npm 또는 yarn
- Expo CLI
- Firebase 프로젝트

### 설치 단계

1. 저장소 클론
```bash
git clone [repository-url]
cd XRP
```

2. 패키지 설치
```bash
npm install
```

3. Firebase 설정
- Firebase Console에서 새 프로젝트 생성
- Authentication, Firestore 활성화
- `firebase-config.js` 파일 생성 (예시는 `firebase-config.example.js` 참조)

```javascript
// firebase-config.js
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

4. 앱 실행
```bash
# 개발 서버 시작
npm start

# iOS에서 실행
npm run ios

# Android에서 실행
npm run android

# 웹에서 실행
npm run web
```

## 📁 프로젝트 구조

```
XRP/
├── App.js                      # 메인 앱 컴포넌트
├── index.js                    # 엔트리 포인트
├── package.json                # 의존성 관리
├── app.json                    # Expo 설정
├── firebase-config.js          # Firebase 설정 (생성 필요)
├── src/
│   ├── contexts/
│   │   └── AuthContext.js      # 인증 Context
│   ├── navigation/
│   │   ├── AuthNavigator.js    # 인증 관련 네비게이션
│   │   └── MainNavigator.js    # 메인 앱 네비게이션
│   ├── screens/
│   │   ├── Auth/
│   │   │   ├── LoginScreen.js        # 로그인
│   │   │   ├── SignUpScreen.js       # 회원가입
│   │   │   └── OnboardingScreen.js   # 온보딩
│   │   └── Main/
│   │       ├── HomeScreen.js              # 홈
│   │       ├── MeditationSessionScreen.js # 명상 세션
│   │       ├── ZenGardenScreen.js         # 젠 가든
│   │       ├── ProfileScreen.js           # 프로필
│   │       └── StatsScreen.js             # 통계
│   ├── services/
│   │   └── firebase.js         # Firebase 초기화
│   └── styles/
│       └── theme.js            # 테마 및 색상
└── assets/                     # 이미지, 아이콘 등
```

## 🎨 디자인 시스템

### 컬러 팔레트
- Primary (보라색): `#6B4FA0` - 명상/마음챙김
- Secondary (하늘색): `#8BC6EC` - 평온함
- Tertiary (민트색): `#B8E6D5` - 회복/성장
- Accent (핑크): `#FFB6C1` - 따뜻함

### 주요 컴포넌트
- React Native Paper (Material Design)
- React Navigation (네비게이션)
- Expo Haptics (햅틱 피드백)
- Firebase (백엔드)

## 🔥 Firebase 구조

### Authentication
- Email/Password
- Google OAuth
- Apple Sign In

### Firestore Collections

#### users
```javascript
{
  uid: string,
  email: string,
  nickname: string,
  createdAt: timestamp,
  momentumPoints: number,
  level: number,
  totalMeditationTime: number,  // 분 단위
  meditationCount: number,
  skills: {
    focus: number,
    calm: number,
    recovery: number
  },
  isPremium: boolean,
  onboarding: {
    stressLevel: string,
    experience: string,
    completedAt: timestamp
  }
}
```

#### sessions
```javascript
{
  userId: string,
  duration: number,  // 분 단위
  tag: string,
  focusScore: number,
  pointsEarned: number,
  completedAt: timestamp
}
```

## 📝 개발 노트

### TODO
- [ ] 호흡 감지 마이크 입력 구현
- [ ] 오디오 가이드 추가
- [ ] 소셜 로그인 완전 구현
- [ ] 구독 결제 시스템 (IAP)
- [ ] B2B 팀 관리 기능
- [ ] 푸시 알림
- [ ] 다크 모드
- [ ] 다국어 지원

### 개선 사항
- 애니메이션 성능 최적화
- 오프라인 모드 지원
- 세션 데이터 캐싱
- 더 많은 명상 콘텐츠 추가

## 📄 라이선스

Copyright © 2025 Project MOMENTUM

## 👥 팀

Project MOMENTUM 개발팀

---

**버전**: 1.0.0  
**마지막 업데이트**: 2025.11.04
