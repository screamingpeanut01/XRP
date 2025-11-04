import React, { useState, useContext } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, RadioButton, Card } from 'react-native-paper';
import { doc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../../services/firebase';
import { AuthContext } from '../../contexts/AuthContext';
import { colors } from '../../styles/theme';

export default function OnboardingScreen() {
  const [stressLevel, setStressLevel] = useState('medium');
  const [experience, setExperience] = useState('beginner');
  const [loading, setLoading] = useState(false);
  const { setUser } = useContext(AuthContext);

  const handleComplete = async () => {
    setLoading(true);
    try {
      const user = auth.currentUser;
      if (user) {
        // Firestore에 온보딩 정보 저장
        await updateDoc(doc(db, 'users', user.uid), {
          onboarding: {
            stressLevel,
            experience,
            completedAt: new Date().toISOString(),
          },
        });
        
        // 사용자 상태 업데이트하여 메인 화면으로 이동
        setUser(user);
      }
    } catch (error) {
      console.error('Onboarding error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>환영합니다! 🌟</Text>
        <Text style={styles.subtitle}>
          당신에게 맞는 명상 경험을 제공하기 위해{'\n'}몇 가지 질문에 답해주세요
        </Text>
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.questionTitle}>현재 스트레스 정도는?</Text>
          <RadioButton.Group onValueChange={setStressLevel} value={stressLevel}>
            <View style={styles.radioItem}>
              <RadioButton value="low" />
              <Text>낮음 - 대체로 편안함</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="medium" />
              <Text>보통 - 가끔 스트레스 받음</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="high" />
              <Text>높음 - 자주 피로하고 긴장됨</Text>
            </View>
          </RadioButton.Group>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.questionTitle}>명상 경험이 있으신가요?</Text>
          <RadioButton.Group onValueChange={setExperience} value={experience}>
            <View style={styles.radioItem}>
              <RadioButton value="beginner" />
              <Text>초보자 - 처음 시작합니다</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="intermediate" />
              <Text>중급 - 가끔 해봤어요</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="advanced" />
              <Text>고급 - 꾸준히 하고 있어요</Text>
            </View>
          </RadioButton.Group>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        onPress={handleComplete}
        loading={loading}
        disabled={loading}
        style={styles.button}
      >
        시작하기
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: colors.darkGray,
    textAlign: 'center',
    lineHeight: 24,
  },
  card: {
    marginBottom: 20,
    backgroundColor: colors.white,
  },
  questionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginBottom: 15,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  button: {
    marginTop: 20,
    marginBottom: 40,
  },
});

