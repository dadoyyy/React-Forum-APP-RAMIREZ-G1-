import { useState } from 'react';
import { Link } from 'react-router-dom';
import forumAPI from '../api/forumAPI';

export default function LoginPage({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!username.trim() || !password.trim()) {
            setError("Please fill in all fields.");
            return;
        }
        setIsLoading(true);
        setError('');
        const data = await forumAPI.login(username.trim(), password.trim());
        setIsLoading(false);

        if (data && data.id) {
            onLogin(data);
        } else {
            setError("Invalid username or password.");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100 p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 sm:p-10 transform transition-all">
                <h2 className="text-4xl font-bold mb-2 text-center text-slate-800">Welcome Back!</h2>
                <p className="text-center text-slate-500 mb-8">Sign in to continue to the forum</p>
                <form onSubmit={handleLogin}>
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Username"
                            className="border-2 border-slate-200 p-4 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            autoComplete="username"
                        />
                    </div>
                    <div className="mb-6">
                        <input
                            type="password"
                            placeholder="Password"
                            className="border-2 border-slate-200 p-4 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 rounded-lg w-full transition-transform transform hover:scale-105 disabled:opacity-50 disabled:scale-100"
                    >
                        {isLoading ? 'Signing In...' : 'Sign In'}
                    </button>
                    {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
                </form>
                <p className="text-center text-sm text-slate-500 mt-8">
                    Don't have an account?{' '}
                    <Link to="/register" className="font-semibold text-indigo-600 hover:underline">
                        Register here
                    </Link>
                </p>
            </div>
        </div>
    );
}