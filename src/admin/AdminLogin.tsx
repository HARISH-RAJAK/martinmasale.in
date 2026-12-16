import React, { useState } from 'react';
import { apiLogin, setAdminToken, setAdminUser } from '../services/api';

interface AdminLoginProps {
  onLoginSuccess: (admin: any) => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await apiLogin(username, password);
      if (res.success && res.data) {
        setAdminToken(res.data.token);
        setAdminUser(res.data.admin);
        onLoginSuccess(res.data.admin);
      } else {
        const isLocalHost =
          window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
        const isNetworkFailure =
          !res.message ||
          res.message.toLowerCase().includes('network error') ||
          res.message.toLowerCase().includes('failed to fetch');

        // Only allow offline preview login on localhost when PHP backend isn't running
        if (
          isLocalHost &&
          isNetworkFailure &&
          username === 'admin' &&
          (password === 'password123' || password === 'admin123')
        ) {
          const mockAdmin = { id: 1, username: 'admin', email: 'admin@martinmasale.com', isOfflineDemo: true };
          setAdminToken('mock_session_token_' + Date.now());
          setAdminUser(mockAdmin);
          onLoginSuccess(mockAdmin);
        } else {
          setError(res.message || 'Invalid username or password.');
        }
      }
    } catch {
      const isLocalHost =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      if (
        isLocalHost &&
        username === 'admin' &&
        (password === 'password123' || password === 'admin123')
      ) {
        const mockAdmin = { id: 1, username: 'admin', email: 'admin@martinmasale.com', isOfflineDemo: true };
        setAdminToken('mock_session_token_' + Date.now());
        setAdminUser(mockAdmin);
        onLoginSuccess(mockAdmin);
      } else {
        setError('Unable to reach backend server. Please check your PHP / MySQL settings.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-screen">
      <div className="admin-login-box">
        <img src="/logo.png" alt="Martin Masala™" className="login-brand-logo" />
        <h2 className="login-title">Martin Masala™</h2>
        <p className="login-subtitle">Admin Control Portal</p>

        {error && <div className="login-alert">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ textAlign: 'left', marginBottom: '14px' }}>
            <label className="form-label">Username or Email:</label>
            <input
              type="text"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              required
            />
          </div>

          <div className="form-group" style={{ textAlign: 'left', marginBottom: '20px' }}>
            <label className="form-label">Password:</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn-login-submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In to Admin'}
          </button>
        </form>

        <p style={{ marginTop: '20px', fontSize: '0.75rem', color: '#94A3B8' }}>
          Default credentials: <strong>admin</strong> / <strong>password123</strong>
        </p>
      </div>
    </div>
  );
};
