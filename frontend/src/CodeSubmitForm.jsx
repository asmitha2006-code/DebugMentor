import {useState} from "react"
import Editor from "@monaco-editor/react"

export default function CodeSubmitForm(){
    const [code , setCode]=useState("")
    const [error , setError]=useState("")
    const [loading , setLoading]=useState(false)
    const [response , setResponse]=useState(null)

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
    const data = await res.json()
    setResponse(data)
    setLoading(false)
    } catch(err){
        setResponse("Request failed")
        setLoading(false)
    }

}
    return(
        <div style={{padding:"2rem", fontFamily:"monospace", maxWidth:"800px", margin:"0 auto"}}>  
            <h1> DebugMentor</h1>
            <p style={{ color: "#94a3b8" }}>Paste your broken code and error below. The mentor will guide you — not just fix it.</p>
            <h3>Your Code</h3>
            <Editor
                height="300px"
                defaultLanguage="python"
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value)}
            />
            <h3 style={{ marginTop: "1.5rem" }}>Error Message</h3>
            <textarea 
                rows={4}
                style={{width: "100%", fontFamily: "monospace", padding: "8px" , fontSize: "14px", boxSizing: "border-box"}}
                value={error}
                onChange={(e)=>setError(e.target.value)}
                placeholder="type error here..."
            />
            <button onClick={handleSubmit} style={{backgroundColor : "#f59e0b",color : "white",padding : "10px 20px",border : "none",borderRadius : "8px",cursor : "pointer",color : "#000000"}}>
                {loading ? "Submitting" : "Submit to Mentor"}
            </button>
            { response && (
                <div style={{marginTop:"2rem",padding:"1rem",borderRadius: "8px",backgroundColor:"#1e293b"}}
                      > 
                    <h3>Backend Received:</h3>
                    <p><strong>Code:</strong>{response.received_code}</p>
                    <p><strong>Error:</strong>{response.received_error}</p>
                    <p><strong>Message:</strong>{response.message}</p>
                </div>
            )

            }

        </div>
    );
}