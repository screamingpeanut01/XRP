import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Text, Card, FAB } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../services/firebase';
import { colors } from '../../styles/theme';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

// 정원 아이템들
const GARDEN_ITEMS = [
  { id: 'tree1', icon: 'tree', color: '#2ECC71', unlockLevel: 1, position: { x: 50, y: 200 } },
  { id: 'flower1', icon: 'flower', color: '#FFB6C1', unlockLevel: 2, position: { x: 150, y: 250 } },
  { id: 'rock1', icon: 'square', color: '#95A5A6', unlockLevel: 3, position: { x: 250, y: 220 } },
  { id: 'tree2', icon: 'pine-tree', color: '#27AE60', unlockLevel: 4, position: { x: 100, y: 350 } },
  { id: 'flower2', icon: 'flower-tulip', color: '#E74C3C', unlockLevel: 5, position: { x: 300, y: 300 } },
  { id: 'pond', icon: 'water', color: '#3498DB', unlockLevel: 6, position: { x: 200, y: 400 } },
];

const SKILL_TREE = [
  {
    id: 'focus',
    name: '집중',
    icon: 'target',
    color: '#3498DB',
    description: '집중력을 높여 생산성을 향상시킵니다',
    maxLevel: 5,
  },
  {
    id: 'calm',
    name: '평온',
    icon: 'weather-night',
    color: '#9B59B6',
    description: '마음의 평화를 얻고 스트레스를 줄입니다',
    maxLevel: 5,
  },
  {
    id: 'recovery',
    name: '회복',
    icon: 'heart-pulse',
    color: '#2ECC71',
    description: '정신적 에너지를 빠르게 회복합니다',
    maxLevel: 5,
  },
];

export default function ZenGardenScreen() {
  const [userData, setUserData] = useState(null);
  const [showSkillTree, setShowSkillTree] = useState(false);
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

  const handleItemPress = (item) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const toggleSkillTree = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setShowSkillTree(!showSkillTree);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>로딩 중...</Text>
      </View>
    );
  }

  const userLevel = userData?.level || 1;
  const skills = userData?.skills || { focus: 0, calm: 0, recovery: 0 };

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.title}>젠 가든</Text>
        <Text style={styles.subtitle}>당신의 마음 성장을 시각화합니다 🌱</Text>
      </View>

      {showSkillTree ? (
        /* 스킬 트리 뷰 */
        <ScrollView style={styles.content}>
          <View style={styles.skillTreeContainer}>
            <Text style={styles.sectionTitle}>스킬 트리</Text>
            <Text style={styles.sectionSubtitle}>
              명상을 통해 포인트를 획득하고 스킬을 성장시키세요
            </Text>

            {SKILL_TREE.map((skill) => {
              const currentLevel = skills[skill.id] || 0;
              const progress = currentLevel / skill.maxLevel;

              return (
                <Card key={skill.id} style={styles.skillCard}>
                  <Card.Content>
                    <View style={styles.skillHeader}>
                      <View style={styles.skillIcon}>
                        <Icon name={skill.icon} size={32} color={skill.color} />
                      </View>
                      <View style={styles.skillInfo}>
                        <Text style={styles.skillName}>{skill.name}</Text>
                        <Text style={styles.skillDescription}>{skill.description}</Text>
                      </View>
                      <View style={styles.skillLevel}>
                        <Text style={styles.skillLevelText}>
                          {currentLevel}/{skill.maxLevel}
                        </Text>
                      </View>
                    </View>

                    {/* 레벨 노드 */}
                    <View style={styles.levelNodes}>
                      {Array.from({ length: skill.maxLevel }).map((_, index) => (
                        <View
                          key={index}
                          style={[
                            styles.levelNode,
                            index < currentLevel && { backgroundColor: skill.color },
                          ]}
                        >
                          {index < currentLevel && (
                            <Icon name="check" size={16} color={colors.white} />
                          )}
                        </View>
                      ))}
                    </View>

                    <TouchableOpacity
                      style={[styles.upgradeButton, { backgroundColor: skill.color }]}
                      onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
                    >
                      <Text style={styles.upgradeButtonText}>
                        업그레이드 (20 MP)
                      </Text>
                    </TouchableOpacity>
                  </Card.Content>
                </Card>
              );
            })}
          </View>
        </ScrollView>
      ) : (
        /* 정원 뷰 */
        <View style={styles.gardenContainer}>
          <View style={styles.garden}>
            {/* 배경 */}
            <View style={styles.gardenBackground} />

            {/* 정원 아이템들 */}
            {GARDEN_ITEMS.map((item) => {
              const isUnlocked = userLevel >= item.unlockLevel;

              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.gardenItem,
                    {
                      left: item.position.x,
                      top: item.position.y,
                      opacity: isUnlocked ? 1 : 0.3,
                    },
                  ]}
                  onPress={() => handleItemPress(item)}
                  disabled={!isUnlocked}
                >
                  <Icon
                    name={item.icon}
                    size={isUnlocked ? 40 : 30}
                    color={item.color}
                  />
                  {!isUnlocked && (
                    <View style={styles.lockBadge}>
                      <Icon name="lock" size={12} color={colors.white} />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}

            {/* 레벨 표시 */}
            <View style={styles.levelBadge}>
              <Icon name="medal" size={24} color={colors.warning} />
              <Text style={styles.levelBadgeText}>Level {userLevel}</Text>
            </View>
          </View>

          {/* 하단 정보 */}
          <View style={styles.gardenInfo}>
            <Card style={styles.infoCard}>
              <Card.Content>
                <Text style={styles.infoTitle}>정원 성장도</Text>
                <Text style={styles.infoText}>
                  {GARDEN_ITEMS.filter(item => userLevel >= item.unlockLevel).length} / {GARDEN_ITEMS.length} 아이템 잠금 해제
                </Text>
                <Text style={styles.infoHint}>
                  명상을 계속하여 레벨을 올리고 새로운 아이템을 잠금 해제하세요
                </Text>
              </Card.Content>
            </Card>
          </View>
        </View>
      )}

      {/* FAB - 뷰 전환 버튼 */}
      <FAB
        icon={showSkillTree ? 'flower' : 'chart-tree'}
        style={styles.fab}
        onPress={toggleSkillTree}
        color={colors.white}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.darkGray,
  },
  subtitle: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 5,
  },
  content: {
    flex: 1,
  },
  gardenContainer: {
    flex: 1,
  },
  garden: {
    flex: 1,
    position: 'relative',
  },
  gardenBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#E8F5E9',
  },
  gardenItem: {
    position: 'absolute',
    padding: 10,
  },
  lockBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.gray,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  levelBadgeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginLeft: 8,
  },
  gardenInfo: {
    padding: 20,
  },
  infoCard: {
    backgroundColor: colors.white,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
    marginBottom: 8,
  },
  infoHint: {
    fontSize: 14,
    color: colors.gray,
  },
  skillTreeContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 20,
  },
  skillCard: {
    marginBottom: 15,
    backgroundColor: colors.white,
  },
  skillHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  skillIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  skillInfo: {
    flex: 1,
  },
  skillName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginBottom: 4,
  },
  skillDescription: {
    fontSize: 14,
    color: colors.gray,
  },
  skillLevel: {
    alignItems: 'center',
  },
  skillLevelText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  levelNodes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  levelNode: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.gray,
  },
  upgradeButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  upgradeButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: colors.primary,
  },
});

