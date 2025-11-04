import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../contexts/AuthContext';
import { colors, spacing, typography, borderRadius, shadows } from '../../styles/theme';
import { zenGardenItems } from '../../utils/meditationHelpers';

const ZenGardenScreen = () => {
  const { userProfile, updateUserProfile } = useAuth();
  const [showShop, setShowShop] = useState(false);
  const [placedItems, setPlacedItems] = useState(
    userProfile?.zenGardenItems || []
  );

  const availablePoints = userProfile?.momentumPoints || 0;

  const handlePurchaseItem = async (item) => {
    if (availablePoints < item.cost) {
      Alert.alert('포인트 부족', '포인트가 부족합니다.');
      return;
    }

    const newPlacedItems = [...placedItems, { ...item, id: `${item.id}-${Date.now()}` }];
    setPlacedItems(newPlacedItems);

    try {
      await updateUserProfile({
        zenGardenItems: newPlacedItems,
        momentumPoints: availablePoints - item.cost,
      });

      Alert.alert('구매 완료', `${item.name}을(를) 정원에 추가했습니다!`);
      setShowShop(false);
    } catch (error) {
      console.error('Error purchasing item:', error);
      Alert.alert('오류', '아이템 구매 중 오류가 발생했습니다.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* 포인트 표시 */}
        <View style={styles.header}>
          <View style={styles.pointsCard}>
            <Text style={styles.pointsLabel}>사용 가능한 포인트</Text>
            <Text style={styles.pointsValue}>{availablePoints}</Text>
          </View>
          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => setShowShop(true)}
          >
            <Text style={styles.shopButtonText}>🛒 상점</Text>
          </TouchableOpacity>
        </View>

        {/* 정원 */}
        <View style={styles.garden}>
          <LinearGradient
            colors={[colors.zenSand, colors.zenStone]}
            style={styles.gardenGradient}
          >
            <Text style={styles.gardenTitle}>나의 Zen Garden</Text>

            {placedItems.length === 0 ? (
              <View style={styles.emptyGarden}>
                <Text style={styles.emptyGardenEmoji}>🌱</Text>
                <Text style={styles.emptyGardenText}>
                  아직 비어있는 정원이에요{'\n'}
                  상점에서 아이템을 구매해보세요
                </Text>
              </View>
            ) : (
              <View style={styles.gardenItems}>
                {placedItems.map((item, index) => (
                  <View key={item.id || index} style={styles.gardenItem}>
                    <Text style={styles.gardenItemEmoji}>{item.emoji}</Text>
                    <Text style={styles.gardenItemName}>{item.name}</Text>
                  </View>
                ))}
              </View>
            )}

            <View style={styles.gardenFooter}>
              <Text style={styles.gardenStats}>
                🌳 {placedItems.length}개의 아이템
              </Text>
            </View>
          </LinearGradient>
        </View>

        {/* 정원 정보 */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Zen Garden이란?</Text>
          <Text style={styles.infoText}>
            명상을 통해 얻은 Momentum Points로 정원을 꾸밀 수 있어요.
            {'\n'}
            당신의 마음이 성장하는 만큼 정원도 함께 성장합니다.
          </Text>
        </View>
      </ScrollView>

      {/* 상점 모달 */}
      <Modal
        visible={showShop}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowShop(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>🛒 아이템 상점</Text>
              <TouchableOpacity onPress={() => setShowShop(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.shopScroll}>
              {zenGardenItems.map((item) => (
                <View key={item.id} style={styles.shopItem}>
                  <Text style={styles.shopItemEmoji}>{item.emoji}</Text>
                  <View style={styles.shopItemInfo}>
                    <Text style={styles.shopItemName}>{item.name}</Text>
                    <Text style={styles.shopItemCost}>{item.cost} 포인트</Text>
                  </View>
                  <TouchableOpacity
                    style={[
                      styles.purchaseButton,
                      availablePoints < item.cost && styles.purchaseButtonDisabled,
                    ]}
                    onPress={() => handlePurchaseItem(item)}
                    disabled={availablePoints < item.cost}
                  >
                    <Text
                      style={[
                        styles.purchaseButtonText,
                        availablePoints < item.cost &&
                          styles.purchaseButtonTextDisabled,
                      ]}
                    >
                      구매
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pointsCard: {
    flex: 1,
    backgroundColor: colors.primaryGlow,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    borderColor: colors.primary,
    marginRight: spacing.md,
  },
  pointsLabel: {
    ...typography.bodySecondary,
    fontSize: 12,
  },
  pointsValue: {
    ...typography.h3,
    fontSize: 28,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  shopButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
  },
  shopButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  garden: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.large,
  },
  gardenGradient: {
    padding: spacing.xl,
    minHeight: 400,
  },
  gardenTitle: {
    ...typography.h3,
    color: colors.primaryDark,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  emptyGarden: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyGardenEmoji: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  emptyGardenText: {
    ...typography.bodySecondary,
    textAlign: 'center',
    color: colors.primaryDark,
  },
  gardenItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    justifyContent: 'center',
  },
  gardenItem: {
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: borderRadius.md,
    minWidth: 80,
  },
  gardenItemEmoji: {
    fontSize: 48,
    marginBottom: spacing.xs,
  },
  gardenItemName: {
    fontSize: 12,
    color: colors.primaryDark,
    fontWeight: '600',
  },
  gardenFooter: {
    marginTop: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  gardenStats: {
    textAlign: 'center',
    color: colors.primaryDark,
    fontSize: 14,
  },
  infoSection: {
    padding: spacing.lg,
  },
  infoTitle: {
    ...typography.h4,
    marginBottom: spacing.sm,
  },
  infoText: {
    ...typography.bodySecondary,
    lineHeight: 22,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalContent: {
    backgroundColor: colors.backgroundLight,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryDark,
  },
  modalTitle: {
    ...typography.h3,
  },
  closeButton: {
    fontSize: 28,
    color: colors.text,
  },
  shopScroll: {
    padding: spacing.lg,
  },
  shopItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.primaryDark,
  },
  shopItemEmoji: {
    fontSize: 48,
    marginRight: spacing.md,
  },
  shopItemInfo: {
    flex: 1,
  },
  shopItemName: {
    ...typography.h4,
    fontSize: 18,
    marginBottom: spacing.xs,
  },
  shopItemCost: {
    ...typography.bodySecondary,
    color: colors.primary,
    fontWeight: '600',
  },
  purchaseButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
  },
  purchaseButtonDisabled: {
    backgroundColor: colors.darkGray,
  },
  purchaseButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
  purchaseButtonTextDisabled: {
    color: colors.gray,
  },
});

export default ZenGardenScreen;

