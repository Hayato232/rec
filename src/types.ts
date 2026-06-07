/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  objective: string;
  shortDescription: string;
  process: string[];
  screenshots: { url: string; caption: string }[];
  googleDocsUrl: string;
  category: string;
  iconName: string; // Used to select Lucide icons dynamically
}

export interface TimelineEvent {
  period: string;
  title: string;
  description: string;
  location?: string;
  type: 'education' | 'milestone' | 'goal';
}

export interface Skill {
  name: string;
  description: string;
  level: 'Cơ bản' | 'Khá' | 'Thành thạo';
}

export interface Challenge {
  title: string;
  difficulty: string;
  solution: string;
  impact: string;
}

export interface FeedbackFormInput {
  name: string;
  email: string;
  message: string;
}
