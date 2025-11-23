import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function RegisterOrg() {
  const [orgName, setOrgName] = useState('');
  const [adminName, setAdminName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [err, setErr] = useState('');

  const handle = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await api.post('/auth/register', { orgName, adminName, email, password });
      localStorage.setItem('token', res.data.token);
      navigate('/');
    } catch (err) {
      setErr(err.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div className='container'>
      <h2>Register Organisation</h2>
      <form onSubmit={handle}>
        <div><input placeholder='Organisation name' value={orgName} onChange={e=>setOrgName(e.target.value)} /></div>
        <div style={{ marginTop:8 }}><input placeholder='Admin name' value={adminName} onChange={e=>setAdminName(e.target.value)} /></div>
        <div style={{ marginTop:8 }}><input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div style={{ marginTop:8 }}><input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <div style={{ marginTop:12 }}>
          <button className='button' type='submit'>Create Organisation</button>
        </div>
        {err && <div style={{ color:'red', marginTop:8 }}>{err}</div>}
      </form>
    </div>
  );
}
