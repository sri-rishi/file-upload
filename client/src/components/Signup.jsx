import { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Signup(){
  const { signup } = useAuth();
  const nav = useNavigate();
  const [name,setName]=useState('New User');
  const [email,setEmail]=useState('new@example.com');
  const [password,setPassword]=useState('password123');
  async function onSubmit(e){ e.preventDefault(); try{ await signup(name,email,password); nav('/'); }catch(e){ alert(e.message);} }
  return (
    <div className="container"><div className="card"><h3>Signup</h3><form onSubmit={onSubmit}>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="name" /><br/><br/>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" /><br/><br/>
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" type="password" /><br/><br/>
      <button className="btn">Signup</button></form></div></div>
  );
}
