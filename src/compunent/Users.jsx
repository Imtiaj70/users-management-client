import React, { useState, useEffect } from 'react';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const handleAddUser = (e)=>{
        e.preventDefault();
const name = e.target.name.value;
const email = e.target.email.value;
console.log(name, email);

    }

    useEffect(() => {
        fetch('http://localhost:5000/users') // Node.js server port নিশ্চিত করো
            .then(res => res.json())
            .then(data => {
                setUsers(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading...</p>;

    return (

        <div>
            <div>
                <h3>Add a user</h3>
                <form onSubmit={handleAddUser}>
                    <input name='name' type="text" />
                    <br />
                    <input type="text" name='email'/>
                    <button>Add user</button>
                </form>
            </div>
            {users.map(user => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
};

export default Users;
