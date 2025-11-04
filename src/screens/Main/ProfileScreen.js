import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../contexts/AuthContext';
import { colors, spacing, typography, borderRadius, shadows } from '../../styles/theme';
import { calculateLevel } from '../../utils/meditationHelpers';

const ProfileScreen = () => {
  const { user, userProfile, logout } = useAuth();

  const level = userProfile ? calculateLevel(userProfile.momentumPoints || 0) : 1;

  const handleLogout = () => {
    Alert.alert(
      '로그아웃',
      '정말 로그아웃 하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '로그아웃',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
            } catch (error) {
              console.error('Logout error:', error);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 프로필 헤더 */}
        <View style={styles.profileHeader}>
          <LinearGradient
            colors={[colors.primary, colors.primaryLight]}
            style={styles.profileGradient}
          >
            <View style={styles.avatarContainer}>
              <Text style={styles.avatarEmoji}>🧘</Text>
            </View>
            <Text style={styles.profileName}>{userProfile?.nickname || 'User'}</Text>
            <Text style={styles.profileEmail}>{user?.email}</Text>
            <View style={styles.levelBadge}>
              <Text style={styles.levelBadgeText}>Level {level}</Text>
            </View>
          </LinearGradient>
        </View>

        {/* 통계 카드들 */}
        <View style={styles.statsGrid}>
          <StatCard
            label="총 세션"
            value={userProfile?.totalSessions || 0}
            emoji="🧘"
          />
          <StatCard
            label="총 시간"
            value={`${userProfile?.totalMeditationTime || 0}분`}
            emoji="⏱️"
          />
          <StatCard
            label="포인트"
            value={userProfile?.momentumPoints || 0}
            emoji="⭐"
          />
          <StatCard
            label="레벨"
            value={level}
            emoji="🏆"
          />
        </View>

        {/* 설정 섹션 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>계정</Text>
          <View style={styles.settingsList}>
            <SettingItem
              icon="👤"
              label="프로필 편집"
              onPress={() => Alert.alert('알림', '개발 중인 기능입니다.')}
            />
            <SettingItem
              icon="🔔"
              label="알림 설정"
              onPress={() => Alert.alert('알림', '개발 중인 기능입니다.')}
            />
            <SettingItem
              icon="🎯"
              label="목표 설정"
              onPress={() => Alert.alert('알림', '개발 중인 기능입니다.')}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>앱 정보</Text>
          <View style={styles.settingsList}>
            <SettingItem
              icon="💎"
              label="프리미엄 구독"
              badge="Premium"
              onPress={() => Alert.alert('알림', '개발 중인 기능입니다.')}
            />
            <SettingItem
              icon="📖"
              label="사용 가이드"
              onPress={() => Alert.alert('알림', '개발 중인 기능입니다.')}
            />
            <SettingItem
              icon="❓"
              label="도움말 & FAQ"
              onPress={() => Alert.alert('알림', '개발 중인 기능입니다.')}
            />
            <SettingItem
              icon="ℹ️"
              label="앱 정보"
              onPress={() => Alert.alert('MOMENTUM', 'Version 1.0.0\n\n틈새 시간을 회복의 시간으로')}
            />
          </View>
        </View>

        {/* 로그아웃 버튼 */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutButtonText}>로그아웃</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            MOMENTUM v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const StatCard = ({ label, value, emoji }) => (
  <View style={styles.statCard}>
    <Text style={styles.statCardEmoji}>{emoji}</Text>
    <Text style={styles.statCardValue}>{value}</Text>
    <Text style={styles.statCardLabel}>{label}</Text>
  </View>
);

const SettingItem = ({ icon, label, badge, onPress }) => (
  <TouchableOpacity style={styles.settingItem} onPress={onPress}>
    <View style={styles.settingItemLeft}>
      <Text style={styles.settingItemIcon}>{icon}</Text>
      <Text style={styles.settingItemLabel}>{label}</Text>
    </View>
    <View style={styles.settingItemRight}>
      {badge && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
      <Text style={styles.settingItemArrow}>›</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  profileHeader: {
    margin: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.large,
  },
  profileGradient: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primaryGlow,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: colors.white,
    marginBottom: spacing.md,
  },
  avatarEmoji: {
    fontSize: 50,
  },
  profileName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: spacing.xs,
  },
  profileEmail: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.9,
  },
  levelBadge: {
    marginTop: spacing.md,
    backgroundColor: colors.white,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
  },
  levelBadgeText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.backgroundCard,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    alignItems: 'center',
  },
  statCardEmoji: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  statCardValue: {
    ...typography.h3,
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  statCardLabel: {
    ...typography.bodySecondary,
    fontSize: 12,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h4,
    marginBottom: spacing.md,
  },
  settingsList: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryDark,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingItemIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  settingItemLabel: {
    ...typography.body,
    fontSize: 16,
  },
  settingItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: colors.primary,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
    marginRight: spacing.sm,
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '600',
  },
  settingItemArrow: {
    fontSize: 24,
    color: colors.textMuted,
  },
  logoutButton: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xl,
    backgroundColor: colors.backgroundCard,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    borderColor: colors.error,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: colors.error,
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: spacing.xxl,
  },
  footerText: {
    ...typography.bodySecondary,
    fontSize: 12,
  },
});

export default ProfileScreen;

