import { Calendar, Check, Edit2, Trash2 } from "lucide-react";

export const TaskItem = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <button
            onClick={() => onToggleStatus(task.id)}
            className={`mt-1 shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
              task.status === 'done'
                ? 'bg-green-600 border-green-600'
                : 'border-zinc-600 hover:border-zinc-500'
            }`}
          >
            {task.status === 'done' && <Check size={14} className="text-white" />}
          </button>

          <div className="flex-1 min-w-0">
            <h3 className={`font-medium ${
              task.status === 'done' ? 'text-zinc-500 line-through' : 'text-white'
            }`}>
              {task.title}
            </h3>
            <div className="flex items-center gap-2 mt-1 text-sm text-zinc-400">
              <Calendar size={14} />
              <span>{formatDate(task.dueDate)}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                task.status === 'done' 
                  ? 'bg-green-900 text-green-300' 
                  : 'bg-yellow-900 text-yellow-300'
              }`}>
                {task.status === 'done' ? 'Done' : 'Pending'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-zinc-400 hover:text-blue-400 hover:bg-zinc-800 rounded-lg transition-colors"
            title="Edit task"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition-colors"
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};