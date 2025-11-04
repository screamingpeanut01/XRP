import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Text, Button, IconButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { doc, updateDoc, increment, getDoc } from 'firebase/firestore';
import { auth, db } from '../../services/firebase';
import { colors } from '../../styles/theme';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

export default function MeditationSessionScreen({ route, navigation }) {
  const { duration, tag } = route.params;
  const [timeLeft, setTimeLeft] = useState(duration * 60); // 초 단위
  const [isRunning, setIsRunning] = useState(false);
  const [breathPhase, setBreathPhase] = useState('inhale'); // inhale, hold, exhale
  const [focusScore, setFocusScore] = useState(100);
  
  const breathAnimation = useRef(new Animated.Value(0)).current;
  const intervalRef = useRef(null);
  const breathIntervalRef = useRef(null);

  useEffect(() => {
    startBreathAnimation();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (breathIntervalRef.current) clearInterval(breathIntervalRef.current);
    };
  }, []);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const startBreathAnimation = () => {
    const sequence = Animated.sequence([
      // 들숨 (4초)
      Animated.timing(breathAnimation, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true,
      }),
      // 참기 (4초)
      Animated.timing(breathAnimation, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true,
      }),
      // 날숨 (6초)
      Animated.timing(breathAnimation, {
        toValue: 0,
        duration: 6000,
        useNativeDriver: true,
      }),
    ]);

    Animated.loop(sequence).start();

    // 호흡 단계 변경 및 햅틱 피드백
    let phase = 0;
    breathIntervalRef.current = setInterval(() => {
      const phases = ['inhale', 'hold', 'exhale'];
      phase = (phase + 1) % 3;
      setBreathPhase(phases[phase]);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }, 4000);
  };

  const handleStartPause = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsRunning(!isRunning);
  };

  const handleSessionComplete = async () => {
    setIsRunning(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    try {
      const user = auth.currentUser;
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        
        // 포인트 계산 (시간 기반)
        const pointsEarned = duration * 10;

        // 사용자 데이터 업데이트
        await updateDoc(userRef, {
          momentumPoints: increment(pointsEarned),
          totalMeditationTime: increment(duration),
          meditationCount: increment(1),
        });

        // 세션 기록 저장
        const sessionData = {
          userId: user.uid,
          duration: duration,
          tag: tag,
          focusScore: focusScore,
          pointsEarned: pointsEarned,
          completedAt: new Date().toISOString(),
        };

        // TODO: sessions 컬렉션에 저장

        // 레벨업 체크
        const userDoc = await getDoc(userRef);
        const userData = userDoc.data();
        const newLevel = Math.floor(userData.momentumPoints / 100) + 1;
        
        if (newLevel > userData.level) {
          await updateDoc(userRef, { level: newLevel });
        }

        // 완료 화면으로 이동
        navigation.replace('Home');
        // TODO: 완료 모달 표시
      }
    } catch (error) {
      console.error('Error saving session:', error);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const breathScale = breathAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.5],
  });

  const getBreathText = () => {
    switch (breathPhase) {
      case 'inhale':
        return '들숨';
      case 'hold':
        return '참기';
      case 'exhale':
        return '날숨';
      default:
        return '';
    }
  };

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary, colors.tertiary]}
      style={styles.container}
    >
      {/* 헤더 */}
      <View style={styles.header}>
        <IconButton
          icon="close"
          size={24}
          iconColor={colors.white}
          onPress={() => navigation.goBack()}
        />
        <Text style={styles.tagText}>{tag ? SITUATION_TAGS[tag] : '명상'}</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* 타이머 */}
      <View style={styles.content}>
        <Text style={styles.timer}>{formatTime(timeLeft)}</Text>

        {/* 호흡 시각화 */}
        <View style={styles.breathContainer}>
          <Animated.View
            style={[
              styles.breathCircle,
              {
                transform: [{ scale: breathScale }],
              },
            ]}
          />
          <Text style={styles.breathText}>{getBreathText()}</Text>
        </View>

        {/* 가이드 텍스트 */}
        <Text style={styles.guideText}>
          {isRunning ? '호흡에 집중하세요' : '시작 버튼을 눌러주세요'}
        </Text>

        {/* 집중도 표시 */}
        <View style={styles.focusContainer}>
          <Text style={styles.focusLabel}>집중도</Text>
          <Text style={styles.focusScore}>{focusScore}%</Text>
        </View>
      </View>

      {/* 컨트롤 버튼 */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={handleStartPause}
        >
          <Text style={styles.controlButtonText}>
            {isRunning ? '일시정지' : '시작'}
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const SITUATION_TAGS = {
  'pre-meeting': '회의 전 긴장',
  'focus-boost': '오후 집중 부스트',
  'sleep': '잠들기 전',
  'stress': '스트레스 해소',
  'energy': '에너지 충전',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  tagText: {
    fontSize: 16,
    color: colors.white,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timer: {
    fontSize: 72,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 50,
  },
  breathContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 300,
  },
  breathCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 30,
  },
  breathText: {
    fontSize: 28,
    color: colors.white,
    fontWeight: '600',
  },
  guideText: {
    fontSize: 18,
    color: colors.white,
    opacity: 0.8,
    marginTop: 30,
  },
  focusContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  focusLabel: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.8,
  },
  focusScore: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.white,
    marginTop: 5,
  },
  controls: {
    paddingHorizontal: 40,
    paddingBottom: 50,
  },
  controlButton: {
    backgroundColor: colors.white,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
  },
  controlButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
});

