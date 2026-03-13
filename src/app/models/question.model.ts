import { Skill, ExperienceLevel } from './skill.model';

export interface Question {
  id: string;
  skill: Skill;
  experienceLevel: ExperienceLevel;
  text: string;
}