export function addTask(tasks, title) {
  title = title.trim();
  if (!title) throw new Error('Title required');
  const id = Math.max(0, ...tasks.map(t => t.id)) + 1;
  return [...tasks, {id, title, done:false}];
}
export function toggleTask(tasks,id) {
  return tasks.map(t => t.id === id ? {...t,done:!t.done} : t);
}
export function removeTask(tasks,id) {
  return tasks.filter(t => t.id !== id);
}
