import { Component, effect } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { InterviewService } from '../../services/interview.service';

@Component({
  standalone: true,
  selector: 'app-interview-page',
  imports: [
    NgIf,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    MatIconModule,
  ],
  template: `
    <ng-container *ngIf="question(); else noQuestion">
      <mat-card class="question-card">
        <mat-card-header>
          <div class="header-main">
            <div>
              <mat-card-title>Question {{ questionIndex }} / {{ questionsPerSession }}</mat-card-title>
              <mat-card-subtitle>
                {{ question()?.skill }} • {{ question()?.experienceLevel }} years
              </mat-card-subtitle>
            </div>
            <div class="header-meta">
              <span class="label">Session progress</span>
              <mat-progress-bar
                mode="determinate"
                [value]="progressPercent"
              ></mat-progress-bar>
            </div>
          </div>
        </mat-card-header>

        <mat-card-content>
          <p class="question-text">
            {{ question()?.text }}
          </p>

          <mat-form-field appearance="outline" class="answer-field">
            <mat-label>Your answer</mat-label>
            <textarea
              matInput
              [disabled]="isEvaluating()"
              [(ngModel)]="answerText"
              rows="8"
              placeholder="Write your structured answer here..."
            ></textarea>
          </mat-form-field>
        </mat-card-content>

        <mat-card-actions>
          <button
            mat-raised-button
            color="primary"
            (click)="submit()"
            [disabled]="!answerText.trim() || isEvaluating()"
          >
            <mat-icon>send</mat-icon>
            Submit answer
          </button>

          <button
            mat-button
            color="accent"
            (click)="nextQuestion()"
            [disabled]="isEvaluating()"
          >
            <mat-icon>skip_next</mat-icon>
            Next question
          </button>

          <mat-progress-spinner
            *ngIf="isEvaluating()"
            diameter="24"
            mode="indeterminate"
          ></mat-progress-spinner>
        </mat-card-actions>
      </mat-card>

      <mat-card *ngIf="feedback()" class="feedback-card">
        <mat-card-header>
          <mat-card-title>AI Feedback</mat-card-title>
          <mat-card-subtitle>
            Score: {{ feedback()?.score }} / 10
          </mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <mat-progress-bar
            mode="determinate"
            [value]="(feedback()?.score || 0) * 10"
          ></mat-progress-bar>

          <p class="feedback-text">
            <strong>Feedback:</strong> {{ feedback()?.comments }}
          </p>
          <p class="feedback-text">
            <strong>Improvement:</strong> {{ feedback()?.suggestedImprovement }}
          </p>
        </mat-card-content>
      </mat-card>
    </ng-container>

    <ng-template #noQuestion>
      <mat-card>
        <mat-card-header>
          <mat-card-title>No question available</mat-card-title>
          <mat-card-subtitle>
            Please configure your interview first.
          </mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>
            Go to the Interview Setup page, choose a skill and an experience
            level, and start a new interview.
          </p>
        </mat-card-content>
      </mat-card>
    </ng-template>
  `,
  styles: [
    `
      .question-card {
        margin-bottom: 16px;
      }

      .header-main {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .header-meta {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .label {
        font-size: 11px;
        text-transform: uppercase;
        opacity: 0.8;
      }

      .question-text {
        font-size: 16px;
        margin-bottom: 16px;
      }

      .answer-field {
        width: 100%;
      }

      .feedback-card {
        margin-top: 24px;
      }

      .feedback-text {
        margin-top: 12px;
      }

      mat-card-actions {
        display: flex;
        align-items: center;
        gap: 12px;
      }
    `,
  ],
})
export class InterviewPageComponent {
  get question() {
    return this.interviewService.currentQuestion;
  }

  get feedback() {
    return this.interviewService.lastFeedback;
  }

  get isEvaluating() {
    return this.interviewService.isEvaluating;
  }

  answerText = '';
  readonly questionsPerSession = 10;

  constructor(private interviewService: InterviewService) {
    effect(() => {
      const q = this.question();
      if (q) {
        this.answerText = '';
      }
    });
  }

  get answeredCount(): number {
    return this.interviewService.history().length;
  }

  get questionIndex(): number {
    return this.answeredCount + 1;
  }

  get progressPercent(): number {
    return Math.min(100, (this.answeredCount / this.questionsPerSession) * 100);
  }

  submit() {
    const text = this.answerText.trim();
    if (!text || !this.question()) return;
    this.interviewService.submitAnswer(text);
  }

  nextQuestion() {
    this.interviewService.loadNextQuestion();
  }
}