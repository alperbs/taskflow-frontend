import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import TaskBoard from "./components/TaskBoard"; // <--- YENİ EKLEDİK

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setLoggedIn(true);
  }, []);

  const handleLogin = (token) => { // Token'ı parametre olarak alıp kaydedelim
    localStorage.setItem("token", token);
    setLoggedIn(true);
    navigate("/");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setLoggedIn(false);
    navigate("/login");
  };

  return (
    <Routes>
        <Route path="/login" element={!loggedIn ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/" />} />
        <Route path="/register" element={!loggedIn ? <RegisterPage /> : <Navigate to="/" />} />
        
        {/* ANA SAYFA ARTIK TASK BOARD OLDU */}
        <Route path="/" element={
            loggedIn ? (
              <div>
                <nav style={{ background: "#333", padding: "10px", color: "white", display: "flex", justifyContent: "space-between" }}>
                    <h3>TaskFlow</h3>
                    <button onClick={handleLogout} style={{ background: "red", color: "white", border: "none", padding: "5px 10px" }}>Çıkış</button>
                </nav>
                <TaskBoard /> {/* <--- İŞTE BURADA */}
              </div>
            ) : (
              <Navigate to="/login" />
            )
          } 
        />
    </Routes>
  );
}

export default App;