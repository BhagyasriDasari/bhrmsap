import React, { useState, useEffect } from 'react';

export default function EmployeeForm({ initial = {}, onCancel, onSaved }) {
  const [first_name, setFirst] = useState(initial.first_name || '');
  const [last_name, setLast] = useState(initial.last_name || '');
  const [email, setEmail] = useState(initial.email || '');
  const [phone, setPhone] = useState(initial.phone || '');

  useEffect(() => {
    setFirst(initial.first_name || '');
    setLast(initial.last_name || '');
    setEmail(initial.email || '');
    setPhone(initial.phone || '');
  }, [initial]);

  const handle = (e) => {
    e.preventDefault();
    onSaved({ first_name, last_name, email, phone });
  };

  return (
    <form onSubmit={handle}>
      <div><input placeholder='First name' value={first_name} onChange={e=>setFirst(e.target.value)} /></div>
      <div style={{ marginTop:8 }}><input placeholder='Last name' value={last_name} onChange={e=>setLast(e.target.value)} /></div>
      <div style={{ marginTop:8 }}><input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} /></div>
      <div style={{ marginTop:8 }}><input placeholder='Phone' value={phone} onChange={e=>setPhone(e.target.value)} /></div>
      <div style={{ marginTop:12 }}>
        <button className='button' type='submit'>Save</button>
        <button type='button' onClick={onCancel} className='button' style={{ marginLeft:8 }}>Cancel</button>
      </div>
    </form>
  );
}
