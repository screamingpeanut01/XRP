# MOMENTUM 상세 설정 가이드

## 📋 목차

1. [개발 환경 설정](#개발-환경-설정)
2. [Firebase 프로젝트 설정](#firebase-프로젝트-설정)
3. [Firestore 보안 규칙](#firestore-보안-규칙)
4. [환경별 설정](#환경별-설정)
5. [배포 준비](#배포-준비)

## 개발 환경 설정

### 필수 소프트웨어

1. **Node.js** (v16 이상)
   ```bash
   # 버전 확인
   node --version
   npm --version
   ```

2. **Git**
   ```bash
   git --version
   ```

3. **Expo CLI** (선택사항)
   ```bash
   npm install -g expo-cli
   ```

### 개발 도구 (선택사항)

- **VS Code**: 추천 에디터
  - Extensions:
    - React Native Tools
    - ESLint
    - Prettier
    - Firebase
- **Watchman** (Mac): 파일 변경 감지
  ```bash
  brew install watchman
  ```

## Firebase 프로젝트 설정

### 1. Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/) 접속
2. "프로젝트 추가" 클릭
3. 프로젝트 이름 입력: `momentum-meditation`
4. Google Analytics 설정 (선택사항)
5. 프로젝트 생성 완료

### 2. Web 앱 추가

1. 프로젝트 개요 > 앱 추가 (</> 웹 아이콘)
2. 앱 닉네임: `MOMENTUM Web`
3. Firebase Hosting 설정 체크 (선택사항)
4. "앱 등록" 클릭

### 3. 구성 정보 복사

SDK 설정 및 구성 화면에서 `firebaseConfig` 객체를 복사합니다:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### 4. 앱에 구성 적용

```bash
# firebase-config.js 파일 생성
cp firebase-config.example.js firebase-config.js
```

`firebase-config.js` 파일을 열고 복사한 구성 정보를 붙여넣습니다:

```javascript
export const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "YOUR_ACTUAL_AUTH_DOMAIN",
  projectId: "YOUR_ACTUAL_PROJECT_ID",
  storageBucket: "YOUR_ACTUAL_STORAGE_BUCKET",
  messagingSenderId: "YOUR_ACTUAL_MESSAGING_SENDER_ID",
  appId: "YOUR_ACTUAL_APP_ID"
};
```

### 5. Authentication 설정

1. Firebase Console > Build > Authentication
2. "시작하기" 클릭
3. 로그인 방법 탭 선택
4. 이메일/비밀번호 활성화:
   - "이메일/비밀번호" 클릭
   - 사용 설정 토글
   - 저장

#### 소셜 로그인 추가 (선택사항)

**Google 로그인:**
1. Google 선택 > 사용 설정
2. 프로젝트 지원 이메일 선택
3. 저장

**Apple 로그인:**
- iOS 앱에만 적용
- Apple Developer 계정 필요

### 6. Firestore Database 설정

1. Firebase Console > Build > Firestore Database
2. "데이터베이스 만들기" 클릭
3. 보안 규칙:
   - **프로덕션 모드**: 보안 규칙 직접 설정 (추천)
   - **테스트 모드**: 30일 동안 모든 읽기/쓰기 허용 (개발용)
4. Cloud Firestore 위치 선택:
   - `asia-northeast3` (Seoul) 추천
5. "사용 설정" 클릭

### 7. Firestore 컬렉션 생성

Firestore는 첫 데이터 입력 시 자동으로 컬렉션이 생성되지만, 미리 생성할 수도 있습니다:

1. Firestore Database > 데이터 탭
2. "컬렉션 시작" 클릭
3. 컬렉션 ID: `users`
4. 첫 문서는 앱에서 자동 생성됩니다

## Firestore 보안 규칙

### 기본 보안 규칙

Firebase Console > Firestore Database > 규칙 탭에서 다음 규칙을 설정하세요:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 사용자 문서: 본인만 읽기/쓰기 가능
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // 세션 기록 (하위 컬렉션)
    match /users/{userId}/sessions/{sessionId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 고급 보안 규칙 (프로덕션)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 헬퍼 함수: 인증된 사용자 확인
    function isAuthenticated() {
      return request.auth != null;
    }
    
    // 헬퍼 함수: 본인 확인
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    // 사용자 문서
    match /users/{userId} {
      allow read: if isOwner(userId);
      allow create: if isAuthenticated() && request.auth.uid == userId;
      allow update: if isOwner(userId) && 
        request.resource.data.keys().hasAll(['email', 'nickname', 'momentumPoints']);
      allow delete: if isOwner(userId);
    }
    
    // 세션 기록
    match /users/{userId}/sessions/{sessionId} {
      allow read, write: if isOwner(userId);
    }
    
    // Zen Garden 아이템
    match /users/{userId}/zenGardenItems/{itemId} {
      allow read, write: if isOwner(userId);
    }
  }
}
```

보안 규칙을 복사하여 `FIREBASE_RULES.txt` 파일에 저장했습니다.

## 환경별 설정

### 개발 환경

```bash
# .env.development (선택사항)
NODE_ENV=development
EXPO_PUBLIC_ENV=development
```

### 프로덕션 환경

```bash
# .env.production (선택사항)
NODE_ENV=production
EXPO_PUBLIC_ENV=production
```

## 배포 준비

### iOS 배포 준비

1. **Apple Developer 계정** 필요 ($99/년)
2. **번들 ID 설정**:
   - `app.json`에서 `ios.bundleIdentifier` 확인
   - 예: `com.momentum.meditation`

3. **아이콘 및 스플래시 스크린**:
   - `assets/icon.png` (1024x1024)
   - `assets/splash.png` (1284x2778)

4. **빌드**:
   ```bash
   eas build --platform ios
   ```

### Android 배포 준비

1. **Google Play Console 계정** 필요
2. **패키지 이름 설정**:
   - `app.json`에서 `android.package` 확인
   - 예: `com.momentum.meditation`

3. **아이콘 및 스플래시 스크린**:
   - `assets/adaptive-icon.png` (1024x1024)

4. **빌드**:
   ```bash
   eas build --platform android
   ```

### Expo Application Services (EAS) 설정

```bash
# EAS CLI 설치
npm install -g eas-cli

# Expo 계정으로 로그인
eas login

# 프로젝트 설정
eas build:configure

# 빌드 실행
eas build --platform all
```

## 테스트 계정 생성

개발 및 테스트용 계정을 미리 생성해두면 편리합니다:

```javascript
// 테스트 계정
Email: test@momentum.app
Password: test123456

Email: demo@momentum.app
Password: demo123456
```

## 문제 해결

### Firebase 초기화 오류

```bash
# firebase-config.js 파일 확인
# 모든 필드가 올바르게 입력되었는지 확인
```

### Firestore 권한 오류

```
Error: Missing or insufficient permissions
```

해결:
1. Firestore 보안 규칙 확인
2. Authentication이 올바르게 작동하는지 확인
3. 테스트 모드로 임시 변경하여 확인

### iOS 빌드 오류

```bash
# CocoaPods 재설치
cd ios
pod install
cd ..
```

### Android 빌드 오류

```bash
# Gradle 캐시 삭제
cd android
./gradlew clean
cd ..
```

## 다음 단계

- [빠른 시작 가이드](./QUICK_START.md)
- [프로젝트 개요](./PROJECT_OVERVIEW.md)
- [Firebase Console](https://console.firebase.google.com/)
- [Expo 문서](https://docs.expo.dev/)

## 추가 리소스

- [Firebase 문서](https://firebase.google.com/docs)
- [React Native 문서](https://reactnative.dev/)
- [Expo 가이드](https://docs.expo.dev/guides/)

