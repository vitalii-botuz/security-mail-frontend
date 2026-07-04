export const getUsers  = async () => {
    const data = await fetch('http://localhost:3000/users', {
        method: "GET",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
    })
    const response = await data.json()
    return response
}

export const postUser  = async (user) => {
    const data = await fetch('http://localhost:3000/users', {
        method: "POST",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(user)
    })
}

export const putUser  = async (user, id) => {
    const data = await fetch('http://localhost:3000/users/' + id, {
        method: "PUT",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(user)
    })
}

export const removeUser  = async (id) => {
    const data = await fetch('http://localhost:3000/users/' + id, {
        method: "DELETE",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
    })
}

export const getUserByEmail  = async (email) => {
    const data = await fetch('http://localhost:3000/users/email/' + email, {
        method: "GET",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
    })
    const response = await data.json()
    return response
}