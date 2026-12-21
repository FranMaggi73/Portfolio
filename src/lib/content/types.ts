export type Lang = 'es' | 'en';

export interface Project {
  id: string;
  name: string;
  year: string;
  summary: string;
  detail: string;
  /** Recorrido de los datos por el sistema, en orden. */
  flow: string[];
  stack: string[];
  repo: string;
  demo?: string;
}

export interface Job {
  id: string;
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface CurrentJob {
  name: string;
  facts: { label: string; value: string }[];
  summary: string;
  flow: { title: string; steps: string[] };
  challenges: { title: string; items: { title: string; text: string }[] };
  areasTitle: string;
  areas: { title: string; text: string }[];
}

export interface Content {
  meta: { title: string; description: string };
  nav: { experience: string; projects: string; skills: string; contact: string };
  menu: string;
  language: string;
  skip: string;
  theme: string;
  hero: { role: string; heading: string; intro: string };
  cv: { label: string; file: string };
  projects: { title: string; flowLabel: string; repo: string; demo: string; items: Project[] };
  experience: { title: string; current: CurrentJob; items: Job[] };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  contact: { title: string; text: string };
}
