async function handleSubmit() {
    setLoading(true)
    setResponse(null)
    try{
    const res = await fetch("http://localhost:8000/submit",
        {method:"POST",
            headers : {
                "Content-Type":"application/json"
            },
            body : JSON.stringify({
                code:code,
                error_message:error
            })

        })
    const data=res.json()
    setResponse(data)
    setLoading(false)
    } catch(err){
        setResponse("Request failed")
        setLoading(false)
    }

}