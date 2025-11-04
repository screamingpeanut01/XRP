# MOMENTUM 프로젝트 개요

## 🎯 프로젝트 목표

현대인의 짧은 틈새 시간(1~5분)을 활용하여 즉각적인 정신적 회복을 돕고, 게이미피케이션을 통해 명상 습관의 지속성을 높이는 마이크로 명상 앱

## 📊 핵심 기능 매트릭스

| 기능 카테고리 | 주요 기능 | 구현 상태 | 화면 |
|------------|---------|---------|-----|
| **인증** | 이메일 로그인 | ✅ 완료 | LoginScreen |
| | 회원가입 | ✅ 완료 | SignUpScreen |
| | 온보딩 | ✅ 완료 | OnboardingScreen |
| | 소셜 로그인 | 🔄 부분 구현 | LoginScreen |
| **명상** | Quick Session | ✅ 완료 | HomeScreen |
| | 세션 실행 | ✅ 완료 | MeditationSessionScreen |
| | 호흡 가이드 | ✅ 완료 | MeditationSessionScreen |
| | 햅틱 피드백 | ✅ 완료 | MeditationSessionScreen |
| | 상황 태그 | ✅ 완료 | HomeScreen |
| **게이미피케이션** | 포인트 시스템 | ✅ 완료 | HomeScreen |
| | 레벨 시스템 | ✅ 완료 | HomeScreen, ProfileScreen |
| | 스킬 트리 | ✅ 완료 | ZenGardenScreen |
| | 퀘스트 | 🔄 부분 구현 | HomeScreen |
| **시각화** | Zen Garden | ✅ 완료 | ZenGardenScreen |
| | 정원 아이템 | ✅ 완료 | ZenGardenScreen |
| **분석** | 통계 대시보드 | ✅ 완료 | StatsScreen |
| | 그래프 시각화 | ✅ 완료 | StatsScreen |
| **프로필** | 사용자 정보 | ✅ 완료 | ProfileScreen |
| | 설정 메뉴 | ✅ 완료 | ProfileScreen |
| **프리미엄** | 구독 UI | 🔄 부분 구현 | ProfileScreen, StatsScreen |
| **B2B** | 팀 관리 | ❌ 미구현 | - |

## 🏗️ 기술 스택

### Frontend
- **React Native** - 크로스 플랫폼 모바일 프레임워크
- **Expo** - 개발 및 빌드 플랫폼
- **React Navigation** - 네비게이션
- **React Native Paper** - UI 컴포넌트 라이브러리
- **Expo Haptics** - 햅틱 피드백
- **React Native Vector Icons** - 아이콘

### Backend
- **Firebase Authentication** - 사용자 인증
- **Cloud Firestore** - NoSQL 데이터베이스
- **Firebase Storage** - 파일 저장 (향후)
- **Cloud Functions** - 서버리스 함수 (향후)

### 개발 도구
- **Git** - 버전 관리
- **npm** - 패키지 관리
- **ESLint** - 코드 품질
- **Prettier** - 코드 포맷팅

## 📱 화면 구조

```
App (Root)
│
├── AuthNavigator (로그인 전)
│   ├── LoginScreen (로그인)
│   ├── SignUpScreen (회원가입)
│   └── OnboardingScreen (온보딩)
│
└── MainNavigator (로그인 후)
    ├── HomeStack
    │   ├── HomeScreen (홈)
    │   └── MeditationSessionScreen (명상 세션)
    │
    ├── ZenGardenScreen (젠 가든)
    │   ├── 정원 뷰
    │   └── 스킬 트리 뷰
    │
    └── ProfileStack
        ├── ProfileScreen (프로필)
        └── StatsScreen (통계)
```

## 🎨 디자인 시스템

### 컬러 팔레트
```
Primary   : #6B4FA0 (보라색) - 명상, 마음챙김
Secondary : #8BC6EC (하늘색) - 평온함
Tertiary  : #B8E6D5 (민트색) - 회복, 성장
Accent    : #FFB6C1 (핑크색) - 따뜻함
```

### 타이포그래피
- 헤더: 24-32px, Bold
- 본문: 14-16px, Regular
- 캡션: 12px, Regular

