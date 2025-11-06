import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid credentials');
      }

      localStorage.setItem('accessToken', data.data.accessToken);
      localStorage.setItem('refreshToken', data.data.refreshToken);
      localStorage.setItem('userEmail', data.data.user.email);

      onLogin(data.data.user);
      alert('Successfully logged in!');
      navigate('/admin/dashboard');

    } catch (err) {
      setError(err.message);
      alert(err.message);
    } finally {
      setLoading(false);
    }

    // ✅ Option 2: Keep hardcoded login (fallback)
    // Uncomment this and comment the above if backend is not ready
    /*
    if (email === 'admin@gmail.com' && password === 'admin@123') {
      onLogin({ email });
      alert('Successfully logged in!');
      navigate('/admin/dashboard');
    } else {
      alert('Invalid credentials');
    }
    setLoading(false);
    */
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-light-green">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow max-w-xs w-full">
        <h2 className="text-xl mb-6 text-primary-green font-bold">Admin Login</h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
            {error}
          </div>
        )}

        <input 
          className="mb-3 w-full p-2 border rounded" 
          placeholder="Email" 
          type="email" 
          value={email} 
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input 
          className="mb-6 w-full p-2 border rounded" 
          placeholder="Password" 
          type="password" 
          value={password} 
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button 
          className="w-full py-2 bg-primary-green text-white font-bold rounded disabled:opacity-50" 
          type="submit"
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}

export default Login;