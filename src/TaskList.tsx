import type { Task } from './types';

export function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <ul>
      {tasks.map((t) => (
        <li key={t.id}>
          {t.title} — {t.status}
        </li>
      ))}
    </ul>
  );
}
