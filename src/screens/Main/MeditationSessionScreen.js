import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated,
  Dimensions,
  Modal,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../contexts/AuthContext';
import { colors, spacing, typography, borderRadius } from '../../styles/theme';
import {
  createBreathingCycle,
  calculatePoints,
  emotionTags,
  sessionTags,
} from '../../utils/meditationHelpers';
import { doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../../services/firebase';

const { width, height } = Dimensions.get('window');

const MeditationSessionScreen = ({ route, navigation }) => {
  const { duration = 3, tag } = route.params || {};
  const { user, userProfile, updateUserProfile } = useAuth();

  const [sessionState, setSessionState] = useState('ready'); // ready, active, paused, completed
  const [timeRemaining, setTimeRemaining] = useState(duration * 60);
  const [breathPhase, setBreathPhase] = useState('inhale'); // inhale, holdIn, exhale, holdOut
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [selectedEmotions, setSelectedEmotions] = useState([]);

  const breathingCycle = createBreathingCycle(16);
  const circleScale = useRef(new Animated.Value(0.5)).current;
  const circleOpacity = useRef(new Animated.Value(0.6)).current;

  // 타이머
  useEffect(() => {
    let interval;
    if (sessionState === 'active' && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && sessionState === 'active') {
      handleSessionComplete();
    }
    return () => clearInterval(interval);
  }, [sessionState, timeRemaining]);

  // 호흡 애니메이션
  useEffect(() => {
    if (sessionState !== 'active') return;

    const runBreathingCycle = () => {
      // 들숨
      setBreathPhase('inhale');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      Animated.parallel([
        Animated.timing(circleScale, {
          toValue: 1,
          duration: breathingCycle.inhale * 1000,
          useNativeDriver: true,
        }),
        Animated.timing(circleOpacity, {
          toValue: 1,
          duration: breathingCycle.inhale * 1000,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // 숨 참기 (들숨 후)
        setBreathPhase('holdIn');
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setTimeout(() => {
          // 날숨
          setBreathPhase('exhale');
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          Animated.parallel([
            Animated.timing(circleScale, {
              toValue: 0.5,
              duration: breathingCycle.exhale * 1000,
              useNativeDriver: true,
            }),
            Animated.timing(circleOpacity, {
              toValue: 0.6,
              duration: breathingCycle.exhale * 1000,
              useNativeDriver: true,
            }),
          ]).start(() => {
            // 숨 참기 (날숨 후)
            setBreathPhase('holdOut');
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setTimeout(() => {
              runBreathingCycle();
            }, breathingCycle.holdOut * 1000);
          });
        }, breathingCycle.holdIn * 1000);
      });
    };

    runBreathingCycle();
  }, [sessionState]);

  const handleStart = () => {
    setSessionState('active');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handlePause = () => {
    setSessionState('paused');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleResume = () => {
    setSessionState('active');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleStop = () => {
    navigation.goBack();
  };

  const handleSessionComplete = async () => {
    setSessionState('completed');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // 포인트 계산
    const earnedPoints = calculatePoints(duration, 85);

    // Firestore 업데이트
    if (user) {
      try {
        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, {
          momentumPoints: increment(earnedPoints),
          totalSessions: increment(1),
          totalMeditationTime: increment(duration),
        });

        // 로컬 상태 업데이트
        await updateUserProfile({
          momentumPoints: (userProfile?.momentumPoints || 0) + earnedPoints,
          totalSessions: (userProfile?.totalSessions || 0) + 1,
          totalMeditationTime: (userProfile?.totalMeditationTime || 0) + duration,
        });
      } catch (error) {
        console.error('Error updating session data:', error);
      }
    }

    setShowCompletionModal(true);
  };

  const handleEmotionSelect = (emotionId) => {
    if (selectedEmotions.includes(emotionId)) {
      setSelectedEmotions(selectedEmotions.filter((id) => id !== emotionId));
    } else {
      setSelectedEmotions([...selectedEmotions, emotionId]);
    }
  };

  const handleFinish = () => {
    setShowCompletionModal(false);
    navigation.goBack();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getBreathPhaseText = () => {
    switch (breathPhase) {
      case 'inhale':
        return '들이쉬세요';
      case 'holdIn':
        return '잠시 멈추세요';
      case 'exhale':
        return '내쉬세요';
      case 'holdOut':
        return '잠시 멈추세요';
      default:
        return '';
    }
  };

  const earnedPoints = calculatePoints(duration, 85);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.background, colors.primaryDark, colors.background]}
        style={styles.gradient}
      >
        {/* 헤더 */}
        <View style={styles.header}>
          {sessionState === 'ready' && (
            <TouchableOpacity onPress={handleStop}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* 메인 컨텐츠 */}
        <View style={styles.content}>
          {sessionState === 'ready' ? (
            // 준비 화면
            <View style={styles.readyContent}>
              <Text style={styles.readyTitle}>{duration}분 명상</Text>
              {tag && sessionTags[tag] && (
                <View style={styles.tagBadge}>
                  <Text style={styles.tagBadgeEmoji}>{sessionTags[tag].icon}</Text>
                  <Text style={styles.tagBadgeText}>{sessionTags[tag].label}</Text>
                </View>
              )}
              <Text style={styles.readySubtitle}>
                편안한 자세로 앉아주세요{'\n'}
                호흡에 집중할 준비가 되면 시작하세요
              </Text>
              <TouchableOpacity style={styles.startButton} onPress={handleStart}>
                <LinearGradient
                  colors={[colors.primary, colors.primaryLight]}
                  style={styles.startButtonGradient}
                >
                  <Text style={styles.startButtonText}>시작</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          ) : (
            // 세션 진행 화면
            <>
              <View style={styles.timerContainer}>
                <Text style={styles.timerText}>{formatTime(timeRemaining)}</Text>
              </View>

              {/* 호흡 원 */}
              <View style={styles.breathCircleContainer}>
                <Animated.View
                  style={[
                    styles.breathCircle,
                    {
                      transform: [{ scale: circleScale }],
                      opacity: circleOpacity,
                    },
                  ]}
                >
                  <LinearGradient
                    colors={[colors.primary, colors.primaryLight, colors.accent]}
                    style={styles.breathCircleGradient}
                  />
                </Animated.View>
              </View>

              <Text style={styles.breathPhaseText}>{getBreathPhaseText()}</Text>

              {/* 컨트롤 버튼 */}
              <View style={styles.controls}>
                {sessionState === 'active' ? (
                  <TouchableOpacity style={styles.controlButton} onPress={handlePause}>
                    <Text style={styles.controlButtonText}>일시정지</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity style={styles.controlButton} onPress={handleResume}>
                    <Text style={styles.controlButtonText}>계속하기</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  style={[styles.controlButton, styles.stopButton]}
                  onPress={handleStop}
                >
                  <Text style={styles.stopButtonText}>종료</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </LinearGradient>

      {/* 완료 모달 */}
      <Modal
        visible={showCompletionModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowCompletionModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>🎉 세션 완료!</Text>
            <Text style={styles.modalSubtitle}>
              {duration}분간 수고하셨어요
            </Text>

            <View style={styles.pointsCard}>
              <Text style={styles.pointsLabel}>획득한 포인트</Text>
              <Text style={styles.pointsValue}>+{earnedPoints}</Text>
            </View>

            <View style={styles.emotionSection}>
              <Text style={styles.emotionTitle}>지금 기분이 어떤가요?</Text>
              <View style={styles.emotionTags}>
                {emotionTags.map((emotion) => (
                  <TouchableOpacity
                    key={emotion.id}
                    style={[
                      styles.emotionTag,
                      selectedEmotions.includes(emotion.id) &&
                        styles.emotionTagSelected,
                    ]}
                    onPress={() => handleEmotionSelect(emotion.id)}
                  >
                    <Text style={styles.emotionEmoji}>{emotion.emoji}</Text>
                    <Text style={styles.emotionLabel}>{emotion.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
              <LinearGradient
                colors={[colors.primary, colors.primaryLight]}
                style={styles.finishButtonGradient}
              >
                <Text style={styles.finishButtonText}>완료</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  gradient: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    alignItems: 'flex-end',
  },
  closeButton: {
    fontSize: 32,
    color: colors.text,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  readyContent: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  readyTitle: {
    ...typography.h1,
    fontSize: 36,
  },
  tagBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryGlow,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  tagBadgeEmoji: {
    fontSize: 20,
  },
  tagBadgeText: {
    ...typography.body,
    fontSize: 16,
  },
  readySubtitle: {
    ...typography.bodySecondary,
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
  },
  startButton: {
    marginTop: spacing.xl,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    width: 200,
  },
  startButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  startButtonText: {
    color: colors.white,
    fontSize: 24,
    fontWeight: 'bold',
  },
  timerContainer: {
    marginBottom: spacing.xxl,
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.text,
  },
  breathCircleContainer: {
    width: width * 0.7,
    height: width * 0.7,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: spacing.xxl,
  },
  breathCircle: {
    width: '100%',
    height: '100%',
    borderRadius: width * 0.35,
    overflow: 'hidden',
  },
  breathCircleGradient: {
    flex: 1,
  },
  breathPhaseText: {
    ...typography.h2,
    fontSize: 28,
    marginTop: spacing.xxl,
  },
  controls: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xxl,
  },
  controlButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.md,
  },
  controlButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  stopButton: {
    backgroundColor: colors.backgroundCard,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  stopButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalContent: {
    backgroundColor: colors.backgroundLight,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    padding: spacing.xl,
    gap: spacing.lg,
  },
  modalTitle: {
    ...typography.h2,
    textAlign: 'center',
  },
  modalSubtitle: {
    ...typography.bodySecondary,
    textAlign: 'center',
    fontSize: 16,
  },
  pointsCard: {
    backgroundColor: colors.primaryGlow,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  pointsLabel: {
    ...typography.bodySecondary,
    fontSize: 14,
  },
  pointsValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.sm,
  },
  emotionSection: {
    gap: spacing.md,
  },
  emotionTitle: {
    ...typography.h4,
    textAlign: 'center',
  },
  emotionTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'center',
  },
  emotionTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    borderColor: colors.primaryDark,
    gap: spacing.xs,
  },
  emotionTagSelected: {
    backgroundColor: colors.primaryGlow,
    borderColor: colors.primary,
  },
  emotionEmoji: {
    fontSize: 18,
  },
  emotionLabel: {
    ...typography.body,
    fontSize: 14,
  },
  finishButton: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    marginTop: spacing.md,
  },
  finishButtonGradient: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  finishButtonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default MeditationSessionScreen;

