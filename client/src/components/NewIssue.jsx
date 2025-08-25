import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../auth/AuthContext';
export default function NewIssue(){
  const [title,setTitle]=useState('');
  const [description,setDescription]=useState('');
  const [file,setFile]=useState(null);
  const { token } = useAuth();
  const nav = useNavigate();
  async function createIssue(e){
    e.preventDefault();
    try{
      const created = await api('/issues', { method:'POST', body:{ title, description }, token });
      if (file){
        const presign = await api('/uploads/presign', { method:'POST', body:{ filename: file.name }, token });
        await fetch(presign.url, { method: 'PUT', body: file });
        await api(`/uploads/${created.id}/attach`, { method:'POST', body: { key: presign.key, filename: file.name, content_type: file.type, size: file.size }, token });
      }
      nav(`/issues/${created.id}`);
    }catch(e){ alert(e.message); }
  }
  return (
    <div className="container"><div className="card"><h3>New Issue</h3><form onSubmit={createIssue}>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" required /><br/><br/>
      <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" required /><br/><br/>
      <input type="file" onChange={e=>setFile(e.target.files[0])} /><br/><br/>
      <button className="btn">Create</button></form></div></div>
  );
}
