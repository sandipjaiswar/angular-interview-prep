import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SKILLS, EXPERIENCE_LEVELS, Skill, ExperienceLevel } from '../../models/skill.model';
import { InterviewService } from '../../services/interview.service';
import { NgFor } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-interview-setup-page',
  imports: [
    NgFor,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Interview Setup</mat-card-title>
        <mat-card-subtitle>Select your skill and experience level.</mat-card-subtitle>
      </mat-card-header>

      <mat-card-content>
        <form [formGroup]="form" class="form">
          <mat-form-field appearance="outline">
            <mat-label>Skill</mat-label>
            <mat-select formControlName="skill" required>
              <mat-option *ngFor="let skill of skills" [value]="skill">
                {{ skill }}
              </mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Experience level (years)</mat-label>
            <mat-select formControlName="experienceLevel" required>
              <mat-option *ngFor="let level of experienceLevels" [value]="level">
                {{ level }}
              </mat-option>
            </mat-select>
          </mat-form-field>
        </form>
      </mat-card-content>

      <mat-card-actions>
        <button
          mat-raised-button
          color="primary"
          [disabled]="form.invalid"
          (click)="startInterview()"
        >
          <mat-icon>play_arrow</mat-icon>
          Start Interview
        </button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [
    `
      .form {
        display: grid;
        gap: 16px;
        margin-top: 8px;
      }
    `,
  ],
})
export class InterviewSetupPageComponent {
  readonly skills = SKILLS;
  readonly experienceLevels = EXPERIENCE_LEVELS;
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private interviewService: InterviewService
  ) {
    this.form = this.fb.group({
        skill: [null as Skill | null, Validators.required],
        experienceLevel: [null as ExperienceLevel | null, Validators.required],
      });
  }

  startInterview() {
    const { skill, experienceLevel } = this.form.value;
    if (!skill || !experienceLevel) return;

    this.interviewService.startInterview(skill, experienceLevel);
    this.router.navigate(['/interview']);
  }
}