import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../contexts/AuthContext';
import { colors, spacing, typography, borderRadius, shadows } from '../../styles/theme';
import { calculateLevel, skillTree } from '../../utils/meditationHelpers';

const { width } = Dimensions.get('window');

const StatsScreen = () => {
  const { userProfile } = useAuth();

  const totalSessions = userProfile?.totalSessions || 0;
  const totalTime = userProfile?.totalMeditationTime || 0;
  const points = userProfile?.momentumPoints || 0;
  const level = calculateLevel(points);

  const skills = userProfile?.skills || { focus: 0, calm: 0, recovery: 0 };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 전체 통계 카드 */}
        <View style={styles.overviewCard}>
          <LinearGradient
            colors={[colors.primary, colors.primaryLight]}
            style={styles.overviewGradient}
          >
            <Text style={styles.overviewTitle}>전체 통계</Text>
            <View style={styles.overviewStats}>
              <StatItem label="레벨" value={level} emoji="⭐" />
              <StatItem label="총 세션" value={totalSessions} emoji="🧘" />
              <StatItem label="총 시간" value={`${totalTime}분`} emoji="⏱️" />
            </View>
          </LinearGradient>
        </View>

        {/* 스킬 트리 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>스킬 트리</Text>
          <Text style={styles.sectionSubtitle}>
            명상을 통해 세 가지 스킬을 성장시키세요
          </Text>

          <View style={styles.skillsContainer}>
            {Object.entries(skillTree).map(([key, skill]) => (
              <SkillCard
                key={key}
                skill={skill}
                currentLevel={skills[key] || 0}
                totalPoints={points}
              />
            ))}
          </View>
        </View>

        {/* 주간 활동 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>주간 활동</Text>
          <Text style={styles.sectionSubtitle}>
            최근 7일간의 명상 기록
          </Text>

          <View style={styles.weeklyChart}>
            {[...Array(7)].map((_, index) => {
              const day = ['일', '월', '화', '수', '목', '금', '토'][(new Date().getDay() - 6 + index + 7) % 7];
              const sessions = Math.floor(Math.random() * 5); // 데모용 랜덤 데이터
              return (
                <WeeklyBar key={index} day={day} sessions={sessions} />
              );
            })}
          </View>
        </View>

        {/* 달성 현황 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>달성 현황</Text>
          <View style={styles.achievementsContainer}>
            <AchievementCard
              emoji="🔥"
              title="연속 명상"
              description="3일 연속 명상하기"
              completed={true}
            />
            <AchievementCard
              emoji="🌟"
              title="첫 걸음"
              description="첫 명상 세션 완료"
              completed={totalSessions > 0}
            />
            <AchievementCard
              emoji="💎"
              title="열정가"
              description="10회 세션 완료"
              completed={totalSessions >= 10}
            />
            <AchievementCard
              emoji="🏆"
              title="마스터"
              description="레벨 10 달성"
              completed={level >= 10}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const StatItem = ({ label, value, emoji }) => (
  <View style={styles.statItem}>
    <Text style={styles.statEmoji}>{emoji}</Text>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const SkillCard = ({ skill, currentLevel, totalPoints }) => {
  const progress = Math.min((currentLevel / 3) * 100, 100);

  return (
    <View style={styles.skillCard}>
      <View style={styles.skillHeader}>
        <Text style={styles.skillIcon}>{skill.icon}</Text>
        <View style={styles.skillInfo}>
          <Text style={styles.skillName}>{skill.name}</Text>
          <Text style={styles.skillLevel}>레벨 {currentLevel}/3</Text>
        </View>
      </View>
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>
    </View>
  );
};

const WeeklyBar = ({ day, sessions }) => {
  const height = Math.max(sessions * 20, 10);
  
  return (
    <View style={styles.weeklyBarContainer}>
      <View style={[styles.weeklyBar, { height }]}>
        <LinearGradient
          colors={[colors.primaryLight, colors.primary]}
          style={styles.weeklyBarGradient}
        />
      </View>
      <Text style={styles.weeklyDay}>{day}</Text>
    </View>
  );
};

const AchievementCard = ({ emoji, title, description, completed }) => (
  <View style={[styles.achievementCard, !completed && styles.achievementCardLocked]}>
    <Text style={styles.achievementEmoji}>{emoji}</Text>
    <Text style={styles.achievementTitle}>{title}</Text>
    <Text style={styles.achievementDescription}>{description}</Text>
    {completed && (
      <View style={styles.completedBadge}>
        <Text style={styles.completedBadgeText}>✓ 완료</Text>
      </View>
    )}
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
  overviewCard: {
    margin: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.large,
  },
  overviewGradient: {
    padding: spacing.lg,
  },
  overviewTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: spacing.md,
  },
  overviewStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statEmoji: {
    fontSize: 32,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  statLabel: {
    fontSize: 12,
    color: colors.white,
    opacity: 0.9,
    marginTop: spacing.xs,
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
  skillsContainer: {
    gap: spacing.md,
  },
  skillCard: {
    backgroundColor: colors.backgroundCard,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primaryDark,
  },
  skillHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  skillIcon: {
    fontSize: 36,
    marginRight: spacing.md,
  },
  skillInfo: {
    flex: 1,
  },
  skillName: {
    ...typography.h4,
    fontSize: 18,
  },
  skillLevel: {
    ...typography.bodySecondary,
    fontSize: 14,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: colors.backgroundLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  weeklyChart: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 150,
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.primaryDark,
  },
  weeklyBarContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  weeklyBar: {
    width: 30,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing.xs,
  },
  weeklyBarGradient: {
    flex: 1,
  },
  weeklyDay: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  achievementsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  achievementCard: {
    width: (width - spacing.lg * 2 - spacing.md) / 2,
    backgroundColor: colors.backgroundCard,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
  },
  achievementCardLocked: {
    borderColor: colors.darkGray,
    opacity: 0.6,
  },
  achievementEmoji: {
    fontSize: 40,
    marginBottom: spacing.sm,
  },
  achievementTitle: {
    ...typography.h4,
    fontSize: 16,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  achievementDescription: {
    ...typography.bodySecondary,
    fontSize: 12,
    textAlign: 'center',
  },
  completedBadge: {
    marginTop: spacing.sm,
    backgroundColor: colors.primary,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  completedBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '600',
  },
});

export default StatsScreen;

