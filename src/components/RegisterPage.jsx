import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import forumAPI from '../api/forumAPI';

export default function RegisterPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!username || !password) {
            setError("Please fill in all fields.");
            return;
        }
        setIsLoading(true);
        setError('');
        setSuccess('');

        const trimmedUsername = username.trim();
        const trimmedPassword = password.trim();

        const data = await forumAPI.register(trimmedUsername, trimmedPassword);
        setIsLoading(false);

        if (data && data.id) {
            setSuccess("Registration successful! Redirecting to login...");
            setTimeout(() => navigate('/login'), 2000);
        } else {
            setError("Registration failed. Username may be taken.");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="bg-white shadow-2xl p-8 rounded-xl w-full max-w-sm">
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Create Account</h2>
                <form onSubmit={handleRegister}>
                    <input
                        type="text"
                        placeholder="Username"
                        className="border-2 border-gray-200 p-3 w-full mb-4 rounded-lg focus:outline-none focus:border-green-500 transition-colors"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        autoComplete="username"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="border-2 border-gray-200 p-3 w-full mb-4 rounded-lg focus:outline-none focus:border-green-500 transition-colors"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || success}
                        className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg w-full transition-transform transform hover:scale-105 disabled:bg-green-300"
                    >
                        {isLoading ? 'Registering...' : 'Register'}
                    </button>

                    {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
                    {success && <p className="text-green-600 text-sm mt-4 text-center">{success}</p>}
                </form>
                <Link to="/login" className="text-blue-500 text-sm mt-6 text-center block hover:underline">
                    Already have an account? Login
                </Link>
            </div>
        </div>
    );
}