import React from 'react';

export default function UserCard({user}){
  const avatar = `https://avatars.dicebear.com/v2/avataaars/${encodeURIComponent(user.username)}.svg?options[mood][]=happy`;
  return (
    <div className="card h-100">
      <div className="card-body d-flex">
        <img src={avatar} alt={user.username} className="rounded-circle me-3" width="80" height="80"/>
        <div>
          <h5 className="card-title mb-1">{user.name}</h5>
          <p className="mb-1"><strong>Username:</strong> {user.username}</p>
          <p className="mb-1"><strong>Email:</strong> <a href={`mailto:${user.email}`}>{user.email}</a></p>
          <p className="mb-1"><strong>Phone:</strong> {user.phone}</p>
          <p className="mb-1"><strong>Website:</strong> <a href={`http://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></p>
          <p className="mb-0"><strong>Address:</strong> {user.address.street}, {user.address.suite}, {user.address.city} - {user.address.zipcode}</p>
          <p className="mb-0"><strong>Company:</strong> {user.company.name}</p>
        </div>
      </div>
    </div>
  );
}
