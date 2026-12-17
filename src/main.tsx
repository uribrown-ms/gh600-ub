import { createRoot } from 'react-dom/client';
import { TaskList } from './TaskList';
import { sampleTasks } from './sampleData';

createRoot(document.getElementById('root')!).render(
  <main>
    <h1>Project Tracker</h1>
    <TaskList tasks={sampleTasks} />
  </main>,
);
