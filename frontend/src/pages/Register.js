import React, { useState } from 'react';
import './Register.css';

function Register() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    user_type: 'student',
    language: 'english',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const API_BASE = process.env.REACT_APP_API_URL;

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_BASE}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        const text = await res.text();
        console.error('Non-JSON response:', text);
        setError('Server error (non-JSON response). Check backend logs.');
        setLoading(false);
        return;
      }

      const data = await res.json();

      if (res.ok) {
        alert('✅ Registration successful!');
        window.location.href = '/dashboard';
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      console.error('Network or fetch error', err);
      setError('Network error. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <header className="register-header">
        <h2>Register</h2>
        <p>Create your EduBridge Kashmir account.</p>
      </header>
      <form className="register-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <select name="user_type" value={form.user_type} onChange={handleChange} required>
          <option value="student">Student</option>
          <option value="parent">Parent</option>
          <option value="mentor">Mentor</option>
        </select>
        <select name="language" value={form.language} onChange={handleChange} required>
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
          <option value="urdu">Urdu</option>
          <option value="kashmiri">Kashmiri</option>
        </select>
        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
        {error && <div className="register-error">{error}</div>}
      </form>
      <div className="register-login-link">
        Already have an account? <a href="/login">Login here</a>.
      </div>
    </div>
  );
}

export default Register;
