import { Injectable } from '@angular/core';

export interface AiQuestion {
  id: string;
  question: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

@Injectable({
  providedIn: 'root',
})
export class AiService {
  generateQuestion(skill: string, experience: string): AiQuestion {
    const key = `${skill.toLowerCase()}-${experience}`;

    switch (key) {
      case 'angular-0-2':
        return {
          id: 'angular-beginner-change-detection',
          question: 'Explain Angular change detection in simple terms and when it runs.',
          difficulty: 'medium',
        };
      case 'angular-3-5':
        return {
          id: 'angular-intermediate-lifecycle',
          question: 'What is the difference between ngOnInit and the component constructor in Angular?',
          difficulty: 'medium',
        };
      case 'angular-5-10':
        return {
          id: 'angular-senior-signals',
          question: 'What are Angular signals and how do they differ from traditional change detection?',
          difficulty: 'hard',
        };
      case 'rxjs-0-2':
      case 'rxjs-3-5':
      case 'rxjs-5-10':
        return {
          id: 'rxjs-what-is',
          question: 'What is RxJS and why is it used in Angular applications?',
          difficulty: 'medium',
        };
      default:
        return {
          id: 'generic-angular',
          question: 'Explain Angular change detection and how it interacts with component templates.',
          difficulty: 'medium',
        };
    }
  }
}

import { Injectable } from '@angular/core';
import { delay, map, of } from 'rxjs';
import { AnswerWithQuestion } from '../models/answer.model';
import { Feedback } from '../models/feedback.model';

@Injectable({ providedIn: 'root' })
export class AiService {
  evaluateAnswer(answer: AnswerWithQuestion) {
    const text = answer.answerText.trim();
    const baseScore = Math.min(10, Math.max(1, Math.floor(text.length / 80)));
    const hasKeywords =
      /observable|subject|component|lifecycle|change detection|pipe|provider|dependency injection/i.test(
        text
      );
    const score = Math.min(10, baseScore + (hasKeywords ? 2 : 0));

    const feedback: Feedback = {
      answer,
      score,
      comments:
        score >= 8
          ? 'Strong answer with good coverage of core concepts.'
          : score >= 5
          ? 'Decent answer, but some important details are missing.'
          : 'Your answer is too high-level; you should provide more specific details and examples.',
      suggestedImprovement:
        'Structure your answer using short sections (definition, why it matters, how it works, example) and include at least one concrete code example.',
    };

    return of(feedback).pipe(delay(600));
  }
}