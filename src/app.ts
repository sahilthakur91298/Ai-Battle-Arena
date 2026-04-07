import express from "express"
import runGraph from "./ai/graph.ai.js"

const app = express()


app.get("/ask",async (req,res)=>{
   const result = await runGraph("write a factory function in javascript")
   res.json(result)
})

export default app