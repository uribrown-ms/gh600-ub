import { describe, it, expect } from 'vitest';
import { sampleTasks } from './sampleData';

describe('sampleTasks', () => {
  it('contains tasks with valid statuses', () => {
    expect(sampleTasks.length).toBeGreaterThan(0);
    for (const t of sampleTasks) {
      expect(['todo', 'doing', 'done']).toContain(t.status);
    }
  });
});
