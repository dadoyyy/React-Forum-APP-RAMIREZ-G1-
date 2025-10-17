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
        if (!username.trim() || !password.trim()) {
            setError("Please fill in all fields.");
            return;
        }
        setIsLoading(true);
        setError('');
        setSuccess('');
        
        const data = await forumAPI.register(username.trim(), password.trim());
        setIsLoading(false);

        if (data && data.id) {
            setSuccess("Registration successful! Redirecting to login...");
            setTimeout(() => navigate('/login'), 2000);
        } else {
            setError("Registration failed. Username may be taken.");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100 p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 sm:p-10">
                <h2 className="text-4xl font-bold mb-2 text-center text-slate-800">Create Account</h2>
                <p className="text-center text-slate-500 mb-8">Join the community today!</p>
                 <form onSubmit={handleRegister}>
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Choose a username"
                            className="border-2 border-slate-200 p-4 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            autoComplete="username"
                        />
                    </div>
                    <div className="mb-6">
                        <input
                            type="password"
                            placeholder="Choose a password"
                            className="border-2 border-slate-200 p-4 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="new-password"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading || success}
                        className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white font-bold py-4 rounded-lg w-full transition-transform transform hover:scale-105 disabled:opacity-50 disabled:scale-100"
                    >
                        {isLoading ? 'Creating Account...' : 'Sign Up'}
                    </button>

                    {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
                    {success && <p className="text-green-600 text-sm mt-4 text-center">{success}</p>}
                </form>
                <p className="text-center text-sm text-slate-500 mt-8">
                    Already have an account?{' '}
                    <Link to="/login" className="font-semibold text-indigo-600 hover:underline">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}