import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Firebase 설정을 임포트합니다
// 실제 사용 시 firebase-config.js 파일을 생성해야 합니다
let firebaseConfig;
try {
  firebaseConfig = require('../../firebase-config').firebaseConfig;
} catch (error) {
  // 개발/테스트용 기본 설정
  console.warn('Firebase config not found, using demo config');
  firebaseConfig = {
    apiKey: "demo-api-key",
    authDomain: "demo.firebaseapp.com",
    projectId: "demo-project",
    storageBucket: "demo.appspot.com",
    messagingSenderId: "123456789",
    appId: "demo-app-id"
  };
}

// Firebase 초기화
const app = initializeApp(firebaseConfig);

// Auth 초기화 (React Native용 persistence 사용)
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
} catch (error) {
  auth = getAuth(app);
}

// Firestore 초기화
const db = getFirestore(app);

export { auth, db };
export default app;

