import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async () => {
        try {
            await axios.post("http://localhost:8080/auth/register", {
                username,
                password
            });
            alert("Kayıt başarılı! Giriş ekranına yönlendiriliyorsunuz.");
            navigate("/login");
        } catch (error) {
            console.error(error);
            alert("Kayıt başarısız! Kullanıcı adı alınmış olabilir.");
        }
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "100px" }}>
            <h1>🚀 Taskflow Kayıt</h1>
            <input 
                placeholder="Kullanıcı Adı" 
                onChange={(e) => setUsername(e.target.value)} 
                style={{ margin: "10px", padding: "10px", width: "200px" }}
            />
            <input 
                type="password" 
                placeholder="Şifre" 
                onChange={(e) => setPassword(e.target.value)} 
                style={{ margin: "10px", padding: "10px", width: "200px" }}
            />
            <button 
                onClick={handleRegister}
                style={{ padding: "10px 30px", background: "#007bff", color: "white", border: "none", cursor: "pointer", marginTop: "10px" }}
            >
                Kayıt Ol
            </button>
            <p style={{ marginTop: "20px" }}>
                Zaten hesabın var mı? <a href="/login" style={{ color: "blue" }}>Giriş Yap</a>
            </p>
        </div>
    );
};

export default RegisterPage;