import React, { useEffect, useState } from 'react';
import api from '../services/api';
import TeamForm from '../components/TeamForm';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [selectedEmployees, setSelectedEmployees] = useState([]);

  const load = async () => {
    const [tRes, eRes] = await Promise.all([api.get('/teams'), api.get('/employees')]);
    setTeams(tRes.data);
    setEmployees(eRes.data);
  };

  useEffect(()=>{ load(); }, []);

  const handleCreate = () => { setEditing(null); setShowForm(true); };
  const handleEdit = (t) => { setEditing(t); setShowForm(true); };
  const handleDelete = async (id) => {
    if (!window.confirm('Delete team?')) return;
    await api.delete(/teams/);
    load();
  };
  const handleSaved = async (payload) => {
    if (editing) {
      await api.put(/teams/, payload);
    } else {
      await api.post('/teams', payload);
    }
    setShowForm(false);
    load();
  };

  const openAssign = (team) => {
    setSelectedTeam(team);
    // prepare checkbox list of assigned employees (team.Employees may exist)
    const assigned = (team.Employees || []).map(x => x.id);
    setSelectedEmployees(assigned);
  };

  const toggleEmployee = (id) => {
    setSelectedEmployees(s => s.includes(id) ? s.filter(x => x!==id) : [...s, id]);
  };

  const saveAssignments = async () => {
    if (!selectedTeam) return;
    // submit full list: unassign existing first or simply assign batch (API handles findOrCreate)
    await api.post(`/teams/${selectedTeam.id}/assign`, { employeeIds: selectedEmployees });

    // Could also call unassign for removed ones if API required
    setSelectedTeam(null);
    load();
  };

  return (
    <div className='container'>
      <h2>Teams</h2>
      <div className='controls'>
        <button className='button' onClick={handleCreate}>Add team</button>
      </div>

      {showForm && <div style={{ marginBottom:12 }}><TeamForm initial={editing||{}} onCancel={()=>setShowForm(false)} onSaved={handleSaved} /></div>}

      <div className='list'>
        {teams.map(t => (
          <div key={t.id} className='row'>
            <div>
              <strong>{t.name}</strong>
              <div style={{ color:'#666', fontSize:12 }}>{t.description}</div>
            </div>
            <div>
              <button className='button' onClick={()=>handleEdit(t)}>Edit</button>
              <button className='button' onClick={()=>openAssign(t)} style={{ marginLeft:8 }}>Assign</button>
              <button className='button danger' onClick={()=>handleDelete(t.id)} style={{ marginLeft:8 }}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {selectedTeam && (
        <div style={{ marginTop:20 }} className='container'>
          <h3>Assign employees to {selectedTeam.name}</h3>
          <div style={{ maxHeight:240, overflow:'auto' }}>
            {employees.map(emp => (
              <div key={emp.id} style={{ display:'flex', alignItems:'center', gap:8, padding:6 }}>
                <input type='checkbox' checked={selectedEmployees.includes(emp.id)} onChange={()=>toggleEmployee(emp.id)} />
                <div>{emp.first_name} {emp.last_name} <div style={{ fontSize:12, color:'#666' }}>{emp.email}</div></div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:12 }}>
            <button className='button' onClick={saveAssignments}>Save</button>
            <button className='button' onClick={()=>setSelectedTeam(null)} style={{ marginLeft:8 }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
