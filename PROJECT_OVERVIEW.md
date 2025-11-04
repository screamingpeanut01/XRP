# MOMENTUM 프로젝트 개요

## 🎯 프로젝트 목표

현대인의 짧은 틈새 시간(1~5분)을 활용하여 즉각적인 정신적 회복을 돕고, 게이미피케이션 및 인터랙티브 요소를 통해 명상 습관의 지속성을 높이는 마이크로 명상 모바일 앱 개발

## 📱 기술 스택

### Frontend
- **React Native**: 크로스 플랫폼 모바일 앱 개발
- **Expo**: 개발 및 배포 플랫폼
- **React Navigation**: 화면 네비게이션
- **Expo Haptics**: 햅틱 피드백
- **Expo Linear Gradient**: 그라디언트 UI

### Backend & Services
- **Firebase Authentication**: 사용자 인증
- **Cloud Firestore**: NoSQL 데이터베이스
- **Firebase SDK**: 클라이언트 SDK

### State Management
- **React Context API**: 전역 상태 관리 (인증, 사용자 프로필)

## 🏗️ 아키텍처

### 앱 구조

```
MOMENTUM App
│
├── Authentication Layer
│   ├── AuthContext (전역 인증 상태)
│   └── Firebase Auth (이메일/소셜 로그인)
│
├── Navigation Layer
│   ├── AuthNavigator (비인증 화면)
│   │   ├── Onboarding
│   │   ├── Login
│   │   └── SignUp
│   │
│   └── MainNavigator (인증된 사용자 화면)
│       ├── Home
│       ├── MeditationSession
│       ├── ZenGarden
│       ├── Stats
│       └── Profile
│
├── Data Layer
│   ├── Firestore (사용자 데이터)
│   └── Local State (세션 상태)
│
└── Presentation Layer
    ├── Screens (화면 컴포넌트)
    ├── Theme (디자인 시스템)
    └── Utils (유틸리티 함수)
```

### 데이터 플로우

```
User Action
    ↓
Component/Screen
    ↓
Context/Service
    ↓
Firebase API
    ↓
Firestore Database
    ↓
Real-time Updates
    ↓
UI Updates
```

## 📊 데이터 모델

### User Collection (`users/{userId}`)

```typescript
interface User {
  // 기본 정보
  email: string;
  nickname: string;
  createdAt: string;
  
  // 온보딩 정보
  stressLevel: number;          // 1-5
  hasMeditationExperience: boolean;
  
  // 게이미피케이션
  momentumPoints: number;
  level: number;
  totalSessions: number;
  totalMeditationTime: number;  // 분 단위
  
  // 스킬 트리
  skills: {
    focus: number;     // 0-3
    calm: number;      // 0-3
    recovery: number;  // 0-3
  };
  
  // Zen Garden
  zenGardenItems: Array<{
    id: string;
    name: string;
    emoji: string;
    cost: number;
  }>;
}
```

### Sessions Subcollection (확장 가능)

```typescript
interface Session {
  id: string;
  userId: string;
  duration: number;          // 분
  completedAt: string;
  breathAccuracy: number;    // 0-100
  pointsEarned: number;
  tag?: string;             // 세션 태그
  emotions?: string[];      // 선택한 감정들
}
```

## 🎨 디자인 시스템

### 컬러 시스템 (초록색 기반)

```javascript
colors: {
  // Primary (메인 초록색)
  primary: '#2d8659',
  primaryLight: '#3fa872',
  primaryDark: '#1f5d3d',
  primaryGlow: 'rgba(45, 134, 89, 0.3)',
  
  // Background (다크 그린 톤)
  background: '#0f1f0f',
  backgroundLight: '#1a2f1a',
  backgroundCard: '#1e3a1e',
  
  // Text
  text: '#e8f5e9',
  textSecondary: '#a5d6a7',
  textMuted: '#66bb6a',
  
  // Zen Garden 특화 컬러
  zenGreen: '#8bc34a',
  zenStone: '#78909c',
  zenWater: '#4dd0e1',
  zenSand: '#bcaaa4',
}
```

### 타이포그래피

```javascript
typography: {
  h1: { fontSize: 32, fontWeight: 'bold' },
  h2: { fontSize: 28, fontWeight: 'bold' },
  h3: { fontSize: 24, fontWeight: '600' },
  h4: { fontSize: 20, fontWeight: '600' },
  body: { fontSize: 16 },
  bodySecondary: { fontSize: 14 },
  caption: { fontSize: 12 },
}
```

### 간격 시스템

```javascript
spacing: {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
}
```

## 🔑 핵심 기능 구현

### 1. 인증 시스템

**사용 기술**: Firebase Authentication, React Context

**플로우**:
1. 사용자가 이메일/비밀번호 입력
2. Firebase Auth로 인증 요청
3. 성공 시 Firestore에 사용자 프로필 생성
4. AuthContext가 전역 상태 업데이트
5. MainNavigator로 자동 전환

### 2. 명상 세션

**사용 기술**: React Animated API, Expo Haptics

**주요 로직**:
```javascript
// 호흡 사이클 (16초)
breathingCycle = {
  inhale: 4.8초,    // 30% - 들숨
  holdIn: 3.2초,    // 20% - 숨 참기
  exhale: 4.8초,    // 30% - 날숨
  holdOut: 3.2초,   // 20% - 숨 참기
}

// 애니메이션
- 원 크기: 0.5 ↔ 1.0 scale
- 투명도: 0.6 ↔ 1.0 opacity
- 햅틱: 각 phase 시작 시 진동
```

