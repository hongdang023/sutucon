// Storage manager using localStorage for tracking user progress

const STORAGE_KEYS = {
  COMPLETED: 'sutucon_completed_challenges',
  STREAK: 'sutucon_streak',
  LAST_ACTIVE: 'sutucon_last_active_date',
  XP: 'sutucon_xp',
  STARS: 'sutucon_stars'
};

export const StorageManager = {
  getProgress() {
    const completed = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED)) || [];
    const stars = JSON.parse(localStorage.getItem(STORAGE_KEYS.STARS)) || {};
    const xp = parseInt(localStorage.getItem(STORAGE_KEYS.XP)) || 0;
    const streak = this.getStreak();
    
    return { completed, stars, xp, streak };
  },

  getStreak() {
    this.updateStreak();
    return parseInt(localStorage.getItem(STORAGE_KEYS.STREAK)) || 0;
  },

  updateStreak() {
    const lastActiveStr = localStorage.getItem(STORAGE_KEYS.LAST_ACTIVE);
    const todayStr = new Date().toDateString();
    
    if (!lastActiveStr) {
      localStorage.setItem(STORAGE_KEYS.STREAK, '0');
      return;
    }
    
    if (lastActiveStr === todayStr) {
      return; // Already active today, do nothing
    }
    
    const lastActiveDate = new Date(lastActiveStr);
    const todayDate = new Date(todayStr);
    
    // Calculate difference in days
    const diffTime = Math.abs(todayDate - lastActiveDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    let currentStreak = parseInt(localStorage.getItem(STORAGE_KEYS.STREAK)) || 0;
    
    if (diffDays === 1) {
      // Studied yesterday as well, increment streak
      currentStreak += 1;
      localStorage.setItem(STORAGE_KEYS.STREAK, currentStreak.toString());
    } else if (diffDays > 1) {
      // Break in streak, reset to 0
      localStorage.setItem(STORAGE_KEYS.STREAK, '0');
    }
  },

  recordStudySession() {
    const todayStr = new Date().toDateString();
    const lastActiveStr = localStorage.getItem(STORAGE_KEYS.LAST_ACTIVE);
    
    if (lastActiveStr !== todayStr) {
      // First active session today
      let currentStreak = parseInt(localStorage.getItem(STORAGE_KEYS.STREAK)) || 0;
      if (currentStreak === 0) {
        currentStreak = 1;
      } else {
        // Double check if yesterday was active
        const lastActiveDate = new Date(lastActiveStr);
        const todayDate = new Date(todayStr);
        const diffTime = Math.abs(todayDate - lastActiveDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          currentStreak += 1;
        } else {
          currentStreak = 1;
        }
      }
      localStorage.setItem(STORAGE_KEYS.STREAK, currentStreak.toString());
      localStorage.setItem(STORAGE_KEYS.LAST_ACTIVE, todayStr);
    }
  },

  completeChallenge(conceptId, starsCount, xpEarned) {
    // Record study session for streak
    this.recordStudySession();
    
    // Save completed concept
    const completed = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED)) || [];
    if (!completed.includes(conceptId)) {
      completed.push(conceptId);
      localStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(completed));
    }
    
    // Save stars (store the highest stars achieved)
    const stars = JSON.parse(localStorage.getItem(STORAGE_KEYS.STARS)) || {};
    const prevStars = stars[conceptId] || 0;
    if (starsCount > prevStars) {
      stars[conceptId] = starsCount;
      localStorage.setItem(STORAGE_KEYS.STARS, JSON.stringify(stars));
    }
    
    // Add XP
    const currentXp = parseInt(localStorage.getItem(STORAGE_KEYS.XP)) || 0;
    localStorage.setItem(STORAGE_KEYS.XP, (currentXp + xpEarned).toString());
    
    return this.getProgress();
  },

  resetProgress() {
    localStorage.removeItem(STORAGE_KEYS.COMPLETED);
    localStorage.removeItem(STORAGE_KEYS.STREAK);
    localStorage.removeItem(STORAGE_KEYS.LAST_ACTIVE);
    localStorage.removeItem(STORAGE_KEYS.XP);
    localStorage.removeItem(STORAGE_KEYS.STARS);
  }
};
