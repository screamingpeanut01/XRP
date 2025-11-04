import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Text, Card, Button, ProgressBar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../services/firebase';
import { colors } from '../../styles/theme';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

const MEDITATION_DURATIONS = [
  { duration: 1, label: '1분', icon: 'clock-fast', color: colors.tertiary },
  { duration: 3, label: '3분', icon: 'clock', color: colors.secondary },
  { duration: 5, label: '5분', icon: 'clock-outline', color: colors.primary },
];

const SITUATION_TAGS = [
  { id: 'pre-meeting', label: '회의 전 긴장', icon: 'briefcase', color: '#FF6B6B' },
  { id: 'focus-boost', label: '오후 집중 부스트', icon: 'lightning-bolt', color: '#FFA500' },
  { id: 'sleep', label: '잠들기 전', icon: 'sleep', color: '#4A90E2' },
  { id: 'stress', label: '스트레스 해소', icon: 'heart-pulse', color: '#9B59B6' },
  { id: 'energy', label: '에너지 충전', icon: 'battery-charging', color: '#2ECC71' },
];

export default function HomeScreen({ navigation }) {
  const [userData, setUserData] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState(3);
  const [selectedTag, setSelectedTag] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const user = auth.currentUser;
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDurationSelect = (duration) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedDuration(duration);
  };

  const handleTagSelect = (tagId) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedTag(tagId === selectedTag ? null : tagId);
  };

  const handleStartSession = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate('MeditationSession', {
      duration: selectedDuration,
      tag: selectedTag,
    });
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>로딩 중...</Text>
      </View>
    );
  }

  const progressToNextLevel = userData ? (userData.momentumPoints % 100) / 100 : 0;

  return (
    <ScrollView style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>안녕하세요, {userData?.nickname || '사용자'}님</Text>
          <Text style={styles.subGreeting}>오늘도 마음챙김의 시간을 가져보세요 🌸</Text>
        </View>
        <TouchableOpacity style={styles.notificationIcon}>
          <Icon name="bell-outline" size={24} color={colors.darkGray} />
        </TouchableOpacity>
      </View>

      {/* 레벨 및 포인트 카드 */}
      <Card style={styles.levelCard}>
        <Card.Content>
          <View style={styles.levelHeader}>
            <View>
              <Text style={styles.levelLabel}>레벨 {userData?.level || 1}</Text>
              <Text style={styles.pointsLabel}>{userData?.momentumPoints || 0} MP</Text>
            </View>
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Icon name="clock-outline" size={20} color={colors.primary} />
                <Text style={styles.statText}>{userData?.totalMeditationTime || 0}분</Text>
              </View>
              <View style={styles.statItem}>
                <Icon name="check-circle" size={20} color={colors.success} />
                <Text style={styles.statText}>{userData?.meditationCount || 0}회</Text>
              </View>
            </View>
          </View>
          <ProgressBar
            progress={progressToNextLevel}
            color={colors.primary}
            style={styles.progressBar}
          />
          <Text style={styles.progressText}>
            다음 레벨까지 {100 - (userData?.momentumPoints % 100 || 0)} MP
          </Text>
        </Card.Content>
      </Card>

      {/* Quick Session 선택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Session 시작</Text>
        <View style={styles.durationContainer}>
          {MEDITATION_DURATIONS.map((item) => (
            <TouchableOpacity
              key={item.duration}
              style={[
                styles.durationButton,
                selectedDuration === item.duration && styles.durationButtonActive,
                { backgroundColor: selectedDuration === item.duration ? item.color : colors.white },
              ]}
              onPress={() => handleDurationSelect(item.duration)}
            >
              <Icon
                name={item.icon}
                size={32}
                color={selectedDuration === item.duration ? colors.white : item.color}
              />
              <Text
                style={[
                  styles.durationLabel,
                  selectedDuration === item.duration && styles.durationLabelActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 상황 태그 선택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>지금 어떤 순간인가요?</Text>
        <View style={styles.tagsContainer}>
          {SITUATION_TAGS.map((tag) => (
            <TouchableOpacity
              key={tag.id}
              style={[
                styles.tagButton,
                selectedTag === tag.id && styles.tagButtonActive,
                { borderColor: tag.color },
                selectedTag === tag.id && { backgroundColor: tag.color },
              ]}
              onPress={() => handleTagSelect(tag.id)}
            >
              <Icon
                name={tag.icon}
                size={20}
                color={selectedTag === tag.id ? colors.white : tag.color}
              />
              <Text
                style={[
                  styles.tagLabel,
                  { color: selectedTag === tag.id ? colors.white : tag.color },
                ]}
              >
                {tag.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 시작 버튼 */}
      <Button
        mode="contained"
        onPress={handleStartSession}
        style={styles.startButton}
        contentStyle={styles.startButtonContent}
        labelStyle={styles.startButtonLabel}
      >
        명상 시작하기
      </Button>

      {/* 오늘의 퀘스트 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>오늘의 퀘스트</Text>
        <Card style={styles.questCard}>
          <Card.Content>
            <View style={styles.questItem}>
              <Icon name="trophy" size={24} color={colors.warning} />
              <View style={styles.questInfo}>
                <Text style={styles.questTitle}>3일 연속 명상</Text>
                <Text style={styles.questDescription}>2/3 완료</Text>
              </View>
              <Text style={styles.questReward}>+50 MP</Text>
            </View>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: colors.white,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.darkGray,
  },
  subGreeting: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 5,
  },
  notificationIcon: {
    padding: 5,
  },
  levelCard: {
    margin: 20,
    marginTop: 10,
    backgroundColor: colors.white,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  levelLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  pointsLabel: {
    fontSize: 16,
    color: colors.gray,
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statText: {
    fontSize: 14,
    color: colors.darkGray,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 5,
  },
  progressText: {
    fontSize: 12,
    color: colors.gray,
    textAlign: 'right',
  },
  section: {
    padding: 20,
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginBottom: 15,
  },
  durationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  durationButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    marginHorizontal: 5,
    borderRadius: 15,
    backgroundColor: colors.white,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  durationButtonActive: {
    elevation: 4,
    shadowOpacity: 0.2,
  },
  durationLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
  durationLabelActive: {
    color: colors.white,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tagButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 2,
    backgroundColor: colors.white,
    gap: 8,
  },
  tagButtonActive: {
    backgroundColor: colors.primary,
  },
  tagLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  startButton: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 12,
  },
  startButtonContent: {
    paddingVertical: 8,
  },
  startButtonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  questCard: {
    backgroundColor: colors.white,
  },
  questItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  questInfo: {
    flex: 1,
  },
  questTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.darkGray,
  },
  questDescription: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 2,
  },
  questReward: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.success,
  },
});

