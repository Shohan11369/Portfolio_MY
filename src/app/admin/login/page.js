'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetStage, setResetStage] = useState('request'); // 'request' | 'verify'
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      router.push('/admin/dashboard');
    } else {
      const data = await res.json();
      setError(data.error || 'Login failed');
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });

    if (res.ok) {
      alert('Reset code sent to your email!');
      setResetStage('verify');
    } else {
      setError('Failed to send reset code.');
    }
    setLoading(false);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const res = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, code: resetCode, newPassword }),
    });

    if (res.ok) {
      alert('Password reset successfully!');
      setIsForgotPassword(false);
      setResetStage('request');
    } else {
      setError('Invalid code or failed to reset password.');
    }
    setLoading(false);
  };

  // ... UI Rendering ...
  // Inside the form onSubmit:
  // onSubmit={isForgotPassword ? (resetStage === 'request' ? handleForgotPassword : handleResetPassword) : handleLogin}

  // Inside the form (add inputs for code/newPassword based on resetStage)


  const inputStyle = {
    width: '100%',
    padding: '0.8rem 1rem',
    borderRadius: '0.625rem',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#f1f5f9',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.5rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card"
        style={{ width: '100%', maxWidth: 420, padding: '2.5rem' }}
      >
        {/* Icon */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '1rem',
              background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              margin: '0 auto 1rem',
              boxShadow: '0 0 30px rgba(139,92,246,0.4)',
            }}
          >
            {isForgotPassword ? '✉' : '🔐'}
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.35rem' }}>
            {isForgotPassword ? 'Reset Password' : 'Admin Login'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            {isForgotPassword ? 'Enter your email to receive a reset code' : 'Sign in to manage your portfolio'}
          </p>
        </div>

        <form onSubmit={isForgotPassword ? (resetStage === 'request' ? handleForgotPassword : handleResetPassword) : handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label htmlFor="admin-email" style={labelStyle}>Email</label>
            <input
              id="admin-email"
              type="email"
              required
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
          </div>

          {!isForgotPassword && (
            <div>
              <label htmlFor="admin-password" style={labelStyle}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={inputStyle}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                  }}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
          )}

          {isForgotPassword && resetStage === 'verify' && (
            <>
              <div>
                <label htmlFor="reset-code" style={labelStyle}>Reset Code</label>
                <input
                  id="reset-code"
                  type="text"
                  required
                  placeholder="123456"
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label htmlFor="new-password" style={labelStyle}>New Password</label>
                <input
                  id="new-password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  style={inputStyle}
                />
              </div>
            </>
          )}

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                color: '#f87171',
                fontSize: '0.82rem',
                padding: '0.6rem 0.9rem',
                background: 'rgba(248,113,113,0.08)',
                border: '1px solid rgba(248,113,113,0.2)',
                borderRadius: '0.5rem',
              }}
            >
              ⚠ {error}
            </motion.p>
          )}

          <button
            type="submit"
            className="btn-gradient"
            disabled={loading}
            style={{ marginTop: '0.5rem', width: '100%', justifyContent: 'center' }}
          >
            {loading ? 'Processing…' : isForgotPassword ? (resetStage === 'request' ? 'Send Reset Code →' : 'Reset Password →') : 'Sign In →'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {isForgotPassword ? (
            <button onClick={() => setIsForgotPassword(false)} style={{ background: 'none', border: 'none', color: '#c4b5fd', cursor: 'pointer' }}>← Back to login</button>
          ) : (
            <button onClick={() => setIsForgotPassword(true)} style={{ background: 'none', border: 'none', color: '#c4b5fd', cursor: 'pointer' }}>Forgot password?</button>
          )}
        </p>
      </motion.div>
    </div>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.8rem',
  fontWeight: 600,
  color: 'var(--text-secondary)',
  marginBottom: '0.4rem',
  letterSpacing: '0.04em',
};
