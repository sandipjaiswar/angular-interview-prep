import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { InterviewSetupPageComponent } from './pages/interview-setup-page/interview-setup-page.component';
import { InterviewPageComponent } from './pages/interview-page/interview-page.component';
import { QuestionHistoryPageComponent } from './pages/question-history-page/question-history-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'setup', component: InterviewSetupPageComponent },
  { path: 'interview', component: InterviewPageComponent },
  { path: 'history', component: QuestionHistoryPageComponent },
  { path: '**', redirectTo: '' },
];