import { useState, useEffect } from "react";
import axios from "axios";

const TaskBoard = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    // Backend'den token ile istek atmak için ayar
    const token = localStorage.getItem("token");
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };

    // Sayfa açılınca görevleri çek
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            // Backend endpoint'in "/tasks" olduğunu varsayıyorum
            const response = await axios.get("http://localhost:8080/tasks", config);
            setTasks(response.data);
        } catch (error) {
            console.error("Görevler çekilemedi:", error);
        }
    };

    const addTask = async () => {
        if (!newTask) return;
        try {
            await axios.post("http://localhost:8080/tasks", { 
                title: newTask, 
                description: "Eklenen görev", // Backend zorunlu tutuyorsa diye
                status: "PENDING" 
            }, config);
            setNewTask("");
            fetchTasks(); // Listeyi güncelle
        } catch (error) {
            alert("Görev eklenirken hata oluştu!");
        }
    };

    const deleteTask = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/tasks/${id}`, config);
            fetchTasks();
        } catch (error) {
            alert("Silinemedi!");
        }
    };

    return (
        <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
            <h2>📋 Yapılacaklar Listesi</h2>
            
            <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                <input 
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Yeni görev yaz..."
                    style={{ flex: 1, padding: "10px" }}
                />
                <button onClick={addTask} style={{ padding: "10px 20px", background: "green", color: "white" }}>
                    Ekle
                </button>
            </div>

            <ul style={{ listStyle: "none", padding: 0 }}>
                {tasks.map((task) => (
                    <li key={task.id} style={{ 
                        background: "#f4f4f4", 
                        margin: "10px 0", 
                        padding: "15px", 
                        display: "flex", 
                        justifyon: "space-between",
                        alignItems: "center",
                        borderRadius: "5px"
                    }}>
                        <span>{task.title}</span>
                        <button 
                            onClick={() => deleteTask(task.id)}
                            style={{ background: "red", color: "white", border: "none", padding: "5px 10px", cursor: "pointer" }}
                        >
                            Sil
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TaskBoard;