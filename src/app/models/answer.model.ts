import { Question } from './question.model';

export interface Answer {
  questionId: string;
  answerText: string;
  submittedAt: Date;
}

export interface AnswerWithQuestion extends Answer {
  question: Question;
}