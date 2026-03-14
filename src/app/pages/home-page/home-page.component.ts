import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
    standalone: true,
    selector: 'app-home-page',
    imports: [MatCardModule, MatButtonModule, MatIconModule],
    template: `
    <section class="hero">
      <mat-card>
      <mat-card-header>
        <mat-card-title>Angular Interview Preparation</mat-card-title>
        <mat-card-subtitle>
            Created by <strong>Sandip Jaiswar</strong> – practice realistic interview questions with instant AI feedback.
        </mat-card-subtitle>
       </mat-card-header>

        <mat-card-content>
          <p>
            Choose your skill focus, set your experience level, and get
            targeted questions designed to mirror real interviews. Improve
            your answers with structured feedback and track your progress
            over time.
          </p>
        </mat-card-content>

        <mat-card-actions>
          <button mat-raised-button color="primary" (click)="start()">
            <mat-icon>play_arrow</mat-icon>
            Start Interview
          </button>
        </mat-card-actions>
      </mat-card>
    </section>
  `,
    styles: [
        `
      .hero {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: calc(100vh - 64px - 48px);
      }

      mat-card {
        max-width: 640px;
        width: 100%;
      }

      mat-card-content {
        margin-top: 8px;
      }
    `,
    ],
})
export class HomePageComponent {
    constructor(private router: Router) { }

    start() {
        this.router.navigate(['/setup']);
    }
}