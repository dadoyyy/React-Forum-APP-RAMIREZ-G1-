import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import forumAPI from '../api/forumAPI';

export default function LoginPage({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!username || !password) {
            setError("Please fill in all fields.");
            return;
        }
        setIsLoading(true);
        setError('');

        const trimmedUsername = username.trim();
        const trimmedPassword = password.trim();

        const data = await forumAPI.login(trimmedUsername, trimmedPassword);
        setIsLoading(false);

        if (data && data.id) {
            onLogin(data);
        } else {
            setError("Invalid username or password.");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="bg-white shadow-2xl p-8 rounded-xl w-full max-w-sm">
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Login</h2>
                <form onSubmit={handleLogin}>
                    <input
                        type="text"
                        placeholder="Username"
                        className="border-2 border-gray-200 p-3 w-full mb-4 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        autoComplete="username"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="border-2 border-gray-200 p-3 w-full mb-4 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg w-full transition-transform transform hover:scale-105 disabled:bg-blue-300"
                    >
                        {isLoading ? 'Logging in...' : 'Login'}
                    </button>

                    {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
                </form>
                <Link to="/register" className="text-blue-500 text-sm mt-6 text-center block hover:underline">
                    Don’t have an account? Register
                </Link>
            </div>
        </div>
    );
}