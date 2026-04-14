import React, { useState } from 'react';

const AdminLogin = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      localStorage.setItem('taarifa_admin_authed', 'true');
      onLogin();
    } else {
      setError(true);
      setPassword('');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1 className="login-logo" style={{ color: 'var(--brand)', marginBottom: '0' }}>TAARIFA</h1>
        <p className="login-sub">Newsroom Administration</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="password">Passcode</label>
            <input 
              type="password" 
              id="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder="Enter passcode..."
              autoFocus
            />
            {error && <span className="error-text">Incorrect passcode</span>}
          </div>
          
          <button type="submit" className="btn-primary w-full">
            Enter Newsroom
          </button>
        </form>
      </div>

      <style>{`
        .login-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--bg);
          padding: 1rem;
        }

        .login-card {
          background-color: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 2.5rem;
          width: 100%;
          max-width: 400px;
          box-shadow: var(--shadow);
          text-align: center;
        }

        .login-logo {
          font-family: var(--font-heading);
          font-size: 3rem;
          font-weight: 900;
          color: var(--brand);
          margin-bottom: 0.5rem;
        }

        .login-sub {
          font-family: var(--font-mono);
          text-transform: uppercase;
          color: var(--muted);
          font-size: 0.875rem;
          margin-bottom: 2rem;
          letter-spacing: 0.05em;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: left;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .input-group label {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text);
          text-transform: uppercase;
        }

        .input-group input {
          padding: 0.75rem;
          border: 1px solid var(--border);
          border-radius: 4px;
          background-color: var(--bg);
          color: var(--text);
          font-family: var(--font-mono);
        }

        .input-group input:focus {
          border-color: var(--brand);
        }

        .error-text {
          color: var(--brand);
          font-size: 0.8rem;
          font-family: var(--font-body);
        }

        .w-full {
          width: 100%;
        }
      `}</style>
    </div>
  );
};

export default AdminLogin;
