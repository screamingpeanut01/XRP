// 명상 관련 헬퍼 함수들

/**
 * 명상 시간에 따른 포인트 계산
 * @param {number} minutes - 명상 시간 (분)
 * @param {number} focusScore - 집중도 (0-100)
 * @returns {number} 획득 포인트
 */
export const calculatePoints = (minutes, focusScore = 100) => {
  const basePoints = minutes * 10;
  const focusBonus = (focusScore / 100) * 5;
  return Math.floor(basePoints + focusBonus);
};

/**
 * 레벨 계산
 * @param {number} totalPoints - 총 포인트
 * @returns {number} 레벨
 */
export const calculateLevel = (totalPoints) => {
  return Math.floor(totalPoints / 100) + 1;
};

/**
 * 다음 레벨까지 남은 포인트
 * @param {number} totalPoints - 총 포인트
 * @returns {number} 남은 포인트
 */
export const pointsToNextLevel = (totalPoints) => {
  return 100 - (totalPoints % 100);
};

/**
 * 레벨 진행률 (0-1)
 * @param {number} totalPoints - 총 포인트
 * @returns {number} 진행률
 */
export const levelProgress = (totalPoints) => {
  return (totalPoints % 100) / 100;
};

/**
 * 연속 스트릭 체크
 * @param {Array} sessions - 세션 배열
 * @returns {number} 연속 일수
 */
export const calculateStreak = (sessions) => {
  if (!sessions || sessions.length === 0) return 0;
  
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // 정렬된 세션 (최신순)
  const sortedSessions = [...sessions].sort((a, b) => 
    new Date(b.completedAt) - new Date(a.completedAt)
  );
  
  let currentDate = new Date(today);
  
  for (const session of sortedSessions) {
    const sessionDate = new Date(session.completedAt);
    sessionDate.setHours(0, 0, 0, 0);
    
    if (sessionDate.getTime() === currentDate.getTime()) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else if (sessionDate.getTime() < currentDate.getTime()) {
      break;
    }
  }
  
  return streak;
};

/**
 * 스킬 업그레이드 비용 계산
 * @param {number} currentLevel - 현재 레벨
 * @returns {number} 필요 포인트
 */
export const skillUpgradeCost = (currentLevel) => {
  return 20 + (currentLevel * 10);
};

/**
 * 정원 아이템 잠금 해제 체크
 * @param {number} userLevel - 사용자 레벨
 * @param {number} itemLevel - 아이템 필요 레벨
 * @returns {boolean} 잠금 해제 여부
 */
export const isItemUnlocked = (userLevel, itemLevel) => {
  return userLevel >= itemLevel;
};

/**
 * 명상 태그별 추천 시간
 */
export const RECOMMENDED_DURATIONS = {
  'pre-meeting': 3,      // 회의 전 긴장
  'focus-boost': 5,      // 오후 집중 부스트
  'sleep': 5,            // 잠들기 전
  'stress': 5,           // 스트레스 해소
  'energy': 3,           // 에너지 충전
};

/**
 * 호흡 패턴 설정
 */
export const BREATH_PATTERNS = {
  beginner: {
    inhale: 4,
    hold: 4,
    exhale: 6,
  },
  intermediate: {
    inhale: 4,
    hold: 7,
    exhale: 8,
  },
  advanced: {
    inhale: 5,
    hold: 5,
    exhale: 10,
  },
};

/**
 * 시간 포맷팅 (초 -> MM:SS)
 * @param {number} seconds - 초
 * @returns {string} 포맷된 시간
 */
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

/**
 * 날짜 포맷팅
 * @param {Date|string} date - 날짜
 * @returns {string} 포맷된 날짜
 */
export const formatDate = (date) => {
  const d = new Date(date);
  return `${d.getFullYear()}.${(d.getMonth() + 1).toString().padStart(2, '0')}.${d.getDate().toString().padStart(2, '0')}`;
};

/**
 * 시간대별 인사말
 * @returns {string} 인사말
 */
export const getGreeting = () => {
  const hour = new Date().getHours();
  
  if (hour < 6) return '좋은 밤입니다';
  if (hour < 12) return '좋은 아침입니다';
  if (hour < 18) return '좋은 오후입니다';
  return '좋은 저녁입니다';
};

