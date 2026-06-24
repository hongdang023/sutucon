import { module01Data } from '../data/module01.js';
import { StorageManager } from './storage.js';
import { UiRenderer } from './uiRenderer.js';
import { QuizEngine } from './quizEngine.js';

// Application state controller
const AppState = {
  currentView: 'dashboard', // 'dashboard' or 'quiz'
  activeEngine: null,
  
  init() {
    // 1. Initial streak update & render sidebar stats
    StorageManager.updateStreak();
    UiRenderer.renderSidebarWidget();
    
    // 2. Navigation items
    const navDashboard = document.getElementById('nav-dashboard');
    if (navDashboard) {
      navDashboard.addEventListener('click', (e) => {
        e.preventDefault();
        this.goBackToDashboard();
      });
    }
    
    // 3. Reset progress helper for testing
    const btnReset = document.getElementById('btn-reset-progress');
    if (btnReset) {
      btnReset.addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Bạn có chắc chắn muốn xóa hết tiến trình học tập để chơi lại từ đầu không?')) {
          StorageManager.resetProgress();
          UiRenderer.renderSidebarWidget();
          if (this.currentView === 'dashboard') {
            this.renderDashboard();
          } else {
            this.goBackToDashboard();
          }
        }
      });
    }

    // 4. Set landing view
    this.renderDashboard();
  },

  renderDashboard() {
    this.currentView = 'dashboard';
    this.activeEngine = null;
    
    // Highlight dashboard link in sidebar
    const navDashboard = document.getElementById('nav-dashboard');
    if (navDashboard) navDashboard.classList.add('active');
    
    UiRenderer.renderDashboard(module01Data, (conceptId) => {
      this.startChallenge(conceptId);
    });
  },

  startChallenge(conceptId) {
    // Find concept data from database
    let conceptData = null;
    for (const unit of module01Data.units) {
      const found = unit.concepts.find(c => c.id === conceptId);
      if (found) {
        conceptData = found;
        break;
      }
    }
    
    if (!conceptData) {
      console.error(`Concept data not found for ID: ${conceptId}`);
      return;
    }
    
    // Remove sidebar active highlights
    const navDashboard = document.getElementById('nav-dashboard');
    if (navDashboard) navDashboard.classList.remove('active');
    
    this.currentView = 'quiz';
    this.activeEngine = new QuizEngine(conceptData);
    this.renderQuiz();
  },

  renderQuiz() {
    if (!this.activeEngine) return;
    
    UiRenderer.renderQuiz(
      this.activeEngine,
      // Back to dashboard handler
      () => {
        if (confirm('Bạn có muốn dừng thử thách này lại để quay về trang chủ không? Tiến trình hiện tại sẽ không được lưu.')) {
          this.goBackToDashboard();
        }
      },
      // Option select handler
      (idx) => {
        this.activeEngine.selectOption(idx);
        this.renderQuiz();
      },
      // Submit answer handler
      () => {
        this.activeEngine.submitAnswer();
        this.renderQuiz();
      },
      // Next question handler
      () => {
        this.activeEngine.nextQuestion();
        this.renderQuiz();
      },
      // Use hint handler
      () => {
        this.activeEngine.unlockNextHint();
        this.renderQuiz();
      },
      // Complete challenge handler
      () => {
        this.completeChallenge();
      }
    );
  },

  completeChallenge() {
    if (!this.activeEngine) return;
    
    const results = this.activeEngine.getResults();
    
    // Save to LocalStorage
    StorageManager.completeChallenge(results.conceptId, results.stars, results.xp);
    
    // Refresh stats widget in sidebar
    UiRenderer.renderSidebarWidget();
    
    // Trigger celebration modal
    UiRenderer.renderCelebration(results, () => {
      this.goBackToDashboard();
    });
  },

  goBackToDashboard() {
    this.renderDashboard();
  }
};

// Start application when DOM loads
window.addEventListener('DOMContentLoaded', () => {
  AppState.init();
});
