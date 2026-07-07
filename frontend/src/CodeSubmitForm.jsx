import {useState} from "react"
import Editor from "@monaco-editor/react"

export default function CodeSubmitForm(){
    const [code , setCode]=useState("")
    const [error , setError]=useState("")
    const [loading , setLoading]=useState(false)
    const [response , setResponse]=useState(null)
    const [classifyResult , setClassifyResult]=useState(null)
    const [classifyLoading , setClassifyLoading]=useState(false)

    async function handleClassify(){
        setClassifyLoading(true)
        setClassifyResult(null)
        try{
            const ans = await fetch("http://localhost:8000/classify",
                {method:"POST",
                    headers : {
                "Content-Type":"application/json"
            },
            body : JSON.stringify({
                error_message:error
            })
                })
            const answer= await ans.json()
            setClassifyLoading(false)
            setClassifyResult(answer)
        } catch(err) {
            setClassifyLoading(false)
            setClassifyResult("Classification failed")
        }
    }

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
            <h1 style={{ color: "#f59e0b", textAlign: "center" }}> DebugMentor</h1>
            <p style={{ color: "#94a3b8" }}>Paste your broken code and error below. The mentor will guide you — not just fix it.</p>
            <h3 style={{color : "#94a3b8"}}>Your Code </h3>
            <Editor
                height="300px"
                defaultLanguage="python"
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value)}
            />
            <h3 style={{ marginTop: "1.5rem" , color : "#94a3b8" }}>Error Message</h3>
            <textarea 
                rows={4}
                style={{width: "100%", fontFamily: "monospace", padding: "8px" , fontSize: "14px", boxSizing: "border-box"}}
                value={error}
                onChange={(e)=>setError(e.target.value)}
                placeholder="type error here..."
            />
            <button onClick={handleClassify} style={{backgroundColor : "#f59e0b",color : "white",padding : "10px 20px",border : "none",borderRadius : "8px",cursor : "pointer",color : "#000000",marginRight : "1rem"}}>
                {classifyLoading ? "Classifying" : "Click to Classify"}
            </button>
            <button onClick={handleSubmit} style={{backgroundColor : "#f59e0b",color : "white",padding : "10px 20px",border : "none",borderRadius : "8px",cursor : "pointer",color : "#000000"}}>
                {loading ? "Submitting" : "Submit to Mentor"}
            </button>
            {classifyResult && (
                 <div style={{marginTop:"2rem",padding:"1rem",borderRadius: "8px",backgroundColor:"#1e293b"}}
                    >
                  <h3 style={{color : "#f59e0b"}}>Classified the error message as:</h3>
                  <p><strong style={{color: "#94a3b8"}}>Error Type:</strong> <span style={{color: "#e2e8f0", fontWeight: "bold"}}>{classifyResult.error_type}</span></p>
<p><strong style={{color: "#94a3b8"}}>Difficulty Level (low/medium/high):</strong> <span style={{color: "#e2e8f0", fontWeight: "bold"}}>{classifyResult.difficulty}</span></p>
</div>
            )
            }
            { response && (
                <div style={{marginTop:"2rem",padding:"1rem",borderRadius: "8px",backgroundColor:"#1e293b"}}
                      > 
                    <h3 style={{color : "#f59e0b"}}>Backend Received:</h3>
                    <p><strong style={{color: "#94a3b8"}}>Code:</strong><span style={{color: "#e2e8f0", fontWeight: "bold"}}>{response.received_code}</span></p>
                    <p><strong style={{color: "#94a3b8"}}>Error:</strong><span style={{color: "#e2e8f0", fontWeight: "bold"}}>{response.received_error}</span></p>
                    <p><strong style={{color: "#94a3b8"}}>Message:</strong><span style={{color: "#e2e8f0", fontWeight: "bold"}}>{response.message}</span></p>
                </div>
            )
            }


        </div>
    );
}