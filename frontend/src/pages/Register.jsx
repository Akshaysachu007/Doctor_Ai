import { useState } from 'react';
import api from '../api';
import '../styles/Register.css';

function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const registerUser = async () => {
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        setLoading(true);

        try {
            await api.post(
                '/register/', {
                username: username,
                password: password,
            }
            );
            setSuccess("Registration successful! Rediricting to login...");
            alert("Registration successful! Please login.");
            window.location.href = '/';
        } catch (error) {
            console.log(error);
            const message = error.response?.data?.message || "Registration failed. Please try again.";
            alert(message);
            setError(message);
        } finally {
            setLoading(false);
        }

    };

     return (
        <div className="register-container">
            <div className="register-card">
                <h2 className="register-title">Create Account</h2>
                <p className="register-subtitle">Sign up to get started</p>

                {error && <p className="register-error">{error}</p>}
                {success && <p className="register-success">{success}</p>}

                <div className="register-form">
                    <div className="input-group">
                        <label>Username</label>
                        <input
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="register-input"
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="register-input"
                        />
                    </div>

                    <div className="input-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="register-input"
                        />
                    </div>

                    <button
                        className={`register-btn ${loading ? 'loading' : ''}`}
                        onClick={registerUser}
                        disabled={loading}
                    >
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </div>

                <p className="login-link">
                    Already have an account? <a href="/">Login</a>
                </p>
            </div>
        </div>
    );
}

export default Register;




