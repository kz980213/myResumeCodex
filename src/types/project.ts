export type ProjectCategory = 'AI 应用' | '企业系统' | '学习实践';

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  techs: string[];
  highlights: string[];
  result: string;
  image: string;
  period: string;
  role: string;
}
