import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NavBar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ background:'#20232a', color:'#fff', padding:'10px 20px' }}>
      <div style={{ maxWidth:960, margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div>
          <Link to="/" style={{ color:'#61dafb', fontWeight:700, fontSize:18 }}>HRMS</Link>
        </div>
        <div style={{ display:'flex', gap:12, alignItems:'center' }}>
          {token ? (
            <>
              <Link to="/employees" style={{ color:'#fff' }}>Employees</Link>
              <Link to="/teams" style={{ color:'#fff' }}>Teams</Link>
              <button onClick={logout} className='button'>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ color:'#fff' }}>Login</Link>
              <Link to="/register" style={{ color:'#fff' }}>Register</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
