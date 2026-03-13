import { Component, effect, signal } from '@angular/core';
import { InterviewService } from '../../services/interview.service';
import { NgIf } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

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
    MatIconModule,
  ],
  template: `
    <ng-container *ngIf="question(); else noQuestion">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Question</mat-card-title>
          <mat-card-subtitle>{{ question()?.skill }} • {{ question()?.experienceLevel }} years</mat-card-subtitle>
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
          <mat-card-subtitle>Score: {{ feedback()?.score }} / 10</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p><strong>Comments:</strong> {{ feedback()?.comments }}</p>
          <p><strong>Suggested improvement:</strong> {{ feedback()?.suggestedImprovement }}</p>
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
            Go to the Interview Setup page, choose a skill and an experience level,
            and start a new interview.
          </p>
        </mat-card-content>
      </mat-card>
    </ng-template>
  `,
  styles: [
    `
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

      mat-card-actions {
        display: flex;
        align-items: center;
        gap: 12px;
      }
    `,
  ],
})
export class InterviewPageComponent {
  // ✅ use getters that return the signals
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

  constructor(private interviewService: InterviewService) {
    effect(() => {
      // Clear the previous answer when a new question is loaded
      const q = this.question();
      if (q) {
        this.answerText = '';
      }
    });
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