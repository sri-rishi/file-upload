import { Link, Outlet } from 'react-router-dom';
export default function App(){ return (
  <div>
    <nav style={{padding:10,borderBottom:'1px solid #ddd'}}>
      <Link to="/">Issues</Link> | <Link to="/new">New</Link> | <Link to="/login">Login</Link>
    </nav>
    <Outlet />
  </div>
); }
