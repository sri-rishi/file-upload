import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
export default function IssueList(){
  const [issues,setIssues]=useState([]);
  async function load(){ try{ const { data } = await api('/issues'); setIssues(data);}catch(e){console.error(e);} }
  useEffect(()=>{ load(); },[]);
  return (
    <div className="container"><h2>Issues</h2>{issues.map(i=> (
      <div key={i.id} className="card"><Link to={`/issues/${i.id}`}><b>{i.title}</b></Link><div className="small">{i.description}</div></div>
    ))}</div>
  );
}
