import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css"; // Import the beautiful CSS that was provided


function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    function handleLogin() {
        if (username === "pratheesh" && password === "1234567") {
            console.log("login successfull");
            navigate("/home");
        } else {
            alert("invalid cradentials");
        }
    }
    return (
        <div className="container">
            <div className="title">Login Page</div>

            <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />

            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

            <div className="button-group">
                <button className="login-btn" onClick={handleLogin}>Login</button>
            </div>
        </div>
    );

}
export default Login;