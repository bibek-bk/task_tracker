export const mockAPI = {
  getTasks: () => {
    const stored = localStorage.getItem('tasks');
    console.log('task get')
    return stored ? JSON.parse(stored) : [];
  },
  saveTasks: (tasks) => {
    console.log('task saved');
    
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
};