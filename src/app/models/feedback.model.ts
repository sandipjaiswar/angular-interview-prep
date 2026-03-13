import { AnswerWithQuestion } from './answer.model';

export interface Feedback {
  answer: AnswerWithQuestion;
  score: number; // 1–10
  comments: string;
  suggestedImprovement: string;
}