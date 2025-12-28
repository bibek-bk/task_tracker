import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { FilterBar } from "./FilterBar";
import { SortBar } from "./SortBar";
import { TaskItem } from "./TaskItem";
import { TaskForm } from "./TaskForm";
import { mockAPI } from "../services/mockAPI";

export default function Home() {

    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("date-asc");
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    useEffect(() => {
        const loadTasks = async () => {
            const fetchedTasks = mockAPI.getTasks();
            setTasks(fetchedTasks);
        };
        loadTasks();
    }, []);

    useEffect(() => {        
        tasks.length !==0 && mockAPI.saveTasks(tasks);        
    }, [tasks]);

    const handleSaveTask = (formData) => {
        if (editingTask) {
            setTasks(tasks.map(t => t.id === editingTask.id ? { ...t, ...formData } : t));
        } else {
            const newTask = { id: Date.now().toString(), ...formData };
            setTasks([...tasks, newTask]);
        }
        setIsFormOpen(false);
        setEditingTask(null);
    };

    const handleDeleteTask = (id) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            setTasks(tasks.filter(t => t.id !== id));
        }
    };

    const handleToggleStatus = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === "done" ? "pending" : "done" } : t));
    };

    const handleEditTask = (task) => {
        setEditingTask(task);
        setIsFormOpen(true);
    };

    const filteredTasks = tasks
        .filter(t => filter === "all" || t.status === filter)
        .filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()))
        .sort((a, b) => {
            if (sortBy === "date-asc") return new Date(a.dueDate) - new Date(b.dueDate);
            if (sortBy === "date-desc") return new Date(b.dueDate) - new Date(a.dueDate);
            if (sortBy === "name-asc") return a.title.localeCompare(b.title);
            if (sortBy === "name-desc") return b.title.localeCompare(a.title);
            return 0;
        });

    return (
        <div className="min-h-screen bg-black text-white p-4">
            <div className="max-w-4xl mx-auto py-8">
                <h1 className="text-3xl font-bold mb-2">Task Tracker</h1>
                <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
                    <SearchBar value={searchQuery} onChange={setSearchQuery} />
                    <button
                        onClick={() => { setEditingTask(null); setIsFormOpen(true); }}
                        className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg"
                    >
                        <Plus size={20} /> Add Task
                    </button>
                </div>

                <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
                    <FilterBar activeFilter={filter} onFilterChange={setFilter} />
                    <SortBar sortBy={sortBy} onSortChange={setSortBy} />
                </div>

                {filteredTasks.length === 0 ? (
                    <p className="text-center text-zinc-500 py-12">
                        {searchQuery ? "No tasks match your search" : "No tasks yet. Add one!"}
                    </p>
                ) : (
                    filteredTasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onEdit={handleEditTask}
                            onDelete={handleDeleteTask}
                            onToggleStatus={handleToggleStatus}
                        />
                    ))
                )}

                {isFormOpen && (
                    <TaskForm
                        task={editingTask}
                        onSave={handleSaveTask}
                        onCancel={() => { setIsFormOpen(false); setEditingTask(null); }}
                    />
                )}
            </div>
        </div>
    );
}
