// Quiz state engine for managing a single active challenge session

export class QuizEngine {
  constructor(conceptData) {
    this.concept = conceptData;
    this.questions = conceptData.questions;
    this.currentIndex = 0;
    this.score = 0; // Number of correct answers on first try
    this.totalMistakes = 0;
    
    // Per-question states
    this.questionMistakes = 0; // Mistakes made *on the current question*
    this.hintsViewed = 0;      // Number of hints unlocked/viewed on current question
    this.selectedOption = null; // Currently selected option index
    this.isAnswered = false;    // Whether the user has submitted the correct answer for current question
    this.isWrongSubmitted = false; // Whether the user submitted a wrong answer and is currently in error state
  }

  getCurrentQuestion() {
    return this.questions[this.currentIndex];
  }

  selectOption(index) {
    if (this.isAnswered) return; // Cannot change selection after answering correctly
    this.selectedOption = index;
    this.isWrongSubmitted = false;
  }

  submitAnswer() {
    if (this.selectedOption === null || this.isAnswered) return null;
    
    const question = this.getCurrentQuestion();
    const isCorrect = this.selectedOption === question.correctIndex;
    
    if (isCorrect) {
      this.isAnswered = true;
      this.isWrongSubmitted = false;
      if (this.questionMistakes === 0) {
        this.score += 1;
      }
      return { isCorrect: true, explanation: question.explanation };
    } else {
      this.questionMistakes += 1;
      this.totalMistakes += 1;
      this.isWrongSubmitted = true;
      return { isCorrect: false };
    }
  }

  unlockNextHint() {
    const question = this.getCurrentQuestion();
    if (this.hintsViewed < 3 && this.hintsViewed < question.hints.length) {
      this.hintsViewed += 1;
      return question.hints[this.hintsViewed - 1];
    }
    return null;
  }

  nextQuestion() {
    if (!this.isAnswered) return false;
    
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex += 1;
      // Reset question states
      this.questionMistakes = 0;
      this.hintsViewed = 0;
      this.selectedOption = null;
      this.isAnswered = false;
      this.isWrongSubmitted = false;
      return true;
    }
    return false;
  }

  isLastQuestion() {
    return this.currentIndex === this.questions.length - 1;
  }

  getStarsCount() {
    // 10 questions total:
    // 0-1 mistakes total: 3 stars
    // 2-4 mistakes total: 2 stars
    // 5-7 mistakes total: 1 star
    // > 7 mistakes: 0 stars (but completed)
    if (this.totalMistakes <= 1) return 3;
    if (this.totalMistakes <= 4) return 2;
    if (this.totalMistakes <= 7) return 1;
    return 0;
  }

  getXpEarned() {
    // Standard XP is 50 for completion + 10 per star
    const stars = this.getStarsCount();
    return 50 + (stars * 10);
  }

  getResults() {
    return {
      conceptId: this.concept.id,
      conceptTitle: this.concept.title,
      totalQuestions: this.questions.length,
      score: this.score,
      totalMistakes: this.totalMistakes,
      stars: this.getStarsCount(),
      xp: this.getXpEarned()
    };
  }
}
