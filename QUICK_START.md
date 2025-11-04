# MOMENTUM 빠른 시작 가이드

## 🚀 5분 안에 앱 실행하기

### 1단계: 환경 준비 (1분)

필요한 프로그램이 설치되어 있는지 확인하세요:

```bash
node --version    # v16 이상이어야 합니다
npm --version     # v7 이상이어야 합니다
```

설치되어 있지 않다면:
- [Node.js 다운로드](https://nodejs.org/)

### 2단계: 프로젝트 설정 (2분)

```bash
# 1. 의존성 설치
npm install

# 2. Expo CLI 설치 (선택사항)
npm install -g expo-cli
```

### 3단계: Firebase 설정 (2분)

#### Option A: 데모 모드로 실행 (추천 - 빠른 테스트용)

Firebase 설정 없이 바로 실행 가능합니다! 앱이 데모 모드로 작동합니다.

```bash
npm start
```

#### Option B: 실제 Firebase 연동

1. [Firebase Console](https://console.firebase.google.com/) 접속
2. 새 프로젝트 생성
3. 프로젝트 설정 > 일반 > 앱 추가 (Web)
4. SDK 설정 및 구성 복사

```bash
# firebase-config.js 파일 생성
cp firebase-config.example.js firebase-config.js

# firebase-config.js를 편집하여 실제 값 입력
```

5. Firebase Console에서 설정:
   - **Authentication** > 로그인 방법 > 이메일/비밀번호 활성화
   - **Firestore Database** > 데이터베이스 만들기 (테스트 모드로 시작)

### 4단계: 앱 실행

```bash
npm start
```

터미널에 QR 코드가 표시됩니다:

#### iOS에서 실행
- Mac에서 `i` 키를 눌러 iOS 시뮬레이터 시작
- 또는 iPhone에서 Camera 앱으로 QR 코드 스캔 (Expo Go 필요)

#### Android에서 실행
- `a` 키를 눌러 Android 에뮬레이터 시작
- 또는 Android 폰에서 Expo Go 앱으로 QR 코드 스캔

#### 웹에서 실행
- `w` 키를 눌러 브라우저에서 실행

## 📱 Expo Go 앱 설치

실제 기기에서 테스트하려면:

- [iOS용 Expo Go](https://apps.apple.com/app/expo-go/id982107779)
- [Android용 Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent)

## 🎯 첫 사용 가이드

### 1. 회원가입
- 앱을 처음 실행하면 Onboarding 화면이 나타납니다
- "시작하기" 버튼을 누르세요
- 이메일과 비밀번호를 입력하세요
- 닉네임을 설정하세요
- 스트레스 수준을 선택하세요

### 2. 첫 명상 시작
- 홈 화면에서 "1분", "3분", "5분" 중 선택
- "시작" 버튼을 누르세요
- 화면의 원을 보며 호흡하세요:
  - 원이 커질 때: 들이쉬세요
  - 원이 작아질 때: 내쉬세요
- 핸드폰의 진동(햅틱)을 느껴보세요

### 3. 포인트 획득
- 세션을 완료하면 Momentum Points를 획득합니다
- 포인트로 레벨이 올라갑니다
- 감정 태그를 선택하여 기록하세요

### 4. Zen Garden 꾸미기
- 홈 화면에서 "Zen Garden" 버튼
- "상점" 버튼으로 아이템 구매
- 정원을 나만의 공간으로 꾸며보세요

## 🛠️ 문제 해결

### 앱이 실행되지 않아요

```bash
# 캐시 삭제 후 재시작
npm start -- --clear
```

### 의존성 오류가 나요

```bash
# node_modules 삭제 후 재설치
rm -rf node_modules
npm install
```

### Firebase 연결 오류

- `firebase-config.js` 파일이 올바르게 생성되었는지 확인
- Firebase Console에서 Authentication과 Firestore가 활성화되었는지 확인
- 데모 모드로 실행 (Firebase 설정 없이도 작동)

### iOS 시뮬레이터가 실행되지 않아요

- Xcode가 설치되어 있어야 합니다 (Mac only)
- `xcode-select --install` 실행

### Android 에뮬레이터가 실행되지 않아요

- Android Studio가 설치되어 있어야 합니다
- AVD (Android Virtual Device)가 생성되어 있어야 합니다

## 📚 다음 단계

- [프로젝트 구조 이해하기](./PROJECT_OVERVIEW.md)
- [Firebase 완전히 설정하기](./SETUP_GUIDE.md)
- [기능 요구사항 보기](./MOMENTUM_기능요구.md)

## 💡 유용한 명령어

```bash
# 앱 시작
npm start

# iOS 시뮬레이터로 실행
npm run ios

# Android 에뮬레이터로 실행
npm run android

# 웹 브라우저로 실행
npm run web

# 캐시 삭제 후 시작
npm start -- --clear
```

## 🎉 완료!

이제 MOMENTUM 앱을 사용할 준비가 되었습니다!

질문이 있으시면 이슈를 등록해주세요.

