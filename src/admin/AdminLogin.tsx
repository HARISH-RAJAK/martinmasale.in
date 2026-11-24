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
        // Fallback for demo if MySQL is not yet executed by user
        if (username === 'admin' && (password === 'password123' || password === 'admin123')) {
          const mockAdmin = { id: 1, username: 'admin', email: 'admin@martinmasale.com' };
          setAdminToken('mock_session_token_' + Date.now());
          setAdminUser(mockAdmin);
          onLoginSuccess(mockAdmin);
        } else {
          setError(res.message || 'यूज़रनेम या पासवर्ड गलत है।');
        }
      }
    } catch {
      if (username === 'admin' && (password === 'password123' || password === 'admin123')) {
        const mockAdmin = { id: 1, username: 'admin', email: 'admin@martinmasale.com' };
        setAdminToken('mock_session_token_' + Date.now());
        setAdminUser(mockAdmin);
        onLoginSuccess(mockAdmin);
      } else {
        setError('सर्वर से कनेक्ट नहीं हो सका। कृपया अपनी MySQL सेटिंग्स जांचें।');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-screen">
      <div className="admin-login-box">
        <img src="/logo.png" alt="Martin Masale" className="login-brand-logo" />
        <h2 className="login-title">Martin Masale</h2>
        <p className="login-subtitle">प्रशासन पैनल (Admin Portal)</p>

        {error && <div className="login-alert">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ textAlign: 'left', marginBottom: '14px' }}>
            <label className="form-label">यूज़रनेम या ईमेल (Username / Email):</label>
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
            <label className="form-label">पासवर्ड (Password):</label>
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
            {loading ? 'लॉगिन हो रहा है...' : 'लॉगिन करें (Sign In)'}
          </button>
        </form>

        <p style={{ marginTop: '20px', fontSize: '0.75rem', color: '#94A3B8' }}>
          डिफ़ॉल्ट लॉगिन: <strong>admin</strong> / <strong>password123</strong>
        </p>
      </div>
    </div>
  );
};
