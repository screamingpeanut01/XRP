# MOMENTUM 앱 설정 가이드

## Firebase 설정하기

### 1. Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/)에 접속
2. "프로젝트 추가" 클릭
3. 프로젝트 이름: "MOMENTUM" 입력
4. Google Analytics 설정 (선택사항)
5. 프로젝트 생성 완료

### 2. Firebase Authentication 설정

1. Firebase Console에서 "Authentication" 메뉴 선택
2. "시작하기" 클릭
3. "Sign-in method" 탭에서 다음을 활성화:
   - 이메일/비밀번호
   - Google (선택사항)
   - Apple (선택사항)

### 3. Cloud Firestore 설정

1. Firebase Console에서 "Firestore Database" 메뉴 선택
2. "데이터베이스 만들기" 클릭
3. 보안 규칙 모드 선택:
   - 테스트 모드로 시작 (개발용)
   - 또는 아래 규칙 사용:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 사용자는 자신의 데이터만 읽고 쓸 수 있음
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // 세션 데이터
    match /sessions/{sessionId} {
      allow read, write: if request.auth != null && request.resource.data.userId == request.auth.uid;
    }
  }
}
```

4. 위치 선택 (asia-northeast3 - 서울 권장)

### 4. Firebase 웹 앱 추가

1. Firebase 프로젝트 설정 > 일반 탭
2. "앱 추가" > 웹 앱 아이콘 클릭
3. 앱 닉네임 입력: "MOMENTUM Web"
4. Firebase SDK 설정 코드 복사

### 5. firebase-config.js 파일 생성

프로젝트 루트에 `firebase-config.js` 파일 생성:

```javascript
export const firebaseConfig = {
  apiKey: "복사한_API_KEY",
  authDomain: "프로젝트ID.firebaseapp.com",
  projectId: "프로젝트ID",
  storageBucket: "프로젝트ID.appspot.com",
  messagingSenderId: "메시징_센더_ID",
  appId: "앱_ID"
};
```

## 개발 환경 설정

### 1. Node.js 설치

- [Node.js 공식 웹사이트](https://nodejs.org/)에서 LTS 버전 다운로드
- 설치 확인: `node --version` (v16 이상 필요)

### 2. Expo CLI 설치

```bash
npm install -g expo-cli
```

### 3. 의존성 설치

프로젝트 폴더에서:

```bash
npm install
```

### 4. 개발 서버 실행

```bash
npm start
```

또는

```bash
expo start
```

### 5. 앱 테스트

#### iOS (Mac만 가능)
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### 웹 브라우저
```bash
npm run web
```

#### Expo Go 앱 사용
1. 모바일에 Expo Go 앱 설치 (App Store/Play Store)
2. QR 코드 스캔하여 앱 실행

## 소셜 로그인 설정 (선택사항)

### Google 로그인

1. Firebase Console > Authentication > Sign-in method
2. Google 제공업체 활성화
3. Expo 앱에 Google 로그인 구성:

```bash
expo install @react-native-google-signin/google-signin
```

### Apple 로그인 (iOS만)

1. Apple Developer 계정 필요
2. Firebase Console에서 Apple 제공업체 활성화
3. Expo 앱 설정

## 문제 해결

### Firebase 연결 오류
- `firebase-config.js` 파일이 올바르게 생성되었는지 확인
- Firebase 프로젝트의 API 키가 정확한지 확인

### 패키지 설치 오류
```bash
# node_modules 삭제 후 재설치
rm -rf node_modules
npm install
```

### Expo 캐시 초기화
```bash
expo start -c
```

### iOS 시뮬레이터 오류
```bash
# Xcode 설치 확인
xcode-select --install
```

### Android 에뮬레이터 오류
- Android Studio 설치 및 AVD 설정 확인
- ANDROID_HOME 환경 변수 설정 확인

## 프로덕션 빌드

### Android APK
```bash
expo build:android
```

### iOS IPA
```bash
expo build:ios
```

### EAS Build (권장)
```bash
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

## 추가 리소스

- [Expo 공식 문서](https://docs.expo.dev/)
- [Firebase 공식 문서](https://firebase.google.com/docs)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [React Navigation](https://reactnavigation.org/)

## 지원

문제가 발생하면 이슈를 등록해주세요.

