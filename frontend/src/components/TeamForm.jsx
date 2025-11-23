import React, { useState, useEffect } from 'react';

export default function TeamForm({ initial = {}, onCancel, onSaved }) {
  const [name, setName] = useState(initial.name || '');
  const [description, setDescription] = useState(initial.description || '');

  useEffect(() => {
    setName(initial.name || '');
    setDescription(initial.description || '');
  }, [initial]);

  const handle = (e) => {
    e.preventDefault();
    onSaved({ name, description });
  };

  return (
    <form onSubmit={handle}>
      <div><input placeholder='Team name' value={name} onChange={e=>setName(e.target.value)} /></div>
      <div style={{ marginTop:8 }}><input placeholder='Description' value={description} onChange={e=>setDescription(e.target.value)} /></div>
      <div style={{ marginTop:12 }}>
        <button className='button' type='submit'>Save</button>
        <button type='button' onClick={onCancel} className='button' style={{ marginLeft:8 }}>Cancel</button>
      </div>
    </form>
  );
}
