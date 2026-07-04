export const getSubscriptions  = async () => {
    const data = await fetch('http://localhost:3000/subscriptions', {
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

export const getSubscriptionsByUserID  = async (id) => {
    const data = await fetch('http://localhost:3000/subscriptions/user' + id, {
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

export const postSubscription  = async (subscriptions) => {
    const data = await fetch('http://localhost:3000/subscriptions', {
        method: "POST",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(subscriptions)
    })
}

export const deleteSubscription  = async (id) => {
    const data = await fetch('http://localhost:3000/subscriptions/' + id, {
        method: "DELETE",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include'
    })
}

export const putSubscription  = async (subscriptions, id) => {
    const data = await fetch('http://localhost:3000/subscriptions/'+ id, {
        method: "PUT",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(subscriptions)
    })
}
