import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import { LogOut } from 'lucide-react';
import { motion } from "framer-motion";

// DND KIT
import {
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors
} from "@dnd-kit/core";

import {
    SortableContext,
    verticalListSortingStrategy,
    arrayMove
} from "@dnd-kit/sortable";

const Home = () => {
    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const navigate = useNavigate();

    // Check auth
    useEffect(() => {
        const isAuthenticated = localStorage.getItem('isAuthenticated');
        if (!isAuthenticated) {
            navigate('/login');
        }
    }, [navigate]);

    const fetchTasks = async () => {
        try {
            const response = await axios.get('/api/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleAddTask = async (taskData) => {
        try {
            const response = await axios.post('/api/tasks', taskData);
            setTasks([...tasks, response.data]);
        } catch (error) {
            console.error('Error adding task:', error);
        }
    };

    const handleUpdateTask = async (id, updates) => {
        try {
            const response = await axios.put(`/api/tasks/${id}`, updates);
            setTasks(tasks.map(t => (t.id === id ? response.data : t)));
            setEditingTask(null);
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        try {
            await axios.delete(`/api/tasks/${id}`);
            setTasks(tasks.filter(t => t.id !== id));
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    const handleToggleComplete = async (id, completed) => {
        try {
            const response = await axios.put(`/api/tasks/${id}`, { completed });
            setTasks(tasks.map(t => (t.id === id ? response.data : t)));
        } catch (error) {
            console.error('Error toggling completion:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        navigate('/login');
    };

    // DND sensors
    const sensors = useSensors(useSensor(PointerSensor));

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (!over) return;

        if (active.id !== over.id) {
            const oldIndex = tasks.findIndex((t) => t.id === active.id);
            const newIndex = tasks.findIndex((t) => t.id === over.id);

            setTasks((items) => arrayMove(items, oldIndex, newIndex));
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-blue-200">

            {/* NAVBAR */}
            <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="bg-white/70 backdrop-blur-md shadow-md"
            >
                <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-3xl font-extrabold text-indigo-700 drop-shadow-sm">
                        Task Manager
                    </h1>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition"
                    >
                        <LogOut size={22} />
                        Logout
                    </button>
                </div>
            </motion.nav>

            <main className="max-w-4xl mx-auto px-4 py-8">

                {/* TASK FORM WITH SMOOTH FADE */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                >
                    <TaskForm
                        onAddTask={handleAddTask}
                        onUpdateTask={handleUpdateTask}
                        editingTask={editingTask}
                        onCancelEdit={() => setEditingTask(null)}
                    />
                </motion.div>

                {/* TASK LIST TITLE */}
                <motion.h2
                    className="text-xl font-semibold mb-4 mt-8 text-gray-800"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                >
                    Your Tasks
                </motion.h2>

                {/* DRAGGABLE TASK LIST WRAPPER */}
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={tasks.map(t => t.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            <TaskList
                                tasks={tasks}
                                onToggleComplete={handleToggleComplete}
                                onDelete={handleDeleteTask}
                                onEdit={setEditingTask}
                            />
                        </motion.div>
                    </SortableContext>
                </DndContext>

            </main>
        </div>
    );
};

export default Home;
