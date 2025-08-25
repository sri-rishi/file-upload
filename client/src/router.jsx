import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import IssueList from './components/IssueList';
import IssueDetail from './components/IssueDetail';
import NewIssue from './components/NewIssue';
import Login from './components/Login';
import Signup from './components/Signup';
const router = createBrowserRouter([
  { path: '/', element: <App />, children: [
    { index: true, element: <IssueList /> },
    { path: 'issues/:id', element: <IssueDetail /> },
    { path: 'new', element: <NewIssue /> },
    { path: 'login', element: <Login /> },
    { path: 'signup', element: <Signup /> },
  ]}
]);
export default router;
