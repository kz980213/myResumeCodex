export type SkillLevel = '熟悉' | '实践过' | '学习拓展';

export interface Skill {
  name: string;
  icon: string;
  level: SkillLevel;
}

export interface SkillGroup {
  id: number;
  title: string;
  description: string;
  level: SkillLevel;
  skills: Skill[];
}
