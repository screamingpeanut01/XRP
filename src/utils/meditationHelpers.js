// 명상 세션 관련 유틸리티 함수들

/**
 * 명상 세션 완료 시 획득할 포인트 계산
 * @param {number} duration - 세션 시간 (분)
 * @param {number} breathAccuracy - 호흡 정확도 (0-100)
 * @returns {number} - 획득 포인트
 */
export const calculatePoints = (duration, breathAccuracy = 80) => {
  const basePoints = duration * 10; // 1분당 10포인트
  const accuracyBonus = Math.floor((breathAccuracy / 100) * duration * 5); // 정확도 보너스
  return basePoints + accuracyBonus;
};

/**
 * 레벨 계산
 * @param {number} totalPoints - 총 포인트
 * @returns {number} - 현재 레벨
 */
export const calculateLevel = (totalPoints) => {
  // 레벨 1: 0-100, 레벨 2: 101-250, 레벨 3: 251-500, ...
  return Math.floor(Math.sqrt(totalPoints / 50)) + 1;
};

/**
 * 다음 레벨까지 필요한 포인트
 * @param {number} currentLevel - 현재 레벨
 * @returns {number} - 필요한 포인트
 */
export const pointsToNextLevel = (currentLevel) => {
  return Math.pow(currentLevel, 2) * 50;
};

/**
 * 호흡 사이클 생성 (들숨-멈춤-날숨-멈춤)
 * @param {number} duration - 전체 사이클 시간 (초)
 * @returns {object} - 호흡 패턴 타이밍
 */
export const createBreathingCycle = (duration = 16) => {
  return {
    inhale: duration * 0.3,      // 30% - 들숨
    holdIn: duration * 0.2,      // 20% - 숨 참기 (들숨 후)
    exhale: duration * 0.3,      // 30% - 날숨
    holdOut: duration * 0.2,     // 20% - 숨 참기 (날숨 후)
  };
};

/**
 * 세션 태그 정의
 */
export const sessionTags = {
  morningBoost: { 
    label: '아침 활력', 
    icon: '🌅',
    color: '#ffb300' 
  },
  preMeetingCalm: { 
    label: '회의 전 긴장완화', 
    icon: '💼',
    color: '#29b6f6' 
  },
  afternoonFocus: { 
    label: '오후 집중 부스트', 
    icon: '⚡',
    color: '#ff9800' 
  },
  eveningRelax: { 
    label: '저녁 이완', 
    icon: '🌙',
    color: '#7e57c2' 
  },
  sleepPrep: { 
    label: '잠들기 전', 
    icon: '😴',
    color: '#5c6bc0' 
  },
  stressRelief: { 
    label: '스트레스 해소', 
    icon: '🧘',
    color: '#66bb6a' 
  },
};

/**
 * 감정 태그 정의
 */
export const emotionTags = [
  { id: 'calm', label: '평온함', emoji: '😌' },
  { id: 'refreshed', label: '개운함', emoji: '😊' },
  { id: 'focused', label: '집중됨', emoji: '🎯' },
  { id: 'energized', label: '활력', emoji: '⚡' },
  { id: 'relaxed', label: '편안함', emoji: '😴' },
  { id: 'centered', label: '중심잡힘', emoji: '🧘' },
];

/**
 * 스킬 트리 정의
 */
export const skillTree = {
  focus: {
    name: '집중',
    icon: '🎯',
    color: '#ff9800',
    nodes: [
      { id: 'focus1', name: '기본 집중력', cost: 50 },
      { id: 'focus2', name: '심화 집중력', cost: 100 },
      { id: 'focus3', name: '초월 집중력', cost: 200 },
    ]
  },
  calm: {
    name: '평온',
    icon: '🌊',
    color: '#29b6f6',
    nodes: [
      { id: 'calm1', name: '기본 평정심', cost: 50 },
      { id: 'calm2', name: '심화 평정심', cost: 100 },
      { id: 'calm3', name: '초월 평정심', cost: 200 },
    ]
  },
  recovery: {
    name: '회복',
    icon: '❤️',
    color: '#66bb6a',
    nodes: [
      { id: 'recovery1', name: '기본 회복력', cost: 50 },
      { id: 'recovery2', name: '심화 회복력', cost: 100 },
      { id: 'recovery3', name: '초월 회복력', cost: 200 },
    ]
  },
};

/**
 * Zen Garden 아이템 정의
 */
export const zenGardenItems = [
  { id: 'tree1', name: '작은 나무', cost: 30, emoji: '🌱' },
  { id: 'tree2', name: '큰 나무', cost: 100, emoji: '🌳' },
  { id: 'flower1', name: '꽃', cost: 20, emoji: '🌸' },
  { id: 'stone1', name: '돌', cost: 15, emoji: '🪨' },
  { id: 'lantern', name: '등불', cost: 50, emoji: '🏮' },
  { id: 'bench', name: '벤치', cost: 80, emoji: '🪑' },
  { id: 'pond', name: '연못', cost: 150, emoji: '💧' },
  { id: 'bridge', name: '다리', cost: 120, emoji: '🌉' },
];

/**
 * 세션 시간 옵션
 */
export const sessionDurations = [
  { value: 1, label: '1분', description: '빠른 회복' },
  { value: 3, label: '3분', description: '균형잡힌 명상' },
  { value: 5, label: '5분', description: '깊은 몰입' },
];

