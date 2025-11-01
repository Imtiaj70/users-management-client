
import './App.css'
import Users from './compunent/Users';

function App() {

const usersPromise = fetch('http://localhost:5000/users').then(res => res.json());
  return (
    <>
      
      <h1>Users Management</h1>
     
      <Users usersPromise={usersPromise}></Users>
      
    </>
  )
}

export default App
