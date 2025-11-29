import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";
import { DndContext, useDraggable } from "@dnd-kit/core";

// Draggable wrapper - only top bar is draggable
function DraggableWrapper({ children }) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: "login-card" });

    const style = {
        transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
        touchAction: "none"
    };

    return (
        <div ref={setNodeRef} style={style}>
            <div {...listeners} {...attributes} className="cursor-grab active:cursor-grabbing">
                {children}
            </div>
        </div>
    );
}

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (username && password) {
            localStorage.setItem('isAuthenticated', 'true');
            navigate('/');
        } else {
            alert('Please enter username and password');
        }
    };

    return (
        <DndContext>
            <div className="min-h-screen flex items-center justify-center relative overflow-hidden">

                {/* Background Gradient */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                />

                {/* Floating Glow Orbs */}
                <motion.div
                    className="absolute w-72 h-72 bg-white/20 rounded-full blur-3xl"
                    initial={{ x: -200, y: -150 }}
                    animate={{ x: 40, y: 60 }}
                    transition={{ duration: 7, repeat: Infinity, repeatType: "reverse" }}
                />
                <motion.div
                    className="absolute w-72 h-72 bg-white/20 rounded-full blur-3xl"
                    initial={{ x: 250, y: 200 }}
                    animate={{ x: -50, y: -80 }}
                    transition={{ duration: 9, repeat: Infinity, repeatType: "reverse" }}
                />

                {/* ⭐ DRAGGABLE FULL LOGIN FORM ⭐ */}
                <DraggableWrapper>
                    <motion.div
                        className="bg-white/80 backdrop-blur-xl p-8 rounded-xl shadow-2xl w-96 border border-white/30"
                        initial={{ opacity: 0, scale: 0.8, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Title above input fields */}
                        <motion.h2
                            className="text-3xl font-extrabold mb-6 text-center text-gray-800 drop-shadow"
                            whileHover={{ scale: 1.05 }}
                        >
                            Login Form
                        </motion.h2>

                        {/* FORM */}
                        <form onSubmit={handleLogin}>

                            {/* Username Field */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4 }}
                                className="mb-4"
                            >
                                <label className="block text-gray-700 text-sm font-bold mb-2">
                                    Username
                                </label>
                                <motion.input
                                    whileFocus={{ scale: 1.03, borderColor: "#6366f1" }}
                                    transition={{ duration: 0.2 }}
                                    className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none"
                                    type="text"
                                    placeholder="Username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                            </motion.div>

                            {/* Password Field */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5 }}
                                className="mb-6"
                            >
                                <label className="block text-gray-700 text-sm font-bold mb-2">
                                    Password
                                </label>
                                <motion.input
                                    whileFocus={{ scale: 1.03, borderColor: "#6366f1" }}
                                    transition={{ duration: 0.2 }}
                                    className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none"
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </motion.div>

                            {/* Sign In Button */}
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ duration: 0.15 }}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow-lg w-full"
                                type="submit"
                            >
                                Sign In
                            </motion.button>

                        </form>
                    </motion.div>
                </DraggableWrapper>

            </div>
        </DndContext>
    );
};

export default Login;
