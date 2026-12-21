import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { content } from './index';

const { es, en } = content;

describe('contenido', () => {
  it('tiene los mismos proyectos, en el mismo orden y con los mismos enlaces', () => {
    const key = (c: typeof es) => c.projects.items.map((p) => [p.id, p.repo, p.demo, p.year]);
    expect(key(en)).toEqual(key(es));
  });

  it('tiene la misma experiencia en los dos idiomas', () => {
    const key = (c: typeof es) => c.experience.items.map((j) => [j.id, j.points.length]);
    expect(key(en)).toEqual(key(es));
  });

  it('detalla Clarylent con la misma extensión en los dos idiomas', () => {
    const key = ({ experience: { current: j } }: typeof es) => [
      j.name,
      j.facts.length,
      j.flow.steps.length,
      j.challenges.items.length,
      j.areas.length
    ];
    expect(key(en)).toEqual(key(es));
  });

  it.each(Object.entries(content))('%s: el CV enlazado existe', (_, c) => {
    expect(existsSync(`static${c.cv.file}`)).toBe(true);
  });

  it.each(Object.entries(content))('%s: los ids de proyecto no se repiten', (_, c) => {
    const ids = c.projects.items.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
