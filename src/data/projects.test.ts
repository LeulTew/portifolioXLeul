import { describe, it, expect } from 'vitest';
import { projectsData } from './projects';

const previews = import.meta.glob('/public/images/projects/*.webp');

describe('projectsData', () => {
  it('has required fields for each project', () => {
    projectsData.forEach((project) => {
      expect(project).toHaveProperty('id');
      expect(project).toHaveProperty('title');
      expect(project).toHaveProperty('description');
      expect(project).toHaveProperty('tech');
      expect(project).toHaveProperty('image');
      expect(project).toHaveProperty('githubUrl');
      expect(project).toHaveProperty('categories');
    });
  });

  it('has unique IDs', () => {
    const ids = projectsData.map((p) => p.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('has at least one project', () => {
    expect(projectsData.length).toBeGreaterThan(0);
  });

  it('all projects have non-empty titles', () => {
    projectsData.forEach((project) => {
      expect(project.title.length).toBeGreaterThan(0);
    });
  });

  it('all projects have at least one category', () => {
    projectsData.forEach((project) => {
      expect(project.categories.length).toBeGreaterThan(0);
    });
  });
  it('leads with SUN Chips Ethiopia and AGI Readiness, each with a real preview image', () => {
    expect(projectsData.slice(0, 2).map((p) => p.title)).toEqual(['SUN Chips Ethiopia', 'AGI Readiness']);
    expect(projectsData.slice(0, 2).map((p) => p.demoUrl)).toEqual([
      'https://leultew-sunchips.netlify.app',
      'https://leultew.github.io/agi-readiness/',
    ]);
    projectsData.slice(0, 2).forEach((project) => {
      expect(Object.keys(previews)).toContain(`/public${project.image}`);
    });
  });
});
