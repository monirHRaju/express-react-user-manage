import React, { use, useState } from 'react';

const AllUsers = ({userPromise}) => {
    const initialUsers = use(userPromise)
    const [users, setUsers] = useState(initialUsers)
    

    const handleAddUser = e => {
        e.preventDefault()
        const name = e.target.name.value
        const email = e.target.email.value
        const newUser = {name, email}

        fetch('http://localhost:5000/users', {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(newUser)
        })
        .then(res => res.json())
        .then(data => {
            console.log('after add user', data)
            const newUser = [...users, data]
            setUsers(newUser)
            e.target.reset()
        } )

    }
    return (
        <div>
            <h2 className='text-2xl'>Add New User</h2>
            <div>
                <form onSubmit={handleAddUser} className='flex flex-col w-6/12 mx-auto'>
                    <input type="text" name='name'  placeholder="Type here" />
                    <input type="email" name='email'  placeholder="Type here" />
                    <button className='btn'>Add User</button>
                </form>
            </div>
            <div>
                {
                    users.map(user => <p key={user.id}> {user.name} , email: {user.email}</p>)
                }
            </div>
        </div>
    );
};

export default AllUsers;