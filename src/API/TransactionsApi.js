export const getTransactions  = async () => {
    const data = await fetch('http://localhost:3000/transactions', {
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

export const passPayment  = async (payment) => {
    const data = await fetch('http://localhost:3000/transactions/pay', {
        method: "POST",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(payment)
    })
    const response = await data.json()
    return response
}

export const getTransactionsByUserID  = async (id) => {
    const data = await fetch('http://localhost:3000/transactions/user' + id, {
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

export const postTransaction  = async (transactions) => {
    const data = await fetch('http://localhost:3000/transactions', {
        method: "POST",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(transactions)
    })
}

export const deleteTransaction  = async (id) => {
    const data = await fetch('http://localhost:3000/transactions/' + id, {
        method: "DELETE",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include'
    })
}

export const putTransaction  = async (transactions, id) => {
    const data = await fetch('http://localhost:3000/subscriptions/'+ id, {
        method: "PUT",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(transactions)
    })
}