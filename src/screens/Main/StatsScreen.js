import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Text, Card, SegmentedButtons, IconButton } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { doc, getDoc, collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { auth, db } from '../../services/firebase';
import { colors } from '../../styles/theme';

const { width } = Dimensions.get('window');

// 간단한 막대 그래프 컴포넌트
const SimpleBarChart = ({ data, maxValue }) => {
  return (
    <View style={styles.chartContainer}>
      {data.map((item, index) => {
        const height = (item.value / maxValue) * 150;
        return (
          <View key={index} style={styles.barContainer}>
            <View style={styles.barWrapper}>
              <View style={[styles.bar, { height: height, backgroundColor: colors.primary }]} />
            </View>
            <Text style={styles.barLabel}>{item.label}</Text>
          </View>
        );
      })}
    </View>
  );
};

export default function StatsScreen({ navigation }) {
  const [userData, setUserData] = useState(null);
  const [period, setPeriod] = useState('week');
  const [loading, setLoading] = useState(true);
  const [weeklyData, setWeeklyData] = useState([]);

  useEffect(() => {
    loadData();
  }, [period]);

  const loadData = async () => {
    try {
      const user = auth.currentUser;
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }

        // 주간 데이터 생성 (실제로는 Firestore에서 가져와야 함)
        const days = ['월', '화', '수', '목', '금', '토', '일'];
        const mockData = days.map((day, index) => ({
          label: day,
          value: Math.floor(Math.random() * 30), // 임시 데이터
        }));
        setWeeklyData(mockData);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => navigation.goBack()}
          />
          <Text style={styles.headerTitle}>통계 및 분석</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.loadingContainer}>
          <Text>로딩 중...</Text>
        </View>
      </View>
    );
  }

  const maxValue = Math.max(...weeklyData.map(d => d.value), 1);
  const totalMinutes = userData?.totalMeditationTime || 0;
  const averageMinutes = userData?.meditationCount > 0 
    ? Math.round(totalMinutes / userData.meditationCount) 
    : 0;

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          size={24}
          onPress={() => navigation.goBack()}
        />
        <Text style={styles.headerTitle}>통계 및 분석</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content}>
        {/* 기간 선택 */}
        <View style={styles.periodContainer}>
          <SegmentedButtons
            value={period}
            onValueChange={setPeriod}
            buttons={[
              { value: 'week', label: '주간' },
              { value: 'month', label: '월간' },
              { value: 'year', label: '연간' },
            ]}
          />
        </View>

        {/* 주요 통계 */}
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statCardContent}>
              <Icon name="clock-outline" size={40} color={colors.primary} />
              <Text style={styles.statValue}>{totalMinutes}분</Text>
              <Text style={styles.statLabel}>총 명상 시간</Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content style={styles.statCardContent}>
              <Icon name="check-circle" size={40} color={colors.success} />
              <Text style={styles.statValue}>{userData?.meditationCount || 0}회</Text>
              <Text style={styles.statLabel}>완료한 세션</Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content style={styles.statCardContent}>
              <Icon name="chart-line" size={40} color={colors.secondary} />
              <Text style={styles.statValue}>{averageMinutes}분</Text>
              <Text style={styles.statLabel}>평균 세션 길이</Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content style={styles.statCardContent}>
              <Icon name="fire" size={40} color={colors.warning} />
              <Text style={styles.statValue}>5일</Text>
              <Text style={styles.statLabel}>연속 스트릭</Text>
            </Card.Content>
          </Card>
        </View>

        {/* 주간 활동 그래프 */}
        <Card style={styles.chartCard}>
          <Card.Content>
            <Text style={styles.chartTitle}>주간 명상 활동</Text>
            <Text style={styles.chartSubtitle}>일별 명상 시간 (분)</Text>
            <SimpleBarChart data={weeklyData} maxValue={maxValue} />
          </Card.Content>
        </Card>

        {/* 감정 트렌드 (Premium 기능) */}
        <Card style={styles.premiumCard}>
          <Card.Content>
            <View style={styles.premiumHeader}>
              <Icon name="crown" size={24} color={colors.warning} />
              <Text style={styles.premiumTitle}>Premium 기능</Text>
            </View>
            <Text style={styles.premiumDescription}>
              감정 변화 추이 분석, 집중도 통계, 개인화된 인사이트 등 더 많은 기능을 이용하려면 Premium으로 업그레이드하세요.
            </Text>
            <View style={styles.premiumFeatures}>
              <View style={styles.premiumFeature}>
                <Icon name="check" size={20} color={colors.success} />
                <Text style={styles.premiumFeatureText}>감정 트렌드 분석</Text>
              </View>
              <View style={styles.premiumFeature}>
                <Icon name="check" size={20} color={colors.success} />
                <Text style={styles.premiumFeatureText}>상세 집중도 통계</Text>
              </View>
              <View style={styles.premiumFeature}>
                <Icon name="check" size={20} color={colors.success} />
                <Text style={styles.premiumFeatureText}>개인화된 인사이트</Text>
              </View>
              <View style={styles.premiumFeature}>
                <Icon name="check" size={20} color={colors.success} />
                <Text style={styles.premiumFeatureText}>전체 콘텐츠 라이브러리</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* 최근 세션 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>최근 세션</Text>
          {[1, 2, 3].map((item, index) => (
            <Card key={index} style={styles.sessionCard}>
              <Card.Content>
                <View style={styles.sessionItem}>
                  <View style={styles.sessionIcon}>
                    <Icon name="meditation" size={24} color={colors.primary} />
                  </View>
                  <View style={styles.sessionInfo}>
                    <Text style={styles.sessionTitle}>5분 명상</Text>
                    <Text style={styles.sessionDate}>2025.11.{4 - index}</Text>
                  </View>
                  <View style={styles.sessionStats}>
                    <Text style={styles.sessionTime}>5분</Text>
                    <Text style={styles.sessionScore}>집중도 95%</Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    paddingTop: 50,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.darkGray,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  periodContainer: {
    padding: 20,
    backgroundColor: colors.white,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  statCard: {
    width: (width - 50) / 2,
    margin: 10,
    backgroundColor: colors.white,
  },
  statCardContent: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginTop: 10,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 5,
    textAlign: 'center',
  },
  chartCard: {
    margin: 20,
    backgroundColor: colors.white,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginBottom: 5,
  },
  chartSubtitle: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 20,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 180,
    paddingTop: 20,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    height: 150,
    justifyContent: 'flex-end',
  },
  bar: {
    width: 30,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  barLabel: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 8,
  },
  premiumCard: {
    margin: 20,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.warning,
  },
  premiumHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  premiumTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginLeft: 10,
  },
  premiumDescription: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 20,
    marginBottom: 15,
  },
  premiumFeatures: {
    marginTop: 10,
  },
  premiumFeature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  premiumFeatureText: {
    fontSize: 14,
    color: colors.darkGray,
    marginLeft: 10,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginBottom: 15,
  },
  sessionCard: {
    marginBottom: 10,
    backgroundColor: colors.white,
  },
  sessionItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sessionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.darkGray,
  },
  sessionDate: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 2,
  },
  sessionStats: {
    alignItems: 'flex-end',
  },
  sessionTime: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  sessionScore: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
});

