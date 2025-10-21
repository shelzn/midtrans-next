(async() => {
    await fetch("http://localhost:3000/api/transaction/create", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            product: "Indomie",
            username: "ShelznDev",
            method: "qris",
            price: "3000"
        })
    })
    .then(res => res.json())
    .then(console.log)
    .catch(err => console.log(err.message))
})()