### 컴포넌트
- Card: 둥근 모서리 (8px), 그림자
- Button: 높이 48px, 둥근 모서리 (12px)
- Input: 아웃라인 스타일

## 💾 데이터 모델

### User (users 컬렉션)
```javascript
{
  uid: string,
  email: string,
  nickname: string,
  createdAt: timestamp,
  momentumPoints: number,
  level: number,
  totalMeditationTime: number,
  meditationCount: number,
  skills: {
    focus: number,
    calm: number,
    recovery: number
  },
  isPremium: boolean,
  onboarding: {
    stressLevel: 'low' | 'medium' | 'high',
    experience: 'beginner' | 'intermediate' | 'advanced'
  }
}
```

### Session (sessions 컬렉션)
```javascript
{
  userId: string,
  duration: number,
  tag: string | null,
  focusScore: number,
  pointsEarned: number,
  completedAt: timestamp
}
```

## 🔐 보안

### Firebase Security Rules
- 사용자는 자신의 데이터만 읽기/쓰기 가능
- 세션 데이터는 본인만 접근 가능
- 공개 프로필은 모든 인증 사용자가 읽기 가능

### 인증
- 이메일/비밀번호 최소 6자
- Firebase Authentication 사용
- 토큰 기반 인증

## 📈 성장 시스템

### 레벨 시스템
- 100 MP = 1 레벨
- 레벨업 시 축하 애니메이션
- 레벨에 따라 정원 아이템 잠금 해제

### 포인트 획득
- 기본: 명상 시간 * 10 MP
- 보너스: 집중도에 따라 최대 +5 MP
- 퀘스트 완료: +50 MP

### 스킬 트리
- 집중 (Focus): 생산성 향상
- 평온 (Calm): 스트레스 감소
- 회복 (Recovery): 에너지 충전
- 각 스킬 최대 5레벨

## 🎮 게이미피케이션 요소

1. **즉각적 보상**
   - 세션 완료 시 포인트 획득
   - 레벨업 애니메이션
   - 햅틱 피드백

2. **시각적 성장**
   - Zen Garden 확장
   - 스킬 트리 성장
   - 프로그레스 바

3. **목표 설정**
   - 일일/주간 퀘스트
   - 연속 스트릭
   - 업적 시스템 (향후)

4. **사회적 요소**
   - 팀 챌린지 (B2B, 향후)
   - 리더보드 (향후)

## 🚀 개발 로드맵

### Phase 1: MVP (현재 - ✅ 완료)
- [x] 기본 인증 시스템
- [x] 명상 세션 기능
- [x] 게이미피케이션 기본
- [x] Zen Garden 기본
- [x] 통계 대시보드

### Phase 2: 고도화 (다음 단계)
- [ ] 소셜 로그인 완전 구현
- [ ] 오디오 가이드 추가
- [ ] 마이크 기반 호흡 감지
- [ ] 구독 결제 시스템
- [ ] 푸시 알림

### Phase 3: 확장 (미래)
- [ ] B2B 팀 관리 기능
- [ ] 콘텐츠 라이브러리 확장
- [ ] AI 기반 개인화
- [ ] 다국어 지원
- [ ] 애플 워치 연동

## 📊 성능 목표

- 세션 시작 로딩: < 2초
- 호흡 피드백 반응: < 0.1초
- 앱 초기 로딩: < 3초
- 부드러운 애니메이션: 60fps

## 🧪 테스트 시나리오

1. **회원가입 플로우**
   - 이메일/비밀번호 입력
   - 온보딩 설문
   - 홈 화면 진입

2. **명상 세션**
   - 시간 선택 (1/3/5분)
   - 태그 선택
   - 세션 진행
   - 완료 및 포인트 획득

3. **레벨업**
   - 여러 세션 완료
   - 100 MP 도달
   - 레벨업 확인

4. **Zen Garden**
   - 레벨에 따른 아이템 잠금 해제
   - 스킬 업그레이드

## 📞 지원

문제가 발생하거나 제안 사항이 있으면:
- GitHub Issues 등록
- 개발팀 연락

---

**프로젝트 버전**: 1.0.0  
**마지막 업데이트**: 2025.11.04  
**개발 상태**: MVP 완료, 프로토타입 단계

