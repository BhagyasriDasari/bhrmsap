import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [counts, setCounts] = useState({ employees: 0, teams: 0 });

  useEffect(() => {
    async function load() {
      try {
        const [emps, teams] = await Promise.all([api.get('/employees'), api.get('/teams')]);
        setCounts({ employees: emps.data.length, teams: teams.data.length });
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div className='container'>
      <h2>Dashboard</h2>
      <div style={{ display:'flex', gap:12 }}>
        <div style={{ padding:12, border:'1px solid #eee', borderRadius:6 }}>
          <div style={{ fontSize:18 }}>{counts.employees}</div>
          <div>Employees</div>
          <div style={{ marginTop:8 }}><Link to="/employees">Manage</Link></div>
        </div>
        <div style={{ padding:12, border:'1px solid #eee', borderRadius:6 }}>
          <div style={{ fontSize:18 }}>{counts.teams}</div>
          <div>Teams</div>
          <div style={{ marginTop:8 }}><Link to="/teams">Manage</Link></div>
        </div>
      </div>
    </div>
  );
}
