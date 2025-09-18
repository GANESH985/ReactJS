import React, {useEffect, useState} from 'react';
import UserCard from './components/UserCard';
import './styles.css';

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=> {
    async function fetchUsers(){
      try{
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await res.json();
        setUsers(data);
      } catch(e){
        console.error(e);
      } finally{
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  return (
    <div className="container py-4">
      <h1 className="mb-4">React Assignment 1 - Users</h1>
      {loading ? (
        <div className="text-center">
          <div className="sk-chase" aria-hidden="true">
            <div className="sk-chase-dot"></div>
            <div className="sk-chase-dot"></div>
            <div className="sk-chase-dot"></div>
            <div className="sk-chase-dot"></div>
            <div className="sk-chase-dot"></div>
            <div className="sk-chase-dot"></div>
          </div>
        </div>
      ) : (
        <div className="row">
          {users.map(user => (
            <div className="col-md-6 mb-4" key={user.id}>
              <UserCard user={user} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
