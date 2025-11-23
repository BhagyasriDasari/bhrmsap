import React, { useEffect, useState } from 'react';
import api from '../services/api';
import EmployeeForm from '../components/EmployeeForm';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    const res = await api.get('/employees');
    setEmployees(res.data);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = () => { setEditing(null); setShowForm(true); };
  const handleEdit = (emp) => { setEditing(emp); setShowForm(true); };
  const handleDelete = async (id) => {
    if (!window.confirm('Delete?')) return;
    await api.delete(/employees/);
    load();
  };
  const handleSaved = async (payload) => {
    if (editing) {
      await api.put(/employees/, payload);
    } else {
      await api.post('/employees', payload);
    }
    setShowForm(false);
    load();
  };

  return (
    <div className='container'>
      <h2>Employees</h2>
      <div className='controls'>
        <button className='button' onClick={handleCreate}>Add employee</button>
      </div>

      {showForm && (
        <div style={{ marginBottom:12 }}>
          <EmployeeForm initial={editing || {}} onCancel={()=>setShowForm(false)} onSaved={handleSaved} />
        </div>
      )}

      <div className='list'>
        {employees.map(e => (
          <div key={e.id} className='row'>
            <div>{e.first_name} {e.last_name} <div style={{ color:'#666', fontSize:12 }}>{e.email}</div></div>
            <div>
              <button className='button' onClick={()=>handleEdit(e)}>Edit</button>
              <button className='button danger' onClick={()=>handleDelete(e.id)} style={{ marginLeft:8 }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