### 3. 포인트 시스템

**계산 로직**:
```javascript
// 기본 포인트 = 시간 × 10
basePoints = duration * 10;

// 정확도 보너스 (호흡 일치율)
accuracyBonus = (breathAccuracy / 100) * duration * 5;

// 총 획득 포인트
totalPoints = basePoints + accuracyBonus;

// 레벨 계산
level = floor(sqrt(totalPoints / 50)) + 1;
```

### 4. Zen Garden

**아이템 시스템**:
- 포인트로 아이템 구매
- Firestore에 구매 내역 저장
- 실시간으로 정원에 반영

**아이템 종류**:
- 식물: 나무, 꽃 (20-100 포인트)
- 구조물: 돌, 등불, 벤치 (15-80 포인트)
- 특수: 연못, 다리 (120-150 포인트)

## 📱 화면별 상세

### Onboarding Screen
- 앱 소개 및 주요 기능 설명
- 그라디언트 배경
- 3개 주요 기능 카드

### Login/SignUp Screen
- 이메일/비밀번호 입력
- Firebase Auth 연동
- 3단계 회원가입 프로세스

### Home Screen
- 사용자 정보 카드 (레벨, 포인트)
- Quick Session 선택 (1/3/5분)
- 상황별 명상 태그
- 통계 미리보기

### Meditation Session Screen
- 준비 화면 → 세션 진행 → 완료 모달
- 실시간 호흡 원 애니메이션
- 타이머 및 phase 안내
- 햅틱 피드백
- 완료 시 감정 태그 선택

### Zen Garden Screen
- 사용자의 정원 표시
- 아이템 배치 시각화
- 상점 모달 (아이템 구매)
- 포인트 잔액 표시

### Stats Screen
- 전체 통계 카드
- 스킬 트리 진행도
- 주간 활동 그래프
- 달성 현황 (업적)

### Profile Screen
- 프로필 헤더
- 통계 요약
- 설정 메뉴
- 로그아웃

## 🔐 보안 고려사항

### Firebase Security Rules
- 사용자는 본인 데이터만 접근 가능
- 인증된 사용자만 Firestore 읽기/쓰기
- 민감한 정보는 서버 사이드 검증

### 데이터 보호
- 비밀번호는 Firebase Auth에서 암호화
- API 키는 환경 변수로 관리 (.gitignore)
- HTTPS 통신 (Firebase 기본)

## 🚀 성능 최적화

### 렌더링 최적화
- React.memo로 불필요한 리렌더링 방지
- Context 분리 (Auth, UserProfile)
- FlatList 가상화

### 데이터 최적화
- Firestore 쿼리 최소화
- 로컬 캐싱 (AsyncStorage)
- Lazy loading

### 애니메이션 최적화
- useNativeDriver 사용
- 60fps 유지
- 부드러운 transition

## 📈 확장 가능성

### 단기 확장 (v1.1)
- [ ] 알림 시스템 (리마인더)
- [ ] 소셜 로그인 (Google, Apple)
- [ ] 더 많은 명상 콘텐츠
- [ ] 음악/사운드 추가

### 중기 확장 (v2.0)
- [ ] 프리미엄 구독 시스템
- [ ] 고급 통계 및 분석
- [ ] 커뮤니티 기능
- [ ] B2B 팀 관리 기능

### 장기 확장 (v3.0)
- [ ] AI 추천 시스템
- [ ] 웨어러블 디바이스 연동
- [ ] 오프라인 모드
- [ ] 다국어 지원

## 🧪 테스트 전략

### 단위 테스트
- 유틸리티 함수 (계산 로직)
- Context providers
- 커스텀 hooks

### 통합 테스트
- Firebase 연동
- 인증 플로우
- 데이터 CRUD

### E2E 테스트
- 사용자 여정 시나리오
- 회원가입 → 세션 → 통계 플로우

## 📚 개발 가이드라인

### 코드 스타일
- ESLint + Prettier
- 함수형 컴포넌트 사용
- Hooks 패턴

### 커밋 컨벤션
```
feat: 새로운 기능 추가
fix: 버그 수정
docs: 문서 수정
style: 코드 포맷팅
refactor: 코드 리팩토링
test: 테스트 추가
chore: 빌드, 설정 변경
```

### 브랜치 전략
```
main         (프로덕션)
develop      (개발)
feature/*    (기능 개발)
hotfix/*     (긴급 수정)
```

## 🔄 업데이트 로그

### v1.0.0 (2025.11.02)
- ✅ 초기 프로토타입 완성
- ✅ 기본 인증 시스템
- ✅ 명상 세션 기능
- ✅ Zen Garden 기능
- ✅ 통계 화면
- ✅ 프로필 관리

## 📞 지원 및 문의

- GitHub Issues: 버그 리포트 및 기능 제안
- 문서: [README.md](./README.md)
- 빠른 시작: [QUICK_START.md](./QUICK_START.md)
- 설정 가이드: [SETUP_GUIDE.md](./SETUP_GUIDE.md)

---

이 프로젝트는 사용자의 정신 건강과 웰빙을 위해 지속적으로 발전해 나갈 것입니다.

