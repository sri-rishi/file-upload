import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api';
export default function IssueDetail(){
  const { id } = useParams();
  const [issue, setIssue] = useState(null);
  async function load(){ try{ setIssue(await api(`/issues/${id}`)); }catch(e){console.error(e);} }
  useEffect(()=>{ load(); },[id]);
  if (!issue) return <div className="container">Loading...</div>;
  return (
    <div className="container"><div className="card"><h3>{issue.title}</h3><p>{issue.description}</p><h4>Attachments</h4>
      {issue.attachments.length===0 && <div className="small">No attachments</div>}
      {issue.attachments.map(a=> (<div key={a.id}><a href={`http://localhost:4000/api/uploads/files/${encodeURIComponent(a.key)}`} target="_blank" rel="noreferrer">{a.filename}</a></div>))}
    </div></div>
  );
}
