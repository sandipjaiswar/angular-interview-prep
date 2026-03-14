import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DecimalPipe, NgIf } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatChipsModule } from '@angular/material/chips';
import { RouterModule } from '@angular/router';
import { InterviewService } from './services/interview.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterModule,
    NgIf,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatListModule,
    MatChipsModule,
    DecimalPipe
  ],
  template: `
    <mat-sidenav-container class="shell">
      <mat-sidenav mode="side" opened class="sidenav" fixedInViewport>
        <div class="logo">
          <mat-icon>psychology</mat-icon>
          <span>Angular Prep</span>
        </div>
        <mat-nav-list>
          <a mat-list-item routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
            <mat-icon matListItemIcon>home</mat-icon>
            <span matListItemTitle>Home</span>
          </a>
          <a mat-list-item routerLink="/setup" routerLinkActive="active">
            <mat-icon matListItemIcon>tune</mat-icon>
            <span matListItemTitle>Interview Setup</span>
          </a>
          <a mat-list-item routerLink="/interview" routerLinkActive="active">
            <mat-icon matListItemIcon>question_answer</mat-icon>
            <span matListItemTitle>Interview</span>
          </a>
          <a mat-list-item routerLink="/history" routerLinkActive="active">
            <mat-icon matListItemIcon>history</mat-icon>
            <span matListItemTitle>History</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content>
        <mat-toolbar color="primary" class="toolbar">
          <div class="toolbar-left">
            <span class="app-title">Angular Interview Preparation</span>
            <div>by Sandip Jaiswar</div>
          </div>

          <span class="spacer"></span>

          <div class="toolbar-right" *ngIf="totalAnswered > 0">
            <mat-chip-listbox class="stats-chips">
              <mat-chip color="primary" selected>
                {{ totalAnswered }} Q answered
              </mat-chip>
              <mat-chip>
                Avg score: {{ averageScore | number: '1.0-1' }}/10
              </mat-chip>
            </mat-chip-listbox>
          </div>
        </mat-toolbar>

        <main class="content">
          <router-outlet></router-outlet>
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [
    `
      .shell {
        height: 100vh;
      }
  
      .sidenav {
        width: 240px;
        display: flex;
        flex-direction: column;
      }
  
      .content {
        padding: 24px;
        max-width: 960px;
        margin: 0 auto;
      }
  
      .toolbar {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
      }
  
      .toolbar-left {
        display: flex;
        align-items: center;
        gap: 8px;
      }
  
      .app-title {
        font-weight: 600;
        letter-spacing: 0.03em;
      }
  
      .spacer {
        flex: 1 1 auto;
      }
  
      .toolbar-right {
        display: flex;
        align-items: center;
      }
  
      .stats-chips {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        justify-content: flex-end;
      }
  
      @media (max-width: 768px) {
        .sidenav {
          display: none;
        }
  
        .content {
          padding: 16px;
          max-width: 100%;
        }
  
        .toolbar {
          padding: 0 8px;
        }
  
        .app-title {
          font-size: 14px;
        }
      }
    `,
  ],
})
export class AppComponent {
  constructor(private interviewService: InterviewService) {}

  get totalAnswered(): number {
    return this.interviewService.history().length;
  }

  get averageScore(): number {
    return this.interviewService.averageScore();
  }
}