import { Component } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { InterviewService } from '../../services/interview.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  standalone: true,
  selector: 'app-question-history-page',
  imports: [NgIf, NgFor, MatCardModule, MatButtonModule, MatChipsModule],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Question History</mat-card-title>
        <mat-card-subtitle>
          Review your previous questions, answers, and feedback.
        </mat-card-subtitle>
      </mat-card-header>

      <mat-card-content *ngIf="hasHistory(); else empty">
        <div class="history-list">
          <mat-card *ngFor="let item of history(); trackBy: trackByQuestionId">
            <mat-card-header>
              <mat-card-title>{{ item.answer.question.text }}</mat-card-title>
              <mat-card-subtitle>
                <mat-chip-listbox>
                  <mat-chip>{{ item.answer.question.skill }}</mat-chip>
                  <mat-chip>{{ item.answer.question.experienceLevel }} years</mat-chip>
                  <mat-chip color="primary" selected>
                    Score: {{ item.score }}/10
                  </mat-chip>
                </mat-chip-listbox>
              </mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p><strong>Your answer:</strong></p>
              <p>{{ item.answer.answerText }}</p>
              <p><strong>AI comments:</strong> {{ item.comments }}</p>
              <p><strong>Suggested improvement:</strong> {{ item.suggestedImprovement }}</p>
            </mat-card-content>
          </mat-card>
        </div>
      </mat-card-content>

      <ng-template #empty>
        <mat-card-content>
          <p>No history yet. Answer a few questions and come back.</p>
        </mat-card-content>
      </ng-template>

      <mat-card-actions *ngIf="hasHistory()">
        <button mat-button color="warn" (click)="clearHistory()">
          Clear history
        </button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [
    `
      .history-list {
        display: flex;
        flex-direction: column;
        gap: 16px;
        margin-top: 8px;
      }

      mat-chip-listbox {
        margin-top: 4px;
      }
    `,
  ],
})
export class QuestionHistoryPageComponent {

  constructor(private interviewService: InterviewService) {}
  
  get history() {
    return this.interviewService.history;      // signal<Feedback[]>
  }
  
  get hasHistory() {
    return this.interviewService.hasHistory;   // computed<boolean>
  }
  clearHistory() {
    this.interviewService.clearHistory();
  }

  trackByQuestionId(_: number, item: any) {
    return item.answer.questionId + item.answer.submittedAt;
  }
}