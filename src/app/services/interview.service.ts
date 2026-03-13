import { Injectable, computed, signal } from '@angular/core';
import { Question } from '../models/question.model';
import { AnswerWithQuestion } from '../models/answer.model';
import { Feedback } from '../models/feedback.model';
import { ExperienceLevel, Skill } from '../models/skill.model';
import { AiService } from './ai.service';
import { QUESTION_BANK } from '../models/question-bank';

@Injectable({ providedIn: 'root' })
export class InterviewService {
    private questions = signal<Question[]>(QUESTION_BANK);
//   private questions = signal<Question[]>(this.buildMockQuestions());

  readonly currentQuestion = signal<Question | null>(null);
  readonly lastFeedback = signal<Feedback | null>(null);
  readonly history = signal<Feedback[]>([]);
  readonly isEvaluating = signal(false);
  readonly hasHistory = computed(() => this.history().length > 0);
  readonly averageScore = computed(() => {
    const items = this.history();
    if (!items.length) {
      return 0;
    }
    const total = items.reduce((sum, item) => sum + item.score, 0);
    return total / items.length;
  });

  private selectedSkill = signal<Skill | null>(null);
  private selectedExperienceLevel = signal<ExperienceLevel | null>(null);

  constructor(private ai: AiService) {}

  startInterview(skill: Skill, level: ExperienceLevel) {
    this.selectedSkill.set(skill);
    this.selectedExperienceLevel.set(level);
    this.lastFeedback.set(null);
    this.loadNextQuestion();
  }

  loadNextQuestion() {
    const skill = this.selectedSkill();
    const level = this.selectedExperienceLevel();
    if (!skill || !level) {
      this.currentQuestion.set(null);
      return;
    }
    const pool = this.questions().filter(
      (q) => q.skill === skill && q.experienceLevel === level
    );

    if (!pool.length) {
      this.currentQuestion.set(null);
      return;
    }

    const randomIndex = Math.floor(Math.random() * pool.length);
    this.currentQuestion.set(pool[randomIndex]);
  }

  async submitAnswer(answerText: string) {
    // Prevent double-submit while an evaluation is already running
    if (this.isEvaluating()) {
      return;
    }

    const question = this.currentQuestion();
    if (!question) return;

    this.isEvaluating.set(true);

    const answer: AnswerWithQuestion = {
      questionId: question.id,
      answerText,
      submittedAt: new Date(),
      question,
    };

    try {
      const feedback: Feedback = this.ai.evaluateAnswer(answer);
      this.lastFeedback.set(feedback);

      this.history.update((prev: Feedback[]) => {
        const last = prev[0];
        // Skip if last entry is for the same question with the same answer text
        if (
          last &&
          last.answer.questionId === feedback.answer.questionId &&
          last.answer.answerText.trim() === feedback.answer.answerText.trim()
        ) {
          return prev;
        }
        return [feedback, ...prev];
      });
    } finally {
      this.isEvaluating.set(false);
    }
  }

  clearHistory() {
    this.history.set([]);
  }

  private buildMockQuestions(): Question[] {
    return [
      // Angular 0–2
      {
        id: 'ng-0-2-1',
        skill: 'Angular',
        experienceLevel: '0-2',
        text: 'Explain the difference between components and directives in Angular.',
      },
      {
        id: 'ng-0-2-2',
        skill: 'Angular',
        experienceLevel: '0-2',
        text: 'What is data binding in Angular and what types of data binding are available?',
      },
      // Angular 3–5
      {
        id: 'ng-3-5-1',
        skill: 'Angular',
        experienceLevel: '3-5',
        text: 'How does Angular change detection work and what are some strategies to optimize it?',
      },
      {
        id: 'ng-3-5-2',
        skill: 'Angular',
        experienceLevel: '3-5',
        text: 'Explain the difference between Template-driven and Reactive forms in Angular. When would you use each?',
      },
      // Angular 5–10
      {
        id: 'ng-5-10-1',
        skill: 'Angular',
        experienceLevel: '5-10',
        text: 'Describe Angular\'s standalone APIs and how they change application architecture compared to NgModules.',
      },
      {
        id: 'ng-5-10-2',
        skill: 'Angular',
        experienceLevel: '5-10',
        text: 'Discuss advanced state management strategies in Angular applications, including signals and NgRx.',
      },
      // JavaScript examples
      {
        id: 'js-0-2-1',
        skill: 'JavaScript',
        experienceLevel: '0-2',
        text: 'What is the difference between let, const, and var in JavaScript?',
      },
      // RxJS examples
      {
        id: 'rx-3-5-1',
        skill: 'RxJS',
        experienceLevel: '3-5',
        text: 'Explain the difference between cold and hot observables in RxJS with examples.',
      },
    ];
  }
}