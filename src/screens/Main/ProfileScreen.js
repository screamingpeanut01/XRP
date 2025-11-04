import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Text, Card, Button, Avatar, Divider } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../services/firebase';
import { AuthContext } from '../../contexts/AuthContext';
import { colors } from '../../styles/theme';
import * as Haptics from 'expo-haptics';

export default function ProfileScreen({ navigation }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { setUser } = useContext(AuthContext);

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
          setUserData({ ...docSnap.data(), email: user.email });
        }
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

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
              await signOut(auth);
              setUser(null);
            } catch (error) {
              console.error('Logout error:', error);
            }
          },
        },
      ]
    );
  };

  const handleNavigation = (screen) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate(screen);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>로딩 중...</Text>
      </View>
    );
  }

  const isPremium = userData?.isPremium || false;

  return (
    <ScrollView style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Avatar.Text
          size={80}
          label={userData?.nickname?.substring(0, 2) || 'UN'}
          style={styles.avatar}
        />
        <Text style={styles.nickname}>{userData?.nickname || '사용자'}</Text>
        <Text style={styles.email}>{userData?.email}</Text>
        
        {isPremium ? (
          <View style={styles.premiumBadge}>
            <Icon name="crown" size={16} color={colors.warning} />
            <Text style={styles.premiumText}>Premium</Text>
          </View>
        ) : (
          <TouchableOpacity style={styles.upgradeButton}>
            <Text style={styles.upgradeButtonText}>Premium으로 업그레이드</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* 통계 카드 */}
      <Card style={styles.statsCard}>
        <Card.Content>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userData?.level || 1}</Text>
              <Text style={styles.statLabel}>레벨</Text>
            </View>
            <Divider style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userData?.meditationCount || 0}</Text>
              <Text style={styles.statLabel}>명상 횟수</Text>
            </View>
            <Divider style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userData?.totalMeditationTime || 0}분</Text>
              <Text style={styles.statLabel}>총 시간</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* 메뉴 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>나의 활동</Text>
        
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => handleNavigation('Stats')}
        >
          <Icon name="chart-line" size={24} color={colors.primary} />
          <Text style={styles.menuText}>통계 및 분석</Text>
          <Icon name="chevron-right" size={24} color={colors.gray} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Icon name="trophy" size={24} color={colors.warning} />
          <Text style={styles.menuText}>업적 및 배지</Text>
          <Icon name="chevron-right" size={24} color={colors.gray} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Icon name="history" size={24} color={colors.secondary} />
          <Text style={styles.menuText}>명상 기록</Text>
          <Icon name="chevron-right" size={24} color={colors.gray} />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>설정</Text>
        
        <TouchableOpacity style={styles.menuItem}>
          <Icon name="account-edit" size={24} color={colors.darkGray} />
          <Text style={styles.menuText}>프로필 편집</Text>
          <Icon name="chevron-right" size={24} color={colors.gray} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Icon name="bell-outline" size={24} color={colors.darkGray} />
          <Text style={styles.menuText}>알림 설정</Text>
          <Icon name="chevron-right" size={24} color={colors.gray} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Icon name="shield-check" size={24} color={colors.darkGray} />
          <Text style={styles.menuText}>개인정보 보호</Text>
          <Icon name="chevron-right" size={24} color={colors.gray} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Icon name="help-circle-outline" size={24} color={colors.darkGray} />
          <Text style={styles.menuText}>도움말 및 지원</Text>
          <Icon name="chevron-right" size={24} color={colors.gray} />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Icon name="logout" size={24} color={colors.error} />
          <Text style={styles.logoutText}>로그아웃</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>MOMENTUM v1.0.0</Text>
        <Text style={styles.footerText}>© 2025 Project MOMENTUM</Text>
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
    backgroundColor: colors.white,
    alignItems: 'center',
    padding: 30,
    paddingTop: 60,
  },
  avatar: {
    backgroundColor: colors.primary,
    marginBottom: 15,
  },
  nickname: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginBottom: 5,
  },
  email: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 15,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.lightGray,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  premiumText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.warning,
    marginLeft: 5,
  },
  upgradeButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  upgradeButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  statsCard: {
    margin: 20,
    backgroundColor: colors.white,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray,
  },
  statDivider: {
    width: 1,
    height: '100%',
  },
  section: {
    backgroundColor: colors.white,
    marginBottom: 20,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.darkGray,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: colors.darkGray,
    marginLeft: 15,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  logoutText: {
    fontSize: 16,
    color: colors.error,
    marginLeft: 10,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  footerText: {
    fontSize: 12,
    color: colors.gray,
    marginBottom: 5,
  },
});

