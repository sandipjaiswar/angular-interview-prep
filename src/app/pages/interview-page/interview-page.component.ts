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
import { SpeechService } from '../../services/speech.service';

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

          <div class="voice-controls">
            <button
              mat-stroked-button
              color="primary"
              type="button"
              (click)="playQuestion()"
            >
              <mat-icon>volume_up</mat-icon>
              Listen to question
            </button>

            <button
              mat-stroked-button
              color="accent"
              type="button"
              (click)="toggleRecording()"
            >
              <mat-icon>{{ isRecording ? 'mic_off' : 'mic' }}</mat-icon>
              {{ isRecording ? 'Stop recording' : 'Answer with voice' }}
            </button>

            <span class="recording-indicator" *ngIf="isRecording">
              <span class="dot"></span>
              Listening...
            </span>
          </div>

          <mat-form-field appearance="outline" class="answer-field">
            <mat-label>Your answer</mat-label>
            <textarea
              matInput
              [disabled]="isEvaluating()"
              [(ngModel)]="answerText"
              rows="8"
              placeholder="Write your structured answer here..."
            ></textarea>
            <mat-error *ngIf="validationError">
              {{ validationError }}
            </mat-error>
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
  
      .voice-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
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
        flex-wrap: wrap;
      }
  
      .recording-indicator {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #e53935;
      }
  
      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: #e53935;
        animation: pulse 1s infinite;
      }
  
      @keyframes pulse {
        0% {
          transform: scale(1);
          opacity: 1;
        }
        50% {
          transform: scale(1.6);
          opacity: 0.4;
        }
        100% {
          transform: scale(1);
          opacity: 1;
        }
      }
  
      @media (max-width: 768px) {
        .header-main {
          gap: 12px;
        }
  
        .voice-controls {
          flex-direction: column;
          align-items: stretch;
        }
  
        .voice-controls button {
          width: 100%;
        }
  
        mat-card-actions {
          flex-direction: column;
          align-items: stretch;
        }
  
        mat-card-actions button {
          width: 100%;
        }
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
  validationError: string | null = null;
  readonly questionsPerSession = 10;

  isRecording = false;

  constructor(
    private interviewService: InterviewService,
    private speechService: SpeechService
  ) {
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

  playQuestion() {
    const q = this.question();
    if (!q) {
      return;
    }
    this.speechService.speak(q.text);
  }

  toggleRecording() {
    if (this.isRecording) {
      this.speechService.stopListening();
      this.isRecording = false;
      return;
    }

    this.answerText = '';
    this.isRecording = true;

    const subscription = this.speechService.results$.subscribe((result) => {
      // Append interim/final results into the textarea
      if (result.text) {
        this.answerText = result.text;
      }
      if (result.isFinal) {
        this.isRecording = false;
        subscription.unsubscribe();
      }
    });

    this.speechService.startListening();
  }

  submit() {
    const text = this.answerText.trim();
    if (!this.question()) {
      return;
    }

    // Basic validation: require at least 20 characters and 3 words
    if (!text) {
      this.validationError = 'Please provide an answer before submitting.';
      return;
    }
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    if (text.length < 20 || wordCount < 3) {
      this.validationError =
        'Your answer is too short. Try to give at least a couple of sentences explaining the concept.';
      return;
    }

    this.validationError = null;
    this.interviewService.submitAnswer(text);
  }

  nextQuestion() {
    this.interviewService.loadNextQuestion();
  }
}