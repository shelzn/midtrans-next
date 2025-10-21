(async() => {
    await fetch("http://localhost:3000/api/transaction/status", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            order_id: "1761062634938"
        })
    })
    .then(res => res.json())
    .then(console.log)
    .catch(err => console.log(err.message))
})()