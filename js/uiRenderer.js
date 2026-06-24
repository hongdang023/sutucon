import { SimbaSVGs } from '../assets/simba.js';
import { StorageManager } from './storage.js';

export const UiRenderer = {
  // Render the progress sidebar widget
  renderSidebarWidget() {
    const progress = StorageManager.getProgress();
    const streakEl = document.getElementById('sidebar-streak');
    const xpEl = document.getElementById('sidebar-xp');
    
    if (streakEl) streakEl.innerHTML = `<span class="streak-fire">🔥</span> ${progress.streak} ngày liên tiếp`;
    if (xpEl) xpEl.textContent = `${progress.xp} XP`;
  },

  // Render Dashboard View
  renderDashboard(moduleData, onStartChallenge) {
    const mainEl = document.getElementById('main-content-area');
    const progress = StorageManager.getProgress();
    
    // Build Dashboard HTML
    let html = `
      <div class="dashboard-header">
        <span class="module-tag">Module 01</span>
        <h1 class="dashboard-title">${moduleData.title}</h1>
        <p class="dashboard-subtitle">Bản đồ học tập và các thử thách quizzes trí tuệ cùng Sư tử Simba.</p>
      </div>
      
      <div class="learning-path">
    `;
    
    moduleData.units.forEach((unit, uIdx) => {
      html += `
        <div class="module-card">
          <div class="module-info">
            <h2 class="module-title">${unit.title}</h2>
          </div>
          <div class="units-grid">
            <div class="unit-container">
              <div class="challenges-grid">
      `;
      
      unit.concepts.forEach(concept => {
        const isCompleted = progress.completed.includes(concept.id);
        const starsCount = progress.stars[concept.id] || 0;
        
        let starsHtml = '';
        for (let i = 1; i <= 3; i++) {
          if (i <= starsCount) {
            starsHtml += '★';
          } else {
            starsHtml += '☆';
          }
        }
        
        html += `
          <div class="challenge-card ${isCompleted ? 'completed' : ''}" data-id="${concept.id}">
            <div>
              <div class="challenge-name">${concept.title}</div>
              <div class="challenge-desc">${concept.description}</div>
            </div>
            <div class="challenge-status">
              <div class="stars-container">${starsHtml}</div>
              <button class="btn-start">${isCompleted ? 'Chơi lại' : 'Bắt đầu'}</button>
            </div>
          </div>
        `;
      });
      
      html += `
              </div>
            </div>
          </div>
        </div>
      `;
    });
    
    html += `</div>`;
    mainEl.innerHTML = html;
    
    // Add Event Listeners to cards
    const cards = mainEl.querySelectorAll('.challenge-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const conceptId = card.getAttribute('data-id');
        onStartChallenge(conceptId);
      });
    });
  },

  // Render Quiz View
  renderQuiz(engine, onBackToDashboard, onOptionSelect, onSubmitAnswer, onNextQuestion, onUseHint, onCompleteChallenge) {
    const mainEl = document.getElementById('main-content-area');
    const question = engine.getCurrentQuestion();
    const isCompleted = engine.isAnswered;
    const progressPercent = ((engine.currentIndex) / engine.questions.length) * 100;
    
    // Determine Simba's emotion state
    let simbaState = 'normal';
    let simbaSpeech = '';
    
    if (engine.isAnswered) {
      simbaState = 'happy';
      simbaSpeech = this.getRandomHappySpeech();
    } else if (engine.isWrongSubmitted) {
      simbaState = 'sad';
      simbaSpeech = this.getRandomEncouragingSpeech(engine.questionMistakes);
    } else if (engine.hintsViewed > 0) {
      simbaState = 'thinking';
      simbaSpeech = `Hãy xem gợi ý thứ ${engine.hintsViewed} của tớ ở góc dưới bên phải nhé!`;
    } else {
      simbaState = 'normal';
      simbaSpeech = this.getRandomGreetingSpeech(engine.currentIndex);
    }
    
    let html = `
      <div class="quiz-view">
        <div class="quiz-header">
          <button class="btn-back-dashboard" id="btn-back">
            ← Bản đồ
          </button>
          <div class="progress-wrapper">
            <div class="progress-bar" style="width: ${progressPercent}%"></div>
          </div>
          <div class="quiz-score-badge">
            Câu ${engine.currentIndex + 1}/${engine.questions.length}
          </div>
        </div>
        
        <div class="quiz-body">
          <!-- Left: Simba Avatar & Dialog Bubble -->
          <div class="simba-column">
            <div class="simba-speech-bubble" id="simba-bubble">
              ${simbaSpeech}
            </div>
            <div class="simba-avatar-container" id="simba-avatar">
              ${SimbaSVGs[simbaState]}
            </div>
          </div>
          
          <!-- Right: Interactive Quiz Content -->
          <div class="interactive-column">
            <div class="question-card">
              <div class="question-context">${question.context}</div>
              <div class="question-prompt">${question.prompt}</div>
              
              <div class="options-list">
    `;
    
    question.options.forEach((option, idx) => {
      const charMarker = String.fromCharCode(65 + idx); // A, B, C, D
      let btnClass = '';
      
      if (engine.selectedOption === idx) {
        btnClass = 'selected';
      }
      
      // If correct answer has been confirmed
      if (engine.isAnswered) {
        if (idx === question.correctIndex) {
          btnClass = 'correct';
        } else if (engine.selectedOption === idx) {
          btnClass = 'incorrect';
        } else {
          btnClass = 'disabled';
        }
      } else if (engine.isWrongSubmitted && engine.selectedOption === idx) {
        // If wrong was submitted and we are prompting next try
        btnClass = 'incorrect';
      }
      
      html += `
        <button class="option-btn ${btnClass}" data-idx="${idx}" ${engine.isAnswered ? 'disabled' : ''}>
          <span class="option-marker">${charMarker}</span>
          <span>${option}</span>
        </button>
      `;
    });
    
    html += `
              </div>
              
              <!-- Hints Area -->
              <div id="hints-area"></div>
              
              <!-- Explanation Area -->
              <div id="explanation-area"></div>
            </div>
            
            <!-- Footer Action Buttons -->
            <div class="quiz-footer">
              <button class="btn-hint" id="btn-hint" ${engine.isAnswered || engine.hintsViewed >= 3 ? 'disabled' : ''}>
                💡 Gợi ý (${3 - engine.hintsViewed})
              </button>
              
              <button class="btn-action" id="btn-action" ${engine.selectedOption === null ? 'disabled' : ''}>
                ${engine.isAnswered ? (engine.isLastQuestion() ? 'Hoàn thành' : 'Tiếp tục') : 'Kiểm tra'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    
    mainEl.innerHTML = html;
    
    // Add Hints if already unlocked
    const hintsArea = document.getElementById('hints-area');
    if (engine.hintsViewed > 0) {
      let hintsHtml = `
        <div class="hints-box">
          <div class="hints-header">💡 Gợi ý từ Simba:</div>
          <div class="hints-content">
      `;
      for (let i = 0; i < engine.hintsViewed; i++) {
        hintsHtml += `<p>• ${question.hints[i]}</p>`;
      }
      hintsHtml += `
          </div>
        </div>
      `;
      hintsArea.innerHTML = hintsHtml;
    }
    
    // Add Explanation if answered
    if (engine.isAnswered) {
      const explArea = document.getElementById('explanation-area');
      explArea.innerHTML = `
        <div class="explanation-box">
          <div class="explanation-title">✨ Lời giải thích từ Simba:</div>
          <div class="explanation-text">${question.explanation}</div>
        </div>
      `;
    }
    
    // Event Listeners
    document.getElementById('btn-back').addEventListener('click', onBackToDashboard);
    
    const optionBtns = mainEl.querySelectorAll('.option-btn');
    optionBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'));
        onOptionSelect(idx);
      });
    });
    
    document.getElementById('btn-hint').addEventListener('click', onUseHint);
    
    const actionBtn = document.getElementById('btn-action');
    actionBtn.addEventListener('click', () => {
      if (engine.isAnswered) {
        if (engine.isLastQuestion()) {
          onCompleteChallenge();
        } else {
          onNextQuestion();
        }
      } else {
        onSubmitAnswer();
      }
    });
  },

  // Render Celebration overlay modal at the end of quiz
  renderCelebration(results, onFinish) {
    // Create overlay container
    const overlay = document.createElement('div');
    overlay.className = 'celebration-overlay';
    
    let starsHtml = '';
    for (let i = 1; i <= 3; i++) {
      if (i <= results.stars) {
        starsHtml += '★';
      } else {
        starsHtml += '☆';
      }
    }
    
    const message = results.stars === 3 ? "Xuất sắc! Bạn đúng là một thần đồng AI!" :
                    results.stars === 2 ? "Rất tốt! Bạn hiểu bài cực kỳ chắc chắn!" :
                    results.stars === 1 ? "Tuyệt vời! Cố gắng luyện tập thêm nhé!" : "Chúc mừng bạn đã hoàn thành thử thách!";
    
    overlay.innerHTML = `
      <div class="celebration-modal">
        <div class="celebration-simba">
          ${SimbaSVGs.happy}
        </div>
        <h2 class="celebration-title">Thử Thách Hoàn Thành!</h2>
        <p style="font-weight: 600; color: var(--text-muted); margin-bottom: 0.5rem;">${results.conceptTitle}</p>
        <p style="font-size: 1.1rem; font-weight: 700; color: var(--text-main);">${message}</p>
        
        <div class="celebration-stats">
          <div class="stat-box">
            <div class="stat-value" style="color: #FBBF24;">${starsHtml}</div>
            <div class="stat-label">Sao Đạt Được</div>
          </div>
          <div class="stat-box">
            <div class="stat-value" style="color: var(--primary);">+${results.xp}</div>
            <div class="stat-label">XP Nhận Được</div>
          </div>
        </div>
        
        <button class="btn-complete" id="btn-complete-quiz">Quay lại Dashboard</button>
      </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Play simple pop dynamic celebration if possible
    this.createConfetti();
    
    document.getElementById('btn-complete-quiz').addEventListener('click', () => {
      overlay.remove();
      onFinish();
    });
  },

  // Clean confetti effect using vanilla css/js
  createConfetti() {
    const colors = ['#FF6B00', '#F59E0B', '#10B981', '#3B82F6', '#EC4899'];
    for (let i = 0; i < 60; i++) {
      const confetti = document.createElement('div');
      confetti.style.position = 'fixed';
      confetti.style.width = `${Math.random() * 8 + 5}px`;
      confetti.style.height = `${Math.random() * 15 + 5}px`;
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.top = `-20px`;
      confetti.style.left = `${Math.random() * 100}vw`;
      confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
      confetti.style.zIndex = '1000';
      confetti.style.pointerEvents = 'none';
      confetti.style.borderRadius = '2px';
      
      document.body.appendChild(confetti);
      
      const duration = Math.random() * 2 + 1.5;
      confetti.style.transition = `transform ${duration}s linear, top ${duration}s linear, opacity ${duration}s ease`;
      
      setTimeout(() => {
        confetti.style.top = '105vh';
        confetti.style.transform = `rotate(${Math.random() * 720}deg) translate(${Math.random() * 100 - 50}px, 0)`;
        confetti.style.opacity = '0';
      }, 50);
      
      setTimeout(() => {
        confetti.remove();
      }, duration * 1000 + 100);
    }
  },

  // Library of funny/teen-style speech responses in Vietnamese
  getRandomGreetingSpeech(index) {
    const speeches = [
      `Chào bạn học! Simba rất hào hứng được khám phá AI cùng bạn ở câu này đấy!`,
      `Câu này thú vị nha! Hãy đọc kỹ và cùng tư duy xem nào!`,
      `Đừng lo, Simba luôn đồng hành bên bạn. Cùng xem chúng ta sẽ khám phá ra gì nào!`,
      `AI Teen không khó nếu có Simba làm bạn đồng hành! Trả lời thử xem nào!`,
      `Nào, khởi động nơ-ron não bộ và giải quyết câu hỏi này giúp Simba đi!`
    ];
    return speeches[index % speeches.length];
  },

  getRandomHappySpeech() {
    const speeches = [
      `Úi cha cha, đỉnh quá bạn ơi! Đáp án hoàn hảo 10 điểm không có nhưng! 🎉`,
      `Quá xuất sắc! Bạn tư duy nhạy bén y hệt bộ xử lý nơ-ron của AI vậy! 🦁✨`,
      `Tuyệt vời! Simba muốn thả tim cho câu trả lời này của bạn ngay lập tức!`,
      `Đúng rồi nè! Simba nhảy điệu tango ăn mừng thôi nào! 🕺`,
      `Quá chuẩn! Bạn đã tiến thêm một bước lớn trên con đường làm chủ AI rồi!`
    ];
    return speeches[Math.floor(Math.random() * speeches.length)];
  },

  getRandomEncouragingSpeech(mistakes) {
    if (mistakes === 1) {
      return `Ây da, chưa chính xác mất rồi! Nhưng không sao cả, bấm nút 💡 Gợi ý để Simba trợ giúp nhé!`;
    }
    if (mistakes === 2) {
      return `Vẫn chưa khớp nè! Bình tĩnh suy nghĩ lại xíu, Simba vừa mở khóa thêm gợi ý mới rồi đó!`;
    }
    return `Ui, câu này lắt léo quá đúng không? Gợi ý cuối cùng đã sẵn sàng, đọc kỹ rồi thử lại nha! Bạn làm được mà!`;
  }
};
