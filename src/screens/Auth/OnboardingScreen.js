import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, borderRadius } from '../../styles/theme';

const { width } = Dimensions.get('window');

const OnboardingScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.background, colors.backgroundLight, colors.primaryDark]}
        style={styles.gradient}
      >
        <View style={styles.content}>
          {/* 로고 영역 */}
          <View style={styles.logoSection}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoEmoji}>🧘</Text>
            </View>
            <Text style={styles.title}>MOMENTUM</Text>
            <Text style={styles.subtitle}>틈새 시간을 회복의 시간으로</Text>
          </View>

          {/* 기능 소개 */}
          <View style={styles.featuresSection}>
            <FeatureItem 
              emoji="⚡" 
              title="1~5분 마이크로 명상"
              description="짧은 시간, 최대 효과"
            />
            <FeatureItem 
              emoji="🎯" 
              title="실시간 호흡 피드백"
              description="인터랙티브 명상 경험"
            />
            <FeatureItem 
              emoji="🌳" 
              title="성장하는 Zen Garden"
              description="마음의 변화를 시각화"
            />
          </View>

          {/* 버튼 영역 */}
          <View style={styles.buttonSection}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate('SignUp')}
            >
              <LinearGradient
                colors={[colors.primary, colors.primaryLight]}
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.primaryButtonText}>시작하기</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.secondaryButtonText}>이미 계정이 있어요</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const FeatureItem = ({ emoji, title, description }) => (
  <View style={styles.featureItem}>
    <Text style={styles.featureEmoji}>{emoji}</Text>
    <View style={styles.featureText}>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
    paddingVertical: spacing.xxl,
  },
  logoSection: {
    alignItems: 'center',
    marginTop: spacing.xxl,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primaryGlow,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: colors.primary,
  },
  logoEmoji: {
    fontSize: 60,
  },
  title: {
    ...typography.h1,
    fontSize: 36,
    marginTop: spacing.lg,
    letterSpacing: 3,
    color: colors.primary,
  },
  subtitle: {
    ...typography.bodySecondary,
    marginTop: spacing.sm,
    fontSize: 16,
  },
  featuresSection: {
    gap: spacing.lg,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  featureEmoji: {
    fontSize: 36,
    marginRight: spacing.md,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    ...typography.h4,
    fontSize: 18,
    marginBottom: spacing.xs,
  },
  featureDescription: {
    ...typography.bodySecondary,
    fontSize: 14,
  },
  buttonSection: {
    gap: spacing.md,
  },
  primaryButton: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  primaryButtonText: {
    ...typography.button,
    color: colors.white,
    fontSize: 18,
  },
  secondaryButton: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  secondaryButtonText: {
    ...typography.button,
    color: colors.textSecondary,
  },
});

export default OnboardingScreen;

