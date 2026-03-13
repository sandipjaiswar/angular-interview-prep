import { Injectable } from '@angular/core';
import { AnswerWithQuestion } from '../models/answer.model';
import { Feedback } from '../models/feedback.model';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface AiQuestion {
  id: string;
  question: string;
  difficulty: Difficulty;
}

export interface SimpleAnswerFeedback {
  score: number;
  feedback: string;
  improvement: string;
}

@Injectable({
  providedIn: 'root',
})
export class AiService {
  /**
   * Generate a mock interview question based on skill and experience.
   * For now this is purely static/mocked, but you can later plug in a real AI backend.
   */
  generateQuestion(skill: string, experience: string): AiQuestion {
    const normalizedSkill = skill.toLowerCase();
    const normalizedExperience = experience.trim();

    // You can refine this mapping as needed
    if (normalizedSkill === 'angular') {
      return this.generateAngularQuestion(normalizedExperience);
    }

    if (normalizedSkill === 'rxjs') {
      return this.generateRxjsQuestion(normalizedExperience);
    }

    if (normalizedSkill === 'javascript' || normalizedSkill === 'js') {
      return this.generateJavascriptQuestion(normalizedExperience);
    }

    // Fallback: generic Angular question
    return {
      id: 'angular-generic-change-detection',
      question: 'Explain Angular change detection and how it works under the hood.',
      difficulty: 'medium',
    };
  }

  /**
   * Mock evaluation of an answer.
   * Returns a Feedback object synchronously for now.
   */
  evaluateAnswer(answer: AnswerWithQuestion): Feedback {
    const text = answer.answerText.trim();
    const lengthScore = Math.min(10, Math.max(1, Math.floor(text.length / 80)));
    const hasKeywords =
      /observable|subject|component|lifecycle|change detection|pipe|provider|dependency injection|signal/i.test(
        text
      );

    const score = Math.min(10, lengthScore + (hasKeywords ? 2 : 0));

    return {
      answer,
      score,
      comments:
        score >= 8
          ? 'Strong answer with good coverage of core Angular concepts.'
          : score >= 5
          ? 'Decent answer, but some important details are missing.'
          : 'Your answer is too high-level. Add more specifics and examples.',
      suggestedImprovement:
        'Structure your answer with definition, why it matters, how it works, and a short code example.',
    };
  }

  /**
   * Lightweight evaluation API for plain question/answer strings.
   */
  evaluateAnswerText(
    question: string,
    answer: string
  ): SimpleAnswerFeedback {
    const trimmed = answer.trim();

    if (!trimmed) {
      return {
        score: 1,
        feedback: 'No answer provided. Try to explain your thought process.',
        improvement:
          'Write at least a short explanation that defines the concept and gives one example.',
      };
    }

    const lengthScore = Math.min(
      10,
      Math.max(2, Math.floor(trimmed.length / 80))
    );

    const hasLifecycle = /ngoninit|lifecycle|hook/i.test(trimmed);
    const hasChangeDetection = /change detection|cdref|markforcheck/i.test(
      trimmed
    );
    const hasSignals = /signal|computed|effect/i.test(trimmed);

    let bonus = 0;
    if (hasLifecycle) bonus += 1;
    if (hasChangeDetection) bonus += 1;
    if (hasSignals) bonus += 1;

    const score = Math.min(10, lengthScore + bonus);

    let feedback: string;
    let improvement: string;

    if (score >= 8) {
      feedback =
        'Strong explanation with good coverage of the key Angular concepts.';
      improvement =
        'You can make it even better by adding a concise code example and highlighting trade‑offs.';
    } else if (score >= 5) {
      feedback =
        'Good explanation but missing some details or concrete examples.';
      improvement =
        'Mention at least one lifecycle hook (e.g. ngOnInit) and relate it to the change detection cycle with a short example.';
    } else {
      feedback =
        'Very high‑level answer; the interviewer may not see enough depth.';
      improvement =
        'Clearly define the concept, explain when you would use it, and include a practical Angular example with lifecycle or change detection.';
    }

    return { score, feedback, improvement };
  }

  private generateAngularQuestion(experience: string): AiQuestion {
    switch (experience) {
      case '0-2':
        return {
          id: 'angular-beginner-ngoninit-vs-constructor',
          question:
            'What is the difference between ngOnInit and the constructor in an Angular component?',
          difficulty: 'easy',
        };
      case '3-5':
        return {
          id: 'angular-intermediate-change-detection',
          question:
            'Explain Angular change detection. How does Angular know when to update the view?',
          difficulty: 'medium',
        };
      case '5-10':
        return {
          id: 'angular-senior-signals',
          question:
            'What are Angular signals and how do they change the way we think about state and change detection?',
          difficulty: 'hard',
        };
      default:
        return {
          id: 'angular-generic-lifecycle',
          question:
            'Walk through the main Angular component lifecycle hooks and typical use cases for each.',
          difficulty: 'medium',
        };
    }
  }

  private generateRxjsQuestion(experience: string): AiQuestion {
    return {
      id: 'rxjs-what-is',
      question: 'What is RxJS, and how is it typically used in Angular applications?',
      difficulty: experience === '0-2' ? 'easy' : 'medium',
    };
  }

  private generateJavascriptQuestion(experience: string): AiQuestion {
    return {
      id: 'javascript-basics',
      question:
        'Explain the difference between var, let, and const in JavaScript. When would you use each?',
      difficulty: experience === '0-2' ? 'easy' : 'medium',
    };
  }
}