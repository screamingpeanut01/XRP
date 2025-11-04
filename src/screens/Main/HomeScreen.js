import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../contexts/AuthContext';
import { colors, spacing, typography, borderRadius, shadows } from '../../styles/theme';
import { sessionDurations, sessionTags, calculateLevel } from '../../utils/meditationHelpers';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { userProfile } = useAuth();

  const level = userProfile ? calculateLevel(userProfile.momentumPoints || 0) : 1;
  const points = userProfile?.momentumPoints || 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 헤더 */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>안녕하세요,</Text>
            <Text style={styles.username}>{userProfile?.nickname || 'User'}님</Text>
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => navigation.navigate('Profile')}
          >
            <Text style={styles.profileEmoji}>👤</Text>
          </TouchableOpacity>
        </View>

        {/* 레벨 카드 */}
        <View style={styles.levelCard}>
          <LinearGradient
            colors={[colors.primary, colors.primaryLight]}
            style={styles.levelGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.levelInfo}>
              <Text style={styles.levelLabel}>현재 레벨</Text>
              <Text style={styles.levelNumber}>{level}</Text>
            </View>
            <View style={styles.pointsInfo}>
              <Text style={styles.pointsLabel}>Momentum Points</Text>
              <Text style={styles.pointsNumber}>{points}</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('ZenGarden')}
          >
            <Text style={styles.quickActionEmoji}>🌳</Text>
            <Text style={styles.quickActionText}>Zen Garden</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('Stats')}
          >
            <Text style={styles.quickActionEmoji}>📊</Text>
            <Text style={styles.quickActionText}>통계</Text>
          </TouchableOpacity>
        </View>

        {/* 세션 시작 섹션 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>빠른 세션 시작</Text>
          <Text style={styles.sectionSubtitle}>
            원하는 시간을 선택하세요
          </Text>
          <View style={styles.durationGrid}>
            {sessionDurations.map((duration) => (
              <SessionDurationCard
                key={duration.value}
                duration={duration}
                onPress={() =>
                  navigation.navigate('MeditationSession', {
                    duration: duration.value,
                  })
                }
              />
            ))}
          </View>
        </View>

        {/* 상황별 세션 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>상황별 명상</Text>
          <Text style={styles.sectionSubtitle}>
            지금 어떤 상황인가요?
          </Text>
          <View style={styles.tagsContainer}>
            {Object.entries(sessionTags).map(([key, tag]) => (
              <TouchableOpacity
                key={key}
                style={[styles.tagButton, { borderColor: tag.color }]}
                onPress={() =>
                  navigation.navigate('MeditationSession', {
                    duration: 3,
                    tag: key,
                  })
                }
              >
                <Text style={styles.tagEmoji}>{tag.icon}</Text>
                <Text style={styles.tagLabel}>{tag.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 통계 미리보기 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>오늘의 활동</Text>
          <View style={styles.statsPreview}>
            <StatsPreviewItem
              label="총 세션"
              value={userProfile?.totalSessions || 0}
              emoji="🧘"
            />
            <StatsPreviewItem
              label="총 시간"
              value={`${userProfile?.totalMeditationTime || 0}분`}
              emoji="⏱️"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const SessionDurationCard = ({ duration, onPress }) => (
  <TouchableOpacity style={styles.durationCard} onPress={onPress}>
    <LinearGradient
      colors={[colors.backgroundCard, colors.primaryDark]}
      style={styles.durationGradient}
    >
      <Text style={styles.durationValue}>{duration.value}분</Text>
      <Text style={styles.durationDescription}>{duration.description}</Text>
      <View style={styles.durationButton}>
        <Text style={styles.durationButtonText}>시작 →</Text>
      </View>
    </LinearGradient>
  </TouchableOpacity>
);

const StatsPreviewItem = ({ label, value, emoji }) => (
  <View style={styles.statsPreviewItem}>
    <Text style={styles.statsPreviewEmoji}>{emoji}</Text>
    <Text style={styles.statsPreviewValue}>{value}</Text>
    <Text style={styles.statsPreviewLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  greeting: {
    ...typography.bodySecondary,
    fontSize: 16,
  },
  username: {
    ...typography.h2,
    fontSize: 28,
  },
  profileButton: {
    width: 50,
    height: 50,
    backgroundColor: colors.backgroundCard,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  profileEmoji: {
    fontSize: 24,
  },
  levelCard: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.medium,
  },
  levelGradient: {
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  levelInfo: {
    flex: 1,
  },
  levelLabel: {
    color: colors.white,
    fontSize: 14,
    opacity: 0.9,
  },
  levelNumber: {
    color: colors.white,
    fontSize: 48,
    fontWeight: 'bold',
    marginTop: spacing.xs,
  },
  pointsInfo: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  pointsLabel: {
    color: colors.white,
    fontSize: 12,
    opacity: 0.9,
  },
  pointsNumber: {
    color: colors.white,
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: spacing.xs,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: colors.backgroundCard,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    alignItems: 'center',
    gap: spacing.sm,
  },
  quickActionEmoji: {
    fontSize: 32,
  },
  quickActionText: {
    ...typography.body,
    fontSize: 14,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    ...typography.bodySecondary,
    marginBottom: spacing.md,
  },
  durationGrid: {
    gap: spacing.md,
  },
  durationCard: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.medium,
  },
  durationGradient: {
    padding: spacing.lg,
  },
  durationValue: {
    ...typography.h2,
    fontSize: 32,
    color: colors.primary,
  },
  durationDescription: {
    ...typography.bodySecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  durationButton: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
  },
  durationButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tagButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    gap: spacing.xs,
  },
  tagEmoji: {
    fontSize: 18,
  },
  tagLabel: {
    ...typography.body,
    fontSize: 14,
  },
  statsPreview: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statsPreviewItem: {
    flex: 1,
    backgroundColor: colors.backgroundCard,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    alignItems: 'center',
  },
  statsPreviewEmoji: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  statsPreviewValue: {
    ...typography.h3,
    fontSize: 24,
  },
  statsPreviewLabel: {
    ...typography.bodySecondary,
    fontSize: 12,
    marginTop: spacing.xs,
  },
});

export default HomeScreen;

