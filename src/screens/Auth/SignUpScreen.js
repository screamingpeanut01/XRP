import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../contexts/AuthContext';
import { colors, spacing, typography, borderRadius } from '../../styles/theme';

const SignUpScreen = ({ navigation }) => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [nickname, setNickname] = useState('');
  const [stressLevel, setStressLevel] = useState(3);
  const [hasMeditationExperience, setHasMeditationExperience] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();

  const handleNext = () => {
    if (step === 1) {
      if (!email || !password || !passwordConfirm) {
        Alert.alert('알림', '모든 항목을 입력해주세요.');
        return;
      }
      if (password !== passwordConfirm) {
        Alert.alert('알림', '비밀번호가 일치하지 않습니다.');
        return;
      }
      if (password.length < 6) {
        Alert.alert('알림', '비밀번호는 6자 이상이어야 합니다.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!nickname) {
        Alert.alert('알림', '닉네임을 입력해주세요.');
        return;
      }
      setStep(3);
    }
  };

  const handleSignUp = async () => {
    setLoading(true);
    try {
      await signUp(email, password, {
        nickname,
        stressLevel,
        hasMeditationExperience,
      });
    } catch (error) {
      console.error('SignUp error:', error);
      Alert.alert(
        '회원가입 실패',
        error.code === 'auth/email-already-in-use'
          ? '이미 사용 중인 이메일입니다.'
          : '회원가입 중 오류가 발생했습니다.'
      );
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <View style={styles.form}>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>이메일</Text>
        <TextInput
          style={styles.input}
          placeholder="이메일을 입력하세요"
          placeholderTextColor={colors.textMuted}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>비밀번호</Text>
        <TextInput
          style={styles.input}
          placeholder="비밀번호 (6자 이상)"
          placeholderTextColor={colors.textMuted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>비밀번호 확인</Text>
        <TextInput
          style={styles.input}
          placeholder="비밀번호를 다시 입력하세요"
          placeholderTextColor={colors.textMuted}
          value={passwordConfirm}
          onChangeText={setPasswordConfirm}
          secureTextEntry
          autoCapitalize="none"
        />
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.form}>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>닉네임</Text>
        <TextInput
          style={styles.input}
          placeholder="사용하실 닉네임을 입력하세요"
          placeholderTextColor={colors.textMuted}
          value={nickname}
          onChangeText={setNickname}
          autoCapitalize="words"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>명상 경험이 있으신가요?</Text>
        <View style={styles.optionGroup}>
          <TouchableOpacity
            style={[
              styles.option,
              hasMeditationExperience && styles.optionSelected,
            ]}
            onPress={() => setHasMeditationExperience(true)}
          >
            <Text
              style={[
                styles.optionText,
                hasMeditationExperience && styles.optionTextSelected,
              ]}
            >
              네, 있어요
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.option,
              !hasMeditationExperience && styles.optionSelected,
            ]}
            onPress={() => setHasMeditationExperience(false)}
          >
            <Text
              style={[
                styles.optionText,
                !hasMeditationExperience && styles.optionTextSelected,
              ]}
            >
              아니요, 처음이에요
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.form}>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>현재 스트레스 수준은 어느 정도인가요?</Text>
        <Text style={styles.sublabel}>1 (낮음) ~ 5 (매우 높음)</Text>
        <View style={styles.stressLevelContainer}>
          {[1, 2, 3, 4, 5].map((level) => (
            <TouchableOpacity
              key={level}
              style={[
                styles.stressLevelButton,
                stressLevel === level && styles.stressLevelButtonSelected,
              ]}
              onPress={() => setStressLevel(level)}
            >
              <Text
                style={[
                  styles.stressLevelText,
                  stressLevel === level && styles.stressLevelTextSelected,
                ]}
              >
                {level}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          🌟 맞춤형 명상 콘텐츠를 추천해드리기 위한 정보예요
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView style={styles.scrollView}>
          <View style={styles.content}>
            {/* 헤더 */}
            <View style={styles.header}>
              <TouchableOpacity
                onPress={() => (step > 1 ? setStep(step - 1) : navigation.goBack())}
                style={styles.backButton}
              >
                <Text style={styles.backButtonText}>← 뒤로</Text>
              </TouchableOpacity>
              <Text style={styles.title}>회원가입</Text>
              <Text style={styles.subtitle}>
                {step === 1 && '계정 정보를 입력해주세요'}
                {step === 2 && '프로필을 설정해주세요'}
                {step === 3 && '마지막 단계예요'}
              </Text>
              <View style={styles.progressBar}>
                {[1, 2, 3].map((s) => (
                  <View
                    key={s}
                    style={[
                      styles.progressDot,
                      s <= step && styles.progressDotActive,
                    ]}
                  />
                ))}
              </View>
            </View>

            {/* 폼 */}
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}

            {/* 버튼 */}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={step === 3 ? handleSignUp : handleNext}
              disabled={loading}
            >
              <LinearGradient
                colors={[colors.primary, colors.primaryLight]}
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                {loading ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <Text style={styles.primaryButtonText}>
                    {step === 3 ? '시작하기' : '다음'}
                  </Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* 로그인 링크 */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>이미 계정이 있으신가요? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.footerLink}>로그인</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    marginBottom: spacing.xl,
  },
  backButton: {
    marginBottom: spacing.lg,
  },
  backButtonText: {
    color: colors.primary,
    fontSize: 16,
  },
  title: {
    ...typography.h1,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySecondary,
    marginBottom: spacing.md,
  },
  progressBar: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  progressDot: {
    flex: 1,
    height: 4,
    backgroundColor: colors.backgroundCard,
    borderRadius: 2,
  },
  progressDotActive: {
    backgroundColor: colors.primary,
  },
  form: {
    gap: spacing.lg,
    marginBottom: spacing.xl,
  },
  inputGroup: {
    gap: spacing.sm,
  },
  label: {
    ...typography.body,
    fontSize: 14,
    fontWeight: '600',
  },
  sublabel: {
    ...typography.bodySecondary,
    fontSize: 12,
  },
  input: {
    backgroundColor: colors.backgroundCard,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    color: colors.text,
    fontSize: 16,
  },
  optionGroup: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  option: {
    flex: 1,
    padding: spacing.md,
    backgroundColor: colors.backgroundCard,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  optionSelected: {
    backgroundColor: colors.primaryGlow,
    borderColor: colors.primary,
    borderWidth: 2,
  },
  optionText: {
    ...typography.body,
    fontSize: 14,
  },
  optionTextSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
  stressLevelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  stressLevelButton: {
    width: 50,
    height: 50,
    backgroundColor: colors.backgroundCard,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stressLevelButtonSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  stressLevelText: {
    ...typography.h4,
    fontSize: 18,
  },
  stressLevelTextSelected: {
    color: colors.white,
  },
  infoBox: {
    backgroundColor: colors.primaryGlow,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  infoText: {
    ...typography.bodySecondary,
    fontSize: 14,
  },
  primaryButton: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    marginTop: spacing.md,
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
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  footerText: {
    ...typography.bodySecondary,
  },
  footerLink: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
});

export default SignUpScreen;

