import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const navigate = useNavigate();

    const fetchTasks = async () => {
        const res = await api.get("/tasks");
        setTasks(res.data);
    };

    const addTask = async () => {
        if (!title) return;
        await api.post("/tasks", { title });
        setTitle("");
        fetchTasks();
    };

    const deleteTask = async (id) => {
        await api.delete(`/tasks/${id}`);
        setTasks(tasks.filter(task => task._id !== id));
    };

    const toggleComplete = async (id, completed) => {
        const res = await api.put(`/tasks/${id}`, {
            completed: !completed
        });

        setTasks(tasks.map(task =>
            task._id === id ? res.data : task
        ));
    };



    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/");
            return;
        }
        fetchTasks();
    }, [navigate]);






    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold mb-4">Dashboard</h1>

            <div className="mb-4">
                <input
                    className="border p-2 mr-2 rounded"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="New task"
                />
                <button
                    onClick={addTask}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Add
                </button>
            </div>

            <div>
                {tasks.map(task => (
                    <div
                        key={task._id}
                        className="bg-white p-3 rounded shadow mb-2 flex justify-between items-center"
                    >
                        <span
                            className={task.completed ? "line-through text-gray-400" : ""}
                            onClick={() => toggleComplete(task._id, task.completed)}
                        >
                            {task.title}
                        </span>

                        <button
                            onClick={() => deleteTask(task._id)}
                            className="text-red-600 font-bold"
                        >
                            X
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
