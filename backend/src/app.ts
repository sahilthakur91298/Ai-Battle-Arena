import express from "express"
import runGraph from "./ai/graph.ai.js"
import cors from "cors"

const app = express()
app.use(express.json())
app.use(cors({
   origin : "http://localhost:5173",
   methods : ["GET","POST"],
   credentials : true

}))


app.post("/ask",async (req,res)=>{
   const {input} = req.body
   
   if (!input) {
      return res.status(400).json({ success: false, message: "Missing input" });
   }

   try {
      const result = await runGraph(input)
      res.status(200).json({
         message : "Graph executed successfully",
         result,
         success : true
      })
   } catch (error) {
      console.error("Backend /ask error:", error);
      const message = error instanceof Error ? error.message : "An error occurred executing graph";
      res.status(500).json({
         success: false,
         message,
         error: error instanceof Error ? error.toString() : String(error)
      });
   }
})

export default app