import { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Login(){
  const { login } = useAuth();
  const nav = useNavigate();
  const [email,setEmail]=useState('alice@example.com');
  const [password,setPassword]=useState('alice123');
  async function onSubmit(e){ e.preventDefault(); try{ await login(email,password); nav('/'); }catch(e){ alert(e.message);} }
  return (
    <div className="container"><div className="card"><h3>Login</h3><form onSubmit={onSubmit}>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" /><br/><br/>
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" type="password" /><br/><br/>
      <button className="btn">Login</button></form></div></div>
  );
}
