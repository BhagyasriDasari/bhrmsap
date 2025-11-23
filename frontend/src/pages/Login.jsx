import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      navigate('/');
    } catch (err) {
      setErr(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className='container'>
      <h2>Login</h2>
      <form onSubmit={handle}>
        <div>
          <input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div style={{ marginTop:8 }}>
          <input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div style={{ marginTop:12 }}>
          <button className='button' type='submit'>Login</button>
        </div>
        {err && <div style={{ color:'red', marginTop:8 }}>{err}</div>}
      </form>
    </div>
  );
}
